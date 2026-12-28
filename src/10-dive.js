/* ===== 잠수 교실 =====
   바닷속을 헤엄치며 글자 방울을 차례대로 모아 그림에 맞는 낱말을 완성한다.
   DiveRun 은 화면을 모르는 계산, Sea 는 3D 바다, Flat 은 3D 를 못 쓰는 기기의 간단한 그림. */
const DIVE_TUNE = {
  speed: [2.0, 0.07],        // 나아가는 빠르기(m/s)와 잠수 레벨마다 느는 양
  breath: [17, 1.6],         // 한 번 들이쉰 숨으로 버티는 시간(초)과 레벨마다 느는 양
  gap: [6.4, 6, 5.6, 5.3, 5.3],  // 글자 방울 줄 사이의 거리(m): 난이도 1~5
  bad: 0.10, sting: 0.16,    // 틀린 글자·해파리에 닿으면 줄어드는 숨
  bubble: 0.34, bonus: 0.25, // 공기 방울, 낱말 완성으로 채워지는 숨
  words: 3                   // 한 번에 완성할 낱말 수
};

// 잠수의 난이도(1~5): 영어 실력을 따르되, 헤엄치는 법부터 익히도록 잠수 레벨보다 하나 위까지만
const diveTier = () => clamp(Math.min(Math.round(Store.d.eng), skillLv('dive').n + 1), 1, 5);
// 난이도에 맞는 길이의 낱말을 고른다(띄어쓰기 없는 것만)
function diveWords(tier, n = DIVE_TUNE.words) {
  const len = [[3, 3], [3, 4], [4, 5], [4, 6], [5, 8]][clamp(tier, 1, 5) - 1], fit = WordBook.all.filter(w => /^[a-z]+$/.test(w.en) && w.lv <= Math.min(3, tier + 1)), out = [];
  for (let i = 0; i < n; i++) {
    const L = clamp(len[0] + i * (tier < 3 ? 1 : 1), len[0], len[1]), pool = fit.filter(w => w.en.length >= L && w.en.length <= Math.max(L, len[1]) && !out.includes(w)), best = pool.filter(w => w.en.length === L), sea = (best.length ? best : pool).filter(w => w.cat === 'sea' || w.cat === 'animal');
    out.push(pick(sea.length > 2 && chance(0.6) ? sea : best.length ? best : pool));
  }
  return out;
}

