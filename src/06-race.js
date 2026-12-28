/* ===== 경기 계산 =====
   선수 위치·속도, 물먹기·가라앉기, 아이템 공격, 심판의 GO/STOP 팻말과 카드·퇴장을 계산한다.
   화면을 전혀 모르는 순수한 계산이라 Node 에서 수천 판을 돌려 난이도를 맞출 수 있다. 일어난 일은 ev 에 쌓아 화면과 소리가 가져간다. */
const POOL = 50, LANES = 6, LANE_W = 2.3;

class Race {
  /* o: { kind:'lesson'|'meet', legs:[영법…], dist, meet, me:{name,lv(영법 레벨 함수),dive}, rivals:[…], easy: 같은 대회에서 잇달아 진 횟수 } */
  constructor(o) {
    this.o = o; this.kind = o.kind; this.dist = o.dist; this.legs = o.legs; this.meet = o.meet || null; this.easy = Math.min(TUNE.mercy[0], o.easy || 0) * TUNE.mercy[1];
    this.t = 0; this.clock = 0; this.state = 'ready'; this.ev = []; this.sw = []; this.fly = []; this.endT = 0;
    this.ref = { go: true, t: rnd(9, 13), warn: 0, face: 0 };
    this.nQ = 0; this.nOk = 0; this.nBad = 0; this.nSink = 0; this.nHit = 0; this.best = 0; this.hasty = 0; this.grades = { perfect: 0, great: 0, good: 0 };
    const mine = 2, L = o.rivals || [];
    this.me = this.add({ me: true, name: o.me.name, c: 'kr', lane: mine, lvOf: o.me.lv, diveLv: o.me.dive || 0 });
    const lanes = [0, 1, 3, 4, 5];
    L.forEach((r, i) => this.add({ me: false, name: r.en, c: r.c, lane: lanes[i], who: r, s: r.s * rnd(0.985, 1.015), wit: clamp(o.meet.wit * r.w - this.easy, 0.2, 0.97), beat: o.meet.beat * rnd(0.92, 1.1), temper: r.t }));
  }
  add(x) {
    const s = Object.assign({ i: this.sw.length, d: 0, v: 0, ph: rand(), st: 'block', t0: 0, gulp: 0, combo: 0, boost: 0, slowT: 0, slowK: 1, stun: 0, shield: false, fins: 0, ride: 0, dive: 0, air: 1, ink: 0, turn: 0, rise: 0, sinkT: 0, yellow: 0, red: false, items: [], time: 0, rank: 0, zap: 0, incoming: 0, guard: false, lastHit: -99 }, x);
    if (!s.me) { s.nextQ = rnd(2.5, 5); s.nextItem = this.o.meet.atk * rnd(0.55, 1.1) / Math.max(0.6, s.temper); s.useAt = 0; }
    s.stroke = this.legs[0]; s.q = this.formOf(s); this.sw.push(s); return s;
  }
  say(type, x) { this.ev.push(Object.assign({ type }, x)); }
  // 자세의 완성도 0(허우적) ~ 1(국가대표)
  formOf(s) { return s.me ? (s.lvOf(s.stroke) - 1) / 9 : clamp(0.45 + (this.o.meet.spd - 1.15) * 1.3, 0.4, 1); }
  baseOf(s) {
    const k = STROKES[s.stroke].spd;
    if (s.me) return k * (TUNE.base + TUNE.perLv * (s.lvOf(s.stroke) - 1)) * (this.kind === 'lesson' ? 0.62 : 1);
    const M = this.o.meet, gap = s.d - this.me.d, far = this.me.st === 'out' ? 0 : clamp(gap, -14, 14); return k * M.spd * (1 - this.easy) * s.s * (1 - far * M.band);
  }
  start(early) { for (const s of this.sw) { s.st = 'air'; s.t0 = 0; s.lag = s.me ? 0 : rnd(0.12, 0.4); } this.state = 'swim'; this.say('go', { early }); }
  // 출발 반응: hold 로 출발대에 서 있다가, 신호 뒤 sec 초에 누르면 뛴다. 빠를수록 멀리 뛴다
  hold() { this.me.lag = 99; }
  react(sec) { this.me.lag = 0; this.me.boost += sec < 0.3 ? 0.9 : sec < 0.6 ? 0.6 : sec < 1 ? 0.3 : 0; this.say('react', { sec }); }

