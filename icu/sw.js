const CACHE = 'icu-v465';
const FILES = ['./', './index.html', './style.css', './app.js', './data/chapters.js', './data/spine-v3.js', './data/summaries.js', './data/ch3content.js', './data/ch3case.js','./data/ch4scontent.js', './data/ch30case.js', './data/ch4content.js', './data/ch5content.js', './data/ch6content.js', './data/ch6case.js', './data/ch7content.js', './data/ch7case.js', './data/ch30content.js', './manifest.webmanifest', './icons/icon-48.png', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(async c => {
  // Fetch every precached file past the browser's HTTP cache, so a new version never
  // installs a stale copy of a data file that GitHub Pages is still serving with max-age.
  await Promise.all(FILES.map(async u => {
    const res = await fetch(u, { cache: 'reload' });
    if (res && res.ok) await c.put(u, res);
  }));
}).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
    return res;
  }).catch(() => caches.match('./index.html'))));
});
