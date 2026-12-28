/* ===== 3D 소품과 조연: 심판 펭귄, 코치 수달, 아이템, 집게, 물보라 ===== */
const Geo = {
  c: {},
  get(k) { return this.c[k] || (this.c[k] = this[k]()); },
  duck() { const y = '#ffd21f', o = '#ff8a1c', k = '#1b2230'; return merge([paint(ball(.62, .44, .78, 22, 14), y, .55), paint(put(ball(.40, .39, .40, 20, 14), 0, .62, .42), y, .55), paint(put(ball(.20, .08, .20, 14, 8), 0, .56, .84), o, .5), paint(put(ball(.16, .06, .14, 14, 8), 0, .49, .80), '#e5700c', .5), paint(put(ball(.06, .08, .05), .17, .74, .74), k, .9), paint(put(ball(.06, .08, .05), -.17, .74, .74), k, .9), paint(put(ball(.02, .02, .02, 6, 5), .185, .775, .785), '#ffffff', .9), paint(put(ball(.02, .02, .02, 6, 5), -.155, .775, .785), '#ffffff', .9), paint(put(ball(.14, .24, .38, 12, 8), .56, .10, -.05, .2, 0, .25), '#ffc200', .5), paint(put(ball(.14, .24, .38, 12, 8), -.56, .10, -.05, .2, 0, -.25), '#ffc200', .5), paint(put(ball(.2, .12, .3, 10, 8), 0, .24, -.74, .6), y, .5)]); },
  balloon() { return merge([paint(ball(.25, .27, .25, 18, 14), '#ff3f6b', .9), paint(put(new THREE.ConeGeometry(.07, .12, 8), 0, -.30, 0), '#d92a55', .5), paint(put(ball(.05, .08, .03, 8, 6), .10, .12, .19, 0, .5), '#ffffff', .9)]); },
  jelly() {
    const L = [paint(put(new THREE.SphereGeometry(.42, 22, 10, 0, TAU, 0, Math.PI * .55), 0, 0, 0), '#ff9be8', .8), paint(put(new THREE.TorusGeometry(.40, .055, 8, 24), 0, -.05, 0, Math.PI / 2), '#ff6fd8', .7), paint(put(ball(.045, .06, .03), .13, .10, .385), '#5b1f58', .9), paint(put(ball(.045, .06, .03), -.13, .10, .385), '#5b1f58', .9), paint(put(new THREE.TorusGeometry(.05, .014, 6, 10, Math.PI), 0, .04, .405, 0, 0, Math.PI), '#5b1f58', .3)];
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, x = Math.cos(a) * .28, z = Math.sin(a) * .28, P = []; for (let k = 0; k < 7; k++) P.push([x + Math.sin(k * 1.2 + i) * .06, -.06 - k * .115, z + Math.cos(k * 1.1 + i) * .06]); L.push(paint(tube(P, u => .045 * (1 - u * .8), 6), i % 2 ? '#ffc1f2' : '#ff86de', .6)); }
    return merge(L);
  },
  octo() {
    const c = '#a44be0', d = '#7d2fb8', L = [paint(put(ball(.42, .46, .40, 22, 16), 0, .30, 0), c, .6), paint(put(ball(.10, .13, .06), .16, .34, .36), '#ffffff', .8), paint(put(ball(.10, .13, .06), -.16, .34, .36), '#ffffff', .8), paint(put(ball(.05, .07, .04), .15, .33, .41), '#1b2230', .9), paint(put(ball(.05, .07, .04), -.15, .33, .41), '#1b2230', .9), paint(put(new THREE.TorusGeometry(.07, .035, 8, 14), 0, .13, .40), d, .5)];
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .2, P = []; for (let k = 0; k < 7; k++) { const r = .16 + k * .11, q = a + k * .11; P.push([Math.cos(q) * r, .02 - Math.sin(k * .5) * .13 + (k > 3 ? (k - 3) * .075 : 0), Math.sin(q) * r]); } L.push(paint(tube(P, u => .115 * (1 - u * .72), 8), i % 2 ? c : '#9540d2', .5), paint(put(ball(.034), ...P[6]), i % 2 ? c : '#9540d2', .5)); }
    return merge(L);
  },
  dolphin() {
    const c = '#4f9fe0', w = '#eaf7ff', f = '#3f8ccc', body = tube([[0, -.16, -1.12], [0, -.10, -.80], [0, -.03, -.40], [0, 0, 0], [0, .0, .40], [0, -.03, .66], [0, -.075, .84], [0, -.09, 1.04]], u => u < .62 ? .07 + .235 * Math.pow(Math.sin(Math.PI * .5 * u / .62), 1.15) : u < .84 ? lerp(.305, .085, smooth(.62, .84, u)) : .085 * Math.sqrt(Math.max(.02, 1 - Math.pow((u - .84) / .165, 2))), 18, 34);
    return merge([twoTone(body, c, w, .75, -.32), paint(put(ball(.155, .125, .15, 14, 10), 0, .055, .60), c, .75), paint(put(ball(.035, .27, .16, 10, 8), 0, .36, -.10, -.55), f, .7), paint(put(ball(.34, .035, .14, 12, 8), .24, -.18, -1.20, 0, .45), f, .7), paint(put(ball(.34, .035, .14, 12, 8), -.24, -.18, -1.20, 0, -.45), f, .7), paint(put(ball(.28, .03, .12, 10, 8), .36, -.20, .26, 0, .6, -.5), f, .7), paint(put(ball(.28, .03, .12, 10, 8), -.36, -.20, .26, 0, -.6, .5), f, .7),
      paint(put(ball(.028, .036, .03), .185, .035, .63), '#1b2230', .95), paint(put(ball(.028, .036, .03), -.185, .035, .63), '#1b2230', .95), paint(put(ball(.009, .009, .009, 6, 5), .207, .050, .645), '#ffffff', 1), paint(put(ball(.009, .009, .009, 6, 5), -.207, .050, .645), '#ffffff', 1), paint(put(ball(.05, .03, .04, 8, 6), .165, -.045, .665), '#ff9fb0', .3), paint(put(ball(.05, .03, .04, 8, 6), -.165, -.045, .665), '#ff9fb0', .3)]);
  },
  buoy() { const L = []; for (let i = 0; i < 8; i++) L.push(paint(put(new THREE.TorusGeometry(.42, .13, 12, 8, TAU / 8), 0, 0, 0, Math.PI / 2, 0, i * TAU / 8), i % 2 ? '#ff4b3e' : '#ffffff', .5)); return merge(L); },
  claw() {
    const m = '#e6edf6', L = [paint(put(new THREE.CylinderGeometry(.06, .06, 14, 8), 0, 7.5, 0), '#7f8ca3', .8), paint(put(ball(.38, .25, .38, 20, 12), 0, .42, 0), '#ff4b3e', .8), paint(put(new THREE.CylinderGeometry(.20, .22, .3, 16), 0, .68, 0), m, .9), paint(put(new THREE.TorusGeometry(.37, .035, 8, 26), 0, .40, 0, Math.PI / 2), '#ffd21f', .8)];
    for (let i = 0; i < 3; i++) { const a = i / 3 * TAU, P = []; for (let k = 0; k < 7; k++) { const u = k / 6, r = .20 + Math.sin(u * Math.PI * .88) * .56, y = .36 - u * 1.20; P.push([Math.sin(a) * r, y, Math.cos(a) * r]); } L.push(paint(tube(P, u => .085 * (1 - u * .35), 10), m, .9), paint(put(ball(.075), ...P[6]), '#ffd21f', .8), paint(put(ball(.10), ...P[0]), '#8b97ab', .8)); }
    return merge(L);
  },
  box3() { return merge([paint(put(new THREE.BoxGeometry(1.5, 1.5, 1.4), 0, .75, 0), '#ffcf33', .5), paint(put(new THREE.BoxGeometry(1.5, 1.05, 1.4), 1.55, .525, 0), '#c9d4e3', .5), paint(put(new THREE.BoxGeometry(1.5, .75, 1.4), -1.55, .375, 0), '#dd9a5b', .5)]); },
  medal() { return merge([paint(put(new THREE.CylinderGeometry(.075, .075, .022, 18), 0, 0, 0, Math.PI / 2), '#ffffff', 1), paint(put(new THREE.TorusGeometry(.075, .012, 6, 18), 0, 0, 0), '#ffffff', 1)]); }
};
// 물건 하나를 화면에 놓기
function prop(kind, opt) { return mesh(Geo.get(kind), toyMat(opt || {})); }

