/* ===== 「Coach says」: 듣고 움직이기 =====
   콩이 코치가 영어로 시키면 내 강아지가 그대로 움직인다. 시키는 말과 묶음은 02-words.js 의 MOVES·SAY_PACKS.
   SaysRun 은 화면을 모르는 계산(Node 에서도 검사한다). 3D 물가는 09-view.js 의 deck, 몸짓은 07-moves.js.
   지금은 모든 말이 "Coach says, …" 로 시작한다. 속임수("Jump!" 만 하면 가만히)와 내가 코치 되기는 다음 단계에서 이 위에 얹는다. */
const SAYS_TUNE = {
  n: 12,                     // 한 판에 시키는 말의 수
  fast: 4,                   // 마지막 이만큼은 「Faster!」: 더 빨리 말하고 더 짧게 기다린다
  gulps: 3,                  // 이만큼 틀리면 물에 풍덩
  limit: [13, 10, 8.5],      // 처음 넷 / 가운데 / 빠른 차례에 기다리는 시간(초)
  stage: [1.25, 1, .85],     // 영어 단계(Easy·Medium·Hard)에 따라 곱하는 값
  more: 2.5,                 // 이어서 시키는 말은 동작이 하나 늘 때마다 더 기다린다(초)
  start: [1, 3, 5],          // 영어 단계마다 처음에 열려 있는 묶음
  hint: [2.6, 4.6],          // 말이 끝나고 이만큼 지나면 글자도 보여 준다(동작 하나 / 이어서 여러 개)
  help: [.5, .6, 0],         // 영어 단계마다: 기다리는 시간의 이만큼이 지나도 못 고르면 콩이가 몸으로 보여 준다(0 이면 안 보여 준다)
  again: 3,                  // 틀린 말은 이만큼 뒤에 한 번 더 시킨다
  dad: .34,                  // 아빠가 엉뚱한 동작을 할 확률
  dadFall: 3,                // 아빠가 이만큼 틀리면 물에 빠진다(한 판에 한 번. 내가 빠질 때는 미룬다)
  dadOut: 2,                 // 이만큼 뒤에 다시 올라온다
  sos: 3                     // 물에 빠졌을 때 이만큼 못 맞히면 엄마가 건져 준다
};
const MOVE = Object.fromEntries(MOVES.map(([id, say, pack, not, short]) => [id, { id, say, pack, not: not ? not.split(' ') : [], short }]));
const SAY_TIMES = ['', 'once', 'two times', 'three times', 'four times'], SAY_MAX = SAY_PACKS.length - 1;
const bigFirst = s => s[0].toUpperCase() + s.slice(1), moveArt = L => L.map(([id, n]) => '#do-' + id + (n > 1 ? ' #n-' + n : '')).join(' #to ');
for (const [id, say] of MOVES) WordBook.art[bigFirst(say) + '!'] = '#do-' + id;
for (const m of MOVES) if (m[4]) for (let n = 2; n < SAY_TIMES.length; n++) WordBook.art[`${bigFirst(m[4])} ${SAY_TIMES[n]}!`] = moveArt([[m[0], n]]);

// 열린 묶음의 번호. 단계(Easy·Medium·Hard)를 올리면 그만큼은 바로 열린다
const saysLv = () => Store.d.set.open ? SAY_MAX : clamp(Math.max(Store.d.says, SAYS_TUNE.start[Store.d.stage]), 1, SAY_MAX);
// 묶음마다 새로 배우는 동작(4 와 7~9 는 새 동작이 아니라 새 말투)
const packMoves = k => MOVES.filter(m => m[2] === k);

