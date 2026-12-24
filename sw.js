const CACHE_NAME = 'phanna-maps-offline-v3';

// ឯកសារក្នុង GitHub (Local Files)
const LOCAL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './1797735645605731.png',
  './1797735593167824.png'
];

// បណ្ណាល័យខាងក្រៅ (CDN Libraries)
const EXTERNAL_ASSETS = [
  'https://unpkg.com/maplibre-gl@3.6.2/dist/maplibre-gl.css',
  'https://unpkg.com/maplibre-gl@3.6.2/dist/maplibre-gl.js',
  'https://unpkg.com/lucide@latest',
  'https://cdnjs.cloudflare.com/ajax/libs/proj4js/2.9.0/proj4.js',
  'https://unpkg.com/@tmcw/togeojson@5.8.1/dist/togeojson.umd.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Cache ឯកសារ Local មុន
      for (const file of LOCAL_ASSETS) {
        try {
          await cache.add(file);
        } catch (err) {
          console.warn('Local cache skipped:', file);
        }
      }
      // Cache ឯកសារ CDN ម្ដងមួយៗ
      for (const url of EXTERNAL_ASSETS) {
        try {
          await cache.add(new Request(url, { mode: 'cors' }));
        } catch (e) {
          try {
            await cache.add(new Request(url, { mode: 'no-cors' }));
          } catch (err) {
            console.warn('External cache skipped:', url);
          }
        }
      }
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  // 1. ពេលបើកទំព័រ (Navigation): បើគ្មានអ៊ីនធឺណិត ទាញ index.html ពី Cache ជានិច្ច
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', clone));
          return res;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  // 2. ឯកសារផ្សេងៗ (CSS, JS, រូបភាព, ផ្ទាំងផែនទី): ទាញពី Cache មុន បើអត់ទើបទាញពីអ៊ីនធឺណិត
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res && (res.status === 200 || res.type === 'opaque')) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => new Response('', { status: 408, statusText: 'Offline' }));
    })
  );
});
