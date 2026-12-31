// 물: 실제로 퍼지는 물결(파동 계산) + 너울과 잔너울 + 굴절 + 하늘 반사 + 풀어지는 거품
import * as T from 'three';
import { U, share, LIT } from './engine.js';
import { BEND, LIGHT } from './glsl.js';
const N = 128, W = 256, H = 640, C2 = 1.4;                                     // 한 번에 받는 물결 수, 계산판 칸 수, 잔물결이 퍼지는 빠르기(m/s). 헤엄이 이보다 빨라서 뒤로 V 자가 생긴다
// 바닥·벽(world/pool.js)도 같은 물결과 거품을 본다: 계산판, 그 가운데, 크기(m), 물결 그림
export const RIP = { uRip: { value: null }, uC: { value: new T.Vector2() }, uSz: { value: new T.Vector2(8, 24) }, uWaves: { value: null }, uSwell: { value: .055 }, uChop: { value: 1 }, uQ: { value: 2 }, uMe: { value: new T.Vector2() } };   // uQ: 화질 단계 · uMe: 선수 자리
export const SWELL = /* glsl */`
uniform float uSwell, uChop; vec3 swell(vec2 p, float t){ float a = p.x * .55 + p.y * .85 + t * 1.5, b = -p.x * .95 + p.y * .42 + t * 1.15, c = p.y * 1.7 - t * 2.3 + p.x * .3; return vec3(sin(a) * .5 + sin(b) * .35 + sin(c) * .15, vec2(.55, .85) * cos(a) * .5 + vec2(-.95, .42) * cos(b) * .35 + vec2(.3, 1.7) * cos(c) * .15) * uSwell; }
// 잔너울: 마루는 뾰족하고 골은 넓다. 자리를 천천히 휘어 줄무늬처럼 되풀이되지 않게 한다. (높이, 기울기)
vec3 chop(vec2 p, float t){ p += .34 * sin(p.yx * .83 + t * vec2(.31, .23)); vec3 r = vec3(0.); vec2 k; float e, f;
  k = vec2(2.5, 1.7); f = dot(k, p) + t * 3.1; e = exp(sin(f) - 1.) * .017; r += vec3(e, k * cos(f) * e); k = vec2(-2.3, 3.1); f = dot(k, p) + t * 3.6; e = exp(sin(f) - 1.) * .015; r += vec3(e, k * cos(f) * e);
  k = vec2(4.3, -2.2); f = dot(k, p) + t * 4.0; e = exp(sin(f) - 1.) * .011; r += vec3(e, k * cos(f) * e); k = vec2(.8, 5.6); f = dot(k, p) + t * 4.4; e = exp(sin(f) - 1.) * .009; r += vec3(e, k * cos(f) * e); return (r - vec3(.024, 0., 0.)) * uChop; }`;
