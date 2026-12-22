"""Estimate word timings from pauses: sentence ends snapped to detected silences by DP,
words spread over the speech-only time of each sentence by length."""
import re, json, subprocess, sys, numpy as np
def silences(mp3):
    out = subprocess.run(['ffmpeg','-hide_banner','-i',mp3,'-af','silencedetect=noise=-38dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]
    return list(zip(st,en))
def sentences(txt):
    txt=re.sub(r'\s+',' ',txt).strip()
    return [s for s in re.split(r'(?<=[.?!])\s+',txt) if s]
def w8(w): return len(re.sub(r'[^A-Za-z0-9]','',w))+1.5+(1.5 if re.search(r'[,;:]$',w) else 0)
def align(mp3, txt, dur):
    S=sentences(txt); P=silences(mp3)
    if P and P[0][0]<0.05: lead=P[0][1]; P=P[1:]
    else: lead=0.0
    if P and P[-1][1]>dur-0.05: tail=P[-1][0]; P=P[:-1]
    else: tail=dur
    # candidate boundaries: pauses (mid), plus end
    B=[(lead,lead)]+P+[(tail,tail)]  # index 0 = start, last = end
    sp=np.array([0.0]); acc=0.0  # speech time before boundary i (cumulative)
    cum=[0.0]
    for i in range(1,len(B)): cum.append(cum[-1]+(B[i][0]-B[i-1][1]))
    cum=np.array(cum)
    W=[sum(w8(w) for w in s.split()) for s in S]; rate=cum[-1]/sum(W)
    K=len(S); NB=len(B); INF=1e18
    C=np.full((K+1,NB),INF); bp=np.zeros((K+1,NB),int); C[0,0]=0
    for k in range(1,K+1):
        pred=W[k-1]*rate
        for j in range(1,NB):
            if k==K and j!=NB-1: continue
            plen=B[j][1]-B[j][0]
            best=INF;bi=0
            for i in range(0,j):
                if C[k-1,i]>=INF: continue
                d=cum[j]-cum[i]
                c=C[k-1,i]+(d-pred)**2/max(pred,0.5) - 0.6*min(plen,0.8)
                if c<best: best=c;bi=i
            C[k,j]=best;bp[k,j]=bi
    ends=[NB-1]
    for k in range(K,0,-1): ends.append(bp[k,ends[-1]])
    ends=ends[::-1]  # boundary index for sentence start/end
    words=[];sents=[]
    for k in range(K):
        i,j=ends[k],ends[k+1]
        segs=[(B[x][1],B[x+1][0]) for x in range(i,j)]  # speech intervals
        tot=sum(b-a for a,b in segs); ws=S[k].split(); wt=np.array([w8(w) for w in ws]); edges=np.concatenate([[0],np.cumsum(wt)])/wt.sum()*tot
        def at(x):
            for a,b in segs:
                if x<=b-a+1e-9: return a+x
                x-=b-a
            return segs[-1][1]
        a0=len(words)
        for n,w in enumerate(ws): words.append({'w':w,'s':round(at(edges[n]+1e-6),2),'e':round(at(edges[n+1]),2)})
        sents.append({'a':a0,'b':len(words)-1,'s':words[a0]['s'],'e':words[-1]['e'],'text':S[k]})
    return words,sents
W=[];Sn=[]
off=0.0
for mp3,txt,dur,gap in [('p1.mp3','p1.txt',246.282449,0.8),('p2.mp3','p2.txt',245.394286,0)]:
    w,s=align(mp3,open(txt).read(),dur)
    base=len(W)
    for x in w: x['s']=round(x['s']+off,2); x['e']=round(x['e']+off,2)
    for x in s: x['a']+=base; x['b']+=base; x['s']=round(x['s']+off,2); x['e']=round(x['e']+off,2)
    W+=w;Sn+=s; off+=dur+gap
json.dump(W,open('words.json','w')); json.dump(Sn,open('sentences.json','w'),indent=0)
for i,s in enumerate(Sn,1): print(i, s['s'], s['e'], s['text'][:60])
