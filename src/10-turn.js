/* ===== 「My Turn!」: 내가 코치 되기 =====
   이번에는 내 강아지가 코치의 높은 의자에 올라간다. 낱말 카드로 "Dad, spin like a crab!" 같은 말을 만들어 「Say it!」을 누르면 식구들이 말한 그대로 한다.
   잘못 말하면 잘못 말한 대로 하니, 무엇이 틀렸는지 눈으로 보고 그 칸만 다시 고른다. 시간 제한도 물 먹는 일도 없다.
   카드와 단계는 02-words.js 의 TURN_…. 여기는 화면을 모르는 계산이다(Node 에서도 검사한다). 몸짓 섞기는 07-moves.js 의 mix, 동물 모자는 07-hats.js, 장면은 10-says.js 의 Deck, 낱말 판은 11-ui_board.js, 진행은 12-main.js 의 myTurn. */
const TURN_TUNE = {
  plan: ['do', 'mix', 'free', 'mix', 'trick', 'mix', 'trick', 'end'],      // 한 판의 차례. do 누가+무엇을 / mix 누가+무엇을+어떻게 / free 마음대로 / trick 아빠 속이기 / end 다 함께 마음대로
  rows: 3,                   // 한 칸에 놓는 카드의 수
  start: [1, 2, 3],          // 영어 실력(Easy·Medium·Hard)마다 저절로 열리는 단계
  show: [2.8, 0, 6],         // 영어 실력마다: 물음을 듣고 이만큼(초) 지나면 무엇을 시킬지 그림도 보여 준다(Easy 듣고 고르기 / Medium 그림 보고 읽기 / Hard 듣고 읽기)
  idle: 13,                  // 이만큼(초) 아무것도 안 누르면 다시 말해 준다
  stars: [5, 3],             // 한 번에 맞힌 것이 이만큼이면 별 셋, 별 둘(맞고 틀리는 차례는 do·mix·trick 여섯 번)
  long: [2.8, 2.2],          // 몸짓의 길이(초): 동물 흉내 / 그냥
  fast: 2.1, slow: .42       // "fast" 와 "slowly" 의 빠르기
};
const TURN_MAX = TURN_STEPS.length - 1, TURN_STARTS = [['now', 'Now, ', 'Now,'], ['please', 'Please ', 'Please'], ['quick', 'Quick, ', 'Quick,']];
// 열린 단계의 번호(고르는 규칙은 saysLv 와 같다)
const turnLv = () => Store.d.set.open ? TURN_MAX : clamp(Math.max(Store.d.turn, TURN_TUNE.start[engStage()]), 1, TURN_MAX);

/* 카드 한 장: k 칸의 종류(who·do·like·how·start), id 이름, en 문장에 들어가는 말, a·t 카드에 쓰는 작은 글씨와 큰 글씨, say 눌렀을 때 읽는 말, e 그림, word 「My Words」에 적는 낱말 */
function turnCard(k, id, many) {
  const at = L => L.find(x => x[0] === id);
  if (k === 'who') { const w = at(TURN_WHO); return { k, id, en: w[1] + ', ', t: w[1] + ',', say: w[1], e: '#who-' + id, cast: w[3].split(' ') }; }
  if (k === 'do') { const d = at(TURN_DO); return { k, id, en: d[1], t: d[1], say: d[1], e: '#do-' + id, word: d[1] }; }
  if (k === 'like') { const l = at(TURN_LIKE), a = many ? 'like' : 'like ' + l[3], t = many ? id + 's' : id; return { k, id, en: a + ' ' + t, a, t, say: a + ' ' + t, e: l[1], word: id }; }
  if (k === 'how') { const h = at(TURN_HOW); return { k, id, en: h[1], t: h[1], say: h[1], e: h[2], word: h[1] }; }
  if (id === 'coach') return { k, id, en: 'Coach says, ', t: 'Coach says,', say: 'Coach says', e: '📣' };
  const s = at(TURN_STARTS); return { k, id, en: s[1], t: s[2], say: s[1], e: '😜' };
}
// 고른 카드들로 만든 문장: 시키는 말, 물음, 해냈을 때의 말
const turnLine = C => C[0].en + C.slice(1).map(c => c.en).join(' ') + '!';
const turnWho = c => c.id === 'all' ? 'everyone' : c.say, turnAsk = C => `Can ${[turnWho(C[0]), ...C.slice(1).map(c => c.en)].join(' ')}?`, turnYes = C => `Yes! ${bigFirst([turnWho(C[0]), 'can', ...C.slice(1).map(c => c.en)].join(' '))}!`;
const turnArt = C => C.map(c => c.e).join(' ');
/* 그 말대로 하는 몸짓: { cast 움직이는 식구들, seq·sp 몸짓과 빠르기(Deck.act 에 넘긴다), hat 동물 모자, count 세면서 하는 횟수 } */
function turnAct(C) {
  const T = TURN_TUNE, d = C.find(c => c.k === 'do').id, x = C.find(c => c.k === 'like' || c.k === 'how'), like = !!x && x.k === 'like', count = x && x.k === 'how' && /^x\d$/.test(x.id) ? +x.id[1] : 0, sp = x && x.id === 'fast' ? T.fast : x && x.id === 'slow' ? T.slow : 1, id = like ? Moves.mix(d, x.id) : d;
  const n = count || Math.max(1, Math.round(T.long[+!like] * (sp > 1 ? sp : 1) / Moves.each(id) * (sp < 1 ? .7 : 1))); return { cast: C[0].cast || ['dad', 'mom', 'bean'], seq: [[id, n]], sp, hat: like ? x.id : '', count, id: d };
}
// 'dad.spin.crab' 처럼 적은 말을 카드로
function turnCards(s) { const [w, d, x] = s.split('.'), many = turnCard('who', w).cast.length > 1; return [turnCard('who', w), turnCard('do', d), ...(x ? [turnCard(TURN_LIKE.some(l => l[0] === x) ? 'like' : 'how', x, many)] : [])]; }
for (const d of TURN_DO) WordBook.art[d[1]] = WordBook.art[d[1]] || '#do-' + d[0];
for (const h of TURN_HOW) WordBook.art[h[1]] = WordBook.art[h[1]] || h[2];