  /* ---- 한 걸음 ---- */
  step(dt) {
    this.clock += dt;
    if (this.state === 'ready') { for (const s of this.sw) s.ph = (s.ph + dt * 0.35) % 1; return; }
    if (this.state === 'end') { this.endT += dt; }
    this.t += dt;
    if (this.kind === 'meet' && this.state === 'swim') this.stepRef(dt);
    for (const s of this.sw) this.stepOne(s, dt);
    this.stepFly(dt); this.ranks();
    if (this.state === 'swim') {
      const m = this.me; if (m.st === 'done' || m.st === 'out') { this.state = 'end'; this.endT = 0; this.say('end', { out: m.st === 'out' }); }
    }
  }
  stepRef(dt) {
    const r = this.ref; r.t -= dt;
    if (r.go && r.t < 1.3 && !r.warn) { r.warn = 1; this.say('refWarn'); }
    if (r.t <= 0) { r.go = !r.go; r.warn = 0; r.t = r.go ? rnd(8, 13) : rnd(4, 6); this.say('ref', { go: r.go }); }
  }
  stepOne(s, dt) {
    if (s.st === 'done') { s.v = ease(s.v, 0, 5, dt); s.ph += dt * 0.3; return; }
    if (s.st === 'out') { s.outT = (s.outT || 0) + dt; s.v = 0; return; }
    if (s.lag > 0) { s.lag -= dt; return; }
    s.t0 += dt; for (const k of ['slowT', 'stun', 'fins', 'ride', 'turn', 'ink', 'zap', 'rise']) if (s[k] > 0) s[k] = Math.max(0, s[k] - dt);
    if (s.st === 'air' && s.t0 > 0.55) { s.st = 'swim'; this.say('plunge', { s }); }
    if (s.redT > 0) { s.redT -= dt; if (s.redT <= 0) { s.st = 'out'; s.outT = 0; this.say('out', { s }); return; } }
    if (s.st === 'sink') { s.sinkT += dt; s.v = ease(s.v, 0, 4, dt); if (!s.me && s.sinkT > 3.4) this.rescue(s); s.boost = 0; return; }
    // 잠수: 숨이 닳으면 저절로 올라온다
    if (s.dive > 0) { s.air = Math.max(0, s.air - dt / this.airSec(s)); s.dive += dt; if (s.air <= 0) { s.dive = 0; this.say('surface', { s, gasp: true }); } } else s.air = Math.min(1, s.air + dt / 13);
    const base = this.baseOf(s); let v = base;
    if (s.st === 'air') v = 4.2; else if (s.t0 < 1.7) v = base + 0.7;
    if (s.slowT > 0) v *= s.slowK; if (s.stun > 0) v = base * 0.08; if (s.rise > 0) v *= 0.4;
    if (s.dive > 0) v *= 1.2;
    v += s.boost + (s.fins > 0 ? 0.95 : 0) + (s.ride > 0 ? 1.7 : 0);
    if (s.stun > 0) v = Math.min(v, base * 0.2);
    s.v = s.st === 'air' ? v : ease(s.v, v, v > s.v ? 4 : 7, dt); s.boost *= Math.exp(-dt / TUNE.boostTau);
    const d0 = s.d; s.d += s.v * dt; s.ph += dt * this.cadence(s);
    const leg = Math.min(this.legs.length - 1, Math.floor(s.d / POOL)), wall = Math.floor(s.d / POOL) > Math.floor(d0 / POOL) && s.d < this.dist - 1;
    if (wall) { s.turn = 1; s.boost += 0.55; this.say('turn', { s }); if (this.legs.length > 1) { s.stroke = this.legs[leg]; s.q = this.formOf(s); this.say('stroke', { s }); } }
    if (s.d >= this.dist) { s.time = this.t - (s.d - this.dist) / Math.max(0.3, s.v); s.d = this.dist; s.st = 'done'; s.dive = 0; this.say('finish', { s }); return; }
    if (!s.me) this.think(s, dt);
  }
  cadence(s) { const slow = s.stroke === 'breast' ? 0.8 : s.stroke === 'fly' ? 0.85 : 1; return (0.55 + s.v * 0.32 + (1 - s.q) * 0.35) * slow * (s.stun > 0 ? 2.2 : 1); }
  airSec(s) { return 2.2 + 0.38 * (s.diveLv || 3); }

