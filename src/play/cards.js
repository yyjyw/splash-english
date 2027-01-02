// 답 카드 세 장. 우편 갈매기가 물고 날아와서 늘 같은 거리 앞에 떠 있으므로 처음부터 편하게 읽을 수 있다
import * as T from 'three';
import { share, LIT } from '../gfx/engine.js';
import { BEND, LIGHT } from '../gfx/glsl.js';
import { thing } from '../world/things.js';
import { toy } from '../gfx/toy.js';
import { keep, picture } from '../core/grab.js';
export const INK = '#17325c', TINT = ['#ff5a4f', '#ffb400', '#12b0a8'], CW = 640, CH = 474;
const pics = {}; export const pic = u => keep(pics, u, () => picture(`assets/pic/${u}.webp`)).catch(() => null);
export const picNow = {}; export const load = async u => { picNow[u] = await pic(u); };
// 글을 상자에 꽉 차게: 줄을 나누는 모든 방법 가운데 글자가 가장 커지는 것을 고르되, 'a' 나 'the' 가 홀로 남거나 줄 끝에 매달리면 점수를 깎는다
const ART = /^(a|an|the|my|your|his|her|our|their|some|i|no|not|don't)$/i, PRE = /^(in|on|at|to|of|is|am|are|was|and|or|it's|he's|she's|i'm|can|very|too|so)$/i, SUB = /^(it|he|she|we|they|you)$/i;
const SQ = 1.09;   // 가로로 9%까지는 살짝 눌러 담아 글자를 더 키운다(그릴 때 fillText 의 마지막 값이 폭을 지킨다)
export function fit(c, text, w, h, max, min = 30, font = 'Baloo', lh = .98) {
  const q = text.replace(/’/g, "'").split(' '), n = Math.min(q.length - 1, 10); c.font = `800 100px ${font}`; const wd = q.map(x => c.measureText(x).width), sp = c.measureText(' ').width; let top = -1, S = min, G = [0];
  for (let m = 0; m < 1 << n; m++) {
    const g = [0]; for (let i = 0; i < n; i++) if (m >> i & 1) g.push(i + 1); let big = 0, small = 1e9, v = 1;
    g.forEach((at, j) => { const end = (g[j + 1] ?? q.length) - 1; let x = -sp; for (let i = at; i <= end; i++) x += wd[i] + sp; big = Math.max(big, x); small = Math.min(small, x); if (end < q.length - 1) { const z = q[end]; if (/[.!?]$/.test(z)) v *= 1.15; else if (/,$/.test(z)) v *= 1.04; else if (SUB.test(z)) v *= at === end ? .88 : .97; else if (ART.test(z)) v *= at === end ? .78 : .9; else if (PRE.test(z)) v *= at === end ? .84 : .96; } for (let i = at; i < end; i++) if (/[.!?]$/.test(q[i])) v *= .88; });
    const s = Math.min(max, h / g.length / lh, w * SQ / big * 100); v *= s * (.94 + .06 * small / big) * (1 - .012 * g.length); if (v > top) { top = v; S = s; G = g; }
  }
  if (S < 90) S = Math.max(S, Math.min(90, S * 1.13, h / G.length / lh, max));   // Congratulations! 처럼 긴 낱말은 조금 더 눌러 담는다
  const s = Math.max(min, Math.floor(S)); c.font = `800 ${s}px ${font}`; return { s, L: G.map((at, j) => q.slice(at, G[j + 1]).join(' ')), lh: s * lh, w };
}
// 한 문제의 세 장은 글자 크기가 서로 비슷하다: 가장 작은 것의 1.14배까지만 키운다(크기로 답을 짐작할 수 없게)
const box = (c, o, cap) => o.p && picNow[o.p] ? fit(c, o.t, CW - 110, 130, Math.min(104, cap)) : fit(c, o.t, CW - 104, CH - 96, Math.min(150, cap));
export const capOf = (c, L) => Math.max(104, 1.14 * Math.min(999, ...L.filter(o => o?.t).map(o => box(c, o, 999).s)));
export function drawCard(c, o, state, cap = 999) {
  c.clearRect(0, 0, CW, CH); const r = 62; c.beginPath(); c.roundRect(26, 26, CW - 52, CH - 52, r); const g = c.createLinearGradient(0, 0, 0, CH); const K = { n: ['#ffffff', '#eef7ff'], good: ['#e9ffd9', '#b9f28c'], bad: ['#ffe3df', '#ffc1b8'] }[state] || ['#fff', '#eef7ff']; g.addColorStop(0, K[0]); g.addColorStop(1, K[1]); c.fillStyle = g; c.fill(); c.save(); c.clip(); c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(CW * .5, 18, CW * .52, 62, 0, 0, 7); c.fill(); c.restore();
  const p = o.p && picNow[o.p]; c.fillStyle = state === 'bad' ? '#a33' : INK; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; const t = o.t || '';
  if (p) { const s = t ? 236 : 372; c.drawImage(p, CW / 2 - s / 2, t ? 44 : 52, s, s); if (t) { const f = box(c, o, cap); f.L.forEach((l, j) => c.fillText(l, CW / 2, 366 - (f.L.length - 1) * f.lh / 2 + j * f.lh + f.s * .22, f.w)); } }
  else { const f = box(c, o, cap), y0 = CH / 2 - (f.L.length - 1) * f.lh / 2 + f.s * .31; f.L.forEach((l, j) => c.fillText(l, CW / 2, y0 + j * f.lh, f.w)); }
}
const VS = `${BEND} uniform float uFront; varying vec2 q; varying vec3 vMv; void main(){ q = uv; vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); gl_Position.z = (uFront + (gl_Position.z / gl_Position.w - .9826) * 2.) * gl_Position.w; }`, FS = `${LIGHT} uniform sampler2D t; uniform float uDim, uA; varying vec2 q; varying vec3 vMv; void main(){ vec4 c = texture2D(t, q); if (c.a < .02) discard; vec3 k = pow(c.rgb / max(c.a, .01), vec3(2.2)) * .93; gl_FragColor = vec4(mix(k, k * vec3(.72, .84, .95), uDim), c.a * uA); }`;
const v = new T.Vector3(), rt = new T.Vector3(), up = new T.Vector3(), fw = new T.Vector3();
export class Cards {
  constructor(eng, bits) {
    this.e = eng; this.b = bits; this.on = false; this.t = 0; this.top = 140; this.hero = new T.Vector3(0, .4, -1); this.fl = 0; this.wk = 1; this.u = [0, 1, 2].map(i => {
      const root = new T.Group(), gull = new T.Group(), bd = thing('gull', { front: 1, flat: 1 }), wl = thing('wing', { two: true, front: 1, flat: 1 }), wr = thing('wing', { two: true, front: 1, flat: 1 }), frame = thing('card' + i, { front: 1, flat: 1 }), cv = document.createElement('canvas'); cv.width = CW; cv.height = CH; const tx = new T.CanvasTexture(cv); tx.anisotropy = 4; tx.colorSpace = T.NoColorSpace; tx.premultiplyAlpha = false; const face = new T.Mesh(new T.PlaneGeometry(1, .74), new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, uniforms: { ...share(...LIT), t: { value: tx }, uDim: { value: 0 }, uA: { value: 1 } } })); face.position.z = .037; face.frustumCulled = false; wr.scale.x = -1; gull.add(bd, wl, wr); const card = new T.Group(); card.add(frame, face);
      const line = new T.CylinderGeometry(.006, .006, 1, 5), lm = toy({ color: '#5b6b86', front: 1 }), ropes = [1, -1].map(g => { const m = new T.Mesh(line, lm); m.frustumCulled = false; m.position.set(.24 * g, .47, 0); m.scale.y = .30; m.rotation.z = .95 * g; return m; }); card.add(...ropes); gull.position.y = .70; gull.scale.setScalar(.42); root.add(card, gull); root.visible = false; eng.scene.add(root); return { i, root, gull, wl, wr, frame, face, card, cv, c: cv.getContext('2d'), tx, p: new T.Vector3(), vy: 0, st: 'off', t: 0, sel: 0, o: null };
    });
  }
  show(opts) { for (const [i, o] of opts.entries()) if (o.p && !picNow[o.p]) load(o.p).then(() => { if (this.u[i].o === o) this.redraw(i, 'n'); }); this.on = true; this.t = 0; for (const [i, u] of this.u.entries()) u.o = opts[i]; const cap = capOf(this.u[0].c, opts); for (const [i, u] of this.u.entries()) { if (!u.o) { u.root.visible = false; u.st = 'off'; continue; } drawCard(u.c, u.o, 'n', cap); u.tx.needsUpdate = true; u.st = 'in'; u.t = -i * .10; u.root.visible = true; u.fresh = true; u.vy = 0; u.sel = 0; u.card.rotation.set(0, 0, 0); u.face.material.uniforms.uA.value = 1; } }
  redraw(i, st) { const u = this.u[i]; drawCard(u.c, u.o, st, capOf(u.c, this.u.map(x => x.o))); u.tx.needsUpdate = true; }
  burst(i) { const u = this.u[i]; u.st = 'pop'; u.t = 0; this.redraw(i, 'good'); v.copy(u.p); this.b.stars(v.x, v.y, v.z + .3, 22); this.b.confetti(v.x, v.y, v.z + .2, 40, .9); }
  drop(i) { const u = this.u[i]; u.st = 'drop'; u.t = 0; u.vy = 1.5; this.redraw(i, 'bad'); }
  leave(i, wait = 0) { const u = this.u[i]; if (u.st === 'in' || u.st === 'hold') { u.st = 'out'; u.t = -wait; } }
  hold(i) { this.redraw(i, 'good'); }
  // 화면 비율에 맞춰 세 장이 늘 다 보이게 놓는다
  update(dt, sel, cam, speed) {
    this.t += dt; let any = false; const D = 13, H = Math.tan(cam.fov * Math.PI / 360) * D, W = H * cam.aspect, ph = this.e.h, pw = this.e.w, m = 2 * H / ph, port = pw < ph, w0 = Math.min(pw * .302, ph * (port ? .26 : .385)); cam.getWorldDirection(fw);
    // 가로 화면: 답판의 아래끝이 주인공의 앞손 위에 오게 한다. 자리가 모자라면 먼저 위로 붙이고, 그래도 모자라면 조금만 줄인다
    let wk = 1, off = port ? .92 + Math.min(.26, Math.max(0, ph / pw - 1.88) * .78) : .80; if (!port) { const f = (1 - v.copy(this.hero).project(cam).y) / 2 * ph; this.fl = this.on0 ? this.fl + (f - this.fl) * Math.min(1, dt * 6) : f; const room = this.fl - 6 - this.top; off = Math.min(.80, Math.max(.60, room / w0 - .46)); wk = Math.min(1, Math.max(.84, room / w0 / (off + .46))); } this.wk = this.on0 ? this.wk + (wk - this.wk) * Math.min(1, dt * 6) : wk; this.on0 = this.on;
    const wpx = w0 * this.wk, wid = wpx * m, cy = Math.max(this.top + wpx * off, port ? ph * .235 : 0), gy = 1 - 2 * cy / ph, gap = Math.min(pw * .322, ph * (port ? .275 : .46)) * m; rt.setFromMatrixColumn(cam.matrixWorld, 0); up.setFromMatrixColumn(cam.matrixWorld, 1);
    for (const [i, u] of this.u.entries()) { if (u.st === 'off') continue; any = true; u.t += dt; const s = sel === i && u.st === 'in'; u.sel += ((s ? 1 : 0) - u.sel) * Math.min(1, dt * 12); const ny = gy, k = Math.min(1, Math.max(0, u.t / .75)), e = 1 - Math.pow(1 - k, 3); let ox = (i - 1) * (gap - u.sel * wid * .035), oy = ny * H + Math.sin(this.t * 2.1 + i * 1.7) * .045 * wid + u.sel * .05 * wid, oz = -u.sel * .5; if (u.st === 'in') { oy += (1 - e) * H * 1.1; ox += (1 - e) * (i - 1 || .3) * 5; }
      if (u.st === 'out') { const q = Math.max(0, u.t); oy += q * q * 9; ox += (i - 1 || .4) * q * q * 5; if (q > 1.1) { u.st = 'off'; u.root.visible = false; continue; } }
      v.copy(cam.position).addScaledVector(fw, D + oz).addScaledVector(rt, ox).addScaledVector(up, oy); if (u.st === 'drop') { u.vy -= 11 * dt; u.p.y += u.vy * dt; u.p.z = v.z; u.card.rotation.z += dt * 2.6; if (u.p.y < .1) { this.b.splash(u.p.x, u.p.z, 22, 1.2, 0, -speed * .6); u.st = 'off'; u.root.visible = false; continue; } } else if (u.fresh) { u.p.copy(v); u.fresh = false; } else { u.p.x += (v.x - u.p.x) * Math.min(1, dt * 9); u.p.y += (v.y - u.p.y) * Math.min(1, dt * 11); u.p.z = v.z; }
      let sc = wid * (1 + u.sel * .07); if (u.st === 'pop') { const q = u.t / .55; sc *= 1 + .35 * Math.sin(Math.min(1, q) * 2.2); u.face.material.uniforms.uA.value = 1; if (q > 1) { u.st = 'out'; u.t = 0; } }
      u.root.position.copy(u.p); u.root.quaternion.copy(cam.quaternion); u.root.scale.setScalar(sc); u.face.material.uniforms.uDim.value += ((sel >= 0 && sel !== i && u.st === 'in' ? .55 : 0) - u.face.material.uniforms.uDim.value) * Math.min(1, dt * 10); const g = u.sel * (.10 + .05 * Math.sin(this.t * 9)); u.frame.glow.set(g, g, g * .8);
      const f = Math.sin(this.t * 11 + i * 2) * .62 + .12; u.wl.rotation.z = f; u.wr.rotation.z = -f; u.gull.position.y = .70 + Math.sin(this.t * 11 + i * 2 - 1) * -.02; u.gull.visible = u.st !== 'drop'; u.gull.rotation.set(.1, Math.sin(this.t * .8 + i) * .22 + (i - 1) * -.25, Math.sin(this.t * 2 + i) * .06); u.card.rotation.x = Math.sin(this.t * 2.1 + i) * .05; }
    this.on = any; const c0 = (gy + 1) / 2, cu = wpx / ph; if (any) this.e.calm.set(c0 - .46 * cu, c0 + 1.02 * cu); else this.e.calm.set(2, 2);
  }
}
