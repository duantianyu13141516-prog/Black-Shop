const CACHE_NAME = 'heidian-v4-TEYnZ7js';

const IS_LOCAL_HOST =
  self.location.hostname === 'localhost' ||
  self.location.hostname === '127.0.0.1' ||
  self.location.hostname === '[::1]';

const PRECACHE_URLS = [
  './',
  './index.html',
  './icon.svg',
  './assets/index-DtTEYnZ7.js',
  './assets/index-ByPr-3IS.css',
  './apple-touch-icon.png',
  './manifest.webmanifest',
  './art/bg_parchment.jpg',
  './art/bg_parchment_scroll.png',
  './art/bg_wood_desk.jpg',
  './art/ending_crimson_sovereign.jpg',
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
  './art/gollum_paw.png',
  './art/gollum_tooth.png',
  './art/gollum_tongue.png',
  './art/comic_secret_third_gollum.jpg',
  './art/comic_uw_1.jpg',
  './art/comic_uw_2.jpg',
  './art/comic_uw_3.jpg',
  './art/npc_vera.png',
  './art/comic_vera_salon.jpg',
  './art/comic_vera_1.jpg',
  './art/comic_vera_2.jpg',
  './art/comic_vera_3.jpg',
  './art/goods/a1.png',
  './art/goods/a2.png',
  './art/goods/a3.png',
  './art/goods/a4.png',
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
  './art/goods/w10.png',
  './art/goods/w11.png',
  './art/goods/w12.png',
  './art/goods/w13.png',
  './art/goods/w14.png',
];

self.addEventListener('install', (event) => {
  if (IS_LOCAL_HOST) {
    event.waitUntil(self.skipWaiting());
    return;
  }
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => Promise.allSettled(PRECACHE_URLS.map((u) => cache.add(u))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  if (IS_LOCAL_HOST) {
    // 若本地 localhost 曾残留旧版 SW，自动清空全部缓存、自我卸载并通知已打开标签页重新加载新鲜页面
    event.waitUntil(
      caches
        .keys()
        .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
        .then(() => self.registration.unregister())
        .then(() => self.clients.matchAll({ type: 'window' }))
        .then((clients) => Promise.all(clients.map((c) => c.navigate(c.url).catch(() => undefined)))),
    );
    return;
  }
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  if (IS_LOCAL_HOST || event.request.method !== 'GET') return;

  const req = event.request;
  const isNav = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');

  // HTML 页面入口严格走 Network-First：在线时永远拉最新 index.html（杜绝旧 hash 导致的白屏），断网时回退缓存
  if (isNav) {
    event.respondWith(
      fetch(req)
        .then((resp) => {
          if (resp && resp.status === 200) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', clone));
          }
          return resp;
        })
        .catch(() => caches.match('./index.html')),
    );
    return;
  }

  // 静态资源走 Cache-First，绝不把 index.html 当作失败 JS/CSS 返回
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return resp;
      });
    }),
  );
});
