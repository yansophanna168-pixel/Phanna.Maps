const CACHE_NAME = 'phanna-maps-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './1797735645605731.png',
  './1797735593167824.png',
  'https://unpkg.com/maplibre-gl@3.6.2/dist/maplibre-gl.css',
  'https://unpkg.com/maplibre-gl@3.6.2/dist/maplibre-gl.js',
  'https://cdnjs.cloudflare.com/ajax/libs/proj4js/2.9.0/proj4.js',
  'https://unpkg.com/@tmcw/togeojson@5.8.1/dist/togeojson.umd.js'
];

// ដំឡើង Service Worker និងរក្សាទុកឯកសារ
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch(() => {});
    })
  );
  self.skipWaiting();
});

// លុប Cache ចាស់ៗចោលពេលមានកំណែថ្មី
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// ទាញយកទិន្នន័យពី Cache ពេលអត់អ៊ីនធឺណិត
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request).then((networkResponse) => {
        if (
          event.request.method === 'GET' &&
          networkResponse.status === 200 &&
          (event.request.url.includes('arcgisonline') ||
           event.request.url.includes('openstreetmap') ||
           event.request.url.includes('opentopomap'))
        ) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return networkResponse;
      }).catch(() => cachedResponse);
    })
  );
});
