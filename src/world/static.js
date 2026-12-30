// 구워 둔 배경 토막(.bin) 읽기와 재질
import * as T from 'three';
import { share, LIT, U } from '../gfx/engine.js';
import { BEND, LIGHT } from '../gfx/glsl.js';
import { grab, keep } from '../core/grab.js';
export const W = { uDetail: { value: null }, uCheer: { value: .35 }, uWave: { value: 0 }, uNight: { value: 0 }, uLamp: { value: 0 }, uShade: { value: 1.2 } };
export async function inflate(url) { return new Response(new Blob([await grab(url)]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer(); }
export function decode(buf) {
  const b = new Uint8Array(buf), hl = new Uint32Array(buf.slice(0, 4))[0], h = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + hl))); let o = 4 + hl; const n = h.n;
  const un = (cnt, w, sz) => { const s = cnt * w * sz, src = b.subarray(o, o + s), d = new Uint8Array(s), W = w * sz; o += s; for (let j = 0; j < W; j++) for (let i = 0, p = j * cnt; i < cnt; i++) d[i * W + j] = src[p + i]; return d.buffer; };
  const acc = (a, w) => { for (let i = w; i < a.length; i++) a[i] += a[i - w]; return a; };
  const P = acc(new Int16Array(un(n, 3, 2)), 3), N = acc(new Int8Array(un(n, 3, 1)), 3), A = acc(new Uint8Array(un(n, 4, 1)), 4), B = acc(new Uint8Array(un(n, 4, 1)), 4), z = h.big ? new Uint32Array(un(h.i, 1, 4)) : new Uint16Array(un(h.i, 1, 2)), I = h.big ? new Uint32Array(h.i) : new Uint16Array(h.i); let v = 0; for (let i = 0; i < h.i; i++) { const q = z[i]; v += q & 1 ? -((q + 1) >>> 1) : q >>> 1; I[i] = v; }
  const g = new T.BufferGeometry(), P4 = new Int16Array(n * 4), N4 = new Int8Array(n * 4); for (let i = 0; i < n; i++) { P4[i * 4] = P[i * 3]; P4[i * 4 + 1] = P[i * 3 + 1]; P4[i * 4 + 2] = P[i * 3 + 2]; N4[i * 4] = N[i * 3]; N4[i * 4 + 1] = N[i * 3 + 1]; N4[i * 4 + 2] = N[i * 3 + 2]; }
  g.setAttribute('position', new T.BufferAttribute(P4, 4)); g.setAttribute('normal', new T.BufferAttribute(N4, 4, true)); g.setAttribute('aA', new T.BufferAttribute(A, 4, true)); g.setAttribute('aB', new T.BufferAttribute(B, 4, true)); g.setIndex(new T.BufferAttribute(I, 1)); g.userData = { ...h, tris: h.i / 3 }; return g;
}
let base = null;
const VERT = /* glsl */`
${BEND} attribute vec4 aA, aB; uniform vec3 uLo; uniform float uSc, uTime, uCheer, uWave; varying vec3 vP, vN, vMv, vC; varying vec3 vL; varying float vLay;
void main(){ vec3 p = (position.xyz + 32767.) * uSc + uLo; vec3 w = (modelMatrix * vec4(p, 1.)).xyz; float lay = floor(aB.y * 15.9375 + .5), sw = aB.z;
  if (lay > 9.5 && lay < 10.5) { float t = uTime * (5.2 + 2.2 * fract(sw * 7.7)) + sw * 40.; float mw = pow(max(0., sin(w.z * .22 + uTime * 3.2)), 8.) * uWave; w.y += abs(sin(t)) * .20 * uCheer + mw * .42; w.x += sin(t * .5) * .04 * uCheer + sin(uTime * 2.1 + sw * 31.) * .05 * (w.y - .2); }
  else if (sw > .004) { float t = uTime * 1.5 + w.z * .35 + w.x * .22; w += sw * vec3(.09 * sin(t) + .03 * sin(t * 2.7), .05 * sin(t * 1.3 + 1.), .08 * cos(t * .9)); }
  vP = w; vN = normalize(mat3(modelMatrix) * normal.xyz); vC = pow(aA.rgb, vec3(2.2)); vL = vec3(aA.a * aA.a * 1.6, aB.x * aB.x * 1.6, aB.w); vLay = lay; vec4 mv = viewMatrix * vec4(w, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`;
const FRAG = /* glsl */`
precision highp sampler2DArray; ${LIGHT} uniform sampler2DArray uDetail; uniform float uNight; varying vec3 vP, vN, vMv, vC, vL; varying float vLay;
void main(){ float lay = floor(vLay + .5); vec3 N = normalize(vN), V = normalize(cameraPosition - vP), an = abs(N), alb = vC; float gloss = vL.z; bool sea = lay > 8.5 && lay < 9.5;
  if (lay > .5 && lay < 9.5) { vec2 q = an.y > .62 ? vP.xz : an.x > an.z ? vP.zy : vP.xy; float s = lay < 1.5 ? 1. : lay < 2.5 ? .62 : lay < 3.5 ? .42 : lay < 4.5 ? .62 : lay < 5.5 ? 1.6 : lay < 6.5 ? 1.1 : lay < 7.5 ? 1.2 : lay < 8.5 ? .55 : .075; if (sea) { float a = texture(uDetail, vec3(q * s + uTime * vec2(.006, .010), lay)).r, b = texture(uDetail, vec3(q.yx * s * 1.7 - uTime * vec2(.011, .004), lay)).r; alb *= .55 + a * b * .75; } else alb *= texture(uDetail, vec3(q * s, lay)).r * 1.25; }
  float sh = mix(1., shadow(vP + N * .02), .62); vec3 L = uSunCol * vL.x * sh + uAmbUp * vL.y, c = alb * L; float nv = max(dot(N, V), 0.);
  if (gloss > .01) { vec3 R = reflect(-V, N); float F = (lay < .5 && gloss > .9 ? .22 : .04) + .75 * pow(1. - nv, 5.); c += skyCol(R, sea ? .05 : .12) * F * gloss * clamp(vL.y * 1.3, 0., 1.); vec3 H = normalize(V + uSun); c += uSunCol * pow(max(dot(N, H), 0.), 70.) * gloss * .8 * clamp(vL.x, 0., 1.); }
  if (lay > 10.5) c = mix(c, alb * 2.4, uNight);
  float wet = smoothstep(.12, -.02, vP.y) * step(abs(vP.x), 3.); c *= 1. - .25 * wet;
  gl_FragColor = vec4(fog(c, -vMv.z, V), 1.); }`;
export function material(g) { const h = g.userData; return new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: { ...share(...LIT), ...W, uLo: { value: new T.Vector3(...h.lo) }, uSc: { value: h.sc } } }); }
const got = {};
export function loadPiece(name, dir = 'assets/world/') { return keep(got, name, () => inflate(dir + name + '.bin').then(b => { const g = decode(b); g.userData.mat = material(g); return g; })); }
export function piece(g) { const m = new T.Mesh(g, g.userData.mat); m.frustumCulled = false; return m; }
export function detailArray(img) { const n = 256, c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0); const D = new Uint8Array(n * n * 10); for (let i = 0; i < 10; i++) { const p = x.getImageData(i % 5 * n, (i / 5 | 0) * n, n, n).data; for (let j = 0; j < n * n; j++) D[i * n * n + j] = p[j * 4]; } const t = new T.DataArrayTexture(D, n, n, 10); t.format = T.RedFormat; t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; }
