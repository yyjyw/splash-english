// 물방울·물보라·공기 방울·반짝이·색종이·빛 고리: 작은 그림 조각 수백 개를 한 번에 그린다
import * as T from 'three';
import { share, LIT } from './engine.js';
import { BEND, LIGHT } from './glsl.js';
import { Spray } from './spray.js';
const MAX = 900, R = Math.random, TWO = Math.PI * 2;
// 종류: 0 물방울(spray.js 가 그린다) 2 반짝이 3 색종이 4 공기 방울 6 얇은 고리 7 빛 고리 8 부딪힘 별 9 빛무리 10 빠르기 줄 11 화면(렌즈)에 맺힌 물방울
const VERT = /* glsl */`
${BEND} attribute vec3 iP, iC, iV; attribute vec4 iA; attribute float iT; uniform vec2 uRes; uniform vec3 uSun; varying vec2 q; varying vec3 vC, vL; varying float vK, vA, vZ, vT;
void main(){ vec4 mv = viewMatrix * vec4(iP, 1.); float s = iA.x, c = cos(iA.y), d = sin(iA.y); q = position.xy; vK = iA.z; vC = iC; vA = iA.w; vT = iT; vL = mat3(viewMatrix) * uSun; vec2 p = q;
  if (vK > 9.5) { vec3 ax = mat3(viewMatrix) * iV; float L = length(ax); vec3 u = L > 1e-4 ? ax / L : vec3(0., 1., 0.), w = normalize(cross(u, mv.xyz) + vec3(1e-5, 0., 0.)); mv.xyz += w * q.x * s + u * q.y * (s + L); }      // 날아가는 쪽으로 길어진다
  else { if (vK > 2.5 && vK < 3.5) p.x *= .55 + .45 * sin(iA.y * 2.3); mv.xy += mat2(c, d, -d, c) * p * s; }
  vZ = -mv.z; gl_Position = projectionMatrix * bend(mv); if (vK > 10.5) { p = q * vec2(1., 1. + iV.x) * s; vZ = 0.; gl_Position = vec4(iP.xy + p * vec2(uRes.y / uRes.x, 1.), 0., 1.); } }`;
const FRAG = /* glsl */`${LIGHT} uniform sampler2D uDepth, uScene; uniform vec2 uRes, uNF; varying vec2 q; varying vec3 vC, vL; varying float vK, vA, vZ, vT;
void main(){ float d = texture2D(uDepth, gl_FragCoord.xy / uRes).r * 2. - 1., z = 2. * uNF.x * uNF.y / (uNF.y + uNF.x - d * (uNF.y - uNF.x)); if (z < vZ - .05) discard; float r = length(q), a = 0., add = 0.; vec3 c = vC, lt = uSunCol * .72 + uAmbUp * .62;
  if (vK < 2.5) { float k = max(1. - abs(q.x) - abs(q.y) * 7., 0.) + max(1. - abs(q.y) - abs(q.x) * 7., 0.); a = clamp(k * 1.7 + smoothstep(.42, 0., r) * .8 + pow(max(1. - r, 0.), 3.) * .35, 0., 1.); c = mix(vC * 1.9, vec3(2.), smoothstep(.4, .0, r) * .6); add = .75; }             // 반짝이
  else if (vK < 3.5) { if (max(abs(q.x), abs(q.y)) > .9) discard; a = 1.; c = vC * (.8 + .5 * q.y) * (lt * .55 + .45); }                                                                                                                                               // 색종이
  else if (vK < 4.5) { if (r > 1.) discard; float h = smoothstep(.28, .05, length(q - vec2(-.38, .42))); a = smoothstep(.72, .97, r) * .75 + .10 + h * .9; c = mix(vec3(.75, 1., 1.1), vec3(1.5), h); }                                                                   // 공기 방울
  else if (vK < 6.5) { float g = 1. - (1. - vT) * (1. - vT), e = abs(r - mix(.45, .95, g)); a = smoothstep(mix(.13, .035, g), .0, e) * min(1., 1.5 - 1.5 * vT); c = vC * 1.7; add = .6; }   // 얇은 고리
  else if (vK < 7.5) { float g = 1. - (1. - vT) * (1. - vT), w = mix(.26, .03, g), e = abs(r - mix(.18, .92, g)); a = smoothstep(w, .0, e) + smoothstep(w * .35, .0, e) * .6; c = vC * 1.8; add = .8; }                                                                         // 빛 고리
  else if (vK < 8.5) { float g = min(1., vT * 5.), an = atan(q.y, q.x) / 6.28318 * 11. + vC.z * 3., k = abs(fract(an) - .5) * 2., R0 = mix(.50, .98, pow(k, 1.4) * (.75 + .25 * sin(floor(an + .5) * 2.4))) * (.45 + .55 * g), e = r / R0; if (e > 1.) discard; c = e > .86 ? vec3(1., .20, .04) : e > .62 ? vec3(1., .62, .03) : vec3(1.25, 1.2, .95); a = 1.; }   // 부딪힘 별
  else if (vK < 9.5) { a = pow(max(1. - r, 0.), 2.2) * .8; c = vC * 1.3; add = 1.; }                                                                                                                                                                                  // 빛무리
  else if (vK > 10.5) { float w = 1. + .10 * sin(atan(q.y, q.x) * 3. + vC.x * 6.); r *= w; if (r > 1.) discard; vec2 n = q * r * r; vec3 b = texture2D(uScene, clamp(gl_FragCoord.xy / uRes - n * .11, .002, .998)).rgb; float h = smoothstep(.30, .08, length(q - vec2(-.34, .42))); c = b * (1.06 + .22 * q.y - .34 * smoothstep(.72, 1., r)) + h * vec3(.9); a = smoothstep(1., .86, r); }   // 렌즈 물방울: 뒤의 장면이 휘어 보인다
  else { float e = 1. - abs(q.x); a = e * e * smoothstep(1., .55, q.y) * smoothstep(-1., .6, q.y); c = vC * 1.5; add = .9; }                                                                                                                                           // 빠르기 줄
  a = clamp(a, 0., 1.) * vA; if (a < .004) discard; gl_FragColor = vec4(c * a, a * (1. - add)); }`;
