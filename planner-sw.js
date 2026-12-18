// Increase RELEASE when publishing a new set of files.
const RELEASE = '3';
const BASE = self.registration.scope;
const PREFIX = 'moove:' + encodeURIComponent(BASE) + ':';
const CACHE = PREFIX + RELEASE;
const files = [
  'index.html', 'style.css', 'app.js', 'app.webmanifest',
  'mark.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  'grove.webp', 'grove-mobile.webp', 'knight.webp',
  'Lora_400Regular.ttf', 'DMSans_400Regular.ttf', 'DMSans_700Bold.ttf'
];
const resources = new Set(files.map(file => new URL(file, BASE).href));
const home = new URL('index.html', BASE).href;

async function precache() {
  const store = await caches.open(CACHE);
  await store.addAll(Array.from(resources, url => new Request(url, {cache: 'reload'})));
}

self.addEventListener('install', event => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

// Only the planner's own static assets belong in the offline cache.
// Tasks and settings live separately in the device's local storage.
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  url.hash = '';
  const key = url.href === BASE ? home : url.href;
  if (!resources.has(key)) return;
  event.respondWith((async () => {
    const store = await caches.open(CACHE);
    const saved = await store.match(key);
    if (saved) return saved;
    const response = await fetch(event.request);
    if (response.ok) {
      try { await store.put(key, response.clone()); } catch (_) { /* still return the page online */ }
    }
    return response;
  })());
});

async function checkOffline() {
  const store = await caches.open(CACHE);
  const saved = new Set((await store.keys()).map(r => r.url));
  if ([...resources].every(url => saved.has(url))) return true;
  await precache();
  return true;
}
self.addEventListener('message', event => {
  const port = event.ports[0];
  if (event.data !== 'check' || !port) return;
  event.waitUntil(checkOffline().then(() => port.postMessage(true), () => port.postMessage(false)));
});
