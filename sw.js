const CACHE_PREFIX = 'verdes-world-shell-';
const CACHE_NAME = 'verdes-world-shell-v89';
const APP_SHELL = [
  './','./index.html','./theme.css','./bank.js','./stories.js',
  './manifest.webmanifest','./assets/verde-photo.webp','./icons/icon-192.webp','./icons/icon-512.webp'
];
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE_NAME);
  await cache.addAll(APP_SHELL);
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cachedHome = await caches.match('./index.html');
      try {
        const response = await fetch(request);
        if (response.ok) {
          await (await caches.open(CACHE_NAME)).put('./index.html', response.clone());
          return response;
        }
        // A server-side 404/5xx must not replace a usable offline app shell.
        return cachedHome || response;
      } catch {
        return cachedHome || Response.error();
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') await cache.put(request, response.clone());
      return response;
    } catch {
      return Response.error();
    }
  })());
});
