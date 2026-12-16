/* Tolkeekspert-appen: service worker.
   Fase 1: gjør at appen åpner raskt og viser sist hentede skall selv uten nett. Oppdragsdata hentes alltid fra nett (aldri mellomlagret her).
   Fase 2 (push-varsler) legges til i denne filen. */
const NAVN = "tk-app-v1";
const SKALL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(NAVN).then(c => c.addAll(SKALL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== NAVN).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.pathname.startsWith("/app/")) return;   // alt annet (blant annet kall til skriptet) går rett til nett
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) { const kopi = res.clone(); caches.open(NAVN).then(c => c.put(e.request, kopi)); }
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("./index.html")))
  );   // nett først, så får du alltid nyeste versjon, og sist lagrede når du er uten nett
});
