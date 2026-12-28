// 한 판을 이루는 토막들. 저마다 start(r) → update(dt) → done 으로 돈다(r = 지금 하고 있는 판)
import { LANE } from '../world/pool.js';
import { CFG } from '../config.js';
const R = Math.random, cl = (v, a, b) => Math.max(a, Math.min(b, v)); export const pick = a => a[Math.floor(R() * a.length)];
export const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const full = q => q.f || (q.q.includes('{}') ? q.q.replace('{}', q.pic ? (q.names?.[q.a] || '') : q.a) : q.a), words = s => (s || '').split(/\s+/).filter(Boolean).length;
// 읽고 생각할 시간: 문제를 읽어 주는 길이 + 보기마다 읽을 시간
export const thinkTime = (r, q, texts) => cl((r.audio.dur(q.say || q.q, q.by) + .9 + texts.reduce((s, t) => s + .50 + words(t) * .30, 0)) * CFG.think * r.pace, 5.6, 16);
const trail = (r, z0, z1) => { const n = Math.floor((z0 - z1) / 2.1); for (let i = 0; i < n; i++) r.field.add('shell', 1, z0 - i * 2.1, { x: Math.sin(i * .42 + z1) * LANE * .95 }); };

// ── ① 답 카드 세 장: 카드 아래로 헤엄치면 읽어 주고, 문을 지나면 답이 된다 ──
export class Gate {
  constructor(q, o = {}) { this.q = q; this.o = o; this.need = 1; }
  start(r) {
    this.r = r; const q = this.q; let L = shuffle([{ t: q.a, ok: 1 }, ...shuffle(q.w).slice(0, 2).map(t => ({ t }))]); if (q.keep) L = [q.a, ...q.w].sort((a, b) => q.keep.indexOf(a) - q.keep.indexOf(b)).map(t => ({ t, ok: t === q.a }));
    this.opts = L.map(o => q.pic ? { ok: o.ok, p: o.t, t: q.names?.[o.t] || '', v: o.t } : { ...o, v: o.t }); this.ok = this.opts.findIndex(o => o.ok); this.T = thinkTime(r, q, this.opts.map(o => o.t || 'x')); this.z = r.sw.z - this.T * r.cruise; this.t = 0; this.sel = -1; this.dw = 0; this.said = new Set();
    r.hud.banner(q, this.o.retry); r.audio.say(q.say || q.q, { who: q.by || 'coach', now: 1 }); r.cards.show(this.opts); r.gates.put(this.z); if (q.by && q.by !== 'coach' && r.friends?.data?.[q.by] && q.by !== r.o.hero) this.f = r.beside(q.by, q.mood); trail(r, r.sw.z - 16, this.z + 10); if (r.asked === 0) r.hud.tip('side', 'Swim under a card to hear it!');
  }
  update(dt) {
    const r = this.r, s = r.sw; this.t += dt; if (s.lane !== this.sel) { this.sel = s.lane; this.dw = 0; } this.dw += dt; r.cards.sel = this.sel; r.gates.sel = this.sel; const o = this.opts[this.sel];
    if (this.dw > CFG.hold && !this.said.has(this.sel) && o.t && !r.audio.busy && this.t > 1) { this.said.add(this.sel); r.audio.say(o.t, { who: 'coach', opt: 1 }); } if (this.f) this.f.goal = { x: this.f.side * 1.9, d: 4.4 };
    if (this.t > 2.5 && this.moved === undefined && this.dw < this.t - .1) this.moved = 1; if (this.moved && r.asked > 1 && this.t > 3) r.hud.tip('tap', 'Sure? Tap to dash!'); if (r.dash) r.vx = CFG.dash; if (s.z <= this.z + .2) this.end(this.sel);
  }
  end(i) { const r = this.r, good = i === this.ok; r.cards.sel = -1; r.gates.sel = -1; r.gates.done(i, good); if (good) r.cards.burst(i); else { r.cards.drop(i); r.cards.hold(this.ok); } this.opts.forEach((_, j) => { if (j !== i) r.cards.leave(j, !good && j === this.ok ? 1.5 : .1); }); if (this.f) { r.friends.react(this.f, good ? 'yay' : 'no'); this.f.goal = null; this.f.bye = 1; } r.answer(this.q, good, this.t / this.T, this); this.done = true; }
  again() { const r = this.r; this.t = 0; this.z = r.sw.z - this.T * r.cruise; r.gates.put(this.z); r.cards.show(this.opts); this.said.clear(); r.audio.say(this.q.say || this.q.q, { who: this.q.by || 'coach' }); }
  stop() { this.r.cards.u.forEach((_, i) => this.r.cards.leave(i)); this.r.gates.on = false; for (const m of this.r.gates.a) m.visible = false; if (this.f) { this.f.goal = null; this.f.bye = 1; this.f = null; } }
}

