// YZ-7 çevrimdışı önbellek. Oyunu güncellediğinde SURUM'u artır (ör. yz7-v2).
const SURUM = "yz7-v3";
const DOSYALAR = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(SURUM)
      .then((c) => c.addAll(DOSYALAR))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) =>
        Promise.all(ks.filter((k) => k !== SURUM).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Sayfa: önce ağ (güncel sürüm), yoksa önbellek
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((r) => {
          const k = r.clone();
          caches.open(SURUM).then((c) => c.put("index.html", k));
          return r;
        })
        .catch(() => caches.match("index.html")),
    );
    return;
  }
  // Google yazı tipleri ve diğer dosyalar: önbellekten, arkada güncelle
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req)
        .then((r) => {
          if (
            r &&
            (r.ok || r.type === "opaque") &&
            (url.origin === location.origin ||
              url.hostname.endsWith("gstatic.com") ||
              url.hostname.endsWith("googleapis.com"))
          ) {
            const k = r.clone();
            caches.open(SURUM).then((c) => c.put(req, k));
          }
          return r;
        })
        .catch(() => hit);
      return hit || net;
    }),
  );
});
