const CACHE_NAME = "phanna-maps-cache-v1";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./icon.svg",
  "./logo.png",
  "./plws-map.png",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
  "https://cdnjs.cloudflare.com/ajax/libs/proj4js/2.9.0/proj4.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        CORE_ASSETS.map((url) => cache.add(url).catch(() => {}))
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  const isPlwsMap = url.pathname.endsWith("/plws-map.png");

  // សម្រាប់ផែនទីព្រៃឡង់ (plws-map.png)៖ ទាញថ្មីពេលមាន Net ហើយរក្សាទុកជំនួសចាស់
  if (isPlwsMap) {
    event.respondWith(
      fetch(event.request)
        .then((networkRes) => {
          if (networkRes && networkRes.status === 200) {
            const clone = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put("./plws-map.png", clone).catch(() => {});
            });
          }
          return networkRes;
        })
        .catch(() => caches.match("./plws-map.png"))
    );
    return;
  }

  // សម្រាប់ឯកសារកម្មវិធី និង Map Tiles៖ ប្រើ Cache ជាមុន រួចរក្សាទុក Tile ថ្មីៗចូល Cache
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cachedRes) => {
      if (cachedRes) {
        return cachedRes;
      }

      return fetch(event.request)
        .then((networkRes) => {
          if (
            networkRes &&
            (networkRes.status === 200 || networkRes.type === "opaque")
          ) {
            const clone = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, clone).catch(() => {});
            });
          }
          return networkRes;
        })
        .catch(() => {
          if (event.request.mode === "navigate") {
            return caches.match("./index.html");
          }
          return new Response("", { status: 503, statusText: "Offline" });
        });
    })
  );
});
