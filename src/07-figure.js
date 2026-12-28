/* ===== 3D 모델 =====
   선수·심판 펭귄·코치 수달·아이템을 외부 파일 없이 코드로 만든다. 색은 꼭짓점에 구워 넣고 빛은 직접 쓴 셰이더(장난감처럼 매끈한 느낌)로 칠한다.
   선수의 「헤엄 좌표」: z = 앞(머리 쪽), y = 위, 배는 아래(-y)를 본다. 물 높이는 y = 0. */
const hasThree = () => typeof THREE !== 'undefined';

/* ---- 모두가 함께 쓰는 빛·물 값 ---- */
const U = {};
function initUniforms() {
  const V = THREE.Vector3, C = h => new THREE.Color(h);
  Object.assign(U, {
    uT: { value: 0 }, uSun: { value: new V(0.45, 0.8, -0.35).normalize() }, uShade: { value: C('#8fb4e6') }, uLight: { value: C('#fffaf0') }, uSky: { value: C('#dff6ff') },
    uWater: { value: C('#17b7d9') }, uDeep: { value: C('#0a5fae') }, uFog: { value: C('#c8f0ff') }, uFogK: { value: new THREE.Vector2(60, 170) }, uUnder: { value: 0 }, uWaterY: { value: 0 }, uMurk: { value: 0.085 }
  });
}
const LIGHT_GLSL = `
uniform float uT, uUnder, uWaterY, uMurk; uniform vec3 uSun, uShade, uLight, uSky, uWater, uDeep, uFog; uniform vec2 uFogK;
vec3 toyLight(vec3 base, vec3 N, vec3 P, float gloss, float glow) {
  vec3 V = normalize(cameraPosition - P); float d = dot(N, uSun) * .5 + .5, k = mix(smoothstep(.40, .60, d), d, .28);
  vec3 c = base * mix(uShade, uLight, k); c += base * uSky * max(-N.y, 0.) * .10;
  float rim = pow(1. - max(dot(N, V), 0.), 3.); c += rim * (.16 + .3 * gloss) * uSky * (.55 + .45 * N.y);
  float s = pow(max(dot(N, normalize(uSun + V)), 0.), mix(14., 90., gloss)); c += s * gloss * .75;
  return mix(c, base, glow);
}
// 물속 부분은 깊을수록 물빛, 멀수록 안개색
vec3 wetFog(vec3 c, vec3 P) {
  float dep = clamp((uWaterY - P.y) * .55, 0., 1.);
  if (uUnder < .5) { if (P.y < uWaterY) c = mix(c * mix(vec3(1.), vec3(.66, .93, 1.06), min(1., dep * 4.)) + vec3(.0, .05, .08) * min(1., dep * 4.), uWater, dep * .75); float f = length(cameraPosition - P); return mix(c, uFog, smoothstep(uFogK.x, uFogK.y, f)); }
  float f = 1. - exp(-length(cameraPosition - P) * uMurk); c *= mix(vec3(1.), vec3(.62, .92, 1.05), uUnder > 1.5 ? .16 : .55); return mix(c, uDeep, clamp(f, 0., .96));
}`;
const TOY_VS = `
attribute vec3 color; attribute float aG; varying vec3 vN, vP, vC; varying float vG; varying vec2 vUv; uniform float uWob, uT;
void main() {
  vec4 p = vec4(position, 1.); vec3 n = normal; vC = color; vG = aG; vUv = uv;
  #ifdef USE_INSTANCING
    mat3 im = mat3(instanceMatrix); n = im * (n / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2]))); p = instanceMatrix * p;
    #ifdef USE_INSTANCING_COLOR
      vC *= instanceColor;
    #endif
  #endif
  mat3 m = mat3(modelMatrix); vN = m * (n / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2]))); vec4 w = modelMatrix * p;
  if (uWob > 0. && w.y < 0.) w.x += sin(w.z * 9. + uT * 6.) * .018 * uWob * min(1., -w.y * 4.);      // 물속의 팔다리가 물결에 일렁이게
  vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
}`;
const TOY_FS = LIGHT_GLSL + `
varying vec3 vN, vP, vC; varying float vG; varying vec2 vUv; uniform vec3 uTint; uniform float uAlpha, uGlow, uFlash; uniform sampler2D uMap; uniform float uUse; uniform vec4 uRect;
void main() {
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; vec3 b = vC * uTint; float a = uAlpha;
  if (uUse > .5) { vec4 t = texture2D(uMap, uRect.xy + vUv * uRect.zw); b *= t.rgb; a *= t.a; if (a < .02) discard; }
  vec3 c = toyLight(b, N, vP, vG, uGlow); c = mix(c, vec3(1., .95, .35), uFlash); gl_FragColor = vec4(wetFog(c, vP), a);
}`;
function toyMat(o = {}) {
  const u = Object.assign({}, U, { uTint: { value: new THREE.Color(o.color || '#ffffff') }, uAlpha: { value: o.alpha ?? 1 }, uGlow: { value: o.glow || 0 }, uFlash: { value: 0 }, uWob: { value: o.wob || 0 }, uMap: { value: o.map || null }, uUse: { value: o.map ? 1 : 0 }, uRect: { value: new THREE.Vector4(0, 0, 1, 1) } });
  return new THREE.ShaderMaterial({ uniforms: u, vertexShader: TOY_VS, fragmentShader: TOY_FS, transparent: !!(o.trans || (o.alpha ?? 1) < 1), depthWrite: o.depth ?? !((o.alpha ?? 1) < 1), side: o.side || THREE.FrontSide });
}

