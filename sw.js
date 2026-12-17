const CACHE_NAME = 'phanna-maps-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './logo_splash.png'
];

// 1. ដំឡើង និងរក្សាទុកឯកសារសំខាន់ៗក្នុង Cache (Install)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// 2. លុប Cache ចាស់ៗចោលពេលមាន Update ថ្មី (Activate)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// 3. ទាញយកទិន្នន័យ (បើគ្មានអ៊ីនធឺណិត ទាញពី Cache មកប្រើ) (Fetch)
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request)
        .then((networkResponse) => {
          // រក្សាទុកឯកសារដែលទើបទាញពីអ៊ីនធឺណិត (លើកលែងតែ Tiles ផែនទីធំៗពេក)
          if (
            networkResponse &&
            networkResponse.status === 200 &&
            event.request.url.startsWith(self.location.origin)
          ) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          // បើដាច់អ៊ីនធឺណិត និងរកមិនឃើញក្នុង Cache ឱ្យត្រឡប់ទៅ index.html
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
    })
  );
});
