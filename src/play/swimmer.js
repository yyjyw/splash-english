// 헤엄치는 선수 한 명: 레인 옮기기, 뛰기, 잠수, 물 먹기, 물보라
import { U } from '../gfx/engine.js';
import { LANE } from '../world/pool.js';
import { CFG } from '../config.js';
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), R = Math.random, cl = (v, m) => Math.max(-m, Math.min(m, v)), DIVE = u => Math.sin(Math.min(1, Math.max(0, u) * 3.4) * Math.PI / 2) * (u > .70 ? Math.cos((Math.min(1, u) - .70) / .30 * Math.PI / 2) : 1), DROP = [.8, .97, 1.05];
export class Swimmer {
  constructor(actor, water, bits) { this.a = actor; this.w = water; this.b = bits; this.lane = 1; this.x = 0; this.vx = 0; this.z = 0; this.y = 0; this.vy = 0; this.mode = 'swim'; this.t = 0; this.v = 0; this.style = 'free'; this.boost = 0; this.next = null; this.on = {}; this.kick = 0; this.trail = null; this.ghost = 0; actor.swim = actor.swimTo = 1; actor.wantGog('on'); actor.play('free', 7, .01); }
  get air() { return this.mode === 'jump'; }
  get under() { return this.mode === 'dive' && this.y < -.45; }
  side(d) { const n = Math.max(0, Math.min(2, this.lane + d)); if (this.mode === 'gulp' || this.mode === 'sink') return false; const same = n === this.lane; this.lane = n; if (!same) this.on.side?.(d); return !same; }
  jump(p = 1) { p *= this.leap || 1; if (this.mode === 'jump') { this.next = 'jump'; return; } if (this.mode === 'gulp' || this.mode === 'sink') return; this.mode = 'jump'; this.vy = CFG.jump * p; this.t = 0; this.y = Math.max(this.y, -.1); this.b.splash(this.x, this.z + .2, 16, 1.0, 0, -this.v * .7); this.w.poke(this.x, this.z + .2, .5, -.16, .8); this.a.play('leap', 6, .12); this.on.jump?.(); }
  dive() { if (this.mode === 'jump') { this.vy = -7.5; this.next = 'dive'; return; } if (this.mode !== 'swim') return; this.mode = 'dive'; this.t = 0; this.b.splash(this.x, this.z - .3, 10, .8, 0, -this.v * .7); this.w.poke(this.x, this.z - .3, .5, .13, .9); this.a.play('dive', 8, .14); this.on.dive?.(); }
  gulp(sec = 1.3) { this.mode = 'gulp'; this.t = -sec; this.next = null; this.a.play('gulp', 7, .12).mood('squeeze'); this.b.splash(this.x, this.z - .2, 26, 1.25, .1, -this.v * .5); this.w.poke(this.x, this.z, .7, -.2, 1.2); }
  sink() { this.mode = 'sink'; this.t = 0; this.a.play('sink', 2.4, .3).mood('sad'); }
  hello() { this.mode = 'hello'; this.t = 0; this.turn = Math.PI; this.a.swim = this.a.swimTo = 0; this.a.play('wave', 6, .01).mood('happy'); }   // 출발 전: 돌아서서 손을 흔든다
  rest() { if (this.mode === 'hello') this.a.swimTo = 1; this.a.play(this.style, 0, .22).mood('normal'); this.mode = 'swim'; }
  update(dt, v) {
    this.v = v; this.t += dt; const a = this.a, tx = (this.lane - 1) * LANE + (this.off || 0), k = 9.5, ax = (tx - this.x) * k * k - this.vx * 2 * k * .92; this.vx += ax * dt; this.x += this.vx * dt; this.z -= v * dt; const h = this.w.on ? this.w.height(this.x, this.z) : 0, sz = a.size; let base = h + .035 * sz;
    if (this.mode === 'swim') this.y = damp(this.y, base, 12, dt);
    else if (this.mode === 'jump') { this.vy -= 14.5 * dt; this.y += this.vy * dt; if (this.y < base - .05 && this.vy < 0) { this.y = base - .1; this.land(-this.vy, v); this.b.splash(this.x, this.z - .4, 24, 1.15, 0, -v * .7); this.w.poke(this.x, this.z - .3, .6, .22, 1.3); this.on.land?.(); const n = this.next; this.next = null; this.rest(); if (n === 'dive') this.dive(); else if (n === 'jump') this.jump(); } }
    else if (this.mode === 'dive') { const T = CFG.dive, u = Math.min(1, this.t / T), d = Math.sin(Math.min(1, u * 3.4) * Math.PI / 2) * (u > .70 ? Math.cos((u - .70) / .30 * Math.PI / 2) : 1); this.y = base - 1.06 * d; if (R() < dt * 26) this.b.bubbles(this.x, this.y + .1, this.z - .3, 2, .35); if (u >= 1) { this.b.splash(this.x, this.z - .3, 14, .9, 0, -v * .7); this.w.poke(this.x, this.z - .3, .5, -.14, 1); this.on.surface?.(); this.pop(); this.rest(); } }
    else if (this.mode === 'gulp') { this.y = damp(this.y, base - .16 + .06 * Math.sin(this.t * 14), 10, dt); if (R() < dt * 30) this.b.splash(this.x + (R() - .5) * .7, this.z - .3, 3, .7, .02, -v * .5); if (R() < dt * 9) this.w.poke(this.x + (R() - .5) * .8, this.z, .25, .1, .6); if (this.t > 0) this.rest(); }
    else if (this.mode === 'hello') this.y = damp(this.y, h - .56 * sz + Math.abs(Math.sin(this.t * 3.0)) * .06, this.t < .05 ? 999 : 6, dt);
    else if (this.mode === 'party') { this.y = damp(this.y, h - .40 * sz + Math.abs(Math.sin(this.t * 3.4)) * .10, 6, dt); this.turn = damp(this.turn || 0, Math.PI, 5, dt); if (R() < dt * 5) this.w.poke(this.x + (R() - .5) * .7, this.z + .1, .3, .08, .4); }
    else if (this.mode === 'sink') { this.y = damp(this.y, -1.45, .9, dt); if (R() < dt * 22) this.b.bubbles(this.x, this.y + .3, this.z - .3, 2, .5); }
    if (this.turn && this.mode !== 'party' && this.mode !== 'hello') this.turn = this.turn < .01 ? 0 : damp(this.turn, 0, 7, dt);
    this.feel(dt, v, h, ax); if (this.mode === 'swim') a.rate = damp(a.rate, (this.style === 'paddle' ? 8.5 : 5.2) + v * .32 + this.boost * 4, 5, dt); a.update(dt);
    if (this.mode === 'swim' && this.w.on) { const s = Math.sin(a.t), c = Math.cos(a.t), q = sz, pw = .55 + this.boost * .55 + v * .03; for (const g of [1, -1]) if (g * s > .15 && g * s < .55 && g * c > 0) { if (this.hit !== g) { this.hit = g; this.b.splash(this.x - g * .46 * q, this.z - .82 * q, 5, .62 * pw + .2, .02, -v * .82); this.w.poke(this.x - g * .46 * q, this.z - .82 * q, .22, -.10, .5); this.on.stroke?.(g); } }
      this.kick += dt * (9 + v * 1.1); if (this.kick > 1) { this.kick -= 1; const g = this.leg = -(this.leg || 1), hot = this.boost > .3; this.w.poke(this.x + g * (.08 + .12 * R()) * q, this.z + .78 * q, (.20 + .08 * R()) * q, .045 + .03 * this.boost, .62 + .30 * this.boost); this.w.poke(this.x, this.z - .1, .32 * q, .030, .0); this.b.splash(this.x + g * .13 * q, this.z + .74 * q, hot ? 6 : 3, (hot ? .78 : .58) * (.8 + .4 * R()), .0, -v * .80); }
      this.w.poke(this.x + .36 * q, this.z + .30 * q, .13 * q, .012, dt * 6.5); this.w.poke(this.x - .36 * q, this.z + .30 * q, .13 * q, .012, dt * 6.5); }   // 몸 양옆으로 갈라지는 물거품 줄
    if (this.boost > .05) { if (R() < dt * 26 * this.boost) this.b.add(2, this.x + (R() - .5) * .9, this.y + .1 + R() * .5, this.z + .5 + R() * .6, 0, .4, -v * .80, .05 + R() * .08, .45, this.trail || [1, .86, .35], 0, .6); if (R() < dt * 40 * this.boost) { const a = R() * 6.28, r = 1.0 + 1.5 * R(); this.b.streak(this.x + Math.cos(a) * r, .35 + Math.abs(Math.sin(a)) * r * .9, this.z - 1.5 - 5 * R(), 1.4 + R() * 1.6, v, this.trail || [.85, 1, 1]); } }
    this.boost = Math.max(0, this.boost - dt * .7);
  }
  // ── 아래는 눈에 보이는 몸놀림만 다룬다: this.x·y·z, 모드, 박자는 건드리지 않는다 ──
  // 물에 떨어질 때: 떨어지는 빠르기만큼 몸이 눌리고, 더 깊이 잠겼다가 출렁이며 떠오르고, 왕관 모양 물방울이 튄다
  land(e, v) { const a = this.a, k = Math.min(1.6, e / 5.5), q = a.size; this.fl = 1; this.bv = (this.bv || 0) - .95 * k; a.squash = Math.max(a.squash, .13 * k); this.drip = 0; this.w.poke(this.x, this.z - .3, .95, -.05 * k, .5 * k);
    for (let i = 0, n = 6 + 8 * k; i < n; i++) { const t = R() * 6.283, s = (.9 + .9 * R()) * k; this.b.add(0, this.x + Math.cos(t) * .22 * q, .04, this.z - .3 + Math.sin(t) * .22 * q, Math.cos(t) * s, (1.8 + 1.6 * R()) * k, Math.sin(t) * s - v * .7, .014 + .02 * R(), .45 + .3 * R(), DROP); } }
  // 잠수에서 올라올 때: 뜨는 힘에 수면 위로 살짝 솟았다가 가라앉고, 몸에서 물이 흘러내린다
  pop() { this.fl = 1; this.bv = (this.bv || 0) + 1.25; this.drip = .42; }
  feel(dt, v, h, ax) {
    const a = this.a, q = a.size, m = this.mode, P = a.root.position, d = Math.min(dt, .1), on = this.w.on, sw = m === 'swim', air = m === 'jump', dv = m === 'dive';
    if (!(Math.abs(this.z + v * dt - this.lz) < 1 && Math.abs(this.x - this.lx) < 1 && Math.abs(this.by - h) < 1)) { this.by = h; this.bv = this.bk = this.kv = this.yw = this.sp = this.sr = this.ws = this.wg = this.wk = this.wh = this.drip = this.ct = this.so = 0; this.fl = 1; this.ph = 1; this.vs = v; this.pm = m; this.jt = this.t; this.pc = a.pitch; this.pb = this.boost; }   // 처음이거나 멀리 옮겨졌으면 처음부터
    this.lz = this.z; this.lx = this.x; this.ct += d; const ct = this.ct, one = this.style === 'breast' || this.style === 'fly';
    if (air && (this.pm !== 'jump' || this.t < this.jt)) { this.drip = .42; for (let i = 0; i < 8; i++) this.b.add(0, this.x + (R() - .5) * .5 * q, .04, this.z + (.45 + .3 * R()) * q, (R() - .5) * 1.6, 1.4 + 2.2 * R(), -v * .7 + 1.2 + 2 * R(), .012 + .02 * R(), .4 + .3 * R(), DROP); }   // 물을 박차고 오를 때 뒤로 튀는 물
    if (m === 'gulp' && this.pm !== 'gulp') this.bv -= .7; if (this.boost > this.pb + .4) this.bv += .6; this.pb = this.boost; this.jt = this.t;
    this.fl = damp(this.fl, air || dv || m === 'sink' ? 0 : 1, 8, d); this.ws = damp(this.ws, sw ? Math.min(1, v / 4) * a.swim : 0, 6, d); this.wg = damp(this.wg, m === 'gulp' ? 1 : 0, 7, d); this.wk = damp(this.wk, m === 'sink' ? 1 : 0, 3, d); this.wh = damp(this.wh, m === 'hello' || m === 'party' ? 1 : 0, 4, d); this.so = damp(this.so, one ? 1 : 0, 4, d); this.ph = damp(this.ph, this.style === 'fly' ? 1.57 : 1, 4, d);
    // 뜨는 힘: 물 높이에 용수철로 매달려 출렁인다(물 밖·물속에서는 뻣뻣하게 따라간다). 옆 기울기도 용수철이라 레인을 옮긴 뒤 한 번 넘어갔다 돌아온다
    const fl = this.fl, om = 7 + 7 * (1 - fl), ze = (.35 + .65 * (1 - fl)) * 2 * om, bT = -cl(this.vx * .065, .4); for (let n = Math.ceil(d * 90), e = d / n; n-- > 0;) { this.bv += ((h - this.by) * om * om - this.bv * ze) * e; this.by += this.bv * e; this.kv += ((bT - this.bk) * 121 - this.kv * 9.2) * e; this.bk += this.kv * e; }
    // 물결의 기울기를 조금 늦게 따라 눕는다
    let tp = 0, tr = 0; if (on && fl > .01) { const W = this.w, l = .45 * q, s = .3 * q; tp = (W.height(this.x, this.z - l) - W.height(this.x, this.z + l)) / (2 * l); tr = (W.height(this.x + s, this.z) - W.height(this.x - s, this.z)) / (2 * s); } this.sp = damp(this.sp, cl(tp * 1.3 * fl, .15), 5, d); this.sr = damp(this.sr, cl(tr * 1.3 * fl, .15), 5, d);
    // 팔을 당길 때마다 몸이 살짝 뜨고 앞으로 나갔다가 늦춰진다(자유형·배영·개헤엄은 한 바퀴에 두 번, 평영·접영은 한 번)
    const ws = this.ws, so = this.so, f2 = 2 * a.t - 2.4, f1 = a.t - this.ph, A2 = ws * (1 - so), A1 = ws * so * 1.6, hy = .014 * q * (A2 * Math.cos(f2 - .4) + A1 * Math.cos(f1 - .4)), hz = -.03 * q * (A2 * Math.sin(f2) + A1 * Math.sin(f1)), hp = .018 * (A2 * Math.cos(f2 - .9) + A1 * Math.cos(f1 - .9));
    const tc = Math.cos(this.turn || 0), wg = this.wg, wk = this.wk, wh = this.wh; P.set(this.x + wh * .015 * q * Math.sin(ct * 1.1) + wk * .04 * Math.sin(ct * .9), this.y + cl(this.by - h, .3) + hy, this.z + hz);
    // 레인 옮기기: 가는 쪽으로 머리를 먼저 돌리고 몸을 기울인다
    this.yw = damp(this.yw, cl(this.vx * .07 + ax * .0012, .45), 12, d); a.root.rotation.y = -this.yw + (this.turn || 0); a.root.rotation.z = (this.bk + this.sr) * tc + wg * .13 * Math.sin(ct * 8.3) + wk * .10 * Math.sin(ct * 1.7) + wh * .045 * Math.sin(ct * 2.2);
    const lean = Math.max(-.6, Math.min(.6, this.vx * .10)); a.roll = damp(a.roll, -lean * (1 - a.swim), 14, dt) + (this.spin || 0); if (this.spin) this.spin = this.spin > 6.1 ? 0 : this.spin + dt * 11;
    // 앞뒤 기울기: 뛸 때·잠수할 때는 실제로 가는 방향(빠르기 벡터)을 따른다. 빨라질 때는 머리가 들리고 느려질 때는 숙는다
    const u = this.t / CFG.dive, T = air ? cl(Math.atan2(this.vy, Math.max(v, 4)) * .95, .8) : dv ? cl(Math.atan2(-1.06 * (DIVE(u + .02) - DIVE(u - .02)) / (.04 * CFG.dive), Math.max(v, 4)), .78) : m === 'gulp' ? .75 : m === 'sink' ? .35 : m === 'party' || m === 'hello' ? 0 : .05 + Math.min(.12, this.boost * .1) + Math.max(-.06, Math.min(.09, (v - this.vs) * .03));
    this.pc = damp(this.pc, T, air || dv ? 13 : 11, dt); this.vs = damp(this.vs, v, 3, d); this.pm = m; a.pitch = this.pc + this.sp * tc + hp + wk * .06 * Math.sin(ct * 1.3 + 1) + wg * .05 * Math.sin(ct * 11);
    // 몸에서 흘러내리는 물, 잠수 중 몸을 따라 나오는 공기 방울, 레인을 옮길 때 밀어낸 쪽으로 튀는 물
    if (this.drip > 0) { this.drip -= d; for (let n = d * 70 * Math.max(0, this.drip) / .42 + R(); n >= 1; n--) this.b.add(0, this.x + (R() - .5) * .34 * q, Math.max(.05, P.y - .06 + R() * .12), this.z + (R() - .35) * .8 * q, (R() - .5) * .5, air ? this.vy * .35 - R() : .4 * R(), -v * (.8 + .1 * R()), .009 + .013 * R(), .35 + .25 * R(), DROP, 9, .3); }
    if (dv && this.y < -.12) for (let n = d * 38 + R(); n >= 1; n--) this.b.bubbles(this.x, P.y + .04, this.z + (.2 + .5 * R()) * q, 1, .22 * q);
    const push = Math.abs(ax); if (sw && on && push > 12) { const g = -Math.sign(ax), k = Math.min(1, push / 60); this.w.poke(this.x + g * .3 * q, this.z, .22 * q, .025 * k, d * 9); for (let n = d * 48 * k + R(); n >= 1; n--) this.b.add(0, this.x + g * .28 * q, .04, this.z + (R() - .4) * .8 * q, g * (.8 + 1.4 * R()) * (.6 + k), 1 + 1.6 * R(), -v * .75, .011 + .018 * R(), .4 + .3 * R(), DROP); }
  }
}
