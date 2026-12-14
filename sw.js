const CACHE_NAME = 'vw-t7-customization-portal-v5';
const ASSETS = [
  './',
  './index.html',
  './css/portal.css?v=5',
  './js/scenarios/fitcamx.js?v=5',
  './js/scenarios/ambient-light.js?v=5',
  './js/scenarios/camper-bed.js?v=5',
  './js/scenarios/rear-carrier.js?v=5',
  './js/scenarios/registry.js?v=5',
  './js/t7-3d-engine.js?v=5',
  './js/portal-app.js?v=5',
  './manifest.webmanifest',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  // Scenario 1: Fitcamx 4K (12 HD step visuals)
  './img/scenarios/fitcamx/step-1-route.jpg',
  './img/scenarios/fitcamx/step-1-pry.jpg',
  './img/scenarios/fitcamx/step-2-route.jpg',
  './img/scenarios/fitcamx/step-2-pry.jpg',
  './img/scenarios/fitcamx/step-3-route.jpg',
  './img/scenarios/fitcamx/step-3-pry.jpg',
  './img/scenarios/fitcamx/step-4-route.jpg',
  './img/scenarios/fitcamx/step-4-pry.jpg',
  './img/scenarios/fitcamx/step-5-route.jpg',
  './img/scenarios/fitcamx/step-5-pry.jpg',
  './img/scenarios/fitcamx/step-6-route.jpg',
  './img/scenarios/fitcamx/step-6-pry.jpg',
  // Scenario 2: RGBIC Ambient Lighting (12 HD step visuals)
  './img/scenarios/ambient-light/step-1-route.jpg',
  './img/scenarios/ambient-light/step-1-pry.jpg',
  './img/scenarios/ambient-light/step-2-route.jpg',
  './img/scenarios/ambient-light/step-2-pry.jpg',
  './img/scenarios/ambient-light/step-3-route.jpg',
  './img/scenarios/ambient-light/step-3-pry.jpg',
  './img/scenarios/ambient-light/step-4-route.jpg',
  './img/scenarios/ambient-light/step-4-pry.jpg',
  './img/scenarios/ambient-light/step-5-route.jpg',
  './img/scenarios/ambient-light/step-5-pry.jpg',
  './img/scenarios/ambient-light/step-6-route.jpg',
  './img/scenarios/ambient-light/step-6-pry.jpg',
  // Scenario 3: Camper Aluminum Slatted Bed & Slide-Out Kitchen (10 HD step visuals)
  './img/scenarios/camper-bed/step-1-route.jpg',
  './img/scenarios/camper-bed/step-1-pry.jpg',
  './img/scenarios/camper-bed/step-2-route.jpg',
  './img/scenarios/camper-bed/step-2-pry.jpg',
  './img/scenarios/camper-bed/step-3-route.jpg',
  './img/scenarios/camper-bed/step-3-pry.jpg',
  './img/scenarios/camper-bed/step-4-route.jpg',
  './img/scenarios/camper-bed/step-4-pry.jpg',
  './img/scenarios/camper-bed/step-5-route.jpg',
  './img/scenarios/camper-bed/step-5-pry.jpg',
  // Scenario 4: Rear Tailgate Folding Aluminum Carrier & Multi-Mode Payload (10 HD step visuals)
  './img/scenarios/rear-carrier/step-1-route.jpg',
  './img/scenarios/rear-carrier/step-1-pry.jpg',
  './img/scenarios/rear-carrier/step-2-route.jpg',
  './img/scenarios/rear-carrier/step-2-pry.jpg',
  './img/scenarios/rear-carrier/step-3-route.jpg',
  './img/scenarios/rear-carrier/step-3-pry.jpg',
  './img/scenarios/rear-carrier/step-4-route.jpg',
  './img/scenarios/rear-carrier/step-4-pry.jpg',
  './img/scenarios/rear-carrier/step-5-route.jpg',
  './img/scenarios/rear-carrier/step-5-pry.jpg'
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