// ── ② 물 위의 친구 셋: 설명에 맞는 친구에게 간다 ──
export class Pick {
  constructor(q, o = {}) { this.q = q; this.o = o; }
  start(r) { this.r = r; const q = this.q, L = shuffle(q.who.map((s, i) => ({ s, ok: i === 0 }))); this.ok = L.findIndex(o => o.ok); this.T = Math.max(6.2, (r.audio.dur(q.q, q.by) + 3.4 + words(q.q) * .16) * CFG.think * r.pace); this.t = 0; r.hud.banner(q, this.o.retry); r.audio.say(q.q, { who: q.by || 'coach', now: 1 }); this.F = L.map((o, i) => r.friends.make(o.s, (i - 1) * LANE, r.sw.z - 40)); this.F.forEach(f => { f.st = 'stay'; }); if (r.asked === 0) r.hud.tip('side', 'Swim to the right friend!'); }
  update(dt) {
    const r = this.r, s = r.sw; this.t += dt * (r.dash ? 2.4 : 1); const left = this.T - this.t, D = left > 1.25 ? 5.4 + 26 * Math.exp(-this.t * 1.7) : Math.max(.5, 5.4 * left / 1.25);
    this.F.forEach((f, i) => { f.z = s.z - D - .5; f.x = (i - 1) * LANE; const w = i === s.lane ? .12 : 0; if (f.ride) f.ride.glow.set(w, w, w * .6); }); if (left <= 0) this.end(s.lane);
  }
  end(i) { const r = this.r, good = i === this.ok; this.F.forEach((f, j) => { f.v0 = r.v * .6; f.bye = 1; r.friends.react(f, j === i ? (good ? 'yay' : 'no') : (!good && j === this.ok ? 'me' : '')); }); r.answer(this.q, good, .8, this); this.done = true; }
  again() { this.t = 0; this.r.audio.say(this.q.q, { who: this.q.by || 'coach' }); }
  stop() { for (const f of this.F) f.bye = 1; }
}

// ── ③ 주문 모으기: 말한 것만, 말한 수만큼 ──
export class Collect {
  constructor(q, o = {}) { this.q = q; this.o = o; }
  start(r) { this.r = r; const q = this.q; this.got = {}; this.miss = 0; this.t = 0; this.rows = []; this.n = 0; this.left = Object.entries(q.want).flatMap(([k, n]) => Array(n).fill(k)); r.hud.banner(q, this.o.retry); r.hud.order(q.want, this.got); r.audio.say(q.say || q.q, { who: q.by || 'coach', now: 1 }); if (q.by && r.friends?.data?.[q.by]) this.f = r.beside(q.by); this.z = r.sw.z - Math.max(24, (r.audio.dur(q.q, q.by) * .75 + 1.4) * r.cruise * r.pace); this.gap = r.cruise * 2.05 * r.pace; for (let i = 0; i < 4; i++) this.row(); }
  // 한 줄: 아직 필요한 것 하나는 꼭 넣고, 나머지는 함정으로
  row() { const r = this.r, need = this.left.filter(k => (this.got[k] || 0) < this.q.want[k]); if (!need.length) return; const good = this.n % 5 === 4 ? null : pick(need), bad = shuffle(this.q.no), L = shuffle(good ? [good, bad[0], R() < .55 ? bad[1] || null : null] : [bad[0], null, bad[1] || null]); L.forEach((k, l) => { if (k) this.rows.push(r.boards.pic(k, l, this.z)); else r.field.add('shell', l, this.z); }); this.z -= this.gap; this.n++; }
  update(dt) {
    const r = this.r, s = r.sw; this.t += dt; if (this.f) this.f.goal = { x: this.f.side * 1.95, d: 3.8 }; for (const i of this.rows) if (!i.done && Math.abs(i.z - s.z) < .7 && Math.abs(i.x - s.x) < .72 && s.y > -.6 && s.y < 1.1) { const k = i.code, w = this.q.want[k] || 0, g = this.got[k] || 0; if (g < w) { this.got[k] = g + 1; r.boards.mark(i, true); r.audio.sfx('collect', this.count()); r.hud.order(this.q.want, this.got, k); r.audio.say(this.q.names[k], { who: 'coach', opt: 1, now: 1 }); r.add(2); s.a.mood('happy'); r.mood = .6; } else { r.boards.mark(i, false); this.miss++; r.wrongItem(w ? 'Too many!' : 'Not that one!'); } }
    this.rows = this.rows.filter(i => !i.gone); const all = Object.entries(this.q.want).every(([k, n]) => (this.got[k] || 0) >= n); if (all) { this.stop(); r.answer(this.q, this.miss === 0, .8, this); this.done = true; return; } if (s.z - this.z < this.gap * 3.2) this.row();
  }
  count() { return Object.values(this.got).reduce((a, b) => a + b, 0); }
  again() { this.r.audio.say(this.q.q, { who: this.q.by || 'coach' }); }
  stop() { for (const i of this.rows) if (!i.done) i.kill = 1; this.r.hud.order(null); if (this.f) { this.r.friends.react(this.f, 'yay'); this.f.goal = null; this.f.bye = 1; } }
}

