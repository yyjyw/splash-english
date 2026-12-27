// Splash English: 오프라인에서도 열리게 하는 서비스 워커. 같은 주소(…github.io)에 다른 게임이 있어도 그 저장 칸은 건드리지 않는다.
// 온라인이면 항상 새 파일을 받아 오고(받은 것은 저장), 오프라인이면 저장해 둔 것을 쓴다.
const CACHE = 'swim-english-v2', MINE = /^swim-english-/;
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'three.min.js'];
const FONTS = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];      // 글꼴은 바뀌지 않으니 한 번 받은 것을 계속 쓴다
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => MINE.test(k) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request, home = new URL(req.url).origin; if (req.method !== 'GET') return;
  const keep = res => { if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(req, copy))); } return res; }, open = () => caches.open(CACHE);
  if (FONTS.includes(home)) { e.respondWith(open().then(c => c.match(req)).then(r => r || fetch(req).then(keep))); return; }
  if (home !== location.origin) return;
  const saved = () => open().then(c => c.match(req, { ignoreSearch: true }).then(r => r || (req.mode === 'navigate' ? c.match('./') : undefined)));
  const net = fetch(req).then(keep);
  // 와이파이가 끊긴 게 아니라 느리기만 할 때: 3초 안에 안 오면 저장해 둔 것으로 열고, 새 파일은 뒤에서 받아 다음에 쓴다
  const slow = new Promise(ok => setTimeout(ok, 3000)).then(saved).then(r => r || net);
  e.respondWith(Promise.race([net, slow]).catch(() => saved().then(r => r || Response.error())));
});