/* ---- 심판 펭귄: 풍선에 매달려 따라오며 GO / STOP 팻말을 든다 ---- */
class Penguin3 {
  constructor(balloons = true) {
    const g = this.g = new THREE.Group(), M = toyMat(), k = '#25304d', w = '#ffffff', o = '#ff9a1f', add = (x, p = g) => { const m = mesh(x, M); p.add(m); return m; };
    add(merge([paint(ball(.36, .45, .32, 22, 16), k, .4), paint(put(ball(.285, .37, .22, 20, 14), 0, -.03, .125), w, .25), paint(put(ball(.29, .275, .28, 20, 16), 0, .53, .01), k, .4), paint(put(ball(.115, .135, .08, 14, 10), .095, .55, .215), w, .3), paint(put(ball(.115, .135, .08, 14, 10), -.095, .55, .215), w, .3), paint(put(ball(.17, .10, .10, 14, 10), 0, .445, .20), w, .3), paint(put(ball(.036, .048, .03), .095, .565, .287), '#10141f', .95), paint(put(ball(.036, .048, .03), -.095, .565, .287), '#10141f', .95), paint(put(ball(.012, .012, .01, 6, 5), .107, .585, .313), w, 1), paint(put(ball(.012, .012, .01, 6, 5), -.083, .585, .313), w, 1), paint(put(new THREE.ConeGeometry(.075, .17, 12), 0, .47, .34, Math.PI / 2), o, .5), paint(put(ball(.045, .05, .09, 10, 8), 0, .425, .44), '#ffd21f', .9), paint(put(ball(.10, .055, .04, 8, 6), .085, .245, .275, 0, 0, .5), '#ff4b3e', .5), paint(put(ball(.10, .055, .04, 8, 6), -.085, .245, .275, 0, 0, -.5), '#ff4b3e', .5), paint(put(ball(.035, .035, .035), 0, .245, .30), '#c93025', .5), paint(put(ball(.13, .05, .20, 12, 8), .15, -.45, .09), o, .4), paint(put(ball(.13, .05, .20, 12, 8), -.15, -.45, .09), o, .4), paint(put(new THREE.SphereGeometry(.297, 20, 8, 0, TAU, 0, 1.05), 0, .56, .0, -.12), '#ffffff', .3), paint(put(ball(.20, .025, .16, 14, 6), 0, .705, .21, .25), '#ff4b3e', .5)]));
    this.wing = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(s * .33, .18, 0); add(paint(put(ball(.055, .24, .13, 12, 8), 0, -.20, 0), k, .4), p); g.add(p); return p; });
    this.sign = new THREE.Group(); this.sign.position.set(0, -.36, .04); this.wing[1].add(this.sign); add(paint(put(new THREE.CylinderGeometry(.022, .022, .7, 8), 0, .16, 0), '#d9b27a', .3), this.sign);
    this.boardMat = toyMat({ map: Penguin3.tex(), trans: true, glow: .75, side: THREE.DoubleSide }); this.board = mesh(paint(new THREE.PlaneGeometry(.86, .86), '#ffffff'), this.boardMat); this.board.position.set(0, .74, .02); this.sign.add(this.board); this.boardMat.uniforms.uRect.value.set(0, 0, .5, 1);
    this.card = mesh(paint(put(new THREE.BoxGeometry(.40, .56, .03), 0, 0, 0), '#ffffff', .4), toyMat({ glow: .92 })); this.card.position.set(0, -.66, .04); this.wing[0].add(this.card); this.card.visible = false; this.cardT = 0;
    if (balloons) { const L = [], cs = ['#ff4b6b', '#ffd21f', '#2f9bff', '#35c98a', '#b36bff']; [[-.04, 1.92, -.1], [.30, 1.72, -.05], [-.40, 1.66, -.05], [.12, 1.56, -.38], [-.24, 1.78, -.36]].forEach((p, i) => { L.push(paint(put(ball(.23, .28, .23, 16, 12), ...p), cs[i], .95), paint(put(new THREE.ConeGeometry(.04, .07, 6), p[0], p[1] - .30, p[2]), cs[i], .5)); const a = new THREE.Vector3(p[0], p[1] - .32, p[2]), b = new THREE.Vector3(0, .32, -.22), d = b.clone().sub(a), c = new THREE.CylinderGeometry(.006, .006, d.length(), 4); const m = new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()), new THREE.Vector3(1, 1, 1)); c.applyMatrix4(m); L.push(paint(c, '#ffffff', 0)); }); this.bal = add(merge(L)); }
  }
  static tex() { return this._t || (this._t = canvasTex(512, 256, g => { const oct = (x, c, t, s) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; g.lineTo(x + Math.cos(a) * 122, 128 + Math.sin(a) * 122); } g.closePath(); g.fillStyle = '#fff'; g.fill(); g.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; g.lineTo(x + Math.cos(a) * 108, 128 + Math.sin(a) * 108); } g.closePath(); g.fillStyle = c; g.fill(); g.fillStyle = '#fff'; g.font = `700 ${s}px Fredoka, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, 134); }; g.beginPath(); g.arc(128, 128, 122, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.beginPath(); g.arc(128, 128, 109, 0, TAU); g.fillStyle = '#12b45a'; g.fill(); g.fillStyle = '#fff'; g.font = '700 124px Fredoka, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('GO', 128, 136); oct(384, '#ee2b2b', 'STOP', 84); })); }
  showCard(red) { this.card.visible = true; this.card.material.uniforms.uTint.value.set(red ? '#f0212b' : '#ffd21f'); this.cardT = 2.2; }
  update(t, go, warn, dt) {
    this.boardMat.uniforms.uRect.value.set(go ? 0 : .5, 0, .5, 1); this.sign.visible = this.cardT <= 0; const wag = warn ? Math.sin(t * 22) * .22 : Math.sin(t * 2) * .05;
    this.wing[1].rotation.set(-.35, 0, 1.75 + wag * .3); this.sign.rotation.z = -1.75 - wag * .3 + wag; this.sign.position.set(.0, -.40, .10);
    if (this.cardT > 0) { this.cardT -= dt; const k = Math.min(1, (2.2 - this.cardT) * 5); this.wing[0].rotation.z = lerp(-.3, -2.9, k); this.card.rotation.z = -this.wing[0].rotation.z; if (this.cardT <= 0) this.card.visible = false; } else this.wing[0].rotation.z = -.35 + Math.sin(t * 5) * .16;
    if (this.bal) this.bal.rotation.z = Math.sin(t * 1.3) * .05; this.g.rotation.z = Math.sin(t * 1.1) * .06;
  }
}

/* ---- 코치 수달: 배를 보이고 누워 옆 레인에서 같이 간다 ---- */
class Otter3 {
  constructor() {
    const g = this.g = new THREE.Group(), M = toyMat(), b = '#8a5a3c', l = '#e8c9a0', d = '#5f3b26', k = '#1b2230', add = (x, p = g) => { const m = mesh(x, M); p.add(m); return m; };
    // 누운 모습: 머리 +z, 배가 위(+y)
    add(merge([paint(ball(.27, .22, .56, 20, 14), b, .3), paint(put(ball(.20, .15, .44, 18, 12), 0, .085, .02), l, .2), paint(put(ball(.12, .07, .40, 12, 8), 0, -.06, -.78, .1), d, .3)]));
    this.head = new THREE.Group(); this.head.position.set(0, .10, .60); g.add(this.head);
    add(merge([paint(ball(.265, .25, .25, 22, 16), b, .3), paint(put(ball(.16, .115, .14, 16, 12), 0, .15, -.06), l, .2), paint(put(ball(.055, .04, .045, 12, 8), 0, .265, -.02), k, .8), paint(put(ball(.034, .034, .042), .115, .205, .085), k, .95), paint(put(ball(.034, .034, .042), -.115, .205, .085), k, .95), paint(put(ball(.011, .011, .011, 6, 5), .125, .236, .10), '#ffffff', 1), paint(put(ball(.011, .011, .011, 6, 5), -.105, .236, .10), '#ffffff', 1), paint(put(ball(.07, .05, .07), .215, .02, .125), d, .3), paint(put(ball(.07, .05, .07), -.215, .02, .125), d, .3), paint(put(new THREE.SphereGeometry(.272, 20, 8, 0, TAU, 0, 1.15), 0, -.005, .015, Math.PI / 2 + .25), '#ff5a4e', .5), paint(put(ball(.19, .15, .03, 14, 8), 0, .20, .165, -.35), '#ffffff', .4)]), this.head);
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const w = mesh(paint(put(new THREE.CylinderGeometry(.004, .004, .2, 4), 0, 0, 0, 0, 0, Math.PI / 2), '#ffffff'), M); w.position.set(s * .22, .19, -.09 + i * .035); w.rotation.y = s * (.2 - i * .2); this.head.add(w); }
    this.paw = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(s * .22, .10, .28); add(merge([paint(limb(.062, .055, .2), b, .3), paint(put(ball(.07, .055, .08, 10, 8), 0, 0, .22), d, .3)]), p); g.add(p); return p; });
    this.foot = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(s * .15, .02, -.46); add(merge([paint(put(limb(.075, .06, .14), 0, 0, 0, Math.PI), b, .3), paint(put(ball(.10, .035, .15, 12, 8), 0, .03, -.24, .5), d, .3)]), p); g.add(p); return p; });
    this.mega = add(merge([paint(put(new THREE.CylinderGeometry(.045, .15, .28, 16, 1, true), 0, .14, 0), '#ffd21f', .6), paint(put(new THREE.CylinderGeometry(.052, .052, .07, 12), 0, -.02, 0), '#ffffff', .5)]), this.paw[1]); this.mega.position.set(-.02, .07, .24); this.mega.rotation.set(.3, 0, .1); M.side = THREE.DoubleSide;
  }
  update(t, talk, stand) {
    this.paw[0].rotation.set(-.9 + Math.sin(t * 3) * .25, .5, 0); this.paw[1].rotation.set(talk ? -1.15 + Math.sin(t * 18) * .07 : -.7, -.5, 0); this.foot.forEach((f, i) => { f.rotation.x = Math.sin(t * 5 + i * Math.PI) * .45; }); this.head.rotation.set(talk ? Math.sin(t * 15) * .07 : 0, 0, Math.sin(t * 1.7) * .1);
    if (stand) this.foot.forEach(f => { f.rotation.x = -.2; });
  }
}

/* ---- 꼬마 코치 콩이: 오리 보트에 앉아 확성기로 외친다 ---- */
const FAMILY = {      // 이야기에 나오는 식구들의 차림
  bean: { pup: 'bean', suit: '#ff7fc0', cap: '#ff5a4e', size: .68, head: 1.16, gog: false, wear: ['whistle', 'arms'] },
  dad: { pup: 'dad', suit: null, trunks: '#ff5a4e', cap: null, size: 1.36, head: .86, belly: 1.26, gog: false },
  mom: { pup: 'mom', suit: '#23b3a7', cap: null, size: 1.2, head: .9, gog: false, wear: ['visor'] },
  max: { pup: 'boston', suit: '#1d6bff', cap: '#ff5a4e', gog: false, flag: 'us' }, haru: { pup: 'shiba', suit: '#ff5a4e', cap: '#ffffff', gog: false, flag: 'jp' }
};
const castLook = who => { const o = Object.assign({}, FAMILY[who]); o.pup = PUPS[o.pup]; return o; };
// 노란 확성기: 입 대는 쪽이 원점, 넓은 쪽이 +y
const megaphone = () => mesh(merge([paint(put(new THREE.CylinderGeometry(.17, .05, .30, 18, 1, true), 0, .16, 0), '#ffd21f', .6), paint(put(new THREE.CylinderGeometry(.055, .055, .07, 12), 0, -.01, 0), '#ffffff', .5), paint(put(new THREE.TorusGeometry(.17, .014, 6, 20), 0, .31, 0, Math.PI / 2), '#ffffff', .5)]), toyMat({ side: THREE.DoubleSide }));
class Coach3 {
  constructor() {
    const g = this.g = new THREE.Group(); this.boat = prop('duck'); this.boat.scale.setScalar(.84); g.add(this.boat); this.f = new Swimmer3(castLook('bean')); this.f.g.position.set(0, .50, -.20); g.add(this.f.g); this.s = { i: 3, q: 1, ph: 0, gulp: 0, stroke: 'free', slowT: 0, combo: 0, ink: 0, stun: 0, zap: 0, fins: 0 };
    const m = this.mega = megaphone(); m.scale.setScalar(.80); g.add(m);
  }
  update(t, talk) { this.f.pose(this.s, { t, mode: 'sit', talk }); this.mega.position.set(.02, .90, .10); this.mega.rotation.set(1.25 + (talk ? Math.sin(t * 22) * .05 : .05), 0, 0); this.mega.visible = talk; }
}

/* ---- 물보라·물방울·꽃가루: 처음 값만 보내면 셰이더가 알아서 날린다 ---- */
class Spray {
  constructor(n = 1500) {
    this.n = n; this.i = 0; const g = this.geo = new THREE.BufferGeometry(); this.p = new Float32Array(n * 3); this.v = new Float32Array(n * 3); this.k = new Float32Array(n * 4).fill(-99); this.c = new Float32Array(n * 3);
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('aV', new THREE.BufferAttribute(this.v, 3)); g.setAttribute('aK', new THREE.BufferAttribute(this.k, 4)); g.setAttribute('aC', new THREE.BufferAttribute(this.c, 3)); for (const a in g.attributes) g.attributes[a].setUsage(THREE.DynamicDrawUsage);
    this.m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: U.uT, uPx: { value: 600 }, uUnder: U.uUnder }, vertexShader: `attribute vec3 aV, aC; attribute vec4 aK; varying vec3 c; varying float al, kd; uniform float uT, uPx, uUnder;
      void main() { float a = uT - aK.x, L = aK.y; kd = aK.w; if (a < 0. || a > L) { gl_Position = vec4(9., 9., 9., 1.); gl_PointSize = 0.; return; } float u = a / L; vec3 p = position + aV * a;
        if (kd < .5) { p.y -= 4.6 * a * a; if (p.y < -.02 && aV.y > 0.) { gl_Position = vec4(9., 9., 9., 1.); gl_PointSize = 0.; return; } al = 1. - u * u; }
        else if (kd < 1.5) { p.x += sin(a * 7. + position.z * 9.) * .05; al = min(1., (1. - u) * 3.); if (kd < 1.2 && p.y > -.03) al = 0.; }
        else if (kd < 2.5) { p.y -= .55 * a; p.x += sin(a * 2.6 + position.x * 7.) * .4; al = min(1., (1. - u) * 3.); }
        else { al = 1. - u; }
        c = aC; vec4 m = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * m; gl_PointSize = clamp(aK.z * uPx / max(.3, -m.z) * (kd > 2.5 ? 1. + u * 1.5 : 1.), 1., 90.); }`,
      fragmentShader: `varying vec3 c; varying float al, kd; void main() { vec2 q = gl_PointCoord - .5; float r = length(q); if (kd > 1.5 && kd < 2.5) { if (abs(q.x) > .42 || abs(q.y) > .28) discard; gl_FragColor = vec4(c, al); return; } if (r > .5) discard; float h = smoothstep(.22, .05, length(q - vec2(-.13, -.15)));
        if (kd > .5 && kd < 1.5) { float e = smoothstep(.30, .47, r); gl_FragColor = vec4(mix(c, vec3(1.), h), al * (e * .8 + .12 + h * .8)); return; } if (kd > 2.5) { gl_FragColor = vec4(c, al * smoothstep(.5, .1, r)); return; } gl_FragColor = vec4(mix(c, vec3(1.), h * .7), al * smoothstep(.5, .36, r)); }` });
    this.o = new THREE.Points(g, this.m); this.o.frustumCulled = false; this.o.renderOrder = 7; this.col = new THREE.Color();
  }
  // kind: 0 물방울(떨어진다) 1 공기 방울(떠오르다가 물 밖에서 사라진다) 1.4 물 밖에 떠다니는 비눗방울 2 꽃가루 3 연기·먹물
  add(x, y, z, vx, vy, vz, life, size, color = '#ffffff', kind = 0) { const i = this.i = (this.i + 1) % this.n, c = this.col.set(color); this.p.set([x, y, z], i * 3); this.v.set([vx, vy, vz], i * 3); this.k.set([U.uT.value, life, size, kind], i * 4); this.c.set([c.r, c.g, c.b], i * 3); this.dirty = true; }
  burst(x, y, z, n, pow = 2, size = .09, color = '#f2fdff') { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, r = Math.random() * pow * .55; this.add(x + Math.cos(a) * .12, y, z + Math.sin(a) * .12, Math.cos(a) * r, pow * (.45 + Math.random() * .75), Math.sin(a) * r, .5 + pow * .22, size * (.5 + Math.random()), color, 0); } }
  bubbles(x, y, z, n, r = .3, size = .07) { for (let i = 0; i < n; i++) this.add(x + (Math.random() - .5) * r, y + (Math.random() - .5) * r, z + (Math.random() - .5) * r, 0, .5 + Math.random() * .7, 0, .8 + Math.random() * 1.6, size * (.4 + Math.random()), '#d9f8ff', 1); }
  confetti(x, y, z, n, w = 6) { const C = ['#ff5a4e', '#ffd21f', '#1d9bff', '#35c98a', '#ff7fc0', '#ffffff']; for (let i = 0; i < n; i++) this.add(x + (Math.random() - .5) * w, y + Math.random() * 2, z + (Math.random() - .5) * w * .7, (Math.random() - .5) * 1.2, -.3 + Math.random() * .8, (Math.random() - .5) * 1.2, 3 + Math.random() * 3, .10 + Math.random() * .07, C[i % 6], 2); }
  smoke(x, y, z, n, color, pow = 1, size = .5) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, r = Math.random() * pow; this.add(x, y, z, Math.cos(a) * r, .2 + Math.random() * pow * .7, Math.sin(a) * r, .6 + Math.random() * .8, size * (.5 + Math.random()), color, 3); } }
  flush() { if (this.dirty) { for (const a in this.geo.attributes) this.geo.attributes[a].needsUpdate = true; this.dirty = false; } }
}