// ── ④ 문장 만들기: 낱말 표지판을 차례대로 지난다 ──
export class Build {
  constructor(q, o = {}) { this.q = q; this.o = o; this.W = q.s.match(/[^\s]+/g); }
  start(r) { this.r = r; const q = this.q; this.i = 0; this.miss = 0; this.t = 0; r.hud.banner({ q: q.cue, by: q.by }, this.o.retry); r.hud.build(this.W, 0); r.audio.say(q.cue, { who: q.by || 'coach', now: 1 }); this.gap = r.cruise * 2.25 * r.pace; this.z = r.sw.z - Math.max(26, (r.audio.dur(q.cue, q.by) + 1.6) * r.cruise * r.pace); this.R = []; this.row(); this.row(); if (r.asked === 0 || !r.hud.seen.build) { r.hud.seen.build = 1; r.hud.tip('side', 'Swim through the words in order!'); } }
  row() { const n = this.i + this.R.length, w = this.W[n]; if (!w) return; const rest = shuffle([...new Set([...this.W.slice(n + 1), ...(this.q.x || [])])].filter(t => t !== w)), L = shuffle([w, rest[0] || 'the', rest[1] || (rest[0] === 'is' ? 'are' : 'is')]); this.R.push({ z: this.z, w, u: L.map((t, l) => this.r.boards.word(t, l, this.z)) }); this.z -= this.gap; }
  update(dt) { const r = this.r, s = r.sw; this.t += dt; const c = this.R[0]; if (!c) return; if (s.z <= c.z + .3) { const h = c.u[s.lane], ok = h.text === c.w; r.boards.mark(h, ok); c.u.forEach(b => { if (b !== h) { if (!ok && b.text === c.w) { r.boards.mark(b, true); } else b.kill = 1; } }); this.R.shift(); this.i++; r.hud.build(this.W, this.i, !ok); r.audio.say(c.w, { who: 'coach', opt: 1, now: 1 }); if (ok) { r.audio.sfx('collect', this.i); r.add(1); s.boost = Math.max(s.boost, .35); } else { this.miss++; r.wrongItem('Oops!'); } if (this.i >= this.W.length) { r.answer({ ...this.q, a: this.q.s, f: this.q.s }, this.miss === 0, .8, this); r.hud.build(null); this.done = true; return; } this.row(); } }
  again() { this.r.audio.say(this.q.cue, { who: this.q.by || 'coach' }); }
  stop() { for (const c of this.R) for (const b of c.u) b.kill = 1; this.r.hud.build(null); }
}

