const CACHE_NAME = 'heidian-v3-esHUKjjs';

const PRECACHE_URLS = [
  './',
  './index.html',
  './icon.svg',
  './assets/index-BeesHUKj.js',
  './assets/index-CxOQGAwy.css',
  './apple-touch-icon.png',
  './manifest.webmanifest',
  './art/bg_parchment.jpg',
  './art/bg_wood_desk.jpg',
  './art/class_guard.png',
  './art/class_mage.png',
  './art/class_ranger.png',
  './art/class_sword.png',
  './art/class_thief.png',
  './art/prologue_shop_gollums.jpg',
  './art/prologue_tower_hunters.jpg',
  './art/prop_fake_gold_sword.jpg',
  './art/scene_gollum_drag.jpg',
  './art/scene_gollum_empty.jpg',
  './art/scene_rent_hand.jpg',
  './art/shop_counter_stage.jpg',
  './art/trait_care.png',
  './art/trait_greed.png',
  './art/trait_pride.png',
  './art/trait_smart.png',
  './art/goods/a5.png',
  './art/goods/c1.png',
  './art/goods/c2.png',
  './art/goods/c3.png',
  './art/goods/c4.png',
  './art/goods/c5.png',
  './art/goods/c6.png',
  './art/goods/w1.png',
  './art/goods/w2.png',
  './art/goods/w3.png',
  './art/goods/w4.png',
  './art/goods/w5.png',
  './art/goods/w6.png',
  './art/goods/w7.png',
  './art/goods/w8.png',
  './art/goods/w9.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((resp) => {
          if (resp && resp.status === 200 && resp.type === 'basic') {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return resp;
        })
        .catch(() => caches.match('./index.html'));
    }),
  );
});
