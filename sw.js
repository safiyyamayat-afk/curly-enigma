/* Mayat Study Hub v37.0 — Local-First PWA Service Worker */
<<<<<<< Updated upstream
const CACHE_VERSION = 'mayat-hub-v37.1';
=======
const CACHE_VERSION = 'mayat-hub-v37.3';
>>>>>>> Stashed changes

const CORE_PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/img/icon-192.png',
  './assets/img/icon-512.png',
  './assets/img/naushad-family-hero.webp?v=25.0',
  './assets/img/mode-home.webp',
  './assets/img/mode-work.webp',
<<<<<<< Updated upstream
  './assets/css/styles.css?v=37.1',
  './assets/css/wits-mmed.css?v=37.1',
  './assets/css/ux-v33.css?v=37.1',
  './assets/css/nav-v362.css?v=37.1',
  './assets/css/tokens.css?v=37.1',
=======
  './assets/css/styles.css?v=37.3',
  './assets/css/wits-mmed.css?v=37.3',
  './assets/css/ux-v33.css?v=37.3',
  './assets/css/nav-v362.css?v=37.3',
  './assets/css/tokens.css?v=37.3',
>>>>>>> Stashed changes
  './assets/vendor/tailwind.min.js',
  './assets/vendor/chart.umd.min.js',
  './assets/vendor/lucide.min.js',
  './assets/vendor/supabase.min.js',
<<<<<<< Updated upstream
  './assets/data/hub-db.js?v=37.1',
  './assets/data/hub-neonatal-resus-addon.js?v=37.1',
  './assets/js/hub-calc-utils.js?v=37.1',
  './assets/js/hub-backup-srs.js?v=37.1',
  './assets/js/patient-context.js?v=37.1',
  './assets/js/bedside-scores-module.js?v=37.1',
  './assets/js/biostats-ebm-module.js?v=37.1',
  './assets/js/wits-mmed-module.js?v=37.1',
  './assets/data/hub-images.js?v=37.1',
  './assets/data/hub-registrar-manual.js?v=37.1',
  './assets/data/hub-clinical-guides.js?v=37.1',
  './assets/data/hub-dosing-formulary.js?v=37.1',
  './assets/js/stock-converter.js?v=37.1',
  './assets/js/dosing-calculator-module.js?v=37.1',
  './assets/data/hub-neonatology-v30.js?v=37.1',
  './assets/js/neonatal-module.js?v=37.1',
  './assets/js/fluids-dka-module.js?v=37.1',
  './assets/js/growth-bp-module.js?v=37.1',
  './assets/js/road-to-health-module.js?v=37.1',
  './assets/js/hiv-tb-module.js?v=37.1',
  './assets/data/hub-apls.js?v=37.1',
  './assets/js/apls-module.js?v=37.1',
  './assets/data/hub-stg-eml.js?v=37.1',
  './assets/data/hub-phc-appendices-2026.js?v=37.1',
  './assets/js/stg-module.js?v=37.1',
  './assets/data/hub-chbah-2024.js?v=37.1',
  './assets/data/hub-radiology-v35.js?v=37.1',
  './assets/data/hub-fc-paed-part2-intense.js?v=37.1',
  './assets/data/hub-study-notes-v356.js?v=37.1',
  './assets/data/hub-talley-exam-atlas.js?v=37.1',
=======
  './assets/data/hub-db.js?v=37.3',
  './assets/data/hub-neonatal-resus-addon.js?v=37.3',
  './assets/js/hub-calc-utils.js?v=37.3',
  './assets/js/hub-backup-srs.js?v=37.3',
  './assets/js/patient-context.js?v=37.3',
  './assets/js/bedside-scores-module.js?v=37.3',
  './assets/js/biostats-ebm-module.js?v=37.3',
  './assets/js/wits-mmed-module.js?v=37.3',
  './assets/data/hub-images.js?v=37.3',
  './assets/data/hub-registrar-manual.js?v=37.3',
  './assets/data/hub-clinical-guides.js?v=37.3',
  './assets/data/hub-dosing-formulary.js?v=37.3',
  './assets/js/stock-converter.js?v=37.3',
  './assets/js/dosing-calculator-module.js?v=37.3',
  './assets/data/hub-neonatology-v30.js?v=37.3',
  './assets/js/neonatal-module.js?v=37.3',
  './assets/js/fluids-dka-module.js?v=37.3',
  './assets/js/growth-bp-module.js?v=37.3',
  './assets/js/road-to-health-module.js?v=37.3',
  './assets/js/hiv-tb-module.js?v=37.3',
  './assets/data/hub-apls.js?v=37.3',
  './assets/js/apls-module.js?v=37.3',
  './assets/data/hub-stg-eml.js?v=37.3',
  './assets/data/hub-phc-appendices-2026.js?v=37.3',
  './assets/js/stg-module.js?v=37.3',
  './assets/data/hub-chbah-2024.js?v=37.3',
  './assets/data/hub-radiology-v35.js?v=37.3',
  './assets/data/hub-fc-paed-part2-intense.js?v=37.3',
  './assets/data/hub-study-notes-v356.js?v=37.3',
  './assets/data/hub-talley-exam-atlas.js?v=37.3',
