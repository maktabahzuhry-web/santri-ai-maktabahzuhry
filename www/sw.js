const CACHE_NAME = "santri-ai-v229";
const ASSETS = [
  "./",
  "./index.html",
  "./theme-sync.css?v=229",
  "./themes-engine.js?v=229",
  "./ai-hub.js?v=229",
  "./editor-tools.js?v=229",
  "./doc-converter.js?v=229",
  "./app-config.js?v=229",
  "./api-bridge.js?v=229",
  "./maktabah-core.js?v=229",
  "./maktabah-reader.js?v=229",
  "./maktabah-editor.js?v=229",
  "./maktabah-ocr.js?v=229",
  "./ibarah.js?v=229",
  "./bahtsul.js?v=229",
  "./bahtsul-hall-3d.jpg",
  "./penelitian-core.js?v=229",
  "./penelitian-draf.js?v=229",
  "./penelitian-ai.js?v=229",
  "./penelitian-studio.js?v=229",
  "./penelitian-stat.js?v=229",
  "./penelitian-sync.js?v=229",
  "./arsip.js?v=229",
  "./pengaturan.js?v=229",
  "./kamus.js?v=229",
  "./riset-pro.js?v=229",
  "./pdf-studio.js?v=229",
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
