// 이야기 무대: 물 위의 나무 무대에 등장인물을 세우고, 말하고 걷고 넘어지고 빠지는 짧은 장면을 돌린다
import * as T from 'three';
import { thing } from '../world/things.js';
import { faceLight } from '../gfx/engine.js';
import { picMesh } from './friends.js';
import { PIC } from '../english/pics.js';
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), TOP = .385, words = s => s.split(/\s+/).length, ez = t => t * t * (3 - 2 * t);
// 날개 치는 갈매기
const bird = () => { const g = new T.Group(), L = thing('wing', { two: true }), R = thing('wing', { two: true }); R.scale.x = -1; g.add(thing('gull'), L, R); g.flap = t => { const f = Math.sin(t * 13) * .62 + .12; L.rotation.z = f; R.rotation.z = -f; }; return g; };
export class Theater {
  constructor(w) { Object.assign(this, w); this.on = false; this.A = {}; this.P = {}; this.t = 0; this.p = new T.Vector3(); this.l = new T.Vector3(); this.p0 = new T.Vector3(); this.l0 = new T.Vector3(); this.p1 = new T.Vector3(); this.l1 = new T.Vector3(); this.f0 = this.f1 = this.fov = 45; this.ck = 1; this.cT = 1; this.v = new T.Vector3(); }
  get port() { return cl((1.25 - this.eng.w / this.eng.h) / .7, 0, 1); }
  get kx() { return 1 - .34 * this.port; }
  open(z = 0, dock = true) { this.on = true; this.z = z; if (!this.dock) { this.dock = thing('dock'); this.eng.scene.add(this.dock); } this.dock.visible = dock; this.dock.position.set(0, 0, z); this.shSize = this.eng.shSize; this.eng.shSize = 6; faceLight(1); }
  close() { for (const n of Object.keys(this.A)) this.drop(n); for (const k of Object.keys(this.P)) this.unprop(k); if (this.dock) this.dock.visible = false; this.g = null; if (this.on) faceLight(0); this.on = false; if (this.shSize) this.eng.shSize = this.shSize; this.ui.sub(null); }
  // 장면 시작. s 는 줄 목록 [[말하는 이, 말, {…}], …] 이거나 직접 쓴 함수
  run(s, end) { this.end = end; this.skipNow = false; this.g = typeof s === 'function' ? s(this) : this.lines(s); }
  skip() { if (!this.g) return; this.g = null; this.audio.hush(); this.ui.sub(null); const e = this.end; this.end = null; e?.(); }
  tap() { this.tapped = true; }
  // ── 무대에 세우기 ──
  cast(o) { for (const [n, [x, z, q = {}]] of Object.entries(o)) this.enter(n, x, z, q); }
  enter(n, x, z, q = {}) { let c = this.A[n]; if (!c) { const a = this.friends.actor(n); this.eng.scene.add(a.root); c = this.A[n] = { a, n }; } Object.assign(c, { x: x * this.kx, z, y: q.y || 0, ry: q.ry || 0, st: q.st || 'stand', vy: 0, vx: 0, vz: 0, tilt: 0 }); c.a.root.visible = true; c.a.play(q.pose || 'idle', q.rate || 4.5, .01).mood(q.mood || 'normal'); c.base = q.pose || 'idle'; c.a.wantGog(q.gog === undefined ? 'up' : q.gog); if (q.cap) c.a.cap(q.cap); if (q.hold) this.hold(n, q.hold); c.a.root.rotation.y = Math.PI + c.ry; return c; }
  drop(n) { const c = this.A[n]; if (!c) return; this.hold(n, null); this.eng.scene.remove(c.a.root); this.friends.free[n].push(c.a); delete this.A[n]; }
  // 손에 들리기: 그림 카드이거나 심판의 카드(cardy·cardr)
  hold(n, what) { const c = this.A[n], k = what === 'cardy' || what === 'cardr'; if (c.h) { this.eng.scene.remove(c.h); c.h = null; } if (what) { c.h = k ? thing(what, { plain: .9 }) : picMesh(PIC[what], .5 * c.a.size); c.h.solid = k; this.eng.scene.add(c.h); } }
  prop(k, name, x, y, z, ry = 0, s = 1) { this.unprop(k); const pic = !!PIC[name] && !['banana', 'ball'].includes(name), m = pic ? picMesh(PIC[name], .5) : name === 'gull' ? bird() : thing(name, { two: name === 'shade' }); m.isPic = pic; m.tumble = name === 'banana' || name === 'ball'; m.position.set(x * this.kx, TOP + y, this.z + z); m.rotation.y = ry; m.scale.setScalar(s); this.eng.scene.add(m); return this.P[k] = m; }
  unprop(k) { if (this.P[k]) { this.eng.scene.remove(this.P[k]); this.P[k].traverse(o => o.material?.dispose()); delete this.P[k]; } }
  // ── 몸짓 ──
  pose(n, p, rate = 4.5, mix = .2) { const c = this.A[n]; c.a.play(p, rate, mix); c.base = p; return this; }
  mood(n, m) { this.A[n].a.mood(m); return this; }
  face(n, to) { const c = this.A[n], q = this.A[to]; c.ry = typeof to === 'number' ? to : cl(Math.atan2(q.x - c.x, q.z - c.z), -1.25, 1.25); return this; }
  *wait(s) { let t = 0; while (t < s) t += yield; }
  *walk(n, x, z, sec = 1.2, back) { const c = this.A[n], x0 = c.x, z0 = c.z, x1 = x * this.kx, p = c.base; c.ry = Math.atan2(x1 - x0, z - z0) + (back ? Math.PI : 0); if (c.ry > Math.PI) c.ry -= 2 * Math.PI; c.a.play('walk', Math.min(9.5, 9 / Math.max(.6, sec) * Math.hypot(x1 - x0, z - z0) * .9 + 3), .22); let t = 0; while (t < sec) { const k = t / sec; c.x = x0 + (x1 - x0) * k; c.z = z0 + (z - z0) * k; t += yield; } c.x = x1; c.z = z; c.ry = 0; c.a.play(p === 'walk' ? 'idle' : p, 4.5, .2); }
  // 제자리 뛰기, 물에 뛰어들기, 물에서 떠 있기·가라앉기
  *hop(n, h = 2.4) { const c = this.A[n]; c.st = 'hop'; c.vy = h; this.audio.sfx('hop'); while (c.st === 'hop') yield; }
  *leapIn(n, x = null, z = 2.75, vy = 3.6, sink = false) { const c = this.A[n], T0 = (vy + Math.sqrt(vy * vy + 2 * 10 * (TOP + .2))) / 10; c.st = 'air'; c.vy = vy; c.vx = ((x === null ? c.x / this.kx : x) * this.kx - c.x) / T0; c.vz = (z - c.z) / T0; c.sinks = sink; this.audio.sfx('leap'); while (c.st === 'air') yield; }
  *fly(k, x, y, z, sec = .8, arc = 1) { const m = this.P[k], a = m.position.clone(), b = new T.Vector3(x * this.kx, TOP + y, this.z + z); let t = 0; while (t < sec) { const q = t / sec; m.position.lerpVectors(a, b, q); m.position.y += Math.sin(q * Math.PI) * arc; if (m.tumble) m.rotation.x += .1; t += yield; } m.position.copy(b); }
  // ── 카메라 ── 'wide', 이름, '이름+이름', [x, y, z, 보는 곳 x, y, z, 화각]
  cam(w, sec = 0) {
    const P = this.port, z = this.z; let p, l, f; if (Array.isArray(w)) { p = [w[0], w[1], z + w[2]]; l = [w[3], w[4], z + w[5]]; f = w[6] + 14 * P; }
    else if (w === 'wide') { p = [0, 1.75 + .3 * P, z + 5.6 + 1.5 * P]; l = [0, .98 - .10 * P, z]; f = 44 + 17 * P; }
    else if (w === 'pool') { p = [1.1, 1.35, z + 6.6 + .6 * P]; l = [0, .45, z + 1.2]; f = 46 + 16 * P; }
    else { const L = w.split('+').map(n => this.A[n]).filter(Boolean), x = L.reduce((s, c) => s + c.x, 0) / L.length, q = L.reduce((s, c) => s + c.z, 0) / L.length, sz = Math.max(...L.map(c => c.a.size)), sp = Math.max(...L.map(c => Math.abs(c.x - x))), low = L.every(c => c.st === 'water' || c.st === 'sunk'), hy = low ? .35 : TOP + sz * .92, d = (1.55 + sz * 1.25) * (1 + .22 * P) + sp * (1.5 + 1.6 * P), g = x > .1 ? -1 : 1; p = [x + g * .42 * (1 - .5 * P), hy + .12, z + q + d]; l = [x, hy - .10 - .10 * P, z + q]; f = 38 + 12 * P; }
    this.focusOn = typeof w === 'string' && this.A[w.split('+')[0]] ? w.split('+') : null; if (!sec) this.snapX = 1; this.p0.copy(this.p); this.l0.copy(this.l); this.f0 = this.fov; this.p1.set(...p); this.l1.set(...l); this.f1 = f; this.ck = sec ? 0 : 1; this.cT = sec || 1; this.drift = 0; if (!sec) { this.p.copy(this.p1); this.l.copy(this.l1); this.fov = f; } return this;
  }
  // 한 사람을 크게 찍을 때, 겹쳐 보이는 다른 이들은 좌우 뒤로 비켜선다
  spread() { const F = this.focusOn; for (const c of Object.values(this.A)) { c.tx = c.x; c.tz = c.z; } if (!F) return; const f = this.A[F[0]]; if (!f || f.st === 'water' || f.st === 'sunk' || F.length > 1) return; for (const g of [-1, 1]) { let k = 0; for (const c of Object.values(this.A).filter(c => c !== f && c.st === 'stand' && (c.x < f.x ? -1 : 1) === g).sort((a, b) => Math.abs(a.x - f.x) - Math.abs(b.x - f.x))) { const need = (.60 + .34 * (f.a.size + c.a.size) / 2 + .12 * this.port) + k * .72; if (Math.abs(c.x - f.x) < need) { c.tx = f.x + g * need; c.tz = Math.min(c.z, Math.max(-1.35, f.z - .35 - k * .25 - Math.max(0, c.a.size - f.a.size) * 1.5 * (1 - this.port))); } k++; } } }
  // ── 말하기 ──
  *say(n, text, o = {}) {
    const c = this.A[n]; if (o.cam !== undefined ? o.cam : c && c.st !== 'sunk') this.cam(o.cam || n, o.ct ?? 0); if (c) { if (o.mood) c.a.mood(o.mood); if (o.look) this.face(n, o.look); else if (c.st === 'stand' && !o.keep) c.ry = 0; if (c.st === 'stand') c.a.play(o.pose || 'talk', 4.5, .2); } for (const [m, q] of Object.entries(this.A)) if (m !== n && q.st === 'stand' && c && !o.keep) { q.ry = cl(Math.atan2(c.x - q.x, 1.1), -.9, .9); }
    this.ui.sub(n, text); this.audio.say(text, { who: n, now: 1 }); const D = Math.max(this.audio.dur(text, n), this.audio.on ? 0 : .7 + words(text) * .36); if (c) c.a.say(D); this.tapped = false; let t = 0; while (t < D + (o.after ?? .45) && !(this.tapped && t > .25)) t += yield; if (this.tapped) this.audio.hush(); this.tapped = false; if (c) { c.a.talk = 0; if (c.st === 'stand') c.a.play(o.then || c.base || 'idle', 4.5, .25); if (o.mood && !o.stay) c.a.mood('normal'); }
  }
  // 줄 목록으로 적은 이야기: [이름, 말, {cam, mood, pose, look}] · {cast}·{cam}·{wait}·{do: 함수}
  *lines(L) { for (const s of L) { if (Array.isArray(s)) yield* this.say(...s); else { if (s.cast) this.cast(s.cast); if (s.cam) this.cam(s.cam, s.ct || 0); if (s.do) yield* s.do(this); if (s.wait) yield* this.wait(s.wait); } } }
  update(dt) {
    this.t += dt; if (this.g) { const r = this.first !== this.g ? (this.first = this.g).next() : this.g.next(dt); if (r.done && this.g) { this.g = null; this.ui.sub(null); const e = this.end; this.end = null; e?.(); if (!this.on) return; } }
    const bob = Math.sin(this.t * 1.4) * .018; if (this.dock) { this.dock.position.y = bob; this.dock.rotation.z = Math.sin(this.t * 1.1) * .004; }
    this.spread(); for (const c of Object.values(this.A)) { const a = c.a, h = this.water.on ? this.water.height(c.x, this.z + c.z) : 0;
      if (c.st === 'hop') { c.vy -= 10 * dt; c.y += c.vy * dt; if (c.y <= 0) { c.y = 0; c.st = 'stand'; a.squash = .16; } }
      else if (c.st === 'air') { c.vy -= 10 * dt; c.x += c.vx * dt; c.z += c.vz * dt; c.y += c.vy * dt; if (c.y + TOP < -.15 && c.vy < 0) { c.st = c.sinks ? 'sunk' : 'water'; const big = a.size > 1.2 ? 1.9 : 1.25; this.bits.splash(c.x, this.z + c.z, big > 1.5 ? 70 : 40, big); this.water.poke(c.x, this.z + c.z, .9 * big, -.42, 1.6); this.shake = big > 1.5 ? .9 : .4; this.audio.sfx(big > 1.5 ? 'bigsplash' : 'splash'); a.play(c.sinks ? 'sink' : 'float', c.sinks ? 2.4 : 5, .2); c.base = 'float'; } }
      if (c.st === 'water') { const y = h - .56 * a.size + Math.sin(this.t * 2 + c.x * 3) * .03; c.y = damp(c.y, y - TOP, 6, dt); c.ry = damp(c.ry, 0, 3, dt); c.tilt = damp(c.tilt, 0, 5, dt); if (Math.random() < dt * 3) this.water.poke(c.x + (Math.random() - .5) * .6, this.z + c.z, .3, .05, .2); }
      if (c.st === 'sunk') { c.y = damp(c.y, -2.1 - TOP, 1.1, dt); if (Math.random() < dt * 16) this.bits.bubbles(c.x, -.35, this.z + c.z, 2, .4); if (Math.random() < dt * 8) this.water.poke(c.x + (Math.random() - .5) * .4, this.z + c.z, .22, .10, .5); }
      const R = a.root, q = this.snapX || c.st !== 'stand' ? 1 : (1 - Math.exp(-dt * 5)); c.ox = c.st === 'stand' ? (c.ox || 0) + (c.tx - c.x - (c.ox || 0)) * q : 0; c.oz = c.st === 'stand' ? (c.oz || 0) + (c.tz - c.z - (c.oz || 0)) * q : 0; R.position.set(c.x + c.ox, TOP + c.y + (c.st === 'stand' || c.st === 'hop' ? bob : 0), this.z + c.z + c.oz); let d = Math.PI + c.ry - R.rotation.y; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; R.rotation.y += d * (1 - Math.exp(-dt * 5.5)); a.pitch = c.tilt || 0; a.update(dt); if (c.h) { a.B[c.h.solid ? 'handR' : 'handL'].getWorldPosition(this.v); c.h.position.copy(this.v); if (c.h.solid) { const y = R.rotation.y - Math.PI; c.h.position.x += Math.sin(y) * .12; c.h.position.y += .20; c.h.position.z += Math.cos(y) * .12; c.h.rotation.set(0, y * .3, y * -.14 + Math.sin(this.t * 7) * .04); } else { c.h.position.y += .20 * a.size; c.h.position.z += .10; c.h.quaternion.copy(this.eng.cam.quaternion); } } }
    this.snapX = 0; for (const m of Object.values(this.P)) { if (m.isPic) m.quaternion.copy(this.eng.cam.quaternion); m.flap?.(this.t); }
    const k = this.ck < 1 ? ez(this.ck = Math.min(1, this.ck + dt / this.cT)) : 1; if (k < 1) { this.p.lerpVectors(this.p0, this.p1, k); this.l.lerpVectors(this.l0, this.l1, k); this.fov = this.f0 + (this.f1 - this.f0) * k; } else { this.drift = Math.min(1.6, (this.drift || 0) + dt); this.p.lerpVectors(this.p1, this.l1, this.drift * .022); this.l.copy(this.l1); this.fov = this.f1; }
    const c = this.eng.cam; c.position.copy(this.p); if (this.shake > 0) { this.shake = Math.max(0, this.shake - dt * 1.8); c.position.x += Math.sin(this.t * 61) * this.shake * .06; c.position.y += Math.sin(this.t * 73) * this.shake * .05; } c.up.set(0, 1, 0); c.lookAt(this.l); if (Math.abs(c.fov - this.fov) > .01) { c.fov = this.fov; c.updateProjectionMatrix(); }
    const fd = this.p.distanceTo(this.l), nr = this.focusOn; this.eng.lens = [fd, nr ? 1.1 : 2.6, nr ? 7 : 12, nr ? 1 : .8, nr ? .9 : 3]; this.eng.focus.set(0, .3, this.z + .4); this.eng.boost = 0; this.track.update(this.z + 7, 0, dt); this.onCheer?.(.3);
  }
}