>>>>>>> Stashed changes
  './assets/img/hub/fc2_growth_sam_wasting.webp',
  './assets/img/hub/fc2_growth_chronic_stunting.webp',
  './assets/img/hub/fc2_growth_ghd_crossing.webp',
  './assets/img/hub/fc2_growth_rett_microcephaly.webp',
  './assets/img/hub/fc2_growth_hydrocephalus_macro.webp',
  './assets/img/hub/fc2_growth_endocrine_obesity.webp',
  './assets/img/hub/fc2_tb_cxr_patterns.webp',
  './assets/img/hub/fc2_spiro_asthma_bdr.webp',
  './assets/img/hub/fc2_spiro_fixed_subglottic.webp',
  './assets/img/hub/fc2_spiro_restrictive_ild.webp',
  './assets/img/hub/fc2_ecg_svt_adenosine.webp',
  './assets/img/hub/fc2_ecg_hyperkalaemia_stages.webp',
  './assets/img/hub/fc2_ecg_lqts_prolonged.webp',
  './assets/img/hub/fc2_ecg_neonatal_chb.webp',
  './assets/img/hub/fc2_smear_microcytic_mentzer.webp',
  './assets/img/hub/fc2_complement_nephritis_curve.webp',
  './assets/img/hub/fc2_dka_effective_osmolality.webp',
  './assets/img/hub/fc2_audiogram_ome_vs_snhl.webp',
  './assets/img/hub/fc2_bilirubin_nice_phototherapy.webp',
  './assets/img/hub/fc2_abg_compensation_map.webp',
<<<<<<< Updated upstream
  './assets/data/hub-reference-library.js?v=37.1',
  './assets/js/reference-library-module.js?v=37.1',
  './assets/js/chbah-protocols-module.js?v=37.1',
  './assets/data/hub-blood-gas.js?v=37.1',
  './assets/js/blood-gas-module.js?v=37.1',
  './assets/js/mindmap-module.js?v=37.1',
  './assets/js/scanner-sanitiser.js?v=37.1',
  './assets/js/scanner-kb.js?v=37.1',
  './assets/data/hub-ventilators.js?v=37.1',
  './assets/js/ventilator-module.js?v=37.1',
  './assets/data/hub-crash-tox-abx.js?v=37.1',
  './assets/js/crash-card-module.js?v=37.1',
  './assets/js/tox-blood-module.js?v=37.1',
  './assets/js/abx-stewardship-module.js?v=37.1',
  './assets/data/hub-palf.js?v=37.1',
  './assets/js/palf-module.js?v=37.1',
  './assets/data/hub-tb-hiv-corner.js?v=37.1',
  './assets/js/tb-hiv-corner-module.js?v=37.1',
  './assets/data/hub-specialty-emergencies.js?v=37.1',
  './assets/js/specialty-emergencies-module.js?v=37.1',
  './assets/data/hub-paed-protocols.js?v=37.1',
  './assets/js/paed-protocols-module.js?v=37.1',
  './assets/js/sound-lab-module.js?v=37.1',
  './assets/js/safety-triage-module.js?v=37.1',
  './assets/js/iv-clash-guard-module.js?v=37.1',
  './assets/js/trajectory-engine-module.js?v=37.1',
  './assets/js/growth-detective-module.js?v=37.1',
  './assets/js/realtime-pt-module.js?v=37.1',
  './assets/js/scanner-module.js?v=37.1',
  './assets/js/ward-beds-module.js?v=37.1',
  './assets/data/rounding-conditions-data.js?v=37.1',
  './assets/js/ward-round-module.js?v=37.1',
  './assets/js/wits-hod-module.js?v=37.1',
  './assets/data/hub-lab-ddx.js?v=37.1',
  './assets/data/hub-easy-paeds-pathophys.js?v=37.1',
  './assets/data/hub-study-guide-v29.js?v=37.1',
  './assets/js/study-guide-engine.js?v=37.1',
  './assets/js/unified-topic-view.js?v=37.1',
  './assets/js/smart-search-engine.js?v=37.1',
  './assets/js/cockpit-ux.js?v=37.1',
  './assets/js/app.js?v=37.1',
  './assets/js/ux-v33-upgrade.js?v=37.1',
  './assets/js/nav-v362-pillars.js?v=37.1',
  './assets/js/cockpit-v37.js?v=37.1',
