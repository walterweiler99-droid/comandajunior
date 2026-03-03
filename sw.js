const CACHE_NAME = 'Comanda-app-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  './style.css',
  './solucao.js',
  // Remova os ícones que não existem ou crie a pasta /img com o ícone G.png
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache aberto');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});