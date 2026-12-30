// 레인에 떠 있는 낱말 표지판(문장 만들기)과 그림 방울(주문 모으기). 선수가 지나가면 고른 것이다
import * as T from 'three';
import { share, LIT } from '../gfx/engine.js';
import { BEND, LIGHT } from '../gfx/glsl.js';
import { thing, Many } from '../world/things.js';
import { LANE } from '../world/pool.js';
import { fit, INK } from './cards.js';
import { picMesh } from './friends.js';
const W = 512, H = 236, VS = `${BEND} varying vec2 q; varying vec3 vMv; void main(){ q = uv; vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`, FS = `${LIGHT} uniform sampler2D t; uniform vec3 uTint; varying vec2 q; varying vec3 vMv; void main(){ vec4 c = texture2D(t, q); if (c.a < .02) discard; gl_FragColor = vec4(fog(pow(c.rgb / max(c.a, .01), vec3(2.2)) * uTint * .93, -vMv.z, vec3(0., 0., 1.)), c.a); }`;
export class Boards {
  constructor(eng, water, bits, n = 12) {
    this.e = eng; this.w = water; this.b = bits; this.L = []; this.t = 0; this.pool = []; this.pics = []; this.bub = new Many('bubble', 30, { bubble: true, tint: [.75, .95, 1.05] }); eng.over.add(this.bub.m); this.n = n;
  }
  board() { const u = this.pool.pop(); if (u) return u; const g = new T.Group(), m = thing('board'), cv = document.createElement('canvas'); cv.width = W; cv.height = H; const tx = new T.CanvasTexture(cv); tx.anisotropy = 8; tx.colorSpace = T.NoColorSpace; tx.premultiplyAlpha = false; const f = new T.Mesh(new T.PlaneGeometry(1.26, .58), new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, uniforms: { ...share(...LIT), t: { value: tx }, uTint: { value: new T.Vector3(1, 1, 1) } } })); f.position.set(0, .72, .056); f.frustumCulled = false; g.add(m, f); this.e.scene.add(g); return { g, m, f, tx, c: cv.getContext('2d') }; }
  draw(u, text, st) { const c = u.c; c.clearRect(0, 0, W, H); const K = { n: ['#ffffff', '#e8f4ff', INK], good: ['#e9ffd9', '#a9ec78', '#14561a'], bad: ['#ffe3df', '#ffb3a8', '#a02d1c'] }[st]; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, K[0]); g.addColorStop(1, K[1]); c.fillStyle = g; c.beginPath(); c.roundRect(8, 8, W - 16, H - 16, 40); c.fill(); c.lineWidth = 12; c.strokeStyle = st === 'n' ? '#ffb400' : st === 'good' ? '#4fb52a' : '#ff5a4f'; c.stroke(); const f = fit(c, text, W - 64, H - 50, text.length <= 3 ? 196 : 132); c.fillStyle = K[2]; c.textAlign = 'center'; f.L.forEach((l, j) => c.fillText(l, W / 2, H / 2 + f.s * .31 - (f.L.length - 1) * f.lh / 2 + j * f.lh, f.w)); u.tx.needsUpdate = true; }
  word(text, lane, z, o = {}) { const u = this.board(); this.draw(u, text, 'n'); u.g.visible = true; u.g.scale.setScalar(.01); u.m.glow.set(0, 0, 0); const i = { k: 'word', text, u, x: (lane - 1) * LANE, lane, z, y: 0, t: 0, ph: Math.random() * 6, ...o }; this.L.push(i); return i; }
  pic(code, lane, z, o = {}) { const m = this.pics.pop() || picMesh(null, .92); m.set(code); m.visible = false; this.e.scene.add(m); const i = { k: 'pic', code, m, x: (lane - 1) * LANE, lane, z, y: .62, t: 0, ph: Math.random() * 6, ...o }; this.L.push(i); return i; }
  mark(i, good) { i.done = 1; i.good = good; i.t = 0; if (i.k === 'word') { this.draw(i.u, i.text, good ? 'good' : 'bad'); if (good) { this.b.stars(i.x, .9, i.z, 12); this.b.confetti(i.x, .9, i.z, 14, .7); } else this.b.splash(i.x, i.z, 14, 1); } else { this.b.stars(i.x, i.y, i.z, good ? 14 : 3); this.b.bubbles(i.x, i.y, i.z, 6, .5); } }
  remove(i) { i.gone = 1; if (i.k === 'word') { i.u.g.visible = false; this.pool.push(i.u); } else { this.e.scene.remove(i.m); this.pics.push(i.m); } }
  clear() { for (const i of this.L) this.remove(i); this.L = []; }
  update(dt, cam, sw) {
    this.t += dt; this.bub.begin(); for (const i of this.L) { i.t += dt; if (i.z > cam.position.z - .5 || i.kill) { this.remove(i); continue; } const h = this.w.height(i.x, i.z), pop = Math.min(1, i.t * 2.5), e = 1 + 2 * (pop - 1) ** 3 + (pop - 1) ** 2;
      if (i.k === 'word') { const g = i.u.g; let y = h - .03 + Math.sin(this.t * 1.6 + i.ph) * .03, s = Math.max(.01, e); if (i.done) { if (i.good) { y += i.t * 3.4; s = Math.max(.01, 1 - i.t * 1.5); if (i.t > .66) i.kill = 1; } else { g.rotation.x = -Math.min(1.5, i.t * 5); y -= i.t * .7; if (i.t > .9) i.kill = 1; } } else g.rotation.x = -.05; g.position.set(i.x, y, i.z); g.rotation.z = Math.sin(this.t * 1.3 + i.ph) * .03; g.scale.setScalar(s * (i.big || 1) * (i.glow && !i.done ? 1.05 : 1)); const w = !i.done && i.glow ? .10 + .06 * Math.sin(this.t * 10) : 0; i.u.m.glow.set(w, w, w * .5); }
      else { const m = i.m; let s = Math.max(.01, e), y = i.y + h + Math.sin(this.t * 2 + i.ph) * .06; if (i.done) { if (i.good) { const q = Math.min(1, i.t * 2.6); i.x += (sw.x - i.x) * q * .5; i.z += (sw.z - .5 - i.z) * q * .5; y += q * .8; s = 1 - q * .85; if (q >= 1) i.kill = 1; } else { s = 1 - i.t * 2; y -= i.t * 2; if (s < .1) i.kill = 1; } } m.position.set(i.x, y, i.z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(Math.max(.01, s)); if (!i.done) this.bub.put(i.x, y, i.z, 0, 0, 0, 1.16 * s); } }
    this.L = this.L.filter(i => !i.gone); this.bub.end();
  }
}
