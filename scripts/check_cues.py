import json,re,sys,unicodedata
def norm(s): return re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
for f in sys.argv[1:]:
    src=open(f).read(); m=re.search(r'data/(\w+)\.audio\.json',src)
    d=json.load(open('src/data/%s.audio.json'%m.group(1)))
    sc={s['id']:s for s in d['scenes']}
    bad=0
    for c in re.finditer(r'\bw\("(\w+)",\s*"([^"]+)"(?:,\s*(\d+))?\)',src):
        s,word,nth=c.group(1),c.group(2),int(c.group(3) or 0)
        if s not in sc: print(f,'NO SCENE',s); bad+=1; continue
        a=sc[s]['from']/30; b=(sc[s]['from']+sc[s]['dur'])/30
        hits=[x for x in d['words'] if a-0.01<=x['start']<b and norm(x['text']).startswith(norm(word))]
        if len(hits)<=nth: print(f,'MISS',s,word,nth,len(hits)); bad+=1
    ids=set(re.findall(r'^  (\w):\s*\{',src,re.M))
    if ids!=set(sc): print(f,'scenes differ',sorted(ids^set(sc)))
    print(f,'ok' if not bad else bad)
