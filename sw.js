/* BibleKids PWA Service Worker
 * Catálogo curado + imagens pré-geradas. SEM geração de imagem/história.
 * Atualização: bump CACHE + data/version.json content_version.
 */
const CACHE = 'biblekids-v6';
const CORE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'data/version.json',
  'data/biblioteca_biblica.json',
  'data/biblioteca_biblica.js',
  'data/catalogo_personagens.json',
  'data/novas_historias.js',
  'data/bible/translations.json',
  'data/bible/almeida1911.json',
  'assets/biblekids_logo.ico',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'assets/apple-touch-icon.png',
  'assets/docx.umd.js',
  'assets/html2pdf.bundle.min.js',
  'assets/html2pdf.bundle.min.js.LICENSE.txt'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.status === 200 && (res.type === 'basic' || res.type === 'cors')) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => null);
      // cache-first p/ assets; revalidate em background; offline cai no cache/shell
      return cached
        || network.then((res) => res || caches.match('index.html'))
        || caches.match('index.html');
    })
  );
});
