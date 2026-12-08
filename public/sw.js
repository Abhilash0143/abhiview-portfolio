// Lightweight installability Service Worker — keeps dynamic SSR fresh without stale caches
self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim())
})

self.addEventListener('fetch', (event) => {
  // Pass-through network fetch so live routes and deployments always serve latest content
  if (event.request.method !== 'GET') return
})