=======
  './assets/data/hub-reference-library.js?v=37.3',
  './assets/js/reference-library-module.js?v=37.3',
  './assets/js/chbah-protocols-module.js?v=37.3',
  './assets/data/hub-blood-gas.js?v=37.3',
  './assets/js/blood-gas-module.js?v=37.3',
  './assets/js/mindmap-module.js?v=37.3',
  './assets/js/scanner-sanitiser.js?v=37.3',
  './assets/js/scanner-kb.js?v=37.3',
  './assets/data/hub-ventilators.js?v=37.3',
  './assets/js/ventilator-module.js?v=37.3',
  './assets/data/hub-crash-tox-abx.js?v=37.3',
  './assets/js/crash-card-module.js?v=37.3',
  './assets/js/tox-blood-module.js?v=37.3',
  './assets/js/abx-stewardship-module.js?v=37.3',
  './assets/data/hub-palf.js?v=37.3',
  './assets/js/palf-module.js?v=37.3',
  './assets/data/hub-tb-hiv-corner.js?v=37.3',
  './assets/js/tb-hiv-corner-module.js?v=37.3',
  './assets/data/hub-specialty-emergencies.js?v=37.3',
  './assets/js/specialty-emergencies-module.js?v=37.3',
  './assets/data/hub-paed-protocols.js?v=37.3',
  './assets/js/paed-protocols-module.js?v=37.3',
  './assets/js/sound-lab-module.js?v=37.3',
  './assets/js/safety-triage-module.js?v=37.3',
  './assets/js/iv-clash-guard-module.js?v=37.3',
  './assets/js/trajectory-engine-module.js?v=37.3',
  './assets/js/growth-detective-module.js?v=37.3',
  './assets/js/realtime-pt-module.js?v=37.3',
  './assets/js/scanner-module.js?v=37.3',
  './assets/js/ward-beds-module.js?v=37.3',
  './assets/data/rounding-conditions-data.js?v=37.3',
  './assets/js/ward-round-module.js?v=37.3',
  './assets/js/wits-hod-module.js?v=37.3',
  './assets/data/hub-lab-ddx.js?v=37.3',
  './assets/data/hub-easy-paeds-pathophys.js?v=37.3',
  './assets/data/hub-study-guide-v29.js?v=37.3',
  './assets/js/study-guide-engine.js?v=37.3',
  './assets/js/unified-topic-view.js?v=37.3',
  './assets/js/smart-search-engine.js?v=37.3',
  './assets/js/cockpit-ux.js?v=37.3',
  './assets/js/app.js?v=37.3',
  './assets/js/ux-v33-upgrade.js?v=37.3',
  './assets/js/nav-v362-pillars.js?v=37.3',
  './assets/js/cockpit-v37.js?v=37.3',
>>>>>>> Stashed changes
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

  // Cache-First for static images, vendored libraries, and versioned (?v=) JS/CSS/Data assets (v37.0 instant ward load)
  const isVersionedAsset = url.searchParams.has('v') && (url.pathname.includes('/assets/js/') || url.pathname.includes('/assets/css/') || url.pathname.includes('/assets/data/'));
  if (url.pathname.includes('/assets/img/') || url.pathname.includes('/assets/vendor/') || isVersionedAsset) {
    event.respondWith(
      caches.match(event.request, { ignoreSearch: !isVersionedAsset }).then((cached) => {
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

  // Network-First with 2.5s timeout for HTML / unversioned assets — NEVER hang on flaky hospital Wi-Fi!
  const isNav = event.request.mode === 'navigate' || (event.request.headers.get('accept') || '').includes('text/html');
  const fetchWithTimeout = (req, ms) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('SW network timeout')), ms);
    fetch(req, { cache: 'no-cache' })
      .then((res) => { clearTimeout(timer); resolve(res); })
      .catch((err) => { clearTimeout(timer); reject(err); });
  });
  event.respondWith(
    fetchWithTimeout(event.request, isNav ? 2500 : 4000)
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
