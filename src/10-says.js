/* ===== 「Coach says」: 듣고 움직이기 =====
   콩이 코치가 영어로 시키면 내 강아지가 그대로 움직인다. 시키는 말과 묶음은 02-words.js 의 MOVES·SAY_PACKS. SaysRun 은 화면을 모르는 계산(Node 에서도 검사한다), Deck 은 3D 물가, 몸짓은 07-moves.js.
   놀이는 두 가지다. 연습(Practice)은 모든 말이 "Coach says, …" 로 시작한다. 속임수(Tricks!)에는 "Coach says" 가 빠진 말이 섞여 나오고, 그때는 가만히 있어야 맞다.
   속아서 움직이면 옐로카드, 두 장이면 레드카드로 한 번 쉰다. 세 번째 놀이 「My Turn!」(내가 코치 되기)의 규칙은 10-turn.js 에 있고, 물가(Deck)는 함께 쓴다. */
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
  sos: 3,                    // 물에 빠졌을 때 이만큼 못 맞히면 엄마가 건져 준다
  early: .5,                 // 말이 시작되고 이만큼 안에 누른 것은 앞 화면에서 이어 누른 것으로 보고 세지 않는다
  /* 속임수 놀이(Tricks!) */
  tricks: 4,                 // 한 판에 섞는 속임수의 수
  wait: [5.2, 4.6, 3.8],     // 속임수에 안 움직이고 이만큼(초) 버티면 알아챈 것으로 친다: 처음 넷 / 가운데 / 빠른 차례
  lead: .45,                 // 속임수 앞에 "Now," "Dad says," 같은 말(02-words.js 의 SAY_TRICKS)을 붙일 확률
  cards: 2,                  // 옐로카드가 이만큼 모이면 레드카드: 다음 한 번은 앉아서 쉰다
  dadTrick: .6,              // 속임수에 아빠가 속아서 움직일 확률
  dadEarly: 1.1              // 속은 아빠는 속임수가 끝나기 이만큼(초) 전에 먼저 움직인다(따라 하면 나도 속는다)
};
const MOVE = Object.fromEntries(MOVES.map(([id, say, pack, not, short]) => [id, { id, say, pack, not: not ? not.split(' ') : [], short }]));
const SAY_TIMES = ['', 'once', 'two times', 'three times', 'four times'], SAY_MAX = SAY_PACKS.length - 1;
const bigFirst = s => s[0].toUpperCase() + s.slice(1), moveArt = L => L.map(([id, n]) => '#do-' + id + (n > 1 ? ' #n-' + n : '')).join(' #to ');
for (const [id, say] of MOVES) WordBook.art[bigFirst(say) + '!'] = '#do-' + id;
for (const m of MOVES) if (m[4]) for (let n = 2; n < SAY_TIMES.length; n++) WordBook.art[`${bigFirst(m[4])} ${SAY_TIMES[n]}!`] = moveArt([[m[0], n]]);

// 열린 묶음의 번호. 단계(Easy·Medium·Hard)를 올리면 그만큼은 바로 열린다
const saysLv = () => Store.d.set.open ? SAY_MAX : clamp(Math.max(Store.d.says, SAYS_TUNE.start[Store.d.stage]), 1, SAY_MAX);
// 시작 카드에서 처음에 골라 둘 놀이(1 연습, 2 속임수, 3 내가 코치): 고른 적이 있으면 그것, 없으면 앞의 놀이에서 별을 둘 넘게 받은 다음 것
const saysMode = () => { const won = key => Object.keys(Store.d.best).some(k => k.replace(/\d+$/, '') === key && Store.d.best[k] > 1); return clamp(Math.floor(Store.d.mode), 0, 3) || (won('trick') ? 3 : won('says') ? 2 : 1); };
// 묶음마다 새로 배우는 동작(4 와 7~9 는 새 동작이 아니라 새 말투)
const packMoves = k => MOVES.filter(m => m[2] === k);

