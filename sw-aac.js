/* Aplicación de Samuel - Service Worker */
const CACHE_VERSION = 'samuel-app-v116-apagar-y-salida';
const CACHE_NAME = CACHE_VERSION;

const ASSETS = [
  './',
  './index.html',
  './child.html',
  './adult.html',
  './juegos.html',
  './mundo.html',
  './youtube.html',
  './progreso.html',
  './escuela.html',
  './jenga.html',
  './conduccion.html',
  './arcade.html',
  './puzzles.html',
  './deportes.html',
  './juegos-familia/index.html',
  './juegos-familia/shared/family-game.css',
  './juegos-familia/shared/players.js',
  './juegos-familia/shared/storage.js',
  './juegos-familia/shared/audio.js',
  './juegos-familia/memotest/index.html',
  './juegos-familia/preguntados/index.html',
  './juegos-familia/oca/index.html',
  './juegos-familia/constructor/index.html',
  './juegos-familia/jenga-v2/index.html',
  // Three.js r128 — pre-cacheado para Jenga V2 offline
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
  './app.js',
  './navidad.js',
  './verano.js',
  './offline.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './samuel-avatar.png',
  './flags-data.js',
  './manifest.webmanifest',
  './Perfil-Samuel.png',
  './audio/animales/burro.mp3',
  './audio/animales/caballo.mp3',
  './audio/animales/cabra.mp3',
  './audio/animales/cerdo.mp3',
  './audio/animales/elefante.mp3',
  './audio/animales/gallina.mp3',
  './audio/animales/gallo.mp3',
  './audio/animales/gato.mp3',
  './audio/animales/grillo.mp3',
  './audio/animales/leon.mp3',
  './audio/animales/lobo.mp3',
  './audio/animales/mono.mp3',
  './audio/animales/oveja.mp3',
  './audio/animales/pajaro.mp3',
  './audio/animales/pato.mp3',
  './audio/animales/perro.mp3',
  './audio/animales/rana.mp3',
  './audio/animales/serpiente.mp3',
  './audio/animales/tigre.mp3',
  './audio/animales/vaca.mp3',
  './audio/vehiculos/ambulancia.mp3',
  './audio/vehiculos/auto.mp3',
  './audio/vehiculos/bomberos.mp3',
  './audio/vehiculos/camion.mp3',
  './audio/vehiculos/carrera.mp3',
  './audio/vehiculos/colectivo.mp3',
  './audio/vehiculos/moto.mp3',
  './audio/vehiculos/policia.mp3',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(ASSETS);
    // Activar lo antes posible
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => {
      if (k !== CACHE_NAME) return caches.delete(k);
    }));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const fresh = await fetch(req);
      // Cachear navegaciones y estáticos (+ tipografía Nunito de Google, Fase 112)
      const host = new URL(req.url).hostname;
      const esFuente = host === 'fonts.googleapis.com' || host === 'fonts.gstatic.com';
      const destOk = ['document', 'script', 'image', 'manifest', 'audio', 'style', 'font'].includes(req.destination);
      if (fresh && destOk && (fresh.status === 200 || (esFuente && fresh.type === 'opaque'))) {
        cache.put(req, fresh.clone());
      }
      return fresh;
    } catch (e) {
      // Offline fallback: intentar index
      if (req.destination === 'document') {
        return (await cache.match('./child.html')) || (await cache.match('./index.html'));
      }
      throw e;
    }
  })());
});
