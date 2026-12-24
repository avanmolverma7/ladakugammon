// Keeps the game playable offline. Bump the version when the game changes.
const V = "ladaku-v92", FILES = ["./", "index.html", "drive.html", "beer.html", "pour.html", "pong.html", "cat.js", "cat.js?v=71", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-180.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// network first, so she always gets the newest version when online; cache when offline
self.addEventListener("fetch", e => { if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request, new URL(e.request.url).origin === location.origin ? {cache:"no-cache"} : {}).then(r => { const copy = r.clone(); caches.open(V).then(c => c.put(e.request, copy)).catch(() => {}); return r; }).catch(() => caches.match(e.request).then(m => m || caches.match("index.html")))); });
