const CACHE = "schachtwerk-v11";
const PRECACHE = [
  "./",
  "./index.html",
  "./bergung.html",
  "./beschichtung.html",
  "./schachtreinigung.html",
  "./wasserschaden.html",
  "./style.css",
  "./compare.js",
  "./site.js",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./schacht.webp",
  "./bilder/reinigung-nachher.jpg",
  "./bilder/reinigung-vorher.jpg",
  "./bilder/bergung-nachher.jpg",
  "./bilder/bergung-vorher.jpg",
  "./bilder/wasser-nachher.jpg",
  "./bilder/wasser-vorher.jpg",
  "./bilder/anstrich-nachher.jpg",
  "./bilder/anstrich-vorher.jpg",
  "./bilder/reinigung-2-nachher.jpg",
  "./bilder/reinigung-2-vorher.jpg",
  "./bilder/bergung-2-nachher.jpg",
  "./bilder/bergung-2-vorher.jpg",
  "./bilder/wasser-2-nachher.jpg",
  "./bilder/wasser-2-vorher.jpg",
  "./bilder/anstrich-2-nachher.jpg",
  "./bilder/anstrich-2-vorher.jpg",
  "./bilder/wien-band.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy));
      }
      return response;
    }).catch(() => caches.match(request).then((hit) => hit || caches.match("./index.html")))
  );
});