  /* ---- 상대 선수의 생각 ---- */
  think(s, dt) {
    if (this.state !== 'swim' || s.redT > 0) return;
    if (!(s.ink > 0 || s.stun > 0)) s.nextQ -= dt;
    if (s.nextQ <= 0) { s.nextQ = s.beat * rnd(0.75, 1.3); if (chance(s.wit)) this.right(s, rnd(2, 7)); else this.wrong(s); }
    s.nextItem -= dt;
    if (s.nextItem <= 0) {
      s.nextItem = this.o.meet.atk * rnd(0.75, 1.3) / Math.max(0.6, s.temper);
      const k = weighted(itemOdds(s.rank || 3, this.sw.length)); if (this.t > 3) { s.items = [k]; this.useItem(s, 0); }
    }
  }

  /* ---- 문제를 맞히고 틀렸을 때 ---- */
  // push 는 문제가 어렵고 길수록 큰 값(Quiz.make). 대회에서만 쓴다: 수업은 빨리 끝나면 푸는 문제가 줄어든다
  right(s, sec, push = 1) {
    s.combo++; const g = sec < TUNE.fast[0] ? 'perfect' : sec < TUNE.good[0] ? 'great' : 'good', k = g === 'perfect' ? TUNE.fast[1] : g === 'great' ? TUNE.good[1] : TUNE.slow;
    s.boost += TUNE.boost * k * (1 + TUNE.combo * Math.min(6, s.combo - 1)) * (this.kind === 'lesson' ? 1.9 : push);
    if (s.combo % 3 === 0 && s.gulp > 0) { s.gulp--; this.say('dry', { s }); }
    return g;
  }
  wrong(s) {
    s.combo = 0; s.gulp++; s.slowT = TUNE.wrong[0]; s.slowK = TUNE.wrong[1]; s.boost *= 0.3; if (s.dive > 0) s.dive = 0;
    this.say('gulp', { s, n: s.gulp }); if (s.gulp >= TUNE.gulps) this.sink(s);
  }
  sink(s) { s.st = 'sink'; s.sinkT = 0; s.dive = 0; s.fins = s.ride = 0; if (s.me) this.nSink++; this.say('sink', { s }); }
  rescue(s) { s.st = 'swim'; s.gulp = 0; s.rise = 1; s.v = 0; s.sinkT = 0; this.say('rescue', { s }); }

  /* 내가 답했을 때. 돌려주는 값: { ok, grade, gave } */
  answer(ok, sec, q) {
    const m = this.me; if (this.state !== 'swim' || m.st === 'out' || m.st === 'done') return null;
    if (m.st === 'sink') { if (ok) { this.rescue(m); return { ok, rescued: true }; } this.say('stillSink', { s: m }); return { ok }; }
    this.nQ++;
    if (!ok) { this.nBad++; if (sec < TUNE.hasty[0] && ++this.hasty >= TUNE.hasty[1]) { this.hasty = 0; this.card(m, 'guess'); } this.wrong(m); return { ok }; }
    this.nOk++; const grade = this.right(m, sec, q && q.push); this.grades[grade]++; this.best = Math.max(this.best, m.combo); let gave = null;
    if (m.incoming > 0) { m.guard = true; }
    if (this.kind === 'meet' && ((q && q.item) || m.combo % 5 === 0)) gave = this.give(m);
    this.say('right', { s: m, grade, combo: m.combo }); return { ok, grade, gave };
  }
  timeout() { this.me.combo = 0; this.say('late', { s: this.me }); }
  give(s) { if (s.items.length >= 2) return null; const k = weighted(itemOdds(s.rank || 1, this.sw.length)); s.items.push(k); this.say('item', { s, item: k }); return k; }

