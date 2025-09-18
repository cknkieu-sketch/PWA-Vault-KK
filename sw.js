self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('simple-vault-cache-v1').then(cache => cache.addAll([
      './', './index.html', './manifest.webmanifest'
    ]))
  );
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
