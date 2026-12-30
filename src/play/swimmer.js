// 헤엄치는 선수 한 명: 레인 옮기기, 뛰기, 잠수, 물 먹기, 물보라
import { U } from '../gfx/engine.js';
import { LANE } from '../world/pool.js';
import { CFG } from '../config.js';
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), R = Math.random;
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
    else if (this.mode === 'jump') { this.vy -= 14.5 * dt; this.y += this.vy * dt; if (this.y < base - .05 && this.vy < 0) { this.y = base - .1; this.b.splash(this.x, this.z - .4, 24, 1.15, 0, -v * .7); this.w.poke(this.x, this.z - .3, .6, .22, 1.3); this.on.land?.(); const n = this.next; this.next = null; this.rest(); if (n === 'dive') this.dive(); else if (n === 'jump') this.jump(); } }
    else if (this.mode === 'dive') { const T = CFG.dive, u = Math.min(1, this.t / T), d = Math.sin(Math.min(1, u * 3.4) * Math.PI / 2) * (u > .70 ? Math.cos((u - .70) / .30 * Math.PI / 2) : 1); this.y = base - 1.06 * d; if (R() < dt * 26) this.b.bubbles(this.x, this.y + .1, this.z - .3, 2, .35); if (u >= 1) { this.b.splash(this.x, this.z - .3, 14, .9, 0, -v * .7); this.w.poke(this.x, this.z - .3, .5, -.14, 1); this.on.surface?.(); this.rest(); } }
    else if (this.mode === 'gulp') { this.y = damp(this.y, base - .16 + .06 * Math.sin(this.t * 14), 10, dt); if (R() < dt * 30) this.b.splash(this.x + (R() - .5) * .7, this.z - .3, 3, .7, .02, -v * .5); if (R() < dt * 9) this.w.poke(this.x + (R() - .5) * .8, this.z, .25, .1, .6); if (this.t > 0) this.rest(); }
    else if (this.mode === 'hello') this.y = damp(this.y, h - .56 * sz + Math.abs(Math.sin(this.t * 3.0)) * .06, this.t < .05 ? 999 : 6, dt);
    else if (this.mode === 'party') { this.y = damp(this.y, h - .40 * sz + Math.abs(Math.sin(this.t * 3.4)) * .10, 6, dt); this.turn = damp(this.turn || 0, Math.PI, 5, dt); if (R() < dt * 5) this.w.poke(this.x + (R() - .5) * .7, this.z + .1, .3, .08, .4); }
    else if (this.mode === 'sink') { this.y = damp(this.y, -1.45, .9, dt); if (R() < dt * 22) this.b.bubbles(this.x, this.y + .3, this.z - .3, 2, .5); }
    if (this.turn && this.mode !== 'party' && this.mode !== 'hello') this.turn = this.turn < .01 ? 0 : damp(this.turn, 0, 7, dt);
    const P = a.root.position; P.set(this.x, this.y, this.z); const lean = Math.max(-.6, Math.min(.6, this.vx * .10)); a.root.rotation.y = -this.vx * .055 + (this.turn || 0); a.roll = damp(a.roll, -lean, 14, dt) + (this.spin || 0); if (this.spin) this.spin = this.spin > 6.1 ? 0 : this.spin + dt * 11;
    a.pitch = damp(a.pitch, this.mode === 'jump' ? Math.max(-.65, Math.min(.65, this.vy * .12)) : this.mode === 'dive' ? (this.t < .3 ? -.5 : this.t > .68 ? .5 : 0) : this.mode === 'gulp' ? .75 : this.mode === 'sink' ? .35 : this.mode === 'party' || this.mode === 'hello' ? 0 : .05 + Math.min(.12, this.boost * .1), 11, dt); if (this.mode === 'swim') a.rate = damp(a.rate, (this.style === 'paddle' ? 8.5 : 5.2) + v * .32 + this.boost * 4, 5, dt); a.update(dt);
    if (this.mode === 'swim' && this.w.on) { const s = Math.sin(a.t), c = Math.cos(a.t), q = sz, pw = .55 + this.boost * .55 + v * .03; for (const g of [1, -1]) if (g * s > .15 && g * s < .55 && g * c > 0) { if (this.hit !== g) { this.hit = g; this.b.splash(this.x - g * .46 * q, this.z - .82 * q, 5, .62 * pw + .2, .02, -v * .82); this.w.poke(this.x - g * .46 * q, this.z - .82 * q, .22, -.10, .5); this.on.stroke?.(g); } }
      this.kick += dt * (9 + v * 1.1); if (this.kick > 1) { this.kick -= 1; const g = this.leg = -(this.leg || 1), hot = this.boost > .3; this.w.poke(this.x + g * (.08 + .12 * R()) * q, this.z + .78 * q, (.20 + .08 * R()) * q, .045 + .03 * this.boost, .62 + .30 * this.boost); this.w.poke(this.x, this.z - .1, .32 * q, .030, .0); this.b.splash(this.x + g * .13 * q, this.z + .74 * q, hot ? 6 : 3, (hot ? .78 : .58) * (.8 + .4 * R()), .0, -v * .80); }
      this.w.poke(this.x + .36 * q, this.z + .30 * q, .13 * q, .012, dt * 6.5); this.w.poke(this.x - .36 * q, this.z + .30 * q, .13 * q, .012, dt * 6.5); }   // 몸 양옆으로 갈라지는 물거품 줄
    if (this.boost > .05) { if (R() < dt * 26 * this.boost) this.b.add(2, this.x + (R() - .5) * .9, this.y + .1 + R() * .5, this.z + .5 + R() * .6, 0, .4, -v * .80, .05 + R() * .08, .45, this.trail || [1, .86, .35], 0, .6); if (R() < dt * 40 * this.boost) { const a = R() * 6.28, r = 1.0 + 1.5 * R(); this.b.streak(this.x + Math.cos(a) * r, .35 + Math.abs(Math.sin(a)) * r * .9, this.z - 1.5 - 5 * R(), 1.4 + R() * 1.6, v, this.trail || [.85, 1, 1]); } }
    this.boost = Math.max(0, this.boost - dt * .7);
  }
}