/* ---- 모양 만들기 ---- */
// 모서리가 둥근 네모(오래된 태블릿에는 roundRect 가 없다)
const pill = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
// 색·윤기를 꼭짓점에 굽는다
function paint(g, color, gloss = 0.15) { const n = g.attributes.position.count, c = new THREE.Color(color), a = new Float32Array(n * 3), b = new Float32Array(n).fill(gloss); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.setAttribute('aG', new THREE.BufferAttribute(b, 1)); return g; }
function put(g, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) { const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz)); g.applyMatrix4(m); return g; }
function merge(list) {
  let nv = 0, ni = 0; for (const g of list) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
  const out = new THREE.BufferGeometry(), A = { position: 3, normal: 3, color: 3, uv: 2, aG: 1 }, buf = {}; for (const k in A) buf[k] = new Float32Array(nv * A[k]); const idx = new (nv > 65535 ? Uint32Array : Uint16Array)(ni); let v = 0, q = 0;
  for (const g of list) { const n = g.attributes.position.count; for (const k in A) if (g.attributes[k]) buf[k].set(g.attributes[k].array, v * A[k]); if (g.index) for (let i = 0; i < g.index.count; i++) idx[q++] = g.index.array[i] + v; else for (let i = 0; i < n; i++) idx[q++] = v + i; v += n; g.dispose(); }
  for (const k in A) out.setAttribute(k, new THREE.BufferAttribute(buf[k], A[k])); out.setIndex(new THREE.BufferAttribute(idx, 1)); return out;
}
const ball = (rx, ry = rx, rz = rx, w = 18, h = 12) => put(new THREE.SphereGeometry(1, w, h), 0, 0, 0, 0, 0, 0, rx, ry, rz);
// 두 끝 굵기가 다른 알약: +z 쪽으로 len 만큼
function limb(r1, r2, len, seg = 12) { const P = [], c = 5; for (let i = 0; i <= c; i++) { const a = -Math.PI / 2 + Math.PI / 2 * i / c; P.push(new THREE.Vector2(Math.max(1e-4, Math.cos(a) * r1), Math.sin(a) * r1)); } for (let i = 0; i <= c; i++) { const a = Math.PI / 2 * i / c; P.push(new THREE.Vector2(Math.max(1e-4, Math.cos(a) * r2), len + Math.sin(a) * r2)); } return put(new THREE.LatheGeometry(P, seg), 0, 0, 0, Math.PI / 2); }
// 굵기가 변하는 매끈한 관(다리·더듬이·돌고래 몸): pts 를 부드럽게 잇고 rad(u) 가 0~1 자리의 굵기
function tube(pts, rad, seg = 8, n = pts.length * 3) {
  const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), fr = c.computeFrenetFrames(n, false), P = [], N = [], I = [], w = seg + 1;
  for (let i = 0; i <= n; i++) {
    const u = i / n, o = c.getPointAt(u), r = rad(u), a = fr.normals[i], b = fr.binormals[i];
    for (let k = 0; k <= seg; k++) { const t = k / seg * TAU, x = Math.cos(t), y = Math.sin(t), nx = a.x * x + b.x * y, ny = a.y * x + b.y * y, nz = a.z * x + b.z * y; P.push(o.x + nx * r, o.y + ny * r, o.z + nz * r); N.push(nx, ny, nz); if (i < n && k < seg) { const q = i * w + k; I.push(q, q + 1, q + w, q + 1, q + w + 1, q + w); } }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(P.length / 3 * 2, 2)); g.setIndex(I); return g;
}
// 위와 아래 색이 다른 몸(돌고래·물고기): 아래를 보는 면을 배 색으로 칠한다
function twoTone(g, top, bottom, gloss, cut = -.25) { paint(g, top, gloss); const n = g.attributes.normal, c = g.attributes.color, a = new THREE.Color(top), b = new THREE.Color(bottom), m = new THREE.Color(); for (let i = 0; i < n.count; i++) { m.copy(b).lerp(a, smooth(cut - .16, cut + .16, n.getY(i))); c.setXYZ(i, m.r, m.g, m.b); } return g; }
const lathe = (pts, seg = 20) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(Math.max(1e-4, p[0]), p[1])), seg);
const mesh = (g, m) => { const x = new THREE.Mesh(g, m); x.frustumCulled = false; return x; };
function canvasTex(w, h, draw, opt = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.anisotropy = 4; if (opt.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }

/* ---- 국기 (w×h 칸에 그린다) ---- */
const Flags = {
  cache: {},
  bands(g, w, h, cs, vert) { cs.forEach((c, i) => { g.fillStyle = c; vert ? g.fillRect(w * i / cs.length, 0, w / cs.length + 1, h) : g.fillRect(0, h * i / cs.length, w, h / cs.length + 1); }); },
  star(g, x, y, r, c, rot = 0) { g.fillStyle = c; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + rot + i * Math.PI / 5, q = i % 2 ? r * 0.382 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); },
  jack(g, w, h) { g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); g.fillStyle = '#012169'; g.fillRect(0, 0, w, h); const X = (c, k) => { g.strokeStyle = c; g.lineWidth = h * k; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke(); }, P = (c, k) => { g.fillStyle = c; g.fillRect(0, h / 2 - h * k / 2, w, h * k); g.fillRect(w / 2 - h * k / 2, 0, h * k, h); }; X('#fff', 0.2); X('#C8102E', 0.075); P('#fff', 0.34); P('#C8102E', 0.2); g.restore(); },
  draw(code, g, w, h) {
    const B = (c, v) => this.bands(g, w, h, c, v), F = c => { g.fillStyle = c; g.fillRect(0, 0, w, h); }, dot = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
    if (code === 'fr') B(['#0055A4', '#fff', '#EF4135'], 1); else if (code === 'it') B(['#009246', '#fff', '#CE2B37'], 1); else if (code === 'ng') B(['#008751', '#fff', '#008751'], 1);
    else if (code === 'de') B(['#111', '#DD0000', '#FFCE00']); else if (code === 'hu') B(['#CE2939', '#fff', '#477050']); else if (code === 'id') B(['#E70011', '#fff']);
    else if (code === 'jp') { F('#fff'); dot(w / 2, h / 2, h * 0.3, '#BC002D'); }
    else if (code === 'th') { B(['#A51931', '#F4F5F8', '#2D2A4A', '#2D2A4A', '#F4F5F8', '#A51931']); }
    else if (code === 'vn') { F('#DA251D'); this.star(g, w / 2, h / 2 + h * 0.02, h * 0.31, '#FFFF00'); }
    else if (code === 'cn') { F('#DE2910'); this.star(g, w * 0.17, h * 0.26, h * 0.15, '#FFDE00'); [[0.33, 0.1, 0.4], [0.4, 0.2, 0.8], [0.4, 0.35, 0], [0.33, 0.45, 0.4]].forEach(p => this.star(g, w * p[0], h * p[1], h * 0.05, '#FFDE00', p[2])); }
    else if (code === 'in') { B(['#FF9933', '#fff', '#138808']); g.strokeStyle = '#000080'; g.lineWidth = h * 0.018; g.beginPath(); g.arc(w / 2, h / 2, h * 0.135, 0, TAU); g.stroke(); for (let i = 0; i < 24; i++) { g.lineWidth = h * 0.008; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 + Math.cos(i * TAU / 24) * h * 0.13, h / 2 + Math.sin(i * TAU / 24) * h * 0.13); g.stroke(); } dot(w / 2, h / 2, h * 0.028, '#000080'); }
    else if (code === 'mg') { F('#FC3D32'); g.fillStyle = '#007E3A'; g.fillRect(0, h / 2, w, h / 2); g.fillStyle = '#fff'; g.fillRect(0, 0, w / 3, h); }
    else if (code === 'se') { F('#006AA7'); g.fillStyle = '#FECC02'; g.fillRect(w * 0.3125, 0, w * 0.125, h); g.fillRect(0, h * 0.4, w, h * 0.2); }
    else if (code === 'gb') this.jack(g, w, h);
    else if (code === 'us') { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#fff' : '#B22234'; g.fillRect(0, h * i / 13, w, h / 13 + 1); } g.fillStyle = '#3C3B6E'; g.fillRect(0, 0, w * 0.4, h * 7 / 13); for (let r = 0; r < 9; r++) for (let c = 0; c < (r % 2 ? 5 : 6); c++) this.star(g, w * 0.4 * ((c * 2 + 1 + r % 2) / 12), h * 7 / 13 * ((r + 1) / 10), h * 0.028, '#fff'); }
    else if (code === 'br') { F('#009C3B'); g.fillStyle = '#FFDF00'; g.beginPath(); g.moveTo(w / 2, h * 0.09); g.lineTo(w * 0.92, h / 2); g.lineTo(w / 2, h * 0.91); g.lineTo(w * 0.08, h / 2); g.fill(); dot(w / 2, h / 2, h * 0.25, '#002776'); g.save(); g.beginPath(); g.arc(w / 2, h / 2, h * 0.25, 0, TAU); g.clip(); g.strokeStyle = '#fff'; g.lineWidth = h * 0.05; g.beginPath(); g.arc(w / 2 - h * 0.1, h * 0.98, h * 0.5, -Math.PI * 0.78, -Math.PI * 0.2); g.stroke(); g.restore(); }
    else if (code === 'ca') { F('#fff'); g.fillStyle = '#D52B1E'; g.fillRect(0, 0, w / 4, h); g.fillRect(w * 0.75, 0, w / 4 + 1, h); const M = [[0, -1], [.18, -.66], [.42, -.78], [.32, -.26], [.6, -.52], [.68, -.36], [1, -.42], [.88, -.1], [1, .02], [.5, .4], [.56, .56], [.05, .48], [.05, 1]]; g.beginPath(); const k = h * 0.36, x0 = w / 2, y0 = h * 0.5; M.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](x0 + p[0] * k, y0 + p[1] * k)); M.slice().reverse().forEach(p => g.lineTo(x0 - p[0] * k, y0 + p[1] * k)); g.fill(); }
    else if (code === 'au') { F('#012169'); this.jack(g, w / 2, h / 2); const s7 = (x, y, r) => { g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + i * Math.PI / 7, q = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); }; s7(w * 0.25, h * 0.75, h * 0.15); s7(w * 0.75, h * 0.83, h * 0.07); s7(w * 0.625, h * 0.45, h * 0.07); s7(w * 0.75, h * 0.17, h * 0.07); s7(w * 0.86, h * 0.37, h * 0.07); this.star(g, w * 0.8, h * 0.54, h * 0.04, '#fff'); }
    else if (code === 'kr') {
      F('#fff'); const r = h / 4, cx = w / 2, cy = h / 2, A = Math.atan2(h, w) ; g.save(); g.translate(cx, cy); g.rotate(A); dot(0, 0, r, '#CD2E3A'); g.fillStyle = '#0047A0'; g.beginPath(); g.arc(0, 0, r, 0, Math.PI); g.fill(); dot(-r / 2, 0, r / 2, '#CD2E3A'); dot(r / 2, 0, r / 2, '#0047A0'); g.restore();
      // 건·곤·감·리: 막대 셋, 끊긴 막대는 0
      const T = [[-1, -1, [1, 1, 1]], [1, 1, [0, 0, 0]], [1, -1, [0, 1, 0]], [-1, 1, [1, 0, 1]]]; g.fillStyle = '#111';
      for (const [sx, sy, b] of T) { g.save(); g.translate(cx, cy); g.rotate(Math.atan2(sy * h, sx * w)); const L = h / 4, u = h / 24; for (let i = 0; i < 3; i++) { const x = h * 0.5 * 0.72 + i * u * 3 + r * 0.2; if (b[sx < 0 ? 2 - i : i]) g.fillRect(x, -L / 2, u * 2, L); else { g.fillRect(x, -L / 2, u * 2, L / 2 - u / 2); g.fillRect(x, u / 2, u * 2, L / 2 - u / 2); } } g.restore(); }
    } else { F('#1d6bff'); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, h * 0.62); for (let i = 0; i <= 24; i++) g.lineTo(w * i / 24, h * 0.62 + Math.sin(i / 24 * TAU * 2) * h * 0.1); g.lineTo(w, h); g.lineTo(0, h); g.fill(); }
  },
  url(code) { if (this.cache[code]) return this.cache[code]; const c = document.createElement('canvas'); c.width = 150; c.height = 100; this.draw(code, c.getContext('2d'), 150, 100); return this.cache[code] = c.toDataURL(); },
  tex(code) { const k = 't' + code; return this.cache[k] || (this.cache[k] = canvasTex(150, 100, (g, w, h) => this.draw(code, g, w, h))); }
};

