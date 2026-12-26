"""scene windows: wins.py u [u2 ...] [--from N --to M] prints a time inside every scene at fraction u of its window"""
import json,re,sys,glob
W=json.load(open('src/data/words.json'));S=json.load(open('src/data/sentences.json'))
nm=lambda x:re.sub(r"'s$",'',re.sub(r"[^a-z0-9']",'',x.lower()))
def cue(n,t):
    s=S[n-1]
    for i in range(s['a'],s['b']+1):
        if nm(W[i]['w']).startswith(nm(t)): return W[i]['s']
    raise SystemExit(f'cue {n} {t}')
def scenes():
    out=[]
    for p in sorted(glob.glob('src/scenes/rv[1-9].tsx')):
        for m in re.finditer(r"^  q\((\d+), (?:null|'(\w+)')",open(p).read(),re.M): out.append((p[-7:-4]+'.'+m[1]+(m[2] or ''),(int(m[1]),m[2])))
    st=[max(0,(cue(a,w) if w else S[a-1]['s'])-1/3) for _,(a,w) in out]; st[0]=0
    en=st[1:]+[S[-1]['e']+2.5]
    return [(n,a,b) for (n,_),a,b in zip(out,st,en)]
if __name__=='__main__':
    us=[float(a) for a in sys.argv[1:]]
    for n,a,b in scenes():
        if not us: print(n,round(a,2),round(b-a,2))
        for u in us: print(round(a+u*(b-a),2),end=' ')
