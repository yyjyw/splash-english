// 등장인물 한 명: 모델을 읽어 재질을 입히고, 몸짓·표정·눈 깜박임을 맡는다
import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { toy, eye } from '../gfx/toy.js';
import { MOVES } from './moves.js';
export const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const V = (x, y, z) => new T.Vector3(x, y, z), tl = new T.TextureLoader(), cache = {}, q0 = new T.Quaternion(), va = V(), vb = V(), REST = { L: V(1, 0, 0), R: V(-1, 0, 0) }, eul = new T.Euler();
export const tex = url => new Promise((ok, no) => tl.load(url, t => { t.flipY = false; t.colorSpace = T.NoColorSpace; t.anisotropy = 4; ok(t); }, undefined, no));
export const INFO = { pip: { size: 1, iris: '#6d3917' }, bean: { size: .74, iris: '#5b3a1e' }, dad: { size: 1.42, iris: '#6d3917' }, miso: { size: 1, iris: '#2f8f5b' }, max: { size: 1, iris: '#c98a12' }, ollie: { size: 1.22, iris: '#3a2415' }, flap: { size: 1, iris: '#2a1c14' } };
export function loadCast(name, base = 'assets/cast/') { return cache[name] || (cache[name] = Promise.all([loader.loadAsync(base + name + '.glb'), tex(base + name + '.webp'), name === 'flap' ? null : tex(base + name + '_cap.webp')]).then(([g, m, c]) => ({ g, m, c }))); }
// 표정: [윗눈꺼풀, 아랫눈꺼풀, 기울기, 눈동자 크기, 입꼬리(0 웃음 ~ 1 아래로)]
const FACES = { normal: [-1.02, 1.30, 0, 1, 0], happy: [-1.12, .66, 0, 1.06, 0], wow: [-1.25, 1.35, 0, .84, .35], angry: [-.40, 1.05, -.52, .95, .92], sad: [-.46, 1.25, .50, 1.06, 1], sleepy: [-.18, 1.1, 0, 1, .45], smug: [-.38, .72, -.12, .96, 0], shut: [.42, .34, 0, 1, 0], squeeze: [.18, .02, .1, 1, .8] };
export const CAPS = { red: '#f0322b', blue: '#2a6bf2', yellow: '#ffc400', green: '#3fb52f', pink: '#ff6fae', purple: '#8a4df0', white: '#f4f6fa', black: '#23262e', orange: '#ff8416' }, CAPH = { pip: .47, bean: 1, dad: 1, miso: 1, max: .037, ollie: .8 };
export class Actor {
  constructor(name, data, o = {}) {
    this.name = name; const I = INFO[name]; this.size = I.size; this.root = new T.Group(); this.tilt = new T.Group(); this.root.add(this.tilt); const g = this.model = clone(data.g.scene); this.tilt.add(g); g.scale.setScalar(this.size); this.B = {}; this.M = {}; this.look = { value: V(0, 0, 1) }; this.flash = { value: V() };
    const f = this.flash, mats = { fur: toy({ map: data.m, sss: .75, rim: .85, flash: f }), eye: eye(I.iris, this.look), skin: toy({ vc: 1, sss: .6, rim: .3, flash: f, side: T.DoubleSide }), mouth: toy({ vc: 1, sss: .3, rim: 0, side: T.DoubleSide }), gloss: toy({ vc: 1, gloss: .9, rough: .16, rim: .3, flash: f }), cap: toy({ map: data.c, gloss: .55, rough: .30, rim: .5, flash: f }), rubber: toy({ vc: 1, gloss: .7, rough: .22, rim: .5, flash: f }), lens: toy({ vc: 1, gloss: 1.6, rough: .03, alpha: .42, rim: .2 }) }; this.mats = mats;
    g.traverse(n => { if (n.isBone) { this.B[n.name] = n; n.userData.p = n.position.clone(); } else if (n.isMesh) { let q = n; while (!q.name || !/^(body|eyes|lids|mouth|smile|gloss|cap|gog(On|Up)L?)$/.test(q.name)) q = q.parent; const k = q.name; this.M[k] = n; n.frustumCulled = false; const mn = { body: 'fur', eyes: 'eye', lids: 'skin', mouth: 'mouth', smile: 'mouth', gloss: 'gloss', cap: 'cap', gogOn: 'rubber', gogUp: 'rubber', gogOnL: 'lens', gogUpL: 'lens' }[k]; n.material = mats[mn]; if (mn !== 'lens' && mn !== 'eye' && mn !== 'mouth') n.layers.enable(1); if (mn === 'lens') n.renderOrder = 3; } });
    this.pose = 'idle'; this.t = Math.random() * 6; this.rate = 5; this.mix = 1; this.snap = {}; this.names = ['hips', 'chest', 'neck', 'head', 'armL', 'foreL', 'handL', 'armR', 'foreR', 'handR', 'legL', 'shinL', 'footL', 'legR', 'shinR', 'footR', 'tail', 'tail2', 'tail3'].filter(n => this.B[n]); this.face = 'normal'; this.fx = [...FACES.normal]; this.blink = 2; this.mouth = 0; this.mouthTo = 0; this.talk = 0; this.lift = 0; this.swim = 0; this.swimTo = 0; this.ear = 0; this.earV = 0; this.ez = 0; this.wantGog('up'); this.lk = V(0, 0, 0); this.lookTo = V(0, 0, 0); this.lookT = 0; this.up = V(0, 1, 0); this.stretch = 1; this.squash = 0; this.py = 0; this.flip = 0; this.roll = 0; this.pitch = 0;
  }
  wantGog(k) { for (const [m, w] of [['gogOn', 'on'], ['gogUp', 'up']]) { if (this.M[m]) this.M[m].visible = this.M[m + 'L'].visible = k === w; } }
  // 모자 색 바꾸기(흰 줄무늬는 그대로)
  cap(c) { const t = this.mats.cap.uniforms.uTone.value; if (!c) { t.w = 0; return this; } const k = new T.Color(CAPS[c] || c); t.set(k.r, k.g, k.b, CAPH[this.name] || 1); return this; }
  // ── 몸짓이 부르는 것 ──
  set(n, x, y, z) { const b = this.B[n]; if (b) b.quaternion.setFromEuler(eul.set(x, y, z)); }
  arm(s, d, f, len = 1) { const m = s === 'L' ? 1 : -1, A = this.B['arm' + s], F = this.B['fore' + s], H = this.B['hand' + s]; va.set(d[0] * m, d[1], d[2]).normalize(); A.quaternion.setFromUnitVectors(REST[s], va); vb.set(f[0] * m, f[1], f[2]).normalize().applyQuaternion(q0.copy(A.quaternion).invert()); F.quaternion.setFromUnitVectors(REST[s], vb); F.position.copy(F.userData.p).multiplyScalar(len); H.position.copy(H.userData.p).multiplyScalar(len); H.quaternion.identity(); }
  leg(s, x, knee, foot) { this.set('leg' + s, x, 0, 0); this.set('shin' + s, knee, 0, 0); this.set('foot' + s, foot, 0, 0); }
  legx(s, x, out, knee, foot) { this.set('leg' + s, x, 0, out * (s === 'L' ? 1 : -1)); this.set('shin' + s, knee, 0, 0); this.set('foot' + s, foot, 0, 0); }
  tail(y, x) { this.set('tail', -x * .5 + .2, y, 0); this.set('tail2', -x * .3, y * .8, 0); this.set('tail3', -x * .2, y * .8, 0); }
  play(name, rate, mix = .22) { if (name === this.pose) { if (rate) this.rate = rate; return this; } for (const n of this.names) (this.snap[n] || (this.snap[n] = new T.Quaternion())).copy(this.B[n].quaternion); this.lift0 = this.lift; this.mix = 0; this.mixT = mix; this.pose = name; if (rate) this.rate = rate; return this; }
  mood(f) { this.face = FACES[f] ? f : 'normal'; return this; }
  say(sec) { this.talk = sec; return this; }
  update(dt) {
    this.t += dt * this.rate; this.lift = 0; MOVES[this.pose](this, this.t, this);
    if (this.mix < 1) { this.mix = Math.min(1, this.mix + dt / this.mixT); const e = this.mix * this.mix * (3 - 2 * this.mix); for (const n of this.names) { const b = this.B[n]; if (this.snap[n]) { q0.copy(b.quaternion); b.quaternion.copy(this.snap[n]).slerp(q0, e); } } this.lift = (this.lift0 || 0) * (1 - e) + this.lift * e; }
    // 헤엄(엎드림) ↔ 서기. flip 1 이면 배영
    this.swim += (this.swimTo - this.swim) * Math.min(1, dt * 7); const s = this.swim, h = .5 * this.size; this.tilt.position.y = h * (1 - s) + this.lift; this.tilt.rotation.set(-Math.PI / 2 * s + this.pitch, Math.PI * (1 - this.flip), this.roll, 'XYZ'); if (this.flip) this.tilt.rotation.set(-Math.PI / 2 * s + this.pitch, 0, this.roll, 'XYZ'); this.model.position.y = -.5 * this.size;
    this.squash += (0 - this.squash) * Math.min(1, dt * 8); const q = this.squash; this.model.scale.set(this.size * (1 + q * .5), this.size * (1 - q), this.size * (1 + q * .5));
    // 귀: 머리가 움직이면 늦게 따라 펄럭인다
    const y = this.root.position.y + this.lift + (this.B.head.rotation.x || 0) * .3, acc = (y - this.py) / Math.max(dt, .008); this.py = y; this.earV += (-acc * 1.6 - this.ear * 90 - this.earV * 9) * Math.min(dt, .033); this.ear += this.earV * Math.min(dt, .033); this.ear = Math.max(-.9, Math.min(.9, this.ear)); const e = this.ear, sw = this.swim * (.22 + .16 * Math.sin(this.t * 2)); if (this.B.earL) { this.set('earL', -sw * .5, 0, e * .8 + sw); this.set('earR', -sw * .5, 0, -e * .8 - sw); this.set('earL2', -sw * .4, 0, e * 1.0 + sw * .8); this.set('earR2', -sw * .4, 0, -e * 1.0 - sw * .8); }
    // 얼굴
    this.blink -= dt; if (this.blink < 0) this.blink = 1.6 + Math.random() * 3.2; const F = FACES[this.face], bl = this.blink < .13 ? 1 : 0; for (let i = 0; i < 5; i++) this.fx[i] += ((bl && i < 2 ? FACES.shut[i] : F[i]) - this.fx[i]) * Math.min(1, dt * (bl ? 45 : 16)); const [u, d, k, z, fr] = this.fx, ax = Math.cos(.28), az = Math.sin(.28);
    for (const [n, g] of [['L', 1], ['R', -1]]) { va.set(ax, 0, -az * g); this.B['lidU' + n].quaternion.setFromAxisAngle(va, u); this.B['lidD' + n].quaternion.setFromAxisAngle(va, d); if (Math.abs(k) > .01) { q0.setFromAxisAngle(vb.set(az * g, 0, ax), -k * g); this.B['lidU' + n].quaternion.premultiply(q0); } }
    this.lookT -= dt; if (this.lookT < 0) { this.lookT = .7 + Math.random() * 2; this.lk.set((Math.random() - .5) * .22, (Math.random() - .5) * .14, 0); } this.look.value.x += (this.lk.x + this.lookTo.x - this.look.value.x) * Math.min(1, dt * 14); this.look.value.y += (this.lk.y + this.lookTo.y - this.look.value.y) * Math.min(1, dt * 14); this.look.value.z = z;
    if (this.talk > 0) { this.talk -= dt; this.mouthTo = this.talk > .05 ? .25 + .65 * Math.abs(Math.sin(this.t * 1.7) * Math.sin(this.t * 2.9 + 1)) : 0; } else this.mouthTo = { happy: .9, wow: .55, squeeze: .1 }[this.face] ?? 0; this.mouth += (this.mouthTo - this.mouth) * Math.min(1, dt * 20); const m = this.M.mouth; if (m && m.morphTargetInfluences) { m.morphTargetInfluences[0] = this.mouth; m.morphTargetInfluences[1] = this.mouth * fr; m.visible = this.mouth > .03; } if (this.M.smile) this.M.smile.morphTargetInfluences[0] = fr;
    this.flash.value.multiplyScalar(Math.exp(-dt * 7)); return this;
  }
}
