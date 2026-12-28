// 시합: 함께 헤엄치는 선수들, 아이템, 심판의 옐로카드·레드카드, 순위
import { thing } from '../world/things.js';
import { LANE } from '../world/pool.js';
import { Swimmer } from './swimmer.js';
import { pick, shuffle } from './segs.js';
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), R = Math.random;
export const ORD = ['1st', '2nd', '3rd', '4th'], ORDW = ['first', 'second', 'third', 'last'];
// 아이템: 맞히면 하나씩 받고, 화면의 둥근 단추로 쓴다
export const ITEMS = {
  turbo: { name: 'Turbo fins', pic: '26a1' }, bubble: { name: 'Bubble trap', pic: '1fae7' }, banana: { name: 'Banana peel', pic: '1f34c' }, wave: { name: 'Big wave', pic: '1f30a' }, ring: { name: 'Magic ring', pic: '1f6df' },
};
// 상대: 처음 노리는 자리(+ 는 내 앞), 내가 맞히면 down 만큼 물러나고 틀리면 up 만큼 앞서간다
const WHO = { max: { goal: 6, up: 2.6, down: 2.7, lo: -7, hi: 11, style: 'free' }, miso: { goal: 3.5, up: 2.0, down: 2.3, lo: -10, hi: 7, style: 'free' }, dad: { goal: 1.5, up: 1.6, down: 2.0, lo: -15, hi: 4, style: 'paddle' }, bean: { goal: 1, up: 1.4, down: 2.2, lo: -14, hi: 5, style: 'paddle' }, ollie: { goal: 7, up: 2.6, down: 2.4, lo: -6, hi: 12, style: 'free' }, flap: { goal: 5, up: 2, down: 2.3, lo: -9, hi: 9, style: 'free' }, pip: { goal: 5, up: 2.4, down: 2.6, lo: -8, hi: 10, style: 'free' } };
export class Race {
  constructor(run, names) {
    this.r = run; this.drag = 1; this.item = null; this.yellow = 0; this.t = 0; this.fly = []; this.P = names.map((n, i) => { const a = run.friends.actor(n), K = WHO[n]; run.eng.scene.add(a.root); a.root.rotation.y = 0; const sw = new Swimmer(a, run.water, run.bits); sw.style = K.style; a.play(K.style, 6, .01); sw.lane = [0, 2, 0][i]; sw.x = (sw.lane - 1) * LANE; sw.z = run.sw.z + (i === 2 ? -3.2 : .1); return { n, K, a, sw, goal: K.goal, st: 'ok', tm: 0, ph: i * 2.1, think: 0, v: 0 }; });
    this.rank = 1; this.told = -9; run.hud.racers(names); run.hud.place(null);
  }
  dist(p) { return this.r.sw.z - p.sw.z; }
  input(k) { if (k !== 'item') return false; this.use(); return true; }
  // 답을 맞히면 상대가 처지고 아이템을 하나 받는다
  answer(ok) { for (const p of this.P) p.goal = cl(p.goal + (ok ? -p.K.down : p.K.up), p.K.lo, p.K.hi); if (ok && !this.item) this.give(); }
  give(k) { const L = this.rank === 1 ? ['ring', 'banana', 'turbo'] : this.rank >= 3 ? ['turbo', 'wave', 'bubble', 'turbo'] : ['bubble', 'banana', 'turbo', 'wave']; this.item = k || pick(L); this.gt = 0; this.r.hud.item(ITEMS[this.item]); this.r.audio.sfx('item'); }
  use() {
    const k = this.item, r = this.r, s = r.sw; if (!k || r.phase !== 'go') return; this.item = null; r.hud.item(null); r.hud.used('item'); r.audio.say(ITEMS[k].name + '!', { who: 'coach', opt: 1 });
    if (k === 'turbo') { s.boost = 2.4; r.v = r.cruise * 2; r.audio.sfx('dash'); for (const p of this.P) p.goal -= 1.5; }
    else if (k === 'ring') { if (!this.shieldM) { this.shieldM = thing('float'); r.eng.scene.add(this.shieldM); } this.shieldM.visible = true; this.ring = 12; r.audio.sfx('item'); r.hud.cheer('Safe!', 0, 0); }
    else if (k === 'wave') { this.wv = { t: 0, z: s.z }; r.audio.sfx('wave'); r.rig.shake = .5; r.hud.cheer('Big wave!', 0, 0); }
    else { const t = this.target(); if (!t) return; const m = thing(k === 'bubble' ? 'bubble' : 'banana', k === 'bubble' ? { bubble: true, tint: [.8, 1, 1.1] } : {}); (k === 'bubble' ? r.eng.over : r.eng.scene).add(m); this.fly.push({ k, m, p: t, t: 0, x: s.x, y: .8, z: s.z - .6 }); r.audio.sfx('throw'); }
  }
  // 맞힐 상대: 바로 앞 선수, 없으면 가장 가까운 선수
  target() { const L = this.P.filter(p => p.st === 'ok'), A = L.filter(p => this.dist(p) > -.5).sort((a, b) => this.dist(a) - this.dist(b)); return A[0] || L.sort((a, b) => Math.abs(this.dist(a)) - Math.abs(this.dist(b)))[0]; }
  stun(p, k, sec) { const r = this.r; p.st = k; p.tm = sec; p.goal = cl(p.goal - 2.5, p.K.lo, p.K.hi); if (k === 'bubble') { p.bub = thing('bubble', { bubble: true, tint: [.8, 1, 1.1] }); r.eng.over.add(p.bub); p.a.play('sink', 6, .2).mood('wow'); r.audio.sfx('trap'); } else if (k === 'slip') { p.a.mood('squeeze'); p.sw.gulp(sec); r.audio.sfx('slip'); } r.bits.stars(p.sw.x, .7, p.sw.z, 14); }
  free(p) { if (p.bub) { this.r.eng.over.remove(p.bub); p.bub = null; this.r.bits.bubbles(p.sw.x, .4, p.sw.z, 8, .8); this.r.audio.sfx('pop'); } p.st = 'ok'; p.sw.rest(); p.a.mood(p.n === 'max' ? 'angry' : 'normal'); }
  shield() { if (!(this.ring > 0)) return false; this.ring = 0; this.shieldM.visible = false; this.r.audio.sfx('pop'); this.r.hud.cheer('Safe!', 0, 0); this.r.bits.stars(this.r.sw.x, .4, this.r.sw.z, 18); return true; }
  // 심판: 첫 반칙은 옐로카드, 두 번째는 레드카드(잠깐 퇴장)
  foul(text) {
    const r = this.r; this.yellow++; const red = this.yellow >= 2; r.audio.sfx('whistle'); r.hud.card(red ? 'red' : 'yellow', text); r.audio.say(text, { who: 'flap', now: 1 }); r.audio.say(red ? 'Red card! Take a time-out!' : 'Yellow card! Be careful!', { who: 'flap', after: .15 }); r.sw.a.mood('sad'); r.mood = 2; r.combo = 0;
    if (red) { this.yellow = 0; r.phase = 'out'; r.outT = 4.2; r.sw.mode = 'swim'; r.sw.a.swimTo = 0; r.sw.a.play('float', 5, .3); this.lastN = 0; } else r.v *= .55;
  }
  cardRival(p) { p.st = 'card'; p.tm = 1.6; p.sw.a.mood('angry'); p.goal = cl(p.goal - 2, p.K.lo, p.K.hi); this.r.audio.sfx('whistle'); }
  place() { return this.rank === 1 ? '1st place!' : ORD[this.rank - 1] + ' place!'; }
  update(dt) {
    const r = this.r, s = r.sw, F = r.field; this.t += dt; if (this.ring > 0) { this.ring -= dt; if (this.ring <= 0) this.shieldM.visible = false; const k = this.ring < 2 ? .6 + .4 * Math.sin(this.t * 14) : 1; this.shieldM.position.set(s.x, s.y + .06, s.z - .05); this.shieldM.rotation.y += dt * 3; this.shieldM.scale.setScalar(1.12 * Math.max(.1, k)); this.shieldM.glow.set(.25, .22, .08); }
    // 큰 파도: 앞으로 번지며 상대를 밀어낸다
    if (this.wv) { const w = this.wv; w.t += dt; const q = w.z - w.t * 17; if ((w.last ?? 99) - q > .8 || w.last === undefined) { w.last = q; for (let i = -2; i <= 2; i++) r.water.poke(i * .62, q, .55, .34, .42); } if (R() < dt * 60) r.bits.splash((R() - .5) * 4.4, q, 5, 1.2); for (const p of this.P) if (p.st === 'ok' && Math.abs(p.sw.z - q) < 1 && !p.wet) { p.wet = 1; this.stun(p, 'slip', 1.3); } if (w.t > 1.4) { this.wv = null; for (const p of this.P) p.wet = 0; } }
    for (const f of this.fly) { f.t += dt; const T = .75, k = Math.min(1, f.t / T), p = f.p.sw; const x = f.x + (p.x - f.x) * k, z = f.z + (p.z - f.z) * k, y = .7 * (1 - k) + .35 * k + Math.sin(k * Math.PI) * 1.5; f.m.position.set(x, y, z); f.m.rotation.set(f.t * 9, f.t * 6, 0); f.m.scale.setScalar(f.k === 'bubble' ? .6 + k * .7 : 1.5); if (k >= 1) { f.end = 1; (f.k === 'bubble' ? r.eng.over : r.eng.scene).remove(f.m); this.stun(f.p, f.k === 'bubble' ? 'bubble' : 'slip', f.k === 'bubble' ? 2.3 : 1.6); r.hud.cheer('Got ' + (f.p.n === 'max' || f.p.n === 'dad' ? 'him!' : 'her!'), 0, 0); } } if (this.fly.some(f => f.end)) this.fly = this.fly.filter(f => !f.end);
    let ahead = 0; const live = r.phase !== 'ready';
    for (const p of this.P) {
      const q = p.sw, d = this.dist(p); if (p.tm > 0 && (p.tm -= dt) <= 0) this.free(p); if (d > 0) ahead++; const want = p.goal + Math.sin(this.t * .45 + p.ph) * 1.1;
      let tv = !live ? 0 : r.phase === 'end' ? Math.max(1.5, r.v) * .9 : r.cruise * (1 + cl((want - d) * .035, -.17, .24)); if (p.st !== 'ok') tv *= p.st === 'bubble' ? .12 : p.st === 'card' ? .25 : .35; p.v += (tv - p.v) * Math.min(1, dt * 2.6); q.boost = Math.max(0, Math.min(.25, (tv / r.cruise - 1.08) * 3));
      // 내 바로 뒤에 있으면 카메라를 가리므로 가장자리로 비켜난다
      const back = d < -.9 && d > -8; if (back && q.lane === 1 && q.mode === 'swim') q.side(q.x < s.x ? -1 : 1); q.off = back ? (q.lane - 1) * .62 : 0;
      // 길 고르기: 장애물은 넘거나 피하고, 나와 부딪히지 않게 비킨다
      if (live && p.st === 'ok' && (p.think -= dt) < 0) { p.think = .22 + R() * .2; const near = F.L.find(i => !i.K.get && !i.K.use && !i.hit && q.z - i.z > .4 && q.z - i.z < 3.4 && Math.abs(i.x - q.x) < i.K.w + .4); if (near) { if (near.k === 'hurdle') q.dive(); else if (near.K.top < .65) q.jump(); else q.side(q.lane === 1 ? pick([-1, 1]) : 1 - q.lane); } else if (Math.abs(d) < 2.6 && q.lane === s.lane) q.side(q.lane === 1 ? pick([-1, 1]) : 1 - q.lane); else if (!back && R() < .05) q.side(pick([-1, 1])); const o = this.P.find(e => e !== p && Math.abs(e.sw.z - q.z) < 1.7 && e.sw.lane === q.lane); if (o && q.z > o.sw.z) p.goal = Math.max(p.K.lo, p.goal - .5); }
      q.update(dt, p.v); if (p.st === 'bubble') { q.y += (1.0 + Math.sin(this.t * 3) * .08 - q.y) * Math.min(1, dt * 5); p.a.root.position.y = q.y; p.a.roll = this.t * 1.4; p.bub.position.set(q.x, q.y + .1, q.z); p.bub.scale.setScalar(1.7 * p.a.size); }
      if (p.st === 'ok' && !p.a.talk) p.a.wantGog('on'); if (live && Math.abs(d) < .95 && Math.abs(q.x - s.x) < .72 && Math.abs(q.y - s.y) < .5 && !(p.bumped > this.t)) { p.bumped = this.t + 1.2; r.audio.sfx('bump'); r.rig.shake = .35; r.bits.splash((q.x + s.x) / 2, s.z - .3, 16, 1.1, .05, -2); q.side(q.x < s.x ? -1 : 1) || q.side(q.x < s.x ? 1 : -1); r.v *= .82; }
    }
    if (live && r.phase !== 'end') { const n = ahead + 1; if (n !== this.rank) { const up = n < this.rank; this.rank = n; r.hud.place(n, up); if (up) r.audio.sfx('pass'); if (this.t - this.told > 9 && !r.audio.busy && r.cur && !r.cur.q) { this.told = this.t; r.audio.say(`You are in ${ORDW[n - 1]} place!`, { who: 'flap', opt: 1 }); } } else if (!this.shown) { this.shown = 1; r.hud.place(n); } r.hud.pack(this.P.map(p => this.dist(p))); if (this.item) { this.gt += dt; if (this.gt > 3 && !r.hud.seen.item) r.hud.tip('item', 'Tap the item to use it!'); } }
    if (r.phase === 'out') { r.outT -= dt; const n = Math.ceil(r.outT - .4); if (n !== this.lastN && n > 0 && n <= 3) { this.lastN = n; r.hud.cheer(String(n), 0, 0); r.audio.sfx('count'); } if (r.outT <= 0) { r.phase = 'go'; s.a.swimTo = 1; s.rest(); s.boost = .9; r.hud.card(null); r.hud.cheer('Go!', 0, 0); } }
  }
  dispose() { for (const p of this.P) { if (p.bub) this.r.eng.over.remove(p.bub); this.r.eng.scene.remove(p.a.root); p.a.wantGog('up'); this.r.friends.free[p.n].push(p.a); } for (const f of this.fly) (f.k === 'bubble' ? this.r.eng.over : this.r.eng.scene).remove(f.m); if (this.shieldM) this.r.eng.scene.remove(this.shieldM); this.r.hud.racers(null); this.r.hud.item(null); this.r.hud.card(null); }
}