export class Bits {
  constructor(eng, water) {
    const F = k => new Float32Array(MAX * k); this.n = 0; this.P = F(3); this.V = F(3); this.A = F(4); this.C = F(3); this.H = F(1); this.K = new Uint8Array(MAX); this.i = 0; this.life = F(1); this.max = F(1); this.size = F(1); this.grav = F(1); this.spin = F(1); this.drag = F(1); this.eng = eng;
    const g = this.g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const at = (n, a, s) => { const b = new T.InstancedBufferAttribute(a, s); b.setUsage(T.DynamicDrawUsage); g.setAttribute(n, b); return b; }; this.at = [at('iP', this.P, 3), at('iA', this.A, 4), at('iC', this.C, 3), at('iV', this.V, 3), at('iT', this.H, 1)]; g.instanceCount = 0;
    this.m = new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendEquation: T.AddEquation, uniforms: { ...share(...LIT), uDepth: { value: eng.a.depthTexture }, uScene: { value: eng.a.texture }, uRes: eng.res, uNF: eng.near }, vertexShader: VERT, fragmentShader: FRAG });
    const o = this.mesh = new T.Mesh(g, this.m); o.frustumCulled = false; o.renderOrder = 5; eng.over.add(o); this.spray = new Spray(eng, water); eng.pre.push(dt => { this.step(dt); this.spray.step(dt); });
  }
  add(k, x, y, z, vx, vy, vz, size, life, color = [.8, .97, 1.05], grav = 9, drag = .2) { if (!k) { this.spray.drop(x, y, z, vx, vy, vz, size * .7); return; } const i = this.i, j = i * 3; this.i = (i + 1) % MAX; this.P[j] = x; this.P[j + 1] = y; this.P[j + 2] = z; this.V[j] = vx; this.V[j + 1] = vy; this.V[j + 2] = vz; this.C.set(color, j); this.K[i] = k; this.size[i] = size; this.life[i] = this.max[i] = life; this.grav[i] = grav; this.drag[i] = drag; this.spin[i] = k > 4 ? 0 : (R() - .5) * (k === 3 ? 14 : 3); this.A[i * 4 + 1] = R() * 6; }
  // 물보라 하나: 세면(p ≥ .95) 둘레로 물막이 서고, 약하면 낮은 물막 하나와 방울만 튄다. n 은 방울 수
  splash(x, z, n = 14, p = 1, y = 0, vz = 0) {
    if (p >= 1.25) { this.crown(x, z, p * .82, vz); return; } const S = this.spray, u = 2.35 * p, o = .62 * p, r = .07 + .05 * p, a = R() * TWO; if (n < 6) { S.strings(R(), n * 3, x, y, z, a, 3.15, r, o, u, .06, 0, vz); return; }
    const big = p >= .95, sd = S.sheet(x, y, z, a, 3.15, r, o, u, .09 + .03 * p, 0, vz, .95, .12); S.strings(sd, n * 2.4, x, y, z, a, 3.15, r, o, u, .12, 0, vz, big ? 1.15 : 1, .12); S.fine(n * 1.4, x, y + .04, z, r * 1.5, o * 1.2, u * .9, 0, vz); if (big) { S.sheet(x, y, z, a + 2, 3.15, r * .5, o * .35, u * 1.22, .08, 0, vz, .8, 0, .03); S.mist(x, y + .16, z, 0, .7 * p, vz, .34 * p, .7); }
  }
  // 왕관 물보라: 몸 둘레로 물막이 꽃잎처럼 벌어지며 솟고, 끝이 갈라져 굵은 방울과 잔방울이 된다. 보는 쪽은 낮아서 주인공을 가리지 않는다
  crown(x, z, p = 1, vz = 0) {
    const S = this.spray, u = 3.3 * Math.sqrt(p), o = 1.35 * p, r = .30 * p, a = R() * TWO, sd = S.sheet(x, 0, z, a, 3.15, r, o, u, .15, 0, vz, 1, .30), s2 = S.sheet(x, 0, z, a + 1.7, 3.15, r * .8, o * 1.7, u * .62, .13, 0, vz, .9, .25, .03);
    S.strings(sd, 190 * p, x, 0, z, a, 3.15, r, o, u, .17, 0, vz, 1.45, .30); S.strings(s2, 110 * p, x, 0, z, a + 1.7, 3.15, r * .8, o * 1.7, u * .62, .15, 0, vz, 1.1, .25); S.fine(150 * p, x, .05, z, r * 1.4, o * 1.3, u * .95, 0, vz); for (let i = 0; i < 4; i++) { const b = a + i * 1.57; S.mist(x + Math.sin(b) * r, .18, z + Math.cos(b) * r, Math.sin(b) * .7, .9, vz + Math.cos(b) * .7, .40 * p, .8); }
  }
  // 손이 물에 들어갈 때: 바깥 앞쪽으로 얇은 물막이 부채처럼 벌어지고, 손끝 앞에 작은 물막이 하나 더 선다
  fan(x, z, g, p = 1, vz = 0) {
    const S = this.spray, a = g * 1.05, u = 2.75 * p ** .6, o = 1.15 * p, sd = S.sheet(x, 0, z, a, 1.35, .14, o, u, .15, g * .15, vz, 1); S.strings(sd, 85 * p, x, 0, z, a, 1.35, .14, o, u, .17, g * .15, vz, 1.15); S.sheet(x, 0, z, a - g * .4, 1.6, .08, o * 1.7, u * .55, .10, 0, vz, 1, 0, .03); S.fine(60 * p, x + g * .08, .04, z, .08, .7 * p, u * .9, g * .5, vz);
  }
  // 주인공 앞(카메라와 몸 사이)은 비워 둔다: 자리와 크기를 셰이더에 알려 그 앞을 지나는 방울을 지운다
  clear(x, y, z, q, k = 1) { this.spray.me.value.set(x, y, z, q); this.spray.ck.value += (k - this.spray.ck.value) * .15; }
  // 발차기: 뒤로 기울어 솟는 좁은 물기둥과 잔방울. 센 발차기와 여린 발차기가 번갈아 온다
  kick(x, z, g, p = 1, vz = 0) {
    const S = this.spray, a = Math.PI - g * .75, u = 2.5 * p ** .7, o = .95 * p, sd = S.sheet(x, 0, z, a, 1.7, .12, o, u, .12, 0, vz + .5, .85); S.strings(sd, 75 * p, x, 0, z, a, 1.9, .12, o * 1.3, u * 1.1, .12, g * .2, vz + .5, 1.1); S.fine(34 * p, x + g * .06, .04, z + .06, .09, .7 * p, u, g * .45, vz + .7); if (p > 1.) S.mist(x + g * .1, .10, z + .15, g * .3, .6, vz + .8, .20 * p, .5);
  }
  // 화면에 튄 물방울: 잠깐 맺혔다가 흘러내린다
  lens(n = 7) { for (let i = 0; i < n; i++) { const e = R() < .5 ? -1 : 1; this.add(11, e * (.45 + .5 * R()), -.75 + 1.25 * R(), 0, .15 * R(), 0, 0, .010 + .030 * R() * R(), 1.0 + .9 * R(), [R(), 1, 1], .05 + .35 * R(), .4); } }
  stars(x, y, z, n = 16, col = [1, .85, .3], vz = 0) { for (let i = 0; i < n; i++) { const a = R() * TWO, b = R() * 3 - .5, s = 1.0 + 1.9 * R(); this.add(2, x, y, z, Math.cos(a) * s, b * s * .8, Math.sin(a) * s * .6 + vz, .06 + .10 * R(), .4 + .4 * R(), col, 1.5, 1.6); } }
  // 조개를 줍거나 답을 맞혔을 때 번지는 빛
  flash(x, y, z, size = .5, col = [1, .85, .3], vz = 0) { this.add(9, x, y, z, 0, 0, vz, size * 1.25, .26, col, 0, 0); this.add(7, x, y, z, 0, 0, vz, size, .34, col, 0, 0); }
  // 조개를 먹은 순간: 머리 위의 짧은 반짝임, 얇은 고리 하나, 위와 옆으로 튀는 작은 별들. 머리 둘레에서 바깥으로만 날아가 주인공을 덮지 않는다
  pick(x, y, z, col = [1, .85, .3], vz = 0, big = 0) {
    const m = big ? 1.4 : 1, n = big ? 15 : 9; y += .22; this.add(6, x, y, z, 0, .5, vz, .40 * m, .32, col, 0, 0); this.add(2, x, y + .30 * m, z, 0, .7, vz, .15 * m, .20, col, 0, 0);
    for (let i = 0; i < n; i++) { const a = ((i + R() * .7) / n - .47) * 3.7, s = Math.sin(a), c = Math.cos(a), u = (1.3 + 1.0 * R()) * m; this.add(2, x + s * .30, y + c * .24, z, s * u, c * u * .8 + .5, vz, .07 + .06 * R(), .32 + .22 * R(), col, 3.2, .4); }
  }
  pow(x, y, z, size = .7, vz = 0) { this.add(8, x, y, z, 0, .2, vz, size, .30, [1, .8, R()], 0, 0); this.add(7, x, y, z, 0, 0, vz, size * 1.7, .36, [1, .95, .8], 0, 0); }
  streak(x, y, z, len, v, col = [.75, .95, 1]) { this.add(10, x, y, z, 0, 0, -len, .010 + .014 * R(), .30 + .2 * R(), col, 0, 0); this.V[((this.i + MAX - 1) % MAX) * 3 + 2] = -len; }
  confetti(x, y, z, n = 60, p = 1) { const K = [[1, .31, .27], [1, .82, .24], [.06, .71, .69], [.48, .31, .94], [1, .44, .66], [.35, .75, 1]]; for (let i = 0; i < n; i++) { const a = R() * TWO, s = (1 + 3 * R()) * p; this.add(3, x, y, z, Math.cos(a) * s, (3 + 4 * R()) * p, Math.sin(a) * s, .05 + .04 * R(), 1.6 + 1.6 * R(), K[i % 6].map(v => v * v * 1.15), 4.2, 1.5); } }
  bubbles(x, y, z, n = 3, s = .3) { for (let i = 0; i < n; i++) this.add(4, x + (R() - .5) * s, y + (R() - .5) * s, z + (R() - .5) * s, (R() - .5) * .3, .5 + R() * .5, (R() - .5) * .3, .018 + .05 * R() ** 2, 1.2 + R(), [1, 1, 1], -.8, 1); }
  step(dt) {
    const { P, V, A, life } = this, d = Math.min(dt, .05); let top = 0; for (let i = 0; i < MAX; i++) { const j = i * 3; if (life[i] <= 0) { A[i * 4 + 3] = 0; A[i * 4] = 0; continue; } life[i] -= d; const k = this.K[i], q = Math.exp(-this.drag[i] * d); V[j] *= q; V[j + 1] = V[j + 1] * q - this.grav[i] * d; V[j + 2] *= q; if (k === 11) P[j + 1] += V[j + 1] * d; else if (k !== 10) { P[j] += V[j] * d; P[j + 1] += V[j + 1] * d; P[j + 2] += V[j + 2] * d; }
      if (k === 4 && P[j + 1] > -.03) life[i] = 0; const t = Math.max(0, life[i] / this.max[i]); this.H[i] = 1 - t; A[i * 4] = this.size[i] * (k === 2 ? Math.sin(Math.min(1, t * 1.4) * 1.57) : k === 9 ? 1.3 - .5 * t : 1); if (k === 11 && V[j + 1] < 0) V[j] = Math.min(.7, -V[j + 1] * 2.2); A[i * 4 + 1] += this.spin[i] * d; A[i * 4 + 2] = k; A[i * 4 + 3] = k === 9 ? t : k === 10 ? Math.sin(Math.min(1, (1 - t) * 4) * 1.57) * Math.min(1, t * 2) : k === 8 ? Math.min(1, t * 3.5) : Math.min(1, t * 4); top = i + 1; }
    this.g.instanceCount = top; for (const a of this.at) a.needsUpdate = true;
  }
}
