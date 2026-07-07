importScripts('storage.js');

const CACHE_NAME = 'mess-ledger-v1';
const ASSETS = [
  './',
  './index.html',
  './share-target.html',
  './manifest.json',
  './storage.js',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Intercept the share target POST — this is how a shared receipt image arrives.
  if (event.request.method === 'POST' && url.pathname.endsWith('share-target.html')) {
    event.respondWith(handleShareTarget(event));
    return;
  }

  // Basic cache-first strategy for the app shell, falling back to network.
  if (event.request.method === 'GET') {
    event.respondWith(
      caches.match(event.request).then((cached) => cached || fetch(event.request))
    );
  }
});

async function handleShareTarget(event) {
  try {
    const formData = await event.request.formData();
    const file = formData.get('receipt');
    const title = formData.get('title') || '';
    const text = formData.get('text') || '';
    if (file && file.size > 0) {
      await idbSet('shared', 'pending', { file, title, text, ts: Date.now() });
    }
  } catch (e) {
    // If anything goes wrong, just redirect to the app with nothing pre-filled.
  }
  return Response.redirect('./share-target.html?shared=1', 303);
}