/* ---- 얼굴 그림 ----
   위 두 줄은 눈(물안경 낀 눈 / 맨눈), 아래 줄은 주둥이에 붙는 입. 0 웃음 1 신남 2 어질어질 3 물먹음·깜짝 4 시무룩 5 씩씩 6 눈 감음 7 입 크게 벌림 8 볼 빵빵 */
const FACES = 9;
let faceTexture = null;
function faceTex() {
  return faceTexture || (faceTexture = canvasTex(FACES * 256, 768, g => {
    const oval = (x, y, a, b, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, TAU); g.fill(); }, ink = '#1d2233';
    for (let f = 0; f < FACES; f++) for (let row = 0; row < 2; row++) {
      g.save(); g.translate(f * 256, row * 256); g.beginPath(); g.rect(0, 0, 256, 256); g.clip(); g.lineCap = 'round'; g.lineJoin = 'round'; const gog = row === 0, X = gog ? 47 : 44, Y = 92;
      if (gog) { g.fillStyle = '#26313f'; g.fillRect(112, Y - 7, 32, 12); }
      for (const s of [-1, 1]) {
        const x = 128 + s * X; if (gog) { oval(x, Y, 45, 41, '#26313f'); const gr = g.createLinearGradient(0, Y - 34, 0, Y + 34); gr.addColorStop(0, '#fbffff'); gr.addColorStop(1, '#bdeefc'); oval(x, Y, 37, 33, gr); }
        g.strokeStyle = ink; g.lineWidth = 9;
        if (f === 1) { g.beginPath(); g.arc(x, Y + 12, 19, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } else if (f === 6) { g.beginPath(); g.arc(x, Y - 8, 21, Math.PI * .1, Math.PI * .9); g.stroke(); g.lineWidth = 6; g.beginPath(); for (const a of [.25, .5, .75]) { const c = Math.cos(Math.PI * a), n = Math.sin(Math.PI * a); g.moveTo(x + c * 21, Y - 8 + n * 21); g.lineTo(x + c * 31, Y - 8 + n * 31); } g.stroke(); }                                                                      // ^ ^
        else if (f === 2) { if (!gog) oval(x, Y, 32, 34, '#ffffff'); g.lineWidth = 6.5; g.beginPath(); for (let i = 0; i <= 48; i++) { const a = i * .26, r = 1 + i * .57; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r * s, Y + Math.sin(a) * r); } g.stroke(); }      // 빙글빙글
        else {
          if (!gog) { oval(x, Y, 27, 34, '#ffffff'); g.lineWidth = 3; g.strokeStyle = 'rgba(29,34,51,.28)'; g.beginPath(); g.ellipse(x, Y, 27, 34, 0, 0, TAU); g.stroke(); }
          const k = f === 3 ? .62 : 1, ey = Y + (f === 4 ? 8 : 2), ex = x - s * 5; oval(ex, ey, 16 * k, 22 * k, ink); oval(ex + 5, ey - 9 * k, 6.5 * k, 7.5 * k, '#fff'); if (f !== 3) oval(ex - 5, ey + 9, 3, 3.5, '#fff');
          g.strokeStyle = ink; g.lineWidth = 8; if (f === 5) { g.beginPath(); g.moveTo(x - s * 27, Y - 22); g.lineTo(x + s * 22, Y - 42); g.stroke(); } if (f === 4) { g.beginPath(); g.moveTo(x - s * 20, Y - 46); g.lineTo(x + s * 24, Y - 30); g.stroke(); }
          if (f === 4 && s > 0) { g.fillStyle = '#69c9ff'; g.beginPath(); g.moveTo(x + 26, Y + 14); g.quadraticCurveTo(x + 40, Y + 40, x + 26, Y + 44); g.quadraticCurveTo(x + 12, Y + 40, x + 26, Y + 14); g.fill(); }
          if (!gog && (f === 0 || f === 3)) { g.lineWidth = 7; g.strokeStyle = 'rgba(29,34,51,.55)'; g.beginPath(); g.arc(x, Y - (f === 3 ? 34 : 26), 20, Math.PI * 1.25, Math.PI * 1.75); g.stroke(); }
        }
        if (gog) { g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 5; g.beginPath(); g.arc(x, Y, 29, Math.PI * 1.08, Math.PI * 1.32); g.stroke(); }
        if (f === 8) { oval(128 + s * 84, 170, 41, 38, '#ff9d92'); oval(128 + s * 76, 158, 12, 9, 'rgba(255,255,255,.55)'); g.lineWidth = 6; g.strokeStyle = ink; g.beginPath(); g.ellipse(128 + s * 84, 170, 41, 38, 0, s > 0 ? -.9 : Math.PI * .6, s > 0 ? Math.PI * .4 : Math.PI + .9); g.stroke(); }
        else oval(128 + s * 88, 162, f === 3 ? 26 : 21, f === 3 ? 20 : 14, f === 3 ? 'rgba(60,170,235,.5)' : 'rgba(255,96,96,.40)');
      }
      g.restore();
    }
    for (let f = 0; f < FACES; f++) {      // 입
      g.save(); g.translate(f * 256, 512); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#4a2b2b'; g.lineWidth = 11; const lip = (y, w, h) => { g.beginPath(); g.moveTo(128 - w, y - h * .3); g.quadraticCurveTo(128 - w * .62, y + h, 128, y); g.quadraticCurveTo(128 + w * .62, y + h, 128 + w, y - h * .3); g.stroke(); };
      g.beginPath(); g.moveTo(128, 40); g.lineTo(128, 82); g.stroke();
      if (f === 0) lip(84, 62, 34);
      if (f === 1) { g.beginPath(); g.moveTo(70, 80); g.quadraticCurveTo(128, 104, 186, 80); g.quadraticCurveTo(182, 196, 128, 200); g.quadraticCurveTo(74, 196, 70, 80); g.fillStyle = '#8c2432'; g.fill(); g.save(); g.clip(); oval(128, 186, 40, 36, '#ff8793'); g.restore(); g.stroke(); }
      if (f === 2) { g.beginPath(); for (let i = 0; i <= 30; i++) g.lineTo(66 + i * 124 / 30, 106 + Math.sin(i / 30 * TAU * 2) * 13); g.stroke(); }
      if (f === 3) { oval(128, 118, 25, 30, '#8c2432'); g.beginPath(); g.ellipse(128, 118, 25, 30, 0, 0, TAU); g.stroke(); }
      if (f === 4) { g.beginPath(); g.arc(128, 142, 40, Math.PI * 1.18, Math.PI * 1.82); g.stroke(); }
      if (f === 6) lip(86, 34, 22);
      if (f === 7) { g.beginPath(); g.ellipse(128, 136, 66, 62, 0, 0, TAU); g.fillStyle = '#8c2432'; g.fill(); g.save(); g.clip(); oval(128, 184, 46, 34, '#ff8793'); g.restore(); g.fillStyle = '#fff'; for (const q of [-1, 1]) { g.beginPath(); g.moveTo(128 + q * 44, 90); g.lineTo(128 + q * 20, 78); g.lineTo(128 + q * 29, 112); g.fill(); } g.beginPath(); g.ellipse(128, 136, 66, 62, 0, 0, TAU); g.stroke(); }
      if (f === 8) { g.beginPath(); g.moveTo(98, 104); g.quadraticCurveTo(113, 95, 128, 104); g.quadraticCurveTo(143, 113, 158, 104); g.stroke(); }
      if (f === 5) { g.beginPath(); g.moveTo(74, 98); g.quadraticCurveTo(128, 122, 182, 92); g.stroke(); }
      g.restore();
    }
  }));
}

/* ---- 치우기 ----
   다 쓴 모델의 그래픽 메모리를 돌려준다. 다만 재질은 종류마다 하나씩 남겨 두어, 장면이 바뀔 때마다 셰이더를 다시 만드느라 멈칫하지 않게 한다 */
