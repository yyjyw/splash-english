// 화면 엔진: 그림자 → 물 밖 장면 → 물·물방울 → 빛 번짐·색 보정
import * as T from 'three';
import { TONE } from './glsl.js';
const v3 = (r, g, b) => ({ value: new T.Vector3(r, g, b) }), num = v => ({ value: v });
// 모든 재질이 같은 객체를 나눠 쓰므로 여기 값만 바꾸면 세상의 빛이 한꺼번에 바뀐다
export const U = { uTime: num(0), uBend: { value: new T.Vector2(0, .0016) }, uSun: { value: new T.Vector3(-.42, .80, .30).normalize() }, uSunCol: v3(1.10, .97, .78), uZenith: v3(.10, .36, .92), uHorizon: v3(.62, .88, 1.05), uGround: v3(.16, .46, .52), uAmbUp: v3(.34, .44, .60), uAmbDn: v3(.20, .33, .34),
  uFoam: num(null), uShadow: num(null), uShadowMat: { value: new T.Matrix4() }, uShadowOn: num(1), uCausAmt: num(1.25), uFogK: num(.0075), uFogCol: v3(.66, .88, 1.02), uDeep: v3(.02, .30, .46), uSea: v3(.13, .58, .72), uGlow: v3(0, 0, 0), uPath: v3(0, .1, -1), uPathCol: v3(0, 0, 0), uUnder: num(0), uFront: num(.962), uDepth: num(null), uRes: { value: new T.Vector2() }, uNF: { value: new T.Vector2(.1, 400) } };
