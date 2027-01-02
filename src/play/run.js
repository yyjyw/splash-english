// 한 판의 진행: 카메라, 답 문, 맞힘·틀림, 공기 방울, 연속 정답, 친구와 물건을 모두 여기서 맞물린다
import * as T from 'three';
import { thing } from '../world/things.js';
import { LANE } from '../world/pool.js';
import { CFG } from '../config.js';
import { Swimmer } from './swimmer.js';
import { Gate, full, pick } from './segs.js';
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const CHEER = ['Great!', 'Awesome!', 'Nice one!', 'Super!', 'Well done!', 'You got it!'], HOT = ['Splash-tastic!', 'Amazing!', 'Unstoppable!', 'Fin-tastic!'], NICE = ['Nice!', 'Yes!', 'Good listening!'];
// ── 카메라: 선수를 뒤에서 따라가고, 잠수하면 물속으로 내려간다 ──
// 움직임은 모두 용수철로 푼다(정확한 풀이라 화면이 1초에 30번이든 120번이든 같은 길을 가고, 갑자기 출발하거나 멈추지 않는다)
//   ease: 넘치지 않고 부드럽게 다가간다 · ring: 한 번 툭 치면 몇 번 흔들리다 잦아든다 · s 값, u 빠르기
const ease = (s, u, i, to, w, dt) => { const e = Math.exp(-w * dt), d = s[i] - to, k = (u[i] + w * d) * dt; u[i] = (u[i] - w * k) * e; return s[i] = to + (d + k) * e; };
const ring = (s, u, i, w, z, dt) => { const a = z * w, wd = w * Math.sqrt(1 - z * z), e = Math.exp(-a * dt), c = Math.cos(wd * dt), n = Math.sin(wd * dt) / wd, x = s[i], v = u[i]; s[i] = e * (x * c + (v + a * x) * n); u[i] = e * (v * c - (a * v + w * w * x) * n); return s[i]; };
const H = 0, DIP = 1, KICK = 2, PX = 3, PY = 4, PZ = 5, LX = 6, LY = 7, LZ = 8, FOV = 9, SX = 10, SY = 11;   // PZ·LZ 는 선수 앞뒤 자리에서 잰 거리
export class Rig {
  constructor(cam) { this.c = cam; this.p = new T.Vector3(0, 3, 8); this.l = new T.Vector3(); this.s = new Float64Array(12); this.u = new Float64Array(12); this.s[PY] = 3; this.s[PZ] = 8; this.s[FOV] = this.fov = 60; this.shake = 0; this.q0 = 0; this.kick = 0; this.roll = 0; this.dip = 0; this.t = 0; }
  // 값 하나를 새로 놓고, 그 빠르기를 적어 둔다(장면이 바뀔 때 멈칫하지 않고 이어 가려고)
  set(i, v, dt, snap) { this.u[i] = snap || !(dt > 1e-4) ? 0 : (v - this.s[i]) / dt; return this.s[i] = v; }
  chase(sw, dt, eng, snap) {
    // 출발 전 인사: 선수가 돌아서서 손을 흔드는 동안 가까이에서 얼굴을 찍고(h = 1), 출발하면 천천히 떠나 뒤로 물러나 올라간다
    const s = this.s, u = this.u; if (sw.mode === 'hello' || snap) { s[H] = sw.mode === 'hello' ? 1 : 0; u[H] = 0; } else ease(s, u, H, 0, 4.4, dt); if (snap) { s[DIP] = s[KICK] = u[DIP] = u[KICK] = s[SX] = s[SY] = u[SX] = u[SY] = 0; } const h = this.h = s[H], sz = sw.a.size;
    // 수면 가까이 낮게 붙어 주인공을 크게 찍는다. 답이나 문이 떠 있을 때(ask)만 조금 물러나 세 길이 다 보이게 한다
    this.t += dt; const port = cl((1.25 - eng.w / eng.h) / .7, 0, 1), aq = this.aq = damp(this.aq || 0, this.ask ? 1 : 0, 2.6, dt), k0 = 1 - h; this.dip = Math.max(0, ease(s, u, DIP, sw.mode === 'dive' ? 1 : sw.mode === 'sink' ? 2.0 : 0, 9, dt)); this.kick = ease(s, u, KICK, sw.boost > .3 ? 1 : 0, 4, dt);
    const lo = (1 - port) * (1 - aq);   // 가로 화면에서는 조금 물러나 내려다보아 발 뒤의 거품 꼬리까지 담는다. 문제가 뜨면 제자리로(답판에 주인공이 가리지 않게)
    // 가로 화면의 답 카드: 카드 아래에 주인공이 온전히 보이도록 더 물러나고 조금 위를 보아 주인공을 화면 아래쪽에 둔다(wq). 낱말 표지판은 멀어지면 읽기 어려우니 그대로 둔다
    const wq = (1 - port) * (this.cq = damp(this.cq || 0, this.card ? 1 : 0, 2.6, dt)), up = (1.98 + .62 * port + (.12 + .16 * port) * aq + .38 * wq) * k0 + h * (1.0 + sz * .25 + port * .3), back = (3.70 + .95 * port + lo * .22 + (.25 + .15 * port) * aq + 1.05 * wq) * k0 + h * (2.5 + sz * .7 + port * 1.0), fov = 53 + 12 * port + 2.5 * aq * port - h * 7, ju = Math.max(0, sw.y);
    // 세로 화면의 낱말 표지판(bq)은 세 장이 화면 폭에 꽉 차니, 주인공이 가장자리 길에 있어도 카메라가 거의 따라가지 않아야 끝 낱말이 잘리지 않는다
    // 옆으로 아주 천천히 돌아 뒤통수만이 아니라 뺨과 옆구리도 보인다(양쪽 비스듬한 자리에 오래 머문다). 답을 고를 때는 한가운데로
    const sl = Math.sin(this.t * .22 + .9), or = sl / Math.sqrt(sl * sl + .16) * (1.12 - .50 * port) * (1 - aq) * k0 * (1 - this.dip * .4), fo = .62 - .14 * port - .14 * aq * port - .28 * port * (this.bq = damp(this.bq || 0, this.word ? 1 : 0, 2.6, dt)), y = up - this.dip * .72 - this.kick * .22 + ju * .16, x = sw.x * fo + or, lx = sw.x * (fo + .07) - or * .8;
    this.set(PX, snap ? x : damp(s[PX], x, 7, dt), dt, snap); this.set(PY, snap ? y : damp(s[PY], y, 6, dt), dt, snap); this.set(PZ, back + this.kick * .22, dt, snap); this.set(LX, snap ? lx : damp(s[LX], lx, 8, dt), dt, snap); const ly = (.26 + .38 * port - lo * .40 + .22 * aq * (1 - port) + .68 * wq) * k0 + h * (.30 * sz + port * .12) + ju * .42 - this.dip * .25; this.set(LY, snap ? ly : damp(s[LY], ly, 6, dt), dt, snap); this.set(LZ, -4.8 * k0, dt, snap); this.set(FOV, fov + this.kick * 6, dt, snap); this.roll = damp(this.roll, -sw.vx * .008, 8, dt); this.put(sw, dt);
  }
  // 결승 뒤: 앞으로 돌아와 기뻐하는 선수를 찍는다(결과판이 가리지 않게 위쪽·왼쪽에 둔다). 따라가던 빠르기를 그대로 이어받아 천천히 돌아 들어간다
  party(sw, dt, eng) { this.t += dt; const s = this.s, u = this.u, port = cl((1.25 - eng.w / eng.h) / .7, 0, 1), z = sw.a.size, d = 3.0 + z * 1.0 + port * 1.5, sx = 1.45 * (1 - port); ease(s, u, PX, sw.x + sx * .8, 5, dt); ease(s, u, PY, .95 + z * .25 + port * .3, 5, dt); ease(s, u, PZ, d, 5, dt); ease(s, u, LX, sw.x + sx, 5, dt); ease(s, u, LY, .42 * z - port * 1.35, 5, dt); ease(s, u, LZ, 0, 6, dt); ease(s, u, FOV, 46 + port * 8, 5, dt); this.roll = damp(this.roll, 0, 8, dt); this.put(sw, dt); }
  // 흔들림: 세기가 새로 들어오면 카메라를 한 번 툭 친다. 치는 것은 빠르기뿐이라 자리가 튀지 않고, 묵직하게 몇 번 출렁이다 멎는다
  put(sw, dt) { const c = this.c, s = this.s, u = this.u; if (this.shake > this.q0 + .01) { u[SX] += this.shake * 2.6; u[SY] -= this.shake * 1.5; } this.shake = this.q0 = Math.max(0, this.shake - dt * 1.9); this.p.set(s[PX], s[PY], sw.z + s[PZ]); this.l.set(s[LX], s[LY], sw.z + s[LZ]); this.fov = s[FOV]; c.position.copy(this.p); c.position.x += ring(s, u, SX, 20, .42, dt); c.position.y += ring(s, u, SY, 12, .50, dt); c.up.set(Math.sin(this.roll), Math.cos(this.roll), 0); c.lookAt(this.l); if (Math.abs(c.fov - this.fov) > .01) { c.fov = this.fov; c.updateProjectionMatrix(); } }
}
// ── 답이 걸린 문 세 개 ──
export class Gates {
  constructor(eng, bits) { this.b = bits; this.a = [0, 1, 2].map(i => { const m = thing('arch' + i); m.visible = false; m.position.x = (i - 1) * LANE; eng.scene.add(m); return m; }); this.on = false; this.sel = -1; }
  put(z) { this.on = true; this.t = 0; this.st = 0; for (const m of this.a) { m.position.z = z; m.visible = true; m.scale.setScalar(.01); m.glow.set(0, 0, 0); } }
  done(i, ok) { this.st = 1; this.t = 0; const p = this.a[i].position; if (ok) { this.a[i].glow.set(.9, .7, .15); for (const g of [1, -1]) this.b.confetti(p.x + g * .7, 1, p.z - 1.5, 26, 1.1); this.b.stars(p.x, 1.2, p.z - 2, 18, [1, .85, .3], -4); this.b.flash(p.x, 1.05, p.z - 1.6, 1.7, [1, .86, .35], -5); } }
  update(dt, cam, h) { if (!this.on) return; this.t += dt; for (const [i, m] of this.a.entries()) { const s = this.st ? 1 : Math.min(1, this.t * 1.3); m.scale.setScalar(s * (this.sel === i && !this.st ? 1.07 + .03 * Math.sin(this.t * 9) : 1)); m.position.y = h(m.position.x, m.position.z) + .02; if (!this.st) { const g = this.sel === i ? .16 : 0; m.glow.x += (g - m.glow.x) * .2; m.glow.y = m.glow.x; m.glow.z = m.glow.x * .6; } if (m.position.z > cam.position.z + 1) m.visible = false; } if (!this.a.some(m => m.visible)) this.on = false; }
}
// ── 판 ──
export class Run {
  constructor(w, o) {
    Object.assign(this, w); this.o = o; const s = this.sw = new Swimmer(o.actor, this.water, this.bits); s.me = 1; s.style = o.style || 'free'; o.actor.play(s.style, 7, .01); o.actor.mood('normal'); this.rig = new Rig(this.eng.cam); this.cruise = o.speed || CFG.speed[0]; this.pace = o.pace || 1; this.v = 0; this.vx = 1; this.air = this.maxAir = o.air || CFG.air; this.shells = 0; this.combo = 0; this.best = 0; this.asked = 0; this.right = 0; this.first = 0; this.missed = []; this.log = []; this.t = 0; this.phase = 'ready'; this.dash = false; this.q = o.segs.slice(); this.total = o.segs.length; this.cur = null; this.sunk = 0; this.redo = 0; this.hud.reset(this); this.perk = o.perk || {}; s.magnet = !!this.perk.magnet; this.safe = 0; this.fin = thing('finish'); this.fin.visible = false; this.eng.scene.add(this.fin); this.side = 1;
    const a = this.audio, land = () => { a.sfx('splash'); this.rig.shake = Math.max(this.rig.shake, .22); }; s.on = { side: () => a.sfx('swish'), jump: () => a.sfx('leap'), land, dive: () => a.sfx('dive'), surface: () => a.sfx('up'), stroke: g => a.sfx('stroke', g) };
  }
  input(k) {
    this.act = this.t;   // 마지막으로 손을 댄 때(아직 못 골랐으면 문제가 기다려 준다)
    if (this.phase === 'watch') { if (k === 'tap') this.theater?.tap(); return; } if (this.phase !== 'go') return; const s = this.sw; if (this.race?.input(k)) return; if (this.want && this.want(k)) return;
    if (k === 'left' || k === 'right') { if (s.side(k === 'left' ? -1 : 1)) this.cur?.saw?.('side'); this.hud.used('side'); } else if (k === 'up') { s.jump(); this.hud.used('up'); this.cur?.saw?.('up'); } else if (k === 'dive') { s.dive(); this.hud.used('dive'); this.cur?.saw?.('dive'); }
    else if (k === 'tap' && this.cur?.need && !this.dash && this.cur.t > .6) { this.dash = true; s.boost = Math.max(s.boost, 1); this.audio.sfx('dash'); this.hud.used('tap'); this.hud.used('wait'); }
  }
  // 시작 신호. 시합이면 심판이 "제자리에, 준비, 출발!"을 외친다
  begin(done) { this.phase = 'ready'; this.cd = this.race ? 4.2 : 2.6; if (!this.race) this.sw.hello(); this.cn = 9; this.t = 0; this.onGo = done; if (this.race) { this.audio.say('On your marks! Get set!', { who: 'flap', now: 1 }); } else this.audio.say('Ready? Set?', { who: 'coach', now: 1 }); }
  go() { this.phase = 'go'; this.v = this.cruise * 1.4; this.sw.boost = .9; if (this.perk.ring) this.guard(14); this.next(); }
  // 마법 튜브: 도는 동안 한 번 부딪혀도 괜찮다
  guard(sec) { if (!this.gm) { this.gm = thing('float'); this.eng.scene.add(this.gm); } this.gm.visible = true; this.safe = sec; this.audio.sfx('item'); }
  blocked() { if (!(this.safe > 0)) return false; this.safe = 0; this.gm.visible = false; this.audio.sfx('pop'); this.hud.cheer('Safe!', 0, 0); this.bits.stars(this.sw.x, .4, this.sw.z, 18); return true; }
  next() { this.cur = this.q.shift() || null; this.vx = 1; this.dash = false; this.want = null; if (!this.cur) return; if (this.cur.q) this.asked++; this.cur.start(this); if (this.cur.o?.back) this.hud.back(); if (this.cur.q && this.asked === 1) this.asked = 1; this.hud.progress(1 - (this.q.length + 1) / (this.total + 1)); }
  again() { if (this.phase === 'go') this.cur?.again?.(); }
  // 친구가 물가에서 튜브를 타고 옆으로 따라온다
  beside(name, mood) { this.side = -this.side; const f = this.friends.make({ c: name, ride: name === 'bean' ? 'duck' : 'ring2', pose: name === 'bean' ? 'sit' : 'float', mood, sc: 1.05 }, this.side * 2.1, this.sw.z - 26); f.side = this.side; f.ry = -this.side * .5; f.goal = { x: this.side * 1.95, d: 4.4 }; f.a.say(this.audio.dur('', name) || 2.6); return f; }
  // 답: 맞으면 앞으로 튀어 나가고, 틀리면 물을 먹는다
  answer(q, ok, tm, seg) {
    const retry = !!seg.o.retry, s = this.sw, back = !retry && seg.o.back; this.log.push({ q: q.src || q, ok, tm, retry, spell: q.spell, recall: q.recall, back }); this.hud.answer(q, ok, full(q)); this.dash = false;
    if (ok) {
      this.right++; if (!retry) this.first++; this.combo++; this.crowd = Math.max(this.crowd || 0, this.combo >= 3 ? 1.6 : .85); if (this.combo >= 3) this.wave = 1; this.best = Math.max(this.best, this.combo); const fast = tm < CFG.quick, hot = this.combo >= 3, n = CFG.shellGood + Math.min(5, this.combo) + (fast ? 3 : 0) + (this.perk.lucky ? 2 : 0) + (back ? 5 : 0); s.boost = this.perk.dash ? 2.1 : 1.5; this.v = Math.max(this.v, this.cruise * 1.8); s.spin = .01; this.add(n); s.a.mood('happy'); this.mood = 1.6; this.audio.sfx('right', this.combo); this.hud.cheer(back ? 'You remembered!' : hot ? pick(HOT) : fast ? 'Quick!' : pick(CHEER), this.combo, n); this.audio.say(full(q), { who: q.fby || 'coach', after: .35, now: 1 }); this.rig.shake = .25; this.crowd = 1;
    } else { this.combo = 0; if (seg.paid) { this.v *= .8; s.a.mood('sad'); this.mood = 1.4; } else { this.v *= .45; this.gulp(1.35); } this.audio.say(full(q), { who: q.fby || 'coach', after: .7, now: 1 }); const src = q.src || q; if (!this.missed.includes(src)) this.missed.push(src); if (!retry && this.q.length && ++this.redo <= 3) { /* 한 판에 다시 묻는 것은 셋까지: 나머지는 Fix-It 에서 만난다 */ const c = new seg.constructor(src, { retry: 1, max: seg.o.max }); this.q.splice(Math.min(2, this.q.length - 1), 0, c); } }
    this.audio.hot?.(Math.min(1, this.combo / 3)); this.race?.answer(ok, tm); this.o.onAnswer?.(q.src || q, ok, tm, retry, { back, spell: q.spell, recall: q.recall });
  }
  gulp(sec) { this.air--; this.sw.gulp(sec); this.rig.shake = 1; this.audio.sfx('wrong'); this.hud.air(this.air, this.maxAir); this.hud.oops(); if (this.air <= 0) this.sinking = .9; }
  wrongItem(t) { this.combo = 0; this.v *= .6; this.gulp(.7); this.hud.cheer(t, 0, 0, 1); }
  called(c, ok) { this.log.push({ q: c, ok, call: 1 }); if (ok) { this.audio.sfx('nice'); this.add(2); this.hud.cheer(pick(NICE), 0, 2); } else this.hud.cheer(c.no || 'Listen!', 0, 0, 1); }
  // 영법 배우기에서 한 동작
  pose(k) { const s = this.sw; if (k === 'left' || k === 'right') { s.reach = k === 'left' ? -1 : 1; s.a.t = k === 'left' ? 0 : Math.PI; this.bits.splash(s.x + s.reach * .5, s.z - .8, 16, 1.1, 0, -this.v * .6); this.water.poke(s.x + s.reach * .45, s.z - .8, .4, -.16, .9); } else if (k === 'up') s.jump(.8); else if (k === 'dive') s.dive(); else { s.boost = Math.max(s.boost, .9); this.bits.splash(s.x, s.z + .8, 22, 1.2, 0, -this.v * .5); this.water.poke(s.x, s.z + .8, .5, .2, 1.1); } }
  stroke(ok, n, last) { if (ok / n >= .5 && this.o.learn && last) { this.sw.style = this.o.learn; this.sw.a.play(this.o.learn, 7, .9); this.hud.cheer(this.o.learnName || 'Freestyle!', 0, 10); this.add(10); this.audio.sfx('level'); this.sw.boost = 2; this.crowd = 2; } else if (ok / n >= .7) { this.hud.cheer('Great swimming!', 0, 5); this.add(5); } this.log.push({ st: 1, ok: ok / n >= .7 }); }
  add(n) { this.shells = Math.max(0, this.shells + n); this.hud.shells(this.shells); }
  finishAt(z) { this.fin.position.set(0, 0, z); this.fin.visible = true; }
  finish() { this.phase = 'end'; this.t = 0; this.crowd = 3; for (let i = -2; i <= 2; i++) this.bits.confetti(i * 1.2, 2.5, this.sw.z - 5, 50, 1.4); this.audio.sfx('finish'); this.hud.cheer(this.race ? this.race.place() : 'Finish!', 0, 0); this.hud.progress(1); this.sw.a.mood('happy'); this.hud.banner(null); this.o.onFinish?.(this); }
  // 조개·장애물에 닿았을 때
  touch = {
    get: i => { const p = i.k === 'pearl'; this.add(p ? 10 : 1); this.ring = this.t - (this.lt || -9) < 1.1 ? (this.ring || 0) + 1 : 0; this.lt = this.t; this.audio.sfx(p ? 'pearl' : 'shell', this.ring); this.cur?.saw?.('shell'); { const c = p ? [1, .75, .95] : [1, .85, .3]; this.bits.pick(i.x, i.y + .12, i.z - .3, c, -this.v * .9, p); } },
    use: i => { const s = this.sw; if (i.k === 'ramp') { s.jump(1.62); s.boost = 1; this.v = this.cruise * 1.45; this.audio.sfx('ramp'); } else { s.boost = Math.max(s.boost, 1.1); this.v = this.cruise * 1.7; this.audio.sfx('dash'); } },
    hit: i => { const s = this.sw; if (this.blocked()) return; this.rig.shake = .8; this.v *= .35; const n = this.perk.soft ? 0 : Math.min(this.shells, CFG.bump); this.add(-n); this.audio.sfx('bump'); s.a.flash.value.set(1.2, .5, .4); s.a.mood('squeeze'); this.mood = .7; this.bits.pow(s.x, .55, s.z - .75, .72, -this.v); this.bits.splash(s.x, s.z - .5, 20, 1.15, 0, -2); for (let k = 0; k < n; k++) this.bits.stars(s.x, .5, s.z, 3, [1, .85, .3], -this.v * .6); this.hud.cheer('Oops!', 0, 0, 1); this.race?.bump?.(i); },
    clear: () => this.audio.sfx('clear'),
  };
  // 짧은 장면을 보러 무대로(장면이 끝나면 다시 물길로 돌아온다)
  watch(scene, done) { this.phase = 'watch'; this.field.clear(); this.boards.clear(); this.friends.clear(); this.sw.a.root.visible = false; this.race?.P.forEach(p => { p.a.root.visible = false; }); this.hud.show(false); const t = this.theater; t.open(this.sw.z - 9); t.run(scene, () => { const back = () => { t.close(); this.sw.a.root.visible = true; this.race?.P.forEach(p => { p.a.root.visible = true; }); this.hud.show(true); this.phase = 'go'; this.t = 0; this.rig.chase(this.sw, .016, this.eng, 1); done?.(); }; this.wipe ? this.wipe(back) : back(); }); }
  update(dt) {
    if (this.phase === 'watch') { this.theater.update(dt); return; }
    this.t += dt; const s = this.sw, a = this.audio, cam = this.eng.cam; if (this.phase === 'ready' && this.cd > 0) { this.cd -= dt; if (this.cd < .75 && s.mode === 'hello') s.rest(); const n = this.race ? Math.ceil(this.cd) : 0; if (n !== this.cn && n > 0 && n < 4) { this.cn = n; this.hud.cheer(String(n), 0, 0); a.sfx('count'); } if (this.cd <= 0) { this.hud.cheer(this.race ? 'Go!' : 'Swim!', 0, 0); a.sfx('whistle'); a.say(this.race ? 'Go!' : 'Swim!', { who: this.race ? 'flap' : 'coach', now: 1 }); this.go(); this.onGo?.(); } } if (this.phase === 'go' && this.cur) { this.cur.update(dt); if (this.cur?.done && this.phase === 'go') this.next(); }
    // 공기 방울이 다 떨어지면 꼬르륵 가라앉고, 코치가 건져 준다
    if (this.sinking > 0 && (this.sinking -= dt) <= 0) { this.sinking = 0; this.phase = 'sink'; s.sink(); this.under = 0; this.sunk++; a.sfx('sink'); a.hush?.(); this.cur?.stop?.(); this.hud.banner(null); }
    if (this.phase === 'sink') { this.under += dt; if (this.under > .7 && !this.res && this.o.hero !== 'ollie' && this.friends.data?.ollie) { const g = s.x > 0 ? -1 : 1, f = this.res = this.friends.make({ c: 'ollie', ride: 'ring2', pose: 'float', mood: 'wow', sc: 1.1 }, g * 2.2, s.z - 9); f.ry = -g * .7; f.goal = { x: s.x + g * 1.05, d: 1.0 }; } if (this.under > 1.5 && !this.up) { this.up = 1; a.sfx('rescue'); a.say('Hold on! I got you!', { who: 'ollie', now: 1 }); this.hud.cheer('Hold on!', 0, 0); } if (this.under > 2.7) { this.phase = 'go'; this.up = 0; if (this.res) { this.friends.react(this.res, 'yay'); this.res.goal = null; this.res.bye = 1; this.res = null; } this.air = this.maxAir; this.hud.air(this.air, this.maxAir); s.mode = 'swim'; s.jump(1.05); s.a.mood('wow'); this.mood = 1; s.boost = .8; this.v = this.cruise; const c = this.cur; if (c && !c.done) { if (c.revive) c.revive(); else if (c.again && c.need) c.again(); else this.next(); } } }
    const tv = this.phase === 'go' ? this.cruise * this.vx * (s.boost > .3 ? 1.38 : 1) * (s.mode === 'gulp' ? .5 : 1) * (this.race?.drag ?? 1) : this.phase === 'end' ? Math.max(0, 5 - this.t * 2.2) : this.phase === 'sink' ? .6 : 0; this.v = damp(this.v, tv, this.v > tv ? 2.6 : 3.4, dt); s.update(dt, this.v); if (this.mood > 0 && (this.mood -= dt) <= 0) s.a.mood('normal');
    if (this.phase === 'end' && this.t > 1.0 && s.mode !== 'party') { s.mode = 'party'; s.a.wantGog('up'); s.boost = 0; s.a.swimTo = 0; s.a.play('cheer', 6, .3).mood('happy'); this.bits.splash(s.x, s.z, 40, 1.4); this.water.poke(s.x, s.z, .7, .25, 1.3); this.audio.sfx('leap'); } if (this.safe > 0) { this.safe -= dt; if (this.safe <= 0) this.gm.visible = false; const k = this.safe < 2 ? .6 + .4 * Math.sin(this.t * 14) : 1; this.gm.position.set(s.x, s.y + .06, s.z - .05); this.gm.rotation.y += dt * 3; this.gm.scale.setScalar(1.12 * s.a.size * Math.max(.1, k)); this.gm.glow.set(.25, .22, .08); }
    this.field.update(dt, s, cam, this.touch); this.boards.update(dt, cam, s); this.race?.update(dt);
    // 친구: 목표가 있으면 옆에서 따라오고, 헤어지면 그 자리에 남아 뒤로 지나간다
    for (const f of this.friends.L.slice()) { if (f.goal) { f.x = damp(f.x, f.goal.x, 3, dt); f.z = s.z - damp(s.z - f.z, f.goal.d, 2.6, dt); } else if (f.bye) { f.v0 = (f.v0 ?? this.v * .55) * Math.exp(-dt * 1.4); f.z -= f.v0 * dt; if (f.z > cam.position.z + .6) this.friends.remove(f); } } this.friends.update(dt, cam);
    this.gates.update(dt, cam, (x, z) => this.water.height(x, z)); if (s.mode === 'party') this.rig.party(s, dt, this.eng); else this.rig.card = this.cards.on || this.gates.on, this.rig.ask = this.cards.on || this.gates.on || this.boards.L.length > 0, this.rig.word = this.boards.L.some(i => i.k === 'word'), this.rig.chase(s, dt, this.eng, this.t < dt * 1.5 && this.phase === 'ready'); this.cards.top = this.hud.bottom; this.cards.hero.set(s.x, .40 * s.a.size, s.z - 1.15 * s.a.size); this.cards.update(dt, this.cards.sel ?? -1, cam, this.v); this.track.update(s.z, this.v, dt); const near = s.mode === 'party' ? 1 : this.rig.h || 0, ld = cam.position.distanceTo(s.a.root.position), fk = this.far = damp(this.far ?? .5, this.rig.ask ? 0 : .34, 3, dt), nk = near * near * (3 - 2 * near); this.eng.lens = [ld, 22 + (1.6 - 22) * nk, 40 + (10 - 40) * nk, fk + (.95 - fk) * nk, 99, 1 - nk];   // 인사와 결승에서는 얼굴만 또렷하게, 헤엄칠 때는 먼 곳만 살짝, 문제가 나오면 모두 또렷하게
    this.eng.focus.set(s.x * .5, 0, s.z - 2.5); this.eng.boost = damp(this.eng.boost, s.boost > .3 && this.phase === 'go' ? this.cur?.q && !this.dash ? .06 : .5 : 0, 8, dt);   // 읽을 글이 떠 있으면 번짐을 거의 끈다(스스로 대시할 때는 켠다)
    this.crowd = damp(this.crowd || 0, 0, .8, dt); this.wave = Math.max(0, (this.wave || 0) - dt * .22); this.onCheer?.(.3 + this.crowd, Math.min(1, this.wave * 2));
  }
  dispose() { this.cur?.stop?.(); this.eng.scene.remove(this.fin, this.sw.a.root); if (this.gm) this.eng.scene.remove(this.gm); this.phase = 'gone'; this.field.clear(); this.boards.clear(); this.friends.clear(); this.race?.dispose(); for (const u of this.cards.u) { u.st = 'off'; u.root.visible = false; } for (const m of this.gates.a) m.visible = false; this.gates.on = false; this.eng.boost = 0; }
}
