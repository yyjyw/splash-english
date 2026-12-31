// 물가 풍경 토막(.bin 3판): 구워 둔 해·하늘·등불 빛 + 셰이더가 그리는 또렷한 무늬 + 바닥 그림자 그림 + 도는 것·흔들리는 것
import * as T from 'three';
import { share, LIT, U, HQ } from '../gfx/engine.js';
import { BEND, LIGHT } from '../gfx/glsl.js';
import { PATTERNS } from './patterns.js';
import { W, inflate } from './static.js';
import { keep, picture } from '../core/grab.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { soften, sow, leafMat } from './leaves.js';
const SP = 8;
export async function decode3(buf) {
  await MeshoptDecoder.ready; const b = new Uint8Array(buf), hl = new Uint32Array(buf.slice(0, 4))[0], h = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + hl))), n = h.n, pal = b.slice(4 + hl, 4 + hl + h.pal * 8); let o = 4 + hl + h.pal * 8;
  const un = (i, w, A) => { const d = new Uint8Array(n * w); MeshoptDecoder.decodeVertexBuffer(d, n, w, b.subarray(o, o += h.s[i])); return new A(d.buffer); }, I = new Uint8Array(h.i * (n > 65535 ? 4 : 2)); MeshoptDecoder.decodeIndexBuffer(I, h.i, n > 65535 ? 4 : 2, b.subarray(o, o += h.s[0]));
  const at = { position: new T.BufferAttribute(un(1, 8, Int16Array), 4), aN: new T.BufferAttribute(un(2, 4, Int8Array), 4), aB: new T.BufferAttribute(un(3, 4, Uint8Array), 4), aU: new T.BufferAttribute(un(4, 4, Int16Array), 2) }, ix = new T.BufferAttribute(n > 65535 ? new Uint32Array(I.buffer) : new Uint16Array(I.buffer), 1); at.aP = at.position; if (h.s[5]) at.aD = new T.BufferAttribute(un(5, 4, Uint8Array), 4, true);
  soften(at.position.array, at.aN.array, n); const leaf = sow(h, ix.array, at.position.array, at.aN.array, at.aB.array, at.aD?.array);
  const X = ix.array, NN = at.aN.array, fx = []; for (let t = 0; t < h.b; t += 3) if (NN[X[t] * 4 + 3] === 29) fx.push(X[t], X[t + 1], X[t + 2]);   // 관중의 털이 있는 면만 따로 모은다
  let fur = null; if (fx.length) { fur = new T.InstancedBufferGeometry(); for (const [k, v] of Object.entries(at)) fur.setAttribute(k, v); fur.setIndex(new T.BufferAttribute(n > 65535 ? new Uint32Array(fx) : new Uint16Array(fx), 1)); fur.instanceCount = 5; }
  const mk = (a, n) => { const g = new T.BufferGeometry(); for (const [k, v] of Object.entries(at)) g.setAttribute(k, v); g.setIndex(ix); g.setDrawRange(a, n); return g; }; const g = mk(0, h.b); g.far = mk(h.a, h.i - h.a);   // 가까이: [가까이만][늘], 멀리: [늘][멀리만]
  const P = new Uint8Array(1024 * 4); P.set(pal); const t = new T.DataTexture(P, 512, 2); t.needsUpdate = true; g.userData = { ...h, tris: h.b / 3, palette: t, leaf, fur }; return g;   // 색표: 재료 하나에 두 칸(첫 색+윤기, 둘째 색+층)
}
const VERT = /* glsl */`
#ifdef MAP
#define TOYK .42
#else
#define TOYK 1.
#endif
${BEND} attribute vec4 aP, aN, aB; attribute vec2 aU;
#ifdef LAMPS
attribute vec4 aD;
#endif
uniform sampler2D uPal; uniform vec3 uLo; uniform vec4 uSpP[${SP}], uSpA[${SP}]; uniform vec2 uLr; uniform vec4 uMr; uniform float uSc, uTime, uCheer, uWave; varying vec3 vP, vN, vMv, vC, vC2, vL, vLp, vW; varying vec2 vU, vG; flat varying vec3 vF;
#ifdef FUR
varying vec3 vO; varying float vK;
#endif
vec3 turn(vec3 p, vec3 k, float a){ float c = cos(a), s = sin(a); return p * c + cross(k, p) * s + k * dot(k, p) * (1. - c); }
void main(){ vec3 p = (aP.xyz + 32767.) * uSc + uLo, n = aN.xyz; int m = int(aP.w); vec4 A = texelFetch(uPal, ivec2((m & 255) * 2, m >> 8), 0), C = texelFetch(uPal, ivec2((m & 255) * 2 + 1, m >> 8), 0); float lay = floor(C.a * 255. + .5), sw = aB.z / 255.; int sp = int(aB.w) & 127;
  if (sp > 0) { vec4 q = uSpP[sp - 1], k = uSpA[sp - 1]; float a = uTime * q.w; p = q.xyz + turn(p - q.xyz, k.xyz, a); n = turn(n, k.xyz, a); }
  vec3 w = (modelMatrix * vec4(p, 1.)).xyz;
  if (lay > 9.5 && lay < 10.5) { float t = uTime * (5.2 + 2.2 * fract(sw * 7.7)) + sw * 40.; float mw = pow(max(0., sin(w.z * .22 + uTime * 3.2)), 8.) * uWave; w.y += (abs(sin(t)) * .20 * uCheer + mw * .42) * TOYK; w.x += (sin(t * .5) * .04 * uCheer + sin(uTime * 2.1 + sw * 31.) * .05 * (w.y - .2)) * TOYK; }
  else if (lay > 11.5 && lay < 12.5) { float t = uTime * 1.3 + sw * 40.; w.y += sin(t) * .06 * TOYK; w.x += sin(t * .7) * .04 * TOYK; }
  else if (sw > .004) { float t = uTime * 1.5 + w.z * .35 + w.x * .22; w += sw * TOYK * vec3(.09 * sin(t) + .03 * sin(t * 2.7), .05 * sin(t * 1.3 + 1.), .08 * cos(t * .9)); }
#ifdef FUR
  vO = p; vK = (float(gl_InstanceID) + 1.) / 5.; vec3 fn = mat3(modelMatrix) * n; fn /= max(length(fn), 1.); w += (fn + vec3(0., -.35, 0.) * vK) * vK * .019 * TOYK * smoothstep(.05, .30, max(A.r, max(A.g, A.b)));
#endif
  vP = w; vW = vec3(w.xy, p.z + mod(modelMatrix[3].z, 320.)); vN = normalize(mat3(modelMatrix) * n); vC = pow(A.rgb, vec3(2.2)); vC2 = pow(C.rgb, vec3(2.2)); vec2 lq = aB.xy / 252.; vL = vec3(lq * lq * 1.6, A.a); vLp = vec3(0.);
#ifdef LAMPS
  vec3 lp = aD.rgb * 1.012; vLp = lp * lp * 3.;
#endif
  vU = aU / 128.; 
#ifdef MAP
  vG = (p.xz - uMr.xy) / uMr.zw;
#else
  vG = vec2((abs(p.x) - uLr.x) / (uLr.y - uLr.x), 1. + p.z / 40.);
#endif
  vF = vec3(aN.w, lay, aB.w > 127.5 ? 1. : 0.); vec4 mv = viewMatrix * vec4(w, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`;
