// 놀이 화면 위 글씨와 표시(가장자리에만 두고 물길은 가리지 않는다)
const el = (t, c, h = '') => { const e = document.createElement(t); if (c) e.className = c; e.innerHTML = h; return e; };
export const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
export const rich = s => esc(s).replace(/\*(.+?)\*/g, '<b>$1</b>').replace('{}', '<i class="slot"></i>');
export const WHO = { ollie: 'Coach Olive', coach: 'Coach Olive', pip: 'Pip', bean: 'Bean', dad: 'Dad', miso: 'Miso', max: 'Max', flap: 'Mr. Flap' };
const NAME = { coach: 'ollie' }, size = n => n < 34 ? 1 : n < 58 ? .88 : n < 84 ? .76 : .66, ARROW = { left: 'M15 4 7 12l8 8', right: 'M9 4l8 8-8 8', up: 'M4 15l8-8 8 8', dive: 'M4 9l8 8 8-8', tap: 'M12 5v14M5 12h14' };
export class Hud {
  constructor(root, app) {
    this.app = app; const r = this.r = el('div', 'hud'); root.append(r);
    r.innerHTML = `<div class="top"><button class="ic pause" aria-label="Pause"><svg viewBox="0 0 24 24"><path d="M7 5v14M17 5v14" class="ln"/></svg></button><div class="air"></div><div class="bar"><i></i><span class="me"></span><span class="flag"></span></div><div class="purse"><img src="assets/ui/shell.webp" alt=""><b>0</b></div></div>
      <div class="ban" role="button" aria-label="Listen again"><span class="port"><img class="who" alt=""></span><p></p><span class="ear"></span><em class="fix">Let's fix it!</em></div>
      <div class="row"></div><div class="yell"></div><div class="beat"><svg viewBox="0 0 100 100"><circle class="b0" cx="50" cy="50" r="30"/><circle class="b1" cx="50" cy="50" r="30"/></svg><i></i></div><div class="wet"></div><div class="hint"></div><div class="rank"><b></b><i></i></div><button class="item" aria-label="Use item"><img alt=""><span></span></button><div class="foul"><div class="fcard"><b></b><img alt=""></div><p></p></div>`;
    const q = s => r.querySelector(s); this.ban = q('.ban'); this.p = q('.ban p'); this.who = q('.who'); this.airs = q('.air'); this.bar = q('.bar'); this.me = q('.me'); this.fill = q('.bar i'); this.num = q('.purse b'); this.purse = q('.purse'); this.yell = q('.yell'); this.wet = q('.wet'); this.hint = q('.hint'); this.row = q('.row'); this.bt = q('.beat'); this.bi = q('.beat i'); this.b1 = q('.b1'); q('.pause').addEventListener('click', () => app.pause?.()); this.ban.addEventListener('click', () => app.again?.()); this.seen = {}; this.bottom = 140; this.rk = q('.rank'); this.it = q('.item'); this.fc = q('.foul'); this.it.addEventListener('pointerdown', e => { e.stopPropagation(); app.item?.(); });
    // 이야기 자막 상자
    const d = this.sb = el('div', 'sub', '<img class="f" alt=""><b class="nm"></b><p></p><i class="nx"></i>'); root.append(d); this.sk = el('button', 'skip', 'Skip <svg viewBox="0 0 24 24"><path d="M5 4l9 8-9 8zM15 4h4v16h-4z"/></svg>'); root.append(this.sk); this.sk.addEventListener('click', () => app.skip?.());
  }
  show(on) { this.r.classList.toggle('on', on); }
  hero(n) { this.me.style.backgroundImage = `url(assets/pic/face_${n}.webp)`; this.hn = n; for (const m of ['happy', 'wow', 'sad']) new Image().src = `assets/pic/face_${n}_${n === 'flap' && m === 'sad' ? 'angry' : m}.webp`; }
  reset(run) { this.air(run.maxAir, run.maxAir); this.num.textContent = '0'; this.progress(0); this.banner(null); this.yell.innerHTML = ''; this.order(null); this.build(null); this.beat(null); this.item(null); this.place(null); this.card(null); this.hint.className = 'hint'; this.hint.dataset.k = ''; }
  air(n, m) { this.airs.style.setProperty('--n', m); this.airs.innerHTML = Array.from({ length: m }, (_, i) => `<i class="${i < n ? '' : 'out'}"></i>`).join(''); }
  shells(n) { this.num.textContent = n; this.purse.classList.remove('hop'); void this.purse.offsetWidth; this.purse.classList.add('hop'); }
  progress(p) { this.me.style.left = this.fill.style.width = Math.max(3, Math.min(100, p * 100)) + '%'; }
  measure() { const b = this.ban; if (b.classList.contains('on')) this.r.style.setProperty('--bb', (this.bottom = b.offsetTop + b.offsetHeight) + 'px'); }
  banner(q, retry) { clearTimeout(this.ft); const b = this.ban; if (!q) { b.classList.remove('on'); return; } b.className = 'ban on' + (q.call ? ' call' : '') + (q.rule ? ' rule' : '') + (retry ? ' retry' : ''); this.p.innerHTML = rich(q.q); const w = q.by || 'coach'; this.who.src = `assets/pic/face_${NAME[w] || w}${q.mood ? '_' + q.mood : ''}.webp`; this.p.style.setProperty('--k', size(q.q.length)); b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; this.measure(); }
  // 이야기 자막: 누가 무슨 말을 하는지
  sub(n, t) { const d = this.sb; if (!t) { d.classList.remove('on'); return; } const same = d.dataset.n === n && d.classList.contains('on'); d.dataset.n = n; d.querySelector('.f').src = `assets/pic/face_${n}.webp`; d.querySelector('.nm').textContent = WHO[n] || n; d.querySelector('p').innerHTML = rich(t); d.className = 'sub on ' + n + (same ? ' same' : ''); d.style.animation = 'none'; void d.offsetWidth; d.style.animation = ''; }
  story(on) { this.sk.classList.toggle('on', on); if (!on) this.sub(null); }
  // 시합: 순위, 함께 가는 얼굴들, 아이템 단추, 심판의 카드
  racers(L) { this.bar.querySelectorAll('.riv').forEach(e => e.remove()); this.rv = (L || []).map(n => { const e = el('span', 'riv'); e.style.backgroundImage = `url(assets/pic/face_${n}.webp)`; this.bar.insertBefore(e, this.me); return e; }); if (!L) this.place(null); }
  pack(D) { const m = parseFloat(this.me.style.left) || 3; this.rv?.forEach((e, i) => { e.style.left = Math.max(0, Math.min(100, m + D[i] * 1.5)) + '%'; }); }
  place(n, up) { const k = this.rk; k.className = 'rank' + (n ? ' on r' + n : '') + (up ? ' up' : ''); if (!n) return; k.querySelector('b').innerHTML = n + '<sup>' + ['st', 'nd', 'rd', 'th'][n - 1] + '</sup>'; k.querySelector('i').textContent = '/ ' + ((this.rv?.length || 0) + 1); if (up !== undefined) { k.style.animation = 'none'; void k.offsetWidth; k.style.animation = ''; } }
  item(o) { this.it.className = 'item' + (o ? ' on' : ''); if (o) { this.it.querySelector('img').src = `assets/pic/${o.pic}.webp`; this.it.querySelector('span').textContent = o.name; } }
  card(c, text) { clearTimeout(this.ct); const f = this.fc; if (!c) { f.className = 'foul'; return; } f.className = 'foul on ' + c; f.querySelector('img').src = 'assets/pic/face_flap_angry.webp'; f.querySelector('b').textContent = c === 'red' ? 'RED CARD' : 'YELLOW CARD'; f.querySelector('p').textContent = text; this.ct = setTimeout(() => { f.className = 'foul'; }, c === 'red' ? 2600 : 2200); }
  // 문제 다음에 조금 있다가 말풍선을 거둔다
  fade(sec) { clearTimeout(this.ft); this.ft = setTimeout(() => this.ban.classList.remove('on'), sec * 1000); }
  answer(q, ok, full) { const b = this.ban, a = esc(q.a || ''), f = esc(full); b.classList.remove('retry'); b.classList.add(ok ? 'yes' : 'no'); this.p.style.setProperty('--k', size(full.length)); this.p.innerHTML = a && f.includes(a) && f !== a ? f.replace(a, `<b class="ans">${a}</b>`) : `<b class="ans">${f}</b>`; this.measure(); }
  // 주문 모으기: 모은 것만 그림으로 채워진다(무엇을 모을지는 글과 소리로 알아야 한다)
  order(want, got, last) { this.row.className = 'row' + (want ? ' on' : ''); if (!want) { this.row.innerHTML = ''; return; } const n = Object.values(want).reduce((a, b) => a + b, 0), L = Object.entries(got).flatMap(([k, c]) => Array(c).fill(k)); this.row.innerHTML = Array.from({ length: n }, (_, i) => L[i] ? `<span class="${last && i === L.length - 1 ? 'new' : ''}"><img src="assets/pic/${L[i]}.webp" alt=""></span>` : '<span class="no"></span>').join(''); }
  // 문장 만들기: 고른 낱말이 차례로 들어간다
  build(W, i, miss) { this.row.className = 'row say' + (W ? ' on' : ''); if (!W) { this.row.innerHTML = ''; return; } this.row.innerHTML = W.map((w, j) => j < i ? `<b class="${j === i - 1 ? 'new' + (miss ? ' fixed' : '') : ''}">${esc(w)}</b>` : `<u style="width:${Math.max(1.6, w.length * .5)}em"${j === i ? ' class="now"' : ''}></u>`).join(' '); }
  // 영법 배우기: 고리가 가운데로 줄어들 때 움직인다
  beat(k, T, show) { const b = this.bt; if (!k) { b.className = 'beat'; return; } b.className = 'beat on'; this.bi.innerHTML = show ? `<svg viewBox="0 0 24 24"><path d="${ARROW[k]}"/></svg>` : '<b>?</b>'; const c = this.b1; c.style.animation = 'none'; void b.offsetWidth; c.style.animation = `ring ${T}s linear forwards`; }
  beatEnd(g) { this.bt.classList.add(['miss', 'good', 'perfect'][g]); }
  cheer(t, combo, n, bad) { const fm = bad ? (this.hn === 'flap' ? 'angry' : 'sad') : combo >= 3 ? 'wow' : 'happy', e = el('div', 'pop' + (bad ? ' bad' : combo >= 3 ? ' hot' : ''), `${this.hn ? `<i class="pf" style="background-image:url(assets/pic/face_${this.hn}_${fm}.webp)"></i>` : ''}<span>${esc(t)}</span>${combo > 1 ? `<em>x${combo}</em>` : ''}${n ? `<small>+${n}</small>` : ''}`); this.yell.replaceChildren(e); setTimeout(() => e.remove(), 1500); if (this.hn && (bad || combo > 0)) { clearTimeout(this.mt); this.me.style.backgroundImage = `url(assets/pic/face_${this.hn}_${fm}.webp)`; this.mt = setTimeout(() => { this.me.style.backgroundImage = `url(assets/pic/face_${this.hn}.webp)`; }, 1600); } }
  oops() { this.wet.classList.remove('on'); void this.wet.offsetWidth; this.wet.classList.add('on'); }
  used(k) { this.seen[k] = 1; if (this.hint.dataset.k === k) { this.hint.className = 'hint'; this.hint.dataset.k = ''; } }
  tip(k, text) { if (this.seen[k] || this.hint.dataset.k === k) return; this.hint.dataset.k = k; this.hint.className = 'hint on k-' + k; this.hint.innerHTML = `<i></i><b>${esc(text)}</b>`; clearTimeout(this.ht); this.ht = setTimeout(() => { if (this.hint.dataset.k === k) { this.hint.className = 'hint'; this.hint.dataset.k = ''; } }, 6500); }
}