class SaysRun {
  /* o: { lv 고른 묶음, stage 영어 단계 0~2, trick 속임수 놀이인지, known(말) 전에 맞힌 적이 있는 말인지, fresh 이 묶음을 처음 하는지 } */
  constructor(o) {
    this.lv = clamp(o.lv, 1, SAY_MAX); this.stage = o.stage || 0; this.known = o.known || (() => false); this.fresh = !!o.fresh; this.redo = []; this.marks = []; this.sos = 0; this.cur = null; this.i = 0; this.state = 'play'; this.gulp = 0; this.combo = 0; this.best = 0; this.nOk = 0; this.nBad = 0; this.nLate = 0; this.nFall = 0; this.t0 = 0; this.ev = []; this.said = {}; this.last = []; this.dadBad = 0;
    this.trick = !!o.trick; this.tricks = this.trick ? this.trickTurns() : new Set(); this.heard = new Set(); this.sly = false; this.cards = 0; this.out = false; this.dadCards = 0; this.dadOut = -1; this.nTrick = 0; this.nIce = 0; this.nFool = 0; this.nRed = 0;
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
  // 속임수가 나올 차례: 첫 말은 늘 진짜이고, 나머지를 고르게 나눈 칸마다 하나씩 넣는다
  trickTurns() { const n = SAYS_TUNE.n - 1, k = Math.min(SAYS_TUNE.tricks, n), S = new Set(); for (let j = 0; j < k; j++) { let x = 1 + Math.floor((j + rand()) * n / k); while (S.has(x) && x < n) x++; S.add(x); } return S; }
  // 전에 맞힌 적이 있거나 이 판에서 들어 본 동작인지
  knows(id) { return this.heard.has(id) || this.known(bigFirst(MOVE[id].say) + '!'); }
  // 묶음에서 동작 하나. 방금 나온 것은 되도록 피하고, 곧 다시 시킬 것(redo)은 뺀다. 속임수(sly)는 아는 말로만 낸다: 처음 듣는 말은 콩이가 몸으로 보여 주는데, 속임수는 보여 줄 수 없다
  one(pack) { const wait = this.redo.flatMap(r => r.m.do_.map(d => d[0])), ok = MOVES.filter(m => m[2] <= this.lv && !wait.includes(m[0])), know = A => A.filter(m => this.knows(m[0])), old = this.sly ? know(ok).length ? know(ok) : know(MOVES) : [], all = old.length ? old : ok, L = all.filter(m => m[2] === pack), f = A => A.filter(m => !this.last.includes(m[0])), c = f(L).length ? f(L) : f(all).length ? f(all) : all; return pick(c)[0]; }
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
    const T = SAYS_TUNE, rescue = this.state === 'fall', sly = this.sly = !rescue && this.tricks.has(this.i); let P = this.plan[this.i], m;
    if (sly && this.fresh && P.kind === this.kind && !this.shown) P = { kind: 'one', pack: 1 };      // 새 말투는 진짜로 한 번 보여 준 뒤에야 속임수로 쓴다
    if (rescue) { const S = ['swim', 'kick', 'paddle'], L = S.filter(x => !this.redo.concat({ m: this.cur }).some(r => r.m.do_.some(d => d[0] === x))), a = this.sos ? this.cur.do_[0][0] : pick(L.length ? L : S); m = { do_: [[a, 1]], en: MOVE[a].say, wrong: shuffle(['sleep', 'sit', 'dance', 'wave']).slice(0, 2).map(x => [[x, 1]]) }; }
    else if (!sly && this.redo.length && this.redo[0].at <= this.i) m = Object.assign({}, this.redo.shift().m, { again: true });      // 아까 틀린 말을 다시
    else for (let k = 0, n = v => this.said[v.en] || 0; k < 20 && (!m || n(m) > +(k > 9)); k++) { const v = Object.assign(this.make(P.kind, k > 9 ? 0 : P.pack), { kind: P.kind }); if (!m || n(v) < n(m)) m = v; }      // 여러 번 뽑아 가장 적게 시킨 말을 고른다. 묶음의 말을 두 번씩 다 시켰으면 다른 묶음에서도 찾는다
    m.sly = sly; this.sly = false; this.cur = m; this.said[m.en] = (this.said[m.en] || 0) + 1; this.last = this.last.concat(m.do_.map(x => x[0])).slice(-4); if (!sly) for (const d of m.do_) this.heard.add(d[0]);
    // 앞에 붙는 말: 진짜는 "Coach says, ", 속임수는 없거나 다른 말("Please before you …" 처럼 어색한 것은 뺀다)
    const L = sly && chance(T.lead) ? SAY_TRICKS.filter(t => t[1] <= this.lv && (t[0].endsWith(', ') || m.kind !== 'before')) : [], by = L.length ? pick(L) : sly ? [''] : ['Coach says, '], say = bigFirst(by[0] + m.en) + '!';
    const en = bigFirst(m.en) + '!', long = m.do_.length > 1, base = m.do_.map(([id, n]) => n > 1 ? `${bigFirst(MOVE[id].short)} ${SAY_TIMES[n]}!` : bigFirst(MOVE[id].say) + '!'), right = { e: moveArt(m.do_), act: m.do_ };
    // line: 눈으로 보는 글. 처음에는 감추었다가 hintAt 이 지나면 보여 준다
    const q = { type: 'says', how: this.trick && !rescue ? 'trick' : 'says', icon: '👂', head: this.trick && !rescue ? 'Move or freeze?' : 'Listen and move!', key: 'says:' + m.en, pics: true, ear: true, rows: long, line: this.trick ? say : en, say, sayAfter: en, teach: this.trick ? say : en, ex: { en, e: right.e }, keep: base, act: m.do_, rescue, fast: this.fast && !rescue, again: !!m.again, trick: sly, by };
    const newKind = !sly && this.fresh && m.kind === this.kind && m.kind !== 'one' && !this.shown; if (newKind) this.shown = true;
    q.demo = !rescue && !q.again && !q.fast && (newKind || (m.kind === 'one' && !this.known(base[0]))) && (!sly || (this.nTrick > 0 && chance(.5)));      // 처음 듣는 말은 콩이가 말하면서 몸으로도 보여 준다. 속임수에서도 가끔 함께 움직인다(그래서 콩이가 움직이는지만 보고는 알 수 없다)
    q.limit = (T.limit[this.i < 4 ? 0 : this.fast ? 2 : 1] + (m.do_.length - 1) * T.more + (rescue ? 4 : 0)) * T.stage[this.stage]; q.hintAt = q.demo || rescue ? -1 : T.hint[+long]; q.helpAt = q.demo || sly ? 0 : q.limit * T.help[this.stage];
    // 속임수: 보기와 시간 줄은 진짜와 똑같고(눈치채지 못하게), 맞는 보기는 없다(a = -1). wait 까지 아무것도 안 누르면 맞힌 것이다
    q.wait = sly ? T.wait[this.i < 4 ? 0 : this.fast ? 2 : 1] + (m.do_.length - 1) * T.more / 2 : 0; q.dadAt = sly && this.dadOut !== this.i && chance(T.dadTrick) ? q.wait - T.dadEarly : 0;
    Quiz.put(q, right, m.wrong.map(w => ({ e: moveArt(w), act: w }))); if (sly) { q.bait = q.a; q.a = -1; } return q;
  }