// ── 규칙 구역: 표지판의 말을 지키며 지나간다 ──
export class Rule {
  constructor(c) { this.c = c; }
  start(r) {
    this.r = r; const c = this.c, f = r.field; this.z0 = r.sw.z - (r.audio.dur(c.q, 'flap') + 1.5) * r.cruise; const L = 38; this.z1 = this.z0 - L; r.hud.banner({ q: c.q, by: 'flap', rule: 1 }); r.audio.sfx('sign'); r.audio.say(c.q, { who: 'flap', now: 1 }); this.sg = [-1, 1].map(g => { const m = thing('rule'); m.position.set(g * 2.35, 0, this.z0); r.eng.scene.add(m); return m; });
    this.f = r.friends.make({ c: 'flap', ride: 'ring2', pose: 'whistle', sc: 1.05 }, 2.0, r.sw.z - 24); this.f.ry = -.4; this.f.goal = { x: 1.95, d: 4.6 }; const Z = i => this.z0 - i, row = (l, z, y = 0) => f.add('shell', l, z, { y });
    if (c.ban === 'up') [7, 20, 32].forEach((d, j) => { const o = [2, 0, 1][j]; [0, 1, 2].forEach(l => { if (l !== o) f.add('log', l, Z(d)); }); for (let i = -2; i <= 2; i++) row(1, Z(d + 5 + i * 1.3), 1.25 - i * i * .16); });
    else if (c.ban === 'dive') { [9, 26].forEach(d => [0, 1, 2].forEach(l => f.add('log', l, Z(d)))); for (const d of [15, 32]) for (let i = -2; i <= 2; i++) row(1, Z(d + i * 1.3), -1.25 + i * i * .1); }
    else if (c.ban === 'side') { [10, 25].forEach(d => [0, 1, 2].forEach(l => f.add('log', l, Z(d)))); for (let i = 0; i < 12; i++) row((Math.floor(i / 3) * 2) % 3, Z(3 + i * 2.7)); }
    else { let o = 1; for (let d = 4, j = 0; d < L - 2; d += 1.7, j++) { if (j % 5 === 4) { o = cl(o + pick([-1, 1]), 0, 2); d += 1.5; } [0, 1, 2].forEach(l => { if (l !== o) row(l, Z(d)); }); } }
  }
  get inside() { const z = this.r.sw.z; return z < this.z0 && z > this.z1; }
  saw(k) { if (!this.done && this.inside && k === this.c.ban) { this.bad = 1; this.r.race.foul(this.c.f); this.r.log.push({ q: this.c, ok: false, call: 1 }); this.end(); } }
  update() { const r = this.r, z = r.sw.z; if (!this.in && z < this.z0) { this.in = 1; r.hud.cheer('Follow the rule!', 0, 0); const m = r.race?.P.find(p => p.n === 'max'); if (m && this.c.ban === 'up' && !r.race.maxFoul && Math.abs(r.race.dist(m)) < 12) { r.race.maxFoul = 1; this.mx = m; this.mt = 1.6; } } if (this.mx && (this.mt -= .016) < 0) { this.mx.sw.jump(); r.race.cardRival(this.mx); r.audio.say('Max jumped! Yellow card for Max!', { who: 'flap', opt: 1 }); this.mx = null; } if (z <= this.z1) { r.log.push({ q: this.c, ok: true, call: 1 }); r.audio.sfx('nice'); r.add(5); r.hud.cheer('Fair play!', 0, 5); this.end(); } }
  end() { this.done = true; this.stop(); }
  again() { this.r.audio.say(this.c.q, { who: 'flap' }); }
  stop() { this.done = true; if (this.f) { this.f.goal = null; this.f.bye = 1; this.f = null; } if (this.sg) { const g = this.sg, e = this.r.eng; setTimeout(() => g.forEach(m => e.scene.remove(m)), 2500); this.sg = null; } this.r.hud.fade(.4); }
}
