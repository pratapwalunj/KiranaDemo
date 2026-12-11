// Service worker: keeps every demo file on the phone so the installed app opens without internet.
// Change VERSION whenever any file changes, so phones pick up the new copy.
const VERSION = 'kirana-demo-v1';
const FONTS = Array.from({ length: 20 }, (_, i) => `vendor/fonts/f${String(i + 1).padStart(2, '0')}.woff2`);
const FILES = ['./', 'index.html', 'styles.css', 'data.js', 'art.js', 'core.js', 'customer.js', 'owner.js', 'delivery.js', 'pwa.js',
  'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png',
  'vendor/bootstrap.min.css', 'vendor/bootstrap.bundle.min.js', 'vendor/fonts.css', ...FONTS];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Cache first, then network (and keep a copy of anything new that comes from this site).
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); }
    return res;
  })));
});
