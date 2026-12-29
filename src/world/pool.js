// 물길: 타일 바닥·벽·가장자리. 타일은 셰이더가 그려서 가까이서도 선명하다
import * as T from 'three';
import { share, LIT } from '../gfx/engine.js';
import { BEND, LIGHT } from '../gfx/glsl.js';
export const LANE = 1.5, HALF = 2.65, DEPTH = 2.0;
export function poolMat(o = {}) {
  return new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { ...share(...LIT), uA: { value: new T.Vector3(...(o.a || [.50, .86, .88])) }, uB: { value: new T.Vector3(...(o.b || [.30, .74, .80])) }, uLine: { value: new T.Vector3(...(o.line || [.04, .22, .52])) }, uLane: { value: LANE }, uHalfW: { value: o.half || HALF } }, vertexShader: `${BEND} varying vec3 vP, vN, vMv; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`, fragmentShader: `${LIGHT} varying vec3 vP, vN, vMv; uniform vec3 uA, uB, uLine; uniform float uLane, uHalfW;
      float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){ vec3 n = normalize(vN), a = abs(n); vec2 q = a.y > .5 ? vP.xz : a.x > .5 ? vP.zy : vP.xy; float sz = .26; vec2 t = q / sz, id = floor(t), f = fract(t); vec2 fw = fwidth(t); float far = clamp(max(fw.x, fw.y) * 1.6, 0., 1.);
        vec2 e = smoothstep(vec2(.0), vec2(.055) + fw, f) * smoothstep(vec2(.0), vec2(.055) + fw, 1. - f); float g = mix(e.x * e.y, .86, far); float r = h2(id); vec3 c = mix(uA, uB, mix(r * r, .3, far)); c = mix(c, uA * 1.18, step(.93, r) * (1. - far));
        if (a.y > .5) { float x = abs(mod(vP.x + uLane * .5, uLane) - uLane * .5); float ln = smoothstep(.17, .15, x) * step(abs(vP.x), uLane * 1.4); float seg = smoothstep(.02, .06, abs(fract(vP.z / 15.) - .5)); c = mix(c, uLine * (.8 + .5 * r), ln * .92); } else { float band = smoothstep(-.42, -.40, vP.y); c = mix(c, mix(vec3(.05, .42, .62), vec3(.95, .98, 1.), step(.5, fract((id.x + id.y) * .5))), band); }
        c = mix(c * vec3(.62, .84, .88), c, g); vec3 V = normalize(cameraPosition - vP); vec3 o = lit(Look(c, .25, .2, 0., 0., 0.), n, V, vP, 1.); gl_FragColor = vec4(fog(o, -vMv.z, V), 1.); }` });
}
export function straight(len = 200, half = HALF) {
  const g = new T.Group(), m = poolMat({ half }), seg = 100, fl = new T.Mesh(new T.PlaneGeometry(half * 2, len, 1, seg).rotateX(-Math.PI / 2), m); fl.position.set(0, -DEPTH, -len / 2 + 20); g.add(fl);
  for (const s of [1, -1]) { const w = new T.Mesh(new T.PlaneGeometry(len, DEPTH + .22, seg, 1).rotateY(-s * Math.PI / 2), m); w.position.set(half * s, -DEPTH / 2 + .11, -len / 2 + 20); g.add(w); } g.traverse(o => o.frustumCulled = false); return g;
}
export function sky() {
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const u = { ...share(...LIT), uInv: { value: new T.Matrix4() }, uCl: { value: null }, uClOn: { value: 0 }, uTurn: { value: 0 } }; const m = new T.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, .99999, 1.); }', fragmentShader: `${LIGHT} varying vec2 q; uniform mat4 uInv; uniform sampler2D uCl; uniform float uClOn, uTurn; void main(){ vec4 a = uInv * vec4(q, 1., 1.), b = uInv * vec4(q, -1., 1.); vec3 d = normalize(a.xyz / a.w - b.xyz / b.w); vec3 c = skyCol(d, .0); float s = max(dot(d, uSun), 0.); c += uSunCol * .10 * pow(s, 6.); float y = d.y + .07, hz = exp(-abs(y) * 9.); c = mix(c, uFogCol, hz * .45);   // 수평선은 눈높이보다 조금 아래(물길이 둥글게 내려앉는 만큼)
      if (uClOn > .5) { vec2 p = vec2(atan(d.x, -d.z) / 6.28318 * 2. + .5 + uTurn + uTime * .0006, clamp((y + .10) / .66, .002, 1.)); float w = smoothstep(.004, .05, -y); p += vec2(sin(y * 760. + uTime * 1.7) * .0011, sin(y * 330. - uTime * 1.1 + p.x * 160.) * .0016) * w;   // 먼바다에 비친 그림이 일렁인다
        vec4 k = textureGrad(uCl, p, vec2(dFdx(q.x) * .12, 0.), vec2(0., dFdy(q.y) * .8)); vec3 cc = pow(k.rgb, vec3(2.2)) * 1.6; c = mix(c, mix(cc, uFogCol, .04 + .26 * hz), k.a); c = mix(c, vec3(.13, .58, .72), smoothstep(.07, .24, -y) * .8); }
      gl_FragColor = vec4(mix(c, uDeep, uUnder), 1.); }` }); m.toneMapped = false;
  const o = new T.Mesh(g, m); o.frustumCulled = false; o.renderOrder = -1000; o.onBeforeRender = (r, s, cam) => { u.uInv.value.copy(cam.projectionMatrix).multiply(cam.matrixWorldInverse).invert(); }; return o;
}
