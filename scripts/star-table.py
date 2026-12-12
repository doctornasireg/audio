import json,re,collections,subprocess
top=collections.defaultdict(dict)
for line in open('top.tsv',encoding='utf-8',errors='replace'):
    p=line.rstrip('\n').split('\t')
    if len(p)>=3: top[p[0]][int(p[1])]=p[2]
files=[]
for d in sorted(top):
    for i in sorted(top[d]): files.append((d,i))
idx={f:n for n,f in enumerate(files)}
src=open('/tmp/audio-repo/icu/data/spine-v3.js',encoding='utf-8').read()
spine={int(n):int(p) for n,p in re.findall(r'num:\s*(\d+),\s*id:\s*"[^"]*",\s*title:\s*"[^"]*",\s*page:\s*(\d+)',src)}
secstarts=set(int(x) for x in re.findall(r'num:\s*(\d+),\s*id:',src))  # placeholder
# section opening chapters: parse sections blocks
secs=re.findall(r'chapters:\s*\[([^\]]*)\]',src)
sec_open=set()
for s in secs:
    nums=[int(x) for x in re.findall(r'\d+',s)]
    if nums: sec_open.add(min(nums))
chap=sorted(n for n in spine if n<=63)
raw=collections.defaultdict(list)
for d in sorted(top):
    for i,t in top[d].items():
        m=re.search(r'chapter\s*(\d{1,2})',t,re.I)
        if m and int(m.group(1)) in spine: raw[int(m.group(1))].append(idx[(d,i)])
opens={}; last=-1
for n in chap:
    cand=[x for x in raw.get(n,[]) if x>last]
    if cand: opens[n]=min(cand); last=opens[n]
js='''global.window={};require('/tmp/audio-repo/icu/data/chapters.js');
var o={};Object.keys(window.CONTENT).forEach(function(k){var c=window.CONTENT[k],p={};
['defs','recall','mcqs'].forEach(function(s){((c.merged&&c.merged[s])||[]).forEach(function(x){p[x]=1;});});
o[k]={pages:Object.keys(p).map(Number),sections:!!(c.voice&&c.dur&&c.case&&c.defs&&c.recall&&c.mcqs),star:!!c.star};});
console.log(JSON.stringify(o));'''
data=json.loads(subprocess.run(['node','-e',js],capture_output=True,text=True).stdout)
spans={n:(spine[chap[i+1]]-1 if i+1<len(chap) else 556)-spine[n]+1 for i,n in enumerate(chap)}
# sentfiles exact where both opens known, else interpolate between known opens
sent={}
known=sorted(opens)
for a,b in zip(known,known[1:]):
    gapfiles=opens[b]-opens[a]; gapsum=sum(spans[n] for n in chap if a<=n<b)
    for n in range(a,b):
        sent[n]=round(gapfiles*spans[n]/gapsum)
rows=[]
for i,n in enumerate(chap):
    s=spine[n]; e=s+spans[n]-1
    sf=sent.get(n); structural=1+(1 if n in sec_open else 0)
    c=data[str(n)]; decl=len(c['pages'])
    exact=n in opens and (chap[i+1] in opens if i+1<len(chap) else True)
    new=None if sf is None else (decl>=sf-structural and c['sections'])
    rows.append({'ch':n,'range':[s,e],'span':spans[n],'sent':sf,'structural':structural,'declared':decl,
                 'now':c['star'],'new':new,'exact':exact})
starred=[r['ch'] for r in rows if r['new']]
print('STARRED',len(starred),starred)
for r in rows:
    print(f"{r['ch']:>2} {r['range'][0]}-{r['range'][1]} span{r['span']:>2} sent={r['sent']} struct={r['structural']} decl={r['declared']:>2} now={'*' if r['now'] else '-'} new={'-' if r['new'] is None else ('*' if r['new'] else '-')} {'exact' if r['exact'] else 'interp'}")
json.dump(rows,open('rows4.json','w'))
