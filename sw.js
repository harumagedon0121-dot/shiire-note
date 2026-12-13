// 圏外でもアプリを開けるようにする。通信できるときは常に最新を取り、失敗したときだけ保存済みを使う。
const CACHE = 'shiire-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== location.origin && u.host !== 'unpkg.com') return; // 地図画像や外部検索は対象外
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(m => m || Response.error()))
  );
});