class SaysRun {
  /* o: { lv 고른 묶음, stage 영어 단계 0~2, known(말) 전에 맞힌 적이 있는 말인지, fresh 이 묶음을 처음 하는지 } */
  constructor(o) {
    this.lv = clamp(o.lv, 1, SAY_MAX); this.stage = o.stage || 0; this.known = o.known || (() => false); this.fresh = !!o.fresh; this.redo = []; this.marks = []; this.sos = 0; this.cur = null; this.i = 0; this.state = 'play'; this.gulp = 0; this.combo = 0; this.best = 0; this.nOk = 0; this.nBad = 0; this.nLate = 0; this.nFall = 0; this.t0 = 0; this.ev = []; this.said = {}; this.last = []; this.dadBad = 0;
    this.plan = this.makePlan();
  }
  say(type, x) { this.ev.push(Object.assign({ type }, x)); }
  get fast() { return this.i >= SAYS_TUNE.n - SAYS_TUNE.fast; }

  /* ---- 차례 짜기: 아는 말로 몸을 풀고, 새로 열린 묶음을 넉넉히 섞는다 ---- */
  makePlan() {
    const n = SAYS_TUNE.n, lv = this.lv, out = [], old = [1, 2, 3, 5, 6].filter(k => k < lv), kindOf = k => k === 4 ? 'times' : k === 7 ? 'then' : k === 8 ? 'before' : k === 9 ? 'three' : 'one';
    this.kind = kindOf(lv); for (let i = 0; i < n; i++) {
      const fresh = lv === 1 || i === 1 || i === 2 || (i > 2 && chance(.5)), k = fresh ? lv : i === 0 ? 1 : pick([...Array(lv)].map((_, j) => j + 1));
      out.push(kindOf(k) === 'one' ? { kind: 'one', pack: k } : { kind: kindOf(k), pack: old.length ? pick(old) : 1 });
    }
    return out;
  }
  // 묶음에서 동작 하나. 방금 나온 것은 되도록 피하고, 곧 다시 시킬 것(redo)은 뺀다
  one(pack) { const wait = this.redo.flatMap(r => r.m.do_.map(d => d[0])), all = MOVES.filter(m => m[2] <= this.lv && !wait.includes(m[0])), L = all.filter(m => m[2] === pack), f = A => A.filter(m => !this.last.includes(m[0])), c = f(L).length ? f(L) : f(all).length ? f(all) : all; return pick(c)[0]; }
  // 서로 헷갈리지 않는 다른 동작 n 개
  others(ids, n, count) {
    const out = [], ok = m => !ids.includes(m[0]) && !out.includes(m[0]) && !ids.concat(out).some(k => MOVE[k].not.includes(m[0]) || MOVE[m[0]].not.includes(k)) && (!count || m[4]), near = ids[0] ? MOVE[ids[0]].pack : 1;
    const A = shuffle(MOVES.filter(m => m[2] <= Math.max(this.lv, 2))), L = this.lv > 1 ? A.filter(m => m[2] === near).concat(A) : A;      // 같은 묶음(몸 만지기끼리, 동물끼리)에서 먼저 고른다
    for (const m of L) if (out.length < n && ok(m)) out.push(m[0]);
    return out;
  }
  same(a, b) { return a.length === b.length && a.every((x, i) => x[0] === b[i][0] && x[1] === b[i][1]); }

