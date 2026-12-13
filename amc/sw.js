const C='amc-v6';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const NET='/audio/amc/';
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(u.pathname.endsWith('.mp3'))return;
 const fresh=(u.origin===location.origin)&&(e.request.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('.js'));
 if(fresh){e.respondWith(fetch(e.request).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put(e.request,c));return n}).catch(()=>caches.open(C).then(c=>c.match(e.request)).then(r=>r||Response.error())));return}
 e.respondWith(caches.open(C).then(c=>c.match(e.request).then(r=>{const f=fetch(e.request).then(n=>{c.put(e.request,n.clone());return n}).catch(()=>r);return r||f})));
});
