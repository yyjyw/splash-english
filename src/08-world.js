/* ===== 수영장(3D) =====
   물·바닥·레인 줄·관중석·하늘을 만든다. 대회마다 장소(VENUES)의 빛과 색이 다르다.
   좌표: z = 0(출발) → 50(반대쪽 벽), x = 레인, y = 0 이 물 높이 */
const HALF_X = LANES * LANE_W / 2, DEPTH = 2.1;
const laneX = i => (LANES / 2 - 0.5 - i) * LANE_W;      // 0번 레인이 화면 왼쪽

const VENUES = {
  town: { sky: ['#1f97ee', '#6fcdfb', '#e4f8ff'], sun: [0.42, 0.72, 0.55], shade: '#86a9e8', light: '#fffdf2', glow: '#ffffff', water: '#14bfdc', deep: '#0a66b4', fog: '#c9f0ff', deck: '#eccf9f', seat: ['#ff6b5e', '#ffd21f', '#24b4e8'], crowd: 0.42, palms: true, beach: true, clouds: 9, banner: ['#ff5a4e', '#ffffff'] },
  arena: { sky: ['#27468f', '#5f8fdd', '#cfe6ff'], sun: [0.25, 0.9, 0.2], shade: '#7d95d6', light: '#ffffff', glow: '#eaf6ff', water: '#12b4e6', deep: '#0b52ad', fog: '#a9ccf5', deck: '#dfe9f5', seat: ['#2563d8', '#ffffff', '#ff5a4e'], crowd: 0.85, roof: true, banner: ['#1d4fd8', '#ffffff'] },
  sunset: { sky: ['#5b3fa8', '#ff7f6b', '#ffd98a'], sun: [-0.55, 0.36, 0.72], shade: '#9a7bd0', light: '#ffe9c8', glow: '#ffc98a', water: '#1aa7c9', deep: '#23469e', fog: '#ffb58f', deck: '#ffd9b0', seat: ['#ff7f50', '#8a45d6', '#ffd21f'], crowd: 0.9, palms: true, lamps: true, clouds: 7, banner: ['#8a45d6', '#ffd21f'] },
  night: { sky: ['#060b2b', '#17256e', '#3a56c9'], sun: [0.3, 0.85, 0.3], shade: '#5b6fc4', light: '#f4f8ff', glow: '#9fdcff', water: '#0fc6ee', deep: '#0a3f9e', fog: '#24358f', deck: '#8ea3e0', seat: ['#2c46c9', '#16b8d8', '#ff4d6d'], crowd: 1, beams: true, stars: true, lamps: true, lit: 0.35, banner: ['#ff4d6d', '#ffffff'] },
  final: { sky: ['#1a0640', '#5b1fa6', '#ff5fa2'], sun: [0.2, 0.9, -0.25], shade: '#7a63cf', light: '#fff6e0', glow: '#ffd98a', water: '#13c4e6', deep: '#2b2f9e', fog: '#4a2190', deck: '#b79be8', seat: ['#ffcc33', '#8a45d6', '#ff5fa2'], crowd: 1, beams: true, stars: true, lamps: true, lit: 0.4, gold: true, banner: ['#ffcc33', '#5b1fa6'] }
};

const WAVE_GLSL = `float wav(vec2 p, float t) { return .030 * sin(p.x * 1.7 + t * 1.9) + .024 * sin(p.y * 1.3 - t * 1.5 + p.x * .7) + .014 * sin((p.x + p.y) * 2.4 + t * 2.6); }`;

