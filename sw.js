// FolioShift Service Worker
// アプリを更新したら VERSION の数字を上げてください（例: v1 → v2）。
// ページ本体はネット優先で取得するので、オンラインなら起動した時点で最新版になります。
// オフライン、または通信が4秒以上かかるときは保存済みの版で起動します。
const VERSION = 'v5';
const PAGE_TIMEOUT = 4000;
const CACHE = 'folioshift-' + VERSION;
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(SHELL.map(url => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('folioshift-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(req.mode === 'navigate' ? page(event) : asset(event));
});

// ページ本体：ネット優先。届いたら保存し、届かなければ保存済みの版を返す
async function page(event) {
  const cache = await caches.open(CACHE);
  const network = fetch(event.request, { cache: 'no-cache' }).then(res => {
    if (res && res.ok && res.type === 'basic') {
      event.waitUntil(cache.put('./index.html', res.clone()));
      return res;
    }
    return null;
  }).catch(() => null);
  const timeout = new Promise(resolve => setTimeout(() => resolve(null), PAGE_TIMEOUT));
  const fresh = await Promise.race([network, timeout]);
  if (fresh) return fresh;
  const cached = await cache.match('./index.html');
  if (cached) return cached;
  return (await network) || offline();
}

// アイコンなど：保存済みをすぐ返し、裏で更新する
async function asset(event) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(event.request);
  const network = fetch(event.request, { cache: 'no-cache' }).then(res => {
    if (res && res.ok && res.type === 'basic') cache.put(event.request, res.clone());
    return res;
  }).catch(() => null);
  if (cached) { event.waitUntil(network); return cached; }
  return (await network) || offline();
}

function offline() {
  return new Response('オフラインのため読み込めません。', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
