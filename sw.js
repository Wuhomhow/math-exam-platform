// 题典网 (math-exam-platform) Service Worker — 解决 GitHub Pages max-age=600 (10分钟缓存过期) 痛点
// 策略：
// 1. 不可变静态资源（本地 KaTeX 字体/脚本、题目配图 assets/images/*、带 ?v= 版本号的题库分片）：Cache-First 极速直出
// 2. HTML / CSS / 应用脚本（index.html、css/*、js/app.bundle.js 等）：Stale-While-Revalidate 秒开 + 后台静默更新

const CACHE_NAME = 'tidian-static-v13';

const IMMUTABLE_PATH_RE = /\/assets\/(?:vendor\/katex|images)\//;
const SKIP_CACHE_RE = /images-base64/;

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll([
        './',
        './index.html',
        './css/tailwind.css',
        './css/style.css',
        './css/design-tokens.css',
        './assets/vendor/katex/katex.min.css',
        './assets/vendor/katex/katex.min.js',
        './assets/vendor/katex/contrib/auto-render.min.js',
        './js/data/questions-bootstrap.js',
        './js/data/knowledge-nodes.js',
        './js/data/curriculum-catalog.js',
        './js/app.bundle.js'
      ]).catch(() => {})
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : Promise.resolve()))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (SKIP_CACHE_RE.test(url.pathname)) return;

  const isVersionedData = url.pathname.includes('/js/data/') && url.searchParams.has('v');
  const isImmutable = isVersionedData || IMMUTABLE_PATH_RE.test(url.pathname);

  if (isImmutable) {
    // Cache-First: zero network RTT once cached; cleans stale ?v= shards automatically
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const resp = await fetch(req);
        if (resp && resp.ok) {
          if (isVersionedData) {
            const keys = await cache.keys();
            for (const k of keys) {
              const ku = new URL(k.url);
              if (ku.pathname === url.pathname && ku.search !== url.search) {
                cache.delete(k);
              }
            }
          }
          cache.put(req, resp.clone());
        }
        return resp;
      })
    );
    return;
  }

  // Stale-While-Revalidate for HTML, CSS, and app JS: instant <50ms response on repeat visits + silent refresh
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(req);
      const networkFetch = fetch(req)
        .then((resp) => {
          if (resp && resp.ok) {
            cache.put(req, resp.clone());
          }
          return resp;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
