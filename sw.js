const CACHE_NAME = "santri-ai-v232";
const ASSETS = [
  "./",
  "./index.html",
  "./theme-sync.css?v=232",
  "./themes-engine.js?v=232",
  "./ai-hub.js?v=232",
  "./editor-tools.js?v=232",
  "./doc-converter.js?v=232",
  "./app-config.js?v=232",
  "./api-bridge.js?v=232",
  "./maktabah-core.js?v=232",
  "./maktabah-reader.js?v=232",
  "./maktabah-editor.js?v=232",
  "./maktabah-ocr.js?v=232",
  "./ibarah.js?v=232",
  "./bahtsul.js?v=232",
  "./bahtsul-hall-3d.jpg",
  "./penelitian-core.js?v=232",
  "./penelitian-draf.js?v=232",
  "./penelitian-ai.js?v=232",
  "./penelitian-studio.js?v=232",
  "./penelitian-stat.js?v=232",
  "./penelitian-sync.js?v=232",
  "./arsip.js?v=232",
  "./pengaturan.js?v=232",
  "./kamus.js?v=232",
  "./riset-pro.js?v=232",
  "./pdf-studio.js?v=232",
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