// ── ⑤ 코치의 외침: 알아들어야 피한다 ──
export class Calls {
  constructor(list) { this.L = list; this.i = -1; }
  start(r) { this.r = r; this.next(); }
  next() {
    this.i++; const c = this.L[this.i], r = this.r; if (!c) { this.done = true; return; } this.c = c; this.t = 0; const z = this.z = r.sw.z - r.cruise * Math.max(2.9, r.audio.dur(c.q, 'coach') * .85 + 1.5) * r.pace; r.hud.banner({ q: c.q, by: 'coach', call: 1 }); r.audio.say(c.q, { who: 'coach', now: 1 }); const f = r.field; this.ob = []; const put = (k, l, dz = 0) => this.ob.push(f.add(k, l, z - dz)), arc = (l, a, b) => { for (let i = -2; i <= 2; i++) f.add('shell', l, z - i * 1.45, { y: a + b * i * i }); };
    if (c.do === 'jump') { [0, 1, 2].forEach(l => put(c.k || 'log', l)); arc(r.sw.lane, 1.05, -.24); } if (c.do === 'dive') { put('hurdle', 1); arc(r.sw.lane, -1.2, .13); }
    if (c.lane != null) { [0, 1, 2].forEach(l => { if (l !== c.lane) { put(c.k || 'crab', l); put(c.k || 'crab', l, 1.4); } }); for (let i = -1; i < 3; i++) f.add('shell', c.lane, z - i * 1.6); }
    if (c.not != null) { put(c.k || 'crab', c.not); put(c.k || 'crab', c.not, 1.4); } if (c.do === 'ramp') { const l = c.at ?? 1; put('ramp', l); for (let i = 0; i < 7; i++) f.add('shell', l, z - 2.4 - i * 1.3, { y: .9 + 2.2 * Math.sin((i + .8) / 7.6 * Math.PI) }); } this.hit = 0;
  }
  update(dt) { const r = this.r; this.t += dt; const used = this.ob.some(o => o.hit); if (this.c.do !== 'ramp' && used && !this.hit) { this.hit = 1; r.called(this.c, false); } if (r.sw.z < this.z - 2.4) { if (this.c.do === 'ramp') r.called(this.c, used); else if (!this.hit) r.called(this.c, true); this.next(); } }
  again() { this.r.audio.say(this.c.q, { who: 'coach' }); }
  stop() { this.done = true; }
}

// ── ⑥ 영법 배우기: 코치의 말대로 때맞춰 몸을 움직인다 ──
export class Strokes {
  constructor(list, o = {}) { this.L = list; this.o = o; this.i = -1; }
  start(r) { this.r = r; this.okN = 0; r.hud.banner(null); this.next(); }
  next() { this.i++; const r = this.r, c = this.L[this.i]; if (!c) { r.hud.beat(null); r.stroke(this.okN, this.L.length); this.done = true; return; } this.c = c; this.t = 0; this.T = Math.max(1.9, r.audio.dur(c.q, 'coach') * .8 + (this.i < 4 ? 1.35 : .95)) * Math.max(.85, r.pace); this.did = 0; r.hud.banner({ q: c.q, by: 'coach', call: 1 }); r.hud.beat(c.k, this.T, this.i < (this.o.show ?? 5)); r.audio.say(c.q, { who: 'coach', now: 1 }); r.want = k => this.input(k); }
  input(k) { if (this.did) return true; const r = this.r, d = this.t - this.T, ok = k === this.c.k; if (!ok) { this.did = -1; r.hud.beatEnd(0); r.audio.sfx('wrong'); r.hud.cheer(this.c.no || 'Listen again!', 0, 0, 1); r.pose(k); return true; } if (d < -.75) { return true; } this.did = Math.abs(d) < .30 ? 2 : 1; this.okN++; r.pose(k); r.hud.beatEnd(this.did); r.audio.sfx('beat', this.did); r.combo++; r.hud.cheer(this.did === 2 ? 'Perfect!' : 'Good!', r.combo, this.did); r.add(this.did); r.sw.boost = Math.max(r.sw.boost, .5 + .3 * this.did); return true; }
  update(dt) { this.t += dt; if (this.t > this.T + .55) { if (!this.did) { this.r.hud.beatEnd(0); this.r.combo = 0; this.r.hud.cheer('Too late!', 0, 0, 1); } this.r.log.push({ q: this.c, ok: this.did > 0, call: 1 }); this.r.want = null; this.next(); } }
  again() { this.r.audio.say(this.c.q, { who: 'coach' }); }
  stop() { this.r.want = null; this.r.hud.beat(null); this.done = true; }
}