class TurnRun {
  /* o: { lv 고른 단계, stage 영어 단계 0~2, fresh 이 단계를 처음 하는지, known(낱말) 전에 맞힌 적이 있는지 } */
  constructor(o) {
    this.lv = clamp(o.lv, 1, TURN_MAX); this.stage = o.stage || 0; this.fresh = !!o.fresh; this.known = o.known || (() => false); [this.demo, this.tail, this.many] = TURN_STEPS[this.lv]; this.plan = TURN_TUNE.plan; this.n = this.plan.length;
    this.i = 0; this.state = 'play'; this.marks = []; this.used = {}; this.asked = []; this.said = []; this.nOk = 0; this.nTry = 0; this.nTrick = 0; this.dadCards = 0; this.cur = null;
  }
  get scored() { return this.plan.filter(k => k !== 'free' && k !== 'end').length; }

  /* ---- 카드 고르기 ----
     모든 칸에서, 요즘 덜 나온 것과 이 단계에서 새로 나온 것을 먼저 쓴다 */
  use(c) { const k = c.k + '.' + c.id; this.used[k] = (this.used[k] || 0) + 1; }
  best(L, k, n) { const w = x => (this.used[k + '.' + x[0]] || 0) - (this.isNew(x, k) ? .8 : 0) + rand() * .7; return L.map(x => [w(x), x]).sort((a, b) => a[0] - b[0]).slice(0, n).map(p => p[1]); }
  isNew(x, k) { return x[{ who: 2, do: 2, like: 2, how: 3 }[k]] === this.lv; }
  // 한 칸에 놓을 카드들: 첫 장은 답(goal)이 되고, 나머지는 그림이나 뜻이 헷갈리지 않는 것
  column(L, k, n, many) { const A = this.best(L, k, L.length), out = [], bad = (a, b) => k === 'do' && (a[3].split(' ').includes(b[0]) || b[3].split(' ').includes(a[0])); for (const x of A) if (out.length < n && !out.some(y => bad(x, y))) out.push(x); return out.map(x => turnCard(k, x[0], many)); }
  /* 새 차례의 카드판: cols 칸마다 카드들, goal 답(마음대로 하는 차례는 null), pick 고른 카드의 번호(-1 은 아직), lock 이미 맞은 칸, off 틀려서 치운 카드 */
  deal() {
    const kind = this.plan[this.i], n = TURN_TUNE.rows, lv = this.lv, end = kind === 'end', on = (L, j) => L.filter(x => x[j] <= lv), one = w => w[3].indexOf(' ') < 0;
    if (kind === 'trick') return this.open(kind, [[turnCard('start', 'coach'), turnCard('start', pick(lv > 1 ? TURN_STARTS : TURN_STARTS.slice(0, 1))[0])], this.column(on(TURN_DO, 2).filter(d => d[0] !== 'sleep'), 'do', n)], null);
    // 이 단계의 첫 세 칸짜리 말은 시작 카드에서 본 보기다
    const first = kind === 'mix' && this.fresh && !this.shown ? turnCards(this.demo[0]) : null; if (first) this.shown = true;
    const tail = kind === 'do' ? '' : first ? first[2].k : pick(this.tail.split(' ')), top = this.many && lv === TURN_MAX, any = top && tail !== 'like' && !end, many = end || (first ? first[0].cast.length > 1 : top ? chance(.5) : this.many);
    // 누가: 하나면 아빠·엄마·콩이, 여럿이면 둘씩과 모두. 뒤에 동물이 없으면("fast") 하나와 여럿을 섞어도(any) 말이 된다
    const cols = [end ? [turnCard('who', 'all')] : this.column(on(TURN_WHO, 2).filter(w => any || one(w) !== many), 'who', n), this.column(on(TURN_DO, 2).filter(d => tail !== 'how' || d[4]), 'do', n)]; if (tail) cols.push(tail === 'like' ? this.column(on(TURN_LIKE, 2), 'like', n, many) : this.column(on(TURN_HOW, 3), 'how', n));
    if (first) first.forEach((g, j) => { const near = g.k === 'do' ? TURN_DO.find(d => d[0] === g.id)[3].split(' ') : []; cols[j] = [g].concat(cols[j].filter(c => c.id !== g.id && !near.includes(c.id))).slice(0, n); });
    if (kind === 'free' || end) return this.open(kind, cols, null);
    const goal = cols.map(c => c[0]); for (let j = cols.length - 1; j >= 0 && this.asked.includes(turnLine(goal)); j--) goal[j] = cols[j][1];      // 이 판에서 이미 시킨 말이면 그 칸의 다른 카드가 답이 된다
    return this.open(kind, cols, goal);
  }
  open(kind, cols, goal) {
    if (goal) this.asked.push(turnLine(goal)); for (const c of goal || []) this.use(c); if (!goal) for (const L of cols) for (const c of L) if (c.k !== 'start') this.use(c);
    // 그림: Easy 는 늘, 그 위 단계는 아직 모르는 낱말이 있는 칸에만. 얼굴과 속임수는 늘 보여 준다
    cols = cols.map(L => { const pics = this.stage < 1 || !goal || L.some(c => !c.word || !this.known(c.word)); return shuffle(L).map(c => Object.assign(c, { pic: pics })); });
    return this.cur = { kind, cols, goal, pick: cols.map(L => L.length > 1 ? -1 : 0), lock: cols.map(L => L.length < 2), off: cols.map(() => []), tries: 0, ask: goal ? turnAsk(goal) : kind === 'trick' ? 'Trick Dad!' : kind === 'end' ? 'Big finish! Everyone together!' : 'Say anything!', showAt: goal ? TURN_TUNE.show[this.stage] : 0 };
  }
  choose(j, i) { const c = this.cur; if (!c || c.lock[j] || c.off[j].includes(i) || !c.cols[j][i]) return null; c.pick[j] = i; return c.cols[j][i]; }
  get ready() { return !!this.cur && this.cur.pick.every(i => i >= 0); }
  get cards() { return this.cur.cols.map((L, j) => L[this.cur.pick[j]]).filter(Boolean); }

