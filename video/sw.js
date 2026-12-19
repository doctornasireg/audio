// ستوديو: بيخلي التطبيق يفتح من الشاشة الرئيسية ويشتغل والنت ضعيف.
// نسخة الكاش بتتغير مع كل نشر، وكل طلب بيحاول الشبكة الأول، فالتحديث بيوصل لوحده.
const BUILD = '2612191408';
const CACHE = 'studio-' + BUILD;
const SHELL = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.webmanifest',
  './lib/scene.js',
  './lib/director.js',
  './lib/orders.js',
  './lib/history.js',
  './lib/gl.js',
  './lib/engine.js',
  './lib/tts.js',
  './lib/render.js',
  './lib/styles.js',
  './lib/mediabunny.mjs',
  './lib/three/three.module.js',
  './lib/three/postprocessing/EffectComposer.js',
  './lib/three/postprocessing/RenderPass.js',
  './lib/three/postprocessing/ShaderPass.js',
  './lib/three/postprocessing/MaskPass.js',
  './lib/three/postprocessing/Pass.js',
  './lib/three/postprocessing/UnrealBloomPass.js',
  './lib/three/postprocessing/OutputPass.js',
  './lib/three/postprocessing/BokehPass.js',
  './lib/three/shaders/CopyShader.js',
  './lib/three/shaders/LuminosityHighPassShader.js',
  './lib/three/shaders/OutputShader.js',
  './lib/three/shaders/BokehShader.js',
  './fonts/cairo-arabic.woff2',
  './fonts/cairo-bold.woff2',
  './fonts/cairo.woff2',
  './fonts/arefruqaa.woff2',
  './fonts/lalezar.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // one bad file must not break the install
    await Promise.all(SHELL.map((u) => cache.add(u).catch(() => null)));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // user uploads never come through here: they are blob: URLs in memory
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      // no-cache: always revalidate with the server, so a new deploy reaches an installed copy
      // on the next open instead of sitting behind the browser's HTTP cache
      const fresh = await fetch(req, { cache: 'no-cache' });
      if (fresh && fresh.ok) cache.put(req, fresh.clone());
      return fresh;
    } catch (err) {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === 'navigate') {
        const shell = await cache.match('./index.html');
        if (shell) return shell;
      }
      throw err;
    }
  })());
});
