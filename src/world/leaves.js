// 잎 송이: 잎 무늬가 있는 면마다 작은 잎 다발을 심어, 나무와 덤불의 윤곽을 복슬복슬하게 만든다. 언제나 우리 쪽을 보고, 밝기는 나무의 둥근 면을 따른다
import * as T from 'three';
import { share, LIT } from '../gfx/engine.js';
import { BEND, LIGHT } from '../gfx/glsl.js';
const LEAFY = 13, MAX = 9000; let tex = null;
// 잎 다발 그림: 빨강은 잎마다 다른 밝기, 투명은 모양
function sprig() {
  if (tex) return tex; const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'); let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 26; i++) { const ring = i < 11 ? 0 : i < 20 ? 1 : 2, a = i * 2.399 + R() * .5, d = [78, 48, 18][ring] + R() * 10, L = 40 + R() * 12, w = 15 + R() * 5, v = 110 + ring * 34 + R() * 60; x.save(); x.translate(n / 2 + Math.cos(a) * d, n / 2 + Math.sin(a) * d); x.rotate(a + (R() - .5) * 1.1); x.beginPath(); x.moveTo(-L * .62, 0); x.quadraticCurveTo(0, -w * 1.5, L * .62, 0); x.quadraticCurveTo(0, w * 1.5, -L * .62, 0); const g = x.createLinearGradient(-L * .6, 0, L * .6, 0), k = q => `rgb(${q | 0},${q | 0},${q | 0})`; g.addColorStop(0, k(v * .66)); g.addColorStop(1, k(Math.min(255, v * 1.12))); x.fillStyle = g; x.fill(); x.strokeStyle = k(Math.min(255, v * 1.25)); x.lineWidth = 1.6; x.beginPath(); x.moveTo(-L * .5, 0); x.lineTo(L * .5, 0); x.stroke(); x.restore(); }
  tex = new T.CanvasTexture(c); tex.colorSpace = T.NoColorSpace; tex.anisotropy = 4; tex.premultiplyAlpha = false; return tex;
}
// 면마다 따로인 잎 면의 방향을 이웃과 고르게 섞는다(각진 면이 사라진다)
export function soften(P, N, n) {
  const m = new Map(); for (let i = 0; i < n; i++) if (N[i * 4 + 3] === LEAFY) { const k = P[i * 4] + ',' + P[i * 4 + 1] + ',' + P[i * 4 + 2]; let q = m.get(k); if (!q) m.set(k, q = [0, 0, 0]); q[0] += N[i * 4]; q[1] += N[i * 4 + 1]; q[2] += N[i * 4 + 2]; q.push(i); }
  for (const q of m.values()) { const l = Math.hypot(q[0], q[1], q[2]); if (l > 1) for (let j = 3; j < q.length; j++) { const i = q[j] * 4; N[i] = q[0] / l * 127; N[i + 1] = q[1] / l * 127; N[i + 2] = q[2] / l * 127; } }
}
export function sow(h, I, P, N, B, D) {
  const F = []; let sum = 0; const e = (i, k) => P[i * 4 + k] * h.sc;
  for (let t = 0; t < h.b; t += 3) { const a = I[t], b = I[t + 1], c = I[t + 2]; if (N[a * 4 + 3] !== LEAFY) continue; const u = [e(b, 0) - e(a, 0), e(b, 1) - e(a, 1), e(b, 2) - e(a, 2)], v = [e(c, 0) - e(a, 0), e(c, 1) - e(a, 1), e(c, 2) - e(a, 2)], A = Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) / 2; if (A < 1e-5) continue; const s = Math.min(1.1, Math.max(.05, Math.sqrt(A) * 1.75)), k = A * 1.9 / (s * s); F.push([a, b, c, s, k]); sum += k; }
  if (!F.length) return null; const f = Math.min(1, MAX / sum), n = Math.ceil(sum * f) + 8, p = new Float32Array(n * 4), q = new Float32Array(n * 4), l = new Float32Array(n * 4), w = new Float32Array(n * 3); let o = 0, acc = 0, r = 11; const R = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (const [a, b, c, s, k] of F) { acc += k * f; while (acc >= 1 && o < n) { acc--; let u = R(), v = R(); if (u + v > 1) { u = 1 - u; v = 1 - v; } const t = 1 - u - v, mix = (X, w, j) => X[a * w + j] * t + X[b * w + j] * u + X[c * w + j] * v; for (let j = 0; j < 3; j++) { p[o * 4 + j] = (mix(P, 4, j) + 32767) * h.sc + h.lo[j]; q[o * 4 + j] = mix(N, 4, j) / 127; if (D) w[o * 3 + j] = mix(D, 4, j) / 255; } p[o * 4 + 3] = s * (.8 + .5 * R()) / Math.sqrt(Math.max(f, .35)); q[o * 4 + 3] = P[a * 4 + 3]; l[o * 4] = mix(B, 4, 0) / 252; l[o * 4 + 1] = mix(B, 4, 1) / 252; l[o * 4 + 2] = B[a * 4 + 2] / 255; l[o * 4 + 3] = R(); o++; } }
  const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('lP', new T.InstancedBufferAttribute(p, 4)); g.setAttribute('lN', new T.InstancedBufferAttribute(q, 4)); g.setAttribute('lL', new T.InstancedBufferAttribute(l, 4)); g.setAttribute('lD', new T.InstancedBufferAttribute(w, 3)); g.instanceCount = o; return g;
}
const VERT = /* glsl */`
${BEND} attribute vec4 lP, lN, lL; attribute vec3 lD; uniform sampler2D uPal; uniform float uTime; varying vec3 vP, vN, vMv, vA, vB, vL, vLp; varying vec2 q; varying float vR;
void main(){ int m = int(lN.w + .5); vec4 A = texelFetch(uPal, ivec2((m & 255) * 2, m >> 8), 0), C = texelFetch(uPal, ivec2((m & 255) * 2 + 1, m >> 8), 0); vec3 n = normalize(mat3(modelMatrix) * lN.xyz), w = (modelMatrix * vec4(lP.xyz, 1.)).xyz, V = normalize(cameraPosition - w); float s = lP.w * smoothstep(-.45, -.1, dot(n, V)), sw = lL.z;
#ifdef MAP
  float k = .42;
#else
  float k = 1.;
#endif
  float t = uTime * 1.5 + w.z * .35 + w.x * .22; w += sw * k * vec3(.09 * sin(t) + .03 * sin(t * 2.7), .05 * sin(t * 1.3 + 1.), .08 * cos(t * .9)); w += n * lP.w * .10;
  float a = lL.w * 6.2832 + .10 * sin(uTime * 1.9 + lL.w * 40.), ca = cos(a), sa = sin(a); vec2 c = mat2(ca, sa, -sa, ca) * position.xy; q = position.xy * .5 + .5; vR = fract(lL.w * 17.3); vec4 mv = viewMatrix * vec4(w, 1.); mv.xy += c * s * .62; mv.z += s * .22; vec3 r = (vec4(c, 0., 0.) * viewMatrix).xyz;
  vP = w; vN = normalize(n + r * .42); vMv = mv.xyz; vA = pow(A.rgb, vec3(2.2)); vB = pow(C.rgb, vec3(2.2)); vL = vec3(lL.xy * lL.xy * 1.6, A.a); vec3 lp = lD * 1.012; vLp = lp * lp * 3.; gl_Position = projectionMatrix * bend(mv); }`;
