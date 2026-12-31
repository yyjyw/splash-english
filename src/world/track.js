// 끝없이 이어지는 물길: 40 m 토막을 앞에 깔고 지나간 것은 거둔다
import * as T from 'three';
import { straight, sky } from './pool.js';
import { loadPiece, piece } from './scenery.js';
import { U } from '../gfx/engine.js';
import { lands } from './lands.js';
const L = 40;
export class Track {
  constructor(eng) { this.e = eng; this.g = new T.Group(); eng.scene.add(this.sky = sky(), this.g, this.pool = straight(200)); this.plan = lands('school'); this.live = new Map(); this.free = {}; this.geo = {}; this.cross = []; this.ahead = 3; this.near = 34; this.turn = 0; this.want = 0; this.seed = 0; }
  // 쓸 토막들을 미리 받는다
  async load(names, cross = []) { await Promise.all([...new Set(names.flatMap(([l, r]) => [l + '_l', r + '_r'])), ...new Set(cross.map(c => 'x_' + c))].map(async n => { this.geo[n] = await loadPiece(n); })); }
  // plan: [[왼쪽, 오른쪽], …] 을 되풀이. cross: [[거리, 이름], …]
  set(plan, cross = []) { this.clear(); this.plan = plan; this.cross = cross.map(([d, n]) => ({ d, n, m: null })); }
  // 바닥 타일의 색과 무늬
  paint([a, b, l], tile = 0) { const u = this.pool.userData.mat.uniforms; u.uA.value.set(...a); u.uB.value.set(...b); u.uLine.value.set(...l); u.uTile.value = tile; }
  clear() { for (const m of this.live.values()) this.g.remove(...m); this.live.clear(); for (const c of this.cross) if (c.m) this.g.remove(c.m); this.cross = []; }
  get(n) { const f = this.free[n] || (this.free[n] = []); return f.pop() || Object.assign(piece(this.geo[n]), { key: n }); }
  update(z, v, dt) {
    const i = Math.floor((-z - 8) / L); for (let j = i; j <= i + this.ahead; j++) if (!this.live.has(j)) { const p = this.plan[((j % this.plan.length) + this.plan.length) % this.plan.length], l = this.get(p[0] + '_l'), r = this.get(p[1] + '_r'); l.position.z = -j * L + 14; r.position.z = -j * L; this.g.add(l, r); this.live.set(j, [l, r]); }
    const near = this.e.tier < 2 ? 15 : this.e.tier < 3 ? Math.min(22, this.near) : this.near; for (const [j, m] of this.live) { const d = j * L + z; for (const q of m) q.lod(d + (q === m[0] ? -14 : 0) > near); }
    for (const [j, m] of this.live) if (j < i || j > i + this.ahead) { for (const q of m) { this.g.remove(q); this.free[q.key].push(q); } this.live.delete(j); }
    for (const c of this.cross) { const on = -z > c.d - 105 && -z < c.d + 14; if (on && !c.m) { c.m = this.get('x_' + c.n); c.m.position.z = -c.d; this.g.add(c.m); } else if (!on && c.m) { this.g.remove(c.m); this.free[c.m.key].push(c.m); c.m = null; } c.m?.lod(c.d + z > 60); }
    this.pool.position.z = Math.round(z); const w = Math.sin(-z * .013 + this.seed) * .00062 * this.want; U.uBend.value.x += (w - U.uBend.value.x) * Math.min(1, dt * .8); this.turn += U.uBend.value.x * v * dt * .36; this.sky.material.uniforms.uTurn.value = this.turn; this.moods?.aim();
  }
}