// ── ⑦ 조개와 장애물 ──
export class Play {
  constructor(kind = 'mix', len = 46) { this.kind = kind; this.len = len; }
  start(r) {
    this.r = r; r.hud.fade(2.4); const f = r.field, z0 = r.sw.z - 25, K = this.kind === 'mix' ? pick(['line', 'hop', 'weave', 'under', 'ramp', 'ducks']) : this.kind; this.z = z0 - this.len; const n = Math.floor(this.len / 2), Z = i => z0 - i * 2, S = Math.sin, PI = Math.PI;
    if (K === 'line') { let l = Math.floor(R() * 3); for (let i = 0; i < n; i++) { if (i % 7 === 6) { l = cl(l + pick([-1, 1]), 0, 2); continue; } f.add('shell', l, Z(i)); } }
    if (K === 'weave') { const s = pick([1, -1]); for (let i = 0; i < n; i++) f.add('shell', 1, Z(i), { x: S(i * .5) * LANE * s }); for (let j = 1; j < 4; j++) f.add(pick(['ball', 'float', 'flamingo']), 1, z0 - j * 12.6 + 3, { x: -S((j * 6.3 - 1.5) * .5) * LANE * s }); }
    if (K === 'hop') { if (r.first < 9) r.hud.tip('up', 'Swipe up to jump!'); for (let j = 0; j < 3; j++) { const z = z0 - 8 - j * 15, l = Math.floor(R() * 3); [0, 1, 2].forEach(i => { if (j === 2 || i !== (l + 1) % 3) f.add('log', i, z); }); for (let i = -2; i <= 2; i++) f.add('shell', l, z - i * 1.5, { y: 1.05 - i * i * .24 }); for (let i = 0; i < 3; i++) f.add('shell', l, z - 5.4 - i * 1.7); } }
    if (K === 'under') { r.hud.tip('dive', 'Swipe down to dive!'); for (let j = 0; j < 2; j++) { const z = z0 - 9 - j * 20, l = Math.floor(R() * 3); f.add('hurdle', 1, z); for (let i = -2; i <= 2; i++) f.add('shell', l, z - i * 1.35, { y: -1.20 + i * i * .13 }); for (let i = 0; i < 4; i++) f.add('shell', l, z - 6.5 - i * 1.7); } }
    if (K === 'ramp') { const l = Math.floor(R() * 3), z = z0 - 10; f.add('ramp', l, z); for (let i = 0; i < 9; i++) f.add('shell', l, z - 2.2 - i * 1.25, { y: .9 + 2.35 * S((i + .8) / 9.6 * PI) }); f.add('pearl', l, z - 7.2, { y: 3.55 }); const m = (l + 1) % 3; for (let i = 0; i < 4; i++) f.add('arrow', m, z - 20 - i * 3); for (let i = 0; i < 6; i++) f.add('shell', m, z - 21.5 - i * 2.4); }
    if (K === 'ducks') for (let j = 0; j < 4; j++) { const o = Math.floor(R() * 3), z = z0 - 6 - j * 11; [0, 1, 2].forEach(i => { if (i !== o) f.add(pick(['duck', 'duck', 'flamingo', 'ball']), i, z + R() * 1.5); }); for (let i = -1; i < 3; i++) f.add('shell', o, z - i * 1.8); }
  }
  update() { if (this.r.sw.z < this.z + 14) this.done = true; }
  stop() { this.done = true; }
}
// ── ⑧ 결승선 ──
export class Finish { start(r) { this.r = r; this.z = r.sw.z - 60; r.finishAt(this.z); r.hud.fade(1.6); r.audio.say(r.race ? 'Swim to the finish line!' : pick(['Here comes the finish line!', 'Swim to the finish line!']), { who: 'coach', after: 1.2 }); for (let l = 0; l < 3; l++) for (let i = 0; i < 9; i++) r.field.add('shell', l, r.sw.z - 26 - i * 3.1); r.sw.boost = 1; } update() { const r = this.r; r.vx = 1.35; if (r.sw.z < this.z) { this.done = true; r.finish(); } } stop() {} }
