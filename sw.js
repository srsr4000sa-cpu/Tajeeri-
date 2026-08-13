// تأجيري — Offline-only service worker. No network dependency.
const CACHE = 'tajeeri-offline-v2';
const APP_SHELL = ['/404.html', '/404/index.html', '/_next/static/chunks/0cz1d0mv5g_q7.js', '/_next/static/chunks/0j3oct6iq4ca-.js', '/_next/static/chunks/0plaowht5d3-v.js', '/_next/static/chunks/0r7gpfmkzaesg.js', '/_next/static/chunks/1b889g-2zrorj.js', '/_next/static/chunks/1q0f0d5a304dc.js', '/_next/static/chunks/1w_3b-m0a4i0p.js', '/_next/static/chunks/2vkh694i9iiyi.js', '/_next/static/chunks/3fkpq4s4o8cor.css', '/_next/static/chunks/turbopack-13kjkq3lj2scf.js', '/_next/static/media/9ff27b8a0a8f3dc0-s.p.40_3w74kn95bo.woff2', '/_next/static/media/a5b03b231ce290a0-s.0nlsxckj73qpt.woff2', '/_next/static/media/d41831e24743a3c1-s.p.08tn9snzkmifr.woff2', '/_next/static/wsl72u3-761bvlg0yebgq/_buildmanifest.js', '/_next/static/wsl72u3-761bvlg0yebgq/_clientmiddlewaremanifest.js', '/_next/static/wsl72u3-761bvlg0yebgq/_ssgmanifest.js', '/_not-found/index.html', '/app-icon.png', '/apple-icon.png', '/icon-dark-32x32.png', '/icon-light-32x32.png', '/icon.svg', '/index.html', '/manifest.json', '/netlify.toml', '/placeholder-logo.png', '/placeholder-logo.svg', '/placeholder-user.jpg', '/placeholder.jpg', '/placeholder.svg'];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(APP_SHELL)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then((cached) => {
    if (cached) return cached;
    return new Response('Offline resource not available', {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
  }));
});
