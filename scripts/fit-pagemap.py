import re,collections,json
rows=collections.defaultdict(dict); tops=collections.defaultdict(dict)
for line in open('foot.tsv',encoding='utf-8',errors='replace'):
    p=line.rstrip('\n').split('\t')
    if len(p)<3: continue
    rows[p[0]][int(p[1])]=[int(x) for x in re.findall(r'\b(\d{2,3})\b',p[2]) if 12<=int(x)<=600]
for line in open('top.tsv',encoding='utf-8',errors='replace'):
    p=line.rstrip('\n').split('\t')
    if len(p)<3: continue
    m=re.search(r'chapter\s*(\d{1,2})',p[2],re.I)
    if m: tops[p[0]][int(p[1])]=int(m.group(1))
short={d[:3]:d for d in rows}
spine=json.load(open('spine.json'))
spine={int(k):v for k,v in spine.items() if int(k)<=63}
BOUND={'c01':{1:1},'c02':{1:35},'c03':{1:70},'c04':{19:124,34:143,35:144},'c05':{1:145},'c06':{1:182},'c07':{1:221,21:242,22:244,33:256,34:257,35:258},'c08':{1:259,27:286,28:287,29:289,30:291,31:292,33:294,34:296,35:297,36:298},'c09':{18:307,19:308},'c10':{1:325},'c11':{1:360},'c12':{1:396},'c13':{1:434},'c14':{1:468},'c15':{1:500,32:534},'c16':{1:535,2:536,3:537}}
out={}
for k in sorted(short):
    d=short[k]; seq=sorted(rows[d]); conf={}
    for i,p in BOUND.get(k,{}).items(): conf[i]=p
    for i,ch in tops[d].items():
        if ch in spine: conf[i]=spine[ch]
    # add footer digits that are consistent with the chapter anchors (or unique globally)
    changed=True; passes=0
    while changed and passes<8:
        changed=False; passes+=1
        items=sorted(conf.items())
        bounds=[]
        for idx,(i1,p1) in enumerate(items):
            nxt=items[idx+1] if idx+1<len(items) else None
            for i in seq:
                if i<=i1 or (nxt and i>=nxt[0]) or i in conf: continue
                ok=[c for c in rows[d].get(i,[]) if 0<c-p1<=i-i1 and (nxt is None or (0<nxt[1]-c<=nxt[0]-i))]
                ok=sorted(set(ok))
                if len(ok)==1: conf[i]=ok[0]; changed=True
        items=sorted(conf.items())
        for idx in range(len(items)-1):
            i1,p1=items[idx]; i2,p2=items[idx+1]
            F=i2-i1-1; P=p2-p1-1
            if F==P:
                for j in range(1,F+1): conf[i1+j]=p1+j
                changed=True
    items=sorted(conf.items())
    if not items:
        out[k]={'anchors':0,'uploaded':[],'ambiguous':[],'files':len(seq)}; print(k,'no anchors',len(seq)); continue
    uploaded=set(); ambiguous=[]
    for idx,(i1,p1) in enumerate(items):
        uploaded.add(p1)
        if idx+1<len(items):
            i2,p2=items[idx+1]; F=i2-i1-1; P=p2-p1-1
            if F>=P: uploaded|=set(range(p1+1,p2))
            else: ambiguous.append([p1+1,p2-1,P-F])
    lead=[1,items[0][1]-1,items[0][1]-items[0][0]] if items[0][0]>1 else None
    trail=[items[-1][1]+1,items[-1][1]+(seq[-1]-items[-1][0]),seq[-1]-items[-1][0]] if seq[-1]>items[-1][0] else None
    out[k]={'anchors':len(items),'uploaded':sorted(uploaded),'ambiguous':ambiguous,'lead':lead,'trail':trail,'files':len(seq)}
    print(k,'anchors',len(items),'uploaded',len(uploaded),'amb',ambiguous,'lead',lead,'trail',trail)
json.dump(out,open('pagemap3.json','w'),indent=0)
allup=set(); amb=set()
for k,v in out.items():
    allup|=set(v['uploaded'])
    for a,b,n in v['ambiguous']: amb|=set(range(a,b+1))
    if v.get('lead') and v['lead'][2]>0: amb|=set(range(v['lead'][0],v['lead'][1]+1))
    if v.get('trail') and v['trail'][2]>0: amb|=set(range(v['trail'][0],v['trail'][1]+1))
print('uploaded',len(allup),min(allup),max(allup),'ambiguous pages',len(amb))
json.dump({'uploaded':sorted(allup),'ambiguous':sorted(amb)},open('pages-uploaded.json','w'))
