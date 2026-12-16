/* Tolkeekspert-appen: service worker.
   Fase 1: gjør at appen åpner raskt og viser sist hentede skall selv uten nett. Oppdragsdata hentes alltid fra nett (aldri mellomlagret her).
   Fase 2: push-varsler (Firebase Cloud Messaging). Meldingene er "data-only", og vi viser alltid selv et varsel (iPhone krever det for hver push). */
const NAVN = "tk-app-v2";
const SKALL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./fcm.js"];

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

/* ===== Push ===== */
self.addEventListener("push", e => {
  let j = {};
  try { j = e.data ? e.data.json() : {}; } catch (x) { try { j = { data: { title: "Tolkeekspert", body: e.data.text() } }; } catch (y) {} }
  const d = j.data || j.notification || j || {};
  const tittel = d.title || "Tolkeekspert";
  const valg = { body: d.body || "Åpne appen for å se.", icon: "./icon-192.png", badge: "./icon-192.png", tag: d.id ? "oppdrag-" + d.id : undefined, renotify: !!d.id, data: { url: d.url || "./" } };
  e.waitUntil(self.registration.showNotification(tittel, valg).then(() => self.clients.matchAll({ type: "window" })).then(liste => liste.forEach(c => c.postMessage({ ny: true }))));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./", self.registration.scope).href;
  const hash = url.indexOf("#") >= 0 ? url.slice(url.indexOf("#")) : "";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(liste => {
    for (const c of liste) {
      if (c.url.indexOf(self.registration.scope) === 0 && "focus" in c) { c.postMessage({ hash: hash }); return c.focus(); }
    }
    return self.clients.openWindow(url);
  }));
});
