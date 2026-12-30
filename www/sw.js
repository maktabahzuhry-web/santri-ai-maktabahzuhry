const CACHE_NAME = "santri-ai-v206";
const ASSETS = [
  "./",
  "./index.html",
  "./theme-sync.css",
  "./themes-engine.js",
  "./ai-hub.js",
  "./editor-tools.js",
  "./doc-converter.js",
  "./app-config.js",
  "./api-bridge.js",
  "./maktabah-core.js",
  "./maktabah-reader.js",
  "./maktabah-editor.js",
  "./maktabah-ocr.js",
  "./ibarah.js",
  "./bahtsul.js",
  "./bahtsul-hall-3d.jpg",
  "./penelitian-core.js",
  "./penelitian-draf.js",
  "./penelitian-ai.js",
  "./penelitian-studio.js",
  "./penelitian-stat.js",
  "./penelitian-sync.js",
  "./arsip.js",
  "./pengaturan.js",
  "./kamus.js",
  "./riset-pro.js",
  "./pdf-studio.js",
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
