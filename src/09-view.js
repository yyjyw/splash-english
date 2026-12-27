/* ===== 장면 연출 =====
   경기 계산(Race)의 값을 3D 로 옮긴다: 선수의 자리·턴·가라앉기, 따라가는 카메라, 심판 펭귄, 코치 수달, 아이템, 집게, 시상대.
   3D 를 못 쓰는 기기에서는 View.ok 가 false 이고 모든 함수가 조용히 아무 일도 하지 않는다(게임은 그대로 할 수 있다). */
const EDGE = 0.8;                       // 벽에 닿았을 때 선수 몸 가운데와 벽 사이(m)
const BLOCK = { y: 0.82, z: -0.58 };    // 출발대 윗면 높이와 서는 자리

/* 카메라 자리: back 뒤로, up 위로, side 옆으로, ahead 앞쪽 어디를 볼지, ly 바라보는 높이, wide 화면이 보여 주는 폭(도) */
const RIGS = {
  chase: { back: 4.2, up: 2.15, side: 1.05, ahead: 2.9, ly: 0.30, wide: 66 },
  under: { back: 3.0, up: -0.62, side: 1.55, ahead: 0.7, ly: -0.85, wide: 66 },
  sink: { back: 2.7, up: -1.05, side: 1.25, ahead: 0.1, ly: -0.95, wide: 60 },
  front: { back: 3.5, up: 1.75, side: 0.9, ahead: -0.5, ly: 1.45, wide: 52 },
  face: { back: 2.9, up: 1.85, side: 0.55, ahead: -0.5, ly: 1.66, wide: 46 },
  class: { back: 5.0, up: 1.75, side: 0.2, ahead: 0, ly: 1.12, wide: 58 },
  tall: { back: 6.2, up: 1.9, side: 0.2, ahead: 0, ly: 1.05, wide: 58 },
  finish: { back: 2.9, up: 1.15, side: 0.75, ahead: 0.4, ly: 0.35, wide: 58 },
  claw: { back: 5.4, up: 2.0, side: 1.9, ahead: 0.6, ly: 1.4, wide: 66 }
};

