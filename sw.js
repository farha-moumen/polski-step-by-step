/* POLSKI STEP BY STEP — service worker */
const VERSION = 'pss-v1.1.4';
const OFFLINE = 'pss-offline-v1'; // the user's full offline copy: never deleted by an update
const CORE = [
  './', './index.html', './manifest.webmanifest',
  './assets/styles.css', './assets/store.js', './assets/audio.js', './assets/app.js',
  './assets/data/a0.js', './assets/data/levels.js', './assets/data/talk.js',
  './audio/manifest.json',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await Promise.all(CORE.map(async (url) => {
      try { await cache.add(new Request(url, { cache: 'reload' })); } catch (err) {}
    }));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== VERSION && k !== OFFLINE).map((k) => caches.delete(k)));
    // If the learner downloaded the whole site, refresh its core files with this
    // version so an update never drops them back to needing the network.
    try {
      if (await caches.has(OFFLINE)) {
        const off = await caches.open(OFFLINE);
        await Promise.all(CORE.map(async (url) => {
          try {
            const res = await fetch(url, { cache: 'reload' });
            if (res && res.ok) await off.put(url, res);
          } catch (e) {}
        }));
      }
    } catch (e) {}
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) {
          const cache = await caches.open(VERSION);
          cache.put('./index.html', fresh.clone());
        }
        return fresh;
      } catch (err) {
        const cache = await caches.open(VERSION);
        const shell = (await cache.match('./index.html')) || (await cache.match('./'));
        if (shell) return shell;
        try {
          const off = await caches.open(OFFLINE);
          const offShell = (await off.match('./index.html')) || (await off.match('./'));
          if (offShell) return offShell;
        } catch (e2) {}
        return Response.error();
      }
    })());
    return;
  }

  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    let hit = await cache.match(req);
    if (!hit) {
      try {
        const off = await caches.open(OFFLINE);
        hit = await off.match(req);
      } catch (err) {}
    }
    if (hit) {
      fetch(req).then((res) => { if (res && res.ok) cache.put(req, res.clone()); }).catch(() => {});
      return hit;
    }
    try {
      const res = await fetch(req);
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      return hit || Response.error();
    }
  })());
});