const FRAG = /* glsl */`
precision highp sampler2DArray; uniform sampler2D uSigns; ${LIGHT} ${PATTERNS} uniform sampler2DArray uDetail; uniform sampler2D uLm, uLq; uniform float uNight, uLamp, uShade; varying vec3 vP, vN, vMv, vC, vC2, vL, vLp, vW; varying vec2 vU, vG; flat varying vec3 vF;
#ifdef FUR
varying vec3 vO; varying float vK;
#endif
void main(){ float lay = vF.y; vec3 N = normalize(vN), V = normalize(cameraPosition - vP), an = abs(N); vec2 w = fwidth(vU), wq = fwidth(vW.xz) + fwidth(vW.yy) * .5; float sh = 1., gl = vL.z, em = 0.; bool ground = vF.x > 12.5 && vF.x < 15.5 || vF.x > 22.5 && vF.x < 23.5 || vF.x > 27.5 && vF.x < 31.5;
#ifdef MAP
  vec4 lm = texture2D(uLm, vG); vec2 uu = vF.z > .5 ? (lm.ba - .5) * 1.28 : vU;                                                      // 지도의 땅은 풀·길 가장자리까지의 거리도 그림에서 읽는다
#else
  #define uu vU
#endif
  #ifdef MAP
  float kw = ground ? 1. : 1.6;                                                                                                    // 장난감 마을은 무늬도 잘게
#else
  const float kw = 1.;
#endif
#ifdef FUR
  vec3 fo = vO * (1. / .0085); float fh = h2(floor(fo.xy) + floor(fo.z) * 17.3), fr = length(fract(fo) - .5); if (fr > mix(.85, .42, vK) || fh < vK * .66 || -vMv.z > 16.) discard;
#endif
  vec3 alb = vF.x > .5 ? paint(vF.x, uu, ground ? wq : w, wq * kw, vW * kw, N, vC, vC2, sh, gl, em) : vC, L = vL, Lp = vLp;
  if (lay > .5 && lay < 9.5) { vec2 q = an.y > .62 ? vW.xz : an.x > an.z ? vW.zy : vW.xy; float s = lay < 1.5 ? 1. : lay < 2.5 ? .62 : lay < 3.5 ? .42 : lay < 4.5 ? .62 : lay < 5.5 ? 1.6 : lay < 6.5 ? 1.1 : lay < 7.5 ? 1.2 : lay < 8.5 ? .55 : .075; if (lay > 8.5) { float a = texture(uDetail, vec3(q * s + uTime * vec2(.006, .010), lay)).r, b = texture(uDetail, vec3(q.yx * s * 1.7 - uTime * vec2(.011, .004), lay)).r; alb *= .55 + a * b * .75; } else alb *= texture(uDetail, vec3(q * s, lay)).r * 1.25; }
#ifdef MAP
  if (vF.z > .5) { L.xy = lm.rg * lm.rg * 1.6; float k = texture2D(uLq, vG).r; Lp = vec3(1., .72, .40) * k * k * 3.; }
#else
  if (vF.z > .5) { vec3 k = texture2D(uLm, vG).rgb; L.xy = k.rg * k.rg * 1.6; Lp = vec3(1., .72, .40) * k.b * k.b * 3.; }
#endif
#ifdef MAP
  L.x *= 1. - .30 * smoothstep(.46, .70, vn(vP.xz * .085 + uTime * vec2(.040, .014)) * .72 + vn(vP.xz * .23 + uTime * vec2(.07, .03)) * .28); if (vP.y < .0) L.x *= 1. + smoothstep(.0, -.12, vP.y) * uCausAmt * .8 * (caustic(vP * 2.6) - .30);   // 땅 위를 지나는 구름 그늘, 물속의 빛 그물
#endif
#ifndef MAP
  L.x *= 1. - .46 * smoothstep(.44, .70, vn(vW.xz * .13 + uTime * vec2(.030, .010)) * .75 + vn(vW.xz * .37 + uTime * .02) * .25);   // 길 위에 드리운 큰 구름·나무 그늘: 밝은 곳과 어두운 곳이 번갈아 온다
#endif
#ifdef FUR
  sh *= .84 + .26 * vK;
#endif
  float dyn = mix(1., shadow(vP + N * .02), .62); bool glass = vF.x > 17.5 && vF.x < 18.5; if (glass) L = vec3(max(L.x, .25), max(L.y, .8), L.z); vec3 amb = mix(uAmbUp, vec3(1.14, 1., .98) * dot(uAmbUp, vec3(.3, .59, .11)), .55) * uShade; vec3 c = alb * (uSunCol * L.x * dyn + amb * L.y + Lp * uLamp) * sh * .94; float dark = 1. - smoothstep(.0, .55, L.x * dyn); c = mix(c, c * mix(vec3(1.), alb / max(max(alb.r, max(alb.g, alb.b)), 1e-3), .35) * 1.12, dark); float nv = max(dot(N, V), 0.), up = N.y * .5 + .5;
  c += (uAmbUp * .9 + uSunCol * .25 * L.x) * pow(1. - nv, 3.) * (alb * .6 + .10) * L.y * up * step(vF.z, .5);                          // 가장자리에 도는 하늘빛
  if (gl > .01) { vec3 R = reflect(-V, N); float F = (glass ? .30 : .04) + .75 * pow(1. - nv, 5.); bool sea = lay > 8.5 && lay < 9.5; c += skyCol(R, sea ? .05 : .12) * F * gl * clamp(L.y * 1.3, 0., 1.); vec3 H = normalize(V + uSun); c += uSunCol * pow(max(dot(N, H), 0.), 70.) * gl * .8 * clamp(L.x, 0., 1.); }
  if (lay > 10.5 && lay < 11.5) c = mix(c, alb * mix(1.7, 1.25, uNight) + .10 * alb.r, max(uNight, uLamp * .8)); if (em > .5) c = mix(c, alb * 1.7, max(.35, uNight)); if (vF.x > 15.5 && vF.x < 16.5) c = mix(c, alb * 1.15, uNight * .72);   // 밤에는 간판에 불이 들어온다
 
  
#ifndef MAP
  float wet = smoothstep(.12, -.02, vP.y) * step(abs(vP.x), 3.); c *= 1. - .25 * wet;
#endif
  c = fog(c, -vMv.z, V); gl_FragColor = vec4(c.r + c.g + c.b < 1e4 ? clamp(c, 0., 40.) : vec3(0.), 1.); }`;
