const CACHE = 'escola-carioca-v1';
const ARQUIVOS = [
  './', './index.html', './main.js', './styles.css', './manifest.webmanifest',
  './img/escola.jpg', './icons/icon-192.png', './icons/icon-512.png',
  './vendor/jakarta.woff2', './vendor/vue.global.prod.js'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ARQUIVOS)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const nome of await caches.keys()) {
      if (nome.startsWith('escola-carioca-') && nome !== CACHE) await caches.delete(nome);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const pedido = event.request;
  if (pedido.method !== 'GET' || new URL(pedido.url).origin !== self.location.origin) return;

  if (pedido.mode === 'navigate') {
    event.respondWith(fetch(pedido).catch(() => caches.match('./index.html', { cacheName: CACHE })));
    return;
  }

  event.respondWith(caches.match(pedido, { cacheName: CACHE }).then(resposta => resposta || fetch(pedido)));
});