const World = {
  tex: null,
  // 물결 법선(rg)·거품 무늬(b)·햇빛 그물(a) 을 한 장에 구운 이어지는 무늬
  makeTex() {
    if (this.tex) return this.tex; const N = 256, d = new Uint8Array(N * N * 4), H = new Float32Array(N * N), wr = v => ((v % N) + N) % N;
    let sd = 77; const r = () => { sd = (sd * 1103515245 + 12345) & 0x7fffffff; return sd / 0x7fffffff; };
    const grid = (c, fn) => { const G = Array.from({ length: c * c }, r); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N * c, v = y / N * c, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, sa = a * a * (3 - 2 * a), sb = b * b * (3 - 2 * b), g = (p, q) => G[((q % c) + c) % c * c + ((p % c) + c) % c]; fn(y * N + x, lerp(lerp(g(i, j), g(i + 1, j), sa), lerp(g(i, j + 1), g(i + 1, j + 1), sa), sb)); } };
    grid(6, (k, v) => { H[k] += v; }); grid(13, (k, v) => { H[k] += v * 0.5; }); grid(27, (k, v) => { H[k] += v * 0.22; });
    const F = new Float32Array(N * N); grid(16, (k, v) => { F[k] += v * 0.6; }); grid(40, (k, v) => { F[k] += v * 0.4; });
    const C = 7, P = Array.from({ length: C * C }, (_, i) => [(i % C + 0.15 + r() * 0.7), (Math.floor(i / C) + 0.15 + r() * 0.7)]);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const k = y * N + x, sx = H[y * N + wr(x + 1)] - H[y * N + wr(x - 1)], sy = H[wr(y + 1) * N + x] - H[wr(y - 1) * N + x], u = x / N * C, v = y / N * C, i = Math.floor(u), j = Math.floor(v); let a = 9, b = 9;
      for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { const ci = ((i + p) % C + C) % C, cj = ((j + q) % C + C) % C, w = P[cj * C + ci], e = Math.hypot(w[0] - ci + i + p - u, w[1] - cj + j + q - v); if (e < a) { b = a; a = e; } else if (e < b) b = e; }
      d[k * 4] = clamp(128 + sx * 900, 0, 255); d[k * 4 + 1] = clamp(128 + sy * 900, 0, 255); d[k * 4 + 2] = F[k] * 255; d[k * 4 + 3] = Math.pow(clamp(1 - (b - a) * 2.1, 0, 1), 3) * 255;
    }
    const t = this.tex = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
  },

  build(venue, meet) {
    const V = this.V = VENUES[venue], S = new THREE.Scene(), dry = this.dry = new THREE.Group(), C = h => new THREE.Color(h); this.scene = S; this.venue = venue; S.add(dry);
    this.light();
    this.under = new THREE.Group(); S.add(this.under); this.under.visible = false;
    this.sky(V, dry); this.basin(V, S); this.water(V, S); this.ropes(S); this.deck(V, dry, meet); this.stands(V, dry); this.rays();
    return S;
  },

  // 장소의 빛과 물빛(바다에 다녀온 뒤에도 되돌린다)
  light() { const V = this.V; if (!V) return; U.uSun.value.set(...V.sun).normalize(); for (const [u, k] of [['uShade', 'shade'], ['uLight', 'light'], ['uSky', 'glow'], ['uWater', 'water'], ['uDeep', 'deep'], ['uFog', 'fog']]) U[u].value.set(V[k]); U.uFogK.value.set(this.venue === 'arena' ? 70 : 60, 190); U.uMurk.value = .085; },

  /* 하늘: 세로 물감 + 해무리 + 구름·별·조명 */
  sky(V, G) {
    const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { a: { value: new THREE.Color(V.sky[0]) }, b: { value: new THREE.Color(V.sky[1]) }, c: { value: new THREE.Color(V.sky[2]) }, s: U.uSun, st: { value: V.stars ? 1 : 0 }, g: { value: new THREE.Color(V.glow) } }, vertexShader: 'varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec3 d; uniform vec3 a, b, c, s, g; uniform float st; float h(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      void main() { vec3 n = normalize(d); float y = clamp(n.y, 0., 1.); vec3 k = mix(c, b, smoothstep(.0, .28, y)); k = mix(k, a, smoothstep(.2, .85, y)); float q = max(dot(n, s), 0.); if (st < .5) k += g * (pow(q, 220.) * .9 + pow(q, 14.) * .16);
      else { vec2 u = vec2(atan(n.z, n.x) * 40., n.y * 60.), i = floor(u), f = fract(u) - .5; float r = h(i); k += step(.93, r) * smoothstep(.16, .0, length(f)) * vec3(.9, .95, 1.) * smoothstep(.05, .3, y); } gl_FragColor = vec4(k, 1.); }` });
    const dome = mesh(new THREE.SphereGeometry(240, 32, 20), m); dome.position.z = 25; dome.renderOrder = -10; G.add(dome); this.dome = dome;
    if (V.clouds) { const L = [], r = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(91); for (let i = 0; i < V.clouds; i++) { const a = i / V.clouds * TAU + r() * .4, R = 120 + r() * 50, x = Math.cos(a) * R, z = 25 + Math.sin(a) * R, y = 34 + r() * 34, k = 7 + r() * 7; for (let j = 0; j < 6; j++) L.push(paint(put(ball(1, .72, 1, 12, 8), x + (j - 2.5) * k * .62 * -Math.sin(a), y + Math.sin(j * 1.9) * k * .12 + (j === 2 || j === 3 ? k * .28 : 0), z + (j - 2.5) * k * .62 * Math.cos(a), 0, 0, 0, k * (.5 + r() * .22)), '#ffffff', 0)); } const c = mesh(merge(L), toyMat({ glow: .55 })); c.material.uniforms.uFogK = { value: new THREE.Vector2(500, 900) }; G.add(c); this.clouds = c; } else this.clouds = null;
    // 밤 경기장의 빛줄기
    if (V.beams) { const L = []; for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) { const g = new THREE.CylinderGeometry(.5, 5.5, 60, 14, 1, true); put(g, 0, -30, 0); put(g, sx * 27, 25, 2 + i * 15, 0, 0, sx * -.72); L.push(paint(g, i % 2 ? '#ffffff' : V.glow)); } const b = mesh(merge(L), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: 'attribute vec3 color; varying vec3 c; varying vec3 n, p; void main() { c = color; n = normalMatrix * normal; vec4 m = modelViewMatrix * vec4(position, 1.); p = m.xyz; gl_Position = projectionMatrix * m; }', fragmentShader: 'varying vec3 c, n, p; void main() { float e = abs(dot(normalize(n), normalize(p))); gl_FragColor = vec4(c, pow(e, 2.2) * .085); }' })); b.renderOrder = 6; G.add(b); }
  },

  /* 바닥과 벽: 타일·레인 표시선·햇빛 그물·선수 그림자 */
  basin(V, S) {
    const T = this.makeTex(), u = Object.assign({}, U, { uN: { value: T }, uS: { value: this.sw = Array.from({ length: LANES }, () => new THREE.Vector4(0, -99, 1, 0)) }, uLit: { value: V.lit || 0 }, uHX: { value: HALF_X } }); this.shared = u;
    const vs = 'varying vec3 vP, vN; void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }';
    const fs = LIGHT_GLSL + `uniform sampler2D uN; uniform vec4 uS[${LANES}]; uniform float uLit, uHX; varying vec3 vP, vN;
    float grid(vec2 p, float s, float w) { vec2 a = abs(fract(p / s) - .5) * s, f = fwidth(p) * .7; vec2 l = smoothstep(vec2(s * .5 - w) - f, vec2(s * .5 - w) + f, a); return max(l.x, l.y) * (1. - smoothstep(.15, .6, max(f.x, f.y) / s * 2.)); }
    void main() {
      vec3 V = cameraPosition - vP; vec2 p = vP.xz; float dep = max(0., -vP.y);
      if (uUnder < .5) { vec2 s = vP.xz + V.xz * (dep / max(V.y, .2)); vec2 n = (texture2D(uN, s * .11 + uT * .021).rg + texture2D(uN, s * .23 - uT * .034).rg - 1.); p += n * dep * .55; }
      vec3 c; float flo = step(.5, vN.y); vec2 q = flo > .5 ? p : (abs(vN.x) > .5 ? vec2(vP.z + (p.y - vP.z), vP.y) : vec2(p.x, vP.y));
      c = mix(vec3(.62, .93, .97), vec3(1.), .25); c = mix(c, c * vec3(.62, .84, .93), grid(q, .5, .018));
      if (flo > .5) { float lx = mod(p.x + uHX, ${LANE_W.toFixed(2)}) - ${(LANE_W / 2).toFixed(3)}, a = fwidth(p.x) + .012, L = (1. - smoothstep(.13 - a, .13 + a, abs(lx))) * step(2., p.y) * step(p.y, 48.); float e = min(abs(p.y - 2.), abs(p.y - 48.)); L = max(L, (1. - smoothstep(.13, .15, e)) * (1. - smoothstep(.5, .52, abs(lx)))); c = mix(c, vec3(.05, .13, .36), L * .88); }
      else if (abs(vN.z) > .5) { float lx = mod(p.x + uHX, ${LANE_W.toFixed(2)}) - ${(LANE_W / 2).toFixed(3)}; float L = max(step(abs(lx), .13) * step(vP.y, -.35), step(abs(lx), .5) * step(abs(vP.y + .5), .13)); c = mix(c, vec3(.05, .13, .36), L * .88); }
      float k1 = texture2D(uN, p * .115 + vec2(uT * .017, uT * .011)).a, k2 = texture2D(uN, p * .135 - vec2(uT * .013, uT * .019) + .37).a; float ca = min(k1, k2) * 1.9 + k1 * k2 * .8;
      vec2 so = uSun.xz / uSun.y * dep * .45; float sh = 0.; for (int i = 0; i < ${LANES}; i++) { vec2 sd = p - uS[i].xy - so; sh = max(sh, exp(-(sd.x * sd.x * 5. + sd.y * sd.y * 1.4))); } sh *= flo;
      c *= 1. - sh * .42; c += ca * (.42 + uLit * .5) * (1. - sh) * mix(vec3(1.), uLight, .5) * (flo > .5 ? 1. : .6);
      if (uUnder < .5) { c = mix(c * mix(uWater * 1.25, vec3(1.), .22), uWater, .22 + dep * .10); c = mix(c, uDeep, smoothstep(10., 60., length(V)) * .28); c += uWater * uLit * .28; if (vP.y > -.02) c = mix(vec3(.95, .98, 1.), vec3(.1, .45, .9), step(.5, fract(vP.x * 2. + vP.z * 2.)) * .0); }
      else c *= vec3(.62, .9, 1.); gl_FragColor = vec4(uUnder < .5 ? c : wetFog(c, vP), 1.); }`;
    const m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: vs, fragmentShader: fs, side: THREE.DoubleSide }), w = HALF_X * 2, L = [];
    L.push(put(new THREE.PlaneGeometry(w, POOL), 0, -DEPTH, POOL / 2, -Math.PI / 2)); for (const s of [-1, 1]) L.push(put(new THREE.PlaneGeometry(POOL, DEPTH + .3), s * HALF_X, -DEPTH / 2 + .15, POOL / 2, 0, -s * Math.PI / 2)); L.push(put(new THREE.PlaneGeometry(w, DEPTH + .3), 0, -DEPTH / 2 + .15, POOL, 0, Math.PI)); L.push(put(new THREE.PlaneGeometry(w, DEPTH + .3), 0, -DEPTH / 2 + .15, 0));
    S.add(mesh(merge(L), m));
  },

  /* 물: 하늘 비침·반짝임·선수 뒤로 이어지는 물거품과 물결 */
  water(V, S) {
    const u = Object.assign({}, this.shared, { uA: { value: new THREE.Color(V.sky[1]) }, uB: { value: new THREE.Color(V.sky[2]) }, uV: { value: this.spd = new Float32Array(LANES) }, uR: { value: this.rip = Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 9, 0)) } });
    const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: WAVE_GLSL + ' uniform float uT; varying vec3 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.); w.y += wav(w.xz, uT); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: LIGHT_GLSL + `uniform sampler2D uN; uniform vec4 uS[${LANES}], uR[6]; uniform float uV[${LANES}], uLit, uHX; uniform vec3 uA, uB; varying vec3 vP;
      void main() {
        vec2 p = vP.xz; vec2 a = texture2D(uN, p * .10 + vec2(uT * .020, uT * .013)).rg - .5, b = texture2D(uN, p * .27 - vec2(uT * .031, -uT * .022)).rg - .5; vec2 sl = a * .55 + b * .42;
        float fo = 0., nz = texture2D(uN, p * .55 + uT * .03).b, nz2 = texture2D(uN, p * 1.7 - uT * .05).b;
        int li = int(clamp(floor((uHX - p.x) / ${LANE_W.toFixed(2)}), 0., ${(LANES - 1).toFixed(1)})); vec4 w = vec4(0., -99., 1., 0.); float sp = 0.; for (int i = 0; i < ${LANES}; i++) if (i == li) { w = uS[i]; sp = uV[i]; }
        if (w.w > .01) { float d = (w.y - p.y) * w.z - .45, l = abs(p.x - w.x), k = clamp(sp / 1.6, .2, 1.6);      // d: 선수 뒤로 얼마나 떨어졌나
          float wid = .26 + clamp(d, 0., 9.) * .075, tr = smoothstep(-.5, .4, d) * exp(-max(d, 0.) * .26 / k) * (1. - smoothstep(wid * .5, wid, l));
          fo += tr * w.w * (.45 + 1.1 * smoothstep(.30, .72, nz * .6 + nz2 * .5)); float ar = abs(l - .25 - max(d, 0.) * .30); float v = exp(-ar * ar * 26.) * smoothstep(-.6, .3, d) * exp(-max(d, 0.) * .22) * w.w; fo += v * .55 * nz2; sl.x += v * sign(p.x - w.x) * .5; sl += vec2(0., sin(d * 5. - uT * 3.)) * tr * .25; }
        for (int i = 0; i < 6; i++) { vec4 r = uR[i]; if (r.z < 2.4) { vec2 q = p - r.xy; float e = length(q), R = r.z * 1.7, z = exp(-pow((e - R) * 3.2, 2.)) * (1. - r.z / 2.4) * r.w; sl += q / max(e, .01) * z * .9; fo += z * .55 * nz2 + exp(-e * e * 2.2) * max(0., 1. - r.z * 1.1) * r.w * (.4 + nz2); } }
        float edge = min(uHX - abs(p.x), min(p.y, ${POOL.toFixed(1)} - p.y)); fo += smoothstep(.22, .0, edge) * (.25 + .5 * nz2);
        vec3 N = normalize(vec3(-sl.x, 1., -sl.y)), V = normalize(cameraPosition - vP);
        if (uUnder > .5) { float g = smoothstep(.25, .9, texture2D(uN, p * .12 + sl * .3 + uT * .02).a + texture2D(uN, p * .17 - uT * .015).a * .6); vec3 c = mix(uWater, vec3(1.), .28 + g * .6); c = mix(c, vec3(.92, .98, 1.), clamp(fo, 0., 1.) * .6); gl_FragColor = vec4(wetFog(c, vP), .94); return; }
        float f = .03 + .97 * pow(1. - max(dot(N, V), 0.), 4.6); vec3 R = reflect(-V, N); vec3 sky = mix(uB, uA, smoothstep(.0, .5, R.y)); float s = pow(max(dot(R, uSun), 0.), 180.) * 1.6 + pow(max(dot(R, uSun), 0.), 24.) * .16;
        float al = clamp(f * .92 + .10, 0., .9); vec3 c = mix(uWater, sky, clamp(f * 1.5, 0., 1.)); c += s * uLight; al = min(1., al + s); fo = clamp(fo, 0., 1.); c = mix(c, vec3(.96, .995, 1.), fo); al = mix(al, .94, fo); float D = length(cameraPosition - vP); c = mix(c, uFog, smoothstep(uFogK.x, uFogK.y, D)); gl_FragColor = vec4(c, al); }` });
    const g = put(new THREE.PlaneGeometry(HALF_X * 2, POOL, 46, 150), 0, 0, POOL / 2, -Math.PI / 2), w = mesh(g, m); w.renderOrder = 3; S.add(w); this.surface = w; this.ripI = 0;
  },
  ripple(x, z, k = 1) { const r = this.rip[this.ripI = (this.ripI + 1) % 6]; r.set(x, z, 0, k); },
  waveAt(x, z, t) { return .030 * Math.sin(x * 1.7 + t * 1.9) + .024 * Math.sin(z * 1.3 - t * 1.5 + x * .7) + .014 * Math.sin((x + z) * 2.4 + t * 2.6); },

  /* 레인 줄: 색 구슬이 물결에 따라 흔들린다 */
  ropes(S) {
    const n = Math.floor(POOL / .34), R = LANES + 1, g = paint(put(new THREE.CylinderGeometry(.085, .085, .25, 9), 0, 0, 0, Math.PI / 2), '#ffffff', .45), m = toyMat(); m.vertexShader = m.vertexShader.replace('void main() {', WAVE_GLSL + ' void main() {').replace('vP = w.xyz;', 'w.y += wav(w.xz, uT); vP = w.xyz;');
    const I = new THREE.InstancedMesh(g, m, n * R), M = new THREE.Matrix4(), c = new THREE.Color(); I.frustumCulled = false; let k = 0;
    for (let r = 0; r < R; r++) { const x = HALF_X - r * LANE_W - (r === 0 ? .06 : r === R - 1 ? -.06 : 0), mid = r > 1 && r < R - 2; for (let i = 0; i < n; i++) { const z = .2 + i * .34, end = z < 5 || z > 45, f = Math.floor(i / 5) % 2; c.set(end ? '#ff4b3e' : mid ? (f ? '#ffd21f' : '#ff5a4e') : (f ? '#ffffff' : '#1f7bff')); M.setPosition(x, .035, z); I.setMatrixAt(k, M); I.setColorAt(k++, c); } }
    S.add(I); this.ropeMesh = I;
  },

  /* 둘레 바닥·출발대·삼각 깃발·전광판 */
  deck(V, G, meet) {
    const L = [], w = HALF_X, y = .22, D = V.deck, add = (g, c, gl) => L.push(paint(g, c, gl)), box = (x, yy, z, sx, sy, sz, c, gl) => add(put(new THREE.BoxGeometry(1, 1, 1), x, yy, z, 0, 0, 0, sx, sy, sz), c, gl);
    for (const s of [-1, 1]) { box(s * (w + 4.4), y - .3, POOL / 2, 8, .6, POOL + 26, D, .25); box(s * (w + .22), y - .02, POOL / 2, .44, .66, POOL + .9, '#ffffff', .4); box(s * (w + .52), y + .005, POOL / 2, .14, .62, POOL + 1.5, V.seat[2], .4); }
    box(0, y - .3, -6.6, w * 2, .6, 12.4, D, .25); box(0, y - .3, POOL + 6.6, w * 2, .6, 12.4, D, .25); box(0, y - .02, -.22, w * 2, .66, .44, '#ffffff', .4); box(0, y - .02, POOL + .22, w * 2, .66, .44, '#ffffff', .4);
    for (let i = 0; i < LANES; i++) for (const e of [0, 1]) { const x = laneX(i), z = e ? POOL + .72 : -.72, s = e ? 1 : -1, c = CAPS[i % 6][1]; add(put(new THREE.BoxGeometry(.8, .1, .9), x, .74, z, s * .1), '#ffffff', .4); add(put(new THREE.BoxGeometry(.72, .5, .5), x, .45, z + s * .06), c, .4); add(put(new THREE.BoxGeometry(.72, .03, .82), x, .80, z, s * .1), '#2b3a55', .1); }
    G.add(this.deckMesh = mesh(merge(L), toyMat()));
    for (let i = 0; i < LANES; i++) { const m = mesh(paint(new THREE.PlaneGeometry(.42, .42), '#ffffff'), toyMat({ map: this.num(i + 1), trans: true })); m.position.set(laneX(i), .47, -.72 - .32); m.rotation.y = Math.PI; G.add(m); const q = m.clone(); q.position.set(laneX(i), .47, POOL + .72 - .20); q.rotation.y = Math.PI; G.add(q); }
    // 배영 깃발: 벽에서 5 m
    const F = []; for (const z of [5, 45]) { for (const s of [-1, 1]) { F.push(paint(put(new THREE.CylinderGeometry(.05, .05, 3.6, 8), s * (w + .5), 2.0, z), '#ffffff', .4)); } const n = 26; for (let i = 0; i < n; i++) { const x = -w - .3 + (i + .5) * (w * 2 + .6) / n, sag = 3.62 - .30 * (1 - Math.pow(x / w, 2)), t = new THREE.BufferGeometry(); t.setAttribute('position', new THREE.Float32BufferAttribute([x - .2, sag, z, x + .2, sag, z, x, sag - .42, z], 3)); t.setAttribute('normal', new THREE.Float32BufferAttribute([0, .3, -1, 0, .3, -1, 0, .3, -1], 3)); t.setAttribute('uv', new THREE.Float32BufferAttribute(6, 2)); t.setIndex([0, 1, 2]); F.push(paint(t, ['#ff5a4e', '#ffd21f', '#1d9bff', '#ffffff'][i % 4])); } }
    G.add(this.flags = mesh(merge(F), toyMat({ side: THREE.DoubleSide })));
    // 맞은편 전광판
    this.boardC = document.createElement('canvas'); this.boardC.width = 1024; this.boardC.height = 384; this.boardT = new THREE.CanvasTexture(this.boardC); this.boardT.anisotropy = 4;
    const bd = new THREE.Group(), bw = 15, bh = bw * 384 / 1024; bd.add(mesh(merge([paint(put(new THREE.BoxGeometry(bw + .8, bh + .8, .5), 0, 0, 0), '#22304d', .3), paint(put(new THREE.BoxGeometry(.5, 5, .4), -5, -bh / 2 - 2.4, 0), '#8fa0bd', .3), paint(put(new THREE.BoxGeometry(.5, 5, .4), 5, -bh / 2 - 2.4, 0), '#8fa0bd', .3)]), toyMat()));
    for (const s of [1, -1]) { const p = mesh(paint(new THREE.PlaneGeometry(bw, bh), '#ffffff'), toyMat({ map: this.boardT, glow: .92 })); p.position.z = s * .27; if (s < 0) p.rotation.y = Math.PI; bd.add(p); }
    bd.position.set(0, 7.4, POOL + 13.5); G.add(bd); const b2 = bd.clone(); b2.position.set(0, 7.4, -13.5); G.add(b2); this.signs = [bd, b2]; this.hello(meet);
  },
  // 전광판의 첫 화면: 대회 이름과 거리, 대회가 아니면 수영학교 이름
  hello(meet) { this.board(meet ? { title: meet.en, sub: `${meet.dist} m${meet.medley ? ' Medley' : ''}` } : { title: 'Splash English', sub: "Coach Bean's Swim School" }); },
  num(n) { return this['n' + n] || (this['n' + n] = canvasTex(128, 128, g => { g.fillStyle = '#fff'; g.font = '700 108px Fredoka, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 64, 70); })); },
  board({ title, sub, rows }) {
    const c = this.boardC, g = c.getContext('2d'), W = c.width, H = c.height, V = this.V; g.fillStyle = '#0b1c46'; g.fillRect(0, 0, W, H); g.fillStyle = V.banner[0]; g.fillRect(0, 0, W, 18); g.fillRect(0, H - 18, W, 18); g.textAlign = 'center'; g.textBaseline = 'middle';
    if (!rows) { let s = 118; do { g.font = `700 ${s}px Fredoka, sans-serif`; s -= 6; } while (g.measureText(title).width > W - 80 && s > 40); g.fillStyle = '#ffe14d'; g.fillText(title, W / 2, H * .42); g.font = '600 64px Fredoka, sans-serif'; g.fillStyle = '#fff'; g.fillText(sub, W / 2, H * .74); }
    else { g.font = '600 54px Fredoka, sans-serif'; g.fillStyle = '#ffe14d'; g.fillText(title, W / 2, 56); rows.slice(0, 6).forEach((r, i) => { const x = i % 2 ? W * .54 : W * .05, y = 136 + Math.floor(i / 2) * 84; g.textAlign = 'left'; g.fillStyle = i === 0 ? '#ffe14d' : '#fff'; g.font = '700 54px Fredoka, sans-serif'; g.fillText(i + 1, x, y); g.font = '600 50px Fredoka, sans-serif'; g.fillText(r, x + 56, y); }); }
    this.boardT.needsUpdate = true;
  },

  /* 관중석·관중·나무 */
  stands(V, G) {
    const L = [], X0 = HALF_X + 6.4, rows = 6, n = 44, seats = []; const add = (g, c, gl) => L.push(paint(g, c, gl)), r = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(4242);
    for (const s of [-1, 1]) { add(put(new THREE.BoxGeometry(.3, 1.5, 58), s * (X0 - .3), 1.1, 25), V.banner[0], .3); add(put(new THREE.BoxGeometry(.34, .16, 58), s * (X0 - .3), 1.92, 25), '#ffffff', .4);
      for (let i = 0; i < rows; i++) { const h = 1.1 + i * .72; add(put(new THREE.BoxGeometry(1.1, h, 58), s * (X0 + .55 + i * 1.1), h / 2, 25), i % 2 ? '#e8eef8' : '#d6dfee', .1); for (let k = 0; k < n; k++) seats.push([s * (X0 + .62 + i * 1.1), h, -2.6 + k * 1.28 + (i % 2) * .5, s]); }
      add(put(new THREE.BoxGeometry(.5, 6.4, 58), s * (X0 + rows * 1.1 + .3), 3.2, 25), V.seat[0], .1); }
    for (const e of [0, 1]) add(put(new THREE.BoxGeometry(HALF_X * 2 + 34, 3.4, .6), 0, 1.7, e ? POOL + 14.6 : -14.6), V.seat[2], .1);
    if (V.roof) { for (let i = 0; i < 8; i++) { const z = -8 + i * 9.4; add(put(new THREE.BoxGeometry(48, .5, .5), 0, 15.5, z), '#e9f1fb', .3); add(put(new THREE.BoxGeometry(48, .3, .3), 0, 14.3, z), '#c5d5ec', .3); for (let k = 0; k < 13; k++) add(put(new THREE.BoxGeometry(.14, 1.2, .14), -22 + k * 3.7, 14.9, z, 0, 0, k % 2 ? .6 : -.6), '#c5d5ec', .3); } add(put(new THREE.BoxGeometry(56, .4, 92), 0, 17.4, 25), '#7f9fd8', .1); for (const s of [-1, 1]) add(put(new THREE.BoxGeometry(.6, 13, 92), s * 24, 11, 25), '#9cbce8', .1); for (const z of [-20, 70]) add(put(new THREE.BoxGeometry(50, 16, .6), 0, 9.4, z), '#9cbce8', .1); }
    if (V.palms) for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const x = s * (X0 + rows * 1.1 + 4 + r() * 6), z = -8 + i * 13 + r() * 4, h = 8 + r() * 4; add(put(new THREE.CylinderGeometry(.22, .38, h, 8), x, h / 2, z, 0, 0, s * .05), '#b9834f'); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + r(), g = put(ball(.38, .10, 1.7, 8, 6), 0, 0, 1.45, .42); put(g, x - s * h * .025, h + .1, z, 0, a); add(g, k % 2 ? '#2fae5f' : '#46c96f', .2); } for (let k = 0; k < 3; k++) add(put(ball(.22, .22, .22, 8, 6), x + Math.cos(k * 2) * .3, h - .15, z + Math.sin(k * 2) * .3), '#8a5a34', .2); }
    if (V.beach) {
      const top = (x, z, c) => { add(put(new THREE.CylinderGeometry(.05, .05, 2.7, 8), x, 1.5, z), '#ffffff', .4); for (let i = 0; i < 8; i++) { const g = new THREE.ConeGeometry(1.35, .55, 4, 1, true, i * TAU / 8, TAU / 8); add(put(g, x, 2.85, z), i % 2 ? '#ffffff' : c, .2); } add(put(ball(.09), x, 3.16, z), c, .4); }, bed = (x, z, c, ry) => { const g = [put(new THREE.BoxGeometry(.75, .10, 1.35), 0, .38, .25), put(new THREE.BoxGeometry(.75, .10, .85), 0, .62, -.72, .75)], f = [[-.3, .8], [.3, .8], [-.3, -.4], [.3, -.4]].map(p => put(new THREE.CylinderGeometry(.03, .03, .38, 6), p[0], .19, p[1])); for (const q of g) add(put(q, x, .22, z, 0, ry), c, .2); for (const q of f) add(put(q, x, .22, z, 0, ry), '#ffffff', .3); };
      const cs = ['#ff5a4e', '#1d9bff', '#ffb52e', '#23c28e', '#ff7fc0', '#8a45d6']; for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const x = s * (HALF_X + 4.6), z = 4 + i * 8.6; top(x, z, cs[(i + (s > 0 ? 3 : 0)) % 6]); bed(x - s * .1, z + 1.35, cs[(i + 1) % 6], -s * Math.PI / 2); bed(x - s * .1, z - 1.35, cs[(i + 4) % 6], -s * Math.PI / 2); }
      // 출발 쪽 뒤의 매점과 튜브 걸이
      const S = (x, y, z, a, b, c, k) => add(put(new THREE.BoxGeometry(a, b, c), x, y, z), k, .2); S(-4.6, 1.5, -10.6, 4.4, 2.6, 2.4, '#fff3d6'); S(-4.6, 1.25, -9.3, 4.0, .14, .7, '#d99a5b'); S(-4.6, 2.05, -9.38, 3.6, 1.3, .06, '#7ed0f5'); for (let i = 0; i < 8; i++) add(put(new THREE.BoxGeometry(.58, .08, 1.5), -4.6 - 2.05 + i * .586, 3.0, -9.1, .42), i % 2 ? '#ffffff' : '#ff5a4e', .2);
      S(4.4, 1.6, -10.6, 3.8, .12, .12, '#c98a52'); for (const k of [-1.8, 1.8]) S(4.4 + k, .95, -10.6, .12, 1.4, .12, '#c98a52'); [['#ffd21f', '#ff8a1c'], ['#ff7fc0', '#ffffff'], ['#35c98a', '#ffffff']].forEach((c, i) => { for (let k = 0; k < 8; k++) add(put(new THREE.TorusGeometry(.42, .13, 10, 6, TAU / 8), 4.4 + (i - 1) * 1.15, 1.1, -10.45, 0, 0, k * TAU / 8), c[k % 2], .5); });
    }
    if (V.lamps) for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const x = s * (X0 + rows * 1.1 + 1.6), z = 2 + i * 15; add(put(new THREE.CylinderGeometry(.18, .26, 19, 8), x, 9.5, z), '#d9e2f5', .4); add(put(new THREE.BoxGeometry(.7, 1.6, 3.4), x - s * .3, 19.4, z, 0, 0, s * .4), '#ffffff', .6); }
    G.add(mesh(merge(L), toyMat()));
    if (V.lamps) { const Q = []; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (let k = 0; k < 8; k++) Q.push(paint(put(ball(.26, .26, .26, 8, 6), s * (X0 + rows * 1.1 + .85), 19.0 + (k % 2) * .7, .7 + i * 15 + Math.floor(k / 2) * .85), '#fffbe6')); const m = mesh(merge(Q), toyMat({ glow: 1 })); G.add(m); }
    // 관중: 몸과 머리를 한꺼번에 그린다(많으니 한 마리는 350 삼각형쯤으로 가볍게). 신나면 셰이더 안에서 통통 뛴다
    const sit = seats.filter(() => r() < V.crowd); for (let i = sit.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [sit[i], sit[j]] = [sit[j], sit[i]]; }      // 줄일 때 군데군데 비도록 섞어 둔다
    const body = paint(merge([paint(put(ball(.27, .36, .24, 8, 5), 0, .34, 0), '#ffffff'), paint(put(ball(.085, .26, .085, 5, 3), .27, .52, 0, 0, 0, -.5), '#ffffff'), paint(put(ball(.085, .26, .085, 5, 3), -.27, .52, 0, 0, 0, .5), '#ffffff')]), '#ffffff', .1), hd = merge([paint(ball(.225, .215, .215, 9, 6), '#ffffff', .1), paint(put(ball(.10, .075, .10, 6, 4), 0, -.05, .19), '#ffffff', .1), paint(put(ball(.035, .028, .03, 5, 3), 0, -.02, .285), '#2a2530', .5), paint(put(ball(.026, .036, .02, 5, 3), .085, .05, .195), '#2a2530', .8), paint(put(ball(.026, .036, .02, 5, 3), -.085, .05, .195), '#2a2530', .8)]), hair = merge([paint(put(ball(.055, .15, .08, 5, 4), .21, .06, 0, 0, 0, .35), '#ffffff', .1), paint(put(ball(.055, .15, .08, 5, 4), -.21, .06, 0, 0, 0, -.35), '#ffffff', .1)]);
    const mt = toyMat(); mt.uniforms.uJoy = this.joy = { value: .25 }; mt.vertexShader = mt.vertexShader.replace('void main() {', 'uniform float uJoy; void main() {').replace('vP = w.xyz;', 'float hop = instanceMatrix[3].x * 7.3 + instanceMatrix[3].z * 3.1; w.y += abs(sin(uT * (3.2 + fract(hop) * 2.4) + hop)) * .42 * uJoy; vP = w.xyz;');
    const mk = (g, col, dy) => { const I = new THREE.InstancedMesh(g, mt, sit.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(); I.frustumCulled = false; sit.forEach((p, i) => { q.setFromAxisAngle(_Y, p[3] > 0 ? -Math.PI / 2 : Math.PI / 2); M.compose(new THREE.Vector3(p[0], p[1] + dy, p[2]), q, new THREE.Vector3(1, 1, 1)); I.setMatrixAt(i, M); I.setColorAt(i, c.set(col(i))); }); I.full = sit.length; G.add(I); this.crowd.push(I); }; this.crowd = [];
    const cl = ['#ff5a4e', '#ffd21f', '#1d9bff', '#ffffff', '#23c28e', '#8a45d6', '#ff8fc4', '#ff9d2e'], fur = ['#f6dcae', '#a56a45', '#f0a258', '#ffffff', '#6f6470', '#e3b172', '#d9d2ca'], ear = ['#e2a65c', '#74452c', '#d9762c', '#39394a', '#4b4354', '#6b4a35', '#a39a90'], kind = i => (i * 5 + (i >> 3)) % 7; mk(body, i => cl[(i * 7 + (i >> 3)) % 8], 0); mk(hd, i => fur[kind(i)], .86); mk(hair, i => ear[kind(i)], .86);
  },

  /* 물속에서 보이는 빛기둥 */
  rays() { const L = []; for (let i = 0; i < 26; i++) { const g = new THREE.PlaneGeometry(.5 + (i % 4) * .35, 3.4); put(g, 0, 0, 0, 0, 0, .28); put(g, -HALF_X + (i * 3.7) % (HALF_X * 2), -.9, (i * 7.9) % POOL, 0, (i % 5) * .5); L.push(paint(g, '#ffffff')); } const m = mesh(merge(L), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: U.uT }, vertexShader: 'varying vec2 u; varying vec3 p; void main() { u = uv; p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 u; varying vec3 p; uniform float uT; void main() { float e = sin(u.x * 3.1416), k = .5 + .5 * sin(uT * .8 + p.z * 2. + p.x); gl_FragColor = vec4(.75, .95, 1., e * u.y * k * .16); }' })); m.renderOrder = 5; this.under.add(m); },

  tick(dt) { U.uT.value += dt; for (const r of this.rip || []) r.z += dt; if (this.clouds) this.clouds.rotation.y += dt * .002; },
  dispose() { if (!this.scene) return; free(this.scene); if (this.boardT) this.boardT.dispose(); this.scene = null; }
};
