const CACHE_NAME = "santri-ai-v233";
const ASSETS = [
  "./",
  "./index.html",
  "./theme-sync.css?v=233",
  "./themes-engine.js?v=233",
  "./ai-hub.js?v=233",
  "./editor-tools.js?v=233",
  "./doc-converter.js?v=233",
  "./app-config.js?v=233",
  "./api-bridge.js?v=233",
  "./maktabah-core.js?v=233",
  "./maktabah-reader.js?v=233",
  "./maktabah-editor.js?v=233",
  "./maktabah-ocr.js?v=233",
  "./ibarah.js?v=233",
  "./bahtsul.js?v=233",
  "./bahtsul-hall-3d.jpg",
  "./penelitian-core.js?v=233",
  "./penelitian-draf.js?v=233",
  "./penelitian-ai.js?v=233",
  "./penelitian-studio.js?v=233",
  "./penelitian-stat.js?v=233",
  "./penelitian-sync.js?v=233",
  "./arsip.js?v=233",
  "./pengaturan.js?v=233",
  "./kamus.js?v=233",
  "./riset-pro.js?v=233",
  "./pdf-studio.js?v=233",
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
