const CACHE_NAME = 'phanna-maps-offline-v4';
const TILE_CACHE_NAME = 'phanna-maps-tiles-v1';
const MAX_MAP_TILES = 300; // កំណត់ចំនួនផ្ទាំងផែនទីកុំឱ្យពេញ Memory ទូរស័ព្ទ

// ឯកសារក្នុង GitHub (Local Files)
const LOCAL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './1797735645605731.png',
  './1797735593167824.png'
];

// បណ្ណាល័យខាងក្រៅ (CDN Libraries + Firebase)
const EXTERNAL_ASSETS = [
  'https://unpkg.com/maplibre-gl@3.6.2/dist/maplibre-gl.css',
  'https://unpkg.com/maplibre-gl@3.6.2/dist/maplibre-gl.js',
  'https://unpkg.com/lucide@latest',
  'https://cdnjs.cloudflare.com/ajax/libs/proj4js/2.9.0/proj4.js',
  'https://unpkg.com/@tmcw/togeojson@5.8.1/dist/togeojson.umd.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'
];

// មុខងារកាត់បន្ថយ Cache ផ្ទាំងផែនទីចាស់ៗកុំឱ្យ APK ដើរយឺត ឬគាំង
async function trimCache(cacheName, maxItems) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length > maxItems) {
    await cache.delete(keys[0]);
    trimCache(cacheName, maxItems);
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const file of LOCAL_ASSETS) {
        try {
          await cache.add(file);
        } catch (err) {
          console.warn('Local cache skipped:', file);
        }
      }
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
        keys
          .filter((key) => key !== CACHE_NAME && key !== TILE_CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = req.url;

  // 1. ពេលបើកទំព័រ (Navigation): ទាញ index.html ពី Cache មុនដើម្បីឱ្យបើកលឿនទោះគ្មានអ៊ីនធឺណិត
  if (req.mode === 'navigate') {
    event.respondWith(
      caches.match('./index.html', { ignoreSearch: true }).then((cached) => {
        const fetchPromise = fetch(req)
          .then((res) => {
            if (res && res.status === 200) {
              const clone = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', clone));
            }
            return res;
          })
          .catch(() => cached || caches.match('./'));
        return cached || fetchPromise;
      })
    );
    return;
  }

  // 2. ផ្ទាំងផែនទី (Satellite / OSM / Topo Tiles)
  const isMapTile =
    url.includes('arcgisonline.com') ||
    url.includes('openstreetmap.org') ||
    url.includes('opentopomap.org');

  if (isMapTile) {
    event.respondWith(
      caches.open(TILE_CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req)
            .then((res) => {
              if (res && (res.status === 200 || res.type === 'opaque')) {
                cache.put(req, res.clone());
                trimCache(TILE_CACHE_NAME, MAX_MAP_TILES);
              }
              return res;
            })
            .catch(() => new Response('', { status: 408, statusText: 'Offline Tile' }));
        })
      )
    );
    return;
  }

  // 3. មិន Cache API របស់ Firebase Login/Firestore ទេ
  if (url.includes('firestore.googleapis.com') || url.includes('identitytoolkit.googleapis.com')) {
    return;
  }

  // 4. ឯកសារផ្សេងៗ (CSS, JS, រូបភាព)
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
