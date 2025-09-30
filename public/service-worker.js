const CACHE_NAME = "game-store-cache-v1";
const DATA_CACHE_NAME = "game-store-data-v1";

// Archivos que siempre se cachearán
const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/favicon.ico",
  "/logo192.png",
  "/logo512.png",
  "/manifest.json",
  "/static/js/bundle.js",
  "/static/js/main.chunk.js",
  "/static/js/0.chunk.js",
  "/static/css/main.chunk.css"
];

self.addEventListener("install", (evt) => {
  console.log("[ServiceWorker] Install");
  evt.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[ServiceWorker] Caching app shell");
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (evt) => {
  console.log("[ServiceWorker] Activate");
  evt.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== CACHE_NAME && key !== DATA_CACHE_NAME) {
            console.log("[ServiceWorker] Removing old cache", key);
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch: usar cache primero para app shell, luego datos
self.addEventListener("fetch", (evt) => {
  if (evt.request.url.includes("/api/")) {
    // Si fuera API, fetch y cache
    evt.respondWith(
      caches.open(DATA_CACHE_NAME).then((cache) => {
        return fetch(evt.request)
          .then((response) => {
            if (response.status === 200) cache.put(evt.request.url, response.clone());
            return response;
          })
          .catch(() => cache.match(evt.request));
      })
    );
    return;
  }

  // Cache first para archivos de la app
  evt.respondWith(
    caches.match(evt.request).then((response) => {
      return response || fetch(evt.request);
    })
  );
});

// Push notifications
self.addEventListener("push", (event) => {
  const data = event.data?.text() || "Notificación Game Store!";
  event.waitUntil(
    self.registration.showNotification("Game Store", {
      body: data,
      icon: "/logo192.png",
    })
  );
});
