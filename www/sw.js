const CACHE_NAME = "santri-ai-v236";
const ASSETS = [
  "./",
  "./index.html",
  "./theme-sync.css?v=236",
  "./themes-engine.js?v=236",
  "./ai-hub.js?v=236",
  "./editor-tools.js?v=236",
  "./doc-converter.js?v=236",
  "./app-config.js?v=236",
  "./api-bridge.js?v=236",
  "./maktabah-core.js?v=236",
  "./maktabah-reader.js?v=236",
  "./maktabah-editor.js?v=236",
  "./maktabah-ocr.js?v=236",
  "./ibarah.js?v=236",
  "./bahtsul-modes.js?v=236",
  "./bahtsul.js?v=236",
  "./campus-auditorium.jpg",
  "./versus-arena.jpg",
  "./bahtsul-hall-3d.jpg",
  "./penelitian-core.js?v=236",
  "./penelitian-draf.js?v=236",
  "./penelitian-ai.js?v=236",
  "./penelitian-studio.js?v=236",
  "./penelitian-stat.js?v=236",
  "./penelitian-sync.js?v=236",
  "./arsip.js?v=236",
  "./pengaturan.js?v=236",
  "./kamus.js?v=236",
  "./riset-pro.js?v=236",
  "./pdf-studio.js?v=236",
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
