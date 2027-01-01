const CACHE_NAME = "santri-ai-v243";
const ASSETS = [
  "./",
  "./index.html",
  "./theme-sync.css?v=243",
  "./themes-engine.js?v=243",
  "./ai-hub.js?v=243",
  "./editor-tools.js?v=243",
  "./doc-converter.js?v=243",
  "./app-config.js?v=243",
  "./api-bridge.js?v=243",
  "./maktabah-core.js?v=243",
  "./maktabah-reader.js?v=243",
  "./maktabah-editor.js?v=243",
  "./maktabah-ocr.js?v=243",
  "./ibarah.js?v=243",
  "./bahtsul-modes.js?v=243",
  "./bahtsul.js?v=243",
  "./campus-auditorium.jpg",
  "./versus-arena.jpg",
  "./bahtsul-hall-3d.jpg",
  "./penelitian-core.js?v=243",
  "./penelitian-draf.js?v=243",
  "./penelitian-ai.js?v=243",
  "./penelitian-studio.js?v=243",
  "./penelitian-stat.js?v=243",
  "./penelitian-sync.js?v=243",
  "./arsip.js?v=243",
  "./byok-keys.js?v=243",
  "./pengaturan.js?v=243",
  "./kamus.js?v=243",
  "./riset-pro.js?v=243",
  "./pdf-studio.js?v=243",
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
