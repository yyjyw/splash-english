// 물: 실제로 퍼지는 물결(파동 계산) + 굴절 + 하늘 반사 + 거품 줄무늬
import * as T from 'three';
import { U, share, LIT } from './engine.js';
import { BEND, LIGHT } from './glsl.js';
const N = 24, SX = 16, SZ = 32, W = 256, H = 512;
export const SWELL = /* glsl */`
uniform float uSwell; vec3 swell(vec2 p, float t){ float a = p.x * .55 + p.y * .85 + t * 1.5, b = -p.x * .95 + p.y * .42 + t * 1.15, c = p.y * 1.7 - t * 2.3 + p.x * .3; return vec3(sin(a) * .5 + sin(b) * .35 + sin(c) * .15, vec2(.55, .85) * cos(a) * .5 + vec2(-.95, .42) * cos(b) * .35 + vec2(.3, 1.7) * cos(c) * .15) * uSwell; }`;
export class Water {
  constructor(eng) {
    this.eng = eng; this.on = true; this.cx = 0; this.cz = 0; this.S = Array.from({ length: N }, () => new T.Vector4()); this.F = new Float32Array(N); this.n = 0; this.acc = 0; this.uSwell = { value: .055 }; this.y = 0; this.dz = 0;
    const o = { type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, generateMipmaps: false }; this.rt = [new T.WebGLRenderTarget(W, H, o), new T.WebGLRenderTarget(W, H, o)];
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    this.su = { t: { value: null }, uShift: { value: new T.Vector2() }, uC: { value: new T.Vector2() }, uS: { value: this.S }, uF: { value: this.F }, uN: { value: 0 }, uWall: { value: 4.2 } };
    const m = new T.ShaderMaterial({ uniforms: this.su, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: `
      uniform sampler2D t; uniform vec2 uShift, uC; uniform vec4 uS[${N}]; uniform float uF[${N}], uWall; uniform int uN; varying vec2 vUv;
      void main(){ vec2 px = vec2(${1 / W}, ${1 / H}), uv = vUv + uShift; vec4 c = texture2D(t, uv), l = texture2D(t, uv - vec2(px.x, 0.)), r = texture2D(t, uv + vec2(px.x, 0.)), d = texture2D(t, uv - vec2(0., px.y)), u = texture2D(t, uv + vec2(0., px.y));
        float h = (l.r + r.r + d.r + u.r) * .5 - c.g; h *= .986; float f = mix(c.b, (l.b + r.b + d.b + u.b) * .25, .22) * .9885 - .0006; if (min(uv.x, uv.y) < .004 || max(uv.x, uv.y) > .996) { h = 0.; c = vec4(0.); f = 0.; }
        vec2 P = uC + (vUv - .5) * vec2(${SX}., ${SZ}.); for (int i = 0; i < ${N}; i++) { if (i >= uN) break; vec2 q = P - uS[i].xy; float e = exp(-dot(q, q) / (uS[i].z * uS[i].z)); h += uS[i].w * e; f += uF[i] * e; }
        if (abs(P.x) > uWall) h *= .5; gl_FragColor = vec4(clamp(h, -1.5, 1.5), c.r, clamp(f, 0., 1.6), 1.); }` });
    this.sq = new T.Mesh(g, m); this.sq.frustumCulled = false; this.ss = new T.Scene(); this.ss.add(this.sq); this.sc = new T.Camera();
    this.uni = { ...share(...LIT), uSwell: this.uSwell, uRip: { value: null }, uC: this.su.uC, uWaves: { value: null }, uScene: { value: eng.a.texture }, uDepth: { value: eng.a.depthTexture }, uRes: eng.res, uNF: eng.near, uScat: { value: new T.Vector3(.02, .50, .60) }, uAbs: { value: new T.Vector3(.74, .15, .085) }, uHalf: { value: 4.2 }, uProj: { value: eng.cam.projectionMatrix }, uLace: { value: 1 }, uEdge: { value: .34 }, uSurf: { value: 0 }, uPath: U.uPath, uPathCol: U.uPathCol };
    const X = 44, Z = 150, pos = [], idx = []; for (let j = 0; j <= Z; j++) { const k = j / Z, z = 9 - Math.pow(k, 2.1) * 170; for (let i = 0; i <= X; i++) pos.push(i / X * 2 - 1, 0, z); } for (let j = 0; j < Z; j++) for (let i = 0; i < X; i++) { const a = j * (X + 1) + i, b = a + X + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); G.setIndex(idx);
    const mat = this.mat = new T.ShaderMaterial({ uniforms: this.uni, side: T.DoubleSide, depthTest: false, depthWrite: false, transparent: false, glslVersion: null, vertexShader: /* glsl */`
      ${BEND} ${SWELL} uniform float uTime, uHalf; uniform sampler2D uRip; uniform vec2 uC; varying vec3 vP, vMv; varying vec2 vR;
      void main(){ vec3 p = position; p.x *= uHalf; vec4 w = modelMatrix * vec4(p, 1.); vR = (w.xz - uC) / vec2(${SX}., ${SZ}.) + .5; float in01 = step(abs(vR.x - .5), .49) * step(abs(vR.y - .5), .49); w.y += swell(w.xz, uTime).x + texture2D(uRip, vR).r * .16 * in01; vP = w.xyz; vec4 mv = viewMatrix * w; vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`, fragmentShader: /* glsl */`
      precision highp sampler2DArray; ${LIGHT} ${SWELL} ${BEND.replace('uniform vec2 uBend;', 'uniform vec2 uBend;')} uniform mat4 uProj; uniform sampler2DArray uWaves; uniform sampler2D uRip, uScene, uDepth; uniform vec2 uRes, uNF, uC; uniform vec3 uScat, uAbs, uGlow, uPath, uPathCol; uniform float uLace, uEdge, uSurf; varying vec3 vP, vMv; varying vec2 vR;
      vec2 wn(vec2 uv, float ph){ float f = fract(ph) * 24., i = floor(f); return mix(texture(uWaves, vec3(uv, i)).rg, texture(uWaves, vec3(uv, mod(i + 1., 24.))).rg, f - i) * 2. - 1.; }
      float zAt(vec2 uv){ float d = texture2D(uDepth, uv).r * 2. - 1.; return 2. * uNF.x * uNF.y / (uNF.y + uNF.x - d * (uNF.y - uNF.x)); }
      void main(){
        vec2 uv = gl_FragCoord.xy / uRes; float wz = -vMv.z, sz = zAt(uv); if (sz < wz - .004) discard;
        vec3 V = normalize(cameraPosition - vP); float dist = length(cameraPosition - vP), far = 1. / (1. + dist * .055); vec2 P = vP.xz; bool under = !gl_FrontFacing; if (under && cameraPosition.y > .1) discard;
        vec2 s = wn(P / 7.3, uTime * .25) * .13 + wn(vec2(P.x * .8 - P.y * .6, P.x * .6 + P.y * .8) / 2.6 + .3, uTime * .25 + .41) * .12; s *= mix(.35, 1., far);
        float in01 = smoothstep(.49, .44, abs(vR.x - .5)) * smoothstep(.49, .44, abs(vR.y - .5)), foam = 0.; if (in01 > 0.) { vec2 e = vec2(${1 / W}, ${1 / H}); vec4 nz = texture2D(uFoam, P * .33 + uTime * .012); vec4 c = texture2D(uRip, vR); s += in01 * 1.9 * vec2(texture2D(uRip, vR + vec2(e.x, 0.)).r - texture2D(uRip, vR - vec2(e.x, 0.)).r, texture2D(uRip, vR + vec2(0., e.y)).r - texture2D(uRip, vR - vec2(0., e.y)).r); foam = texture2D(uRip, vR + (nz.gb - .5) * vec2(.050, .025)).b * in01; }   // 거품 가장자리를 물결 무늬로 흐트러뜨린다
        s += swell(P, uTime).yz * .6; vec3 N = normalize(vec3(-s.x, 1., -s.y)); float lc = texture2D(uFoam, P * .105 + s * .10 + uTime * vec2(.008, .012)).r;
        if (under) { vec3 D = -V; float up = clamp(D.y, 0., 1.); vec3 c = mix(uDeep * 1.3, vec3(.55, 1.05, 1.15) * 1.25, smoothstep(.42, .80, up + (s.x + s.y) * .7)); c += vec3(.5, .75, .75) * smoothstep(.55, .95, lc) * smoothstep(.1, .6, up); c += uSunCol * .8 * pow(max(dot(normalize(D + vec3(s.x, 0., s.y) * .5), uSun), 0.), 40.); gl_FragColor = vec4(fog(c, dist * 1.6, V), 1.); return; }
        float th0 = max(sz - wz, 0.); vec2 off = s * vec2(1., .7) * min(th0 * .5, 1.) * .085 / (1. + wz * .10); vec2 u2 = clamp(uv + off, .001, .999); float z2 = zAt(u2); if (z2 < wz) { u2 = uv; z2 = sz; } vec3 back = texture2D(uScene, u2).rgb; float th = max(z2 - wz, 0.) * dist / wz, dep = max(sz - wz, 0.) * dist / wz * V.y;
        vec3 Tr = exp(-th * uAbs), lt = uSunCol * .78 + uAmbUp * .62; vec3 c = back * Tr + (uScat * lt + uGlow) * (1. - Tr) * (.62 + .38 * exp(-th * .12));
        vec3 Nr = normalize(vec3(-s.x * .55, 1., -s.y * .55)), R = reflect(-V, Nr); R.y = abs(R.y) + .02; R = normalize(R); vec3 sky = skyCol(R, .004);
        { vec4 q = uProj * bend(viewMatrix * vec4(vP + R * (7. + dist * .55), 1.)); vec2 r = q.xy / q.w * .5 + .5; if (q.w > 0. && r.x > 0. && r.x < 1. && r.y > 0. && r.y < 1.) { float k = smoothstep(0., .08, r.x) * smoothstep(1., .92, r.x) * smoothstep(1., .85, r.y); if (zAt(r) > wz + 1.5) sky = mix(sky, texture2D(uScene, r).rgb, k * .9); } }
        float nv = max(dot(Nr, V), 0.), F = .035 + .80 * pow(1. - nv, 4.2); c = mix(c, sky, F);
        c += uSunCol * smoothstep(.52, .92, lc) * uLace * mix(.04, .20, far) * (.4 + .6 * V.y) * smoothstep(5., 13., dist);                                      // 수면의 빛 줄무늬
        bool path = uPathCol.r + uPathCol.b > .01; if (!path) { vec3 Hh = normalize(V + uSun); float gl = pow(max(dot(normalize(vec3(-s.x * 1.7, 1., -s.y * 1.7)), Hh), 0.), 260.); c += uSunCol * gl * 2.6; }   // 반짝임
        if (path) { vec3 Hp = normalize(V + uPath); vec2 g = s * 1.1 + wn(P / 1.35 + .7, uTime * .5) * .13; float pg = 1.5 * pow(max(dot(normalize(vec3(-g.x, 1., -g.y)), Hp), 0.), 760.) + .26 * pow(max(dot(normalize(vec3(-s.x * .6, 1., -s.y * .6)), Hp), 0.), 70.); c += uPathCol * pg * smoothstep(4.5, 13., dist); }   // 해·달이 물 위에 놓는 빛의 길
        float fa = texture2D(uFoam, P * .44 + s * .06).b, fb = texture2D(uFoam, P.yx * 1.25 - s * .08 + .37).b, fp = fa * .70 + fb * .30, ed = dep + (texture2D(uFoam, P * .4 + uTime * .03).g - .5) * uEdge * .8, edge = smoothstep(uEdge, .0, ed) * mix(.80, 1.24, smoothstep(uEdge * .52, uEdge * .20, ed)); if (uSurf > .5) { float q = dep + (texture2D(uFoam, P * .21 + uTime * .01).g - .5) * .16; for (int i = 0; i < 2; i++) { float k = fract(uTime * .11 + float(i) * .5), r = mix(.66, .05, k); edge = max(edge, smoothstep(.075, .0, abs(q - r)) * smoothstep(.0, .25, k) * smoothstep(1., .72, k) * .86); } }   // 바닷가로 밀려오는 잔물결
        // 거품: 공기가 섞인 우윳빛 물 → 크고 작은 기포 그물 → 도톰한 흰 거품. 해 쪽과 그늘 쪽의 밝기가 달라 두께가 느껴진다
        float f = clamp(foam + edge * .72, 0., 1.35);
        if (f > .02) { float fc = texture2D(uFoam, P * 2.9 + s * .10).b, air = 1. - exp(-foam * 1.5), g = fp * .74 + fc * .26, lo = max(.98 - f * .92, .30), m = smoothstep(lo, lo + .26, g) * smoothstep(.02, .20, f); vec2 o = uSun.xz * .055; float gs = (texture2D(uFoam, (P + o) * .44 + s * .06).b * .70 + texture2D(uFoam, (P + o).yx * 1.25 - s * .08 + .37).b * .30) * .74 + fc * .26;
          c = mix(c, (uScat * .55 + vec3(.34, .52, .54)) * lt, air * .62); c *= 1. - .26 * smoothstep(lo, lo + .22, gs) * smoothstep(.02, .3, f) * (1. - m);
          vec3 w = vec3(.93, .99, 1.02) * (uSunCol * .66 + uAmbUp * .62) * clamp(.80 + (g - gs) * 1.5 + (fc - .5) * .20 + (g - lo) * .28, .62, 1.12); c = mix(c, w, m * mix(.50, .92, smoothstep(.1, .8, f))); }
        gl_FragColor = vec4(fog(c, dist, V), 1.);
      }` });
    this.mesh = new T.Mesh(G, mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 0; eng.over.add(this.mesh); eng.pre.push((dt, r) => this.step(dt, r));
  }
  half(w) { this.uni.uHalf.value = w; this.su.uWall.value = w; }
  // 물결 일으키기: 자리, 반지름, 세기, 거품
  poke(x, z, r = .3, h = .1, f = 0) { if (this.n >= N) return; this.S[this.n].set(x, z, r, h); this.F[this.n++] = f; }
  height(x, z) { const t = U.uTime.value, a = x * .55 + z * .85 + t * 1.5, b = -x * .95 + z * .42 + t * 1.15, c = z * 1.7 - t * 2.3 + x * .3; return (Math.sin(a) * .5 + Math.sin(b) * .35 + Math.sin(c) * .15) * this.uSwell.value; }
  step(dt, r) {
    const f = this.eng.focus, dx = SX / W, dz = SZ / H, nx = Math.round(f.x * .5 / dx) * dx, nz = Math.round((f.z - 5) / dz) * dz; this.acc = Math.min(this.acc + dt, .05); let k = 0; this.mesh.visible = this.on; if (!this.on) { this.n = 0; return; }
    while (this.acc >= 1 / 60 && k < 3) { this.acc -= 1 / 60; const u = this.su; u.uShift.value.set(k ? 0 : (nx - this.cx) / SX, k ? 0 : (nz - this.cz) / SZ); u.uC.value.set(nx, nz); u.uN.value = k ? 0 : this.n; u.t.value = this.rt[0].texture; r.setRenderTarget(this.rt[1]); r.render(this.ss, this.sc); this.rt.reverse(); if (!k) { this.cx = nx; this.cz = nz; this.n = 0; } k++; }
    this.uni.uRip.value = this.rt[0].texture; this.mesh.position.z = Math.round((f.z + this.dz) / .5) * .5;
  }
}
// 물결 그림(6×4 장) → 겹겹이 쌓은 배열 텍스처
export function wavesArray(img) {
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0); const n = 256, D = new Uint8Array(n * n * 4 * 24); for (let i = 0; i < 24; i++) D.set(g.getImageData(i % 6 * n, (i / 6 | 0) * n, n, n).data, i * n * n * 4);
  const t = new T.DataArrayTexture(D, n, n, 24); t.format = T.RGBAFormat; t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