class DiveRun {
  /* o: { lv 잠수 레벨, tier 난이도, words 낱말들, span 헤엄칠 수 있는 깊이(m) } */
  constructor(o) {
    this.lv = o.lv; this.tier = o.tier; this.words = o.words; this.seq = o.words.flatMap((w, wi) => [...w.en].map((ch, i) => ({ ch, first: !i && wi > 0 }))); this.at = 0; this.span = o.span || 5.2; this.wi = 0; this.got = 0; this.done = 0; this.t = 0; this.x = 0; this.ox = 0; this.y = -this.span * .45; this.vy = 0; this.tx = 0; this.ty = this.y;
    this.air = 1; this.state = 'play'; this.things = []; this.ev = []; this.next = 7; this.wave = 0; this.wrong = 0; this.gasps = 0; this.sting = 0; this.gaspT = 0; this.idle = 0; this.endT = 0; this.v = 0;
  }
  get word() { return this.words[Math.min(this.wi, this.words.length - 1)]; }
  get need() { return this.word.en[this.got]; }
  say(type, x) { this.ev.push(Object.assign({ type }, x)); }
  aim(x, y) { this.tx = clamp(x, -1.6, 2.6); this.ty = clamp(y, -this.span, -.7); }
  move(dx, dy) { this.aim(this.tx + dx, this.ty + dy); }
  rows() { const n = this.span > 6.5 ? 5 : 4; return Array.from({ length: n }, (_, i) => -.95 - i * (this.span - 1.1) / (n - 1)); }
  spawn() {
    // 줄마다 낱말의 다음 글자를 하나씩 놓는다. 놓친 글자는 다음 줄에 다시 나온다
    let j = this.at; while (j < this.seq.length && this.things.some(o => o.n === j && o.x > this.x + this.ox + 1.5)) j++; const Q = this.seq[j]; if (Q && Q.first && this.brk !== j) { this.brk = j; this.next += 3.5; }
    const X = this.next, R = shuffle(this.rows()), n = this.tier <= 1 ? 1 : 2, need = Q ? Q.ch : this.need, look = Quiz.LETTERS[need] || 'aeo', put = (kind, x, y, ch, n) => this.things.push({ kind, x, y, ch, n, ph: rnd(0, TAU), t: 0 }); this.wave++;
    if (Q) put('letter', X, R.pop(), need, j);
    const bad = shuffle((look + 'abcdefghiklmnoprstuw').split('').filter((c, i, a) => c !== need && a.indexOf(c) === i)); for (let i = 0; i < n && R.length > 1; i++) put('letter', X + rnd(-.5, .9), R.pop(), i === 0 && this.tier > 1 ? pick(look.split('').filter(c => c !== need)) : bad[i]);
    const mid = shuffle(this.rows()); if (this.wave % 2 === 0) put('air', X + this.gap() * .5, mid.pop()); if (this.wave > 1 && this.wave % 3 === 0) put('jelly', X + this.gap() * .52, mid.pop());
    this.next += this.gap();
  }
  gap() { return DIVE_TUNE.gap[clamp(this.tier, 1, 5) - 1]; }
  bobY(o) { return o.y + Math.sin(this.t * (o.kind === 'jelly' ? 1.3 : 1.8) + o.ph) * (o.kind === 'jelly' ? .55 : .14); }
  step(dt) {
    this.t += dt; const T = DIVE_TUNE;
    if (this.state === 'end') { this.endT += dt; this.v = ease(this.v, 0, 3, dt); this.x += this.v * dt; this.ox = ease(this.ox, 0, 1.5, dt); this.y = ease(this.y, -this.span * .5, 1.5, dt); this.vy = 0; return; }
    const spd = T.speed[0] + T.speed[1] * this.lv, up = this.state === 'gasp'; this.v = ease(this.v, up ? spd * .35 : this.sting > 0 ? spd * .5 : spd, 3, dt); this.x += this.v * dt; this.sting = Math.max(0, this.sting - dt);
    const y0 = this.y, ty = up ? -.15 : this.ty; this.ox = ease(this.ox, this.tx, 3.6, dt); this.y = ease(this.y, ty, up ? 3.4 : 4.2, dt); this.vy = (this.y - y0) / Math.max(dt, .001);
    if (up) { this.gaspT -= dt; this.air = clamp(1 - this.gaspT / 1.9, 0, 1); if (this.gaspT <= 0) { this.state = 'play'; this.air = 1; this.ty = -this.span * .4; this.say('dive'); } }
    else { this.air -= dt / (T.breath[0] + T.breath[1] * this.lv); if (this.air <= 0) { this.air = 0; this.gasps++; this.state = 'gasp'; this.gaspT = 1.9; this.say('gasp'); } }
    this.idle += dt; while (this.next < this.x + 15) this.spawn();
    const px = this.x + this.ox + .35, py = this.y;
    for (const o of this.things) {
      o.t += dt; if (o.gone || up) continue; const r = o.kind === 'letter' ? (o.ch === this.need ? .95 : .58) : o.kind === 'air' ? .95 : .66, dx = o.x - px, dy = this.bobY(o) - py; if (dx * dx + dy * dy > r * r) continue;
      if (o.kind === 'air') { o.gone = true; this.air = Math.min(1, this.air + T.bubble); this.say('air', { o }); }
      else if (o.kind === 'jelly') { if (this.sting <= 0) { this.sting = 1.3; this.air = Math.max(.02, this.air - T.sting); this.say('sting', { o }); } }
      else if (o.ch === this.need) { o.gone = true; this.got++; this.at++; this.idle = 0; this.say('letter', { o, ch: o.ch, i: this.got - 1 }); if (this.got >= this.word.en.length) { const w = this.word; this.done++; this.wi++; this.got = 0; this.air = Math.min(1, this.air + T.bonus); this.say('word', { w }); if (this.wi >= this.words.length) { this.state = 'end'; this.endT = 0; this.things = []; this.say('end'); return; } } }
      else { o.gone = true; this.wrong++; this.air = Math.max(.02, this.air - T.bad); this.say('bad', { o, ch: o.ch, need: this.need }); }
    }
    this.things = this.things.filter(o => !o.gone && o.x > this.x - 8);
  }
  stars() { return this.gasps === 0 && this.wrong <= 3 ? 3 : this.gasps <= 1 && this.wrong <= 8 ? 2 : 1; }
}

