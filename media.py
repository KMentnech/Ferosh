import json,os,sys,urllib.request,urllib.parse,hashlib,time
OUT=sys.argv[1]; UA={"User-Agent":"Mozilla/5.0 (Macintosh) site-archive"}
m=json.load(open(os.path.join(OUT,"wp-json-media.json"))); man=json.load(open(os.path.join(OUT,"manifest.json")))
have={x["url"] for x in man if "error" not in x}
urls=[x["source_url"] for x in m if x.get("source_url")]
urls.append("https://getthisjustbrewed.com/wp-content/uploads/2025/12/marketing video.mp4")
got=0
for u in urls:
    if u in have: continue
    q=urllib.parse.quote(u,safe=":/")
    try:
        d=urllib.request.urlopen(urllib.request.Request(q,headers=UA),timeout=300).read()
        p=urllib.parse.urlparse(u).path.lstrip("/"); fp=os.path.join(OUT,"site",p); os.makedirs(os.path.dirname(fp),exist_ok=True); open(fp,"wb").write(d)
        man.append({"url":u,"path":p,"bytes":len(d),"sha256":hashlib.sha256(d).hexdigest(),"type":"media-library-original"}); got+=1; time.sleep(0.3)
    except Exception as e: man.append({"url":u,"error":str(e)}); print("fail",u,e)
json.dump(man,open(os.path.join(OUT,"manifest.json"),"w"),indent=1)
ok=[x for x in man if "error" not in x]; print("added",got,"total files",len(ok),"bytes",sum(x["bytes"] for x in ok))
