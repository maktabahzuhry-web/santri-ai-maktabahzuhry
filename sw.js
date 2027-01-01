const CACHE_NAME = "santri-ai-v230";
const ASSETS = [
  "./",
  "./index.html",
  "./theme-sync.css?v=230",
  "./themes-engine.js?v=230",
  "./ai-hub.js?v=230",
  "./editor-tools.js?v=230",
  "./doc-converter.js?v=230",
  "./app-config.js?v=230",
  "./api-bridge.js?v=230",
  "./maktabah-core.js?v=230",
  "./maktabah-reader.js?v=230",
  "./maktabah-editor.js?v=230",
  "./maktabah-ocr.js?v=230",
  "./ibarah.js?v=230",
  "./bahtsul.js?v=230",
  "./bahtsul-hall-3d.jpg",
  "./penelitian-core.js?v=230",
  "./penelitian-draf.js?v=230",
  "./penelitian-ai.js?v=230",
  "./penelitian-studio.js?v=230",
  "./penelitian-stat.js?v=230",
  "./penelitian-sync.js?v=230",
  "./arsip.js?v=230",
  "./pengaturan.js?v=230",
  "./kamus.js?v=230",
  "./riset-pro.js?v=230",
  "./pdf-studio.js?v=230",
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
