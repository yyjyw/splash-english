// 한 판을 이루는 토막들. 저마다 start(r) → update(dt) → done 으로 돈다(r = 지금 하고 있는 판)
import { LANE } from '../world/pool.js';
import { CFG } from '../config.js';
const R = Math.random, cl = (v, a, b) => Math.max(a, Math.min(b, v)); export const pick = a => a[Math.floor(R() * a.length)];
export const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
import { full, words, graphs, NEAR, spellable, tail } from './words.js'; import { bare } from '../audio/key.js'; export { full, words, graphs, spellable };
// 읽고 생각할 시간: 문제를 읽어 주는 길이 + 보기마다 읽을 시간
export const thinkTime = (r, q, texts) => cl((r.audio.dur(q.say || q.q, q.by) + 2.2 + texts.reduce((s, t) => s + 1.0 + words(t) * .45, 0)) * CFG.think * r.pace, 9, 26);
const trail = (r, z0, z1) => { const n = Math.floor((z0 - z1) / 2.1); for (let i = 0; i < n; i++) r.field.add('shell', 1, z0 - i * 2.1, { x: Math.sin(i * .42 + z1) * LANE * .95 }); };

// 아이가 아직 아무것도 고르지 않았으면(또는 막 옮겨 와서 읽는 중이면) 문이 다가오지 않고 기다려 준다. 톡 누르면 바로 간다. 시합에서는 조금만 기다린다
export const waits = (r, c, dt, left, at, max) => {
  if (c.from === undefined) { c.from = r.t; c.held = 0; } if (r.dash || left > at || c.held >= (r.race ? max * .4 : r.o.rookie && !r.hud.seen.side ? 60 : max)) return false; const idle = !(r.act >= c.from); if (!idle && r.t - r.act > 1.6) return false;
  c.held += dt; if (idle && c.held > .8 && c.need) { if (r.hud.seen.side) r.hud.tip('wait', 'Take your time! Tap when you are ready.'); else r.hud.tip('side', 'Swipe left or right!'); } return true;
};

// ── ① 답 카드 세 장: 카드 아래로 헤엄치면 읽어 주고, 문을 지나면 답이 된다 ──
export class Gate {
  constructor(q, o = {}) { this.q = q; this.o = o; this.need = 1; }
  start(r) {
    this.r = r; const q = this.q; let L = shuffle([{ t: q.a, ok: 1 }, ...shuffle(q.w).slice(0, 2).map(t => ({ t }))]); if (q.keep) L = [q.a, ...q.w].sort((a, b) => q.keep.indexOf(a) - q.keep.indexOf(b)).map(t => ({ t, ok: t === q.a }));
    this.opts = L.map(o => q.pic ? { ok: o.ok, p: o.t, t: q.names?.[o.t] || '', v: o.t } : { ...o, v: o.t }); this.ok = this.opts.findIndex(o => o.ok); this.T = thinkTime(r, q, this.opts.map(o => o.t || 'x')); this.z = r.sw.z - this.T * r.cruise; this.t = 0; this.sel = -1; this.dw = 0; this.said = new Set();
    r.hud.banner(q, this.o.retry); r.audio.say(q.say || q.q, { who: q.by || 'coach', now: 1 }); r.cards.show(this.opts); r.gates.put(this.z); if (q.by && q.by !== 'coach' && r.friends?.data?.[q.by] && q.by !== r.o.hero) this.f = r.beside(q.by, q.mood); trail(r, r.sw.z - 16, this.z + 10); if (r.asked === 1) r.hud.tip('side', 'Swipe left or right to pick a card!');
  }
  update(dt) {
    const r = this.r, s = r.sw; this.t += dt; if (s.lane !== this.sel) { this.sel = s.lane; this.dw = 0; } this.dw += dt; r.cards.sel = this.sel; r.gates.sel = this.sel; const o = this.opts[this.sel];
    if (this.dw > CFG.hold && !this.said.has(this.sel) && o.t && !r.audio.busy && this.t > 1) { this.said.add(this.sel); r.audio.say(o.t, { who: 'coach', opt: 1 }); } if (this.f) this.f.goal = { x: this.f.side * 1.9, d: 4.4 };
    if (this.t > 2.5 && this.moved === undefined && this.dw < this.t - .1) this.moved = 1; if (this.moved && r.asked > 1 && this.t > 3) r.hud.tip('tap', 'Sure? Tap to dash!'); r.vx = r.dash ? CFG.dash : this.t > 3 && this.dw > 1.8 && r.act >= this.from && !r.audio.busy ? CFG.glide : 1; const gap = CFG.wait * r.cruise; if (waits(r, this, dt, s.z - this.z, gap + .3, 10)) { this.z = Math.min(this.z, s.z - gap); for (const m of r.gates.a) m.position.z = this.z; } if (s.z <= this.z + .2) this.end(this.sel);
  }
  end(i) { const r = this.r, good = i === this.ok; r.cards.sel = -1; r.gates.sel = -1; r.gates.done(i, good); if (good) r.cards.burst(i); else { r.cards.drop(i); r.cards.hold(this.ok); } this.opts.forEach((_, j) => { if (j !== i) r.cards.leave(j, !good && j === this.ok ? 1.5 : .1); }); if (this.f) { r.friends.react(this.f, good ? 'yay' : 'no'); this.f.goal = null; this.f.bye = 1; } r.answer(this.q, good, this.t / this.T, this); this.done = true; }
  again() { const r = this.r; this.t = 0; this.from = undefined; this.z = r.sw.z - this.T * r.cruise; r.gates.put(this.z); r.cards.show(this.opts); this.said.clear(); r.audio.say(this.q.say || this.q.q, { who: this.q.by || 'coach' }); }
  stop() { this.r.cards.u.forEach((_, i) => this.r.cards.leave(i)); this.r.gates.on = false; for (const m of this.r.gates.a) m.visible = false; if (this.f) { this.f.goal = null; this.f.bye = 1; this.f = null; } }
}

