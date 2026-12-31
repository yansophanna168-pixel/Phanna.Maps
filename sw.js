const CACHE_NAME = 'phanna-maps-v2027';

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './1797735645605731.png',
  './1797735593167824.png',
  './IMG_2581.jpeg'
];

// 1. Install: ទាញយកឯកសារថ្មីៗចូល Cache
self.addEventListener('install', (event) => {
  self.skipWaiting(); // បង្ខំឱ្យ SW ថ្មីដំណើរការភ្លាមៗ
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch((err) => {
        console.warn('Cache preload warning:', err);
      });
    })
  );
});

// 2. Activate: លុប Cache ចាស់ៗ (2026) ចោលទាំងអស់
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => {
            console.log('Deleting old cache:', name);
            return caches.delete(name);
          })
      );
    }).then(() => self.clients.claim())
  );
});

// 3. Fetch: ទាញយកពី Internet មុន (Network First) ដើម្បីបានកូដថ្មីជានិច្ច
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // មិនចាំបាច់ Cache សំណើទៅកាន់ Firebase ឬ Tile ផែនទីធំៗទេ
  const url = event.request.url;
  if (url.includes('firebase') || url.includes('firestore') || url.includes('googleapis')) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        // បើគ្មាន Internet (Offline) ទើបទាញពី Cache
        return caches.match(event.request);
      })
  );
});