const Warm = new Map();
function freeMat(o) {
  const m = o.material; if (m === Ink.m) return; const k = [m.type, o.isInstancedMesh ? (o.instanceColor ? 2 : 1) : 0, m.side, m.transparent, m.blending, m.vertexShader, m.fragmentShader].join('|'), w = Warm.get(k); if (w === m) return;
  if (!w && View.R.properties.get(m).currentProgram) Warm.set(k, m); else m.dispose();
}
function free(root, geo = true) { if (root.parent) root.parent.remove(root); root.traverse(o => { if (geo && o.geometry && !o.isSprite) o.geometry.dispose(); if (geo && o.isInstancedMesh) o.dispose(); if (o.material) freeMat(o); }); }

/* ---- 만화 테두리: 같은 모양을 조금 부풀려 뒷면만 진하게 그린다 ---- */
const Ink = {
  on: true, m: null,
  mat() { if (this.m) return this.m; const u = Object.assign({}, U, { uWob: { value: 1 } }); return this.m = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: u, vertexShader: 'uniform vec3 uCam;' + TOY_VS.replace('vP = w.xyz;', 'w.xyz += normalize(vN) * clamp(length(cameraPosition - w.xyz) * .0021, .004, .03); vP = w.xyz;'), fragmentShader: LIGHT_GLSL + 'varying vec3 vN, vP, vC; varying float vG; void main() { vec3 c = vC * vC * vec3(.42, .36, .42) + vec3(.02, .02, .05); gl_FragColor = vec4(wetFog(c, vP), 1.); }' }); },
  add(m) { const o = mesh(m.geometry, this.mat()); o.userData.ink = true; o.visible = this.on; m.add(o); return m; },
  show(root, v) { this.on = v; root.traverse(o => { if (o.userData.ink) o.visible = v; }); }
};

/* ---- 헤엄 동작표 ----
   팔: [박자, 바깥, 위, 앞] — 어깨에서 손까지의 자리(m). 한 바퀴(0~1)를 돌며 부드럽게 잇는다 */
const ARM = {
  free: [[0, .02, .02, .60], [.10, .02, -.09, .58], [.24, .06, -.34, .33], [.38, -.03, -.46, -.02], [.49, .05, -.33, -.34], [.57, .12, .0, -.47], [.67, .27, .25, -.25], [.79, .28, .39, .08], [.90, .15, .26, .43]],
  back: [[0, .05, .04, .60], [.12, .24, -.20, .45], [.28, .36, -.26, .08], [.42, .24, -.28, -.26], [.51, .10, -.10, -.52], [.59, .07, .18, -.49], [.70, .05, .52, -.20], [.80, .05, .58, .12], [.90, .05, .36, .47]],
  breast: [[0, .03, -.05, .60], [.14, .05, -.06, .60], [.32, .36, -.13, .40], [.45, .30, -.28, .12], [.55, .02, -.27, .10], [.65, -.08, -.15, .28], [.80, .0, -.06, .53]],
  fly: [[0, .10, .03, .59], [.12, .18, -.17, .50], [.26, .14, -.40, .15], [.38, .02, -.42, -.15], [.48, .12, -.20, -.45], [.55, .28, .06, -.43], [.65, .53, .24, -.12], [.77, .55, .27, .16], [.90, .28, .17, .47]],
  flap: [[0, .16, .10, .46], [.25, .14, -.26, .34], [.5, .20, -.30, .02], [.75, .30, .26, .16]]
};
// 개구리 발차기: [박자, 허벅지 굽힘, 벌림, 무릎 굽힘, 발끝 바깥으로]
const FROG = [[0, 0, .03, 0, 0], [.36, .05, .06, .2, 0], [.50, .75, .50, 2.05, .8], [.58, .62, .75, 1.5, 1], [.68, .25, .72, .4, .7], [.78, .04, .10, .02, 0]];
const _p = [0, 0, 0, 0, 0];
function loopAt(T, ph) {
  const n = T.length; ph = ((ph % 1) + 1) % 1; let i = n - 1; for (let k = 0; k < n; k++) if (T[k][0] <= ph) i = k; const a = T[(i + n - 1) % n], b = T[i], c = T[(i + 1) % n], d = T[(i + 2) % n];
  const tb = b[0], tc = c[0] + (c[0] <= tb ? 1 : 0), u = (ph - tb) / (tc - tb), u2 = u * u, u3 = u2 * u;
  for (let k = 1; k < b.length; k++) _p[k - 1] = 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u3); return _p;
}
const bump = (x, a, b) => { x = ((x % 1) + 1) % 1; if (b > 1 && x < b - 1) x += 1; return x < a || x > b ? 0 : Math.sin((x - a) / (b - a) * Math.PI); };

/* ---- 귀와 꼬리 ---- (머리·엉덩이에 붙는 자리를 원점으로 만든다. z = 정수리 쪽, -y = 얼굴 쪽) */
const EARS = {
  point: (P, s) => [paint(put(new THREE.ConeGeometry(.110, .27, 16), 0, 0, .10, Math.PI / 2, 0, 0, 1, 1, .52), P.dark, .15), paint(put(new THREE.ConeGeometry(.066, .19, 12), 0, -.030, .085, Math.PI / 2, 0, 0, 1, 1, .5), P.inner, .1)],
  bat: (P, s) => [paint(put(ball(.105, .045, .185, 16, 12), 0, 0, .12), P.dark, .15), paint(put(ball(.070, .030, .140, 14, 10), 0, -.026, .115), P.inner, .1)],
  flop: (P, s) => [paint(put(ball(.058, .115, .185, 16, 12), s * .055, -.01, -.135, 0, s * -.16), P.dark, .15), paint(put(ball(.075, .09, .07, 12, 8), s * .01, 0, .005), P.dark, .15)],
  semi: (P, s) => [paint(put(new THREE.CylinderGeometry(.062, .108, .16, 16), 0, 0, .05, Math.PI / 2, 0, 0, 1, 1, .5), P.dark, .15), paint(put(ball(.074, .085, .058, 14, 10), 0, -.062, .115, -.5), P.dark, .15), paint(put(ball(.05, .05, .035, 12, 8), 0, -.075, .085, -.5), P.inner, .1)],
  puff: (P, s) => [[0, 0, .02, .10], [.07, .02, -.07, .105], [.05, -.05, -.17, .10], [.09, .05, -.16, .10], [.06, 0, -.25, .085]].map(p => paint(put(ball(p[3], p[3], p[3], 12, 9), s * p[0], p[1], p[2]), P.dark, .1)),
  cord: (P, s) => Array.from({ length: 9 }, (_, i) => { const a = -1.15 + i * .29, x = s * (.02 + Math.cos(a) * .06), y = Math.sin(a) * .23; return paint(tube([[x * .3, y * .5, .09], [x, y, .0], [x + s * .045, y * 1.06, -.15], [x + s * .03, y * 1.04, -.31 - (i % 3) * .03]], u => .036 * (1 - u * .25), 7), i % 2 ? P.dark : P.fur, .1); })
};
const EAR_AT = { point: [.165, .02, .215, .36], bat: [.175, .02, .215, .42], flop: [.255, .02, .115, 0], semi: [.185, .01, .205, .42], puff: [.285, .02, .085, 0], cord: [.22, .03, .12, 0] };      // 옆, 뒤, 위, 바깥 기울기
const TAILS = {
  curl: P => [paint(tube([[0, 0, 0], [0, .11, -.09], [0, .23, -.07], [0, .27, .04], [0, .19, .10], [0, .12, .05]], u => .060 - u * .022, 10), P.fur, .15), paint(put(ball(.038), 0, .12, .05), P.lite, .15)],
  long: P => [paint(tube([[0, 0, 0], [0, .08, -.13], [0, .20, -.23], [0, .36, -.27]], u => .048 - u * .022, 9), P.fur, .15), paint(put(ball(.030), 0, .36, -.27), P.lite, .15)],
  stub: P => [paint(put(ball(.062, .062, .075), 0, .05, -.05), P.fur, .15)],
  puff: P => [paint(tube([[0, 0, 0], [0, .09, -.06], [0, .19, -.09]], () => .026, 7), P.fur, .1), paint(put(ball(.088), 0, .25, -.10), P.dark, .1)],
  plume: P => [paint(tube([[0, 0, 0], [0, .12, -.10], [0, .27, -.12], [0, .37, -.02], [0, .34, .09]], u => .046 + .050 * Math.sin(Math.PI * Math.min(1, u * 1.05)), 10), P.fur, .1), paint(put(ball(.045), 0, .34, .09), P.lite, .1)]
};