const FRAG = /* glsl */`
${LIGHT} uniform sampler2D uSprig; uniform float uLamp, uShade; varying vec3 vP, vN, vMv, vA, vB, vL, vLp; varying vec2 q; varying float vR;
void main(){ vec4 t = texture2D(uSprig, q); float a = clamp((t.a - .42) / max(fwidth(t.a), 1e-3) + .5, 0., 1.); if (a < .02) discard; vec3 N = normalize(vN), V = normalize(cameraPosition - vP); float up = N.y * .5 + .5, k = t.r / max(t.a, .3);
  vec3 alb = mix(vA, vB, clamp(up * .62 + vR * .38 + k * .35 - .38, 0., 1.)) * (.62 + .55 * k); float dyn = mix(1., shadow(vP + N * .05), .62), nl = dot(N, uSun), sun = vL.x * dyn * (.72 + .42 * nl);
  vec3 amb = mix(uAmbUp, vec3(1.14, 1., .98) * dot(uAmbUp, vec3(.3, .59, .11)), .55) * uShade * (1. - min(uAir.w * 1.9, .42)), c = alb * (uSunCol * sun + amb * vL.y * (.74 + .36 * up) + vLp * uLamp) * .98;
  c += vB * uSunCol * pow(max(0., dot(V, -uSun) * .5 + .5), 3.) * .35 * vL.x * k;                                                       // 해를 등지면 잎이 빛을 머금는다
  c += (uAmbUp * .9 + uSunCol * .25 * vL.x) * pow(1. - max(dot(N, V), 0.), 3.) * (alb * .6 + .05) * vL.y * up;
  gl_FragColor = vec4(fog(settle(c, -vMv.z, 0.), -vMv.z, V), a); }`;
export function leafMat(h, W, map) { return new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, defines: map ? { MAP: 1 } : {}, alphaToCoverage: true, uniforms: { ...share(...LIT), uLamp: W.uLamp, uShade: W.uShade, uPal: { value: h.palette }, uSprig: { value: sprig() } } }); }