  /* ---- 「Say it!」 ----
     돌려주는 값: { C 고른 카드, line 문장, act 몸짓, ok, wrong 틀린 칸들, first 한 번에 맞혔는지, not 틀린 칸을 바로잡는 말, fool 아빠가 속았는지 } */
  say() {
    const c = this.cur, C = this.cards, r = { C, line: turnLine(C), act: turnAct(C), ok: true, wrong: [], first: !c.tries, not: '', kind: c.kind };
    if (c.kind === 'trick') { r.ok = r.fool = C[0].id !== 'coach'; if (!r.ok) { r.wrong = [0]; r.not = 'You said “Coach says”! No trick!'; } } else if (c.goal) { r.wrong = c.goal.map((g, j) => g.id !== C[j].id ? j : -1).filter(j => j >= 0); r.ok = !r.wrong.length; r.not = r.wrong.map(j => this.contrast(C[j], c.goal[j])).join(' '); }
    c.tries++; if (r.ok) this.finish(r); else c.cols.forEach((L, j) => { if (c.kind === 'trick' ? j : !r.wrong.includes(j)) c.lock[j] = true; else { c.off[j].push(c.pick[j]); c.pick[j] = -1; } }); return r;
  }
  // "Not Mom. Dad!", "Not everyone. Mom and Dad!", "Not a frog. A crab!", "Not fast. Slowly!"
  contrast(a, b) { const f = c => c.k === 'like' ? c.en.replace(/^like /, '') : c.k === 'who' ? turnWho(c) : c.say; return `Not ${f(a)}. ${bigFirst(f(b))}!`; }
  finish(r) {
    const c = this.cur, score = c.goal || c.kind === 'trick'; if (score) { this.nTry++; if (r.first) this.nOk++; } if (r.fool) { this.nTrick++; r.red = ++this.dadCards > 1; } this.marks[this.i] = !score ? 'free' : r.first ? 'ok' : 'again'; if (!this.said.some(s => s.en === r.line)) this.said.push({ en: r.line, e: turnArt(r.C), ok: r.first || !score });
    r.words = (c.goal || []).filter(g => g.word).map(g => g.word); this.i++; if (this.i >= this.n) this.state = 'done';
  }
  stars() { const [a, b] = TURN_TUNE.stars; return this.nOk >= a ? 3 : this.nOk >= b ? 2 : 1; }
}
