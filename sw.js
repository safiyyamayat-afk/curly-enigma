/* Mayat Study Hub v35.0 — Local-First PWA Service Worker */
const CACHE_VERSION = 'mayat-hub-v35.5';

const CORE_PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/img/icon-192.png',
  './assets/img/icon-512.png',
  './assets/img/naushad-family-hero.webp?v=25.0',
  './assets/img/mode-home.webp',
  './assets/img/mode-work.webp',
  './assets/css/styles.css?v=35.5',
  './assets/css/wits-mmed.css?v=35.5',
  './assets/css/ux-v33.css?v=35.5',
  './assets/vendor/tailwind.min.js',
  './assets/vendor/chart.umd.min.js',
  './assets/vendor/lucide.min.js',
  './assets/vendor/supabase.min.js',
  './assets/data/hub-db.js?v=35.5',
  './assets/data/hub-neonatal-resus-addon.js?v=35.5',
  './assets/js/hub-calc-utils.js?v=35.5',
  './assets/js/hub-backup-srs.js?v=35.5',
  './assets/js/patient-context.js?v=35.5',
  './assets/js/bedside-scores-module.js?v=35.5',
  './assets/js/biostats-ebm-module.js?v=35.5',
  './assets/js/wits-mmed-module.js?v=35.5',
  './assets/data/hub-images.js?v=35.5',
  './assets/data/hub-registrar-manual.js?v=35.5',
  './assets/data/hub-clinical-guides.js?v=35.5',
  './assets/data/hub-dosing-formulary.js?v=35.5',
  './assets/js/stock-converter.js?v=35.5',
  './assets/js/dosing-calculator-module.js?v=35.5',
  './assets/data/hub-neonatology-v30.js?v=35.5',
  './assets/js/neonatal-module.js?v=35.5',
  './assets/js/fluids-dka-module.js?v=35.5',
  './assets/js/growth-bp-module.js?v=35.5',
  './assets/js/road-to-health-module.js?v=35.5',
  './assets/js/hiv-tb-module.js?v=35.5',
  './assets/data/hub-apls.js?v=35.5',
  './assets/js/apls-module.js?v=35.5',
  './assets/data/hub-stg-eml.js?v=35.5',
  './assets/js/stg-module.js?v=35.5',
  './assets/data/hub-chbah-2024.js?v=35.5',
  './assets/data/hub-radiology-v35.js?v=35.5',
  './assets/data/hub-fc-paed-part2-intense.js?v=35.5',
  './assets/data/hub-reference-library.js?v=35.5',
  './assets/js/reference-library-module.js?v=35.5',
  './assets/js/chbah-protocols-module.js?v=35.5',
  './assets/data/hub-blood-gas.js?v=35.5',
  './assets/js/blood-gas-module.js?v=35.5',
  './assets/js/mindmap-module.js?v=35.5',
  './assets/js/scanner-sanitiser.js?v=35.5',
  './assets/js/scanner-kb.js?v=35.5',
  './assets/data/hub-ventilators.js?v=35.5',
  './assets/js/ventilator-module.js?v=35.5',
  './assets/data/hub-crash-tox-abx.js?v=35.5',
  './assets/js/crash-card-module.js?v=35.5',
  './assets/js/tox-blood-module.js?v=35.5',
  './assets/js/abx-stewardship-module.js?v=35.5',
  './assets/data/hub-palf.js?v=35.5',
  './assets/js/palf-module.js?v=35.5',
  './assets/data/hub-tb-hiv-corner.js?v=35.5',
  './assets/js/tb-hiv-corner-module.js?v=35.5',
  './assets/data/hub-specialty-emergencies.js?v=35.5',
  './assets/js/specialty-emergencies-module.js?v=35.5',
  './assets/data/hub-paed-protocols.js?v=35.5',
  './assets/js/paed-protocols-module.js?v=35.5',
  './assets/js/sound-lab-module.js?v=35.5',
  './assets/js/safety-triage-module.js?v=35.5',
  './assets/js/iv-clash-guard-module.js?v=35.5',
  './assets/js/trajectory-engine-module.js?v=35.5',
  './assets/js/growth-detective-module.js?v=35.5',
  './assets/js/realtime-pt-module.js?v=35.5',
  './assets/js/scanner-module.js?v=35.5',
  './assets/js/ward-beds-module.js?v=35.5',
  './assets/data/rounding-conditions-data.js?v=35.5',
  './assets/js/ward-round-module.js?v=35.5',
  './assets/js/wits-hod-module.js?v=35.5',
  './assets/data/hub-lab-ddx.js?v=35.5',
  './assets/data/hub-easy-paeds-pathophys.js?v=35.5',
  './assets/data/hub-study-guide-v29.js?v=35.5',
  './assets/js/study-guide-engine.js?v=35.5',
  './assets/js/unified-topic-view.js?v=35.5',
  './assets/js/smart-search-engine.js?v=35.5',
  './assets/js/cockpit-ux.js?v=35.5',
  './assets/js/app.js?v=35.5',
  './assets/js/ux-v33-upgrade.js?v=35.5',
  './assets/data/hub-curated.js',
  './assets/data/hub-nelson-7e.js',
  './assets/data/hub-mcq-note-map.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => Promise.allSettled(CORE_PRECACHE.map((u) => cache.add(u))))
      .finally(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((k) => k !== CACHE_VERSION)
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (!event.data || event.data.type !== 'CACHE_ALL_OFFLINE') return;
  const urls = Array.isArray(event.data.urls) ? event.data.urls : [];
  event.waitUntil(
    caches.open(CACHE_VERSION).then(async (cache) => {
      let cachedCount = 0;
      for (const u of urls) {
        try {
          const resp = await fetch(u, { cache: 'no-cache' });
          if (resp && resp.ok) {
            await cache.put(u, resp.clone());
            cachedCount++;
          }
        } catch (_) {}
      }
      const clients = await self.clients.matchAll();
      clients.forEach((c) => c.postMessage({ type: 'CACHE_ALL_DONE', count: cachedCount, total: urls.length }));
    })
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Cache-First for static images and vendored libraries
  if (url.pathname.includes('/assets/img/') || url.pathname.includes('/assets/vendor/')) {
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, copy));
          }
          return response;
        });
      })
    );
    return;
  }

  // Network-First for HTML / CSS / JS / Data — NEVER fall back to index.html for JS/CSS assets!
  const isNav = event.request.mode === 'navigate' || (event.request.headers.get('accept') || '').includes('text/html');
  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }).then((c) => {
        if (c) return c;
        if (isNav) return caches.match('./index.html');
        return new Response('', { status: 503, statusText: 'Offline asset unavailable' });
      }))
  );
});