  /* ---- 시키는 말 하나 만들기 ----
     do: [[동작, 횟수] …] 차례대로 할 일 */
  make(kind, pack) {
    let do_, en, wrong = [];
    if (kind === 'times') {
      const L = MOVES.filter(m => m[4] && m[2] <= this.lv), a = pick(L.filter(m => !this.last.includes(m[0])).concat(L).slice(0, 4)), n = rint(2, 4), m = shuffle([2, 3, 4].filter(x => x !== n))[0], o = this.others([a[0]], 1, true)[0];
      do_ = [[a[0], n]]; en = `${a[4]} ${SAY_TIMES[n]}`; wrong = [[[a[0], m]]]; wrong.push([[o || a[0], o ? n : 9 - n - m]]);
    } else if (kind === 'then' || kind === 'before') {
      const a = this.one(pack), b = this.others([a], 1)[0], c = this.others([a, b], 1)[0], A = MOVE[a].say, B = MOVE[b].say; do_ = [[a, 1], [b, 1]]; wrong = [[[b, 1], [a, 1]], chance(.5) ? [[a, 1], [c, 1]] : [[c, 1], [b, 1]]];
      en = kind === 'then' ? `${A}, then ${B}` : chance(.5) ? `before you ${B}, ${A}` : `after you ${A}, ${B}`;
    } else if (kind === 'three') {
      const a = this.one(pack), [b, c] = this.others([a], 2), p = (...L) => L.map(x => [x, 1]); do_ = p(a, b, c); en = `${MOVE[a].say}, ${MOVE[b].say}, and ${MOVE[c].say}`; wrong = shuffle([p(b, a, c), p(a, c, b), p(c, b, a), p(b, c, a)]).slice(0, 2);
    } else { const a = this.one(pack); do_ = [[a, 1]]; en = MOVE[a].say; wrong = this.others([a], this.lv >= 5 && this.i > 5 ? 3 : 2).map(x => [[x, 1]]); }
    return { do_, en, wrong };
  }
  // 다음에 시킬 말. 물에 빠져 있으면 쉬운 구조 신호를 낸다. 못 맞히면 같은 말을 다시 해서, 방금 본 정답으로 올라올 수 있게 한다
  question() {
    const T = SAYS_TUNE, rescue = this.state === 'fall', P = this.plan[this.i]; let m;
    if (rescue) { const S = ['swim', 'kick', 'paddle'], L = S.filter(x => !this.redo.concat({ m: this.cur }).some(r => r.m.do_.some(d => d[0] === x))), a = this.sos ? this.cur.do_[0][0] : pick(L.length ? L : S); m = { do_: [[a, 1]], en: MOVE[a].say, wrong: shuffle(['sleep', 'sit', 'dance', 'wave']).slice(0, 2).map(x => [[x, 1]]) }; }
    else if (this.redo.length && this.redo[0].at <= this.i) m = Object.assign({}, this.redo.shift().m, { again: true });      // 아까 틀린 말을 다시
    else for (let k = 0, n = v => this.said[v.en] || 0; k < 20 && (!m || n(m) > +(k > 9)); k++) { const v = Object.assign(this.make(P.kind, k > 9 ? 0 : P.pack), { kind: P.kind }); if (!m || n(v) < n(m)) m = v; }      // 여러 번 뽑아 가장 적게 시킨 말을 고른다. 묶음의 말을 두 번씩 다 시켰으면 다른 묶음에서도 찾는다
    this.cur = m; this.said[m.en] = (this.said[m.en] || 0) + 1; this.last = this.last.concat(m.do_.map(x => x[0])).slice(-4);
    const en = bigFirst(m.en) + '!', long = m.do_.length > 1, base = m.do_.map(([id, n]) => n > 1 ? `${bigFirst(MOVE[id].short)} ${SAY_TIMES[n]}!` : bigFirst(MOVE[id].say) + '!'), right = { e: moveArt(m.do_), act: m.do_ };
    // line: 눈으로 보는 글. 처음에는 감추었다가 hintAt 이 지나면 보여 준다
    const q = { type: 'says', how: 'says', icon: '👂', head: 'Listen and move!', key: 'says:' + m.en, pics: true, ear: true, rows: long, line: en, say: `Coach says, ${m.en}!`, sayAfter: en, ex: { en, e: right.e }, keep: base, act: m.do_, rescue, fast: this.fast && !rescue, again: !!m.again };
    const newKind = this.fresh && m.kind === this.kind && m.kind !== 'one' && !this.shown; if (newKind) this.shown = true;
    q.demo = !rescue && !q.again && !q.fast && (newKind || (m.kind === 'one' && !this.known(base[0])));      // 처음 듣는 말은 콩이가 말하면서 몸으로도 보여 준다
    q.limit = (T.limit[this.i < 4 ? 0 : this.fast ? 2 : 1] + (m.do_.length - 1) * T.more + (rescue ? 4 : 0)) * T.stage[this.stage]; q.hintAt = q.demo || rescue ? -1 : T.hint[+long]; q.helpAt = q.demo ? 0 : q.limit * T.help[this.stage];
    return Quiz.put(q, right, m.wrong.map(w => ({ e: moveArt(w), act: w })));
  }

