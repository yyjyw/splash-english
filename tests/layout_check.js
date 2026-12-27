// 문제 카드가 어떤 화면에서도 넘치거나 겹치지 않는지 재 본다. 문제를 새로 넣었을 때 돌려 보면 좋다.   사용: node tests/layout_check.js   (playwright 필요, 1분쯤)
const { open, serve, launch } = require('./browser.js');
const SIZES = [[320, 568], [360, 640], [390, 844], [412, 780], [412, 915], [667, 375], [800, 340], [844, 390], [915, 412], [768, 1024], [1024, 768], [1280, 720], [1920, 1080]];
const measure = async () => {
  const wait = s => new Promise(r => setTimeout(r, s * 1000)), out = {}, add = (k, v) => { (out[k] = out[k] || []).push(v); }, st = document.createElement('style'); st.textContent = '*{animation:none!important}'; document.head.appendChild(st);
  document.getElementById('btnStart').click(); void Main.play(() => Main.meet('korea', 'free')); while (!document.querySelector('[data-v=skip]')) await wait(.05); document.querySelector('[data-v=skip]').click(); await wait(.15); Main.hold = true; if (View.ok) View.R.render = () => { };
  const r = Main.race, seen = new Set(); r.start(); r.me.items = ['dolphin', 'balloon']; UI.race(r);
  for (let i = 0; i < 900; i++) {
    const q = Quiz.make({ tier: 1 + i % 5, kind: i % 5 === 4 ? 'item' : i % 17 === 0 ? 'rescue' : 'normal', world: i % 2, lesson: i % 3 === 0 }); if (seen.has(q.key)) continue; seen.add(q.key); UI.ask(q, '문제 12');
    const c = $('qc'), R = c.getBoundingClientRect(), A = $('acts').getBoundingClientRect(), B = c.querySelector('.q-body').getBoundingClientRect(); if (R.right > innerWidth + 1 || R.left < -1 || R.bottom > innerHeight + 1 || R.top < 0) add('카드가 화면 밖', q.key); if (A.bottom > R.top + 2 && A.right > R.left + 2 && A.left < R.right) add('카드가 아이템 단추를 덮음', q.key);
    for (const o of c.querySelectorAll('.opt')) { const x = o.getBoundingClientRect(); if (o.scrollWidth > o.clientWidth + 1 || x.right > R.right || x.bottom > R.bottom - 2) add('보기가 넘침', q.key + ' → ' + o.textContent); if (x.height < 38) add('보기 단추가 너무 낮음', q.key); }
    for (const e of c.querySelectorAll('.q-body > *')) { const x = e.getBoundingClientRect(); if (x.height && (x.right > R.right || x.left < R.left || x.top < B.top - 3 || x.bottom > B.bottom + 3)) add('문제 글이 넘침', q.key); }
    if (q.ear && i % 2) UI.showEar(q); UI.mark(q, i % 2 ? q.a : (q.a + 1) % q.opts.length, 'Perfect!'); const f = c.querySelector('.fb'), F = f.getBoundingClientRect(); if (f.scrollWidth > f.clientWidth + 1 || F.height > R.height * .5) add('풀이 띠가 넘침', q.key); UI.q = null;
  }
  return { n: seen.size, out: Object.entries(out).map(([k, v]) => `${k} ${v.length}개 — 보기: ${v.slice(0, 3).join(' / ')}`) };
};
(async () => {
  const s = await serve(), b = await launch(), Q = SIZES.slice(); let bad = 0;
  await Promise.all([1, 2, 3, 4].map(async () => { while (Q.length) { const [w, h] = Q.shift(), p = await open(b, s, { w, h, touch: w < 1024, store: { name: '보리', ch: 5, xp: 900, dive: 200, free: 300 } }), r = await p.evaluate(measure), E = r.out.concat(p.errs); if (E.length) bad++; console.log((E.length ? 'FAIL ' : 'PASS ') + w + '×' + h + ` (문제 ${r.n}개)` + E.map(e => '\n   ✗ ' + e).join('')); await p.context().close(); } }));
  await b.close(); s.close(); console.log(bad ? `\n${bad}가지 화면에서 문제` : '\n모든 화면 통과'); process.exit(bad ? 1 : 0);
})();