const GAP = 1.62;   // 친구 셋의 간격
// ── ② 물 위의 친구 셋: 설명에 맞는 친구에게 간다 ──
export class Pick {
  constructor(q, o = {}) { this.need = 1; this.q = q; this.o = o; }
  start(r) { this.r = r; const q = this.q, L = shuffle(q.who.map((s, i) => ({ s, ok: i === 0 }))); this.ok = L.findIndex(o => o.ok); this.T = Math.max(9.5, (r.audio.dur(q.q, q.by) + 5.5 + words(q.q) * .22) * CFG.think * r.pace); this.t = 0; r.hud.banner(q, this.o.retry); r.audio.say(q.q, { who: q.by || 'coach', now: 1 }); const big = q.who[0].ride === 'raft' ? 1.12 : 1.24; this.F = L.map((o, i) => r.friends.make({ ...o.s, sc: big }, (i - 1) * GAP, r.sw.z - 40)); this.F.forEach(f => { f.st = 'stay'; }); if (r.asked === 1) r.hud.tip('side', 'Swipe to the right friend!'); }
  update(dt) {
    const r = this.r, s = r.sw, HOLD = r.eng.w < r.eng.h ? 3.3 : 2.5; if (!waits(r, this, dt, this.T - this.t, 1.2, 10)) this.t += dt * (r.dash ? 2.4 : 1); const left = this.T - this.t, D = left > .85 ? HOLD + 28 * Math.exp(-this.t * 1.9) : Math.max(.5, HOLD * left / .85);
    this.F.forEach((f, i) => { f.z = s.z - D - .5; f.x = (i - 1) * GAP; const w = i === s.lane ? .12 : 0; if (f.ride) f.ride.glow.set(w, w, w * .6); }); if (left <= 0) this.end(s.lane);
  }
  end(i) { const r = this.r, good = i === this.ok; this.F.forEach((f, j) => { f.v0 = r.v * .6; f.bye = 1; r.friends.react(f, j === i ? (good ? 'yay' : 'no') : (!good && j === this.ok ? 'me' : '')); }); r.answer(this.q, good, .8, this); this.done = true; }
  again() { this.t = 0; this.from = undefined; this.r.audio.say(this.q.q, { who: this.q.by || 'coach' }); }
  stop() { for (const f of this.F) f.bye = 1; }
}

// ── ②-2 보고 답하기: 말없는 짧은 장면을 본 다음, 무슨 일이었는지 고른다 ──
export class Watch extends Gate {
  start(r) { const g = r.gags?.[this.q.scene]; if (!g || this.o.retry) { this.seen = 1; super.start(r); return; } this.r = r; r.audio.hush(); const go = () => r.watch(g, () => { super.start(r); this.seen = 1; }); r.hud.banner({ q: 'Watch closely!', by: 'coach', call: 1 }); r.audio.say('Watch closely!', { who: 'coach', now: 1 }); this.wait = 1.5; this.go = go; this.seen = 0; }
  update(dt) { if (this.seen) return super.update(dt); if (this.wait > 0 && (this.wait -= dt) <= 0) { const f = () => { this.r.hud.banner(null); this.go(); }; this.r.wipe ? this.r.wipe(f) : f(); } }
  again() { if (this.seen) super.again(); }
  stop() { if (this.seen) super.stop(); }
}

