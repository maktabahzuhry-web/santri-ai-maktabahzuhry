const CACHE_NAME = "santri-ai-v244";
const ASSETS = [
  "./",
  "./index.html",
  "./theme-sync.css?v=244",
  "./themes-engine.js?v=244",
  "./ai-hub.js?v=244",
  "./editor-tools.js?v=244",
  "./doc-converter.js?v=244",
  "./app-config.js?v=244",
  "./api-bridge.js?v=244",
  "./maktabah-core.js?v=244",
  "./maktabah-reader.js?v=244",
  "./maktabah-editor.js?v=244",
  "./maktabah-ocr.js?v=244",
  "./ibarah.js?v=244",
  "./bahtsul-modes.js?v=244",
  "./bahtsul.js?v=244",
  "./campus-auditorium.jpg",
  "./versus-arena.jpg",
  "./bahtsul-hall-3d.jpg",
  "./penelitian-core.js?v=244",
  "./penelitian-draf.js?v=244",
  "./penelitian-ai.js?v=244",
  "./penelitian-studio.js?v=244",
  "./penelitian-stat.js?v=244",
  "./penelitian-sync.js?v=244",
  "./arsip.js?v=244",
  "./byok-keys.js?v=244",
  "./pengaturan.js?v=244",
  "./kamus.js?v=244",
  "./riset-pro.js?v=244",
  "./pdf-studio.js?v=244",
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
