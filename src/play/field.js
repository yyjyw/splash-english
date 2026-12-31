// 물 위에 놓이는 것: 조개, 밧줄, 통나무, 오리, 막대, 도약대, 속도 화살표… 부딪힘도 여기서 본다
import { Many, G } from '../world/things.js';
import { LANE } from '../world/pool.js';
export const KIND = {   // r: 앞뒤 반, w: 옆 반, top/low: 막는 높이
  shell: { n: 80, get: 1, r: .55, w: .62, spin: 2.6, y: .34, s: 1.15 }, pearl: { n: 8, get: 1, r: .6, w: .7, spin: 2, y: .45, s: 1.2 },
  rope: { n: 30, r: .22, w: .52, top: .30, low: -.30, y: .02, s: 1 }, log: { n: 10, r: .30, w: .74, top: .38, low: -.38, y: .02, s: 1 }, duck: { n: 10, r: .55, w: .62, top: 1.0, low: -.5, y: -.06, s: 1, bob: 1 }, crab: { n: 8, r: .4, w: .5, top: .5, low: -.4, y: .16, s: 1.25, bob: 1 }, ball: { n: 10, r: .42, w: .45, top: .6, low: -.4, y: .36, s: 1.1, bob: 1 }, float: { n: 12, r: .45, w: .55, top: .35, low: -.35, y: .03, s: 1, bob: 1 }, flamingo: { n: 6, r: .6, w: .65, top: 1.1, low: -.45, y: -.03, s: 1.05, bob: 1 }, banana: { n: 6, r: .4, w: .5, top: .4, low: -.4, y: .14, s: 1.5, bob: 1 },
  hurdle: { n: 6, r: .28, w: 9, top: 1.9, low: -.42, y: 0, s: 1 }, ramp: { n: 5, r: .75, w: .72, use: 1, y: -.05, s: 1 }, arrow: { n: 8, r: .6, w: .7, use: 1, y: .05, s: 1.15 },
};
export class Field {
  constructor(eng, water) { this.w = water; this.L = []; this.m = {}; for (const [k, o] of Object.entries(KIND)) if (G[k]) { this.m[k] = new Many(k, o.n); eng.scene.add(this.m[k].m); } this.t = 0; }
  add(k, lane, z, o = {}) { const K = KIND[k]; const i = { k, x: o.x ?? (lane - 1) * LANE, y: (o.y ?? 0) + K.y, z, K, t: Math.random() * 6, pop: 0, ...o.extra }; this.L.push(i); return i; }
  clear() { this.L.length = 0; for (const m of Object.values(this.m)) { m.begin(); m.end(); } }
  clearFrom(z) { this.L = this.L.filter(i => i.z > z); }
  // 밧줄: 막을 레인들(붙어 있으면 이어진다)
  rope(lanes, z) { for (const l of lanes) for (const d of [-.5, .5]) this.add('rope', l, z, { x: (l - 1) * LANE + d * .75 + (d > 0 ? 0 : 0) }); }
  update(dt, sw, cam, cb) {
    this.t += dt; for (const m of Object.values(this.m)) m.begin(); const magnet = sw.boost > .3 || sw.magnet;
    for (const i of this.L) { const K = i.K; i.t += dt; i.pop = Math.min(1, i.pop + dt * 2.4); const dz = i.z - sw.z, dx = i.x - sw.x; if (i.fly) { i.fly += dt; i.x += (sw.x - i.x) * Math.min(1, dt * 14); i.y += (sw.y + 1.1 - i.y) * Math.min(1, dt * 10); i.z += (sw.z - .4 - i.z) * Math.min(1, dt * 16); if (i.fly > 1.22) i.gone = 1; }
      else if (K.get) { if (magnet && dz > -7 && dz < 1 && Math.abs(dx) < 3.4) { i.x -= dx * Math.min(1, dt * 7); i.y += (sw.y + .25 - i.y) * Math.min(1, dt * 7); } if (Math.abs(dz) < K.r && Math.abs(dx) < K.w && Math.abs(i.y - sw.y - .15) < .75) { i.fly = 1; cb.get(i); } }
      else if (!i.hit && Math.abs(dz) < K.r + .35 && Math.abs(dx) < K.w + .22) { if (K.use) { if (sw.y > -.3 && sw.y < .5) { i.hit = 1; cb.use(i); } } else if (sw.y < K.top && sw.y > K.low) { i.hit = 1; i.kx = (Math.random() - .5) * 5; i.ky = 4 + Math.random() * 2; cb.hit(i); } else i.near = 1; } else if (i.near && dz > .8 && !i.told) { i.told = 1; cb.clear?.(i); }
      if (i.hit && !K.use && i.k !== 'hurdle') { i.x += i.kx * dt; i.ky -= 12 * dt; i.y += i.ky * dt; i.z -= 7 * dt; i.rz = (i.rz || 0) + dt * 7; if (i.y < -1.4) i.gone = 1; }
      if (i.z > cam.position.z + 1 || i.gone) { i.gone = 1; continue; } const b = K.bob ? this.w.height(i.x, i.z) + Math.sin(i.t * 1.8) * .03 : K.get ? Math.sin(i.t * 2.4) * .05 : this.w.height(i.x, i.z) * .8, e = i.pop, s = K.s * (e < 1 ? 1 + 2.2 * (e - 1) ** 3 + 1.2 * (e - 1) ** 2 : 1) * (i.fly ? Math.max(.1, 1 - (i.fly - 1) * 9) : 1); this.m[i.k].put(i.x, i.y + b, i.z, i.rx || 0, K.spin ? i.t * K.spin : (i.ry || 0) + (K.bob ? Math.sin(i.t * .9) * .25 : 0), (i.rz || 0) + (K.bob ? Math.sin(i.t * 1.4) * .07 : 0), s * (i.sc || 1)); }
    if (this.L.length && this.L.some(i => i.gone)) this.L = this.L.filter(i => !i.gone); for (const m of Object.values(this.m)) m.end();
  }
}
