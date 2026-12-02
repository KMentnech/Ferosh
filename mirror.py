import sys, re, os, json, hashlib, urllib.request, urllib.parse, time, html
BASE="https://getthisjustbrewed.com"; OUT=sys.argv[1]; HOST="getthisjustbrewed.com"
UA={"User-Agent":"Mozilla/5.0 (Macintosh) site-archive"}
seen={}; queue=[]
def get(u):
    r=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60); return r.read(), r.headers.get("content-type","")
def save(u,data):
    p=urllib.parse.urlparse(u); path=p.path.lstrip("/") or "index.html"
    if path.endswith("/"): path+="index.html"
    if p.query: path+="__"+hashlib.sha1(p.query.encode()).hexdigest()[:8]
    fp=os.path.join(OUT,"site",path); os.makedirs(os.path.dirname(fp),exist_ok=True)
    open(fp,"wb").write(data); return path
def same(u): return urllib.parse.urlparse(u).netloc in (HOST,"www."+HOST)
def links(text,base):
    out=set()
    for m in re.finditer(r'(?:src|href|data-src|data-lazy-src|poster)=["\']([^"\']+)["\']',text): out.add(m.group(1))
    for m in re.finditer(r'srcset=["\']([^"\']+)["\']',text):
        for part in m.group(1).split(","): out.add(part.strip().split(" ")[0])
    for m in re.finditer(r'url\(["\']?([^"\')]+)["\']?\)',text): out.add(m.group(1))
    res=set()
    for l in out:
        l=html.unescape(l.strip())
        if not l or l.startswith(("data:","mailto:","tel:","#","javascript:")): continue
        full=urllib.parse.urljoin(base,l).split("#")[0]
        if same(full): res.add(full)
    return res
# seeds: sitemap index + sub-sitemaps + REST exports
for u in [BASE+"/wp-sitemap.xml"]:
    try:
        d,_=get(u); save(u,d)
        subs=re.findall(r'<loc>([^<]+)</loc>',d.decode())
        for s in subs:
            d2,_=get(s); save(s,d2); queue+=re.findall(r'<loc>([^<]+)</loc>',d2.decode())
    except Exception as e: print("sitemap fail",u,e)
for ep in ["pages","posts","media","categories"]:
    u=f"{BASE}/wp-json/wp/v2/{ep}?per_page=100"
    try: d,_=get(u); open(os.path.join(OUT,f"wp-json-{ep}.json"),"wb").write(d); print("rest",ep,len(d))
    except Exception as e: print("rest fail",ep,e)
queue=[BASE+"/"]+[q for q in queue if same(q)]
manifest=[]
while queue:
    u=queue.pop(0)
    if u in seen: continue
    try:
        d,ct=get(u); seen[u]=True; path=save(u,d)
        manifest.append({"url":u,"path":path,"bytes":len(d),"sha256":hashlib.sha256(d).hexdigest(),"type":ct})
        if ct.startswith("text/html") or ct.startswith("text/css"):
            for l in links(d.decode("utf-8","replace"),u):
                if l not in seen and l not in queue: queue.append(l)
        time.sleep(0.4)
    except Exception as e:
        seen[u]=True; manifest.append({"url":u,"error":str(e)}); print("fail",u,e)
json.dump(manifest,open(os.path.join(OUT,"manifest.json"),"w"),indent=1)
ok=[m for m in manifest if "error" not in m]; print("files",len(ok),"errors",len(manifest)-len(ok),"bytes",sum(m["bytes"] for m in ok))
print("html",sum(1 for m in ok if m["type"].startswith("text/html")))
