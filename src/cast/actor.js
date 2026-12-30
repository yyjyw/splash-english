// 등장인물 한 명: 모델을 읽어 재질을 입히고, 몸짓·표정·눈 깜박임을 맡는다
import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { toy, eye, shells, FUR } from '../gfx/toy.js';
import { MOVES } from './moves.js';
import { again, keep } from '../core/grab.js';
export const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const V = (x, y, z) => new T.Vector3(x, y, z), tl = new T.TextureLoader(), cache = {}, q0 = new T.Quaternion(), q1 = new T.Quaternion(), XA = V(1, 0, 0), va = V(), vb = V(), REST = { L: V(1, 0, 0), R: V(-1, 0, 0) }, eul = new T.Euler();
export const tex = url => again(() => tl.loadAsync(url)).then(t => { t.flipY = false; t.colorSpace = T.NoColorSpace; t.anisotropy = 4; return t; });
// 키, 눈동자 색, 처음 쓰고 있는 모자의 [바탕, 줄무늬] 색(플랩은 모자가 없다)
export const INFO = { pip: { size: 1, iris: '#6d3917', cap: ['#0fb5b0', '#fff'] }, bean: { size: .74, iris: '#5b3a1e', cap: ['#ff6fa8', '#fff'] }, dad: { size: 1.42, iris: '#6d3917', cap: ['#ffd23e', '#2f7de1'] }, miso: { size: 1, iris: '#2f8f5b', cap: ['#ffd23e', '#7a4ff0'] }, max: { size: 1, iris: '#c98a12', cap: ['#232838', '#9cf03a'] }, ollie: { size: 1.22, iris: '#3a2415', cap: ['#e8402f', '#fff'] }, flap: { size: 1, iris: '#2a1c14' } };
// 얼굴: 머리 크기, 눈꺼풀 색, 눈썹의 [x, y, 반길이, 굵기]와 색, 입의 [높이, 반너비, 입꼬리, 선 굵기](머리 모양은 tools/art/cast.py 와 같은 값)와 입 선 색
const HEAD = { pip: { hs: 1.14, lid: '#e08a2c', brow: [.120, 1.133, .036, .0100], browc: '#7a3d14' }, bean: { hs: 1.34, lift: .034, lid: '#f8d6a0', brow: [.120, 1.120, .032, .0085], browc: '#b0702c' }, dad: { hs: .98, lid: '#d9822b', brow: [.114, 1.130, .042, .0135], browc: '#5a2c0e' }, miso: { hs: 1.14, lid: '#fff4e6', brow: [.120, 1.128, .030, .0070], browc: '#6b4a3c', lip: [.935, .046, .022, .0045], color: '#6b3a30' }, max: { hs: 1.12, lid: '#2b3140', brow: [.120, 1.136, .042, .0125], browc: '#9aa7c4', lip: [.930, .056, .030, .005], color: '#2b2530' }, ollie: { hs: 1, lid: '#9a6236', brow: [.108, 1.130, .036, .0110], browc: '#4a2810', lip: [.940, .074, .034, .0055] }, flap: { hs: 1.06, lid: '#ffffff', brow: [.104, 1.140, .040, .0125], browc: '#ffcf3a', beak: 1 } };
export function loadCast(name, base = 'assets/cast/') { return keep(cache, name, () => Promise.all([again(() => loader.loadAsync(base + name + '.glb')), tex(base + name + '.webp'), name === 'flap' ? null : tex(base + name + '_cap.webp')]).then(([g, m, c]) => ({ g, m, c }))); }
// 표정: [윗눈꺼풀, 아랫눈꺼풀, 기울기, 눈동자 크기, 입꼬리(0 웃음 ~ 1 아래로), 눈썹 높이, 눈썹 기울기]
const FACES = { normal: [-1.02, 1.30, 0, 1, 0, 0, .04], happy: [-1.12, .78, 0, 1.06, 0, .010, .02], wow: [-1.25, 1.35, 0, .84, 0, .018, 0], angry: [-.40, 1.05, -.52, .95, .92, -.018, .52], sad: [-.46, 1.25, .50, 1.06, 1, -.002, -.46], sleepy: [-.18, 1.1, 0, 1, .45, -.008, -.12], smug: [-.38, .72, -.12, .96, 0, -.004, .26], shut: [.42, .34, 0, 1, 0, -.004, 0], squeeze: [.18, .02, .1, 1, .8, -.014, -.28] };
export const CAPS = { red: '#f0322b', blue: '#2a6bf2', yellow: '#ffc400', green: '#3fb52f', pink: '#ff6fae', purple: '#8a4df0', white: '#f4f6fa', black: '#23262e', orange: '#ff8416' }, CAPH = { pip: .47, bean: 1, dad: 1, miso: 1, max: .037, ollie: .8 };
export class Actor {
  constructor(name, data, o = {}) {
    this.name = name; const I = INFO[name]; this.tk = name === 'ollie' || name === 'flap' ? 0 : 1; this.size = I.size; this.root = new T.Group(); this.tilt = new T.Group(); this.root.add(this.tilt); const g = this.model = clone(data.g.scene); this.tilt.add(g); g.scale.setScalar(this.size); this.B = {}; this.M = {}; this.look = { value: V(0, 0, 1) }; this.lid = { value: V(-1.02, 1.3, 0) }; const H = HEAD[name], face = { hs: H.hs, lift: H.lift, lip: H.lip || [.932, .066, .030, .0055], color: H.color || '#4a2018', brow: H.brow, browc: H.browc, beak: H.beak }; this.flash = { value: V() };
    let body = null; const f = this.flash, mats = { fur: toy({ map: data.m, sss: .75, rim: .85, flash: f, face }), eye: eye(I.iris, this.look, this.lid, H.lid), gloss: toy({ vc: 1, gloss: .9, rough: .16, rim: .3, flash: f }), cap: toy({ map: data.c, gloss: .55, rough: .30, rim: .5, flash: f }), rubber: toy({ vc: 1, gloss: .7, rough: .22, rim: .5, flash: f }), lens: toy({ vc: 1, gloss: 1.6, rough: .03, alpha: .42, rim: .2 }), lensUp: toy({ vc: 1, gloss: 1.8, rough: .05, rim: .5, emit: .10 }) }; this.mats = mats;
    g.traverse(n => { if (n.isBone) { this.B[n.name] = n; n.userData.p = n.position.clone(); } else if (n.isMesh) { let q = n; while (!q.name || !/^(body|eyes|lids|mouth|smile|gloss|cap|gog(On|Up)L?)$/.test(q.name)) q = q.parent; const k = q.name; this.M[k] = n; n.frustumCulled = false; const mn = { body: 'fur', eyes: 'eye', gloss: 'gloss', cap: 'cap', gogOn: 'rubber', gogUp: 'rubber', gogOnL: 'lens', gogUpL: 'lensUp' }[k]; if (!mn) { n.visible = false; return; } n.material = mats[mn]; if (k === 'body' && face) { mats.fur.uniforms.uHead.value.copy(n.skeleton.boneInverses[n.skeleton.bones.findIndex(b => b.name === 'head')]); this.lips = mats.fur.uniforms.uMouth.value; this.brows = mats.fur.uniforms.uBrow.value; } if (k === 'body' && n.geometry.attributes.color) body = n; if (mn !== 'lens' && mn !== 'eye') n.layers.enable(1); if (mn === 'lens') n.renderOrder = 3; } });
    if (body) this.coat = shells(body, mats.fur); this.pose = 'idle'; this.t = Math.random() * 6; this.rate = 5; this.mix = 1; this.snap = {}; this.names = ['hips', 'chest', 'neck', 'head', 'armL', 'foreL', 'handL', 'armR', 'foreR', 'handR', 'legL', 'shinL', 'footL', 'legR', 'shinR', 'footR', 'tail', 'tail2', 'tail3'].filter(n => this.B[n]); this.face = 'normal'; this.fx = [...FACES.normal]; this.blink = 2; this.mouth = 0; this.mouthTo = 0; this.talk = 0; this.lift = 0; this.swim = 0; this.swimTo = 0; this.ear = 0; this.earV = 0; this.ez = 0; this.wantGog('up'); this.lk = V(0, 0, 0); this.lookTo = V(0, 0, 0); this.lookT = 0; this.up = V(0, 1, 0); this.stretch = 1; this.squash = 0; this.py = 0; this.flip = 0; this.roll = 0; this.pitch = 0;
  }
  wantGog(k) { for (const [m, w] of [['gogOn', 'on'], ['gogUp', 'up']]) { if (this.M[m]) this.M[m].visible = this.M[m + 'L'].visible = k === w; } }
  // 모자 색 바꾸기(흰 줄무늬는 그대로)
  cap(c) { const t = this.mats.cap.uniforms.uTone.value; if (!c) { t.w = 0; return this; } const k = new T.Color(CAPS[c] || c); t.set(k.r, k.g, k.b, CAPH[this.name] || 1); return this; }
  // ── 몸짓이 부르는 것 ──
  set(n, x, y, z) { const b = this.B[n]; if (b) b.quaternion.setFromEuler(eul.set(x, y, z)); }
  arm(s, d, f, len = 1) { const m = s === 'L' ? 1 : -1, A = this.B['arm' + s], F = this.B['fore' + s], H = this.B['hand' + s]; va.set(d[0] * m, d[1], d[2]).normalize(); A.quaternion.setFromUnitVectors(REST[s], va); vb.set(f[0] * m, f[1], f[2]).normalize(); const up = Math.max(0, Math.min(1, (vb.y - .05) / .6)) * -1.57; vb.applyQuaternion(q0.copy(A.quaternion).invert()); F.quaternion.setFromUnitVectors(REST[s], vb).multiply(q1.setFromAxisAngle(XA, up * .35)); F.position.copy(F.userData.p).multiplyScalar(len); H.position.copy(H.userData.p).multiplyScalar(len); H.quaternion.setFromAxisAngle(XA, up * .65); }   // 팔을 들면 손바닥이 앞을 보게 비튼다
  leg(s, x, knee, foot) { this.set('leg' + s, x, 0, 0); this.set('shin' + s, knee, 0, 0); this.set('foot' + s, foot, 0, 0); }
  legx(s, x, out, knee, foot) { this.set('leg' + s, x, 0, out * (s === 'L' ? 1 : -1)); this.set('shin' + s, knee, 0, 0); this.set('foot' + s, foot, 0, 0); }
  tail(y, x) { const s = this.swim * this.tk; this.set('tail', -x * .5 + .2 - s * 1.42, y * .5, y * .55); this.set('tail2', -x * .3, y * .5, y * .45); this.set('tail3', -x * .2, y * .5, y * .45); this.tailOn = 1; }   // 헤엄칠 때는 꼬리를 뒤로 세워 살랑인다. 여기서 정한 것은 목표이고, 실제 꼬리는 life() 가 용수철 사슬로 따라간다
  // ── 살아 있는 몸: 말랑한 몸통, 숨, 귀와 꼬리의 관성 ──
  // 몸통: 용수철 하나. 위로 갑자기 밀리면(착지·도약) 눌렸다가 살짝 늘어나며 돌아오고, 위아래로 빠르게 움직이는 동안은 조금 길어진다. 밖에서 squash 에 값을 넣으면 그만큼 눌린 데서 시작한다
  soft(dt) { const h = Math.min(dt, .06), y = this.root.position.y + this.lift; let vy = this.sy === undefined ? 0 : (y - this.sy) / Math.max(dt, .004); if (Math.abs(y - this.sy) > 1 || Math.abs(vy) > 16) this.svy = vy = 0; this.sy = y; this.sqV = (this.sqV || 0) + Math.max(-3, Math.min(7, vy - (this.svy || 0))) * .5; this.svy = vy; const to = -Math.min(.07, Math.max(0, Math.abs(vy) - 1) * .012), n = h > .025 ? 3 : 1; let q = Math.max(-.2, Math.min(.35, this.squash)); for (let i = 0; i < n; i++) { this.sqV += ((to - q) * 330 - this.sqV * 20) * h / n; q += this.sqV * h / n; } return this.squash = q; }
  // 사슬 만들기: 귀 둘(늘어진 귀는 부드럽게, 선 귀는 빳빳하게)과 꼬리. 뼈가 없는 친구는 건너뛴다
  physInit() {
    const B = this.B, P = this.ph = { ch: [], t: Math.random() * 9, br: Math.random() * 6, eff: 0, spd: 0, live: 0, pos: V() }, mk = (bs, sd, o) => { const C = { par: bs[0].parent, bs, sd, live: 0, r: [], L: [], p: [], v: [], tq: [], vj: V(), pe: V(), cc: o.cone.map(Math.cos), cs: o.cone.map(Math.sin), j0: V(), ...o }; bs.forEach((b, i) => { const d = (bs[i + 1] ? bs[i + 1].userData.p : o.end || b.userData.p).clone(); C.L.push(d.length()); C.r.push(d.normalize()); C.p.push(V()); C.v.push(V()); C.tq.push(b.quaternion.clone()); }); let up = 1; for (let q = B.head; q; q = q.parent) if (q === C.par) up = 0; C.up = up; P.ch.push(C); };
    for (const s of 'LR') { const e = B['ear' + s], e2 = B['ear' + s + '2']; if (!e || !e2 || !e.parent?.isBone) continue; const o = e2.userData.p, l = o.length(), c = V(0, e.userData.p.y * .6, 0), hr = e.userData.p.distanceTo(c) + .03, sd = s === 'L' ? 1 : -1; if (Math.abs(o.y) < l * .5) mk([e, e2], sd, { end: V(Math.sign(o.x) * .25, -1, 0).setLength(l * 1.25), k: [300, 200], c: [13, 11], cone: [.55, 1], gk: 1, am: 25, air: .3, wat: 2.5, sw: 1, hc: c, hr }); else mk([e, e2], sd, { k: [900, 600], c: [28, 20], cone: [.25, .4], gk: .3, am: 40, air: .3, wat: 2.5, sw: .5, hc: c, hr }); }
    const tb = [B.tail, B.tail2, B.tail3]; if (tb[0]?.parent?.isBone) mk(tb[1] ? tb[2] ? tb : tb.slice(0, 2) : tb.slice(0, 1), 0, { tail: 1, k: [700, 500, 400], c: [26, 19, 15], cone: [.7, .9, 1], gk: .4, am: 30, air: .3, wat: 1 }); return P;
  }
  life(dt) {
    const P = this.ph || this.physInit(), B = this.B, h0 = Math.min(dt, .06), n = Math.max(1, Math.min(6, Math.ceil(h0 * 100))), h = Math.max(h0, 1e-4) / n;
    // 숨: 가슴이 앞뒤·옆으로 조금 부풀고 어깨가 따라 올라간다. 힘들수록 빠르고 깊다. 빠르기와 깊이가 천천히 달라져 되풀이가 보이지 않는다. 목과 팔은 거꾸로 줄여 머리와 팔이 부풀지 않게 한다
    P.t += dt; const ef = Math.min(1, P.spd * .06 + Math.abs(this.svy || 0) * .25 + this.swim * .3); P.eff += (ef - P.eff) * Math.min(1, dt * (ef > P.eff ? .9 : .22)); P.br += dt * 6.283 * (.27 + .7 * P.eff) * (1 + .13 * Math.sin(P.t * .37)); if (P.br > 6.283) P.br -= 6.283;
    if (B.chest) { const A = (.024 + .02 * P.eff) * (1 - .55 * this.swim) * (1 + .18 * Math.sin(P.t * .23 + 1)) * (.5 - .5 * Math.cos(P.br + .4 * Math.sin(P.br))), x = 1 + A * .8, y = 1 + A * .5, z = 1 + A * 1.2; B.chest.scale.set(x, y, z); for (const k of BRK) B[k]?.scale.set(1 / x, 1 / y, 1 / z); }
    // 귀와 꼬리: 세계 좌표에서 끝점을 움직인다(머리와 엉덩이가 실제로 움직인 만큼 늦게 따라온다). 순간 이동이면 처음부터
    B.head.updateWorldMatrix(true, false); const e = this.root.matrixWorld.elements; pN.set(e[12], e[13], e[14]); const tp = !P.live || pN.distanceToSquared(P.pos) > 1; P.spd = tp ? 0 : pN.distanceTo(P.pos) / Math.max(dt, .004); P.pos.copy(pN); P.live = 1;
    const wet = this.swim * Math.max(0, Math.min(1, 1 - (e[13] - .1) / .35)); for (const C of P.ch) this.chain(C, dt, n, h, tp, wet); this.tailOn = 0;
  }
  chain(C, dt, n, h, tp, wet) {
    if (C.up) C.par.updateWorldMatrix(true, false); const m = C.par.matrixWorld, nl = C.bs.length; m.decompose(pJ, qP, pS); const S = pS.y; if (!(S > 1e-4)) { C.live = 0; return; }
    pJ.copy(C.bs[0].userData.p).applyMatrix4(m); const rs = tp || !C.live; if (rs) { C.j0.copy(pJ); C.vj.set(0, 0, 0); C.pe.set(0, 0, 0); } C.live = 1; if (C.tail && this.tailOn) for (let i = 0; i < nl; i++) C.tq[i].copy(C.bs[i].quaternion);
    // 뿌리(머리·엉덩이)가 세계에서 움직인 빠르기와 그 변화. 갑작스러운 변화(착지·도약)는 모아 두었다가 한도 안에서 나눠 준다(프레임 길이와 상관없이 같은 흔들림)
    vJ.subVectors(pJ, C.j0).divideScalar(Math.max(dt, .004)); C.j0.copy(pJ); C.pe.add(vJ).sub(C.vj).clampLength(0, 5 * S); C.vj.copy(vJ); aJ.copy(C.pe).divideScalar(h * n).clampLength(0, C.am * S); C.pe.addScaledVector(aJ, -h * n);
    // 중력: 서 있는 모양이 이미 처진 모양이라 몸이 기운 만큼만 더 당긴다. 물에 잠기면 뜨고, 대신 물살에 뒤로 끌리며 살랑인다
    const cd = C.air + (C.wat - C.air) * wet, R = (C.hr || 0) * S; gW.set(0, -1, 0).applyQuaternion(qP); gW.set(-gW.x, -1 - gW.y, -gW.z).multiplyScalar(9.8 * S * C.gk * (1 - wet)).sub(aJ).addScaledVector(vJ, -cd); fS.set(0, 0, 0); if (C.sd) fS.set(C.sd, 0, 0).applyQuaternion(qP).multiplyScalar(wet * S * 4 * C.sw * (Math.sin(this.t * 2 + C.sd * .9) + .5 * Math.sin(this.ph.t * 3.1 + C.sd * 2))); if (R) hC.copy(C.hc).applyMatrix4(m);
    for (let s = 1; s <= n; s++) { jt.copy(pJ); qW.copy(qP); vR.set(0, 0, 0);
      for (let i = 0; i < nl; i++) { const d = C.p[i], w = C.v[i], tq = C.tq[i], L = C.L[i] * S; aL.copy(C.r[i]).applyQuaternion(tq); dT.copy(aL).applyQuaternion(qW);
        if (rs) { d.copy(dT); w.set(0, 0, 0); }
        else { pT.subVectors(dT, d).multiplyScalar(C.k[i] * L).addScaledVector(w, -C.c[i] - cd).addScaledVector(vR, -cd).add(gW).addScaledVector(fS, i ? 1 : .5); w.addScaledVector(pT, h); w.addScaledVector(d, -w.dot(d)); d.multiplyScalar(L).addScaledVector(w, h).normalize();
          const cs = d.dot(dT); if (cs < C.cc[i]) { d.addScaledVector(dT, -cs).normalize().multiplyScalar(C.cs[i]).addScaledVector(dT, C.cc[i]).normalize(); w.multiplyScalar(.6); }   // 너무 꺾이지 않게
          if (R && pT.copy(jt).addScaledVector(d, L).distanceToSquared(hC) < R * R) { d.copy(pT).sub(hC).setLength(R).add(hC).sub(jt).normalize(); w.multiplyScalar(.6); } }   // 귀가 머리를 뚫지 않게
        bL.copy(d).applyQuaternion(qI.copy(qW).invert()); qD.setFromUnitVectors(aL, bL).multiply(tq); if (s === n) C.bs[i].quaternion.copy(qD); qW.multiply(qD); jt.addScaledVector(d, L); vR.add(w); } }
  }
  play(name, rate, mix = .22) { if (name === this.pose) { if (rate) this.rate = rate; return this; } for (const n of this.names) (this.snap[n] || (this.snap[n] = new T.Quaternion())).copy(this.B[n].quaternion); this.lift0 = this.lift; this.mix = 0; this.mixT = mix; this.pose = name; if (rate) this.rate = rate; return this; }
  mood(f) { this.face = FACES[f] ? f : 'normal'; return this; }
  say(sec) { this.talk = sec; return this; }
  update(dt) {
    this.t += dt * this.rate; this.lift = 0; MOVES[this.pose](this, this.t, this);
    if (this.mix < 1) { this.mix = Math.min(1, this.mix + dt / this.mixT); const e = this.mix * this.mix * (3 - 2 * this.mix); for (const n of this.names) { const b = this.B[n]; if (this.snap[n]) { q0.copy(b.quaternion); b.quaternion.copy(this.snap[n]).slerp(q0, e); } } this.lift = (this.lift0 || 0) * (1 - e) + this.lift * e; }
    // 헤엄(엎드림) ↔ 서기. flip 1 이면 배영
    this.swim += (this.swimTo - this.swim) * Math.min(1, dt * 7); const s = this.swim, h = .5 * this.size; this.tilt.position.y = h * (1 - s) + this.lift; this.tilt.rotation.set(-Math.PI / 2 * s + this.pitch, Math.PI * (1 - this.flip), this.roll, 'XYZ'); if (this.flip) this.tilt.rotation.set(-Math.PI / 2 * s + this.pitch, 0, this.roll, 'XYZ'); this.model.position.y = -.5 * this.size;
    const q = this.soft(dt), w = 1 / Math.sqrt(1 - q); this.model.scale.set(this.size * w, this.size * (1 - q), this.size * w);
    // 귀: 머리가 움직이면 늦게 따라 펄럭인다
    this.life(dt);
    // 얼굴
    this.blink -= dt; if (this.blink < 0) this.blink = 1.6 + Math.random() * 3.2; const F = FACES[this.face], bl = this.blink < .13 ? 1 : 0; for (let i = 0; i < 7; i++) this.fx[i] += ((bl && i < 2 ? FACES.shut[i] : F[i]) - this.fx[i]) * Math.min(1, dt * (bl ? 45 : 16)); const [u, d, k, z, fr, by, bt] = this.fx; this.brows?.set(by, bt, .010); this.lid.value.set(u, d, k);
    this.lookT -= dt; if (this.lookT < 0) { this.lookT = .7 + Math.random() * 2; this.lk.set((Math.random() - .5) * .22, (Math.random() - .5) * .14, 0); } this.look.value.x += (this.lk.x + this.lookTo.x - this.look.value.x) * Math.min(1, dt * 14); this.look.value.y += (this.lk.y + this.lookTo.y - this.look.value.y) * Math.min(1, dt * 14); this.look.value.z = z;
    if (this.talk > 0) { this.talk -= dt; this.mouthTo = this.talk > .05 ? .25 + .65 * Math.abs(Math.sin(this.t * 1.7) * Math.sin(this.t * 2.9 + 1)) : 0; } else this.mouthTo = { happy: .9, wow: .8, squeeze: .1 }[this.face] ?? 0; this.oh = (this.oh || 0) + ((this.face === 'wow' ? 1 : 0) - (this.oh || 0)) * Math.min(1, dt * 18); this.mouth += (this.mouthTo - this.mouth) * Math.min(1, dt * 20); this.lips?.set(this.mouth, fr, this.oh);
    this.flash.value.multiplyScalar(Math.exp(-dt * 7)); if (this.coat) { this.coat.visible = FUR.n > 0; this.coat.material.uniforms.uWet.value = this.swim; } return this;
  }
}
const pN = V(), pJ = V(), pS = V(), vJ = V(), aJ = V(), vR = V(), gW = V(), fS = V(), hC = V(), jt = V(), aL = V(), bL = V(), dT = V(), pT = V(), qP = new T.Quaternion(), qW = new T.Quaternion(), qI = new T.Quaternion(), qD = new T.Quaternion(), BRK = ['neck', 'armL', 'armR'];   // life() 가 돌려 쓰는 임시 값
