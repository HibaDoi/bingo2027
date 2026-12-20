const CACHE="bingo2027-v6";
const SHELL=["./","./index.html","./manifest.json","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
const keep=(req,res)=>{if(res.ok&&(req.url.startsWith(self.location.origin)||req.url.includes("fonts.g"))){const c=res.clone();caches.open(CACHE).then(x=>x.put(req,c))}return res};
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  if(r.mode==="navigate"){e.respondWith(fetch(r).then(res=>keep(r,res)).catch(()=>caches.match("./index.html")));return}
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>keep(r,res))));
});