export const SH = { uSigns: { value: null } }, white = new T.DataTexture(new Uint8Array([200, 200, 0, 255]), 1, 1), dark = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); white.needsUpdate = dark.needsUpdate = true;
function material(g, fur) {
  const h = g.userData, P = [], A = []; for (let i = 0; i < SP; i++) { const s = h.sp?.[i] || [0, 0, 0, 0, 0, 1, 0, 0]; P.push(new T.Vector4(...s.slice(0, 4))); A.push(new T.Vector4(...s.slice(4, 8))); }
  return new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, defines: { ...(h.s[5] ? { LAMPS: 1 } : {}), ...(h.mr ? { MAP: 1 } : {}), ...(fur ? { FUR: 1 } : {}) }, uniforms: { ...share(...LIT), ...W, ...SH, uPal: { value: h.palette }, uLo: { value: new T.Vector3(...h.lo) }, uSc: { value: h.sc }, uSpP: { value: P }, uSpA: { value: A }, uLr: { value: new T.Vector2(...(h.lr || [0, 1])) }, uMr: { value: new T.Vector4(...(h.mr || [0, 0, 1, 1])) }, uLm: { value: white }, uLq: { value: dark } } });
}
// 등불의 빛무리: 언제나 우리 쪽을 보는 부드러운 동그라미
const HV = /* glsl */`${BEND} attribute vec4 aS; attribute vec3 aK; uniform float uTime; varying vec2 q; varying vec3 k; void main(){ q = aS.xy; vec4 mv = modelViewMatrix * vec4(position, 1.); float f = 1. + .05 * sin(uTime * 5. + position.z * 9.) + .04 * sin(uTime * 11.3 + position.x * 7.); mv.xy += q * aS.z * f; mv.z += min(.35, aS.z * .4); k = aK * (1. - smoothstep(60., 130., -mv.z)); gl_Position = projectionMatrix * bend(mv); }`, HF = /* glsl */`uniform float uLamp; varying vec2 q; varying vec3 k; void main(){ float r = length(q); if (r > 1.) discard; float a = pow(1. - r, 2.6) * .26 + .16 * smoothstep(.26, .0, r); gl_FragColor = vec4(k * a * uLamp, 1.); }`; let hm = null;
function halos(L) {
  const n = L.length, p = [], s = [], k = [], ix = []; L.forEach(([x, y, z, r, g, b, d], i) => { for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { p.push(x, y, z); s.push(u, v, d, 0); k.push(r, g, b); } const o = i * 4; ix.push(o, o + 1, o + 2, o, o + 2, o + 3); });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('aS', new T.Float32BufferAttribute(s, 4)); g.setAttribute('aK', new T.Float32BufferAttribute(k, 3)); g.setIndex(ix); hm = hm || new T.ShaderMaterial({ vertexShader: HV, fragmentShader: HF, uniforms: { ...share('uBend', 'uTime'), uLamp: W.uLamp }, transparent: true, depthWrite: false, blending: T.AdditiveBlending }); const m = new T.Mesh(g, hm); m.frustumCulled = false; m.renderOrder = 3; return m;
}
// 바닥 빛 그림: 해·하늘·등불 세 장이 옆으로 붙어 있다 → 한 장의 세 색으로. 지도는 풀·길까지의 거리 두 장이 더 있다 → [해·하늘·풀·길, 등불]
const shot = (D, w, h, f) => { const t = new T.DataTexture(D, w, h, f); t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; };
async function lightmap(url, n = 3, lamp = true) { const im = await picture(url), w = im.width / n | 0, h = im.height, c = document.createElement('canvas'); c.width = w * n; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); const s = x.getImageData(0, 0, w * n, h).data, D = new Uint8Array(w * h * 4), Q = n > 3 && lamp ? new Uint8Array(w * h) : null, P = n > 3 ? [0, 1, 3, 4] : [0, 1, 2]; if (n < 4) D.fill(255); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const o = (h - 1 - j) * w + i, q = j * w * n + i; P.forEach((p, k) => { D[o * 4 + k] = s[(q + p * w) * 4]; }); if (Q) Q[o] = s[(q + 2 * w) * 4]; } return [shot(D, w, h, T.RGBAFormat), Q && (() => { const t = shot(Q, w, h, T.RedFormat); t.unpackAlignment = 1; return t; })()]; }
const got = {};
export function loadPiece(name, dir = 'assets/world/') { return keep(got, name, () => inflate(dir + name + '.bin').then(async b => { const g = await decode3(b), h = g.userData, j = /^map(\d)/.exec(name); if (j) { h.lm = 1; h.mr = [-12.5 - 1 / 7, -8 - 16 * j[1] - 1 / 7, 25 + 2 / 7, 16 + 2 / 7]; } h.mat = material(g); if (h.fur) h.furMat = material(g, true); if (h.leaf) h.leafMat = leafMat(h, W, !!h.mr); if (h.lm) { const [a, b] = await lightmap(dir + name + '.webp', j ? 5 : 3, !!h.lamps?.length); h.mat.uniforms.uLm.value = a; if (b) h.mat.uniforms.uLq.value = b; } if (h.lamps?.length) h.halo = halos(h.lamps); return g; })); }
export function piece(g) { const m = new T.Mesh(g, g.userData.mat); m.frustumCulled = false; if (g.userData.halo) { const h = new T.Mesh(g.userData.halo.geometry, g.userData.halo.material); h.frustumCulled = false; h.renderOrder = 3; m.add(h); m.halo = h; } if (g.userData.leaf) { const l = m.leaf = new T.Mesh(g.userData.leaf, g.userData.leafMat); l.frustumCulled = false; m.add(l); } if (g.userData.fur) { const l = m.fur = new T.Mesh(g.userData.fur, g.userData.furMat); l.frustumCulled = false; m.add(l); } m.lod = far => { const q = far ? g.far : g; if (m.geometry !== q) m.geometry = q; if (m.fur) m.fur.visible = !far && HQ.tier > 2; if (m.leaf) m.leaf.visible = !far && U.uShadowOn.value > .5; if (m.halo) m.halo.visible = W.uLamp.value > .01; }; return m; }