export class Water {
  constructor(eng) {
    this.eng = eng; this.on = true; this.cx = 0; this.cz = 0; this.n = 0; this.acc = 0; this.uSwell = RIP.uSwell; this.y = 0; this.dz = 0; this.dt = 1 / 60; this.wipe = 1;
    const o = { type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, generateMipmaps: false }; this.rt = [new T.WebGLRenderTarget(W, H, o), new T.WebGLRenderTarget(W, H, o)];
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    // 한 걸음 퍼뜨리기. r 높이 · g 바로 전 높이 · b 갓 생긴 거품(금세 준다) · a 남은 거품(천천히 풀어진다)
    this.su = { t: { value: null }, uShift: { value: new T.Vector2() }, uC: RIP.uC, uSz: RIP.uSz, uK: { value: new T.Vector2() }, uWall: { value: 4.2 }, uOn: { value: 1 } };
    const m = new T.ShaderMaterial({ uniforms: this.su, depthTest: false, depthWrite: false, blending: T.NoBlending, vertexShader: 'varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: `
      uniform sampler2D t; uniform vec2 uShift, uC, uSz, uK; uniform float uWall, uOn; varying vec2 vUv;
      void main(){ vec2 px = vec2(${1 / W}, ${1 / H}), uv = vUv + uShift; if (uOn < .5 || min(uv.x, uv.y) < .004 || max(uv.x, uv.y) > .996) { gl_FragColor = vec4(0.); return; } float X = uC.x + (vUv.x - .5) * uSz.x, dx = uSz.x * px.x; if (abs(X) > uWall) { gl_FragColor = vec4(0.); return; }
        vec4 c = texture2D(t, uv), l = X - dx < -uWall ? c : texture2D(t, uv - vec2(px.x, 0.)), r = X + dx > uWall ? c : texture2D(t, uv + vec2(px.x, 0.)), d = texture2D(t, uv - vec2(0., px.y)), u = texture2D(t, uv + vec2(0., px.y));   // 벽에서는 물결이 되돌아온다
        float h = c.r + (c.r - c.g) * .990 + uK.x * (l.r + r.r - 2. * c.r) + uK.y * (d.r + u.r - 2. * c.r); h *= .9945;
        vec2 q = vec2(r.r - l.r, u.r - d.r) * .012; vec4 f = texture2D(t, uv + clamp(q, -.004, .004) * vec2(1., uSz.x / uSz.y)); vec2 av = (l.ba + r.ba + d.ba + u.ba) * .25;   // 거품은 물결의 비탈을 따라 흘러 줄로 모인다
        float b = mix(f.b, av.x, .16) * .970 - .0010, a = mix(f.a, av.y, .035) * .9935 - .0009 + max(b, 0.) * .085 * max(0., 1. - f.a * 1.5); b += .05 * smoothstep(.10, .30, max(abs(r.r - l.r), abs(u.r - d.r))); gl_FragColor = vec4(clamp(h, -1.5, 1.5), c.r, clamp(b, 0., 1.6), clamp(a, 0., 1.1)); }` });
    this.sq = new T.Mesh(g, m); this.sq.frustumCulled = false; this.ss = new T.Scene(); this.ss.add(this.sq); this.sc = new T.Camera();
    // 새 물결은 작은 네모로 더해 그린다(칸마다 모든 물결을 훑지 않아 가볍다)
    const q = this.ig = new T.InstancedBufferGeometry(); q.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); q.setIndex([0, 1, 2, 0, 2, 3]); this.iS = new T.InstancedBufferAttribute(new Float32Array(N * 4), 4); this.iF = new T.InstancedBufferAttribute(new Float32Array(N), 1); this.iS.setUsage(T.DynamicDrawUsage); this.iF.setUsage(T.DynamicDrawUsage); q.setAttribute('iS', this.iS); q.setAttribute('iF', this.iF); q.instanceCount = 0;
    this.pk = new T.Mesh(q, new T.ShaderMaterial({ uniforms: { uC: RIP.uC, uSz: RIP.uSz, uWall: this.su.uWall }, depthTest: false, depthWrite: false, transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendEquation: T.AddEquation, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor, side: T.DoubleSide, vertexShader: 'attribute vec4 iS; attribute float iF; uniform vec2 uC, uSz; varying vec2 q; varying vec3 v; varying float k; void main(){ q = position.xy * 2.2; k = iS.w > 9. ? 1. : 0.; v = vec3(iS.w - 20. * k, iF, iS.x + q.x * iS.z); gl_Position = vec4((iS.xy + q * iS.z - uC) / uSz * 2., 0., 1.); }', fragmentShader: 'uniform float uWall; varying vec2 q; varying vec3 v; varying float k; void main(){ if (abs(v.z) > uWall) discard; float r = dot(q, q), e = max(exp(-r) - .008, 0.); gl_FragColor = vec4(v.x * e * (1. - r * k), 0., v.y * max(exp(-r * .6) - .055, 0.), 0.); }' })); this.pk.frustumCulled = false; this.ps = new T.Scene(); this.ps.add(this.pk);
    this.uni = { ...share(...LIT), ...RIP, uScene: { value: eng.a.texture }, uDepth: { value: eng.a.depthTexture }, uRes: eng.res, uNF: eng.near, uScat: { value: new T.Vector3(.02, .50, .60) }, uAbs: { value: new T.Vector3(.74, .15, .085) }, uHalf: { value: 4.2 }, uProj: { value: eng.cam.projectionMatrix }, uLace: { value: 1 }, uEdge: { value: .34 }, uSurf: { value: 0 }, uPath: U.uPath, uPathCol: U.uPathCol };
    // 가까운 곳은 10 cm 간격으로 촘촘해서 잔물결까지 실제로 솟고, 멀수록 성기다
    const X = 56, zs = [9, 7, 5.5, 4.5]; for (let z = 4; z > -13.99; z -= .1) zs.push(z); for (let z = -14, d = .1; z > -161; z -= d, d *= 1.075) zs.push(z); zs.push(-161); if (zs.length % 2 < 1) zs.push(-168); const Z = zs.length - 1, pos = []; for (const z of zs) for (let i = 0; i <= X; i++) pos.push(i / X * 2 - 1, 0, z);
    this.ix = [2, 1].map(q => { const idx = []; for (let j = 0; j < Z; j += q) for (let i = 0; i < X; i += q) { const a = j * (X + 1) + i, b = a + (X + 1) * q; idx.push(a, a + q, b, a + q, b + q, b); } return new T.BufferAttribute(new Uint16Array(idx), 1); });   // 낮은 화질에서는 한 줄씩 건너뛴 성긴 그물을 쓴다
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); G.setIndex(this.ix[1]);
    const mat = this.mat = new T.ShaderMaterial({ uniforms: this.uni, side: T.DoubleSide, depthTest: false, depthWrite: false, transparent: false, glslVersion: null, vertexShader: /* glsl */`
      ${BEND} ${SWELL} uniform float uTime, uHalf; uniform sampler2D uRip; uniform vec2 uC, uSz; varying vec3 vP, vMv; varying vec2 vR; varying vec2 vH;
      void main(){ vec3 p = position; p.x *= uHalf; vec4 w = modelMatrix * vec4(p, 1.); vR = (w.xz - uC) / uSz + .5; float in01 = step(abs(vR.x - .5), .49) * step(abs(vR.y - .5), .49); vH.y = smoothstep(-26., -11., position.z); float h = chop(w.xz, uTime).x * vH.y + texture2D(uRip, vR).r * .20 * in01; w.y += swell(w.xz, uTime).x + h; vH.x = h; vP = w.xyz; vec4 mv = viewMatrix * w; vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`, fragmentShader: /* glsl */`
      precision highp sampler2DArray; ${LIGHT} ${SWELL} ${BEND} uniform mat4 uProj; uniform sampler2DArray uWaves; uniform sampler2D uRip, uScene, uDepth; uniform vec2 uRes, uNF, uC, uSz; uniform vec3 uScat, uAbs, uGlow, uPath, uPathCol; uniform vec2 uMe; uniform float uLace, uEdge, uSurf, uHalf, uQ; varying vec3 vP, vMv; varying vec2 vR; varying vec2 vH;
      vec3 wn(vec2 uv, float ph){ float f = fract(ph) * 24., i = floor(f); return mix(texture(uWaves, vec3(uv, i)).rgb, texture(uWaves, vec3(uv, mod(i + 1., 24.))).rgb, f - i) * vec3(2., 2., 1.) - vec3(1., 1., 0.); }
      float zAt(vec2 uv){ float d = texture2D(uDepth, uv).r * 2. - 1.; return 2. * uNF.x * uNF.y / (uNF.y + uNF.x - d * (uNF.y - uNF.x)); }
      // 그림자 한 번만 읽기: 물결에 흔들려 저절로 부드럽다
      float shade(vec3 p, vec2 o){ if (uShadowOn < .5) return 1.; vec4 q = uShadowMat * vec4(p, 1.); vec3 k = q.xyz / q.w * .5 + .5; k.xy += o; if (min(k.x, k.y) < .01 || max(k.x, k.y) > .99 || k.z > 1.) return 1.; k.z -= .0022; vec2 e = smoothstep(vec2(.5), vec2(.40), abs(k.xy - .5)); return mix(1., texture(uShadow, k), e.x * e.y); }
      // 별빛 반짝임: 물 위를 작은 칸으로 나눠 칸마다 제멋대로 깜박이는 점 하나. 멀면 칸이 뭉개지므로 고르게 바꾼다
      float star(vec2 P, float dist){ vec2 q = P * vec2(5.5, 4.), i = floor(q), h = fract(sin(vec2(dot(i, vec2(12.7, 31.1)), dot(i, vec2(26.9, 18.3)))) * 4375.5), f = (fract(q) - .22 - .56 * h) / vec2(5.5, 4.); float k = 1. / (1. + dist * dist * .035), t = max(0., sin(uTime * (3. + 4. * h.x) + h.y * 6.28)); return mix((exp(-(f.x * f.x * 1300. + f.y * f.y * 9000.) * k) + exp(-(f.x * f.x * 24000. + f.y * f.y * 520.) * k)) * .7 * t * t * step(.45, h.y) * 3., .32, smoothstep(9., 20., dist)); }
      void main(){
        vec2 uv = gl_FragCoord.xy / uRes; float wz = -vMv.z, sz = zAt(uv); if (sz < wz - .004) discard;
        vec3 V = normalize(cameraPosition - vP); float dist = length(cameraPosition - vP), far = 1. / (1. + dist * .055); vec2 P = vP.xz; bool under = !gl_FrontFacing; if (under && cameraPosition.y > .1) discard;
        float gust = texture2D(uFoam, P * .047 + uTime * vec2(.010, .017)).g; vec3 w1 = wn(P / 6.1, uTime * .25), w2 = wn(vec2(P.x * .8 - P.y * .6, P.x * .6 + P.y * .8) / 2.3 + .3, uTime * .25 + .41);   // 바람 결: 잔잔한 데와 자글자글한 데가 천천히 흘러간다
        vec2 s = w1.rg * .12 + w2.rg * mix(.07, .20, smoothstep(.34, .66, gust)); s *= mix(.35, 1., far); s += chop(P, uTime).yz * vH.y;
        float in01 = smoothstep(.49, .46, abs(vR.x - .5)) * smoothstep(.49, .46, abs(vR.y - .5)), foam = 0., old = 0.; vec2 nz = texture2D(uFoam, P * .33 + uTime * .012).gb; if (in01 > 0.) { vec2 e = vec2(${1 / W}, ${1 / H}); vec2 rs = in01 * .15 / e / uSz * vec2(texture2D(uRip, vR + vec2(e.x, 0.)).r - texture2D(uRip, vR - vec2(e.x, 0.)).r, texture2D(uRip, vR + vec2(0., e.y)).r - texture2D(uRip, vR - vec2(0., e.y)).r); s += rs * (.75 + .5 * nz.y) / (1. + 3.4 * length(rs)); vec2 fo = texture2D(uRip, vR + (nz - .5) * vec2(.50, .50) / uSz).ba * in01; foam = fo.x; old = fo.y; }   // 거품 가장자리를 물결 무늬로 흐트러뜨린다
        s += swell(P, uTime).yz * .8; vec3 N = normalize(vec3(-s.x, 1., -s.y));
        if (under) { float lc = texture2D(uFoam, P * .105 + s * .10 + uTime * vec2(.008, .012)).r; vec3 D = -V; float up = clamp(D.y, 0., 1.); vec3 c = mix(uDeep * 1.3, vec3(.55, 1.05, 1.15) * 1.25, smoothstep(.42, .80, up + (s.x + s.y) * .7)); c += vec3(.5, .75, .75) * smoothstep(.55, .95, lc) * smoothstep(.1, .6, up); c += uSunCol * .8 * pow(max(dot(normalize(D + vec3(s.x, 0., s.y) * .5), uSun), 0.), 40.); gl_FragColor = vec4(fog(c, dist * 1.6, V), 1.); return; }
        float th0 = max(sz - wz, 0.); vec2 off = s * vec2(1., .7) * min(th0 * .5, 1.) * .085 / (1. + wz * .10); vec2 u2 = clamp(uv + off, .001, .999); float z2 = zAt(u2);
        // 비틀어 읽은 자리에 얕게 잠긴 몸이 있으면 그 깊이만큼만 비틀고, 그 자리의 수면보다 앞(물 밖)에 있는 것은 끌어오지 않는다
        vec2 gz = vec2(dFdx(wz), dFdy(wz)) * uRes; float w2z = wz + dot(gz, u2 - uv), t2 = z2 - w2z, kk = clamp(t2 / max(min(th0, 2.), 1e-3), 0., 1.); if (kk < .98) { u2 = uv + (u2 - uv) * kk * .8; z2 = zAt(u2); if (z2 < wz + dot(gz, u2 - uv) + .015 || (th0 > .8 && z2 < sz - .5)) { u2 = uv; z2 = sz; } }
        vec3 back = texture2D(uScene, u2).rgb; float th = max(z2 - wz, 0.) * dist / wz, dep = max(sz - wz, 0.) * dist / wz * V.y;
        // 물빛: 깊을수록 짙고, 해를 보는 비탈은 밝고 등진 비탈은 어두워 물결의 덩어리가 보인다. 얇은 마루에는 청록 속빛이 비친다
        float clr = uSurf > .5 || uHalf - abs(P.x) < .3 ? 1. : mix(.22, 1., smoothstep(.03, .50, dep));   // 잠긴 몸 위에서는 하늘빛과 빛 줄무늬를 줄여 몸 색이 진하게 비친다
        float shd = shade(vP, s * .004); vec3 Tr = exp(-th * uAbs), lt = uSunCol * .78 * mix(.52, 1., shd) + uAmbUp * .62; bool road = uPathCol.r > .01; if (road) lt = mix(lt, vec3(.92, 1., 1.06) * dot(lt, vec3(.3, .6, .1)) * 1.12, .6);   // 선수와 관중의 그림자가 물낯에도 옅게 진다
        float sl = clamp(-dot(s, uSun.xz) / uSun.y, -.6, .8); vec3 c = back * Tr + (uScat * lt * (1. + sl * .85) + uGlow) * (1. - Tr) * (.62 + .38 * exp(-th * .12));
        c += (uScat * lt + uGlow * .6) * vec3(1.5, 1.0, .82) * smoothstep(.005, .055, vH.x) * (.25 + .75 * smoothstep(-.1, .35, dot(s, V.xz))) * mix(.16, .46, shd) * clr * smoothstep(.05, .5, th);
        float rk = .62 / (1. + max(dist - 5., 0.) * .085); vec3 Nr = normalize(vec3(-s.x * rk, 1., -s.y * rk)), R = reflect(-V, Nr); R.y = abs(R.y) + .02; R = normalize(R); vec3 sky = skyCol(R, .004); if (road) sky = mix(sky, uFogCol, .30 * smoothstep(.9, .2, R.y));   // 노을에는 머리 위까지 물든 구름이 비친다
        if (uQ > .5 || dist > 6.) { vec4 q = uProj * bend(viewMatrix * vec4(vP + R * (7. + dist * .55), 1.)); vec2 r = q.xy / q.w * .5 + .5; if (q.w > 0. && r.x > 0. && r.x < 1. && r.y > 0. && r.y < 1.) { float k = smoothstep(0., .08, r.x) * smoothstep(1., .92, r.x) * smoothstep(1., .85, r.y); k *= smoothstep(wz + .4, wz + 3., zAt(r)); sky = mix(sky, texture2D(uScene, r).rgb, k * .9); } }
        float nv = max(dot(normalize(vec3(-s.x * .8, 1., -s.y * .8)), V), 0.), F = .03 + .80 * pow(1. - nv, road ? 3.7 : 4.2); c = mix(c, sky, F * clr);
        float sh = dot(s, -V.xz) / max(length(V.xz), .2); c += (sky * .62 + (road ? uFogCol * .30 : uAmbUp * .34 + uSunCol * .17)) * smoothstep(.10, .42, sh) * (road ? mix(.14, .34, smoothstep(4., 12., dist)) : .34) * clr; c *= 1. - .20 * smoothstep(.06, .36, -sh);   // 하늘 쪽으로 누운 비탈은 하늘빛이 얹히고 이쪽으로 선 비탈은 속이 들여다보인다
        c += uSunCol * smoothstep(.50, .95, w1.b * .55 + w2.b * .55) * uLace * mix(.04, .20, far) * (.4 + .6 * V.y) * smoothstep(5., 13., dist);                                      // 수면의 빛 줄무늬
        if (!road) { vec3 Hh = normalize(V + uSun); float gl = pow(max(dot(normalize(vec3(-s.x * 2.1, 1., -s.y * 2.1)), Hh), 0.), 60.); if (gl > .02) c += uSunCol * min(gl * 2., 1.) * star(P, dist) * 1.5 * shd * clr; }   // 반짝임
        else { vec3 Hp = normalize(V + uPath); vec2 ax = normalize(vP.xz - cameraPosition.xz), hs = -Hp.xz / Hp.y, g = s * .8 + w2.gr * .13; hs = vec2(dot(hs, vec2(-ax.y, ax.x)), dot(hs, ax)); vec2 d = hs * vec2(1.35, .55) - vec2(dot(g, vec2(-ax.y, ax.x)), dot(g, ax)), e = hs * vec2(1.3, .42); float near = 1. - smoothstep(4.5, 11., dist), lane = 1. - .75 * smoothstep(1.0, .35, abs(P.x - uMe.x)) * smoothstep(17., 9., dist), pg = exp(-dot(d, d) * mix(300., 90., near)) * mix(1.7, star(P, dist) * 3.2, near) * lane + .20 * exp(-dot(e, e) * 26.) * mix(1., .25, near) * lane; c += min(uPathCol * pg, vec3(1.9, 1.15, .75) + uPathCol.b * .5); }   // 해·달이 물 위에 놓는 빛의 길: 물결마다 부서져 길게 늘어난다
        // 가장자리: 떠 있는 것의 둘레는 깊이로, 물길 벽은 벽까지의 거리로 찾는다(벽에는 얇은 물선과 이따금 밀려오는 거품)
        float dw = uHalf - abs(P.x), n1 = nz.x - .5, ed = dep + n1 * uEdge * .8, edge = smoothstep(uEdge, .0, ed) * mix(.80, 1.24, smoothstep(uEdge * .52, uEdge * .20, ed)); if (uSurf > .5) { float q = dep + (texture2D(uFoam, P * .21 + uTime * .01).g - .5) * .16; for (int i = 0; i < 2; i++) { float k = fract(uTime * .11 + float(i) * .5), r = mix(.66, .05, k); edge = max(edge, smoothstep(.075, .0, abs(q - r)) * smoothstep(.0, .25, k) * smoothstep(1., .72, k) * .86); } }   // 바닷가로 밀려오는 잔물결
        else { float ln = dep / max(fwidth(dep), 1e-4) * dist * .0022 * (720. / uRes.y); edge = smoothstep(.030, .008, ln + n1 * .03) * smoothstep(.09, .04, dep) * .95 * smoothstep(.04, .30, dw); float bd = mix(.10, 1., smoothstep(.08, .42, dep)); if (dw > .30) { foam *= bd; old *= bd; }   // 몸과 닿는 곳은 물선까지의 거리로 재서 얇은 한 줄만 긋고, 얕게 잠긴 팔다리 위에서는 거품이 비켜 준다
          if (dw < .3) { float la = .05 + .16 * smoothstep(.48, .72, textureLod(uFoam, vec2(P.y * .11 + sign(P.x) * .3, uTime * .035), 2.).g); edge = max(edge, smoothstep(la, 0., dw + n1 * .10) * .95); } }
        // 거품: 공기가 섞인 우윳빛 물 → 크고 작은 기포 그물 → 도톰한 흰 거품. 해 쪽과 그늘 쪽의 밝기가 달라 두께가 느껴진다
        float f = clamp(min(foam, .60) + old * .64 + edge * .72, 0., 1.35);
        if (f > .02) { vec2 sw = s * .07; float fp = texture2D(uFoam, P * .44 + sw).b * .70 + texture2D(uFoam, P.yx * 1.25 - sw + .37).b * .30, fc = texture2D(uFoam, P * 2.9 + s * .10).b, air = 1. - exp(-foam * 1.5 - old * 1.1), g = fp * .74 + fc * .26, lo = max(.98 - f * .80, .38), m = smoothstep(lo, lo + .26, g) * smoothstep(.02, .20, f); vec2 o = uSun.xz * .055; float gs = (texture2D(uFoam, (P + o) * .44 + sw).b * .70 + texture2D(uFoam, (P + o).yx * 1.25 - sw + .37).b * .30) * .74 + fc * .26;
          vec3 wh = uSunCol * .66 + uAmbUp * .62; float wy = dot(wh, vec3(.3, .6, .1)), wb = max(1., .70 / max(wy, .05)); wh = mix(wh * wb + uGlow * .3, vec3(.98, 1., 1.05) * wy * wb, .62);   // 거품의 흰빛은 물보라(gfx/spray.js)와 같다: 노을에서도 분홍 물감으로 보이지 않게 빛깔을 뺀다
          c = mix(c, uScat * .55 * lt + vec3(.34, .52, .54) * wh, air * .62); c *= 1. - .26 * smoothstep(lo, lo + .22, gs) * smoothstep(.02, .3, f) * (1. - m);
          vec3 w = vec3(.96, .99, 1.01) * wh * clamp(.80 + sl * .5 + (g - gs) * 1.5 + (fc - .5) * .20 + (g - lo) * .28, .58, 1.12); c = mix(c, w, m * mix(.50, .92, smoothstep(.1, .8, f))); }
        gl_FragColor = vec4(fog(c, dist, V), 1.);
      }` });
    this.mesh = new T.Mesh(G, mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 0; eng.over.add(this.mesh); eng.pre.push((dt, r) => this.step(dt, r));
  }
  // 물의 너비(반). 물길에서는 계산판을 좁고 촘촘하게(한 칸 3 cm), 지도의 넓은 바다에서는 넓게 쓴다
  half(w) { this.uni.uHalf.value = w; this.su.uWall.value = w; RIP.uChop.value = w > 10 ? 0 : 1; const s = RIP.uSz.value, x = w > 4 ? 16 : 8, z = w > 4 ? 32 : 24; if (s.x !== x) { s.set(x, z); this.wipe = 1; } this.su.uK.value.set((C2 / 60 * W / x) ** 2, (C2 / 60 * H / z) ** 2); }
  // 물결 일으키기: 자리, 반지름, 세기, 거품. 세기가 .03 까지인 것은 프레임마다 이어서 미는 물결이라 프레임 빠르기에 맞춰 고르게 하고, 가운데는 솟고 둘레는 꺼지는 모양(20 을 더해 알린다)이라 V 자가 여러 겹으로 퍼진다
  poke(x, z, r = .3, h = .1, f = 0) { if (this.n >= N) return; const on = h && Math.abs(h) < .031; this.iS.setXYZW(this.n, x, z, on ? r * .62 : r, on ? 20 + h * 3.2 * (1 + .9 * Math.sin(U.uTime.value * 47)) * Math.min(3, this.dt * 60) : h); this.iF.setX(this.n++, f < 1 ? f * 1.6 : f); }   // 이어 미는 물결은 잘게 떨게 해서 테두리 하나가 아니라 가는 줄 여러 겹이 된다
  height(x, z) { const t = U.uTime.value, a = x * .55 + z * .85 + t * 1.5, b = -x * .95 + z * .42 + t * 1.15, c = z * 1.7 - t * 2.3 + x * .3; return (Math.sin(a) * .5 + Math.sin(b) * .35 + Math.sin(c) * .15) * this.uSwell.value; }
  step(dt, r) {
    const f = this.eng.focus, S = RIP.uSz.value, dx = S.x / W, dz = S.y / H, nx = Math.round(f.x * .5 / dx) * dx, nz = Math.round((f.z + (S.x > 8 ? 11 : 5.5) - S.y / 2) / dz) * dz; this.acc = Math.min(this.acc + dt, .05); this.dt = dt; let k = 0; this.mesh.visible = this.on; if (!this.on) { this.n = 0; return; }
    while (this.acc >= 1 / 60 && k < 3) {
      this.acc -= 1 / 60; const u = this.su; u.uOn.value = this.wipe ? 0 : 1; u.uShift.value.set(k ? 0 : (nx - this.cx) / S.x, k ? 0 : (nz - this.cz) / S.y); RIP.uC.value.set(nx, nz); u.t.value = this.rt[0].texture; r.setRenderTarget(this.rt[1]); r.render(this.ss, this.sc);
      if (!k && this.n) { this.ig.instanceCount = this.n; this.iS.needsUpdate = this.iF.needsUpdate = true; r.render(this.ps, this.sc); } this.rt.reverse(); if (!k) { this.cx = nx; this.cz = nz; this.n = 0; this.wipe = 0; } k++;
    }
    RIP.uRip.value = this.rt[0].texture; RIP.uQ.value = this.eng.tier; RIP.uMe.value.set(f.x * 2, f.z + 2.5); { const i = this.ix[this.eng.tier > 1 ? 1 : 0]; if (this.mesh.geometry.index !== i) this.mesh.geometry.setIndex(i); } this.mesh.position.z = Math.round((f.z + this.dz) / .5) * .5;
  }
}
// 물결 그림(6×4 장) → 겹겹이 쌓은 배열 텍스처
export function wavesArray(img) {
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0); const n = 256, D = new Uint8Array(n * n * 4 * 24); for (let i = 0; i < 24; i++) D.set(g.getImageData(i % 6 * n, (i / 6 | 0) * n, n, n).data, i * n * n * 4);
  const t = new T.DataArrayTexture(D, n, n, 24); t.format = T.RGBAFormat; t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
