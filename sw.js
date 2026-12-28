// Network first, so updates show up right away. The saved copy is for offline use.
const CACHE = "wrong-way-english-v3";
const CORE = [
  "./", "index.html", "style.css", "app.js", "parse.js", "course.js", "review.js", "manifest.webmanifest", "icon.svg",
  "icon-180.png", "icon-192.png", "icon-512.png",
  "fonts/overpass-400.woff2", "fonts/overpass-600.woff2", "fonts/overpass-800.woff2",
  "bank/1-nouns-pronouns.js", "bank/2-tenses.js", "bank/3-verbs-more.js", "bank/4-sentences-style.js",
  "bank/5-verbs-advanced.js", "bank/6-words-prepositions.js", "bank/7-rule-by-rule.js", "bank/8-articles-patterns-plurals.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  const request = e.request;
  if (request.method !== "GET" || !request.url.startsWith("http")) return;
  e.respondWith(
    fetch(request).then((res) => {
      // Only keep successful copies of our own files, so a 404 or an opaque response can't take over the cache.
      if (res.ok && new URL(request.url).origin === self.location.origin) {
        const copy = res.clone();
        e.waitUntil(caches.open(CACHE).then((c) => c.put(request, copy)).catch(() => {}));
      }
      return res;
    }).catch(async () => {
      const hit = await caches.match(request);
      if (hit) return hit;
      if (request.mode === "navigate") return (await caches.match("index.html")) || (await caches.match("./")) || Response.error();
      return Response.error();
    })
  );
});
