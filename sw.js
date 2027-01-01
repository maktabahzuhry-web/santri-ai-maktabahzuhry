const CACHE_NAME = "santri-ai-v242";
const ASSETS = [
  "./",
  "./index.html",
  "./theme-sync.css?v=242",
  "./themes-engine.js?v=242",
  "./ai-hub.js?v=242",
  "./editor-tools.js?v=242",
  "./doc-converter.js?v=242",
  "./app-config.js?v=242",
  "./api-bridge.js?v=242",
  "./maktabah-core.js?v=242",
  "./maktabah-reader.js?v=242",
  "./maktabah-editor.js?v=242",
  "./maktabah-ocr.js?v=242",
  "./ibarah.js?v=242",
  "./bahtsul-modes.js?v=242",
  "./bahtsul.js?v=242",
  "./campus-auditorium.jpg",
  "./versus-arena.jpg",
  "./bahtsul-hall-3d.jpg",
  "./penelitian-core.js?v=242",
  "./penelitian-draf.js?v=242",
  "./penelitian-ai.js?v=242",
  "./penelitian-studio.js?v=242",
  "./penelitian-stat.js?v=242",
  "./penelitian-sync.js?v=242",
  "./arsip.js?v=242",
  "./byok-keys.js?v=242",
  "./pengaturan.js?v=242",
  "./kamus.js?v=242",
  "./riset-pro.js?v=242",
  "./pdf-studio.js?v=242",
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