export const share = (...names) => Object.fromEntries(names.map(n => [n, U[n]]));
export const LIT = ['uTime', 'uBend', 'uSun', 'uSunCol', 'uZenith', 'uHorizon', 'uGround', 'uAmbUp', 'uAmbDn', 'uFoam', 'uShadow', 'uShadowMat', 'uShadowOn', 'uCausAmt', 'uFogK', 'uFogCol', 'uDeep', 'uUnder', 'uFront', 'uGlow'];
const FULL = 'varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }';
const quadGeo = new T.BufferGeometry(); quadGeo.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
class Pass { constructor(frag, uniforms, o = {}) { this.u = uniforms; this.m = new T.ShaderMaterial({ vertexShader: FULL, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...o }); this.q = new T.Mesh(quadGeo, this.m); this.q.frustumCulled = false; this.s = new T.Scene(); this.s.add(this.q); this.c = new T.Camera(); } run(r, target) { r.setRenderTarget(target); r.render(this.s, this.c); } }
export const TIERS = [{ px: 1.0, ms: 0, bloom: 0, shadow: 0 }, { px: 1.35, ms: 2, bloom: 1, shadow: 1 }, { px: 1.8, ms: 4, bloom: 1, shadow: 1 }, { px: 2.4, ms: 4, bloom: 1, shadow: 1 }];
// 그림 칩 이름으로 시작 화질을 짐작한다(모르면 null). 틀려도 놀이 중에 watch 가 고쳐 준다
export function guess(gl) {
  let s = ''; try { const x = gl.getExtension('WEBGL_debug_renderer_info'); s = String((x && gl.getParameter(x.UNMASKED_RENDERER_WEBGL)) || gl.getParameter(gl.RENDERER) || ''); } catch {} let m;
  if (/swiftshader|llvmpipe|software/i.test(s)) return 0; if ((m = s.match(/Adreno\D{0,8}(\d{3})/i))) { const n = +m[1]; return n >= 830 || n >= 730 && n < 800 ? 3 : n >= 640 ? 2 : n >= 612 ? 1 : 0; }
  if ((m = s.match(/Xclipse\s*(\d{3})/i))) return +m[1] >= 920 ? 3 : 1; if (/Immortalis/i.test(s)) return 3; if ((m = s.match(/Mali-G(\d{2,3})/i))) { const n = +m[1]; return n >= 710 || n >= 77 && n < 100 ? 2 : n >= 610 || n >= 68 && n < 100 ? 1 : 0; } if (/Mali|PowerVR|Adreno/i.test(s)) return 0;
  if (/Apple M\d/i.test(s)) return 3; if (/Apple/i.test(s)) return 2; if (/RTX|Radeon RX|GTX 1[0-9]|Arc/i.test(s)) return 3; return null;
}
// 그림자 판에 그릴 때 쓰는 재질. 작게 눌러 담은 모델(world/things.js)은 그릴 때마다 제 크기로 펴 준다
const SQ = { uLo: { value: new T.Vector3() }, uSc: { value: 0 } };
const shadeMat = () => { const m = new T.ShaderMaterial({ colorWrite: false, uniforms: SQ, vertexShader: ['#include <common>', '#include <skinning_pars_vertex>', 'uniform vec3 uLo; uniform float uSc;', 'void main(){', '#include <skinbase_vertex>', 'vec3 transformed = uSc > 0. ? (position.xyz + 32767.) * uSc + uLo : position.xyz;', '#include <skinning_vertex>', 'vec4 p = vec4(transformed, 1.);', '#ifdef USE_INSTANCING', 'p = instanceMatrix * p;', '#endif', 'gl_Position = projectionMatrix * modelViewMatrix * p; }'].join('\n'), fragmentShader: 'void main(){ gl_FragColor = vec4(1.); }' }); m.uSh = 1; return m; };
export function packed(o, h) { o.onBeforeRender = (r, s, c, g, m) => { if (m.uSh) { SQ.uLo.value.set(...h.lo); SQ.uSc.value = h.sc; m.uniformsNeedUpdate = true; } }; o.onAfterRender = (r, s, c, g, m) => { if (m.uSh) { SQ.uSc.value = 0; m.uniformsNeedUpdate = true; } }; return o; }
export class Engine {
  constructor(canvas) {
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, stencil: false, depth: false, powerPreference: 'high-performance' }); r.autoClear = false; r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.LinearSRGBColorSpace; r.setClearColor(0, 1); r.info.autoReset = false;
    this.scene = new T.Scene(); this.over = new T.Scene(); this.cam = new T.PerspectiveCamera(60, 1, .1, 400); this.scene.matrixWorldAutoUpdate = this.over.matrixWorldAutoUpdate = true; this.pre = []; this.focus = new T.Vector3(); this.tier = 2; this.boost = 0; this.fade = 0; this.w = this.h = 1; this.adapt = true; this.slow = 0; this.good = 0;
    const o = { type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, generateMipmaps: false }; this.a = new T.WebGLRenderTarget(4, 4, { ...o, samples: 4 }); this.a.depthTexture = new T.DepthTexture(4, 4, T.UnsignedIntType); this.a.depthTexture.minFilter = this.a.depthTexture.magFilter = T.NearestFilter; this.b = new T.WebGLRenderTarget(4, 4, { ...o, depthBuffer: false }); this.mips = Array.from({ length: 5 }, () => new T.WebGLRenderTarget(4, 4, { ...o, depthBuffer: false }));
    // 그림자: 해 쪽에서 본 깊이
    const s = this.sh = new T.WebGLRenderTarget(1024, 1024, { depthBuffer: true }); s.depthTexture = new T.DepthTexture(1024, 1024, T.UnsignedIntType); s.depthTexture.compareFunction = T.LessEqualCompare; s.depthTexture.minFilter = s.depthTexture.magFilter = T.LinearFilter; U.uShadow.value = s.depthTexture; this.shCam = new T.OrthographicCamera(-8, 8, 8, -8, 1, 40); this.shCam.layers.set(1); this.shMat = shadeMat(); this.shSize = 8;
    this.res = U.uRes; this.near = U.uNF; U.uDepth.value = this.a.depthTexture;
    this.copy = new Pass('uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = texture2D(t, vUv); }', { t: num(this.a.texture) });
    this.down = new Pass(`uniform sampler2D t; uniform vec2 px; uniform float first; varying vec2 vUv; void main(){ vec3 c = texture2D(t, vUv).rgb * 4.; c += texture2D(t, vUv + px * vec2(1.,1.)).rgb + texture2D(t, vUv + px * vec2(-1.,1.)).rgb + texture2D(t, vUv + px * vec2(1.,-1.)).rgb + texture2D(t, vUv - px).rgb; c /= 8.; if (first > .5) { c = min(c, vec3(9.)); float l = max(c.r, max(c.g, c.b)); c *= smoothstep(1.0, 2.2, l); } gl_FragColor = vec4(c, 1.); }`, { t: num(null), px: { value: new T.Vector2() }, first: num(0) });
    this.up = new Pass(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv; void main(){ vec3 c = texture2D(t, vUv + px * vec2(1.,0.)).rgb + texture2D(t, vUv - px * vec2(1.,0.)).rgb + texture2D(t, vUv + px * vec2(0.,1.)).rgb + texture2D(t, vUv - px * vec2(0.,1.)).rgb; c = c * 2. + texture2D(t, vUv + px).rgb + texture2D(t, vUv - px).rgb + texture2D(t, vUv + px * vec2(1.,-1.)).rgb + texture2D(t, vUv + px * vec2(-1.,1.)).rgb; gl_FragColor = vec4(c / 12. * .92, 1.); }`, { t: num(null), px: { value: new T.Vector2() } }, { blending: T.AdditiveBlending, transparent: true });
    this.end = new Pass(`uniform sampler2D t, bl; uniform vec2 uCalm; uniform float uBloom, uBoost, uTime, uUnder, uFade, uAsp, uSat; uniform vec3 uTint; varying vec2 vUv; ${TONE}
      void main(){ vec2 uv = vUv; if (uUnder > .01) uv += uUnder * .0035 * vec2(sin(uv.y * 21. + uTime * 2.1), cos(uv.x * 17. + uTime * 1.7)); vec3 c = texture2D(t, uv).rgb; vec2 q = (uv - vec2(.5, .42)); float r = length(q * vec2(uAsp, 1.));
      float bst = uBoost * (1. - smoothstep(uCalm.x - .06, uCalm.x, uv.y) * smoothstep(uCalm.y + .06, uCalm.y, uv.y));   // 답 카드가 있는 띠(uCalm)는 번지지 않는다
      if (bst > .01) { vec3 a = c; for (int i = 1; i < 7; i++) a += texture2D(t, uv - q * float(i) * .018 * bst * smoothstep(.10, .55, r)).rgb; c = a / 7.;
        float an = atan(q.x * uAsp, q.y) * 15., id = floor(an), h = fract(sin(id * 91.7) * 4375.5), ph = fract(h * 7.3 + uTime * (1.9 + h * 1.6)), e = r - .34 - ph * .5; c += vec3(.75, .95, 1.) * step(.42, h) * smoothstep(.5, .1, abs(fract(an) - .5) * (1.6 + 3. * h)) * smoothstep(-.02, .16, e) * smoothstep(.34, .12, e) * clamp(bst * 2. - .16, 0., 1.) * .30; }   // 빨라질 때 화면 가장자리를 스치는 줄
      c += texture2D(bl, uv).rgb * uBloom; c *= 1. - .22 * smoothstep(.45, 1.15, length((vUv - .5) * vec2(1.25, 1.35))); c = tone(c * uTint); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, uSat); c = srgb(clamp(c, 0., 1.)); c = mix(c, vec3(.03, .22, .38), uFade);
      c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.; gl_FragColor = vec4(c, 1.); }`, { t: num(this.b.texture), bl: num(this.mips[0].texture), uBloom: num(.75), uBoost: num(0), uCalm: { value: this.calm = new T.Vector2(2, 2) }, uTime: U.uTime, uUnder: U.uUnder, uFade: num(0), uAsp: num(1), uSat: num(1.1), uTint: v3(1, 1, 1) }); this.look = { bloom: .42, sat: 1.10, tint: [1, 1, 1] };
    this.setTier(this.tier);
  }
  setTier(i) { this.tier = Math.max(0, Math.min(TIERS.length - 1, i)); const q = TIERS[this.tier]; this.a.samples = q.ms; this.a.dispose(); U.uShadowOn.value = q.shadow; this.onTier?.(this.tier); this.size(this.w, this.h, true); }
  size(w, h, force) {
    if (!force && w === this.w && h === this.h) return; this.w = w; this.h = h; const px = Math.min(TIERS[this.tier].px, window.devicePixelRatio || 1), W = Math.max(2, Math.round(w * px)), H = Math.max(2, Math.round(h * px)); this.r.setPixelRatio(1); this.r.setSize(W, H, false); this.a.setSize(W, H); this.b.setSize(W, H); this.W = W; this.H = H;
    let a = W, b = H; for (const m of this.mips) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); m.setSize(a, b); } this.res.value.set(W, H); U.uFront.value = w > h ? .925 : .962; this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.end.u.uAsp.value = w / h;
  }
  render(dt) {
    const r = this.r, q = TIERS[this.tier]; r.info.reset(); U.uTime.value += dt; for (const f of this.pre) f(dt, r); this.scene.updateMatrixWorld(); this.over.updateMatrixWorld(); this.cam.updateMatrixWorld(); this.near.value.set(this.cam.near, this.cam.far); U.uUnder.value += ((this.cam.position.y < -.05 ? 1 : 0) - U.uUnder.value) * Math.min(1, dt * 9);
    // 그림자를 끄는 화질에서도 한 번은 그려 둔다(빈 그림자 판이 준비되지 않으면 아무것도 그려지지 않는 기기가 있다)
    if (q.shadow || !this.sh0) { this.sh0 = 1; const c = this.shCam, s = this.shSize, f = this.focus; if (c.right !== s) { c.left = c.bottom = -s; c.right = c.top = s; c.updateProjectionMatrix(); } const t = s * 2 / 1024, g = v => Math.round(v / t) * t; c.position.copy(U.uSun.value).multiplyScalar(20).add(f); c.lookAt(f); c.updateMatrixWorld(); U.uShadowMat.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); r.setRenderTarget(this.sh); r.clear(); this.scene.overrideMaterial = this.shMat; r.render(this.scene, c); this.scene.overrideMaterial = null; }
    r.setRenderTarget(this.a); r.clear(); r.render(this.scene, this.cam); this.copy.run(r, this.b); r.setRenderTarget(this.b); r.render(this.over, this.cam);
    if (q.bloom) { let src = this.b.texture, w = this.W, h = this.H; this.mips.forEach((m, i) => { this.down.u.t.value = src; this.down.u.px.value.set(1 / w, 1 / h); this.down.u.first.value = i ? 0 : 1; this.down.run(r, m); src = m.texture; w = m.width; h = m.height; }); for (let i = this.mips.length - 1; i > 0; i--) { this.up.u.t.value = this.mips[i].texture; this.up.u.px.value.set(1 / this.mips[i].width, 1 / this.mips[i].height); this.up.run(r, this.mips[i - 1]); } }
    this.end.u.uBloom.value = q.bloom ? this.look.bloom : 0; this.end.u.uSat.value = this.look.sat; this.end.u.uTint.value.set(...this.look.tint); this.end.u.uBoost.value = this.boost; this.end.u.uFade.value = this.fade; this.end.run(r, null);
  }
  // 느린 기기면 화질을 스스로 한 단계씩 낮춘다. 빠른 화면(120Hz)에서 내내 여유가 있으면 한 번 높인다(놀이 중에는 화면이 멈칫하므로 판이 끝난 뒤에)
  watch(dt, gap = dt, run = true) {
    if (!this.adapt || dt > .4) return; this.slow = run ? this.slow * .97 + (dt > 1 / 43 ? .03 : 0) : 0; this.good = gap < .0105 ? this.good + gap : Math.max(0, this.good - gap * 6);
    if (this.slow > .55 && this.tier > 0) { this.slow = this.good = 0; this.fell = 1; this.setTier(this.tier - 1); } else if (this.good > 5 && !run && !this.fell && this.tier < TIERS.length - 1) { this.good = 0; this.setTier(this.tier + 1); }
  }
}
