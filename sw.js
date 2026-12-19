const CACHE_NAME = 'phanna-maps-v2';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './IMG_2282.png',
  './D48D1C52-06D0-4C50-8C63-97AF0001D6DB.png'
];

// ដំឡើង Service Worker និងរក្សាទុក File សំខាន់ៗ
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_ASSETS).catch(() => {});
    })
  );
  self.skipWaiting();
});

// សម្អាត Cache ចាស់ៗពេលមានកំណែថ្មី (Update)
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

// គ្រប់គ្រងការទាញទិន្នន័យ (អាចប្រើ Offline បាន)
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  event.respondWith(
    caches.match(req).then((cachedResponse) => {
      if (cachedResponse) {
        // ទាញអាប់ដេតថ្មីនៅខាងក្រោយ (Background) បើមានអ៊ីនធឺណិត
        fetch(req).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(req, networkResponse.clone());
            });
          }
        }).catch(() => {});
        return cachedResponse;
      }

      return fetch(req).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200) {
          return networkResponse;
        }
        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(req, responseToCache);
        });
        return networkResponse;
      }).catch(() => {
        // បើដាច់អ៊ីនធឺណិត ត្រឡប់ទៅ index.html វិញ
        if (req.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });
    })
  );
});
