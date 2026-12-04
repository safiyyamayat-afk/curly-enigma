const CACHE_NAME = 'mayat-paeds-hub-v3';
const CORE_ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(CORE_ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then((c) => c || fetch(e.request).then((r) => {
    if (r && r.status === 200) { const cl = r.clone(); caches.open(CACHE_NAME).then((ca) => ca.put(e.request, cl)); }
    return r;
  }).catch(() => caches.match('./index.html'))));
});