// ── ③ 주문 모으기: 말한 것만, 말한 수만큼 ──
const FOOD = /dog|milk|burger|fries|pizza|cream|cake|cookie|donut|candy|lollipop|chocolate|apple|banana|orange|lemon|grape|berry|melon|peach|tomato|carrot|corn|brocc|potato|egg|bread|cheese|sand|soup|noodle|rice|fish|shrimp|juice|tea|mango/;
export class Collect {
  constructor(q, o = {}) { this.q = q; this.o = o; this.paid = 1; }   // paid: 틀릴 때마다 이미 물을 먹었으니 끝에 또 먹지 않는다
  start(r) { this.r = r; const q = this.q; this.got = {}; this.miss = 0; this.t = 0; this.rows = []; this.n = 0; this.left = Object.entries(q.want).flatMap(([k, n]) => Array(n).fill(k)); r.hud.banner(q, this.o.retry); r.hud.order(q.want, this.got); r.audio.say(q.say || q.q, { who: q.by || 'coach', now: 1 }); if (q.by && r.friends?.data?.[q.by]) this.f = r.beside(q.by); this.z = r.sw.z - Math.max(34, (r.audio.dur(q.q, q.by) * .75 + 2.6) * r.cruise * r.pace); this.gap = r.cruise * 2.8 * r.pace; for (let i = 0; i < 4; i++) this.row(); }
  // 한 줄: 아직 필요한 것 하나는 꼭 넣고, 나머지는 함정으로. 한 줄에서는 하나만 잡힌다(잡자마자 옆 레인으로 비켜도 옆 것에 걸리지 않게)
  row() { const r = this.r, need = this.left.filter(k => (this.got[k] || 0) < this.q.want[k]); if (!need.length) return; const good = this.n % 5 === 4 ? null : pick(need), bad = shuffle(this.q.no), L = shuffle(good ? [good, bad[0], R() < .55 ? bad[1] || null : null] : [bad[0], null, bad[1] || null]); L.forEach((k, l) => { if (k) this.rows.push(r.boards.pic(k, l, this.z)); else r.field.add('shell', l, this.z); }); this.z -= this.gap; this.n++; }
  // 맞는 것은 조금 지나쳐도 너그럽게 잡히고, 틀린 것은 지나가면 끝이다(잘 피한 다음 옆으로 가다가 뒤엣것에 걸리지 않는다)
  update(dt) {
    const r = this.r, s = r.sw; this.t += dt; if (this.f) this.f.goal = { x: this.f.side * 1.95, d: 3.8 }; for (const i of this.rows) if (!i.done && !i.kill && i.z !== this.last && s.z - i.z < .7 && s.z - i.z > ((this.got[i.code] || 0) < (this.q.want[i.code] || 0) ? -.7 : -.15) && Math.abs(i.x - s.x) < .72 && s.y > -.6 && s.y < 1.1) { this.last = i.z; const k = i.code, w = this.q.want[k] || 0, g = this.got[k] || 0; if (g < w) { this.got[k] = g + 1; r.boards.mark(i, true); r.audio.sfx('collect', this.count()); r.hud.order(this.q.want, this.got, k); this.open(); r.audio.say(this.q.names[k], { who: 'coach', opt: 1, now: 1 }); r.add(2); s.a.mood('happy'); r.mood = .6; } else { r.boards.mark(i, false); this.miss++; r.wrongItem(w ? 'Too many!' : 'Not that one!', this.miss !== 2); } }
    this.rows = this.rows.filter(i => !i.gone); const all = Object.entries(this.q.want).every(([k, n]) => (this.got[k] || 0) >= n); if (all || this.miss >= 3 || this.n > 15) { this.stop(all ? 'yay' : 'no'); const good = all && !this.miss, food = Object.values(this.q.names).every((n, i) => i >= Object.keys(this.q.want).length || FOOD.test(n)); r.answer(good && (food || !/yummy/.test(this.q.f)) ? this.q : Object.assign(Object.create(this.q), { f: this.q.q, src: this.q }), good, .8, this); this.done = true; return; } if (s.z - this.z < this.gap * 3.2) this.row();
  }
  count() { return Object.values(this.got).reduce((a, b) => a + b, 0); }
  // 다 모은 것이 앞에 남아서 어디로 가도 틀리는 줄이 생기면, 그 하나를 치워 길을 터 준다
  open() { const by = {}; for (const i of this.rows) if (!i.done && !i.kill && i.z < this.r.sw.z - 1) (by[i.z] ??= []).push(i); for (const L of Object.values(by)) if (L.length > 2 && !L.some(i => (this.got[i.code] || 0) < (this.q.want[i.code] || 0))) (L.find(i => this.q.want[i.code]) || L[0]).kill = 1; }
  // 가라앉았다가 건져 올린 다음: 모은 것은 그대로 두고 이어서 모은다
  revive() { const r = this.r; this.rows = []; r.hud.banner(this.q, 1); r.hud.order(this.q.want, this.got); this.z = r.sw.z - 26; for (let i = 0; i < 4; i++) this.row(); this.again(); }
  again() { this.r.audio.say(this.q.q, { who: this.q.by || 'coach' }); }
  stop(how = '') { for (const i of this.rows) if (!i.done) i.kill = 1; this.r.hud.order(null); if (this.f) { this.r.friends.react(this.f, how); this.f.goal = null; this.f.bye = 1; } }
}

