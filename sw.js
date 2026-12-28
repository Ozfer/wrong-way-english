// Network first, so updates show up right away. The saved copy is only for offline use.
const CACHE = "wrong-way-english";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith("http")) return;
  e.respondWith(
    fetch(e.request).then((res) => {
      const copy = res.clone();
      e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {}));
      return res;
    }).catch(() => caches.match(e.request).then((hit) => hit || Response.error()))
  );
});
