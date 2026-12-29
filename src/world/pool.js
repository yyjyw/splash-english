// 물길: 타일 바닥·벽·가장자리. 타일은 셰이더가 그려서 가까이서도 선명하다
import * as T from 'three';
import { share, LIT } from '../gfx/engine.js';
import { BEND, LIGHT } from '../gfx/glsl.js';
export const FLOOR = { value: null };
export const LANE = 1.5, HALF = 2.65, DEPTH = 2.0;
export function poolMat(o = {}) {
  return new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { ...share(...LIT), uA: { value: new T.Vector3(...(o.a || [.50, .86, .88])) }, uB: { value: new T.Vector3(...(o.b || [.30, .74, .80])) }, uLine: { value: new T.Vector3(...(o.line || [.04, .22, .52])) }, uLane: { value: LANE }, uHalfW: { value: o.half || HALF }, uTile: { value: 0 }, uFloor: FLOOR }, vertexShader: `${BEND} varying vec3 vP, vN, vMv; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`, fragmentShader: `${LIGHT} varying vec3 vP, vN, vMv; uniform vec3 uA, uB, uLine, uGlow; uniform float uLane, uHalfW, uTile;
      float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      // 바닥 모자이크: 물길 16 m 마다 여덟 그림이 차례로 놓인다. 물이 붉은빛을 먹으므로 미리 진하게 칠한다
      uniform sampler2D uFloor; vec4 motif(float k, vec2 p, vec2 gx, vec2 gy){ vec2 s = vec2(.25, .5), u = clamp(p * .497 + .5, .004, .996); vec3 c = textureGrad(uFloor, vec2(mod(k, 4.) + u.x, floor(k / 4.) + 1. - u.y) * s, gx * .497 * s, gy * .497 * s).rgb; return vec4(pow(c, vec3(2.2)) * mix(vec3(7.2, 1.45, 1.12), vec3(1.35, 1., 1.), uUnder), 1.); }
      void main(){ vec3 n = normalize(vN), a = abs(n); bool fl = a.y > .5; vec2 q = fl ? vP.xz : a.x > .5 ? vP.zy : vP.xy; float sz = .26; float bump = 0.; vec3 c; float g, far; vec2 t = q / sz, fw = fwidth(t); far = clamp(max(fw.x, fw.y) * 1.6, 0., 1.);
        if (uTile > .5 && uTile < 1.5 && fl) {                                                                                       // 조약돌 바닥
          vec2 s = q * 2.6, i = floor(s), f = fract(s); float d1 = 9., d2 = 9.; vec2 id = i; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 o = vec2(float(x), float(y)), e = o + .5 + .36 * (vec2(h2(i + o), h2(i + o + 7.3)) * 2. - 1.) - f; float d = dot(e, e); if (d < d1) { d2 = d1; d1 = d; id = i + o; } else if (d < d2) d2 = d; }
          float r = h2(id); g = mix(smoothstep(.02, .16, d2 - d1), .85, far); c = mix(uA, uB, r) * (.82 + .30 * h2(id + 3.1)) * mix(1.12 - d1 * .5, 1., far); if (r > .86) c = mix(c, vec3(.92, .86, .70), .6);
        } else {
          vec2 id = floor(t), f = fract(t); vec2 e = smoothstep(vec2(.0), vec2(.055) + fw, f) * smoothstep(vec2(.0), vec2(.055) + fw, 1. - f); g = mix(e.x * e.y, .86, far); float r = h2(id); c = mix(uA, uB, mix(r * r, .3, far)); c = mix(c, uA * 1.18, step(.93, r) * (1. - far)); c *= mix(1. + .07 * (f.y - .5), 1., far);
          if (!fl) { float band = smoothstep(-.42, -.40, vP.y); vec2 s = vec2(q.x / .26, (q.y + .42) / .26); float row = floor(s.y); vec2 k = vec2(fract(s.x + row * .5) - .5, fract(s.y)); float sc = step(length(k - vec2(0., .02)), .48), in1 = step(length(k - vec2(0., .02)), .30); vec3 bc = mix(vec3(.04, .36, .62), mix(vec3(.95, .98, 1.), vec3(.10, .66, .80), in1), sc); c = mix(c, mix(bc, vec3(.40, .72, .84), far), band); g = mix(g, 1., band); }   // 물가의 비늘 무늬 띠
        }
        if (fl) { float x = abs(mod(vP.x + uLane * .5, uLane) - uLane * .5); float ln = smoothstep(.17, .15, x) * step(abs(vP.x), uLane * 1.4); float zz = vP.z / 16., cell = floor(zz), mz = (fract(zz) - .5) * 16.; vec2 m = vec2(vP.x, -mz) / 1.62; float in1 = smoothstep(1.02, 1., length(m));
          if (uTile > 2.5) { ln = max(ln, smoothstep(.17, .15, abs(mz)) * step(x, .44)); }
          c = mix(c, uLine * (.85 + .3 * h2(floor(t))), ln * .92 * (1. - in1)); if (in1 > .0) { vec4 k = motif(mod(cell, 8.), m, dFdx(vP.xz) * vec2(1., -1.) / 1.62, dFdy(vP.xz) * vec2(1., -1.) / 1.62); c = mix(c, k.rgb, in1); g = mix(g, 1., in1); } }
        c = mix(c * vec3(.62, .84, .88), c, g); vec3 V = normalize(cameraPosition - vP); vec3 o = lit(Look(c, .25, .2, 0., 0., 0.), n, V, vP, 1.); o += c * uGlow * (1.5 + 1.8 * caustic(vP)) * smoothstep(.1, -.2, vP.y); gl_FragColor = vec4(fog(o, -vMv.z, V), 1.); }` });
}
export function straight(len = 200, half = HALF) {
  const g = new T.Group(), m = g.userData.mat = poolMat({ half }), seg = 100, fl = new T.Mesh(new T.PlaneGeometry(half * 2, len, 1, seg).rotateX(-Math.PI / 2), m); fl.position.set(0, -DEPTH, -len / 2 + 20); g.add(fl);
  for (const s of [1, -1]) { const w = new T.Mesh(new T.PlaneGeometry(len, DEPTH + .22, seg, 1).rotateY(-s * Math.PI / 2), m); w.position.set(half * s, -DEPTH / 2 + .11, -len / 2 + 20); g.add(w); } g.traverse(o => o.frustumCulled = false); return g;
}
export function sky() {
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const u = { ...share(...LIT, 'uSea'), uInv: { value: new T.Matrix4() }, uCl: { value: null }, uClOn: { value: 0 }, uTurn: { value: 0 }, uLift: { value: .07 }, uZoom: { value: 1 } }; const m = new T.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, .99999, 1.); }', fragmentShader: `${LIGHT} varying vec2 q; uniform mat4 uInv; uniform sampler2D uCl; uniform float uClOn, uTurn, uLift, uZoom; uniform vec3 uSea; void main(){ vec4 a = uInv * vec4(q, 1., 1.), b = uInv * vec4(q, -1., 1.); vec3 d = normalize(a.xyz / a.w - b.xyz / b.w); float y = (d.y + uLift) * uZoom; if (uZoom > 1.) d = normalize(vec3(d.x, max(y, .001) - .07, d.z)); vec3 c = skyCol(d, .0); float s = max(dot(d, uSun), 0.); c += uSunCol * .10 * pow(s, 6.); float hz = exp(-abs(y) * 9.); c = mix(c, uFogCol, hz * .45);   // 수평선은 눈높이보다 조금 아래(물길이 둥글게 내려앉는 만큼)
      if (uClOn > .5) { float az = atan(d.x, -d.z) * uZoom; vec2 p = vec2(az * .477465 + .5 + uTurn * 1.5, clamp((y + .10) / .66, .002, .998)); vec2 gx = vec2(dFdx(q.x) * .22 * uZoom, 0.), gy = vec2(0., dFdy(y) / .66); float w = smoothstep(.004, .05, -y); p += vec2(sin(y * 760. + uTime * 1.7) * .0016, sin(y * 330. - uTime * 1.1 + p.x * 160.) * .0016) * w;   // 먼바다에 비친 그림이 일렁인다
        vec3 cc = textureGrad(uCl, p, gx, gy).rgb; cc = pow(cc, vec3(2.2)) * 1.6; float up = smoothstep(.40, .56, y); c = mix(mix(cc, uFogCol, .16 * hz), uZenith, up * .6); c = mix(c, uSea, smoothstep(.06, .12, -y)); }
      gl_FragColor = vec4(mix(c, uDeep, uUnder), 1.); }` }); m.toneMapped = false;
  const o = new T.Mesh(g, m); o.frustumCulled = false; o.renderOrder = -1000; o.onBeforeRender = (r, s, cam) => { u.uInv.value.copy(cam.projectionMatrix).multiply(cam.matrixWorldInverse).invert(); }; return o;
}
