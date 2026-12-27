const CACHE_NAME = "santri-ai-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./api-bridge.js",
  "./maktabah.js",
  "./ibarah.js",
  "./bahtsul.js",
  "./penelitian.js",
  "./arsip.js",
  "./pengaturan.js",
  "./manifest.json"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  // Lewatkan request API (POST / eksternal) langsung ke jaringan
  if (event.request.method !== "GET" || !event.request.url.startsWith(self.location.origin)) {
    return;
  }

  // Network-First: selalu ambil versi terbaru dari server, fallback ke cache jika offline
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
