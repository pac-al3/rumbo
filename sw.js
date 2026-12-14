// Guarda Rumbo en el dispositivo para que abra al momento y funcione sin conexión.
// Igual que Atril: cuando se publica una versión nueva (cambia VERSION), la app avisa con «Actualizar»
// y, al pulsarlo, se instala sin perder nada. Sube VERSION aquí y en index.html en cada versión.
const VERSION = "1.2.0";
const CACHE = "rumbo-" + VERSION;
const ARCHIVOS = ["./", "index.html", "manifest.webmanifest", "vendor/supabase.mjs",
  "iconos/icono.svg", "iconos/icono-32.png", "iconos/icono-180.png", "iconos/icono-192.png", "iconos/icono-512.png", "iconos/icono-maskable-512.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS.map((u) => new Request(u, { cache: "reload" })))));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("rumbo-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("message", (e) => { if (e.data === "actualizar") self.skipWaiting(); });
self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  const fuentes = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !fuentes) return;
  if (url.pathname.endsWith("/novedades.json")) return;   // siempre de internet
  const clave = req.mode === "navigate" ? "index.html" : req;
  e.respondWith(caches.open(CACHE).then((c) => c.match(clave, { ignoreSearch: true })).then((r) => r || fetch(req).then((res) => {
    if (res.ok && (fuentes || url.origin === location.origin)) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); }
    return res;
  })));
});