// ── ④ 문장 만들기: 낱말 표지판을 차례대로 지난다 ──
export class Build {
  constructor(q, o = {}) { this.paid = 1; this.need = 1; this.q = q; this.o = o; this.W = q.s.match(/[^\s]+/g); }
  // 묻는 말이 아닌 상황 설명(tell)만으로는 어떤 문장을 만들지 알 수 없으니 그 문장을 들려준다
  start(r) { this.r = r; const q = this.q; this.i = 0; this.miss = 0; this.t = 0; r.hud.banner({ q: q.cue }, this.o.retry); this.show(0); r.audio.say(q.cue, { who: 'coach', now: 1 }); if (q.by && q.by !== r.o.hero && r.friends?.data?.[q.by]) this.f = r.beside(q.by, q.mood); this.each = 3.3 * r.pace * CFG.think; const tell = !/[?…]$|\.\.\.$/.test(q.cue); if (tell) r.audio.say(q.s, { who: q.by || 'coach', after: .25 }); this.left = r.audio.dur(q.cue, 'coach') + 1.7 + (tell ? r.audio.dur(q.s, q.by) + .25 : 0); this.R = []; this.row(30); this.row(37); if (!r.hud.seen.build) { r.hud.seen.build = 1; r.hud.tip('side', 'Swim through the words in order!'); } }
  row(d) { const n = this.i + this.R.length, w = this.W[n]; if (!w) return; const rest = shuffle([...new Set([...this.W.slice(n + 1, -1), ...(this.q.x || [])])].filter(t => t !== w)), L = shuffle([w, rest[0] || 'the', rest[1] || (rest[0] === 'is' ? 'are' : 'is')]); this.R.push({ d, w, u: L.map((t, l) => this.r.boards.word(t, l, this.r.sw.z - d, { big: 1.16 })) }); }
  update(dt) {
    const r = this.r, s = r.sw; this.t += dt; if (!waits(r, this, dt, this.left, .75, 5)) this.left -= dt * (r.dash ? 2.6 : 1); const c = this.R[0]; if (!c) return;
    // 지금 고를 줄은 앞에 떠 있다가 마지막 .5초에 다가온다. 다음 줄은 그 뒤에 흐리게 따라온다
    const HOLD = r.eng.w < r.eng.h ? 3.0 : 2.1;   // 가로 화면에서는 글씨가 작아 보이니 더 가까이 띄운다
    this.R.forEach((q, k) => { const T = k ? 9.2 : this.left > .5 ? HOLD : Math.max(-.2, HOLD * this.left / .5); q.d = k || this.left > .5 ? q.d + (T - q.d) * Math.min(1, dt * 3.4) : Math.min(q.d, T); for (const b of q.u) { b.z = s.z - q.d; b.glow = !k && b.lane === s.lane; } });
    if (this.left <= 0) { const h = c.u[s.lane], ok = h.text === c.w; r.boards.mark(h, ok); c.u.forEach(b => { if (b !== h) { if (!ok && b.text === c.w) r.boards.mark(b, true); else b.kill = 1; } }); this.R.shift(); this.i++; this.from = undefined; this.hot = ok ? (this.hot || 0) + 1 : 0; this.left = this.each * (this.hot >= 2 ? .68 : 1); r.dash = false; this.show(this.i, !ok); this.tok(c.w); if (ok) { r.audio.sfx('collect', this.i); r.add(1); s.boost = Math.max(s.boost, .35); } else { this.miss++; r.wrongItem('Oops!', this.miss !== 2); this.left += .8; } if (this.i >= this.W.length) { r.answer(this.fin(), this.miss === 0, .8, this); this.show(null); this.bye(this.miss ? 'no' : 'yay'); this.done = true; return; } this.row(16); } if (this.f) this.f.goal = { x: this.f.side * 2.05, d: Math.max(5.4, (this.R[0]?.d || 0) + 2.4) };
  }
  again() { this.r.audio.say(this.q.cue, { who: 'coach' }); }
  revive() { const r = this.r; this.R = []; this.left = 2.2; this.ban(1); this.show(this.i); this.row(26); this.row(33); this.again(); }
  bye(k) { const f = this.f; if (!f) return; this.r.friends.react(f, k); f.goal = null; f.bye = 1; this.f = null; }
  stop() { for (const c of this.R) for (const b of c.u) b.kill = 1; this.show(null); this.bye(''); }
  show(i, miss) { this.r.hud.build(i == null ? null : this.W, i, miss); }
  tok(w) { this.r.audio.say(bare(w), { who: 'coach', opt: 1, now: 1 }); }
  fin() { return Object.assign(Object.create(this.q), { f: this.q.s, fby: this.q.by, src: this.q }); }
  ban(retry) { this.r.hud.banner({ q: this.q.cue }, retry); }
}

