// 놀이에 쓰는 물건: 모델 묶음(things.bin)을 읽고, 같은 것을 여러 개 한 번에 그린다
import * as T from 'three';
import { share, LIT, packed } from '../gfx/engine.js';
import { BEND, LIGHT } from '../gfx/glsl.js';
import { decode } from './static.js';
import { grab } from '../core/grab.js';
const VERT = /* glsl */`
${BEND} attribute vec4 aA, aB; uniform vec3 uLo; uniform float uSc, uFront; varying vec3 vP, vN, vMv, vC; varying vec2 vK;
void main(){ mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
  M = M * instanceMatrix;
  #endif
  vec4 w = M * vec4((position.xyz + 32767.) * uSc + uLo, 1.); vP = w.xyz; vN = normalize(mat3(M) * normal.xyz); vC = pow(aA.rgb, vec3(2.2)); vK = vec2(aB.w, min(1., aB.x * aB.x * 1.6));
  #ifdef USE_INSTANCING_COLOR
  vC *= instanceColor;
  #endif
  vec4 mv = viewMatrix * w; vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv);
  #ifdef FRONT
  gl_Position.z = (uFront + (gl_Position.z / gl_Position.w - .9826) * 2.) * gl_Position.w;
  #endif
}`;
const FRAG = /* glsl */`
${LIGHT} uniform vec3 uTint, uGlow; uniform float uAlpha, uFlat; varying vec3 vP, vN, vMv, vC; varying vec2 vK;
  #ifdef BUBBLE
  uniform sampler2D uDepth; uniform vec2 uRes, uNF;
  #endif
void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition - vP); if (!gl_FrontFacing) N = -N;
  #ifdef BUBBLE
  float dz = texture2D(uDepth, gl_FragCoord.xy / uRes).r * 2. - 1.; if (2. * uNF.x * uNF.y / (uNF.y + uNF.x - dz * (uNF.y - uNF.x)) < -vMv.z - .02) discard;
  float nv = max(dot(N, V), 0.), f = pow(1. - nv, 2.2); vec3 ir = .5 + .5 * cos(6.28 * (vec3(0., .33, .67) + nv * 1.3 + vP.y * .6 + uTime * .1)); vec3 c = mix(uTint, ir, .45) * (.35 + .9 * f) + skyCol(reflect(-V, N), .02) * (.10 + .5 * f); float a = clamp(.10 + .80 * f, 0., 1.) * uAlpha; vec3 H = normalize(V + uSun); float s = pow(max(dot(N, H), 0.), 120.); c += s * 2.; a = max(a, min(1., s)); gl_FragColor = vec4(fog(c, -vMv.z, V), a);
  #else
  vec3 alb = vC * uTint; float g = vK.x, metal = step(.75, g); vec3 c = lit(Look(alb, g * (1. - metal), mix(.45, .12, g), .35, .55, 0.), N, V, vP, vK.y);
  if (metal > .5) { vec3 R = reflect(-V, N); float e = dot(skyCol(R, .12), vec3(.30, .45, .25)); c = alb * (vec3(1.12, .98, .78) * (e * .72 + .20 + .55 * max(dot(N, uSun), 0.)) * (.55 + .45 * vK.y)) + vec3(1., .86, .5) * pow(max(dot(N, normalize(V + uSun)), 0.), 40.) * .9; c *= 1. - .05 * min(uAir.w * 9., 1.); float q = max(dot(N, V), 0.); c = mix(c, alb * (.62 + .5 * q), .45) * mix(vec3(.46, .30, .20), vec3(1.), smoothstep(.05, .50, q)); c *= min(1., 1.02 / max(max(c.r, c.g), .01)); }   // 조개: 가장자리를 짙게 둘러 노을빛 물 위에서도 모양이 또렷하고, 번질 만큼 밝아지지 않는다
  c += alb * (uAmbUp * 1.15 + uSunCol * .16) * smoothstep(.1, -.4, uSun.z) * (1. - .65 * min(uAir.w * 9., 1.)) * max(dot(N, V), 0.);   // 노을·밤처럼 해가 앞에 있을 때 보는 쪽에서 받쳐 주는 빛
  c = mix(c, alb * .95, uFlat) + uGlow; gl_FragColor = vec4(fog(c, -vMv.z * mix(.85, .45, metal), V), uAlpha);   // uFlat: 심판의 카드처럼 노을이나 밤에도 제 색이어야 하는 것
  #endif
}`;
export const G = {};
export const loadThings = () => Promise.all(['things', 'more'].map(n => bundle(`assets/world/${n}.bin`)));
export async function bundle(url) {
  const b = await grab(url), n = new DataView(b).getUint32(0, true), ix = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))); let o = 4 + n;
  await Promise.all(ix.map(([k, l]) => { const p = b.slice(o, o + l); o += l; return new Response(new Blob([p]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer().then(q => { G[k] = decode(q); }); })); return G;
}
export function mat(k, o = {}) { const h = G[k].userData; return new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, side: o.two ? T.DoubleSide : T.FrontSide, transparent: !!o.bubble || o.alpha != null, depthWrite: !o.bubble, defines: { ...(o.bubble ? { BUBBLE: 1 } : {}), ...(o.front ? { FRONT: 1 } : {}) }, uniforms: { ...share(...LIT), ...(o.bubble ? share('uDepth', 'uRes', 'uNF') : {}), uLo: { value: new T.Vector3(...h.lo) }, uSc: { value: h.sc }, uTint: { value: new T.Vector3(...(o.tint || [1, 1, 1])) }, uGlow: { value: new T.Vector3() }, uAlpha: { value: o.alpha ?? 1 }, uFlat: { value: o.plain || 0 } } }); }
export function thing(k, o = {}) { const m = packed(new T.Mesh(G[k], mat(k, o)), G[k].userData); m.frustumCulled = false; if (!o.bubble && !o.flat) m.layers.enable(1); m.glow = m.material.uniforms.uGlow.value; return m; }
// 같은 물건 여러 개. 매 장면마다 put 으로 자리를 채운다
const q = new T.Quaternion(), e = new T.Euler(), v = new T.Vector3(), s = new T.Vector3(), M = new T.Matrix4();
export class Many { constructor(k, n, o = {}) { this.m = packed(new T.InstancedMesh(G[k], mat(k, o), n), G[k].userData); this.m.frustumCulled = false; this.m.instanceMatrix.setUsage(T.DynamicDrawUsage); this.cap = n; if (!o.flat && !o.bubble) this.m.layers.enable(1); this.n = this.m.count = 0; } begin() { this.n = 0; } put(x, y, z, rx = 0, ry = 0, rz = 0, sc = 1) { if (this.n >= this.cap) return; M.compose(v.set(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), s.setScalar(sc)); this.m.setMatrixAt(this.n++, M); } end() { this.m.count = this.n; this.m.visible = this.n > 0; this.m.instanceMatrix.needsUpdate = true; } }
// 저마다 색이 다른 같은 물건들. 자리는 행렬로 바로 준다
export class Flock { constructor(k, n) { const m = this.m = packed(new T.InstancedMesh(G[k], mat(k), n), G[k].userData); m.frustumCulled = false; m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3); m.layers.enable(1); this.cap = n; this.n = m.count = 0; } begin() { this.n = 0; } put(M, c) { if (this.n >= this.cap) return; this.m.setMatrixAt(this.n, M); this.m.instanceColor.setXYZ(this.n++, c ? c.r : 1, c ? c.g : 1, c ? c.b : 1); } end() { const m = this.m; m.count = this.n; m.visible = this.n > 0; m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true; } }
