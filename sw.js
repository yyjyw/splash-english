// 인터넷이 끊겨도 열리게 하는 서비스 워커. 온라인이면 늘 새 파일을 받고(받은 것은 저장), 아니면 저장해 둔 것을 쓴다.
// 같은 주소(…github.io)에 다른 게임이 있어도 그 저장 칸은 건드리지 않는다.
const CACHE = 'swim-english-512d1ad4b6', MINE = /^swim-english-/, FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'play/game.js?v=512d1ad4b6', 'play/game.css?v=512d1ad4b6'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => MINE.test(k) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return; const open = () => caches.open(CACHE), keep = r => { if (r.ok && r.status === 200) { const c = r.clone(); e.waitUntil(open().then(k => k.put(q, c))); } return r; };
  // 이름에 판 번호(?v=)가 붙은 파일은 바뀌지 않으니 저장해 둔 것을 바로 쓴다
  if (q.url.includes('?v=')) { e.respondWith(open().then(c => c.match(q)).then(r => r || fetch(q).then(keep))); return; }
  e.respondWith(fetch(q).then(keep).catch(() => open().then(c => c.match(q, { ignoreSearch: true })).then(r => r || (q.mode === 'navigate' ? open().then(c => c.match('./')) : null)).then(r => r || Response.error())));
});