  /* ---- 대답한 뒤 ----
     속임수에서는 ok 가 「안 움직였다」는 뜻이고, dad 는 아빠가 속아서 움직였는지 */
  answer(ok, late, dad) {
    const T = SAYS_TUNE, sly = this.cur.sly; if (this.state === 'fall') { if (ok) this.rescued(true); else if (++this.sos >= T.sos) this.rescued(false); return; }
    if (ok) { this.nOk++; this.combo++; this.best = Math.max(this.best, this.combo); this.say('right', { combo: this.combo }); if (this.combo % 3 === 0) { this.say('combo', { n: this.combo }); if (this.gulp) { this.gulp--; this.say('dry'); } } }
    else if (sly) { this.combo = 0; this.nFool++; const red = ++this.cards >= T.cards; if (red) { this.nRed++; this.out = this.i + 1 < T.n; } this.say('card', { red }); }
    else {
      this.combo = 0; if (!this.cur.again && this.i + T.again < T.n) this.redo.push({ at: this.i + T.again, m: this.cur });
      if (late) { this.nLate++; this.say('late'); } else { this.nBad++; this.gulp++; this.say('wrong', { n: this.gulp }); }      // 늦은 것은 물을 먹이지 않는다
    }
    if (sly) { this.nTrick++; if (ok) this.nIce++; } this.marks[this.i] = ok ? sly ? 'ice' : 'ok' : sly ? 'fool' : 'bad'; this.i++; this.dadTurn(dad); if (this.gulp >= T.gulps) { this.nFall++; this.sos = 0; this.state = 'fall'; this.say('fall'); } else if (this.i >= T.n) this.state = 'done';
  }
  // 레드카드를 받은 다음 차례: 나는 앉아서 쉬고, 식구들이 하는 것을 보고 듣는다. 이 차례에 넣으려던 속임수는 뒤로 미룬다
  rest() {
    const T = SAYS_TUNE, m = this.make('one', rint(1, this.lv)); this.last = this.last.concat(m.do_[0][0]).slice(-4); this.heard.add(m.do_[0][0]); this.marks[this.i] = 'out'; if (this.tricks.delete(this.i)) for (let j = this.i + 1; j < T.n; j++) if (!this.tricks.has(j)) { this.tricks.add(j); break; }
    this.i++; this.out = false; this.cards = 0; this.dad = null; if (this.i >= T.n) this.state = 'done'; return { act: m.do_, line: `Coach says, ${m.en}!`, e: moveArt(m.do_) };
  }
  rescued(self) { this.gulp = 0; this.state = this.i >= SAYS_TUNE.n ? 'done' : 'play'; this.say('rescue', { self }); }
  // 아빠는 가끔 엉뚱한 동작을 하고, 세 번째에는 물에 빠졌다가 조금 뒤에 올라온다. 속임수 놀이에서는 속아서 카드를 받고, 두 장이면 다음 한 번(dadOut)을 쉰다. 재미로만 하는 일이라 점수와는 상관없다
  dadTurn(moved) {
    const T = SAYS_TUNE; this.dad = null; if (this.trick) { if (moved) { const red = ++this.dadCards >= T.cards; this.dad = red ? 'red' : 'yellow'; if (red) { this.dadCards = 0; this.dadOut = this.i; } } return; } if (this.dadAt) { if (this.i >= this.dadAt && !this.dadDry) { this.dadDry = true; this.dad = 'back'; } return; } if (!chance(T.dad)) return;
    this.dad = pick(['dance', 'sleep', 'spin', 'wave', 'jump', 'nose'].filter(x => !this.cur.do_.some(d => d[0] === x))); if (++this.dadBad >= T.dadFall && this.i < T.n - T.dadOut && this.gulp < T.gulps) { this.dadAt = this.i + T.dadOut; this.dad = 'fall'; }
  }
  stars() { const bad = this.nBad + this.nLate + this.nFool + this.nRed; return bad <= 1 && !this.nFall ? 3 : bad <= 4 && this.nFall <= 1 ? 2 : 1; }
}

