import json,re,subprocess,sys,numpy as np
from pocketsphinx import Decoder
U=sys.argv[1]
sec=json.load(open(U+'/sections/sections.json'))
wav=U+'/tripura_voiceover.mp3'
pcm=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',wav,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True,check=True).stdout,np.int16)
D={'tridents':'T R AY D AH N T S','shiva':'SH IY V AH','matsya':'M AA T S Y AH','purana':'P UH R AA N AH','tripurantaka':'T R IH P UH R AA N T AH K AH','taraka':'T AA R AH K AH','skanda':'S K AA N D AH','meru':'M EH R UW','brahma':'B R AA M AH','vedas':'V EY D AH Z','narada':'N AA R AH D AH','vishnu':'V IH SH N UW','nandi':'N AA N D IY','tarakaksha':'T AA R AH K AA K SH AH','maya':'M AY AH'}
norm=lambda w:re.sub(r"[^a-z']",'',w.lower().replace('’',"'"))
dec=Decoder(samprate=16000,beam=1e-80,wbeam=1e-60,pbeam=1e-80,loglevel='FATAL')
miss=set()
for s in sec:
    for w in s['text'].split():
        n=norm(w)
        if dec.lookup_word(n) is None: miss.add(n)
print('oov',miss)
for n in miss:
    b=n[:-2] if n.endswith("'s") else n
    if b in D: dec.add_word(n,D[b]+(' Z' if n!=b else ''),True)
    else: print('NEED',n)
W=[];S=[]
for s in sec:
    a=int((s['start']-.03)*16000) if s['start']>.03 else 0; b=int((s['end']+.05)*16000)
    x=pcm[a:b]; toks=s['text'].split(); ns=[norm(t) for t in toks]
    dec.set_align_text(' '.join(ns)); dec.start_utt(); dec.process_raw(np.concatenate([x,np.zeros(8000,np.int16)]).tobytes(),full_utt=True); dec.end_utt()
    segs=[g for g in dec.seg() if not g.word.startswith('<') and not g.word.startswith('[')]
    print(s['section'],len(segs),len(ns), [ (g.word,n) for g,n in zip(segs,ns) if re.sub(r'\(\d\)','',g.word)!=n][:4])
    base=len(W)
    for t,g in zip(toks,segs): W.append({'w':t,'s':round(a/16000+g.start_frame/100,2),'e':round(a/16000+(g.end_frame+1)/100,2)})
    i=base
    for sen in re.split(r'(?<=[.?!])\s+',re.sub(r'\s+',' ',s['text']).strip()):
        n=len(sen.split()); S.append({'a':i,'b':i+n-1,'s':W[i]['s'],'e':W[i+n-1]['e'],'text':sen}); i+=n
json.dump(W,open('words.json','w')); json.dump(S,open('sentences.json','w'),indent=0,ensure_ascii=False)
for i,s in enumerate(S,1): print(i,s['s'],s['e'],s['text'])
# check: loudness at word starts / rate outliers
for w in W:
    d=(w['e']-w['s'])/max(3,len(norm(w['w'])))
    if d>.17 or w['e']-w['s']<.05: print('odd',w)
