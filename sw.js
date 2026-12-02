const CACHE_NAME = 'vw-t7-customization-portal-v2';
const ASSETS = [
  './',
  './index.html',
  './css/portal.css?v=2',
  './js/fitcamx-media.js?v=2',
  './js/scenarios/fitcamx.js?v=2',
  './js/scenarios/ambient-light.js?v=2',
  './js/scenarios/camper-bed.js?v=2',
  './js/scenarios/registry.js?v=2',
  './js/t7-3d-engine.js?v=2',
  './js/portal-app.js?v=2',
  './manifest.webmanifest',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  let url;
  try { url = new URL(event.request.url); } catch (_) { return; }
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request).then(resp => {
      if (resp && resp.status === 200 && resp.type === 'basic') {
        const clone = resp.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
      }
      return resp;
    }).catch(() => caches.match(event.request))
  );
});
