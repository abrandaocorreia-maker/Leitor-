const CACHE_NAME = 'higienizarte-pwa-v1';

// Instala o Service Worker e assume o controle imediatamente
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

// Limpa caches antigos caso mude a versão do CACHE_NAME
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Prioriza requisições de rede e evita interferir em métodos diferentes de GET
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