/* ---- 물가(3D) ----
   콩이는 뒤쪽 높은 의자 위에서 시키고, 나는 가운데 앞, 아빠와 엄마는 그 뒤 양옆에 선다. 가로로 넓은 화면에서는 의자를 낮춰 옆에 둔다(side).
   몸짓은 차례(seq)로 받아 시간에 맞춰 보여 주고, 물에 빠지면(fall) 첨벙거리다가(wet) 다시 뛰어오른다(back). 속임수에 안 속으면 얼음(ice)이 되었다가 풀리고(thaw), 속으면 콩이가 카드(card)를 든다.
   「My Turn!」(turn)에서는 내가 확성기를 들고 의자에 올라가고, 콩이는 내려와 식구들과 함께 선다. 부른 식구는 가운데 앞으로 나와(call) 동물 모자를 쓰고(hat) 시키는 대로 한다. */
const Deck = {
  who: {}, SEAT: 2.10, FALL: .85, BACK: .9,
  start(turn) {
    const V = View; this.who = {}; this.talk = 0; this.turn = !!turn; this.show = ''; this.zoom = this.near = 0; if (!V.ok) { for (const w of ['me', 'bean', 'dad', 'mom']) this.who[w] = { w, seq: null, T: 0, sp: 1, mood: '', st: '', ice: -1 }; return; } V.clear(); V.world('town'); V.mode = 'deck'; const X = this.X = -HALF_X - 2.5, Z = this.Z = 16.9 /* 파라솔과 파라솔 사이 */, chair = this.stool = this.chair(); V.scene.add(chair); V.extra.push({ m: chair });
    const add = (w, look, x, z, y, i, h) => { const f = new Swimmer3(look); V.scene.add(f.g); V.act.push({ fig: f, dispose: () => f.dispose() }); return this.who[w] = { w, f, g: f.g, S: V.idle(i), x, z, y, h, seq: null, T: 0, sp: 1, mood: '', moodT: 0, st: '', q: 0, wet: 0, face: null, ice: -1 }; };
    this.red = false; const card = this.cardM = mesh(paint(new THREE.BoxGeometry(.34, .48, .03), '#ffffff', .4), toyMat({ glow: .55 })); Ink.add(card); card.visible = false; V.scene.add(card); V.extra.push({ m: card });
    const me = add('me', Object.assign(V.myLook(false, false), turn ? { wear: ['whistle'] } : {}), X + .55, Z, .22, 0, 1.5), bean = add('bean', castLook('bean'), X, Z, 0, 1, 1.0); add('dad', castLook('dad'), X - .55, Z + 1.30, .22, 2, 2.0); add('mom', castLook('mom'), X - .55, Z - 1.30, .22, 3, 1.5);
    V.me = me; V.coach = bean; this.camL = 0; this.camZ = Z; bean.mood = turn ? '' : 'boss'; V.snap = true; if (!turn) return;
    bean.x = X + .55; bean.y = .22; const G = this.mega = megaphone(); G.scale.setScalar(1.0); G.position.set(0, -.40, HZ - .085); G.rotation.x = Math.PI - .10; G.visible = false; Ink.add(G); me.f.head.add(G);
  },
  /* ---- 「My Turn!」 ----
     부른 식구(cast)가 설 자리: 하나면 가운데 앞, 둘이면 앞에 나란히, 모두면 셋이 다 함께. 나머지는 뒤에서 구경한다 */
  spots(cast) {
    const X = this.X, Z = this.Z, back = { dad: [X - .55, Z + 1.30], mom: [X - .55, Z - 1.30] }; if (cast.length > 2) return { dad: [X - .20, Z + 1.18], mom: [X - .20, Z - 1.18], bean: [X + .55, Z] };
    if (cast.length > 1) { const [a, b] = ['dad', 'bean', 'mom'].filter(w => cast.includes(w)), c = ['dad', 'mom', 'bean'].find(w => !cast.includes(w)); const k = c === 'dad' ? -.28 : .28; return { [a]: [X + .45, Z + k + .66], [b]: [X + .45, Z + k - .66], [c]: [X - .30, Z + (c === 'dad' ? 1.50 : -1.66)] }; }
    const c = cast[0] || 'bean', out = { [c]: [X + .55, Z] }; for (const w of ['dad', 'mom', 'bean']) if (w !== c) out[w] = back[w] || back[c]; return out;      // 콩이는 불려 나간 식구의 자리에 선다
  },
  // 부른 식구는 앞으로, 앞에 있던 식구는 뒤로 폴짝 뛴다. 돌려주는 값은 걸리는 시간(초)
  call(cast) { if (!View.ok) return 0; const S = this.spots(cast); let sec = 0; for (const w in S) { const c = this.who[w], [x, z] = S[w]; if (Math.hypot(c.x - x, c.z - z) < .02) continue; c.seq = null; c.go = { x: c.x, z: c.z, X: x, Z: z, q: cast.includes(w) ? 0 : -.10 }; sec = .62; } return sec; },
  // 묻거나 말하는 식구: 말풍선이 따라다니고, 손가락을 흔들며 말한다
  ask(w, sec) { const c = this.who[w]; if (!c) return; this.asker = w; if (View.ok) View.coach = c; this.mood(w, 'boss', sec); this.talk = Math.max(this.talk, sec); },
  // 동물 모자를 씌우거나(kind) 벗긴다('')
  hat(w, kind) {
    const c = this.who[w]; if (!c || !View.ok || (c.f.hatId || '') === (kind || '')) return; Hats.wear(c.f, kind); c.g.updateMatrixWorld(true); const p = c.f.head.localToWorld(View.v.set(0, -.10, HZ)), x = p.x, y = p.y, z = p.z, r = Math.random;
    for (let i = 0; i < 20; i++) { const a = r() * TAU, b = (r() - .5) * 2.6, q = .7 + r() * .9; View.fx.add(x + .12, y + b * .12, z + Math.sin(a) * .2, .25 + Math.cos(a) * q * .4, b * q * .7, Math.sin(a) * q * 1.2, .34 + r() * .24, .17 + r() * .14, i % 4 ? '#ffffff' : '#ffe58a', 3); }
  },
  // 3D 를 못 쓰는 기기: 지금 하는 동작을 그림으로 보여 준다(보여 줄 것이 바뀔 때만 새로 그린다)
  flat(dt) {
    const me = this.who.me, b = this.who.bean; if (!me) return null; let id = null; this.talk = Math.max(0, this.talk - dt); for (const c of this.turn ? Object.values(this.who) : [me, b]) if (c.seq) { c.T += dt * c.sp; const m = c.T < 0 ? null : Moves.at(c.seq, c.T); if (c.T >= 0 && !m) c.seq = null; if (m) id = m[0] === 'card' ? '#foul-' + (this.red ? 'red' : 'yellow') : '#do-' + m[0]; }
    if (this.turn) return id && id.startsWith('#foul') ? id : this.who.dad.st ? '#who-dad #sink' : id && this.show || (this.talk ? '#who-' + (this.asker || 'bean') : '#me 📣');      // show 는 지금 시킨 말의 그림(누가 + 무엇을 + 어떻게)
    return me.st ? '#sink' : me.ice >= 0 ? '#ice' : id || (me.mood === 'bench' ? '#bench' : this.talk ? '#says' : '#me');
  },
  // 콩이의 높은 의자: 하얀 다리, 노란 사다리, 빨간 발판
  chair() {
    const h = this.SEAT, L = [], post = (x, z, X, Z, y0, y1, r) => { const g = tube([[x, y0, z], [(x + X) / 2, (y0 + y1) / 2, (z + Z) / 2], [X, y1, Z]], () => r, 8); L.push(paint(g, '#ffffff', .4)); };
    for (const s of [-1, 1]) { post(.46, s * .46, .34, s * .34, 0, h - .04, .046); post(-.46, s * .46, -.34, s * .34, 0, h + .95, .046); }
    for (let i = 1; i < 7; i++) { const u = i / 7, w = lerp(.46, .34, u); L.push(paint(put(tube([[0, 0, -w], [0, 0, 0], [0, 0, w]], () => .036, 8), lerp(.46, .34, u), h * u, 0), '#ffd21f', .4)); }
    L.push(paint(put(new THREE.BoxGeometry(.92, .09, .96), 0, h - .045, 0), '#ff5a4e', .4), paint(put(new THREE.BoxGeometry(.07, .30, .92), -.36, h + .74, 0), '#ff5a4e', .4), paint(put(ball(.10, .10, .10, 14, 10), -.32, h + .74, 0, 0, 0, 0, .45, 1, 1), '#ffffff', .4)); const m = mesh(merge(L), toyMat()); Ink.add(m); return m;
  },
  // 얼음 덩어리: 네모의 모서리를 둥글게 깎고 조금씩 찌그러뜨린 뒤, 위에 눈을 얹는다(높이 1, 바닥이 0)
  block() {
    const g = new THREE.BoxGeometry(1, 1, 1, 3, 4, 3).toNonIndexed(), p = g.attributes.position, j = (a, b, c) => { const v = Math.sin(a * 91.7 + b * 47.3 + c * 153.1) * 4375.85; return (v - Math.floor(v) - .5) * .05; };
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) * 2, y = p.getY(i) * 2, z = p.getZ(i) * 2, n = Math.pow(x ** 6 + y ** 6 + z ** 6, 1 / 6); p.setXYZ(i, x / n / 2 + j(x, y, z), y / n / 2 + .5 + (y > -.9 ? j(y, z, x) : 0), z / n / 2 + j(z, x, y)); }
    g.computeVertexNormals(); const G = new THREE.Group(), ice = mesh(paint(g, '#ffffff', 1), toyMat({ alpha: .40, color: '#8fdcff', side: THREE.DoubleSide })), snow = mesh(merge([[0, 0, .40, .055, .38], [.27, .22, .20, .075, .18], [-.26, .20, .17, .065, .19], [.24, -.25, .16, .06, .17], [-.27, -.22, .19, .08, .17]].map(([x, z, a, b, c]) => paint(put(ball(a, b, c, 14, 8), x, .985, z), '#ffffff', .3))), toyMat()); ice.renderOrder = 5; Ink.add(snow); G.add(ice, snow); G.visible = false; View.scene.add(G); View.extra.push({ m: G }); return G;
  },
  // 안 속았을 때: 그대로 얼음이 된다
  freeze(L) { for (const w of L) { const c = this.who[w]; if (!c || c.st) continue; c.ice = 0; c.seq = null; if (View.ok && !c.iceM) c.iceM = this.block(); } },
  thaw() {
    for (const w in this.who) { const c = this.who[w]; if (!(c.ice >= 0)) continue; c.ice = -1; if (!View.ok) continue; c.iceM.visible = false; c.f.still = 0; const fx = View.fx, r = Math.random, z = c.f.size; for (let i = 0; i < 26; i++) { const a = r() * TAU, q = .3 + r() * 1.5; fx.add(c.x + Math.cos(a) * .4 * z, c.y + r() * 1.7 * z, c.z + Math.sin(a) * .4 * z, Math.cos(a) * q, .5 + r() * 2.2, Math.sin(a) * q, .55 + r() * .35, .09 + r() * .10, i % 3 ? '#bfeeff' : '#ffffff', i % 2 ? 0 : 2); } }
  },
  card(red) { this.red = red; if (this.cardM) this.cardM.material.uniforms.uTint.value.set(red ? '#f0212b' : '#ffd21f'); this.act(this.turn ? 'me' : 'bean', [['card', 1]]); },
  act(w, seq, delay = 0, sp = 1) { const c = this.who[w]; if (!c || c.st) return; c.seq = seq; c.T = -delay * sp; c.sp = sp; c.face = null; },
  mood(w, m, sec = 1e9) { const c = this.who[w]; if (c) { c.mood = m; c.moodT = sec; c.mt = 0; } },
  fall(w) { const c = this.who[w]; if (c && !c.st) { c.st = 'fall'; c.q = 0; c.seq = null; } },
  back(w) { const c = this.who[w]; if (c && c.st) { if (!View.ok) { c.st = ''; return; } c.st = 'back'; c.q = 0; const x = .85 - HALF_X; View.fx.burst(x, .05, c.z, 90, 4.4, .13); World.ripple(x, c.z, 1.3); } },
  // 소리가 나는 때마다 몸짓에 어울리는 작은 효과('spin~crab' 은 두 가지 모두)
  beat(id, i, w = 'me') {
    const c = this.who[w], fx = View.fx, r = Math.random; if (!View.ok || !c || c.st) return; const [d, like] = id.split('~'); if (like) { this.beat(d, i, w); if (i % (like === 'lion' ? 4 : 2) === 0) this.beat(like, i, w); return; } const p = c.g.position, x = p.x, y = c.y + .02, z = p.z;
    if (['jump', 'stomp', 'hop', 'frog', 'elephant'].includes(id)) { if (id === 'stomp' || id === 'elephant') View.bump = .05; for (let k = 0; k < 9; k++) { const a = r() * TAU; fx.add(x + Math.cos(a) * .2, y, z + Math.sin(a) * .3, Math.cos(a) * 1.1, .3 + r() * .5, Math.sin(a) * 1.3, .45, .10, '#ffffff', 3); } }
    if (id === 'clap') for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; fx.add(x + .52, p.y + .30, z, .4, Math.sin(a) * 1.5, Math.cos(a) * 1.5, .32, .09, '#ffd21f', 3); }
    if (id === 'bubbles') for (let k = 0; k < 3; k++) fx.add(x + .55, p.y + .52, z + (r() - .5) * .12, .5 + r() * .7, .5 + r() * .6, (r() - .5) * .9, 1.3 + r() * .9, .10 + r() * .13, '#c9f3ff', 1.4);
    if (id === 'kick' || id === 'swim' || id === 'paddle') for (let k = 0; k < 5; k++) fx.add(x + .5 + r() * .2, id === 'kick' ? .5 : p.y, z + (r() - .5) * .6, .6 + r(), 1 + r() * 1.6, (r() - .5) * 1.6, .6, .08, '#eafcff', 0);
    if (id === 'dance' || id === 'monkey') fx.add(x + .2, p.y + .95, z + (i % 2 ? .5 : -.5), 0, .9, (r() - .5) * .6, .9, .16, i % 2 ? '#ff7fc0' : '#ffd21f', 3);
    if (id === 'lion') for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; fx.add(x + .6, p.y + .50, z, 1.6, Math.sin(a) * 1.3, Math.cos(a) * 1.3, .5, .15, '#ffb52e', 3); }
  },
  stop() { this.who = {}; this.cardM = this.mega = null; }, stopActs() { for (const w in this.who) this.who[w].seq = null; },
  cheer(n = 26) { if (View.ok) { View.fx.confetti(this.X + .6, 2.6, this.Z, n, 4.2); World.joy.value = 1; } },
  frame(dt, t) {
    const V = View, W = this.who, wx = .85 - HALF_X, fx = V.fx, r = Math.random; this.talk = Math.max(0, this.talk - dt);
    const f = V.free, asp = f.w / f.h, sd = this.side = V.snap ? +(asp > 1.6) : ease(this.side || 0, asp > 1.6 ? 1 : 0, 4, dt), turn = this.turn, hi = turn ? lerp(.76, .40, sd) : lerp(1, .56, sd), top = turn ? W.me : W.bean; this.stool.position.set(lerp(this.X - 1.45, this.X - .25, sd), .22, this.Z + sd * 2.62); this.stool.scale.set(1, hi, 1); top.x = this.stool.position.x + .07; top.z = this.stool.position.z; top.y = .22 + this.SEAT * hi; this.cardM.visible = false;
    for (const w in W) {
      const c = W[w], g = c.g, size = c.f.size, o = { t: t + c.z }; c.q += dt; c.moodT -= dt; if (c.moodT <= 0) { c.mood = w === 'bean' && !turn ? 'boss' : ''; c.moodT = 1e9; } c.mt = (c.mt || 0) + dt; const yaw = Math.PI / 2 + (c === top ? .45 * sd : turn ? clamp(this.Z - c.z, -1.2, 1.2) * .13 : w === 'dad' ? -.16 : w === 'mom' ? .16 : 0);
      if (c.go) {      // 자리를 옮기는 한 번의 뜀: 웅크렸다가 떠 있는 동안 옮겨 간다
        const G = c.go, u = clamp((G.q += dt * 1.25) / .66, 0, 1), k = smooth(.2, .82, u); c.x = lerp(G.x, G.X, k); c.z = lerp(G.z, G.Z, k); c.f.pose(c.S, { t: o.t, mode: 'do', id: 'jump', T: .12 + Math.max(0, G.q), face: 1 }); g.rotation.set(0, yaw, 0); c.f.ground(c.y); g.position.x = c.x; g.position.z = c.z; if (u >= 1) { c.go = null; this.beat('stomp', 0, w); V.bump = .02; } continue;
      }
      if (c.st === 'fall' || c.st === 'back') {
        const back = c.st === 'back', u = clamp(c.q / (back ? this.BACK : this.FALL), 0, 1), a = back ? 1 - u : u, k = back ? a : smooth(.22, 1, a), y0 = .22 + .79 * size, y = lerp(y0, -.62, k * k) + Math.sin(k * Math.PI) * (back ? 1.0 : .55); c.f.pose(c.S, { t: t * (back ? 1 : 1.2), mode: 'claw', face: back ? 1 : 3 });
        g.position.set(lerp(c.x, wx, k), y, c.z); g.quaternion.setFromAxisAngle(_Y, Math.PI / 2 + (back ? u * TAU : 0)); g.quaternion.multiply(_q1.setFromAxisAngle(_X, back ? 0 : k * .9 - Math.sin(clamp(u / .22, 0, 1) * Math.PI) * .25));
        if (u >= 1) { if (back) { c.st = ''; c.wet = 3; c.mood = ''; } else { c.st = 'wet'; fx.burst(wx, .05, c.z, 120, 4.6, .14); World.ripple(wx, c.z, 1.6); } c.q = 0; } continue;
      }
      if (c.st === 'wet') { c.f.pose(c.S, Object.assign(o, { mode: 'do', id: 'bird', T: c.q + 1, loop: true, face: c.face ?? 3 })); g.position.set(wx, -.55 + Math.sin(t * 1.9) * .08, c.z); g.rotation.set(0, Math.PI / 2, Math.sin(t * 2.2) * .12); if (r() < dt * 16) fx.add(wx + r() * .3, .05, c.z + (r() - .5) * .9, (r() - .5), 1 + r() * 1.6, (r() - .5) * 1.4, .6, .09, '#f4fdff', 0); continue; }
      if (c.ice >= 0) {      // 얼음 속: 숨도 꼬리도 멈춘다. 톡 튀어나오듯 얼고, 1초쯤 지나면 곧 깨질 듯이 떤다
        if (!c.ice) c.iceT = t; c.ice += dt; const u = c.ice, sz = c.f.size, k = u < .16 ? lerp(.55, 1.10, u / .16) : 1 + .10 * Math.exp(-(u - .16) * 16) * Math.cos((u - .16) * 34), q = u > .95 ? Math.sin(t * 70) * .02 : 0, I = c.iceM; c.f.still = c.iceT; c.f.pose(c.S, { t: c.iceT, mode: 'stand', face: w === 'mom' ? 0 : 1 }); g.rotation.set(0, Math.PI / 2, 0); c.f.ground(c.y); g.position.x = c.x; g.position.z = c.z + q;
        I.visible = true; I.position.set(c.x, c.y - .01, c.z + q); I.rotation.y = (c.z * 7 % 1) * .25; I.scale.set(1.06 * sz * k, 1.98 * sz * k, 1.24 * sz * k); continue;
      }
      let m = null; if (c.seq) { c.T += dt * c.sp; m = c.T < 0 ? null : Moves.at(c.seq, c.T); if (c.T >= 0 && !m) c.seq = null; }
      if (m) c.f.pose(c.S, Object.assign(o, { mode: 'do', id: m[0], n: m[1], T: m[2], face: c.face })); else if (c.mood === 'win' || c.mood === 'sad') c.f.pose(c.S, Object.assign(o, { mode: c.mood, face: c.face })); else if (c.mood) c.f.pose(c.S, Object.assign(o, { mode: 'do', id: w === 'bean' && c.mood === 'boss' && !this.talk ? 'fold' : c.mood, T: c.mt, loop: true, face: c.face })); else c.f.pose(c.S, Object.assign(o, { mode: 'stand', face: c.face }));
      g.rotation.set(0, yaw, 0); c.f.ground(c.y); g.position.x = c.x; g.position.z = c.z; if (m && m[0] === 'card') { g.updateMatrixWorld(true); const K = this.cardM, a = smooth(0, .22, c.T); K.position.copy(c.f.arm[1].fo.localToWorld(V.v.set(0, 0, L_FO + .06))); K.position.y += .17; K.position.x += .05; K.rotation.set(0, Math.PI / 2 + .45 * sd, Math.sin(t * 8) * .07); K.scale.setScalar(Math.max(.01, a)); K.visible = true; } if (c.wet > 0) { c.wet -= dt; if (r() < dt * 22) fx.add(c.x + (r() - .5) * .5, g.position.y + (r() - .3) * .8, c.z + (r() - .5) * .6, 0, .05, 0, .5, .07, '#d9f8ff', 0); }
    }
    if (this.mega) this.mega.visible = W.me.mood === 'shout' && !W.me.seq;
    // 카메라: 물 위에서 네 식구를 정면으로. 내가 물에 빠지면 물가로 내려온다
    const near = this.near = ease(this.near, this.zoom === 1 ? 1 : this.zoom === 2 ? .5 : 0, 3, dt);      // 「My Turn!」: 부른 식구가 몸짓을 하는 동안 그만큼 다가간다
    const tv = Math.tan(lerp(.35, .24, sd)), D = Math.max((turn ? lerp(1.86, 1.70, sd) - near * lerp(.30, .12, sd) : lerp(1.72, 1.45, sd)) / tv, (lerp(2.0, 2.75, sd) - near * lerp(.52, 1.0, sd)) / (tv * asp)), drop = [W.me, W.dad].find((c, i) => (c.st === 'fall' && c.q > .3) || (c.st === 'wet' && (!i || c.q < 1.1))); this.camL = V.snap ? 0 : ease(this.camL, drop ? 1 : 0, 3.2, dt); if (drop) this.camZ = drop.z; V.rig.v = 2 * Math.atan(tv); V.bump = ease(V.bump || 0, 0, 9, dt);
    const c = V.cam, k = this.camL, X = this.X, b = V.calm ? 0 : V.bump * Math.sin(t * 60); const mid = lerp(this.Z + sd * (.45 + near * .32), this.camZ, k); c.position.set(lerp(X + D, wx + Math.max(1.13 / tv, 1.15 / (tv * asp)), k), lerp(lerp(2.25, 2.0, sd), 1.35, k) + b, mid + Math.sin(t * .3) * .10); c.lookAt(lerp(X, wx, k), lerp(turn ? lerp(1.84, 1.54, sd) - near * lerp(.20, .03, sd) : lerp(1.74, 1.30, sd), .45, k) + b, mid); World.joy.value = ease(World.joy.value, .22, .8, dt);
  }
};