// ── ④-2 철자: 문장을 듣고, 빈 낱말의 글자(소리 묶음)를 차례로 고른다 ──
export class Spell extends Build {
  constructor(q, o = {}) { super({ s: q.a }, o); this.q = q; this.spelling = 1; const G = this.G = graphs(q.a), lv = o.lv || 1, n = lv < 2 ? 2 : lv < 3 ? 3 : lv < 4 ? 4 : 6; this.ask = G.map((g, i) => [g.length > 1 || 'aeiou'.includes(g) ? 0 : 1, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, n).map(a => a[1]).sort((a, b) => a - b); this.W = this.ask.map(i => G[i]); }
  start(r) { this.r = r; const q = this.q, who = q.fby || 'coach'; this.i = 0; this.miss = 0; this.t = 0; this.say = full(q); this.ban(this.o.retry); this.show(0); r.audio.say(this.say, { who, now: 1 }); r.audio.say(q.a, { who: 'coach', after: .3 }); this.each = 3.6 * r.pace * CFG.think; this.left = r.audio.dur(this.say, who) + r.audio.dur(q.a, 'coach') + 2.0; this.R = []; this.row(30); this.row(37); if (!r.hud.seen.spell) { r.hud.seen.spell = 1; r.hud.tip('side', 'Spell the word! Swim through the letters.'); } }
  row(d) { const n = this.i + this.R.length, w = this.W[n]; if (!w) return; const L = shuffle([w, ...NEAR[w]]); this.R.push({ d, w, u: L.map((t, l) => this.r.boards.word(t, l, this.r.sw.z - d, { big: 1.5 })) }); }
  show(i, miss) { this.r.hud.spell(i == null ? null : this.G, this.ask, i, miss); }
  tok() {}
  fin() { return Object.assign(Object.create(this.q), { f: this.say, src: this.q, spell: 1 }); }
  ban(retry) { this.r.hud.banner({ q: this.q.q, by: this.q.by }, retry); }
  again() { this.r.audio.say(this.say, { who: this.q.fby || 'coach' }); this.r.audio.say(this.q.a, { who: 'coach', after: .3 }); }
}

// ── ④-3 떠올려 만들기: 며칠 전에 만난 문장을 듣기만 하고, 뒷부분을 낱말로 다시 만든다(보기에서 고르는 것보다 오래 남는다) ──
const plain = s => s.toLowerCase().replace(/[^a-z']/g, '');
export class Recall extends Build {
  constructor(q, o = {}) { const t = tail(q, o.max || 6); super({ s: t[0].slice(t[1]).join(' ') }, o); this.q = q; this.A = t[0]; this.off = t[1]; }
  start(r) { this.r = r; const q = this.q, who = q.fby || 'coach'; this.i = 0; this.miss = 0; this.t = 0; this.say = full(q); this.ban(this.o.retry); this.show(0); r.audio.say(this.say, { who, now: 1 }); if (q.fby && q.fby !== 'coach' && q.fby !== r.o.hero && r.friends?.data?.[q.fby]) this.f = r.beside(q.fby, q.mood); this.each = 3.3 * r.pace * CFG.think; this.left = r.audio.dur(this.say, who) + 1.9; this.R = []; this.row(30); this.row(37); }
  // 헷갈리는 낱말: 답이 들어갈 자리에는 그 문제의 틀린 보기, 나머지 자리에는 문장의 다른 낱말. 마침표와 첫 글자로는 알아맞힐 수 없게 모양을 맞춘다
  row(d) {
    const n = this.i + this.R.length, w = this.W[n]; if (!w) return; const q = this.q, me = plain(w), first = this.off + n === 0, end = w.match(/[^A-Za-z0-9']+$/)?.[0] || '', fit = t => { t = t.replace(/[^A-Za-z0-9']+$/, '') + end; return first ? t[0].toUpperCase() + t.slice(1) : t; };
    const near = !q.pic && plain(q.a) === me ? q.w.filter(t => !/\s/.test(t)) : [], rest = shuffle(this.W.filter((_, i) => i !== n && (i || this.off))), L = []; for (const t of [...near, ...rest, ...shuffle(['the', 'is', 'to', 'and'])].map(fit)) if (L.length < 2 && plain(t) && plain(t) !== me && !L.some(u => plain(u) === plain(t))) L.push(t); this.R.push({ d, w, u: shuffle([w, ...L]).map((t, l) => this.r.boards.word(t, l, this.r.sw.z - d, { big: 1.16 })) });
  }
  show(i, miss) { this.r.hud.build(i == null ? null : this.A, i == null ? i : i + this.off, miss); }
  tok() {}
  fin() { return Object.assign(Object.create(this.q), { f: this.say, src: this.q, recall: 1 }); }
  ban(retry) { this.r.hud.banner({ q: 'Listen! Can you build it again?', by: this.q.fby }, retry); }
  again() { this.r.audio.say(this.say, { who: this.q.fby || 'coach' }); }
}

// ── ⑤ 코치의 외침: 알아들어야 피한다 ──
export class Calls {
  constructor(list) { this.L = list; this.i = -1; }
  start(r) { this.r = r; this.next(); }
  next() {
    this.i++; const c = this.L[this.i], r = this.r; if (!c) { this.done = true; return; } this.c = c; this.t = 0; const z = this.z = r.sw.z - r.cruise * Math.max(3.8, r.audio.dur(c.q, 'coach') + (c.pre ? r.audio.dur(c.pre, 'max') : 0) + 2.3) * r.pace; r.hud.banner({ q: c.q, by: 'coach', call: 1 }); if (c.pre) r.audio.say(c.pre, { who: 'max', now: 1 }); r.audio.say(c.q, { who: 'coach', now: !c.pre, after: c.pre ? .1 : 0 }); const f = r.field; this.ob = []; const put = (k, l, dz = 0) => this.ob.push(f.add(k, l, z - dz)), arc = (l, a, b) => { for (let i = -2; i <= 2; i++) f.add('shell', l, z - i * 1.45, { y: a + b * i * i }); };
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
  next() { this.i++; const r = this.r, c = this.L[this.i]; if (!c) { r.hud.beat(null); r.stroke(this.okN, this.L.length, this.o.last); this.done = true; return; } this.c = c; this.t = 0; this.T = Math.max(2.5, r.audio.dur(c.q, 'coach') * .9 + (this.i < 4 ? 1.9 : 1.4)) * Math.max(.85, r.pace); this.did = 0; r.hud.banner({ q: c.q, by: 'coach', call: 1 }); r.hud.beat(c.k, this.T, this.i < (this.o.show ?? 5)); r.audio.say(c.q, { who: 'coach', now: 1 }); r.want = k => this.input(k); }
  input(k) { if (this.did) return true; const r = this.r, d = this.t - this.T, ok = k === this.c.k; if (!ok) { this.did = -1; r.hud.beatEnd(0); r.audio.sfx('wrong'); r.hud.cheer(this.c.no || 'Listen again!', 0, 0, 1); r.pose(k); return true; } if (d < -.75) { return true; } this.did = Math.abs(d) < .30 ? 2 : 1; this.okN++; r.pose(k); r.hud.beatEnd(this.did); r.audio.sfx('beat', this.did); r.combo++; r.hud.cheer(this.did === 2 ? 'Perfect!' : 'Good!', r.combo, this.did); r.add(this.did); r.sw.boost = Math.max(r.sw.boost, .5 + .3 * this.did); return true; }
  update(dt) { this.t += dt; if (this.t > this.T + .55) { if (!this.did) { this.r.hud.beatEnd(0); this.r.combo = 0; this.r.hud.cheer('Too late!', 0, 0, 1); } this.r.log.push({ q: this.c, ok: this.did > 0, call: 1 }); this.r.want = null; this.next(); } }
  again() { this.r.audio.say(this.c.q, { who: 'coach' }); }
  stop() { this.r.want = null; this.r.hud.beat(null); this.done = true; }
}

// ── ⑦ 조개와 장애물 ──
export class Play {
  constructor(kind = 'mix', o = {}) { this.kind = kind; this.len = o.len || 46; this.hard = o.hard || 0; this.duck = o.duck; }   // hard: 0 동 · 1 은 · 2 금. 높을수록 촘촘하고 움직인다
  start(r) {
    this.r = r; r.hud.fade(2.4); const f = r.field, z0 = r.sw.z - 25, K = this.kind === 'mix' ? pick(['line', 'hop', 'weave', 'under', 'ramp', 'ducks']) : this.kind; this.z = z0 - this.len; const n = Math.floor(this.len / 2), Z = i => z0 - i * 2, S = Math.sin, PI = Math.PI, H = this.hard; if (this.duck) this.hide(f, z0, K);
    this.more(f, K, z0, H); if (K === 'line') { let l = Math.floor(R() * 3); for (let i = 0; i < n; i++) { if (i % 7 === 6) { l = cl(l + pick([-1, 1]), 0, 2); continue; } f.add('shell', l, Z(i)); } }
    if (K === 'weave') { const s = pick([1, -1]); for (let i = 0; i < n; i++) f.add('shell', 1, Z(i), { x: S(i * .5) * LANE * s }); for (let j = 1; j < 4; j++) f.add(pick(['ball', 'float', 'flamingo']), 1, z0 - j * 12.6 + 3, { x: -S((j * 6.3 - 1.5) * .5) * LANE * s }); }
    if (K === 'hop') { if (r.first < 9) r.hud.tip('up', 'Swipe up to jump!'); for (let j = 0; j < 3; j++) { const z = z0 - 8 - j * 15, l = Math.floor(R() * 3); [0, 1, 2].forEach(i => { if (j === 2 || i !== (l + 1) % 3) f.add('log', i, z); }); for (let i = -2; i <= 2; i++) f.add('shell', l, z - i * 1.5, { y: 1.05 - i * i * .24 }); for (let i = 0; i < 3; i++) f.add('shell', l, z - 5.4 - i * 1.7); } }
    if (K === 'under') { r.hud.tip('dive', 'Swipe down to dive!'); for (let j = 0; j < 2; j++) { const z = z0 - 9 - j * 20, l = Math.floor(R() * 3); f.add('hurdle', 1, z); for (let i = -2; i <= 2; i++) f.add('shell', l, z - i * 1.35, { y: -1.20 + i * i * .13 }); for (let i = 0; i < 4; i++) f.add('shell', l, z - 6.5 - i * 1.7); } }
    if (K === 'ramp') { const l = Math.floor(R() * 3), z = z0 - 10; f.add('ramp', l, z); for (let i = 0; i < 9; i++) f.add('shell', l, z - 2.2 - i * 1.25, { y: .9 + 2.35 * S((i + .8) / 9.6 * PI) }); f.add('pearl', l, z - 7.2, { y: 3.55 }); const m = (l + 1) % 3; for (let i = 0; i < 4; i++) f.add('arrow', m, z - 20 - i * 3); for (let i = 0; i < 6; i++) f.add('shell', m, z - 21.5 - i * 2.4); }
    if (K === 'ducks') for (let j = 0; j < 4 + H; j++) { const o = Math.floor(R() * 3), z = z0 - 6 - j * (11 - H * 1.8); [0, 1, 2].forEach(i => { if (i !== o) f.add(pick(['duck', 'duck', 'flamingo', 'ball']), i, z + R() * 1.5, H > 1 && j % 2 ? { extra: { mv: .35, sp: 2.2 } } : {}); }); for (let i = -1; i < 3; i++) f.add('shell', o, z - i * 1.8); }
  }
  // 월드마다 하나씩 새로 나오는 것들
  more(f, K, z0, H) {
    const S = Math.sin; if (K === 'drift') { for (let j = 0; j < 4 + H; j++) { const z = z0 - 6 - j * (11 - H * 1.6), p = R() * 6; f.add(pick(['float', 'ball', 'crate']), 1, z, { extra: { mv: LANE * 1.05, sp: 1.25 + .3 * H, ph: p } }); for (let i = 0; i < 4; i++) f.add('shell', j % 3, z - 2 - i * 1.7); } }   // 정글 강: 물살에 떠밀려 좌우로 오가는 통과 공
    if (K === 'crabs') { for (let j = 0; j < 3 + H; j++) { const z = z0 - 7 - j * (14 - H * 2.6); [-.75, .75].forEach((x, i) => f.add('crab', 1, z - i * 1.2, { x: x * LANE, extra: { mv: LANE * .72, sp: 1.9 + .3 * H, ph: j * 2 + i * 3.1 } })); for (let i = -2; i <= 2; i++) f.add('shell', 1, z - .6 - i * 1.4, { y: 1.05 - i * i * .22 }); } }   // 산호 만: 옆으로 걷는 게. 때를 보아 피하거나 뛰어넘는다
    if (K === 'slide') { let l = 1; for (let j = 0; j < 4; j++) { const z = z0 - 5 - j * 11.5, d = l === 0 ? 1 : l === 2 ? -1 : pick([-1, 1]); f.add('slide', l, z, { extra: { dir: d, ry: -d * Math.PI / 2 } }); for (let i = 0; i < 4; i++) f.add('shell', l + d, z - 2.6 - i * 1.6); [0, 1, 2].forEach(k => { if (k !== l + d) f.add('log', k, z - 7.4); }); l += d; } }   // 얼음 피오르: 옆 물살을 타면 통나무 없는 길로 밀어 준다
    if (K === 'combo') { for (let j = 0; j < 2 + (H > 1 ? 1 : 0); j++) { const z = z0 - 8 - j * (21 - 4 * H); [0, 1, 2].forEach(l => f.add('log', l, z)); for (let i = -1; i <= 1; i++) f.add('shell', 1, z - i * 1.5, { y: 1.05 - i * i * .24 }); f.add('hurdle', 1, z - 8.6 + H * .5); for (let i = -1; i <= 1; i++) f.add('shell', 1, z - 8.6 - i * 1.35, { y: -1.2 + i * i * .13 }); f.add('pearl', j, z - 13.5); } }   // 가라앉은 도시: 뛰자마자 잠수
    if (K === 'dolphins') { for (let j = 0; j < 3 + H; j++) { const z = z0 - 8 - j * (13 - H * 2); f.add('dolphin', 1, z, { extra: { mv: LANE * 1.15, sp: 1.35 + .2 * H, ph: j * 2.2, hop: 1.1 } }); for (let i = 0; i < 5; i++) f.add('shell', (j + 1) % 3, z - 3 - i * 1.6); } }   // 세계 대회: 물 위로 뛰어 건너는 돌고래 사이를 지난다
  }
  // 황금 오리: 동메달 판은 뛰어서, 은메달 판은 잠수해서, 금메달 판은 좌우로 도망 다니는 것을 잡는다
  hide(f, z0, K) { const z = z0 - this.len + 9, l = Math.floor(R() * 3), t = this.duck; if (t === 1) f.add('gduck', l, z, { y: .95 }); else if (t === 2) f.add('gduck', l, z, { y: -1.35 }); else f.add('gduck', 1, z, { extra: { mv: LANE * 1.1, sp: 2.1 } }); }
  update() { if (this.r.sw.z < this.z + (this.duck ? 7 : 14)) this.done = true; }
  stop() { this.done = true; }
}
// ── ⑧ 결승선 ──
export class Finish { start(r) { this.r = r; this.z = r.sw.z - 60; r.finishAt(this.z); r.hud.fade(1.6); r.audio.say(r.race ? 'Swim to the finish line!' : pick(['Here comes the finish line!', 'Swim to the finish line!']), { who: 'coach', after: 1.2 }); for (let l = 0; l < 3; l++) for (let i = 0; i < 9; i++) r.field.add('shell', l, r.sw.z - 26 - i * 3.1); r.sw.boost = 1; } update() { const r = this.r; r.vx = 1.35; if (r.sw.z < this.z) { this.done = true; r.finish(); } } revive() { this.r.hud.banner(null); } stop() {} }   // revive: 마지막 문제에서 가라앉아도 결승선으로 이어서 간다