  /* ---- 대답한 뒤 ---- */
  answer(ok, late) {
    const T = SAYS_TUNE; if (this.state === 'fall') { if (ok) this.rescued(true); else if (++this.sos >= T.sos) this.rescued(false); return; }
    if (ok) { this.nOk++; this.combo++; this.best = Math.max(this.best, this.combo); this.say('right', { combo: this.combo }); if (this.combo % 3 === 0) { this.say('combo', { n: this.combo }); if (this.gulp) { this.gulp--; this.say('dry'); } } }
    else {
      this.combo = 0; if (!this.cur.again && this.i + T.again < T.n) this.redo.push({ at: this.i + T.again, m: this.cur });
      if (late) { this.nLate++; this.say('late'); } else { this.nBad++; this.gulp++; this.say('wrong', { n: this.gulp }); }      // 늦은 것은 물을 먹이지 않는다
    }
    this.marks[this.i] = ok ? 'ok' : 'bad'; this.i++; this.dadTurn(); if (this.gulp >= T.gulps) { this.nFall++; this.sos = 0; this.state = 'fall'; this.say('fall'); } else if (this.i >= T.n) this.state = 'done';
  }
  rescued(self) { this.gulp = 0; this.state = this.i >= SAYS_TUNE.n ? 'done' : 'play'; this.say('rescue', { self }); }
  // 아빠는 가끔 엉뚱한 동작을 하고, 세 번째에는 물에 빠졌다가 조금 뒤에 올라온다. 재미로만 하는 일이라 점수와는 상관없다
  dadTurn() {
    const T = SAYS_TUNE; this.dad = null; if (this.dadAt) { if (this.i >= this.dadAt && !this.dadDry) { this.dadDry = true; this.dad = 'back'; } return; } if (!chance(T.dad)) return;
    this.dad = pick(['dance', 'sleep', 'spin', 'wave', 'jump', 'nose'].filter(x => !this.cur.do_.some(d => d[0] === x))); if (++this.dadBad >= T.dadFall && this.i < T.n - T.dadOut && this.gulp < T.gulps) { this.dadAt = this.i + T.dadOut; this.dad = 'fall'; }
  }
  stars() { const bad = this.nBad + this.nLate; return bad <= 1 && !this.nFall ? 3 : bad <= 4 && this.nFall <= 1 ? 2 : 1; }
}

/* ---- 물가(3D) ----
   콩이는 뒤쪽 높은 의자 위에서 시키고, 나는 가운데 앞, 아빠와 엄마는 그 뒤 양옆에 선다. 가로로 넓은 화면에서는 의자를 낮춰 옆에 둔다(side).
   몸짓은 차례(seq)로 받아 시간에 맞춰 보여 주고, 물에 빠지면(fall) 첨벙거리다가(wet) 다시 뛰어오른다(back). */
