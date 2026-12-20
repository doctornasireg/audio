// Service worker: the app must update itself without reinstalling.
const CACHE = 'tutor-v632';
const SHELL = ["./", "./index.html", "./style.css", "./app.js", "./attention.js", "./data/lesson3.js", "./data/book.js", "./data/media-map.js", "./data/science.js", "./data/lesson4.js", "./data/u1l1.js", "./data/ar1.js", "./data/u1l2.js", "./data/u1l3.js", "./data/u1l4.js", "./data/u2l1.js", "./data/u2l2.js", "./data/u2l3.js", "./data/u2l4.js", "./data/voice.js", "./data/spoken.js", "./manifest.json", "./icon-192.png", "./icon-512.png", "./img/coast.jpg", "./img/depr.jpg", "./img/flood.jpg", "./img/forms.jpg", "./img/island.jpg", "./img/sec_c1.jpg", "./img/sec_d1.jpg", "./img/sec_f1.jpg", "./img/sec_f2.jpg", "./img/sec_f3.jpg", "./img/sec_f4.jpg", "./img/sec_f5.jpg", "./img/sec_f6.jpg", "./img/sec_i1.jpg", "./img/sec_p1.jpg", "./img/sec_r1.jpg", "./img/sec_s1.jpg", "./img/sec_s2.jpg", "./img/sec_w1.jpg", "./img/topic_c8.jpg", "./img/topic_k1.jpg", "./img/topic_k2.jpg", "./img/topic_k3.jpg", "./img/topic_k4.jpg", "./img/topic_r1.jpg", "./img/topic_r2.jpg", "./img/topic_r3.jpg", "./img/topic_r4.jpg", "./img/u1_r1.svg", "./img/u1_r2.svg", "./img/u1_r3.svg", "./img/u1_r4.svg", "./img/u2_r1.svg", "./img/u2_r2.svg", "./img/u2_r3.svg", "./img/u2_r4.svg", "./img/u3_r1.svg", "./img/u3_r2.svg", "./img/u3_r3.svg", "./img/u3_r4.svg", "./img/u4_r1.svg", "./img/u4_r2.svg", "./img/u4_r3.svg", "./img/u4_r4.svg", "./img/u5_r1.svg", "./img/u5_r2.svg", "./img/u5_r3.svg", "./img/u5_r4.svg", "./img/u5_r5.svg", "./img/u6_r1.svg", "./img/u6_r2.svg", "./img/u6_r3.svg", "./img/u6_r4.svg", "./img/u6_r5.svg", "./img/u7_r1.svg", "./img/u7_r2.svg", "./img/u7_r3.svg", "./img/u7_r4.svg", "./img/u7_r5.svg", "./img/u8_r1.svg", "./img/u8_r2.svg", "./img/u8_r3.svg", "./img/u8_r4.svg", "./img/u8_r5.svg", "./img/u1l4_c8.jpg", "./img/u1l4_c9.jpg", "./img/u2l1_c5.jpg", "./img/u2l2_c9.jpg", "./img/u2l2_r5.jpg", "./img/u2l3_c1.jpg", "./img/u2l3_c2.jpg", "./img/u2l3_c8.jpg", "./img/u2l3_r1.jpg", "./img/u2l4_c1.jpg", "./img/u2l4_r1.jpg", "./img/u2l4_r2.jpg", "./img/u2l4_r3.jpg", "./img/u2l4_r4.jpg", "./img/u2l4_r5.jpg", "./img/u2l5_c1.jpg", "./img/u2l5_c2.jpg", "./img/u2l5_c3.jpg", "./img/u2l5_c8.jpg", "./img/u2l5_r1.jpg", "./img/u2l5_r2.jpg", "./img/u2l5_r3.jpg", "./img/u3l1_r2.jpg", "./img/u3l1_r3.jpg", "./img/u3l2_r2.jpg", "./img/u3l2_r4.jpg"];

self.addEventListener('install', (e) => {
 e.waitUntil((async () => {
 const c = await caches.open(CACHE);
 for (const u of SHELL) { try { await c.add(new Request(u, {cache: 'reload'})); } catch (err) {} }
 self.skipWaiting();
 })());
});

self.addEventListener('activate', (e) => {
 e.waitUntil((async () => {
 const keys = await caches.keys();
 await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
 await self.clients.claim();
 })());
});

self.addEventListener('fetch', (e) => {
 const req = e.request;
 if (req.method !== 'GET') return;
 const url = new URL(req.url);
 const same = url.origin === self.location.origin;

 if (req.mode === 'navigate') {
 e.respondWith((async () => {
 try {
 const fresh = await fetch(req, {cache: 'no-store'});
 const c = await caches.open(CACHE);
 c.put('./index.html', fresh.clone());
 return fresh;
 } catch (err) {
 const c = await caches.open(CACHE);
 return (await c.match('./index.html')) || (await c.match('./')) || Response.error();
 }
 })());
 return;
 }

 if (!same) return;

 // الصوت والفيديو ما يتخزّنوش في الكاش: طلب المدى (Range) لو اتخزّن بيحلّ
 // محل الملف كله، والطلب اللي بعده بيرجّع نفس الجزء الغلط.
 if (req.headers.has('range')) return;
 if (/\.(mp3|mp4)$/.test(url.pathname)) return;

 if (/\.(js|css|json)$/.test(url.pathname)) {
 e.respondWith((async () => {
 try {
 const fresh = await fetch(req, {cache: 'no-store'});
 const c = await caches.open(CACHE);
 c.put(req, fresh.clone());
 return fresh;
 } catch (err) {
 return (await caches.match(req)) || Response.error();
 }
 })());
 return;
 }

 e.respondWith((async () => {
 const c = await caches.open(CACHE);
 const hit = await c.match(req);
 if (hit) return hit;
 try {
 const fresh = await fetch(req);
 if (fresh && (fresh.status === 200 || fresh.status === 206)) c.put(req, fresh.clone());
 return fresh;
 } catch (err) {
 return hit || Response.error();
 }
 })());
});