/* ---- 3D 바다 ---- */
const Sea = {
  scene: null, run: null, sp: new Map(), tex: {},
  build() {
    const S = this.scene = new THREE.Scene(), T = World.makeTex(), full = mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { uT: U.uT, uTop: this.uTop = { value: 0.2 }, uX: this.uX = { value: 0 } }, vertexShader: 'varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 1., 1.); }', fragmentShader: `varying vec2 u; uniform float uT, uTop, uX;
      void main() { float y = u.y; vec3 c = mix(vec3(.02, .20, .46), vec3(.06, .52, .80), smoothstep(0., .62, y)); c = mix(c, vec3(.42, .90, .96), smoothstep(.55, 1.02, y)); float r = 0.; for (int i = 0; i < 4; i++) { float f = float(i), a = u.x + (1. - y) * (.18 + f * .05) - uX * (.010 + f * .004) + f * .37; r += pow(max(0., sin(a * (7. + f * 3.) + uT * (.10 + f * .05))), 6.) * (.5 - f * .08); } c += r * smoothstep(.05, 1., y) * vec3(.16, .26, .26); gl_FragColor = vec4(c, 1.); }` })); full.renderOrder = -20; S.add(full);
    // 모랫바닥: 물결무늬와 햇빛 그물
    this.floor = mesh(put(new THREE.PlaneGeometry(80, 40, 80, 32), 0, 0, -2, -Math.PI / 2), new THREE.ShaderMaterial({ uniforms: Object.assign({ uN: { value: T } }, U), vertexShader: 'varying vec3 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.); w.y += sin(w.x * .35) * .28 + sin(w.z * .5 + w.x * .2) * .22; vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: LIGHT_GLSL + 'uniform sampler2D uN; varying vec3 vP; void main() { vec2 p = vP.xz; float r = sin(p.x * 5. + sin(p.y * 2.) * 1.4) * .5 + .5; vec3 c = mix(vec3(.96, .84, .60), vec3(1., .93, .74), r * .5 + texture2D(uN, p * .1).b * .5); float k = min(texture2D(uN, p * .10 + uT * .014).a, texture2D(uN, p * .12 - uT * .012 + .4).a) * 1.6; c += k * .55; gl_FragColor = vec4(wetFog(c, vP), 1.); }' })); S.add(this.floor);
    // 산호·바위·해초: 52 m 마다 되풀이해 놓는다
    const kinds = [this.coral('#ff7f8e', 7), this.coral('#ffb347', 9), this.tubes('#b98bff'), this.tubes('#ff8fc4'), this.brain(), this.rock(), this.star()], kelp = this.kelp(); this.deco = []; const r = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(1234), mt = toyMat();
    for (let i = 0; i < 44; i++) { const k = i % 9, g = k < 7 ? kinds[k] : kelp, m = mesh(g, k < 7 ? mt : this.kelpMat || (this.kelpMat = this.swayMat())); const z = -1.6 - r() * 10; m.position.set(0, 0, z); m.rotation.y = r() * TAU; m.scale.setScalar((.7 + r() * .9) * (k === 5 ? 1.5 : 1)); m.userData.x = i * 52 / 44 + r() * .8; S.add(m); this.deco.push(m); }
    // 물고기 떼
    const fish = Geo.get('fish'); this.fish = ['#ffd21f', '#ff7f50', '#7de0ff', '#ff8fc4'].map((c, k) => { const I = new THREE.InstancedMesh(fish, toyMat({ color: c }), 7); I.frustumCulled = false; I.userData = { y: -1.4 - k * 1.3, z: -3 - k * 1.6, v: .7 + k * .25, o: k * 9 }; S.add(I); return I; });
    this.me = null;
  },
  coral(c, n) { const L = [], r = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(n * 77); const br = (p, d, l, w, k) => { const q = [p[0] + d[0] * l, p[1] + d[1] * l, p[2] + d[2] * l], m = [(p[0] + q[0]) / 2 + (r() - .5) * .08, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2 + (r() - .5) * .08]; L.push(paint(tube([p, m, q], u => w * (1 - u * .35), 7, 5), c, .3), paint(put(ball(w * .75, w * .75, w * .75, 8, 6), ...q), k ? c : '#fff3e6', .3)); if (k) for (const s of [-1, 1]) { const a = s * (.45 + r() * .3), dx = d[0] * Math.cos(a) - d[1] * Math.sin(a), dy = d[0] * Math.sin(a) + d[1] * Math.cos(a); br(q, [dx, Math.max(.2, dy), d[2] + (r() - .5) * .5], l * .74, w * .72, k - 1); } }; br([0, -.1, 0], [0, 1, 0], .5, .10, 3); return merge(L); },
  tubes(c) { const L = []; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, h = .5 + (i * 37 % 5) * .13, x = Math.cos(a) * .22, z = Math.sin(a) * .22; L.push(paint(put(new THREE.CylinderGeometry(.14, .10, h, 12, 1, true), x * 1.3, h / 2, z * 1.3, z * .4, 0, -x * .4), c, .3), paint(put(new THREE.TorusGeometry(.14, .035, 8, 16), x * 1.3 + x * .2 * h, h, z * 1.3 + z * .2 * h, Math.PI / 2 + z * .4, x * .4, 0), '#fff0fa', .3)); } return merge(L); },
  brain() { return merge([paint(put(ball(.55, .42, .55, 20, 12), 0, .2, 0), '#4fd0a4', .3), paint(put(new THREE.TorusGeometry(.40, .05, 6, 20), 0, .38, 0, Math.PI / 2 + .1), '#35b389', .2), paint(put(new THREE.TorusGeometry(.22, .05, 6, 16), 0, .54, 0, Math.PI / 2 - .1), '#35b389', .2)]); },
  rock() { return merge([paint(put(ball(.7, .45, .55, 9, 7), 0, .15, 0), '#7f90b0', .1), paint(put(ball(.4, .35, .4, 8, 6), .55, .1, .2), '#6c7d9f', .1), paint(put(ball(.3, .5, .3, 8, 6), -.4, .25, -.1), '#8fa0bf', .1)]); },
  star() { const L = []; for (let i = 0; i < 5; i++) L.push(paint(put(ball(.09, .06, .24, 8, 6), Math.sin(i * TAU / 5) * .2, .06, Math.cos(i * TAU / 5) * .2, 0, i * TAU / 5), '#ff8a3d', .4)); L.push(paint(put(ball(.14, .08, .14, 10, 6), 0, .07, 0), '#ffa65e', .4)); return merge(L); },
  kelp() { const L = []; for (let i = 0; i < 5; i++) { const x = (i - 2) * .22, h = 1.6 + (i * 53 % 7) * .22, P = []; for (let k = 0; k <= 6; k++) P.push([x + Math.sin(k * 1.1 + i) * .09, k / 6 * h, Math.cos(k + i) * .07]); L.push(paint(put(tube(P, u => .075 * (1 - u * .8) + .012, 6, 14), 0, 0, 0), i % 2 ? '#2fae6a' : '#4bc77f', .2)); } return merge(L); },
  swayMat() { const m = toyMat(); m.vertexShader = m.vertexShader.replace('vP = w.xyz;', 'w.x += sin(uT * 1.2 + w.x * .7 + p.y * 1.6) * .16 * p.y; vP = w.xyz;'); return m; },
  // 글자가 든 방울 그림
  bubbleTex(ch) { return this.tex[ch] || (this.tex[ch] = canvasTex(256, 256, g => { const a = ch === 'AIR', gr = g.createRadialGradient(128, 128, 60, 128, 128, 120); gr.addColorStop(0, a ? 'rgba(190,245,255,.35)' : 'rgba(255,255,255,.94)'); gr.addColorStop(.8, a ? 'rgba(160,235,255,.5)' : 'rgba(240,252,255,.92)'); gr.addColorStop(1, 'rgba(120,215,250,.95)'); g.fillStyle = gr; g.beginPath(); g.arc(128, 128, 118, 0, TAU); g.fill(); g.lineWidth = 9; g.strokeStyle = a ? '#ffffff' : '#17306b'; g.stroke(); g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 14; g.beginPath(); g.arc(128, 128, 92, Math.PI * 1.12, Math.PI * 1.38); g.stroke(); g.fillStyle = a ? '#0d5fa8' : '#17306b'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${a ? 74 : 158}px Fredoka, sans-serif`; g.fillText(ch, 128, a ? 134 : 'gpqy'.includes(ch) ? 116 : 136); })); },
  start(run, prize) {
    this.run = run; if (!View.ok) return; if (!Geo.fish) Geo.fish = () => merge([paint(ball(.10, .15, .24, 12, 9), '#ffffff', .6), paint(put(ball(.02, .13, .10, 8, 6), 0, 0, -.28), '#ffffff', .4), paint(put(ball(.02, .07, .10, 8, 6), 0, .15, -.02, -.4), '#ffffff', .4), paint(put(ball(.028, .035, .03, 6, 5), .082, .04, .13), '#1b2230', .8), paint(put(ball(.028, .035, .03, 6, 5), -.082, .04, .13), '#1b2230', .8)]);
    this.stop(); View.clear(); if (!this.scene) this.build(); this.run = run; const S = this.scene, f = this.me = new Swimmer3(View.myLook(false)); S.add(f.g); f.g.scale.setScalar(1.22); f.g.rotation.y = Math.PI / 2; S.add(View.fx.o); this.s = { i: 0, me: true, q: 1, ph: 0, gulp: 0, st: 'swim', stroke: 'free', combo: 0, slowT: 0, stun: 0, ink: 0, zap: 0, fins: 0, turn: 0, v: 0 };
    this.guide = new Otter3(); S.add(this.guide.g); U.uWater.value.set('#22b6dc'); U.uDeep.value.set('#0d63b4'); U.uSky.value.set('#dff9ff'); U.uShade.value.set('#7fb2e6'); U.uLight.value.set('#ffffff'); U.uSun.value.set(-.25, .85, .45).normalize(); View.mode = 'sea'; this.floorY = -run.span - 1.5; this.cx = 0; this.chest = null; this.prize = prize;
  },
  stop() { if (!View.ok) { this.run = null; return; } for (const m of this.sp.values()) this.kill(m); this.sp.clear(); if (this.me) { this.me.dispose(); this.me = null; } if (this.guide) { free(this.guide.g); this.guide = null; } if (this.chest) { free(this.chest.g); this.chest = null; } this.run = null; U.uMurk.value = .085; if (View.scene) { View.scene.add(View.fx.o); World.light(); } },
  kill(m) { free(m, false); },
  event(e) {
    if (!View.ok || !this.run) return; const fx = View.fx, o = e.o, x = o ? o.x : 0, y = o ? this.run.bobY(o) : 0;
    if (e.type === 'letter' || e.type === 'air') for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; fx.add(x + Math.cos(a) * .4, y + Math.sin(a) * .4, .3, Math.cos(a) * 2, Math.sin(a) * 2, 0, .5, .13, e.type === 'air' ? '#d9f8ff' : '#ffe14d', 3); }
    if (e.type === 'bad') fx.smoke(x, y, .3, 14, '#5b7fb0', 1, .35); if (e.type === 'sting') { this.s.zap = 1.1; for (let i = 0; i < 20; i++) fx.add(x, y, .3, (Math.random() - .5) * 5, (Math.random() - .5) * 5, 0, .3, .12, '#fff27a', 3); }
    if (e.type === 'gasp') fx.bubbles(this.run.x + this.run.ox, this.run.y, 0, 40, 1, .14); if (e.type === 'word') for (let i = 0; i < 40; i++) fx.add(this.run.x + this.run.ox + (Math.random() - .5), this.run.y, .2, (Math.random() - .5) * 5, 1 + Math.random() * 3, (Math.random() - .5) * 2, 1, .12, ['#ffe14d', '#ff8fc4', '#ffffff', '#7de0ff'][i % 4], 3); if (e.type === 'end') this.treasure();
  },
  treasure() { const g = new THREE.Group(), w = '#a8673a', d = '#ffd21f', M = toyMat({ side: THREE.DoubleSide }); g.add(mesh(merge([paint(put(new THREE.BoxGeometry(1.5, .75, 1), 0, .37, 0), w, .2), paint(put(new THREE.BoxGeometry(.14, .80, 1.05), -.5, .38, 0), d, .6), paint(put(new THREE.BoxGeometry(.14, .80, 1.05), .5, .38, 0), d, .6), paint(put(new THREE.BoxGeometry(.26, .3, .08), 0, .62, .52), d, .7)]), M)); const lid = mesh(merge([paint(put(new THREE.CylinderGeometry(.5, .5, 1.5, 18, 1, false, 0, Math.PI), 0, 0, .5, 0, 0, Math.PI / 2), w, .2), paint(put(new THREE.CylinderGeometry(.53, .53, .14, 18, 1, false, 0, Math.PI), -.5, 0, .5, 0, 0, Math.PI / 2), d, .6), paint(put(new THREE.CylinderGeometry(.53, .53, .14, 18, 1, false, 0, Math.PI), .5, 0, .5, 0, 0, Math.PI / 2), d, .6)]), M); lid.position.set(0, .75, -.5); g.add(lid); const p = mesh(this.prize === 'whistle' ? merge([paint(put(ball(.20, .20, .16), 0, 0, 0), '#ffd21f', .9), paint(put(new THREE.BoxGeometry(.34, .15, .16), .20, .10, 0), '#ffd21f', .9), paint(put(new THREE.TorusGeometry(.07, .022, 6, 14), -.20, .14, 0), '#ff3d5a', .5)]) : merge([0, 1, 2, 3, 4].map(i => paint(put(ball(.12, .24, .07, 10, 8), Math.sin(i * TAU / 5) * -.15, Math.cos(i * TAU / 5) * .15, 0, 0, 0, i * TAU / 5), '#ffd21f', .9))), toyMat({ glow: .35 })); g.add(p); this.scene.add(g); this.chest = { g, lid, p, x: this.run.x + 2.4, y: -this.run.span * .5 - .75 }; },
  frame(dt, t) {
    const run = this.run; if (!run) return; const s = this.s, f = this.me, x = run.x + run.ox, asp = View.free.w / View.free.h, V = .70, tv = Math.tan(V / 2); View.rig.v = V; const D = Math.max((run.span + 2.0) / 2 / tv, 3.9 / (tv * asp)), half = D * tv * asp, cy = -(run.span + 1.2) / 2; U.uMurk.value = .26 / (D + 4);
    this.cx = View.snap ? run.x + half * .42 : ease(this.cx, run.x + half * .42, 6, dt); const c = View.cam; c.up.set(0, 1, 0); c.position.set(this.cx, cy + .3, D); c.lookAt(this.cx, cy, 0); this.uX.value = this.cx; this.D = D;
    s.zap = Math.max(0, s.zap - dt); s.v = run.v; s.ph += dt * (.55 + run.v * .25); f.pose(s, { t, mode: run.state === 'gasp' ? 'rise' : s.zap > 0 ? 'zap' : run.state === 'end' && run.endT > .5 ? 'win' : 'dive', face: s.zap > 0 ? 2 : run.air < .22 ? 3 : run.state === 'end' ? 1 : null }); f.g.position.set(x, run.y, 0); f.g.rotation.set(0, run.state === 'end' && run.endT > .5 ? .35 : Math.PI / 2 - .30, 0); f.g.rotateX(run.state === 'end' ? 0 : -clamp(run.vy * .22, -.75, .75)); if (Math.random() < dt * 7) View.fx.bubbles(x + .5, run.y + .1, .1, 1, .2, .08);
    const o = this.guide; o.g.position.set(x + 2.2 + Math.sin(t * .6) * .5, run.y * .55 - .7 + Math.sin(t * 1.4) * .25, -2.6); o.g.rotation.set(.0, Math.PI / 2 - .3, Math.PI, 'YXZ'); o.update(t, false); o.mega.visible = false; o.g.visible = this.prize === 'whistle' || run.t < 9;
    const live = new Set(); for (const q of run.things) { live.add(q); let m = this.sp.get(q); if (!m) { if (q.kind === 'jelly') m = prop('jelly'); else { m = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.bubbleTex(q.kind === 'air' ? 'AIR' : q.ch), depthWrite: false })); m.renderOrder = 5; } this.scene.add(m); this.sp.set(q, m); } m.position.set(q.x, run.bobY(q), .15); const k = smooth(0, .4, q.t); if (q.kind === 'jelly') { m.scale.setScalar(1.05 * k); m.rotation.y = Math.sin(t + q.ph) * .4; } else { const w = (q.kind === 'air' ? 1.05 : 1.28) * k; m.scale.set(w * (1 + Math.sin(t * 3 + q.ph) * .03), w * (1 - Math.sin(t * 3 + q.ph) * .03), 1); } } for (const [q, m] of this.sp) if (!live.has(q)) { this.kill(m); this.sp.delete(q); }
    this.floor.position.set(this.cx, this.floorY, 0); for (const m of this.deco) { const w = 52, d = ((m.userData.x - this.cx + w * .5) % w + w) % w - w * .5; m.position.x = this.cx + d; m.position.y = this.floorY + Math.sin(m.position.x * .35) * .28 + Math.sin((m.position.z - 0) * .5 + m.position.x * .2) * .22 - .05; }
    const M = this.M || (this.M = new THREE.Matrix4()), Q = this.Q || (this.Q = new THREE.Quaternion()), E = this.E || (this.E = new THREE.Euler()), one = this.one || (this.one = new THREE.Vector3(1, 1, 1)), v = View.v; for (const I of this.fish) { const u = I.userData; for (let i = 0; i < I.count; i++) { const w = 34, bx = -t * u.v + u.o + i * .75 + (i % 3) * .3, d = ((bx - this.cx + w / 2) % w + w) % w - w / 2; E.set(0, -Math.PI / 2 + Math.sin(t * 9 + i) * .22, 0); Q.setFromEuler(E); M.compose(v.set(this.cx + d, u.y + Math.sin(t * 1.1 + i * 1.7) * .28 + (i % 3) * .34, u.z + (i % 2) * .6), Q, one); I.setMatrixAt(i, M); } I.instanceMatrix.needsUpdate = true; }
    if (this.chest) { const c = this.chest, q = run.endT; c.g.position.set(c.x, lerp(this.floorY - 1.4, c.y, smooth(0, .8, q)), .1); c.g.rotation.y = -.25; c.lid.rotation.x = -smooth(.9, 1.4, q) * 1.9; c.p.position.set(0, .5 + smooth(1.1, 1.9, q) * 1.15, .1); c.p.rotation.y = t * 2; c.p.scale.setScalar(.2 + smooth(1.1, 1.9, q) * 1.5); if (q > 1.1 && Math.random() < .5) View.fx.add(c.x + (Math.random() - .5) * 1.6, c.y + 1 + Math.random() * 1.5, .5, 0, .4, 0, .7, .12, '#fff6b0', 3); }
  },
  // 손가락·마우스 자리를 바닷속 자리로
  pointer(px, py) { const run = this.run; if (!run) return; if (!View.ok) return Flat.pointer(px, py, run); const c = View.cam, v = View.v.set(px / View.W * 2 - 1, -(py / View.H) * 2 + 1, .5).unproject(c).sub(c.position), k = -c.position.z / v.z; run.aim(c.position.x + v.x * k - run.x - .5, c.position.y + v.y * k); }
};

/* ---- 3D 를 못 쓰는 기기: 간단한 그림 ---- */
const Flat = {
  g: null, W: 1, H: 1,
  resize(w, h) { const c = $('flat'); if (!c || View.ok) return; const k = Math.min(2, window.devicePixelRatio || 1); c.width = w * k; c.height = h * k; this.g = c.getContext('2d'); this.g.setTransform(k, 0, 0, k, 0, 0); this.W = w; this.H = h; },
  frame(t, race, run) { const g = this.g; if (!g) return; const W = this.W, H = this.H, f = View.to || { x: 0, y: 0, w: W, h: H }; const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#8fe6fb'); gr.addColorStop(1, '#1287d0'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; if (run) this.sea(g, t, run, f); else if (race) this.pool(g, t, race, f); },
  pool(g, t, race, f) { const n = race.sw.length, lh = Math.min(62, f.h / n), y0 = f.y + (f.h - lh * n) / 2; race.sw.slice().sort((a, b) => a.lane - b.lane).forEach((s, i) => { const y = y0 + (i + .5) * lh, x = f.x + 34 + (f.w - 68) * clamp(s.d / race.dist, 0, 1); g.strokeStyle = i % 2 ? '#ffd21f' : '#ff5a4e'; g.setLineDash([12, 8]); g.lineWidth = 4; g.beginPath(); g.moveTo(f.x, y + lh / 2); g.lineTo(f.x + f.w, y + lh / 2); g.stroke(); g.setLineDash([]); g.save(); g.translate(x, y + Math.sin(t * 5 + i) * 3 + (s.st === 'sink' ? 14 : 0)); g.globalAlpha = s.st === 'out' ? .25 : s.st === 'sink' || s.dive > 0 ? .55 : 1; g.fillStyle = s.me ? '#ff5a4e' : '#ffffff'; g.beginPath(); g.arc(0, 0, lh * .40, 0, TAU); g.fill(); g.font = `${lh * .5}px sans-serif`; g.fillText('🐶', 0, 2); g.restore(); }); },
  sea(g, t, run, f) { const k = f.h / (run.span + 1.6), X = x => f.x + f.w * .26 + (x - run.x) * k, Y = y => f.y - y * k + 8; this.k = k; this.f = f; g.fillStyle = '#ffe2a6'; g.fillRect(0, Y(-run.span - .7), this.W, this.H); for (const o of run.things) { const x = X(o.x), y = Y(run.bobY(o)); if (o.kind === 'jelly') { g.font = `${k * 1.1}px sans-serif`; g.fillText('🪼', x, y); continue; } g.fillStyle = 'rgba(255,255,255,.92)'; g.beginPath(); g.arc(x, y, k * .6, 0, TAU); g.fill(); g.lineWidth = 3; g.strokeStyle = '#17306b'; g.stroke(); g.fillStyle = '#17306b'; g.font = `700 ${k * (o.kind === 'air' ? .42 : .85)}px Fredoka, sans-serif`; g.fillText(o.kind === 'air' ? 'AIR' : o.ch, x, y + 2); } g.font = `${k * 1.2}px sans-serif`; g.fillText('🐶', X(run.x + run.ox), Y(run.y)); },
  // 「Coach says」: 지금 하는 동작의 그림을 한가운데에 크게(e 가 없으면 치운다)
  deck(e) { const F = UI.free, k = e && [e, F.y, F.w, F.h].join(); if (k === this.e) return; this.e = k; let b = $('flatdo'); if (!e) { if (b) b.remove(); return; } if (!b) { b = document.createElement('div'); b.id = 'flatdo'; b.className = 'flatdo'; $('fx').appendChild(b); } const f = UI.free, L = e.split(' '), s = Math.min(L.length > 1 ? 170 : 230, f.h * .8, f.w * .86 / L.length); b.style.cssText = `left:${f.x + f.w / 2}px;top:${f.y + f.h / 2}px;height:${s}px;font-size:${s * .78}px`; b.innerHTML = L.map(x => `<span style="width:${s}px">${x === '#me' ? myFace({ gog: false }) : pic(x)}</span>`).join(''); },
  pointer(px, py, run) { const f = this.f; if (f) run.aim((px - f.x - f.w * .26) / this.k, (f.y + 8 - py) / this.k); }
};
