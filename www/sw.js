const CACHE_NAME = "santri-ai-v238";
const ASSETS = [
  "./",
  "./index.html",
  "./theme-sync.css?v=238",
  "./themes-engine.js?v=238",
  "./ai-hub.js?v=238",
  "./editor-tools.js?v=238",
  "./doc-converter.js?v=238",
  "./app-config.js?v=238",
  "./api-bridge.js?v=238",
  "./maktabah-core.js?v=238",
  "./maktabah-reader.js?v=238",
  "./maktabah-editor.js?v=238",
  "./maktabah-ocr.js?v=238",
  "./ibarah.js?v=238",
  "./bahtsul-modes.js?v=238",
  "./bahtsul.js?v=238",
  "./campus-auditorium.jpg",
  "./versus-arena.jpg",
  "./bahtsul-hall-3d.jpg",
  "./penelitian-core.js?v=238",
  "./penelitian-draf.js?v=238",
  "./penelitian-ai.js?v=238",
  "./penelitian-studio.js?v=238",
  "./penelitian-stat.js?v=238",
  "./penelitian-sync.js?v=238",
  "./arsip.js?v=238",
  "./pengaturan.js?v=238",
  "./kamus.js?v=238",
  "./riset-pro.js?v=238",
  "./pdf-studio.js?v=238",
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