/* ---- 강아지 선수 ----
   pup: PUPS 의 생김새, cap: 모자 색(없으면 맨머리), suit: 수영복 색(없으면 맨몸), trunks: 반바지 색, wear: ['whistle','visor','arms','glasses'] */
const L_UP = 0.29, L_FO = 0.27, L_TH = 0.275, L_SH = 0.275;
class Swimmer3 {
  constructor({ cap = '#ffd21f', suit = '#ff5a4e', trunks = null, pup = PUPS.cream, flag = null, ring = false, gog = true, wear = [], size = 1, head = 1, belly = 1 }) {
    this.g = new THREE.Group(); this.root = new THREE.Group(); this.g.add(this.root); this.size = size * (pup.size || 1); this.g.scale.setScalar(this.size); this.gog = gog; this.bel0 = belly * (pup.belly || 1);
    const P = Object.assign({ inner: '#ffb3a6', nose: '#2a2530' }, pup), M = this.mat = toyMat({ wob: 1 }), add = (g, p = this.root, ink = true) => { const m = mesh(g, M); p.add(m); if (ink) Ink.add(m); return m; }, deep = (c, k) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();
    const body = suit || P.fur, hip = trunks || (suit ? deep(suit, .74) : P.fur), sock = P.sock || P.fur, gl = suit ? .28 : .12;
    // 몸통: 가슴·배·엉덩이
    this.chest = new THREE.Group(); this.root.add(this.chest); const ch = [paint(ball(.190, .138, .225), body, gl), paint(put(limb(.095, .085, .10), 0, .005, .17), P.fur), paint(put(ball(.082, .080, .085), .150, .006, .105), body, gl), paint(put(ball(.082, .080, .085), -.150, .006, .105), body, gl)];
    if (suit) ch.push(paint(put(new THREE.TorusGeometry(.094, .020, 8, 20), 0, .006, .205), deep(suit, .74), .3)); else ch.push(paint(put(ball(.140, .085, .19, 18, 14), 0, -.082, -.01), P.lite, .1));
    if (wear.includes('whistle')) ch.push(paint(put(new THREE.TorusGeometry(.125, .012, 6, 24), 0, -.045, .15, .75), '#ff3d5a', .3), paint(put(ball(.042, .036, .05), 0, -.165, .035), '#ffd21f', .9), paint(put(new THREE.BoxGeometry(.03, .035, .06), .045, -.165, .055), '#ffd21f', .9), paint(put(ball(.014), 0, -.198, .04), '#4a3a12', .2)); add(merge(ch), this.chest);
    this.belly = add(suit ? paint(ball(.190, .146, .200), suit, .28) : merge([paint(ball(.190, .146, .200), P.fur, .12), paint(put(ball(.145, .095, .175, 18, 14), 0, -.082, 0), P.lite, .1)])); const pv = [paint(ball(.186, .142, .178), hip, .25), paint(put(new THREE.TorusGeometry(.168, .018, 8, 24), 0, 0, .075, 0, 0, 0, 1.06, .82, 1), trunks ? '#ffffff' : cap || deep(hip, .8), .3)];
    if (trunks) for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, y = i % 2 ? .02 : -.05; pv.push(paint(put(ball(.030, .030, .030, 8, 6), Math.cos(a) * .165, Math.sin(a) * .118, y), i % 3 ? '#ffffff' : '#ffe14d', .2)); } this.pelvis = add(merge(pv));
    // 꼬리
    this.tail = add(merge((TAILS[P.tail] || TAILS.long)(P)), this.pelvis); this.tail.position.set(0, .085, -.115);
    // 머리: 모자·귀·주둥이, 눈과 입은 그림 판
    this.head = new THREE.Group(); this.chest.add(this.head); this.head.position.set(0, .015, .20); this.head.scale.setScalar(1.2 * head * (P.head || 1)); const R = .295, hz = .262, slim = P.slim || 1, my = -R * .90, muz = P.mask ? P.dark : P.lite, H = [], top = [];
    H.push(paint(put(ball(R * 1.03 * slim, R * .97, R * .98, 24, 18), 0, 0, hz), P.fur, .1), paint(put(ball(.138, .150 * (P.snout || 1), .104, 18, 14), 0, my, hz - .092), muz, .1), paint(put(ball(.052, .038, .036, 12, 9), 0, my - .143 * (P.snout || 1), hz - .040), P.nose, .85), paint(put(ball(.012, .008, .008, 6, 5), .014, my - .178 * (P.snout || 1), hz - .026), '#ffffff', 1));
    if (P.cheek) for (const s of [-1, 1]) H.push(paint(put(ball(.105, .13, .13, 14, 10), s * .185, -.13, hz - .09), P.lite, .1));
    if (P.patch) H.push(paint(put(ball(.108, .055, .125, 16, 12), .118, -R * .755, hz + .035, .16, 0, .42), P.dark, .1)); if (P.brow) for (const s of [-1, 1]) H.push(paint(put(ball(.030, .02, .022, 8, 6), s * .095, -R * .86, hz + .150), P.lite, .1)); if (P.blaze) H.push(paint(put(ball(.048, .05, .16, 14, 10), 0, -R * .80, hz + .09, .42), P.lite, .1));
    if (cap) { const c = put(new THREE.SphereGeometry(R * 1.075, 26, 12, 0, TAU, 0, Math.PI * .49), 0, 0, 0, Math.PI / 2 - .74), rim = put(new THREE.TorusGeometry(R * 1.072, .014, 8, 32), 0, 0, 0, -.74), st = put(new THREE.TorusGeometry(R * 1.075, .024, 8, 26, Math.PI * (flag ? .46 : .98)), 0, 0, 0, 0, Math.PI / 2, 0); put(st, 0, 0, 0, Math.PI / 2 - .74); for (const [q, col, k] of [[c, cap, .62], [rim, '#ffffff', .4], [st, '#ffffff', .5]]) H.push(paint(put(q, 0, 0, hz, 0, 0, 0, slim > 1 ? slim : 1, 1, 1), col, k)); }
    else { if (!P.bangs) top.push(...[[0, -.06, .03, .055, .10], [.055, -.03, .015, .045, .075], [-.055, -.03, .015, .045, .075]].map(p => paint(put(ball(p[3], .05, p[4], 10, 8), p[0], p[1], hz + R * .95 + p[2], .35, 0, -p[0] * 5), P.fur, .1))); if (P.ear === 'puff') for (const p of [[0, 0, .05, .15], [.10, -.05, .0, .11], [-.10, -.05, .0, .11], [0, -.12, .0, .10]]) H.push(paint(put(ball(p[3], p[3], p[3], 12, 9), p[0], p[1], hz + R * .85 + p[2]), P.dark, .1)); }
    if (P.bangs) for (let i = 0; i < 7; i++) { const x = (i - 3) * .072; H.push(paint(tube([[x * .8, -.10, hz + R * .93], [x * 1.05, -R * .86, hz + R * .62], [x * 1.15, -R * 1.10, hz + .035 - (i % 2) * .03]], u => .046 * (1 - u * .35), 7), i % 2 ? P.dark : P.fur, .1)); }
    if (gog) H.push(paint(put(put(new THREE.TorusGeometry(R * 1.085, .021, 6, 34, TAU - 1.34), 0, 0, 0, 0, 0, -Math.PI / 2 + .67), 0, 0, hz + .030, -.10, 0, 0, slim > 1 ? slim : 1, 1, 1), '#26313f', .3)); if (wear.includes('visor')) top.push(paint(put(new THREE.TorusGeometry(R * 1.05, .034, 8, 30), 0, 0, hz + .135, -.10, 0, 0, .93, .95, 1.4), '#ffffff', .4), paint(put(ball(.215, .20, .016, 18, 8), 0, -.255, hz + .150, .22), '#ff7fa8', .5)); add(merge(H), this.head); this.top = top.length ? add(merge(top), this.head) : null;      // top: 동물 털모자(07-hats.js)를 쓰면 감추는 것
    const fg = new THREE.SphereGeometry(1, 22, 18, Math.PI / 2 - .92, 1.84, Math.PI / 2 - .86, 1.72), F = (g, z) => { const m = mesh(paint(g, '#ffffff', .2), toyMat({ map: faceTex(), trans: true, depth: false })); m.renderOrder = 2; m.position.z = z; this.head.add(m); return m; };      // 구의 앞쪽 조각에 그림을 붙여 얼굴 쪽(-y)으로 돌린다
    this.face = F(put(put(fg, 0, 0, 0, Math.PI / 2), 0, 0, 0, 0, 0, 0, R * 1.055 * slim, R * 1.0 + (P.patch || P.blaze ? .030 : .004), R * 1.0), hz - .012); this.face.position.y = 0; if (P.bangs) this.face.visible = false;
    this.mouth = F(put(put(new THREE.SphereGeometry(1, 18, 14, Math.PI / 2 - .95, 1.90, Math.PI / 2 - .42, 1.45), 0, 0, 0, Math.PI / 2), 0, 0, 0, 0, 0, 0, .1405, .1525 * (P.snout || 1), .1065), hz - .092); this.mouth.position.y = my; if (P.mask) this.mouth.material.uniforms.uTint.value.setRGB(1.9, 1.7, 1.7); this.setFace(0);
    const E = EAR_AT[P.ear] || EAR_AT.semi; this.ears = [-1, 1].map(s => { const m = add(merge((EARS[P.ear] || EARS.semi)(P, s)), this.head); m.position.set(s * E[0] * slim, E[1], hz + E[2]); m.rotation.y = s * E[3]; m.userData.r = s * E[3]; return m; }); this.earKind = P.ear;
    if (flag && cap) { const f = mesh(paint(new THREE.SphereGeometry(R * 1.088, 14, 10, Math.PI / 2 - .37, .74, Math.PI / 2 - .25, .50), '#ffffff', .4), toyMat({ map: Flags.tex(flag) })), c = Math.cos(.62), n = Math.sin(.62); f.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, -n, c), new THREE.Vector3(0, c, n))); f.position.z = hz; this.head.add(f); }
    // 팔다리와 앞발·뒷발(발가락 셋)
    const toes = (y, z, r) => [-1, 0, 1].map(i => paint(put(ball(r, r * .9, r * 1.15, 8, 6), i * r * 1.45, y, z - Math.abs(i) * r * .35), sock, .1)); this.aK = P.arm || 1; this.lK = .86 * (P.leg || 1);
    this.arm = [-1, 1].map(s => ({ s, up: add(merge([paint(limb(.070, .058, L_UP), P.fur)].concat(suit ? [paint(limb(.077, .067, L_UP * .40), suit, .28)] : [], wear.includes('arms') ? [paint(put(new THREE.TorusGeometry(.085, .042, 10, 20), 0, 0, L_UP * .62), '#ff8a1c', .7), paint(put(new THREE.TorusGeometry(.085, .036, 10, 20), 0, 0, L_UP * .86), '#ffb52e', .7)] : []))), fo: add(merge([paint(limb(.057, .046, L_FO), P.fur), paint(put(ball(.070, .046, .080, 12, 8), 0, 0, L_FO + .045), sock, .1)].concat(toes(-.004, L_FO + .112, .024)))) }));
    this.leg = [-1, 1].map(s => ({ s, th: add(merge([paint(limb(.096, .070, L_TH), P.fur), paint(limb(.105, .093, L_TH * (trunks ? .72 : .5)), hip, .25)])), sh: add(paint(limb(.069, .050, L_SH), P.fur)), ft: add(merge([paint(put(ball(.066, .046, .110, 12, 8), 0, 0, .070), sock, .1), paint(ball(.052), P.fur)].concat(toes(0, .165, .025)))) })); for (const l of this.leg) { l.th.scale.z = l.sh.scale.z = this.lK; }
    for (const L of this.leg) { L.fin = add(merge([paint(put(ball(.095, .018, .19, 12, 8), 0, 0, .21), '#ff3d2e', .5), paint(put(ball(.062, .042, .10, 10, 8), 0, 0, .06), '#ff3d2e', .5)])); L.fin.visible = false; }
    // 오리 튜브(처음 배울 때)
    if (ring) { const y = '#ffd21f'; this.ring = add(merge([paint(put(new THREE.TorusGeometry(.36, .125, 14, 32), 0, 0, 0, Math.PI / 2), y, .5), paint(put(ball(.12, .16, .12), 0, .12, .42), y, .5), paint(put(ball(.135), 0, .31, .45), y, .5), paint(put(ball(.07, .03, .075), 0, .29, .585), '#ff8a1c', .5), paint(put(ball(.022), .075, .355, .55), '#1b2230', .8), paint(put(ball(.022), -.075, .355, .55), '#1b2230', .8), paint(put(ball(.06, .05, .11), 0, .12, -.44, .7), y, .5)]), this.g); }
    this.bub = mesh(paint(ball(1, 1, 1, 26, 18), '#bff4ff', 1), toyMat({ alpha: .28, color: '#bff4ff' })); this.bub.scale.setScalar(1.05); this.bub.visible = false; this.bub.renderOrder = 4; this.g.add(this.bub);
    this.belK = 0; this.fk = 0;
  }
  setFace(i) { if (this.fi === i) return; this.fi = i; this.face.material.uniforms.uRect.value.set(i / FACES, this.gog ? 2 / 3 : 1 / 3, 1 / FACES, 1 / 3); this.mouth.material.uniforms.uRect.value.set(i / FACES, 0, 1 / FACES, 1 / 3); }

  // 숨을 참을 때 부풀어 오르는 볼(처음 쓸 때 만든다)
  puff(on, t) {
    if (!this.puffs) this.puffs = [-1, 1].map(s => { const m = mesh(paint(ball(.125, .115, .120, 16, 12), '#ffb0a4', .25), this.mat); Ink.add(m); m.position.set(s * .185, -.235, .150); this.head.add(m); return m; });
    for (const m of this.puffs) { m.visible = on; m.scale.setScalar(1 + Math.sin(t * 22) * .05); }
  }
  // 어깨·엉덩이 자리에서 손 자리까지 팔을 구부려 놓는다(팔꿈치는 pole 쪽)
  reach(up, fo, S, T, pole, l1, l2, flat) {
    const D = _v1.subVectors(T, S); let d = D.length(); const m = (l1 + l2) * .995; if (d > m) { D.multiplyScalar(m / d); d = m; } if (d < .06) { D.set(0, -.06, 0); d = .06; } const n = _v2.copy(D).divideScalar(d), a = clamp((l1 * l1 + d * d - l2 * l2) / (2 * d), -l1, l1), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    const p = _v3.copy(pole).addScaledVector(n, -pole.dot(n)); if (p.lengthSq() < 1e-6) p.set(0, 1, 0); p.normalize(); const E = _v4.copy(S).addScaledVector(n, a).addScaledVector(p, h), H = _v5.copy(S).add(D);
    aim(up, S, _v6.subVectors(E, S), p); aim(fo, E, _v6.subVectors(H, E), flat || p); return H;
  }
  /* s: 선수 상태(경기 계산의 값과 같은 이름), o: { mode, t(초), dt } */
  pose(s, o) {
    const t = o.t, q = s.q, ph = s.ph, st = o.mode || s.stroke, r = this.root, W = 1 - q; let y = -.10, pitch = 0, roll = 0, yaw = 0, head = [0, 0, 0], chP = 0, peP = 0, face = 0, legs = null, x = 0, z = 0; const A = this._A, P = this._P; this.hop = 0; this.mv = null;
    r.rotation.set(0, 0, 0); r.position.set(0, 0, 0);
    const flutter = (amp, n, sp = .02) => [0, 1].map(k => { const w = TAU * (n * ph + k / 2); return [amp * Math.sin(w) + W * .16, sp + W * .10, Math.max(0, amp * 1.7 * Math.sin(w - 1.1)) + W * .22, 0]; }), dolphin = (amp, n, d = 0) => { const w = TAU * n * ph + d, a = [amp * Math.sin(w), .02, Math.max(0, amp * 1.9 * Math.sin(w - 1.0)), 0]; return [a, a]; };
    const arms = (T, off, poleF) => { for (const k of [0, 1]) { const p = loopAt(ARM[T], ph + (k ? off : 0)), f = this._f; f[0] = p[0]; f[1] = p[1]; f[2] = p[2]; if (W > .55 && (T === 'free' || T === 'back')) { const g = loopAt(ARM.flap, ph * 1 + (k ? .5 : 0)), m = smooth(.55, 1, W) * .7; for (let i = 0; i < 3; i++) f[i] = lerp(f[i], g[i], m); } A[k].set((k ? 1 : -1) * f[0], f[1], f[2]); poleF(P[k], k, ph + (k ? off : 0)); } };
    const sway = W * W;
    if (st === 'free') {
      const u = ph * 2 % 2, br = bump(ph, .56, .96) * (Math.floor(s.cyc || 0) % 2 ? .25 : 1); roll = Math.sin(TAU * ph + .5) * lerp(.62, .5, q) * -1; arms('free', .5, (p, k, f) => { f = ((f % 1) + 1) % 1; const rec = bump(f, .5, 1.02); p.set((k ? 1 : -1) * (1 - rec * .55), .25 + rec, 0); });
      legs = flutter(lerp(.42, .24, q), 3); head = [lerp(.8, .12, smooth(0, .5, q)), 0, br * 1.15 * smooth(.15, .5, q)]; pitch = W * .42 + (this.ring ? .22 : 0); y = -.10 - W * .04 + Math.sin(TAU * ph * 2) * .012; if (q < .2) face = 3;
    } else if (st === 'back') {
      roll = Math.PI + Math.sin(TAU * ph + .5) * .42; arms('back', .5, (p, k, f) => { const pull = bump(f, .02, .52); p.set((k ? 1 : -1) * .5, -pull, -.2); }); legs = flutter(lerp(.38, .24, q), 3); for (const l of legs) { l[0] = -l[0] - W * .1; l[2] = -l[2]; } head = [-W * .5 - .1, 0, 0]; pitch = W * .34; y = -.085; face = W > .8 ? 3 : 0;
    } else if (st === 'breast') {
      const lift = bump(ph, .30, .72), k = 1 - W * .3; arms('breast', 0, (p, i) => p.set((i ? 1 : -1) * .8, .45, -.1)); const f = loopAt(FROG, ph).slice(); legs = [f, f]; pitch = lift * .42 * k + W * .26; chP = lift * .32; head = [lift * .75 + W * .5, 0, 0]; y = -.13 + lift * .13; peP = -lift * .2;
    } else if (st === 'fly') {
      const w = TAU * ph, lift = bump(ph, .38, .92); arms('fly', 0, (p, k, f) => { f = ((f % 1) + 1) % 1; const rec = bump(f, .5, 1.02); p.set((k ? 1 : -1) * .8, .3 + rec, -.2 * rec); }); legs = dolphin(lerp(.42, .36, q), 2, -.6); chP = Math.sin(w - 2.3) * .30 * (.5 + q * .5); peP = Math.sin(w * 2 - 1.2) * .20; head = [lift * .8 + W * .3, 0, 0]; pitch = lift * .16 + W * .30; y = -.12 + lift * .17;
    } else if (st === 'dive') {      // 물속 돌고래 발차기
      const w = TAU * ph * 1.6; for (const k of [0, 1]) { A[k].set((k ? 1 : -1) * -.12, .03, .60); P[k].set(k ? 1 : -1, .5, 0); } legs = dolphin(.42, 1.6, 0); chP = Math.sin(w + 1.6) * .20; peP = Math.sin(w + .6) * .24; y = 0; pitch = Math.sin(w + 2) * .10; head = [.25, 0, 0];
    } else if (st === 'glide') { for (const k of [0, 1]) { A[k].set((k ? 1 : -1) * -.14, .04, .60); P[k].set(k ? 1 : -1, .5, 0); } legs = [[0, .01, 0, 0], [0, .01, 0, 0]]; y = 0; head = [0, 0, 0]; if (s.stroke === 'back') roll = Math.PI; }
    else if (st === 'tuck') { for (const k of [0, 1]) { A[k].set((k ? 1 : -1) * .14, -.30, .06); P[k].set(k ? 1 : -1, .3, .2); } legs = [[1.9, .08, 2.3, 0], [1.9, .08, 2.3, 0]]; head = [-.7, 0, 0]; chP = -.35; peP = -.35; y = 0; }      // 벽에서 앞으로 도는 턴
    else if (st === 'sink') {      // 꼬르륵
      const a = clamp(s.sinkT / .8, 0, 1); pitch = lerp(0, 1.25, a); y = -.1; roll = Math.sin(t * 1.4) * .25; for (const k of [0, 1]) { A[k].set((k ? 1 : -1) * (.34 + Math.sin(t * 2.1 + k) * .06), .1 + Math.sin(t * 1.7 + k * 2) * .08, .42); P[k].set(k ? 1 : -1, -.3, -.4); } legs = [0, 1].map(k => [.25 + Math.sin(t * 1.9 + k * 2) * .18, .14, .5 + Math.sin(t * 1.5 + k) * .2, 0]); head = [-.2 + Math.sin(t * 1.3) * .2, 0, Math.sin(t * 1.1) * .25]; face = 2;
    } else if (st === 'rise') { pitch = 1.0; y = 0; for (const k of [0, 1]) { A[k].set((k ? 1 : -1) * .42, .10, .40 + Math.sin(t * 16 + k * 2) * .06); P[k].set(k ? 1 : -1, 0, -.4); } legs = flutter(.3, 4); head = [.4, 0, 0]; face = 3; }
    else if (st === 'zap') { pitch = .3; y = -.02; const j = () => (Math.random() - .5) * .16; for (const k of [0, 1]) { A[k].set((k ? 1 : -1) * (.46 + j()), .22 + j(), .22 + j()); P[k].set(0, 1, 0); } legs = [0, 1].map(() => [j() * 3, .4, .5 + j() * 3, 0]); face = 2; x = j() * .3; }
    else if (st === 'claw') { pitch = 1.45; y = 0; for (const k of [0, 1]) { A[k].set((k ? 1 : -1) * .40, Math.sin(t * 13 + k * 3) * .3, .20 + Math.cos(t * 11 + k * 2) * .24); P[k].set(k ? 1 : -1, .2, -.3); } legs = [0, 1].map(k => [Math.sin(t * 12 + k * Math.PI) * .7, .1, .5 + Math.sin(t * 9 + k) * .4, 0]); head = [.3, Math.sin(t * 5) * .3, 0]; face = 3; }
    else if (st === 'ride') { pitch = .12; y = .34; for (const k of [0, 1]) { A[k].set((k ? 1 : -1) * .02, -.22, .44); P[k].set(k ? 1 : -1, .2, 0); } legs = flutter(.2, 2, .2); head = [1.0, 0, 0]; face = 1; }
    else if (st === 'mark') {      // 출발대에서 「Take your marks」
      const k0 = o.k ?? 1; pitch = lerp(1.35, -.10, k0); y = 0; for (const k of [0, 1]) { A[k].set((k ? 1 : -1) * .02, lerp(-.10, -.50, k0), lerp(-.50, .06, k0)); P[k].set(k ? 1 : -1, 0, -.5); } legs = [0, 1].map(k => [lerp(.05, 1.72, k0) + (k ? .12 : -.12) * k0, .05, lerp(.05, .62, k0), 0]); head = [lerp(1.35, .5, k0), 0, 0];
    } else if (st === 'air') { const a = clamp(s.t0 / .55, 0, 1); pitch = lerp(.55, -.62, a); for (const k of [0, 1]) { A[k].set((k ? 1 : -1) * -.12, .04, .60); P[k].set(k ? 1 : -1, .5, 0); } legs = [[0, .02, .15 * (1 - a), 0], [0, .02, .15 * (1 - a), 0]]; y = 0; }
    else if (st === 'stand' || st === 'wave' || st === 'win' || st === 'sad') {      // 서 있는 모습(첫 화면·시상대)
      pitch = Math.PI / 2; y = 0; const br = Math.sin(t * 2.2) * .02, e = st === 'win'; this.hop = e ? Math.abs(Math.sin(t * 5 + s.i)) * .16 : 0; for (const k of [0, 1]) { const sd = k ? 1 : -1; if (e) A[k].set(sd * (.30 + Math.sin(t * 10 + k) * .04), -.04, .46); else if (st === 'wave' && k) A[k].set(sd * (.30 + Math.sin(t * 7) * .10), -.10, .42); else if (st === 'sad') A[k].set(sd * .10, -.10, -.50); else A[k].set(sd * .26, -.02, -.44 + br); P[k].set(sd, -.2, -.6); } legs = [0, 1].map(k => [0, .06, e ? Math.max(0, .5 - this.hop * 3) : 0, 0]); head = [Math.PI / 2 - (st === 'sad' ? .5 : .06) - Math.PI / 2, Math.sin(t * .9) * .12, Math.sin(t * 1.3) * .06]; face = e || st === 'wave' ? 1 : st === 'sad' ? 3 : 0; chP = br * .6;
    }
    else if (st === 'sit') { pitch = Math.PI / 2; y = 0; const w = o.talk ? Math.sin(t * 11) : Math.sin(t * 2); for (const k of [0, 1]) { const sd = k ? 1 : -1; if (k) A[k].set(-.02, -.30, .16 + w * .03); else A[k].set(sd * .30, -.16 + w * .06, o.talk ? .30 + w * .10 : -.14); P[k].set(sd, .2, -.6); } legs = [0, 1].map(k => [1.35, .30, .9, 0]); head = [-.04 + (o.talk ? w * .05 : 0), Math.sin(t * 1.1) * .14, Math.sin(t * .8) * .10]; face = o.talk && w > 0 ? 1 : 5; }
    else if (st === 'do') {      // 「Coach says」 놀이의 몸짓: o.id 는 07-moves.js 의 이름, o.T 는 시작하고 지난 시간
      const b = this.mv = Moves.pose(o.id, o.T || 0, o.n || 0, t, s.i, this.earKind, o.loop); pitch = b.pitch; yaw = b.yaw; x = b.x; y = 0; z = b.z; chP = b.chP; peP = b.peP; head = b.head; legs = b.L; face = b.face; this.hop = b.hop; for (const k of [0, 1]) { A[k].set(...b.A[k]); P[k].set(...b.P[k]); }
    }
    // 서툴수록 몸이 흔들린다
    if (['free', 'back', 'breast', 'fly'].includes(st)) { roll += Math.sin(t * 5.3 + s.i) * .22 * sway; yaw = Math.sin(t * 3.1 + s.i * 2) * .16 * sway; x = Math.sin(t * 2.3 + s.i) * .10 * sway; y += Math.sin(t * 4.1) * .03 * sway; if (s.slowT > 0 && s.gulp) face = 3; if (s.combo >= 3) face = 1; if (s.ink > 0 || s.stun > 0) face = 2; }
    if (o.face != null) face = o.face; this.setFace(face); if (face === 8 || this.puffs) this.puff(face === 8, t);
    r.position.set(x, y, z); r.rotation.set(-pitch, yaw, 0, 'YXZ'); if (this.mv && this.mv.lean) r.quaternion.premultiply(_q1.setFromAxisAngle(_Z, this.mv.lean)); this.apply(roll, chP, peP, head, legs, s, st);
  }
  // 발바닥(앉은 자세에서는 엉덩이)이 물건 위(높이 top)에 닿도록 세운다
  ground(top) { this.root.updateMatrix(); let m = 9; for (const l of this.leg) m = Math.min(m, _v1.copy(l.ft.position).applyMatrix4(this.root.matrix).y); if (this.mv) m = Math.min(m, _v1.copy(this.pelvis.position).applyMatrix4(this.root.matrix).y - .11); this.g.position.y = top + (-m + .05) * this.size + this.hop; }
  apply(roll, chP, peP, head, legs, s, st) {
    const R = _q1.setFromAxisAngle(_Z, roll), c = this.chest, dt = .016, bel = this.bel0 + s.gulp * .30; this.belK = ease(this.belK || 1, bel, 5, dt); const B = this.belK;
    c.position.set(0, 0, .22).applyQuaternion(R); c.quaternion.copy(R).multiply(_q2.setFromAxisAngle(_X, -chP)); this.pelvis.position.set(0, Math.sin(-peP) * .06, -.17).applyQuaternion(R); this.pelvis.quaternion.copy(R).multiply(_q2.setFromAxisAngle(_X, peP));
    this.belly.position.set(0, -(B - 1) * .10, .02).applyQuaternion(R); this.belly.quaternion.copy(R); this.belly.scale.set(1 + (B - 1) * .45, B, 1 + (B - 1) * .5);
    this.head.rotation.set(-head[0], head[2], -head[1], 'YXZ');
    const cR = c.quaternion, cp = c.position, pR = this.pelvis.quaternion, pp = this.pelvis.position, up = Math.abs(roll) > 2 ? -1 : 1, mv = this.mv, cosP = mv ? Math.cos(mv.pitch) : 0, sinP = mv ? Math.sin(mv.pitch) : 1;
    for (const k of [0, 1]) {
      const a = this.arm[k], sd = k ? 1 : -1, S = _s1.set(sd * up * .205, .012, .115).applyQuaternion(cR).add(cp), T = _s2.copy(this._A[k]).add(S); const sk = mv ? mv.arm[k] : 1; a.up.scale.z = a.fo.scale.z = sk; this.reach(a.up, a.fo, S, T, this._P[k], L_UP * sk, L_FO * sk, _s3.set(0, 1, 0));
      const l = this.leg[k], g = legs[k], H = _s1.set(sd * up * .092, 0, -.10).applyQuaternion(pR).add(pp), th = g[0], sp = g[1] * sd;
      // 다리는 뒤(-z)로 뻗는다. th 만큼 아래로 굽히고 sp 만큼 벌린 뒤 무릎을 kn 만큼 위로 접는다
      const d1 = _d1.set(Math.sin(sp) * Math.cos(th * .5), -Math.sin(th), -Math.cos(th) * Math.cos(sp)).normalize(), a2 = th - g[2], d2 = _d2.set(Math.sin(sp) * Math.cos(a2) * (g[2] > 1 ? .5 : 1) + g[3] * sd * .22, -Math.sin(a2), -Math.cos(a2) * Math.cos(sp)).normalize();
      aim(l.th, H, d1, _Y); const K = _s2.copy(H).addScaledVector(d1, L_TH * this.lK); aim(l.sh, K, d2, _Y); const F = _s3.copy(K).addScaledVector(d2, L_SH * this.lK), stand = !!mv || st === 'stand' || st === 'wave' || st === 'win' || st === 'sad' || st === 'mark', d3 = _d3.copy(d2); if (mv) mv.sit ? d3.set(sd * .22, -.25, 1) : d3.set(sd * mv.toe, -sinP, cosP); else if (stand) d3.set(sd * .18, -1, st === 'mark' ? .4 : -.05); else d3.x += g[3] * sd * 1.4; aim(l.ft, F, d3.normalize(), mv ? mv.sit ? _Y : _d2.set(0, cosP, sinP) : stand ? _Z : _Y); l.fin.position.copy(l.ft.position); l.fin.quaternion.copy(l.ft.quaternion); l.fin.visible = s.fins > 0; l.ft.visible = !l.fin.visible;
    }
    const T = this.still || U.uT.value, hap = this.fi === 1 ? 1 : .45; this.tail.rotation.set(0, 0, Math.sin(T * (6 + hap * 9) + s.i) * (.22 + hap * .38) * (mv ? mv.wag > 1 ? 1.9 : 1 : 1)); this.ears.forEach((e, i) => { const f = Math.sin(T * (this.earKind === 'flop' || this.earKind === 'puff' ? 5.2 : 3.1) + i * .7 + s.i * 2), d = i ? 1 : -1; e.rotation.y = e.userData.r + d * f * (this.earKind === 'flop' || this.earKind === 'puff' ? .16 : .05) - d * Math.min(.5, s.v ? s.v * .12 : 0) * (this.earKind === 'flop' ? -1 : 0); });
    if (this.ring) { this.ring.visible = ['free', 'back', 'breast', 'fly', 'stand', 'wave'].includes(st); const up = st === 'stand' || st === 'wave'; this.ring.position.set(this.root.position.x, up ? -.06 : .02, up ? 0 : -.06); }
    this.bub.visible = !!s.shield; if (s.shield) { const w = 1.08 + Math.sin(U.uT.value * 5) * .03; this.bub.scale.set(w * .8, w * .8, w * 1.15); }
    this.mat.uniforms.uFlash.value = s.zap > 0 ? (Math.sin(U.uT.value * 60) > 0 ? .85 : .1) : 0; const ink = s.ink > 0 ? .35 : 1; this.mat.uniforms.uTint.value.setRGB(ink, ink, ink + (1 - ink) * .2);
  }
  dispose() { free(this.g); }
}
let _v1, _v2, _v3, _v4, _v5, _v6, _s1, _s2, _s3, _d1, _d2, _d3, _q1, _q2, _X, _Y, _Z, _mA, _a1, _a2, _a3;
function initFigure() {
  const V = () => new THREE.Vector3(); [_v1, _v2, _v3, _v4, _v5, _v6, _s1, _s2, _s3, _d1, _d2, _d3, _a1, _a2, _a3] = Array.from({ length: 15 }, V); _q1 = new THREE.Quaternion(); _q2 = new THREE.Quaternion(); _mA = new THREE.Matrix4(); _X = new THREE.Vector3(1, 0, 0); _Y = new THREE.Vector3(0, 1, 0); _Z = new THREE.Vector3(0, 0, 1);
  Object.assign(Swimmer3.prototype, { _A: [V(), V()], _P: [V(), V()], _f: [0, 0, 0] });
}
// 물체의 +z 를 dir 로, 윗면을 up 쪽으로 돌려 놓는다
function aim(m, pos, dir, up) { m.position.copy(pos); const z = _a1.copy(dir).normalize(), x = _a2.crossVectors(up, z); if (x.lengthSq() < 1e-6) x.set(1, 0, 0); x.normalize(); const y = _a3.crossVectors(z, x); _mA.makeBasis(x, y, z); m.quaternion.setFromRotationMatrix(_mA); }
