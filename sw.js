const CACHE_VERSION = 'mayat-hub-v12.5.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './assets/css/styles.css?v=12.5',
  './assets/js/app.js?v=12.5',
  './assets/data/hub-db.js',
  './assets/data/hub-curated.js',
  './assets/data/hub-images.js',
  './assets/data/hub-registrar-manual.js?v=12.5',
  './assets/data/hub-clinical-guides.js?v=12.5'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith('mayat-hub-') && k !== CACHE_VERSION)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const isNavOrCode = event.request.mode === 'navigate' || /\.(html|js|css)$/.test(url.pathname);
  if (isNavOrCode) {
    // Network-first so fresh deployments appear immediately, with seamless offline cache fallback
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
