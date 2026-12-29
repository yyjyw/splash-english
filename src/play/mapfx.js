// 지도 위의 눈요기: 뭉게구름(잠긴 단계를 감싼 구름 포함), 지금 단계의 빛나는 고리, 무지개. 물 위에 겹쳐 그리므로 앞뒤는 깊이 그림을 읽어 가린다
import * as T from 'three';
import { share, LIT } from '../gfx/engine.js';
import { BEND, LIGHT } from '../gfx/glsl.js';
const BACK = `uniform sampler2D uDepth; uniform vec2 uRes, uNF; float behind(float d){ float z = texture2D(uDepth, gl_FragCoord.xy / uRes).r * 2. - 1.; return 2. * uNF.x * uNF.y / (uNF.y + uNF.x - z * (uNF.y - uNF.x)) - d; }`;
const quad = (w = 1, h = 1) => new T.BufferAttribute(new Float32Array([-w / 2, -h / 2, 0, w / 2, -h / 2, 0, w / 2, h / 2, 0, -w / 2, h / 2, 0]), 3), U3 = ['uDepth', 'uRes', 'uNF'];
export class Puffs {
  constructor(tex, n) {
    const g = new T.InstancedBufferGeometry(); g.setAttribute('position', quad()); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('aP', this.P = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4)); g.setAttribute('aQ', this.Q = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4)); this.P.setUsage(T.DynamicDrawUsage); this.Q.setUsage(T.DynamicDrawUsage); this.cap = n; this.L = [];
    this.m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { ...share(...LIT, ...U3), t: { value: tex } }, vertexShader: `${BEND} attribute vec4 aP, aQ; varying vec2 q; varying float vA; varying vec3 vMv; void main(){ vec2 p = position.xy; q = (vec2(mod(aQ.x, 2.), floor(aQ.x / 2.)) + vec2(aQ.z > 0. ? p.x + .5 : .5 - p.x, .5 - p.y)) * .5; vA = aQ.y; vec4 mv = viewMatrix * vec4(aP.xyz, 1.); mv.xy += p * vec2(1.6, 1.) * aP.w; vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`,
      fragmentShader: `${LIGHT} ${BACK} uniform sampler2D t; varying vec2 q; varying float vA; varying vec3 vMv; void main(){ vec4 c = texture2D(t, q); float d = -vMv.z, a = c.a * vA * clamp(behind(d) / .55 + .2, 0., 1.); if (a < .008) discard; vec3 k = pow(c.rgb, vec3(2.2)); k = mix(k, k * k, .25) * 1.32 * (uSunCol * .72 + uAmbUp * .42); gl_FragColor = vec4(fog(k, d, vec3(0., 0., 1.)), a); }` })); this.m.frustumCulled = false; this.m.renderOrder = 6;
  }
  begin() { this.L.length = 0; }
  put(x, y, z, s, tile, a = 1, flip = 1) { if (a > .01 && this.L.length < this.cap) this.L.push([x, y, z, s, tile, a, flip]); }
  end() { this.L.sort((a, b) => a[2] - b[2]); this.L.forEach((q, i) => { this.P.setXYZW(i, q[0], q[1], q[2], q[3]); this.Q.setXYZW(i, q[4], q[5], q[6], 0); }); this.P.needsUpdate = this.Q.needsUpdate = true; this.m.geometry.instanceCount = this.L.length; this.m.visible = this.L.length > 0; }
}
// 물 위로 퍼져 나가는 둥근 빛
export class Halo {
  constructor(size = 5.2) {
    const g = new T.BufferGeometry(); g.setAttribute('position', quad(size, size)); g.setIndex([0, 1, 2, 0, 2, 3]); g.rotateX(-Math.PI / 2); this.u = { ...share(...LIT, ...U3), uCol: { value: new T.Vector3(1.0, .62, .12) }, uS: { value: size / 2 } };
    this.m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: T.AdditiveBlending, uniforms: this.u, vertexShader: `${BEND} varying vec2 q; varying vec3 vMv; uniform float uS; void main(){ q = position.xz / uS; vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`,
      fragmentShader: `${BACK} uniform float uTime; uniform vec3 uCol; varying vec2 q; varying vec3 vMv; void main(){ float r = length(q), a = .0; for (int i = 0; i < 2; i++) { float k = fract(uTime * .55 + float(i) * .5), R = mix(.36, .98, k); a += smoothstep(.10, .0, abs(r - R)) * (1. - k) * smoothstep(0., .12, k); } a += .16 * exp(-abs(r - .42) * 11.); a *= smoothstep(1., .8, r) * clamp(behind(-vMv.z) / .25 + 1., 0., 1.); if (a < .01) discard; gl_FragColor = vec4(uCol * a, 1.); }` })); this.m.frustumCulled = false; this.m.renderOrder = 5;
  }
}
export class Rainbow {
  constructor(w = 30, h = 15) {
    const g = new T.BufferGeometry(); g.setAttribute('position', quad(w, h)); g.setIndex([0, 1, 2, 0, 2, 3]); this.u = { ...share(...LIT, ...U3), uWH: { value: new T.Vector2(w, h) }, uA: { value: .62 } };
    this.m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: this.u, vertexShader: `${BEND} varying vec2 q; varying vec3 vMv; uniform vec2 uWH; void main(){ q = vec2(position.x, position.y + uWH.y * .5) / uWH.y; vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`,
      fragmentShader: `${BACK} uniform float uA; varying vec2 q; varying vec3 vMv; void main(){ if (behind(-vMv.z) < 0.) discard; float r = length(q), k = (r - .74) / .22; if (k < -.02 || k > 1.02) discard; float s = clamp(k, 0., .9999) * 6.; vec3 C[7]; C[0] = vec3(.42, .16, .90); C[1] = vec3(.12, .34, 1.); C[2] = vec3(.05, .82, .98); C[3] = vec3(.18, .92, .28); C[4] = vec3(1., .92, .12); C[5] = vec3(1., .46, .06); C[6] = vec3(1., .10, .14); int i = int(s); vec3 c = mix(C[i], C[i + 1], smoothstep(.25, .75, fract(s))); float a = smoothstep(-.02, .08, k) * smoothstep(1.02, .92, k) * smoothstep(-.02, .34, q.y) * uA; gl_FragColor = vec4(c * 1.15, a); }` })); this.m.frustumCulled = false; this.m.renderOrder = -5;
  }
}
