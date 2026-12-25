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
    for p in sorted(glob.glob('src/scenes/tr[1-9].tsx')):
        x=open(p).read(); d={m[1]:(int(m[2]),m[3]) for m in re.finditer(r"const (\w+) = (?:sc|metal)\((\d+), (?:null|\d|'(\w+)')",x)}
        for n in re.search(r'export const TR\d: SceneDef\[\] = \[(.*?)\]',x,re.S)[1].replace('\n',' ').split(','):
            n=n.strip()
            if n: out.append((p[-7:-4]+'.'+n,d[n]))
    st=[max(0,(cue(a,w) if w else S[a-1]['s'])-1/3) for _,(a,w) in out]; st[0]=0
    en=st[1:]+[S[-1]['e']+2.5]
    return [(n,a,b) for (n,_),a,b in zip(out,st,en)]
if __name__=='__main__':
    us=[float(a) for a in sys.argv[1:]]
    for n,a,b in scenes():
        if not us: print(n,round(a,2),round(b-a,2))
        for u in us: print(round(a+u*(b-a),2),end=' ')
