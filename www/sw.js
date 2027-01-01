const CACHE_NAME = "santri-ai-v234";
const ASSETS = [
  "./",
  "./index.html",
  "./theme-sync.css?v=234",
  "./themes-engine.js?v=234",
  "./ai-hub.js?v=234",
  "./editor-tools.js?v=234",
  "./doc-converter.js?v=234",
  "./app-config.js?v=234",
  "./api-bridge.js?v=234",
  "./maktabah-core.js?v=234",
  "./maktabah-reader.js?v=234",
  "./maktabah-editor.js?v=234",
  "./maktabah-ocr.js?v=234",
  "./ibarah.js?v=234",
  "./bahtsul.js?v=234",
  "./bahtsul-hall-3d.jpg",
  "./penelitian-core.js?v=234",
  "./penelitian-draf.js?v=234",
  "./penelitian-ai.js?v=234",
  "./penelitian-studio.js?v=234",
  "./penelitian-stat.js?v=234",
  "./penelitian-sync.js?v=234",
  "./arsip.js?v=234",
  "./pengaturan.js?v=234",
  "./kamus.js?v=234",
  "./riset-pro.js?v=234",
  "./pdf-studio.js?v=234",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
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
  if (event.request.method !== "GET" || !event.request.url.startsWith(self.location.origin)) {
    return;
  }
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
