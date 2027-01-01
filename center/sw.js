/* 우인그룹 올인원 센터 모바일 — 게이트 페이지만 캐시(암호문 그대로). 앱 내용은 로그인 후 메모리에서만 열린다. */
var C = 'wooin-center-gate-v1';
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== C; }).map(function (k) { return caches.delete(k); })); })); self.clients.claim(); });
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/center/') || url.pathname.endsWith('/center/index.html')) {
    e.respondWith(fetch(e.request).then(function (res) { var cp = res.clone(); caches.open(C).then(function (c) { c.put(e.request, cp); }); return res; }).catch(function () { return caches.match(e.request); }));
  }
});
