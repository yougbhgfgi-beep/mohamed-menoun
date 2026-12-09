const CACHE_NAME = 'mohamed-menoun-v2';
const ASSETS = [
  './',
  './index.html',
  './css/base.css',
  './css/stages.css',
  './css/site.css',
  './js/config.js',
  './js/effects.js',
  './js/audio.js',
  './js/app.js',
  './assets/audio/tamally-maak.mp3',
  './assets/img/memory-1.jpeg',
  './assets/img/memory-2.jpeg',
  './assets/img/memory-3.jpeg',
  './assets/img/memory-4.jpeg',
  './assets/img/memory-5.jpeg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './manifest.webmanifest'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE_NAME).then(c => c.put(e.request, copy)).catch(()=>{});
      return res;
    }).catch(() => cached))
  );
});

