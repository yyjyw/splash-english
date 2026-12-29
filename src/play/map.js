// 단계 지도: 진짜 물길을 위에서 내려다본다. 동전 모양 표지가 한 단계이고, 끌어서 앞뒤로 살펴본다
import * as T from 'three';
import { share, LIT, U } from '../gfx/engine.js';
import { BEND, LIGHT } from '../gfx/glsl.js';
import { toy } from '../gfx/toy.js';
import { thing } from '../world/things.js';
import { PIC } from '../english/pics.js';
import { pic } from './cards.js';
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), STEP = 7.4, X = [-.9, .95, -1.0, .85, -.2, 1.05, -.95, .9, -1.0, 0, 0];
const VS = `${BEND} varying vec2 q; varying vec3 vMv; void main(){ q = uv; vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`, FS = `${LIGHT} uniform sampler2D t; varying vec2 q; varying vec3 vMv; void main(){ vec4 c = texture2D(t, q); if (c.a < .02) discard; gl_FragColor = vec4(fog(pow(c.rgb / max(c.a, .01), vec3(2.2)) * .95, -vMv.z, vec3(0., 0., 1.)), c.a); }`;
export const nodeZ = i => -6 - i * STEP, nodeX = i => X[i] * 1.1;
const img = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
const FACE = [[[0, '#ffe27a'], [.55, '#ffb21f'], [1, '#ff8a00']], [[0, '#ffd9b0'], [.55, '#e79a58'], [1, '#c46a2a']], [[0, '#ffffff'], [.55, '#d5e4f0'], [1, '#9db6cc']], [[0, '#fff6b8'], [.55, '#ffd739'], [1, '#f5a800']]];
const MEDAL = ['#e08a4a', '#cfdce8', '#ffc821'], EDGE = ['#9c4f1c', '#7e94aa', '#c87f00'];
export class StageMap {
  constructor(w) {
    Object.assign(this, w); this.g = new T.Group(); this.g.visible = false; this.eng.scene.add(this.g); this.N = []; this.z = 0; this.v = 0; this.t = 0; this.on = false;
    // 동전: 도톰하고 모서리가 둥근 원판
    const P = [[0, -.10], [.80, -.10], [.88, -.07], [.92, 0], [.88, .07], [.80, .10], [.74, .065], [0, .065]].map(p => new T.Vector2(...p)); this.coin = new T.LatheGeometry(P, 56).rotateX(Math.PI / 2); this.plate = new T.PlaneGeometry(1.92, 2.56);
    this.dots = new T.InstancedMesh(new T.SphereGeometry(.105, 14, 10), toy({ gloss: .7, rough: .25, rim: .5 }), 90); this.dots.frustumCulled = false; this.dots.layers.enable(1); this.g.add(this.dots);
  }
  node(i) { if (this.N[i]) return this.N[i]; const g = new T.Group(), ring = thing('float'), top = new T.Group(), m = toy({ gloss: .9, rough: .18, rim: .6 }), c = new T.Mesh(this.coin, m); c.layers.enable(1); c.frustumCulled = false; const cv = document.createElement('canvas'); cv.width = 384; cv.height = 512; const tx = new T.CanvasTexture(cv); tx.anisotropy = 8; tx.colorSpace = T.NoColorSpace; tx.premultiplyAlpha = false; const f = new T.Mesh(this.plate, new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, uniforms: { ...share(...LIT), t: { value: tx } } })); f.position.set(0, -.32, .09); f.renderOrder = 4; f.frustumCulled = false; top.add(c, f); top.position.y = .74; g.add(ring, top); ring.scale.setScalar(1.45); this.g.add(g); return this.N[i] = { g, ring, top, c, m, f, tx, cv, x: nodeX(i), z: nodeZ(i), i, pop: 0, ph: i * 1.7 }; }
  // info: { stages: [{ n, icon, open, stars: [동, 은, 금], isNew }], cur, more: 다음 월드 이름 }
  async show(info) {
    this.info = info; const [star, lock] = this.im || (this.im = await Promise.all([img('assets/pic/star3d.webp'), 0])); for (const [i, s] of info.stages.entries()) this.draw(this.node(i), s, star); this.draw(this.node(info.stages.length), { n: '?', open: false, stars: [], more: 1 }, star);
    const D = this.dots, M = new T.Matrix4(), C = new T.Color(); let k = 0; for (let i = 0; i < info.stages.length; i++) for (let j = 1; j < 7; j++) { const u = j / 7, a = [nodeX(i), nodeZ(i)], b = [nodeX(i + 1), nodeZ(i + 1)], e = u * u * (3 - 2 * u); if (u < .2 || u > .84) continue; D.setMatrixAt(k, M.makeTranslation(a[0] + (b[0] - a[0]) * e, .03, a[1] + (b[1] - a[1]) * u)); D.setColorAt(k++, C.set(info.stages[i + 1]?.open ? '#ffc021' : '#e8f4ff')); } D.count = k; D.instanceMatrix.needsUpdate = true; D.instanceColor.needsUpdate = true;
  }
  draw(n, s, star) {
    const cv = n.cv, c = cv.getContext('2d'), W = 384, R = 158, cx = 192, cy = 192; c.clearRect(0, 0, W, 512); const best = s.stars.reduce((a, v, i) => v > 0 ? i : a, -1), col = !s.open ? '#8fb2cc' : best < 0 ? '#ff5a4f' : MEDAL[best]; n.open = s.open; n.s = s; n.m.uniforms.uColor.value.set(...new T.Color(!s.open ? '#7d9db6' : best < 0 ? '#ff6a4c' : MEDAL[best]).toArray()); n.ring.material.uniforms.uTint.value.set(...(s.open ? [1, 1, 1] : [.62, .78, .92]));
    const g = c.createRadialGradient(cx - 40, cy - 60, 20, cx, cy, R); for (const [o, k] of !s.open ? [[0, '#c3d9e8'], [1, '#8fb0c8']] : FACE[best + 1]) g.addColorStop(o, k); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill(); c.lineWidth = 9; c.strokeStyle = s.open ? (best < 0 ? '#e05a00' : EDGE[best]) : '#6d8ea8'; c.stroke();
    if (!s.open) { c.fillStyle = '#4d6f8b'; c.strokeStyle = '#4d6f8b'; c.lineWidth = 22; c.beginPath(); c.arc(cx, cy - 26, 38, Math.PI, 0); c.stroke(); c.beginPath(); c.roundRect(cx - 62, cy - 28, 124, 96, 22); c.fill(); c.fillStyle = '#c3d9e8'; c.beginPath(); c.arc(cx, cy + 12, 14, 0, 7); c.fill(); c.fillRect(cx - 6, cy + 14, 12, 28); }
    else { const t = String(s.n); c.font = `${t.length > 1 ? 176 : 206}px Lilita`; c.textAlign = 'center'; c.lineJoin = 'round'; c.lineWidth = 34; c.strokeStyle = best < 0 ? '#a53a00' : '#17325c'; c.strokeText(t, cx, cy + 70); c.fillStyle = '#fff'; c.fillText(t, cx, cy + 70); }
    // 별: 가장 높은 메달의 별 셋
    if (s.open && star && !s.more) { const k = Math.max(0, best), q = s.stars[k] || 0; c.fillStyle = 'rgba(8,60,100,.78)'; c.beginPath(); c.roundRect(62, 356, 260, 96, 48); c.fill(); for (let i = 0; i < 3; i++) { const z = i === 1 ? 100 : 84, x = cx + (i - 1) * 80 - z / 2, y = 402 - z / 2 - (i === 1 ? 6 : 0); if (i < q) c.drawImage(star, x, y, z, z); else { c.globalAlpha = .30; c.filter = 'grayscale(1) brightness(1.4)'; c.drawImage(star, x + 6, y + 6, z - 12, z - 12); c.filter = 'none'; c.globalAlpha = 1; } } } n.tx.needsUpdate = true;
  }
  open(cur, hero) { this.on = true; this.g.visible = true; this.z = this.zt = nodeZ(cur) - 3.2; this.v = 0; this.cur = cur; this.track.set([['yard', 'garden'], ['beach', 'snacks'], ['slides', 'stadium']], [[6 + 10.2 * STEP, 'gate']]); this.track.want = 0; this.bendY = U.uBend.value.y; U.uBend.value.set(0, .0006); this.sh = this.eng.shSize; this.eng.shSize = 11; for (const n of this.N) { n.pop = 0; } this.friends.clear(); if (hero) { const n = this.N[cur]; this.h = this.friends.make({ c: hero, ride: 'ring2', pose: 'float', mood: 'happy', sc: 1.15 }, this.side(cur), n.z + .8); this.h.ry = n.x > 0 ? .25 : -.25; } this.extras(); this.update(0); this.p?.copy(this.pt); }
  side(i) { return nodeX(i) > .1 ? nodeX(i) - 1.95 : nodeX(i) + 1.95; }
  // 물 위에서 노는 친구들
  extras() { const D = this.friends.data || {}, L = [['bean', 'duck', 'sit', 1.75, -.5, 1], ['dad', 'flamingo', 'sit', -1.7, .5, 3], ['miso', 'ring', 'float', 1.75, -.4, 6], ['max', 'ring', 'float', -1.75, .4, 8]]; for (const [c, ride, pose, x, ry, i] of L) if (D[c] && c !== this.h?.s.c) { const f = this.friends.make({ c, ride, pose, mood: c === 'max' ? 'smug' : 'happy', sc: c === 'dad' ? .82 : 1 }, x, nodeZ(i) - STEP * .5); f.ry = ry; } }
  close() { this.on = false; this.g.visible = false; this.friends.clear(); this.h = null; U.uBend.value.set(0, this.bendY ?? .0016); if (this.sh) this.eng.shSize = this.sh; this.track.want = 1; }
  // 주인공이 다음 단계로 헤엄쳐 간다
  go(i, done) { this.tr = { from: this.h.x, fz: this.h.z, to: this.side(i), tz: nodeZ(i) + .8, t: 0, done }; this.cur = i; }
  get lim() { return [nodeZ(0) - 1.5, nodeZ(this.info.stages.length) + 1]; }
  drag(px) { const k = this.H * 2 * Math.tan(this.eng.cam.fov * Math.PI / 360) / this.eng.h * 1.25; this.zt = cl(this.zt - px * k, this.lim[1], this.lim[0]); this.v = -px * k; this.held = 1; }
  drop() { this.held = 0; }
  scroll(dz) { this.zt = cl(this.zt + dz, this.lim[1], this.lim[0]); }
  project(n, o) { const c = this.eng.cam; o.set(n.x, .8, n.z).project(c); return [(o.x + 1) / 2 * this.eng.w, (1 - o.y) / 2 * this.eng.h]; }
  at(x, y) { const o = new T.Vector3(); let b = null, m = 1e9; for (const n of this.N) { const [a, c] = this.project(n, o), d = Math.hypot(a - x, c - y); if (d < m) { m = d; b = n; } } return m < Math.max(44, Math.min(this.eng.w, this.eng.h) * .12) ? b : null; }
  update(dt) {
    this.t += dt; const E = this.eng, port = E.w < E.h, c = E.cam, asp = E.w / E.h, fov = port ? 52 : 38, H = this.H = port ? cl(9.4 / (2 * Math.tan(fov * Math.PI / 360) * asp), 13, 19) : 17.5, pitch = port ? .86 : .80; if (!this.held && Math.abs(this.v) > .001) { this.v *= Math.exp(-dt * 4); this.zt = cl(this.zt + this.v * dt * 45, this.lim[1], this.lim[0]); } this.z = damp(this.z, this.zt, 9, dt);
    const lz = this.z + (port ? 0 : 2.1); (this.pt || (this.pt = new T.Vector3())).set(0, H * Math.sin(pitch), lz + H * Math.cos(pitch)); c.position.copy(this.pt); c.up.set(0, 1, 0); c.lookAt(0, 0, lz);   // 가로 화면은 아래 단추에 가리지 않게 조금 앞을 본다
    if (c.fov !== fov) { c.fov = fov; c.updateProjectionMatrix(); }
    for (const n of this.N) { const on = Math.abs(n.z - this.z) < 26; n.g.visible = on; if (!on) continue; n.pop = Math.min(1, n.pop + dt * 2.4); const e = n.pop, k = 1 + 2.2 * (e - 1) ** 3 + 1.2 * (e - 1) ** 2, cur = n.i === this.cur && !this.tr, h = this.water.on ? this.water.height(n.x, n.z) : 0; n.g.position.set(n.x, h + Math.sin(this.t * 1.5 + n.ph) * .03, n.z); n.g.scale.setScalar(Math.max(.01, k) * (cur ? 1.10 + .045 * Math.sin(this.t * 5) : 1)); n.top.rotation.x = -.62; n.top.position.y = .74 + (cur ? .08 * Math.abs(Math.sin(this.t * 2.5)) : 0); n.ring.rotation.y = Math.sin(this.t * .6 + n.ph) * .3; if (Math.random() < dt * .8) this.water.poke(n.x + (Math.random() - .5) * 1.6, n.z + .6, .4, .03, .1); }
    if (this.tr && this.h) { const q = this.tr; q.t += dt / 1.9; const e = Math.min(1, q.t), k = e * e * (3 - 2 * e); this.h.x = q.from + (q.to - q.from) * k; this.h.z = q.fz + (q.tz - q.fz) * k; if (Math.random() < dt * 30) { this.water.poke(this.h.x, this.h.z + .5, .4, .12, .8); this.bits.splash(this.h.x, this.h.z + .5, 5, .8); } this.zt = cl(this.h.z - 4, this.lim[1], this.lim[0]); if (e >= 1) { this.tr = null; q.done?.(); } }
    this.friends.update(dt, c); this.track.update(this.z + 12, 0, dt); E.focus.set(0, 0, this.z + (port ? 5 : 2)); E.boost = 0; this.onCheer?.(.3);
  }
}