/* ---- 선수 한 명 ---- */
class Actor {
  constructor(s, look) { this.s = s; this.fig = new Swimmer3(look); this.g = this.fig.g; this.y = 0; this.foam = 0; this.em = 0; this.dir = 1; this.x = laneX(s.lane); this.z = BLOCK.z; this.half = 0; this.bub = 0; this.g.position.set(this.x, 1.6, this.z); }
  update(race, dt, t, mark, fx) {
    const s = this.s, g = this.g, F = this.fig, laps = Math.max(1, Math.round(race.dist / POOL)), lap = Math.min(laps - 1, Math.floor(s.d / POOL + 1e-9)), u = clamp((s.d - lap * POOL) / POOL, 0, 1), dir = this.dir = lap % 2 ? -1 : 1, me = s.me;
    let x = laneX(s.lane), z = lerp(EDGE, POOL - EDGE, u), mode = null, k = 1, face = null, yaw = 0, pitch = 0, roll = 0, bob = 1, ground = null, top = false; if (dir < 0) { z = POOL - z; yaw = Math.PI; }
    const wait = s.st === 'block' || (s.st === 'air' && s.lag > 0), w = 1 - s.turn;
    if (wait) { z = BLOCK.z; ground = BLOCK.y; yaw = 0; if (race.state === 'ready' && mark <= 0) mode = this.hello ? 'wave' : 'stand'; else { mode = 'mark'; k = race.state === 'ready' ? mark : 1; } this.y = 0; }
    else if (s.st === 'air') { const a = clamp(s.t0 / .55, 0, 1); mode = 'air'; z = lerp(BLOCK.z + .2, z, a); this.y = lerp(1.45, -.25, a * a) + Math.sin(a * Math.PI) * .30; bob = 0; }
    else if (s.st === 'done') { this.dt = (this.dt || 0) + dt; mode = this.dt < .35 ? 'glide' : s.rank <= 3 ? 'win' : 'wave'; this.y = ease(this.y, this.dt < .35 ? -.05 : -.22, 6, dt); if (this.dt >= .35) yaw += Math.PI; if (mode === 'win') this.y += F.hop * .35; }
    else if (s.st === 'sink') { mode = 'sink'; this.y = ease(this.y, -1.38, 1.5, dt); }
    else if (s.st === 'out' || s.redT > 0) {      // 집게에 들려 나간다
      const c = s.st === 'out' ? 1.9 + s.outT : 1.9 - s.redT; if (c > 1.05) { mode = 'claw'; bob = 0; this.y = c < 1.35 ? ease(this.y, .1, 8, dt) : .1 + Math.pow(c - 1.35, 1.6) * 2.4; x += Math.sin(t * 6) * .05; } else this.y = ease(this.y, 0, 4, dt); g.visible = c < 4.6; this.claw = c;
    }
    else if (s.t0 < 1.7) { mode = s.t0 < 1.35 ? 'glide' : null; this.y = ease(this.y, -.62 * (1 - smooth(.8, 1.6, s.t0)), 9, dt); }
    else if (s.rise > 0) { const a = 1 - s.rise; mode = 'rise'; this.y = a < .5 ? lerp(-1.3, .62, smooth(0, .5, a)) : lerp(.62, 0, Math.pow((a - .5) * 2, 2)); if (fx && a < .6) for (let i = 0; i < 5; i++) fx.add(x + (Math.random() - .5) * .5, 0, z + (Math.random() - .5) * .5, (Math.random() - .5) * 1.2, 4 + Math.random() * 3, (Math.random() - .5) * 1.2, 1.3, .13, '#e9fbff', 0); }
    else if (s.turn > 0) { mode = w < .42 ? 'tuck' : w < .88 ? 'glide' : null; pitch = Math.PI * smooth(0, .44, w); roll = Math.PI * smooth(.42, .85, w); yaw -= Math.PI; this.y = ease(this.y, w < .8 ? -.5 : 0, 7, dt); }      // 벽 앞에서 앞으로 돌아 벽을 차고 나간다
    else if (s.ride > 0) { mode = 'ride'; const j = t * 5; this.y = ease(this.y, .16 + Math.max(0, Math.sin(j)) * .55, 12, dt); pitch = -Math.cos(j) * .22; bob = .4; }
    else if (s.dive > 0) { mode = 'dive'; const y0 = this.y; this.y = ease(this.y, -1.0, 3.2, dt); pitch = clamp((y0 - this.y) / Math.max(dt, .001) * .35, -.5, .7); }
    else if (s.zap > 0) { mode = 'zap'; this.y = ease(this.y, -.04, 6, dt); }
    else { const y0 = this.y; this.y = ease(this.y, s.stun > 0 ? -.3 : 0, 3.6, dt); pitch = -clamp((this.y - y0) / Math.max(dt, .001) * .35, 0, .6); top = true; if (s.stun > 0) face = 2; }
    g.position.set(x, this.y + (bob ? World.waveAt(x, z, t) * .8 * bob * smooth(-.6, -.1, this.y) : 0), z); g.rotation.set(0, 0, 0); g.quaternion.setFromAxisAngle(_Y, yaw); if (pitch) g.quaternion.multiply(_q1.setFromAxisAngle(_X, pitch)); if (roll) g.quaternion.multiply(_q1.setFromAxisAngle(_Z, roll));
    F.pose(s, { t, mode, k, face }); if (ground != null) F.ground(ground);
    this.x = x; this.z = z; this.mode = mode; this.foam = ease(this.foam, top || (s.ride > 0) ? clamp(.35 + s.v * .35, 0, 1.15) : 0, 3.5, dt); World.sw[s.lane].set(x, s.st === 'out' || wait ? -99 : z, dir, this.foam); World.spd[s.lane] = Math.max(.5, s.v);
    if (fx) this.splash(fx, dt, t, x, z, dir, top, me);
  }
  // 발차기 물보라·손이 들어갈 때 튀는 물·숨 방울
  splash(fx, dt, t, x, z, dir, top, me) {
    const s = this.s, r = Math.random; if (top) {
      this.em += dt * (me ? 46 : 18) * clamp(s.v / 1.5, .35, 2.4) * (s.stroke === 'breast' ? .4 : 1); while (this.em > 1) { this.em--; fx.add(x + (r() - .5) * .34, .02, z - dir * (.72 + r() * .3), (r() - .5) * .9, .7 + r() * 1.5, -dir * r() * 1.1, .55, .035 + r() * .055, '#f4fdff', 0); }
      const h = Math.floor(s.ph * (s.stroke === 'free' || s.stroke === 'back' ? 2 : 1)); if (h !== this.half) { this.half = h; const sd = h % 2 ? .2 : -.2, both = s.stroke === 'fly'; if (s.stroke !== 'breast') for (let i = 0; i < (me ? 7 : 3) * (both ? 2 : 1); i++) fx.add(x + (both ? (i % 2 ? .3 : -.3) : sd) + (r() - .5) * .15, .03, z + dir * (.75 + r() * .15), (r() - .5) * .8, .6 + r() * 1.3, dir * (r() - .3) * .7, .5, .04 + r() * .06, '#f4fdff', 0); }
      if (s.fins > 0) for (const sd of [-.1, .1]) { fx.add(x + sd, .02, z - dir * 1.05, (r() - .5) * .5, .5 + r() * 1.6, -dir * (2.5 + r() * 2.5), .5, .16, r() < .5 ? '#ffb52e' : '#fff3c4', 3); fx.add(x + sd, .04, z - dir * 1.0, (r() - .5) * 1.5, 1 + r() * 2.6, -dir * (1 + r() * 2), .7, .09, '#ffffff', 0); }
    } else if (this.y < -.25 && (s.st === 'swim' || s.st === 'sink')) { this.bub += dt * (s.st === 'sink' ? 16 : 9); while (this.bub > 1) { this.bub--; fx.bubbles(x, this.g.position.y + .1, z + dir * .4, 1, .3, .07); } }
  }
  dispose() { this.fig.dispose(); if (this.tag) { this.tag.material.map.dispose(); this.tag.material.dispose(); if (this.tag.parent) this.tag.parent.remove(this.tag); } }
}

