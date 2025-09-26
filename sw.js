
const CACHE_NAME = 'download-site-v1';
const ASSETS = [
  "./",
  "./index.html",
  "./assets/TABLICA EIC JANTAR.odt",
  "./assets/TABLICA IC HALNY .odt",
  "./assets/TABLICA IC HEL BIELSKO BIA¥A EXPRES.odt",
  "./assets/TABLICA IC WOùP.odt",
  "./assets/TABLICA ICEC ADRATIC EXPRES.odt",
  "./assets/TABLICA TLK Pα¥WYSEP HELSKI.odt"
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE_NAME && caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  event.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(resp => {
      const copy = resp.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(req, copy)).catch(()=>{});
      return resp;
    })).catch(() => caches.match('./index.html'))
  );
});