const Deck = {
  who: {}, SEAT: 2.10, FALL: .85, BACK: .9,
  start() {
    const V = View; this.who = {}; this.talk = 0; if (!V.ok) { for (const w of ['me', 'bean', 'dad', 'mom']) this.who[w] = { w, seq: null, T: 0, sp: 1, mood: '', st: '' }; return; } V.clear(); V.world('town'); V.mode = 'deck'; const X = this.X = -HALF_X - 2.5, Z = this.Z = 16.9 /* 파라솔과 파라솔 사이 */, chair = this.stool = this.chair(); V.scene.add(chair); V.extra.push({ m: chair });
    const add = (w, look, x, z, y, i, h) => { const f = new Swimmer3(look); V.scene.add(f.g); V.act.push({ fig: f, dispose: () => f.dispose() }); return this.who[w] = { w, f, g: f.g, S: V.idle(i), x, z, y, h, seq: null, T: 0, sp: 1, mood: '', moodT: 0, st: '', q: 0, wet: 0, face: null }; };
    const me = add('me', V.myLook(false, false), X + .55, Z, .22, 0, 1.5), bean = add('bean', castLook('bean'), X, Z, 0, 1, 1.0); add('dad', castLook('dad'), X - .55, Z + 1.30, .22, 2, 2.0); add('mom', castLook('mom'), X - .55, Z - 1.30, .22, 3, 1.5);
    V.me = me; V.coach = bean; this.camL = 0; this.camZ = Z; bean.mood = 'boss'; V.snap = true;
  },
  // 3D 를 못 쓰는 기기: 지금 하는 동작을 그림으로 보여 준다(보여 줄 것이 바뀔 때만 새로 그린다)
  flat(dt) {
    const me = this.who.me, b = this.who.bean; if (!me) return null; let id = null; this.talk = Math.max(0, this.talk - dt); for (const c of [me, b]) if (c.seq) { c.T += dt * c.sp; const m = c.T < 0 ? null : Moves.at(c.seq, c.T); if (c.T >= 0 && !m) c.seq = null; if (m) id = '#do-' + m[0]; }
    return me.st ? '#sink' : id || (this.talk ? '#says' : '#me');
  },
  // 콩이의 높은 의자: 하얀 다리, 노란 사다리, 빨간 발판
  chair() {
    const h = this.SEAT, L = [], post = (x, z, X, Z, y0, y1, r) => { const g = tube([[x, y0, z], [(x + X) / 2, (y0 + y1) / 2, (z + Z) / 2], [X, y1, Z]], () => r, 8); L.push(paint(g, '#ffffff', .4)); };
    for (const s of [-1, 1]) { post(.46, s * .46, .34, s * .34, 0, h - .04, .046); post(-.46, s * .46, -.34, s * .34, 0, h + .95, .046); }
    for (let i = 1; i < 7; i++) { const u = i / 7, w = lerp(.46, .34, u); L.push(paint(put(tube([[0, 0, -w], [0, 0, 0], [0, 0, w]], () => .036, 8), lerp(.46, .34, u), h * u, 0), '#ffd21f', .4)); }
    L.push(paint(put(new THREE.BoxGeometry(.92, .09, .96), 0, h - .045, 0), '#ff5a4e', .4), paint(put(new THREE.BoxGeometry(.07, .30, .92), -.36, h + .74, 0), '#ff5a4e', .4), paint(put(ball(.10, .10, .10, 14, 10), -.32, h + .74, 0, 0, 0, 0, .45, 1, 1), '#ffffff', .4)); const m = mesh(merge(L), toyMat()); Ink.add(m); return m;
  },
  act(w, seq, delay = 0, sp = 1) { const c = this.who[w]; if (!c || c.st) return; c.seq = seq; c.T = -delay * sp; c.sp = sp; c.face = null; },
  mood(w, m, sec = 1e9) { const c = this.who[w]; if (c) { c.mood = m; c.moodT = sec; c.mt = 0; } },
  fall(w) { const c = this.who[w]; if (c && !c.st) { c.st = 'fall'; c.q = 0; c.seq = null; } },
  back(w) { const c = this.who[w]; if (c && c.st) { if (!View.ok) { c.st = ''; return; } c.st = 'back'; c.q = 0; const x = .85 - HALF_X; View.fx.burst(x, .05, c.z, 90, 4.4, .13); World.ripple(x, c.z, 1.3); } },
  // 소리가 나는 때마다 몸짓에 어울리는 작은 효과
  beat(id, i) {
    const c = this.who.me, fx = View.fx, r = Math.random; if (!View.ok || !c || c.st) return; const p = c.g.position, x = p.x, y = .24, z = p.z;
    if (['jump', 'stomp', 'hop', 'frog', 'elephant'].includes(id)) { if (id === 'stomp' || id === 'elephant') View.bump = .05; for (let k = 0; k < 9; k++) { const a = r() * TAU; fx.add(x + Math.cos(a) * .2, y, z + Math.sin(a) * .3, Math.cos(a) * 1.1, .3 + r() * .5, Math.sin(a) * 1.3, .45, .10, '#ffffff', 3); } }
    if (id === 'clap') for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; fx.add(x + .52, p.y + .30, z, .4, Math.sin(a) * 1.5, Math.cos(a) * 1.5, .32, .09, '#ffd21f', 3); }
    if (id === 'bubbles') for (let k = 0; k < 3; k++) fx.add(x + .55, p.y + .52, z + (r() - .5) * .12, .5 + r() * .7, .5 + r() * .6, (r() - .5) * .9, 1.3 + r() * .9, .10 + r() * .13, '#c9f3ff', 1.4);
    if (id === 'kick' || id === 'swim' || id === 'paddle') for (let k = 0; k < 5; k++) fx.add(x + .5 + r() * .2, id === 'kick' ? .5 : p.y, z + (r() - .5) * .6, .6 + r(), 1 + r() * 1.6, (r() - .5) * 1.6, .6, .08, '#eafcff', 0);
    if (id === 'dance' || id === 'monkey') fx.add(x + .2, p.y + .95, z + (i % 2 ? .5 : -.5), 0, .9, (r() - .5) * .6, .9, .16, i % 2 ? '#ff7fc0' : '#ffd21f', 3);
    if (id === 'lion') for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; fx.add(x + .6, p.y + .50, z, 1.6, Math.sin(a) * 1.3, Math.cos(a) * 1.3, .5, .15, '#ffb52e', 3); }
  },
  stop() { this.who = {}; }, stopActs() { for (const w in this.who) this.who[w].seq = null; },
  cheer(n = 26) { if (View.ok) { View.fx.confetti(this.X + .6, 2.6, this.Z, n, 4.2); World.joy.value = 1; } },
  frame(dt, t) {
    const V = View, W = this.who, wx = .85 - HALF_X, fx = V.fx, r = Math.random; this.talk = Math.max(0, this.talk - dt);
    const f = V.free, asp = f.w / f.h, sd = this.side = V.snap ? +(asp > 1.6) : ease(this.side || 0, asp > 1.6 ? 1 : 0, 4, dt), hi = lerp(1, .56, sd), bean = W.bean; this.stool.position.set(lerp(this.X - 1.45, this.X - .25, sd), .22, this.Z + sd * 2.62); this.stool.scale.set(1, hi, 1); bean.x = this.stool.position.x + .07; bean.z = this.stool.position.z; bean.y = .22 + this.SEAT * hi;
    for (const w in W) {
      const c = W[w], g = c.g, size = c.f.size, o = { t: t + c.z }; c.q += dt; c.moodT -= dt; if (c.moodT <= 0) { c.mood = w === 'bean' ? 'boss' : ''; c.moodT = 1e9; } c.mt = (c.mt || 0) + dt;
      if (c.st === 'fall' || c.st === 'back') {
        const back = c.st === 'back', u = clamp(c.q / (back ? this.BACK : this.FALL), 0, 1), a = back ? 1 - u : u, k = back ? a : smooth(.22, 1, a), y0 = .22 + .79 * size, y = lerp(y0, -.62, k * k) + Math.sin(k * Math.PI) * (back ? 1.0 : .55); c.f.pose(c.S, { t: t * (back ? 1 : 1.2), mode: 'claw', face: back ? 1 : 3 });
        g.position.set(lerp(c.x, wx, k), y, c.z); g.quaternion.setFromAxisAngle(_Y, Math.PI / 2 + (back ? u * TAU : 0)); g.quaternion.multiply(_q1.setFromAxisAngle(_X, back ? 0 : k * .9 - Math.sin(clamp(u / .22, 0, 1) * Math.PI) * .25));
        if (u >= 1) { if (back) { c.st = ''; c.wet = 3; c.mood = ''; } else { c.st = 'wet'; fx.burst(wx, .05, c.z, 120, 4.6, .14); World.ripple(wx, c.z, 1.6); } c.q = 0; } continue;
      }
      if (c.st === 'wet') { c.f.pose(c.S, Object.assign(o, { mode: 'do', id: 'bird', T: c.q + 1, loop: true, face: c.face ?? 3 })); g.position.set(wx, -.55 + Math.sin(t * 1.9) * .08, c.z); g.rotation.set(0, Math.PI / 2, Math.sin(t * 2.2) * .12); if (r() < dt * 16) fx.add(wx + r() * .3, .05, c.z + (r() - .5) * .9, (r() - .5), 1 + r() * 1.6, (r() - .5) * 1.4, .6, .09, '#f4fdff', 0); continue; }
      let m = null; if (c.seq) { c.T += dt * c.sp; m = c.T < 0 ? null : Moves.at(c.seq, c.T); if (c.T >= 0 && !m) c.seq = null; }
      if (m) c.f.pose(c.S, Object.assign(o, { mode: 'do', id: m[0], n: m[1], T: m[2], face: c.face })); else if (c.mood === 'win' || c.mood === 'sad') c.f.pose(c.S, Object.assign(o, { mode: c.mood, face: c.face })); else if (c.mood) c.f.pose(c.S, Object.assign(o, { mode: 'do', id: w === 'bean' && c.mood === 'boss' && !this.talk ? 'fold' : c.mood, T: c.mt, loop: true, face: c.face })); else c.f.pose(c.S, Object.assign(o, { mode: 'stand', face: c.face }));
      g.rotation.set(0, Math.PI / 2 + (w === 'dad' ? -.16 : w === 'mom' ? .16 : w === 'bean' ? .45 * sd : 0), 0); c.f.ground(c.y); g.position.x = c.x; g.position.z = c.z; if (c.wet > 0) { c.wet -= dt; if (r() < dt * 22) fx.add(c.x + (r() - .5) * .5, g.position.y + (r() - .3) * .8, c.z + (r() - .5) * .6, 0, .05, 0, .5, .07, '#d9f8ff', 0); }
    }
    // 카메라: 물 위에서 네 식구를 정면으로. 내가 물에 빠지면 물가로 내려온다
    const tv = Math.tan(lerp(.35, .24, sd)), D = Math.max(lerp(1.72, 1.45, sd) / tv, lerp(2.0, 2.75, sd) / (tv * asp)), drop = [W.me, W.dad].find((c, i) => (c.st === 'fall' && c.q > .3) || (c.st === 'wet' && (!i || c.q < 1.1))); this.camL = V.snap ? 0 : ease(this.camL, drop ? 1 : 0, 3.2, dt); if (drop) this.camZ = drop.z; V.rig.v = 2 * Math.atan(tv); V.bump = ease(V.bump || 0, 0, 9, dt);
    const c = V.cam, k = this.camL, X = this.X, b = V.calm ? 0 : V.bump * Math.sin(t * 60); const mid = lerp(this.Z + sd * .45, this.camZ, k); c.position.set(lerp(X + D, wx + Math.max(1.13 / tv, 1.15 / (tv * asp)), k), lerp(lerp(2.25, 2.0, sd), 1.35, k) + b, mid + Math.sin(t * .3) * .10); c.lookAt(lerp(X, wx, k), lerp(lerp(1.74, 1.30, sd), .45, k) + b, mid); World.joy.value = ease(World.joy.value, .22, .8, dt);
  }
};