const View = {
  ok: false, scene: null, mode: '', race: null, act: [], me: null, extra: [], fly: new Map(), t: 0, W: 1, H: 1, low: 0, free: null, mark: -1, kick: 0, shake: 0, focus: null, calm: false,
  init(cv) {
    this.calm = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches; if (!hasThree()) return false;
    try {
      THREE.ColorManagement.enabled = false; const R = this.R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); R.outputColorSpace = THREE.LinearSRGBColorSpace; R.setClearColor('#8fdcff');
      cv.addEventListener('webglcontextlost', e => e.preventDefault());
      initUniforms(); initFigure(); this.cam = new THREE.PerspectiveCamera(50, 1, .06, 700); this.fx = new Spray(1500); this.rig = Object.assign({ yaw: 0, x: 0, z: 0 }, RIGS.front); this.v = new THREE.Vector3(); this.ok = true;
    } catch (e) { this.ok = false; }
    this.px = Math.min(2, window.devicePixelRatio || 1); return this.ok;
  },
  resize(w, h) { this.W = w; this.H = h; if (!this.ok) return; this.R.setPixelRatio(this.px); this.R.setSize(w, h, false); this.fx.m.uniforms.uPx.value = h * this.px; },
  // 화면에서 게임 판에 가리지 않는 자리(px). 카메라가 이 안의 가운데에 선수를 둔다
  setFree(x, y, w, h) { const f = { x, y, w: Math.max(60, w), h: Math.max(60, h) }; if (!this.free) this.free = Object.assign({}, f); this.to = f; },

  /* ---- 장면 만들기 ---- */
  clear() { for (const a of this.act) a.dispose(); for (const e of this.extra) free(e.m); for (const m of this.fly.values()) free(m); this.act = []; this.extra = []; this.fly.clear(); this.me = this.ref = this.coach = this.ring = this.dolphins = this.podiumOn = null; this.race = null; if (this.rig) this.rig.v = 0; for (const v of World.sw || []) v.set(0, -99, 1, 0); },
  drop(m) { free(m, false); },      // 경기 중에 물건 하나를 치운다(모양은 다음에 또 쓴다)
  world(venue, meet) {
    if (!this.scene || World.venue !== venue || World.scene !== this.scene) { if (World.scene) World.dispose(); this.scene = World.build(venue, meet); this.scene.add(this.fx.o); } else World.board({ title: meet ? meet.en : 'Splash English', sub: meet ? meet.ko : '어푸어푸 잉글리시' });
    if (World.crowd) for (const m of World.crowd) m.count = Math.ceil(m.full * (this.low ? .45 : 1)); World.joy.value = .22; World.flags.visible = true; for (const b of World.signs) b.visible = true;
  },
  myLook(ring, gog = true) { const c = CAPS[Store.d.cap] || CAPS[0]; return { cap: c[1], suit: c[2], pup: PUPS[Store.d.pup] || PUPS.cream, flag: 'kr', ring, gog }; },
  idle(i) { return { i, me: i === 0, q: 1, ph: 0, gulp: 0, st: 'block', stroke: 'free', combo: 0, slowT: 0, stun: 0, ink: 0, zap: 0, fins: 0, turn: 0, lane: 2 }; },
  // 첫 화면: 3번 출발대에 선 내 선수
  lobby() {
    if (!this.ok) return; this.clear(); this.world('town'); const f = new Swimmer3(this.myLook(false)); this.scene.add(f.g); f.g.position.set(laneX(2), 1.6, BLOCK.z); this.act = [{ fig: f, dispose: () => f.dispose() }]; this.hero = f; this.heroS = this.idle(0); this.mode = 'lobby'; this.hi = 2; World.flags.visible = World.signs[1].visible = false;
    const o = this.coach = new Coach3(); this.scene.add(o.g); this.extra.push({ m: o.g });
    // 아빠는 튜브를 끼고 둥둥, 엄마는 출발대 옆에서 구경
    const dad = new Swimmer3(Object.assign(castLook('dad'), { ring: true })), mom = new Swimmer3(castLook('mom')), Sd = this.idle(4), Sm = this.idle(5); this.scene.add(dad.g); this.scene.add(mom.g);
    this.extra.push({ m: dad.g, up: t => { dad.pose(Sd, { t, mode: 'stand', face: Math.sin(t * .7) > .6 ? 2 : 0 }); dad.g.position.set(laneX(2) + 1.95 + Math.sin(t * .35) * .15, World.waveAt(3, 1.4, t) - .30, .75 + Math.cos(t * .3) * .12); dad.g.rotation.set(Math.sin(t * 1.1) * .05, -.5 + Math.sin(t * .25) * .35, Math.sin(t * .9) * .07); } });
    this.extra.push({ m: mom.g, up: t => { mom.pose(Sm, { t, mode: Math.sin(t * .4) > .7 ? 'wave' : 'stand' }); mom.g.position.set(laneX(2) - 1.25, .22, -1.7); mom.g.rotation.y = .12; mom.ground(.22); } }); this.snap = true;
  },
  dress() { if (this.mode === 'lobby') this.lobby(); },
  // 경기·수업 준비
  setup(race, ring) {
    if (!this.ok) return; this.clear(); this.race = race; const M = race.meet; this.world(M ? M.venue : 'town', M); this.mode = 'race'; this.mark = -1; this.focus = null; this.kick = 0; let ci = 0;
    for (const s of race.sw) { let look; if (s.me) look = this.myLook(ring); else { let c; do c = CAPS[ci++ % 8]; while (c === CAPS[Store.d.cap]); look = { cap: c[1], suit: c[2], pup: PUPS[s.who.pup], flag: s.c }; } const a = new Actor(s, look); a.look = look; a.col = look.cap; this.scene.add(a.g); this.act.push(a); if (s.me) this.me = a; else { a.tag = this.nameTag(s); this.scene.add(a.tag); } }
    if (race.kind === 'meet') { this.ref = new Penguin3(); this.scene.add(this.ref.g); this.extra.push({ m: this.ref.g }); this.ring = mesh(paint(put(new THREE.TorusGeometry(1.05, .05, 8, 40), 0, 0, 0, Math.PI / 2), '#ff2f3a'), toyMat({ glow: 1, alpha: .9, trans: true, depth: false })); this.ring.renderOrder = 8; this.ring.visible = false; this.scene.add(this.ring); this.extra.push({ m: this.ring }); }
    else { this.coach = new Coach3(); this.scene.add(this.coach.g); this.extra.push({ m: this.coach.g }); World.signs[1].visible = false; }
    this.dolphins = new Map(); Object.assign(this.rig, RIGS.front, { yaw: Math.PI - .3, x: laneX(2), z: BLOCK.z }); this.snap = true;
  },
  nameTag(s) { const t = canvasTex(256, 84, g => { g.font = '40px Jua, sans-serif'; const w = Math.min(248, g.measureText(s.name).width + 92), x = 128 - w / 2; g.fillStyle = 'rgba(12,32,74,.82)'; g.beginPath(); g.roundRect(x, 10, w, 60, 30); g.fill(); g.save(); g.beginPath(); g.roundRect(x + 14, 24, 48, 32, 6); g.clip(); g.translate(x + 14, 24); Flags.draw(s.c, g, 48, 32); g.restore(); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText(s.name, x + 74, 42); }), m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthWrite: false })); m.scale.set(1.5, .49, 1); m.renderOrder = 9; return m; },
  // 시상대: top = [{ look, me }] 1·2·3 등, 나머지면 나는 옆에 서서 손을 흔든다
  podium(top, mine, meet) {
    if (!this.ok) return; const V = World.venue; this.clear(); this.world(V, meet); this.mode = 'podium'; this.podiumOn = { t: 0, me: mine }; const Z = -6.2, b = prop('box3'); b.position.set(0, .22, Z); this.scene.add(b); this.extra.push({ m: b }); World.joy.value = 1;
    const at = [[0, 1.72], [1.55, 1.27], [-1.55, .97]], mc = ['#ffcf33', '#d5dee9', '#e0975a']; const add = (look, x, y, z, mode, i, medal) => { const f = new Swimmer3(look); this.scene.add(f.g); f.g.position.set(x, y, z); f.g.rotation.y = 0; const S = this.idle(i), a = { fig: f, dispose: () => f.dispose(), pod: { S, y, mode } }; if (medal) { const m = prop('medal', { color: medal, glow: .25 }); m.scale.setScalar(1.5); m.position.set(0, .16, .23); f.g.add(m); a.medal = m; } this.act.push(a); };
    top.slice(0, 3).forEach((o, i) => add(o.look, at[i][0], at[i][1], Z, 'win', i, mc[i])); if (mine) add(this.myLook(false), 2.9, .22, Z + 1.5, 'wave', 0);
    this.snap = true;
  },

  /* ---- 이야기 장면 ----
     옆 갑판에 등장인물이 나란히 서고, 말하는 사람 쪽으로 카메라가 조금 다가간다 */
  story(cast, venue) {
    if (!this.ok) return; this.clear(); this.world(venue || 'town'); this.mode = 'story'; this.cast = {}; this.say = null; const L = cast.filter(w => w !== 'say'), n = L.length, X = -HALF_X - 2.0; const W = w => w === 'dad' ? 1.6 : w === 'bean' ? 1.0 : 1.22, total = L.reduce((a, w) => a + W(w), 0); let z = 14 + total / 2;
    for (const w of L) {
      const c = this.cast[w] = { w, z: z - W(w) / 2, y: .22, act: '', face: 0, t: 0 }; z -= W(w);
      if (w === 'ref') { c.p = new Penguin3(); c.g = c.p.g; this.scene.add(c.g); c.h = 1.55; } else if (w === 'otter') { c.o = new Otter3(); c.g = new THREE.Group(); c.o.g.rotation.set(-Math.PI / 2, Math.PI, 0, 'YXZ'); c.o.g.position.y = .82; c.g.add(c.o.g); this.scene.add(c.g); c.h = 1.5; }
      else { const f = c.f = new Swimmer3(w === 'me' ? this.myLook(false, false) : castLook(w)); c.g = f.g; this.scene.add(f.g); c.S = this.idle(L.indexOf(w)); this.act.push({ fig: f, dispose: () => f.dispose() }); c.h = w === 'dad' ? 2.0 : w === 'bean' ? 1.0 : 1.5; }
      if (!c.f) this.extra.push({ m: c.g }); c.x = X;
    }
    this.mid = 14; this.span = total; this.snap = true;
  },
  // 한 마디: 말하는 사람의 표정과 몸짓을 바꾼다
  line(who, face, act) { this.kick = 0; if (!this.ok || this.mode !== 'story') return; const c = this.cast[who]; this.say = c ? who : null; if (!c) return; c.face = face || 0; c.act = act || ''; c.t = 0; this.talk = 2.2; if (act === 'sink') { this.fx.burst(1.25 - HALF_X, .1, c.z, 90, 3.8, .13); World.ripple(1.25 - HALF_X, c.z, 1.4); } },
  storyFrame(dt, t) {
    this.talk = Math.max(0, (this.talk || 0) - dt);
    for (const w in this.cast) {
      const c = this.cast[w], on = this.say === w, talk = on && this.talk > 0; c.t += dt; let x = c.x, y = c.y, sink = c.act === 'sink' && c.t < 60; if (sink) { x = .85 - HALF_X; y = -.62 + Math.sin(t * 1.7) * .10; if (Math.random() < dt * 14) this.fx.bubbles(x, -.1, c.z, 1, .5); }
      const yaw = Math.PI / 2 + (this.say && !on && this.cast[this.say] ? clamp((this.cast[this.say].z - c.z) * -.18, -.38, .38) : 0), hop = talk ? Math.abs(Math.sin(t * 9)) * .035 : 0;
      if (c.f) { const mode = sink ? 'stand' : c.act === 'win' || c.act === 'wave' || c.act === 'sad' ? (c.act === 'sad' || c.t < 4 ? c.act : 'stand') : 'stand', f = talk && Math.sin(t * 15) > .1 && [0, 1, 5].includes(c.face) ? (c.face === 1 ? 0 : 1) : c.face; c.f.pose(c.S, { t: t + c.z, mode, face: f }); c.g.position.x = x; c.g.position.z = c.z; c.g.rotation.set(0, yaw, sink ? Math.sin(t * 2) * .12 : 0); if (sink) c.g.position.y = y; else c.f.ground(y + hop); }
      else if (c.p) { c.p.update(t, !(c.face === 5 && Math.floor(t / 1.6) % 2), false, dt); c.g.position.set(x, 1.05 + Math.sin(t * 1.6) * .06 + hop, c.z); c.g.rotation.y = yaw; } else { c.o.update(t, talk, true); c.g.position.set(x, y + hop, c.z); c.g.rotation.y = yaw; }
    }
    const s = this.say && this.cast[this.say], sunk = s && s.act === 'sink', asp = this.free.w / this.free.h, V = .70, tv = Math.tan(V / 2), full = Math.max(1.32 / tv, (this.span / 2 + .35) / (tv * asp)), D = Math.min(full, s ? 6.4 : 11), f = sunk ? .85 : s ? lerp(.22, .85, smooth(1, 1.7, full / D)) : 0, r = this.snap ? 1 : 0;
    this.camZ = r ? this.mid : ease(this.camZ, lerp(this.mid, s ? s.z : this.mid, f), 2.6, dt); this.camD = r ? D : ease(this.camD, D * (s ? .93 : 1), 2, dt); this.camL = ease(this.camL || 0, sunk ? 1 : 0, 3, dt); this.rig.v = V;
    const c = this.cam, X = -HALF_X - 2, k = this.camL, wx = .85 - HALF_X; c.position.set(lerp(X + this.camD, wx + Math.max(3.1, 1.1 / (tv * asp)), k), lerp(1.62, 1.35, k), this.camZ + Math.sin(t * .3) * .12); c.lookAt(lerp(X, wx, k), lerp(1.22, .42, k), this.camZ);
  },

  /* ---- 경기에서 일어난 일을 연출로 ---- */
  event(e) {
    if (!this.ok || this.mode !== 'race') return; const a = e.s && this.act[e.s.i], fx = this.fx, x = a ? a.x : 0, z = a ? a.z : 0, me = e.s && e.s.me, dir = a ? a.dir : 1;
    if (e.type === 'plunge') { fx.burst(x, .05, z, me ? 60 : 26, 3.4, .11); fx.burst(x, .05, z, me ? 26 : 10, 1.6, .16); World.ripple(x, z, 1); }
    if (e.type === 'turn') { World.ripple(x, z, .8); fx.burst(x, .05, z, me ? 26 : 10, 2, .09); fx.bubbles(x, -.5, z, 14, .7); }
    if (e.type === 'right' && me) { this.kick = e.grade === 'perfect' ? 1 : e.grade === 'great' ? .7 : .45; const n = e.grade === 'perfect' ? 44 : 22; for (let i = 0; i < n; i++) fx.add(x + (Math.random() - .5) * .5, .05, z - dir * (.6 + Math.random() * .5), (Math.random() - .5) * 2.4, 1.5 + Math.random() * 2.8, -dir * (1 + Math.random() * 3), .9, .09, '#ffffff', 0); }
    if (e.type === 'gulp') { fx.burst(x, .1, z + dir * .4, me ? 22 : 8, 1.8, .08, '#bdeeff'); }
    if (e.type === 'sink') { fx.burst(x, .05, z, 20, 1.6, .1); fx.bubbles(x, -.3, z, 40, .8, .1); World.ripple(x, z, 1); }
    if (e.type === 'rescue') { fx.burst(x, .05, z, me ? 110 : 30, 5, .14); World.ripple(x, z, 1.4); }
    if (e.type === 'surface') { fx.burst(x, .05, z, 24, 2, .09); World.ripple(x, z, .9); }
    if (e.type === 'dive') { fx.burst(x, .05, z, 26, 1.9, .09); World.ripple(x, z, 1); fx.bubbles(x, -.3, z, 18, .7); }
    if (e.type === 'finish') { fx.burst(x, .05, z + dir * .6, 30, 2.6, .1); if (me) World.joy.value = 1; }
    if (e.type === 'throw' && e.item === 'ink') { const o = prop('octo'); o.scale.setScalar(1.1); this.scene.add(o); let q = 0; this.extra.push({ m: o, up: (t, dt) => { q += dt; const A = this.act[e.s.i]; o.position.set(A.x + .9, lerp(-1, .25, smooth(0, .25, q)) - smooth(1.0, 1.5, q) * 1.6, A.z + A.dir * .7); o.rotation.y = A.dir > 0 ? 0 : Math.PI; o.scale.setScalar(1.1 + Math.sin(q * 20) * .05 * (q < .8)); return q > 1.6; } }); }
    if (e.type === 'use' && e.item === 'dolphin') { const d = prop('dolphin'); d.scale.setScalar(1.35); this.scene.add(d); fx.burst(x, .05, z, 40, 3, .11); let q = 0; this.extra.push({ m: d, up: (t, dt) => { q += dt; const A = this.act[e.s.i], on = A.s.ride > 0; if (on) { d.position.copy(A.g.position).add(this.v.set(0, -.40, -.05 * A.dir)); d.quaternion.copy(A.g.quaternion); if (Math.random() < .5) fx.add(A.x + (Math.random() - .5) * .8, .05, A.z - A.dir * .9, (Math.random() - .5) * 2, 1 + Math.random() * 2.4, -A.dir * 2, .7, .1, '#ffffff', 0); this.out = 0; } else { d.position.y -= dt * 1.8; d.rotateX(dt * .9); d.position.z += A.dir * dt * 2.4; if (d.position.y < -1.9) return true; } return q > 8; } }); }
    if (e.type === 'use' && e.item === 'fins') { this.kick = me ? 1 : this.kick; fx.burst(x, .05, z - dir, 40, 3, .1); }
    if (e.type === 'hit') this.hit(e, x, z, a);
    if (e.type === 'dodge') { if (e.how === 'shield') { for (let i = 0; i < 40; i++) { const p = Math.random() * TAU, q = Math.random() * Math.PI; fx.add(x + Math.cos(p) * Math.sin(q) * .8, Math.abs(Math.cos(q)) * .8, z + Math.sin(p) * Math.sin(q) * 1.1, Math.cos(p) * 2, 1.4 * Math.random(), Math.sin(p) * 2, .6, .08, '#bff4ff', 0); } } else if (e.how === 'dive') { fx.burst(x, .05, z, 60, 3, .12); World.ripple(x, z, 1.2); } else fx.burst(x, .5, z, 40, 3, .1, '#ffe14d'); }
    if (e.type === 'card' && this.ref) { this.ref.showCard(e.red); }
  },
  hit(e, x, z, a) {
    const fx = this.fx, me = e.s.me; World.ripple(x, z, 1.4); if (me) this.shake = 1;
    if (e.item === 'balloon') { fx.burst(x, .3, z, 80, 3.6, .13, '#c9f3ff'); fx.burst(x, .4, z, 16, 2.6, .12, '#ff5f86'); }
    if (e.item === 'duck') { fx.burst(x, .1, z, 90, 4, .14); const d = prop('duck'); this.scene.add(d); let q = 0; this.extra.push({ m: d, up: (t, dt) => { q += dt; const k = smooth(.9, 1.5, q); d.position.set(x + (x > laneX(e.s.lane) - .1 ? 1 : -1) * k * 1.0, .42 * (1 - k) + World.waveAt(x, z, t) + Math.abs(Math.sin(q * 9)) * .25 * Math.max(0, 1 - q), q < .9 ? a.z : z + (a.z - z) * 0 + 0); if (q < .9) z = a.z; d.scale.setScalar(1.15 * (1 - smooth(2.6, 3.2, q)) + .001); d.rotation.y = q * 1.4 + (a.dir < 0 ? Math.PI : 0); return q > 3.2; } }); }
    if (e.item === 'jelly') { const d = prop('jelly'); this.scene.add(d); let q = 0; this.extra.push({ m: d, up: (t, dt) => { q += dt; d.position.set(a.x, a.g.position.y + .48 + Math.sin(q * 30) * .02 + smooth(1.4, 2, q) * 1.6, a.z + a.dir * .25); d.scale.setScalar(1 - smooth(1.7, 2.1, q)); if (q < 1.4) for (let i = 0; i < 2; i++) { const p = Math.random() * TAU; fx.add(a.x + Math.cos(p) * .5, .1 + Math.random() * .6, a.z + Math.sin(p) * .8, Math.cos(p) * 1.5, (Math.random() - .3) * 2, Math.sin(p) * 1.5, .25, .10, Math.random() < .5 ? '#fff27a' : '#ffffff', 3); } return q > 2.1; } }); }
    if (e.item === 'ink') { fx.smoke(x, .35, z + a.dir * .4, 34, '#3a1a5c', 1.3, .55); fx.burst(x, .2, z, 26, 2.2, .1, '#4a2473'); }
  },
  // 날아가는 물건
  flights(dt, t) {
    const race = this.race, live = new Set(); let warn = 0;
    for (const f of race.fly) {
      live.add(f); let m = this.fly.get(f); if (!m) { m = prop(f.k === 'ink' ? 'balloon' : f.k, f.k === 'ink' ? { color: '#4a2473' } : f.k === 'balloon' ? { color: pick(['#ffffff', '#ffe14d', '#8fe0ff']) } : {}); if (f.k === 'jelly') m.scale.setScalar(.95); this.scene.add(m); this.fly.set(f, m); }
      const A = this.act[f.from.i], B = this.act[f.to.i], u = clamp(f.t / f.T, 0, 1), sx = lerp(A.x, B.x, u), sz = lerp(A.z, B.z, u); if (f.to.me) warn = Math.max(warn, u);
      if (f.k === 'balloon' || f.k === 'ink') { m.position.set(sx, .5 + 4 * u * (1 - u) * 2.6, sz); m.rotation.set(u * 9, u * 5, 0); m.scale.setScalar(f.k === 'ink' ? .75 : 1.25); if (f.k === 'ink' && Math.random() < .6) this.fx.add(m.position.x, m.position.y, m.position.z, 0, 0, 0, .5, .3, '#4a2473', 3); }
      if (f.k === 'duck') { const d = smooth(.62, 1, u); m.position.set(B.x, lerp(5.2, .4, d * d) + Math.sin(t * 9) * .08 * (1 - d), B.z); m.scale.setScalar(lerp(.3, 1.35, smooth(0, .5, u))); m.rotation.y = t * 3; }
      if (f.k === 'jelly') { m.position.set(sx, u < .75 ? -.55 + Math.sin(t * 8) * .1 : lerp(-.55, .5, smooth(.75, 1, u)), sz); if (Math.random() < .5) this.fx.bubbles(sx, m.position.y, sz, 1, .5); }
    }
    for (const [f, m] of this.fly) if (!live.has(f)) { this.drop(m); this.fly.delete(f); }
    if (this.ring) { this.ring.visible = warn > 0; if (warn) { const k = lerp(1.9, .8, warn) + Math.sin(t * 16) * .05; this.ring.position.set(this.me.x, .10, this.me.z); this.ring.scale.set(k, 1, k); this.ring.rotation.y = t * 2; } }
  },

  /* ---- 한 장면 그리기 ---- */
  frame(dt) {
    this.t += dt; if (!this.ok || !(this.mode === 'sea' ? Sea.scene : this.scene)) return; const t = this.t; World.tick(dt); this.fit(dt);
    if (this.mode === 'race') this.raceFrame(dt, t); else if (this.mode === 'lobby') this.lobbyFrame(dt, t); else if (this.mode === 'podium') this.podiumFrame(dt, t); else if (this.mode === 'story') this.storyFrame(dt, t); else if (this.mode === 'sea') Sea.frame(dt, t);
    this.extra = this.extra.filter(e => { if (e.up && e.up(t, dt)) { this.drop(e.m); return false; } return true; });
    this.fx.flush(); this.lens(dt); this.R.render(this.mode === 'sea' ? Sea.scene : this.scene, this.cam); this.pace(dt);
  },
  fit(dt) { const f = this.free, g = this.to; if (!f) { this.setFree(0, 0, this.W, this.H); return; } for (const k of ['x', 'y', 'w', 'h']) f[k] = this.snap ? g[k] : ease(f[k], g[k], 7, dt); },
  // 가리지 않는 자리에 맞춰 화면각과 중심을 옮긴다
  lens(dt) {
    const f = this.free, W = this.W, H = this.H, c = this.cam, asp = f.w / f.h, wide = (this.rig.wide * clamp(.62 + asp * .22, .74, 1) + this.kick * (this.calm ? 0 : 7)) * Math.PI / 180, v = this.rig.v || clamp(2 * Math.atan(Math.tan(wide / 2) / asp), .72, 1.12); this.kick = ease(this.kick, 0, 1.6, dt); this.shake = ease(this.shake, 0, 4, dt); this.snap = false;
    c.fov = clamp(2 * Math.atan(Math.tan(v / 2) * H / f.h) * 180 / Math.PI, 10, 130); c.aspect = W / H; c.setViewOffset(W, H, W / 2 - (f.x + f.w / 2), H / 2 - (f.y + f.h / 2), W, H); c.updateMatrixWorld();
    const un = this.mode === 'sea' ? 2 : c.position.y < 0 ? 1 : 0; U.uUnder.value = un; if (this.scene && this.mode !== 'sea') { World.dry.visible = !un; World.under.visible = !!un; this.scene.background = un ? U.uDeep.value : null; }
  },
  rigTo(R, yaw, x, z, rate, dt) {
    const r = this.rig, s = this.snap; for (const k in R) r[k] = s ? R[k] : ease(r[k], R[k], rate, dt); if (yaw - r.yaw > Math.PI) r.yaw += TAU; if (r.yaw - yaw > Math.PI) r.yaw -= TAU; r.yaw = s ? yaw : ease(r.yaw, yaw, rate * .8, dt); r.x = s ? x : ease(r.x, x, rate, dt); r.z = s || Math.abs(r.z - z) > 6 ? z : ease(r.z, z, 9, dt);
    const c = this.cam, sn = Math.sin(r.yaw), cs = Math.cos(r.yaw), q = this.calm ? 0 : this.shake * .12, j = () => (Math.random() - .5) * q; c.position.set(r.x + r.side * cs - r.back * sn + j(), r.up + j(), r.z - r.side * sn - r.back * cs + j()); const d = this.aheadDir = s ? Math.cos(yaw) : ease(this.aheadDir ?? 1, Math.cos(yaw), rate, dt); c.up.set(0, 1, 0); c.lookAt(r.x, r.ly, r.z + r.ahead * d);
  },
  raceFrame(dt, t) {
    const race = this.race, me = this.me, s = me.s; for (const a of this.act) a.update(race, dt, t, this.mark, this.fx); this.flights(dt, t);
    // 이름표: 물 위에 있을 때만
    for (const a of this.act) if (a.tag) { const v = race.state !== 'ready' && a.s.st !== 'out' && a.g.visible && this.cam.position.y > 0 && a.s.st !== 'done'; if (v) { a.tag.position.set(a.x, .95 + (a.s.ride > 0 ? .7 : 0), a.z); const d = a.tag.position.distanceTo(this.cam.position), ahead = (a.z - this.cam.position.z) * (this.aheadDir ?? 1); a.tag.visible = ahead > 2.6; const k = clamp(d * .115, .55, 1.7); a.tag.scale.set(1.5 * k, .49 * k, 1); } else a.tag.visible = false; }
    this.claws(dt, t);
    // 카메라
    if (race.state === 'ready') { const m = this.focus != null ? this.act[this.focus] : me, close = this.focus != null; if (this.mark >= 0) this.rigTo(RIGS.chase, 0, me.x, BLOCK.z, 2.6, dt); else if (this.coach) this.rigTo(this.free.w > this.free.h * 1.1 ? RIGS.class : RIGS.tall, Math.PI + Math.sin(t * .4) * .06, me.x - .5, BLOCK.z, 3, dt); else this.rigTo(close ? RIGS.face : RIGS.front, Math.PI - (close ? .25 : .32) + Math.sin(t * .5) * .05, m.x, BLOCK.z, close ? 4.5 : 3, dt); }
    else { const h = me.dir > 0 ? 0 : Math.PI, red = s.redT > 0 || s.st === 'out', R = red ? RIGS.claw : s.st === 'sink' ? RIGS.sink : s.dive > .15 ? RIGS.under : s.st === 'done' ? RIGS.finish : RIGS.chase; this.rigTo(R, h, me.x, s.st === 'air' && s.lag > 0 ? BLOCK.z : me.z, R === RIGS.chase ? 2.6 : 3.4, dt); }
    if (this.ref) { const r = this.ref, ready = race.state === 'ready', dir = ready ? 1 : (this.aheadDir ?? 1), z = clamp(this.rig.z + dir * 6.2, -1, POOL + 1), g = r.g; g.position.set(this.snap ? me.x - dir * 1.9 : ease(g.position.x, me.x - dir * 1.9, 3, dt), 1.25 + Math.sin(t * 1.6) * .08, this.snap ? z : ease(g.position.z, z, 4, dt)); r.update(t, race.ref.go, race.ref.warn, dt); g.rotation.y = Math.atan2(this.cam.position.x - g.position.x, this.cam.position.z - g.position.z); g.visible = !ready && this.cam.position.y > 0; }
    if (this.coach) { const o = this.coach, d = me.dir, ready = race.state === 'ready'; this.coachZ = ready ? .95 : Math.abs((this.coachZ ?? 0) - me.z) > 9 ? me.z : ease(this.coachZ ?? me.z, clamp(me.z + d * .95, 1, POOL - 1), 3, dt); const x = laneX(3) + .35; o.g.position.set(x, World.waveAt(x, this.coachZ, t) - .03, this.coachZ); o.g.rotation.set(0, (d > 0 ? 0 : Math.PI) + (ready ? .30 + Math.sin(t * .5) * .12 : .55 * d), Math.sin(t * 1.5) * .06, 'YXZ'); o.update(t, this.talk > 0); this.talk = Math.max(0, (this.talk || 0) - dt); if (!ready && Math.random() < dt * 14) this.fx.add(x + (Math.random() - .5) * .3, .02, this.coachZ - d * .75, (Math.random() - .5), .7 + Math.random(), -d * Math.random(), .5, .06, '#ffffff', 0); }
    World.joy.value = ease(World.joy.value, race.state === 'end' ? .9 : .22 + .4 * smooth(race.dist - 18, race.dist, s.d) + this.kick * .25, 2, dt);
  },
  // 빨간 카드: 인형뽑기 집게가 내려와 건져 간다
  claws(dt, t) { for (const a of this.act) { if (!(a.s.redT > 0 || a.s.st === 'out')) continue; if (!a.cm) { a.cm = prop('claw'); this.scene.add(a.cm); this.extra.push({ m: a.cm }); } const c = a.claw || 0, m = a.cm; m.position.set(a.x, c < 1.05 ? lerp(9, .62, smooth(0, 1, c)) : a.g.position.y + .52, a.z); m.rotation.y = c < 1.05 ? c * 2 : m.rotation.y; const q = c < 1 ? 1.12 : 1; m.scale.set(q, 1, q); m.visible = c < 4.6; } },
  lobbyFrame(dt, t) {
    const f = this.hero, S = this.heroS; this.hi = Math.max(0, (this.hi || 0) - dt); if (Math.random() < dt * .16 && !this.hi) this.hi = 1.8; f.pose(S, { t, mode: this.party > 0 ? 'win' : this.hi > 0 ? 'wave' : 'stand' }); this.party = Math.max(0, (this.party || 0) - dt); f.g.rotation.y = Math.sin(t * .5) * .12; f.ground(BLOCK.y); f.g.position.z = BLOCK.z - .1;
    const o = this.coach; o.g.position.set(laneX(2) - 1.75, World.waveAt(0, 1.5, t) - .02, .85); o.g.rotation.set(0, .30 + Math.sin(t * .4) * .15, Math.sin(t * 1.3) * .05, 'YXZ'); this.talk = Math.max(0, (this.talk || 0) - dt); o.update(t, this.talk > 0); this.rigTo(this.free.w > this.free.h * 1.25 ? { back: 6.4, up: 1.75, side: .3, ahead: 0, ly: 1.12, wide: 62 } : { back: 7.6, up: 2.1, side: .2, ahead: 0, ly: 1.05, wide: 52 }, Math.PI + Math.sin(t * .22) * .10, laneX(2) + .1, BLOCK.z, 3, dt);
  },
  podiumFrame(dt, t) {
    const P = this.podiumOn; P.t += dt; for (const a of this.act) { a.fig.pose(a.pod.S, { t, mode: a.pod.mode }); a.fig.ground(a.pod.y); if (a.medal) { a.medal.position.y = .20; } }
    if (Math.random() < dt * 9) this.fx.confetti(0, 3.6, -5.6, 8, 8); this.rigTo({ back: 7.2 - Math.min(1, P.t * .4) * .9, up: 2.5, side: .3, ahead: 0, ly: 1.90, wide: P.me ? 68 : 54 }, Math.PI + Math.sin(t * .3) * .12, P.me ? .6 : 0, -6.2, 2.5, dt);
  },
  // 느린 기기: 화면 배율 → 관중 → 만화 테두리 차례로 줄인다
  pace(dt) { const P = this.pc || (this.pc = { s: 0, n: 0 }); if (dt > .25) return; P.s += dt; if (++P.n < 70) return; const a = P.s / P.n; P.s = P.n = 0; if (a < .030 || this.fixed) return;
    if (a > .036 && this.low === 1) { this.low = 2; Ink.show(this.scene, false); if (Sea.scene) Ink.show(Sea.scene, false); }
    if (a > .036 && !this.low) { this.low = 1; if (World.crowd) for (const m of World.crowd) m.count = Math.ceil(m.full * .45); }
    if (this.px > .8) { this.px = Math.max(.75, this.px * .78); this.resize(this.W, this.H); }
  },
  // 3D 자리를 화면 좌표(px)로: 말풍선·글자 연출에 쓴다
  screen(o, up = .9) { if (!this.ok) return null; const p = o === 'me' ? this.me && this.me.g.position : o === 'coach' ? this.coach && this.coach.g.position : o; if (!p) return null; const v = this.v.copy(p); v.y += up; v.project(this.cam); return { x: (v.x * .5 + .5) * this.W, y: (-v.y * .5 + .5) * this.H, on: v.z < 1 }; }
};
