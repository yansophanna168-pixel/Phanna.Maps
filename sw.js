const CACHE_NAME = 'phanna-maps-v3';
const TILE_CACHE = 'phanna-maps-tiles-v1';

// ឯកសារសំខាន់ៗទាំងអស់ដែលត្រូវទាញទុកក្នុងទូរស័ព្ទសម្រាប់ Offline 100%
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './1797735645605731.png',
  './1797735593167824.png',
  'https://unpkg.com/maplibre-gl@3.6.2/dist/maplibre-gl.css',
  'https://unpkg.com/maplibre-gl@3.6.2/dist/maplibre-gl.js',
  'https://cdnjs.cloudflare.com/ajax/libs/proj4js/2.9.2/proj4.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://unpkg.com/@mapbox/togeojson@0.16.0/togeojson.js'
];

// 1. ដំឡើង និង Cache ឯកសារស្នូលទាំងអស់ (Install)
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const url of CORE_ASSETS) {
        try {
          await cache.add(url);
        } catch (err) {
          // ទោះមានឯកសារណាមួយទាញមិនបាន (ឧ. រូប Logo បាត់) ក៏មិនឱ្យគាំងដែរ
          console.warn('Skip caching:', url);
        }
      }
    })
  );
});

// 2. លុប Cache ចាស់ចោលពេលមានកំណែថ្មី (Activate)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME && key !== TILE_CACHE)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// 3. គ្រប់គ្រងការទាញយកទិន្នន័យ (Fetch) — Cache First សម្រាប់ Offline 100%
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = req.url;

  // ទាញទុកផ្ទាំងផែនទី Satellite (Google) និង Street (OSM) ដែលអ្នកធ្លាប់មើល
  if (url.includes('mt1.google.com/vt/') || url.includes('tile.openstreetmap.org/')) {
    event.respondWith(
      caches.open(TILE_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        try {
          const networkResp = await fetch(req);
          if (networkResp && networkResp.ok) {
            cache.put(req, networkResp.clone());
          }
          return networkResp;
        } catch (e) {
          return cached || new Response('', { status: 504 });
        }
      })
    );
    return;
  }

  // សម្រាប់ index.html, CSS, JS, Logo និង Libraries ផ្សេងៗ
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((networkResp) => {
          if (networkResp && networkResp.ok) {
            const copy = networkResp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return networkResp;
        })
        .catch(() => {
          // បើគ្មានសេវា ហើយបើកទំព័រដើម ឱ្យបង្ហាញ index.html ពី Cache
          if (req.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('', { status: 503 });
        });
    })
  );
});
