// SPDX-License-Identifier: LicenseRef-MITNC-1.1
// Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE
// Resilient offline Service Worker for Szakma Sztar Gyakorlo (SWR navigation, network-first banks, bounded runtime cache).
const CACHE_NAME = 'szakmasztar-v4';
const RUNTIME_CACHE = 'szakmasztar-runtime-v4';
const MAX_RUNTIME_ENTRIES = 50;
const PRECACHE_URLS = [
  './',
  './index.html',
  './styles.css',
  './boot.js',
  './theme.js',
  './learn.js',
  './questions.js',
  './questions-rendszer.js',
  './manifest.json',
  './fonts/fonts.css',
  './fonts/plus-jakarta-sans-latin.woff2',
  './fonts/plus-jakarta-sans-latin-ext.woff2',
  './fonts/roboto-flex-latin.woff2',
  './fonts/roboto-flex-latin-ext.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
];
const PRECACHE_PATHS = new Set(PRECACHE_URLS.map((u) => new URL(u, self.location.href).pathname));

function isQuestionBank(pathname) {
  return pathname.endsWith('/questions.js') || pathname.endsWith('/questions-rendszer.js');
}

async function trimRuntimeCache(cache) {
  const keys = await cache.keys();
  const excess = keys.length - MAX_RUNTIME_ENTRIES;
  if (excess <= 0) return;
  await Promise.all(keys.slice(0, excess).map((key) => cache.delete(key)));
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.allSettled(
        PRECACHE_URLS.map(async (u) => {
          const res = await fetch(u, { cache: 'no-cache' });
          if (res && res.ok) await cache.put(u, res);
        })
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME && key !== RUNTIME_CACHE)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match('./index.html');
      const refresh = fetch(req).then((res) => {
        if (res && res.ok && res.type === 'basic') {
          return cache.put('./index.html', res.clone()).then(() => res);
        }
        return res;
      }).catch(() => null);

      if (cached) {
        event.waitUntil(refresh);
        return cached;
      }
      const netRes = await refresh;
      if (netRes && netRes.ok) return netRes;
      return (await cache.match('./index.html')) || Response.error();
    })());
    return;
  }

  if (isQuestionBank(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const res = await fetch(req);
        if (res && res.ok && res.type === 'basic') {
          await cache.put(req, res.clone());
          return res;
        }
        const cached = await cache.match(req);
        return cached || res;
      } catch {
        return (await cache.match(req)) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(req);
    if (cached) return cached;
    try {
      const res = await fetch(req);
      if (!res || !res.ok) {
        return (await caches.match(req)) || res;
      }
      if (res.type === 'basic' && !PRECACHE_PATHS.has(url.pathname)) {
        const runtime = await caches.open(RUNTIME_CACHE);
        await runtime.put(req, res.clone());
        await trimRuntimeCache(runtime);
      }
      return res;
    } catch {
      return (await caches.match(req)) || Response.error();
    }
  })());
});
