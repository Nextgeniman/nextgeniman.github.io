// Offline-Cache für die Takip-App. Bei Änderungen VERSION erhöhen.
const VERSION = "takip-v1";
const DATEIEN = [
  "./", "./index.html", "./manifest.webmanifest",
  "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png",
  "../fonts/unbounded-latin-600-normal.woff2", "../fonts/unbounded-latin-800-normal.woff2",
  "../fonts/unbounded-latin-ext-600-normal.woff2", "../fonts/unbounded-latin-ext-800-normal.woff2",
  "../fonts/literata-latin-400-normal.woff2", "../fonts/literata-latin-600-normal.woff2",
  "../fonts/literata-latin-ext-400-normal.woff2", "../fonts/literata-latin-ext-600-normal.woff2"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Seite: erst Netz (damit Updates ankommen), sonst Cache. Rest: erst Cache.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).then(r => {
      const kopie = r.clone(); caches.open(VERSION).then(c => c.put("./index.html", kopie)); return r;
    }).catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
