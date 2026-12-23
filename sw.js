// 奇门启玄 PWA Service Worker
const CACHE = 'qimen-v3';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './img/c1.jpg',
  './img/c2.jpg',
  './img/c3.jpg',
  './img/c4.jpg',
  './img/c5.jpg',
  './img/d_du.jpg',
  './img/d_jing.jpg',
  './img/d_jng.jpg',
  './img/d_kai.jpg',
  './img/d_shang.jpg',
  './img/d_sheng.jpg',
  './img/d_si.jpg',
  './img/d_xiu.jpg',
  './img/g_baihu.jpg',
  './img/g_jiudi.jpg',
  './img/g_jiutian.jpg',
  './img/g_liuhe.jpg',
  './img/g_taiyin.jpg',
  './img/g_teng.jpg',
  './img/g_xuanwu.jpg',
  './img/g_zhifu.jpg',
  './img/hero.jpg',
  './img/s_chong.jpg',
  './img/s_fu.jpg',
  './img/s_peng.jpg',
  './img/s_qin.jpg',
  './img/s_ren.jpg',
  './img/s_rui.jpg',
  './img/s_xin.jpg',
  './img/s_ying.jpg',
  './img/s_zhu.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(req, copy));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