  /* ---- 아이템 ---- */
  active() { return this.sw.filter(s => s.st === 'swim' || s.st === 'sink'); }
  targets(s, k) {
    const L = this.active().filter(x => x !== s && x.st === 'swim' && !(x.redT > 0)).sort((a, b) => b.d - a.d), ahead = L.filter(x => x.d >= s.d), behind = L.filter(x => x.d < s.d);
    if (k === 'jelly') return L.slice(0, 1);
    if (k === 'ink') return ahead.length ? ahead : behind.slice(0, 1);
    return ahead.length ? ahead.slice(-1) : behind.slice(0, 1);
  }
  useItem(s, i) {
    const k = s.items[i]; if (!k || this.state !== 'swim' || s.st !== 'swim' || s.redT > 0) return null; const it = ITEMS[k];
    if (it.atk) {
      if (!this.ref.go) { if (!s.me && chance(0.66)) { s.nextItem = rnd(2, 5); return null; } s.items.splice(i, 1); this.card(s, 'stop'); return 'foul'; }      // 상대 선수들은 대체로 규칙을 지키지만 가끔 어긴다
      let T = this.targets(s, k); if (!s.me && k !== 'jelly' && this.me.st === 'swim' && this.t - this.me.lastHit > 9 && chance(this.o.meet.aim)) T = [this.me];
      if (!s.me) T = T.filter(x => !x.me || this.t - x.lastHit > 7);
      if (!T.length) { if (s.me) this.say('noTarget', { s }); return null; }
      s.items.splice(i, 1);
      for (const x of T) { const T0 = x.me ? 2.3 : 0.95; this.fly.push({ k, from: s, to: x, t: 0, T: T0 }); if (x.me) { x.incoming = T0; x.guard = false; x.lastHit = this.t; } }
      this.say('throw', { s, item: k, to: T }); return 'throw';
    }
    s.items.splice(i, 1);
    if (k === 'shield') s.shield = true; if (k === 'fins') s.fins = 3.2; if (k === 'dolphin') { s.ride = 2.8; s.dive = 0; }
    this.say('use', { s, item: k }); return 'use';
  }
  stepFly(dt) {
    for (const f of this.fly) { f.t += dt; if (f.to.me) f.to.incoming = Math.max(0, f.T - f.t); if (f.t >= f.T) { f.dead = true; this.land(f); } }
    this.fly = this.fly.filter(f => !f.dead);
  }
  land(f) {
    const s = f.to, k = f.k; if (s.st !== 'swim' || s.redT > 0) return;
    if (s.dive > 0) return this.say('dodge', { s, item: k, how: 'dive' });
    if (s.shield) { s.shield = false; return this.say('dodge', { s, item: k, how: 'shield' }); }
    if (s.me && s.guard) { s.guard = false; return this.say('dodge', { s, item: k, how: 'answer' }); }
    if (k === 'balloon') { s.slowT = Math.max(s.slowT, 1.7); s.slowK = 0.38; }
    if (k === 'duck') { s.stun = 0.9; s.slowT = 2; s.slowK = 0.55; }
    if (k === 'jelly') { s.stun = 1.5; s.zap = 1.5; }
    if (k === 'ink') { s.ink = 3.2; s.slowT = Math.max(s.slowT, 1.6); s.slowK = 0.62; }
    s.boost *= 0.25; s.ride = 0; if (f.from.me) this.nHit++;
    this.say('hit', { s, item: k, from: f.from });
  }

  /* ---- 잠수 ---- */
  canDive() { const m = this.me; return m.diveLv > 0 && m.st === 'swim' && m.air > 0.2 && !(m.stun > 0) && !(m.ride > 0) && m.t0 > 1.2; }
  toggleDive() { const m = this.me; if (m.dive > 0) { m.dive = 0; this.say('surface', { s: m }); return false; } if (!this.canDive()) return false; m.dive = 0.001; this.say('dive', { s: m }); return true; }

  /* ---- 카드 ---- */
  card(s, why) {
    if (s.redT > 0 || s.st === 'out') return; s.yellow++; const red = s.yellow >= 2 && this.kind === 'meet'; s.slowT = Math.max(s.slowT, 1.2); s.slowK = 0.5; s.combo = 0;
    if (red) { s.red = true; s.redT = 1.9; s.why = why; }
    this.say('card', { s, red, why });
  }

  ranks() {
    const key = s => s.red || s.st === 'out' ? -1e6 + s.d : s.st === 'done' ? 1e6 - s.time : s.d, L = this.sw.slice().sort((a, b) => key(b) - key(a)); L.forEach((s, i) => { s.rank = i + 1; });
    this.order = L;
  }
  // 수업의 별: 거의 다 맞히면 셋
  stars() { return this.nBad <= 1 && !this.nSink ? 3 : this.nBad <= 4 && this.nSink <= 1 ? 2 : 1; }
  // 끝난 뒤의 순위표: 아직 헤엄치는 선수는 지금 속도로 들어올 시간을 어림한다
  result() {
    const R = this.sw.map(s => ({ s, out: s.red || s.st === 'out', time: s.st === 'done' ? s.time : this.t + (this.dist - s.d) / Math.max(0.9, this.baseOf(s)) }));
    R.sort((a, b) => a.out - b.out || a.time - b.time); R.forEach((r, i) => { r.rank = r.out ? 0 : i + 1; }); return R;
  }
}
