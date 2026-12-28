'use strict';

// Offline-Start: App-Dateien liegen im Cache und werden im Hintergrund aktualisiert.
// Bei jeder neuen Version die Nummer in SHELL erhöhen.
const SHELL = 'abos-app-r1';
const ASSETS = 'abos-logos-v1';
const FILES = ['./', 'style.css', 'config.js', 'excel.js', 'app.js', 'farbe-logo.js', 'dropbox.js', 'daten.js', 'start.js', 'data/marken.json', 'manifest.webmanifest', 'fonts/schibsted-grotesk.woff2', 'icons/app-180.png', 'icons/app-192.png', 'icons/app-512.png', 'icons/app-512-maskable.png', 'icons/logo.svg'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(SHELL).then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // Nur eigene Caches aufräumen: Unter derselben Adresse laufen noch andere Apps.
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith('abos-') && n !== SHELL && n !== ASSETS).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.includes('/logos/')) {
    event.respondWith((async () => {
      const cache = await caches.open(ASSETS), hit = await cache.match(request);
      if (hit) return hit;
      const res = await fetch(request);
      if (res.ok) await cache.put(request, res.clone());
      return res;
    })());
    return;
  }
  const page = request.mode === 'navigate', key = page ? './' : request;
  const update = (async () => {
    const res = await fetch(page ? './' : request, { cache: 'no-cache' });
    if (res.ok) await (await caches.open(SHELL)).put(key, res.clone());
    return res;
  })();
  event.waitUntil(update.catch(() => {}));
  event.respondWith((async () => (await (await caches.open(SHELL)).match(key)) || update)());
});
