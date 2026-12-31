// 단계 지도: 장난감 같은 섬 하나. 땅과 열 마을은 tools/art/island.py 가 구워 둔 토막 일곱 개이고, 메달 표지·친구·길 점·구름·열기구는 여기서 움직인다
import * as T from 'three';
import { U } from '../gfx/engine.js';
import { toy } from '../gfx/toy.js';
import { thing, bundle, Flock } from '../world/things.js';
import { loadPiece, piece } from '../world/scenery.js';
import { W } from '../world/static.js';
import { HALF } from '../world/pool.js';
import { tex } from '../cast/actor.js';
import { Puffs, Halo, Rainbow } from './mapfx.js';
import R from './route.json';
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), sm = t => t * t * (3 - 2 * t), PN = 7;
export const nodeX = i => R.node[i][0], nodeZ = i => R.node[i][1];
// ── 물길: 남쪽 바다에서 북쪽까지 따라가는 줄. along(처음부터의 길이) → [x, z, 가는 쪽 x, z] ──
const P = R.path, LEN = [0]; for (let i = 1; i < P.length; i++) LEN.push(LEN[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
const h1 = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const along = s => { s = cl(s, 0, LEN[LEN.length - 1] - .001); let a = 0, b = LEN.length - 1; while (b - a > 1) { const m = (a + b) >> 1; LEN[m] <= s ? a = m : b = m; } const k = (s - LEN[a]) / (LEN[b] - LEN[a]), dx = P[b][0] - P[a][0], dz = P[b][1] - P[a][1], l = Math.hypot(dx, dz); return [P[a][0] + dx * k, P[a][1] + dz * k, dx / l, dz / l]; };
const NS = R.node.map(([x, z]) => { let m = 1e9, r = 0; P.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - z); if (d < m) { m = d; r = LEN[i]; } }); return r; });
const v = new T.Vector3(), M = new T.Matrix4(), M2 = new T.Matrix4(), TM = new T.Matrix4(), Q = new T.Quaternion(), Q2 = new T.Quaternion(), v2 = new T.Vector3(), EU = new T.Euler(), S3 = new T.Vector3(), hex = h => new T.Color(h), put = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => M.compose(v.set(x, y, z), Q.setFromEuler(EU.set(rx, ry, rz)), S3.setScalar(s));
// 메달 빛깔: [테두리, 판, 튜브]. 잠김 · 새 단계 · 동 · 은 · 금 · 다음 월드
const LOOK = [['#7f9fc4', '#a9c4de', '#a9c6e6'], ['#ff4f45', '#ffc12e', '#ffffff'], ['#b8622c', '#f2a468', '#ffffff'], ['#8fa6bf', '#e4eef8', '#ffffff'], ['#f09a00', '#ffdd45', '#ffffff'], ['#7a52e8', '#b89bff', '#dcccff']].map(a => a.map(hex)), DIM = new T.Color(.10, .33, 14), GO = hex('#ffcb2e'), PALE = hex('#dff1ff'), WHITE = hex('#ffffff'), CLOUD = [[-.92, .22, .55, 1.75, 0, 1], [.95, .18, .62, 1.65, 1, -1], [.05, .02, .98, 1.55, 3, 1], [-.45, .75, -.75, 1.5, 2, 1], [.65, .70, -.70, 1.45, 3, -1]];
const up = V => V.port ? 2.35 : 1.80;      // 다음 월드의 물음표는 구름을 타고 폭포 앞에 떠 있다
const STARS = [[-.60, .92, .15, .62], [0, 1.12, .17, .78], [.60, .92, .15, .62]];
export class StageMap {
  constructor(w) {
    Object.assign(this, w); this.g = new T.Group(); this.g.visible = false; this.eng.scene.add(this.g); this.fx = new T.Group(); this.fx.visible = false; this.eng.over.add(this.fx); this.N = []; this.wn = 1; this.lg = {}; this.z = 0; this.v = 0; this.t = 0; this.on = false; this.L = []; this.fk = 0; this.ft = 0; this.fi = 0;
    this.dots = new T.InstancedMesh(new T.SphereGeometry(.115, 10, 7), toy({ gloss: .7, rough: .25, rim: .5 }), 110); this.dots.frustumCulled = false; this.dots.layers.enable(1); this.g.add(this.dots);
  }
  // 섬 토막과 표지 모델 받기(한 번만)
  // 월드마다 섬이 다르다: 월드 1 은 map0~6, 월드 2 는 map0b~6b, 월드 3 은 map0c~6c
  land(wn) { return this.lg[wn] || (this.lg[wn] = Promise.all(Array.from({ length: PN }, (_, j) => loadPiece('map' + j + ['', '', 'b', 'c', 'd', 'e', 'f'][wn]))).then(P => P.forEach((g, j) => { const m = piece(g); m.j = j; m.wn = wn; m.visible = false; this.L.push(m); this.g.add(m); })).catch(e => { this.lg[wn] = null; throw e; })); }
  load(wn = this.wn) { return Promise.all([this.base(), this.land(wn)]).then(() => { this.wn = wn; if (this.dome) this.dome.visible = this.bow.m.visible = wn === 1; }); }
  base() {
    return this.got || (this.got = Promise.all([bundle('assets/world/marks.bin'), tex('assets/tex/puff.webp')]).then(([, puff]) => {
      puff.generateMipmaps = true; puff.minFilter = T.LinearMipmapLinearFilter; puff.premultiplyAlpha = false; puff.needsUpdate = true;
      this.K = { ring: new Flock('float', 12), rim: new Flock('mrim', 12), face: new Flock('mface', 12), star: new Flock('mstar', 36), lock: new Flock('mlock', 12), crown: new Flock('mcrown', 12) }; for (const c of '0123456789q') this.K['n' + c] = new Flock('n' + c, 3); for (const k of Object.values(this.K)) this.g.add(k.m);
      this.puffs = new Puffs(puff, 90); this.halo = new Halo(); this.bow = new Rainbow(); this.bow.m.position.set(.4, 4.6, -99); const [dx, dy, dz, dr] = R.dome; this.dome = thing('bubble', { bubble: true, tint: [.72, .95, 1.05], alpha: .85 }); this.dome.position.set(dx, dy, dz); this.dome.scale.setScalar(dr * 2); this.dome.renderOrder = 4; this.fx.add(this.puffs.m, this.halo.m, this.bow.m, this.dome);
      this.air = [thing('ball0'), thing('ball1')]; this.g.add(...this.air); this.gulls = Array.from({ length: 4 }, (_, i) => { const g = new T.Group(), b = thing('gull', { flat: 1 }), l = thing('wing', { two: true, flat: 1 }), r = thing('wing', { two: true, flat: 1 }); r.scale.x = -1; g.add(b, l, r); g.scale.setScalar(.62); this.g.add(g); return { g, l, r, i }; }); this.fish = thing('dolphin'); this.fish.scale.setScalar(.62); this.fish.visible = false; this.g.add(this.fish); this.fs = { t: 2 };
    }).catch(e => { this.got = null; throw e; }));
  }
  node(i) { return this.N[i] || (this.N[i] = { x: nodeX(i), z: nodeZ(i), i, pop: 0, ph: i * 1.7, open: null, spin: 0, burst: 0 }); }
  // info: { stages: [{ n, open, stars: [동, 은, 금] }], cur }
  show(info) {
    this.info = info; info.stages.forEach((s, i) => this.set(this.node(i), s)); this.set(this.node(info.stages.length), { n: '?', open: false, stars: [], more: 1 });
    this.D = []; for (let i = 0; i < info.stages.length; i++) { const a = NS[i] + R.pool[i] + .22, b = NS[i + 1] - R.pool[i + 1] - .22, n = Math.max(1, Math.round((b - a) / .66)); for (let j = 0; j <= n; j++) { const s = a + (b - a) * j / n, p = along(s); this.D.push([p[0], p[1], info.stages[i + 1]?.open ? 1 : 0, s]); } } this.D.forEach((d, k) => this.dots.setColorAt(k, d[2] ? GO : PALE)); this.dots.count = this.D.length; this.dots.instanceColor.needsUpdate = true;
  }
  set(n, s) { const best = s.stars.reduce((a, v, i) => v > 0 ? i : a, -1), was = n.open; n.s = s; n.best = best; n.look = LOOK[s.more ? 5 : s.open ? best + 2 : 0]; n.open = s.open; n.stars = best < 0 ? 0 : s.stars[best]; n.crown = (s.stars[2] || 0) === 3; if (was === false && s.open) { n.spin = 1; n.burst = .001; } else if (!s.open) n.burst = 0; else if (was === null) n.burst = 1; n.text = s.more ? 'q' : String(s.n); }
  // 눈의 자리: 가운데까지의 거리, 내려다보는 기울기, 땅이 둥글게 내려앉는 만큼을 정해 지평선이 화면 위쪽에 얇게 걸리게 한다
  view() {
    const E = this.eng, k = E.w + 'x' + E.h; if (this.vk === k) return this.V; this.vk = k; const port = E.w < E.h, asp = E.w / E.h, fov = port ? 40 : 34, p = (port ? 40 : 38) * Math.PI / 180, half = Math.tan(fov * Math.PI / 360), t = Math.tan(p), c = Math.cos(p), D = port ? cl(5.7 / (half * asp), 27, 38) : 20, want = half * (port ? .70 : .74), hi = B => c * (D * t - B * (D - 7) ** 2);
    const top = B => { let m = -9; for (let d = 12; d < 260; d *= 1.02) m = Math.max(m, t - hi(B) / (d * c) - B * (d - 7) ** 2 / d); return m; }; let a = .0002, b = .03; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (top(m) > want) a = m; else b = m; } const H = hi(a); const lift = Math.sin(p - Math.atan(want)); return this.V = { port, fov, p, half, D, B: a, H, back: D / c - H * t, lift, zoom: .30 / (lift - Math.sin(p - Math.atan(half))) };
  }
  open(cur, hero) {
    const tr = this.track, wt = this.water, u = wt.uni, sk = tr.sky.material.uniforms; this.on = true; this.g.visible = this.fx.visible = true; this.v = 0; this.cur = cur; this.fk = this.ft = 0; tr.g.visible = tr.pool.visible = false; tr.want = 0; this.old = { bend: U.uBend.value.clone(), sh: this.eng.shSize, sw: wt.uSwell.value, fk: U.uFogK.value, lamp: W.uLamp.value, scat: u.uScat.value.clone(), abs: u.uAbs.value.clone() }; this.eng.shSize = 12; this.vk = ''; const V = this.view(); U.uBend.value.set(0, V.B); U.uFogK.value = .0028; W.uLamp.value = .4; wt.half(60); wt.uSwell.value = .022; wt.dz = 9; u.uEdge.value = .13; u.uSurf.value = 1; u.uLace.value = 0; u.uScat.value.set(.012, .40, .60); u.uAbs.value.set(1.15, .22, .115); sk.uLift.value = V.lift; sk.uZoom.value = V.zoom; this.motes?.set('');
    for (const n of this.N) n.pop = 0; this.friends.clear(); if (hero) { const [x, z] = this.park(cur); this.h = this.friends.make({ c: hero, ride: 'ring2', pose: 'float', mood: 'happy', sc: 1.3 }, x, z); this.h.ry = x < nodeX(cur) ? .4 : -.4; } this.extras(); this.z = this.zt = cl(this.aim(cur), ...this.lim2); this.update(0); this.p?.copy(this.pt);
  }
  aim(i) { return nodeZ(i) - (this.V.port ? 1.2 : 1.8); }
  // 주인공이 떠 있는 자리: 표지 바로 앞 물길
  side(i) { return i % 2 ? -1 : 1; }
  at_(s, off = 0) { const p = along(s); return [p[0] - p[3] * off, p[1] + p[2] * off, p[2], p[3]]; }
  park(i) { const p = this.at_(NS[i] - 1.72, this.side(i) * .12); return [p[0], p[1]]; }
  extras() { const D = this.friends.data || {}, L = [['bean', 'duck', 'sit', 1], ['dad', 'flamingo', 'sit', 3], ['miso', 'ring', 'float', 6], ['max', 'ring', 'float', 8]]; for (const [c, ride, pose, i] of L) if (D[c] && c !== this.h?.s.c) { const p = this.at_(NS[i] + 3.3, .30 * this.side(i)), f = this.friends.make({ c, ride, pose, mood: c === 'max' ? 'smug' : 'happy', sc: c === 'dad' ? .8 : .95 }, p[0], p[1]); f.ry = -this.side(i) * .35; } }
  close() {
    const o = this.old, wt = this.water, tr = this.track, u = wt.uni, sk = tr.sky.material.uniforms; this.on = false; this.g.visible = this.fx.visible = false; this.friends.clear(); this.h = null; this.tr = null; if (o) { U.uBend.value.copy(o.bend); this.eng.shSize = o.sh; wt.uSwell.value = o.sw; U.uFogK.value = o.fk; W.uLamp.value = o.lamp; u.uScat.value.copy(o.scat); u.uAbs.value.copy(o.abs); } wt.half(HALF); wt.dz = 0; u.uEdge.value = .34; u.uSurf.value = 0; u.uLace.value = 1; sk.uLift.value = .07; sk.uZoom.value = 1; tr.g.visible = tr.pool.visible = true; tr.want = 1;
  }
  // 주인공이 물길을 따라 다음 단계로 헤엄쳐 간다
  go(i, done) { this.tr = { a: NS[this.cur] - 1.72, b: NS[i] - 1.72, k: this.cur, t: 0, done }; this.cur = i; }
  // 단계 카드가 열리면 그 마을로 다가간다. 카드에 가리지 않는 쪽(세로로 들면 위, 눕히면 왼쪽)의 가운데에 표지가 오게 한다. null 이면 돌아온다
  focus(i, ox, oy) { this.ft = i === null ? 0 : 1; if (i !== null) { this.ox = ox; this.oy = oy; this.fi = i; this.v = 0; this.zt = cl(this.aim(i), ...this.lim2); } }
  near(V, c) {
    const n = this.node(this.fi), ox = this.ox ?? (V.port ? 0 : -.52), oy = this.oy ?? (V.port ? .47 : .06), look = V.port ? .80 : .66, D = V.port ? cl(3.75 / (V.half * c.aspect), 17, 27) : 14.5, ry = Math.sin(this.t * .32) * .07, dep = D / Math.hypot(1, ox * V.half * c.aspect, oy * V.half);
    Q2.setFromEuler(EU.set(-(look + Math.atan(oy * V.half)), ry, 0, 'YXZ')); v2.set(ox * V.half * c.aspect, oy * V.half, -1).normalize().applyQuaternion(Q2); return v2.multiplyScalar(-D).add(S3.set(n.x, .95 - V.B * Math.max(0, dep - 7) ** 2, n.z - .3));
  }
  get lim() { return [nodeZ(0) - 1, nodeZ(this.info.stages.length) + 1.2]; }
  get lim2() { const [a, b] = this.lim; return [b, a]; }
  drag(px) { const k = this.V.D * 2 * this.V.half / this.eng.h / Math.sin(this.V.p); this.zt = cl(this.zt - px * k, ...this.lim2); this.v = -px * k; this.held = 1; }
  drop() { this.held = 0; }
  scroll(dz) { this.zt = cl(this.zt + dz, ...this.lim2); }
  // 땅이 둥글게 내려앉은 것까지 셈해서 화면의 자리를 찾는다
  screen(x, y, z) { const c = this.eng.cam; v.set(x, y, z).applyMatrix4(c.matrixWorldInverse); const d = Math.max(0, -v.z - 7); v.y -= U.uBend.value.y * d * d; const f = -v.z * this.V.half; return [(v.x / (f * c.aspect) + 1) / 2 * this.eng.w, (1 - v.y / f) / 2 * this.eng.h, -v.z]; }
  project(n) { return this.screen(n.x, .85 + (n.s?.more ? up(this.V) : 0), n.z); }
  at(x, y) { let b = null, m = 1e9; for (const n of this.N) { const [a, c, d] = this.project(n); if (d < 5 || d > 70) continue; const e = Math.hypot(a - x, c - y); if (e < m) { m = e; b = n; } } return m < Math.max(46, Math.min(this.eng.w, this.eng.h) * .13) ? b : null; }
  update(dt) {
    this.t += dt; const E = this.eng, V = this.view(), c = E.cam; U.uBend.value.set(0, V.B); if (!this.held && Math.abs(this.v) > .001) { this.v *= Math.exp(-dt * 4); this.zt = cl(this.zt + this.v * dt * 45, ...this.lim2); } this.z = damp(this.z, this.zt, 9, dt);
    const lz = this.z, lx = along(NS[0] + (nodeZ(0) - lz) * 1.06)[0] * .3; (this.pt || (this.pt = new T.Vector3())).set(lx, V.H, lz + V.back); c.position.copy(this.pt); c.up.set(0, 1, 0); c.rotation.set(-V.p, 0, 0); this.fk = Math.abs(this.ft - this.fk) < .002 ? this.ft : damp(this.fk, this.ft, 5, dt); if (this.fk > 0) { const k = sm(this.fk); c.position.lerp(this.near(V, c), k); c.quaternion.slerp(Q2, k); } if (c.fov !== V.fov) { c.fov = V.fov; c.updateProjectionMatrix(); } c.updateMatrixWorld();
    for (const m of this.L) { const a = 8 - 16 * m.j, d = lz - a; m.visible = m.wn === this.wn && a - 16 < c.position.z - 2; m.lod(d > (E.tier < 2 ? 14 : 30)); }
    this.D?.forEach((d, i) => { const k = Math.max(0, Math.sin(this.t * 3 - d[3] * .9)) ** 6, near = this.h ? Math.hypot(d[0] - this.h.x, d[1] - this.h.z) < .7 : 0, s = near ? .01 : 1 + k * .45 * d[2]; this.dots.setMatrixAt(i, M.makeScale(s, s, s).setPosition(d[0], .03 + k * .10 * d[2], d[1])); }); this.dots.instanceMatrix.needsUpdate = true;
    this.marks(dt, lz, V); this.sky(dt, lz, V);
    if (this.tr && this.h) { const q = this.tr, f = this.h; q.t += dt / 2.6; const e = Math.min(1, q.t), s = q.a + (q.b - q.a) * sm(e), d = s - NS[q.k], p = this.at_(s, this.side(q.k) * (.12 + 1.02 * Math.exp(-d * d / 1.1))), dx = p[0] - f.x, dz = p[1] - f.z, w = sm(cl(Math.min(e, 1 - e) * 6, 0, 1)); f.x = p[0]; f.z = p[1]; f.ry = w * (Math.abs(dx) + Math.abs(dz) > 1e-4 ? Math.atan2(dx, dz) : 0); if (Math.random() < dt * 34) { this.water.poke(f.x, f.z + .3, .3, .08, .7); this.bits.splash(f.x, f.z + .3, 4, .6); } this.zt = cl(f.z - 2, ...this.lim2); if (e >= 1) { this.tr = null; f.ry = f.x < nodeX(this.cur) ? .4 : -.4; q.done?.(); } }
    this.friends.update(dt, c); this.track.sky.material.uniforms.uTurn.value = this.track.turn; E.lens = [c.position.distanceTo(E.focus), 16, 40, .7, 99]; E.focus.set(lx, 0, lz + 4); E.boost = 0; this.onCheer?.(.3);
  }
  // 메달 표지: 튜브 위에 비스듬히 선 메달. 별은 위쪽 가장자리에 얹힌다
  marks(dt, lz, V) {
    const K = this.K, F = this.puffs; for (const k in K) K[k].begin(); F.begin(); this.halo.m.visible = false;
    for (const n of this.N) {
      if (!(n.z < this.eng.cam.position.z - 3 && n.z > lz - 64)) continue; n.pop = Math.min(1, n.pop + dt * 2.2); n.spin = Math.max(0, n.spin - dt * .9); if (n.burst > 0 && n.burst < 1) n.burst = Math.min(1, n.burst + dt * 1.15);
      const e = n.pop, pop = Math.max(.01, 1 + 2.2 * (e - 1) ** 3 + 1.2 * (e - 1) ** 2), cur = n.i === this.cur && !this.tr, y = n.s.more ? up(V) + Math.sin(this.t * 1.1) * .10 : (this.water.on ? this.water.height(n.x, n.z) : 0) + Math.sin(this.t * 1.5 + n.ph) * .02, s = 1.06 * pop * (cur ? 1.05 + .03 * Math.sin(this.t * 4.6) : 1) * (n.s.more ? 1.12 : 1), sp = n.spin * n.spin * Math.PI * 4, hop = cur ? .10 * Math.abs(Math.sin(this.t * 2.3)) : Math.sin(n.spin * Math.PI) * .7;
      if (!n.s.more) K.ring.put(put(n.x, y + .03, n.z, 0, Math.sin(this.t * .6 + n.ph) * .3, 0, 1.46 * s), n.look[2]); TM.copy(put(n.x, y + .80 * s + hop, n.z, -.64, sp, 0, s)); K.rim.put(TM, n.look[0]); K.face.put(TM, n.look[1]); const add = (k, m, c) => K[k].put(M2.multiplyMatrices(TM, m), c);
      if (n.open || n.s.more) { const L = [...n.text], z = L.length > 1 ? .92 : 1.18; L.forEach((c, i) => add('n' + c, put((i - (L.length - 1) / 2) * .50, -.03, .10, 0, 0, 0, z))); } else add('lock', put(0, -.02, .08, 0, 0, 0, 1.12));
      if (n.open && n.best >= 0) STARS.forEach(([a, b, c, z], i) => add('star', put(a, b, c, 0, 0, -a * .55, z * (1 + .06 * Math.sin(this.t * 3 + i + n.ph))), i < n.stars ? WHITE : DIM)); if (n.crown) add('crown', put(0, 1.44, .06, .25, Math.sin(this.t * 1.4) * .3, 0, .80));
      if (cur) { this.halo.m.visible = true; this.halo.m.position.set(n.x, .05, n.z); }
      if (n.burst < 1) { const b = n.burst, o = 1 - (1 - b) ** 3; for (const [i, [cx, cy, cz, cs, tile, fl]] of CLOUD.entries()) F.put(n.x + cx * s * (1 + o * 1.5) + Math.sin(this.t * .7 + n.ph + i * 2) * .05, y + .28 + cy * s + o * .5, n.z + cz * s * (1 + o * .9), cs * s * (1 + o * .7), tile, .97 * (1 - b) ** 1.3 * Math.min(1, e * 2), fl); }
    } for (const k in K) K[k].end();
  }
  // 하늘에 떠다니는 것들: 양옆의 구름, 다음 월드를 덮은 구름 바다, 열기구, 갈매기, 돌고래
  sky(dt, lz, V) {
    const F = this.puffs, t = this.t, w = V.port ? 0 : 2.4; for (let i = 0; i < 16; i++) { const g = i % 2 ? 1 : -1, z = -2 - i * 6.1 - 4 * h1(i), x = g * (7.6 + w + 2.2 * h1(i + 20) + Math.sin(t * .05 + i * 1.7) * 1.1), y = 2.2 + 2.4 * h1(i + 40); if (z < this.eng.cam.position.z - 8) F.put(x, y, z, 2.6 + 1.7 * h1(i + 60), i % 4, .94, i % 3 ? 1 : -1); }
    for (let i = 0; i < 15; i++) { const k = i % 5, r = i / 5 | 0; F.put((k - 2) * 3.5 + (r % 2) * 1.6 + Math.sin(t * .11 + i) * .35, .55 + r * .75, -90.6 - r * 1.9 + (Math.abs(k - 2) * .9), 4.3 + 1.2 * h1(i + 9), (i * 7) % 4, .96, i % 2 ? 1 : -1); } F.end();
    this.air.forEach((m, i) => { m.position.set(i ? 6.6 + Math.sin(t * .13) * .9 : -6.7 + Math.sin(t * .11 + 2) * .8, 4.4 + i * .9 + Math.sin(t * .5 + i * 2) * .25, i ? -45 : -22); m.rotation.y = t * .12 + i; m.scale.setScalar(.66); });
    for (const u of this.gulls) { const a = t * (.30 + u.i * .03) + u.i * 1.7, r = 3.4 + u.i * .7, k = Math.max(0, Math.sin(t * .8 + u.i * 2)), f = Math.sin(t * 9 + u.i) * .5 * k + .14; u.g.position.set((V.port ? 1.6 : 4) * (u.i % 2 ? 1 : -1) + Math.cos(a) * r, 3.6 + u.i * .35 + Math.sin(t * .9 + u.i) * .25, lz - 5 - u.i * 2.4 + Math.sin(a) * r * .7); u.g.rotation.set(0, -a, -.28); u.l.rotation.z = f; u.r.rotation.z = -f; }
    const q = this.fs, f = this.fish; q.t -= dt; if (q.t <= 0) { const g = Math.random() < .5 ? -1 : 1; Object.assign(q, { t: 5 + Math.random() * 5, go: 0, g, x: g * (V.port ? 8.2 : 9.4 + Math.random() * 1.6), z: lz - 2 - Math.random() * (V.port ? 22 : 9) }); this.dive(q.x, q.z); }
    if (q.go !== undefined) { q.go += dt / 1.25; const k = q.go; f.visible = k < 1; if (f.visible) { const z = q.z - k * 2.6; f.position.set(q.x, -.45 + 1.75 * Math.sin(Math.PI * k), z); f.rotation.set(1.15 * Math.cos(Math.PI * k), Math.PI, 0); } else { this.dive(q.x, q.z - 2.6); q.go = undefined; } }
  }
  dive(x, z) { this.water.poke(x, z, .6, .12, .9); this.bits.splash(x, z, 10, .9); }
}
