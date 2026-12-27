/* ===== 문제 만들기 =====
   Quiz.make({ tier, kind }) 가 문제 하나를 만든다. 화면·소리와는 상관없는 순수한 계산이라 Node 에서도 검사할 수 있다.
   문제: { type, key, tier, item, head(할 일), emo/txt/ear/color/count/flag(보여 줄 것), sub(우리말 도움), say(읽어 줄 영어), opts:[{t,e}], a(정답 번호), pics(보기가 그림), ex:{en,ko,e}(풀이) } */
const WordBook = (() => {
  const all = [], by = {};
  for (const cat in WORDS) for (const [en, ko, e, lv] of WORDS[cat][1]) { const w = { en, ko, e, lv, cat }; all.push(w); if (!by[en]) by[en] = w; }
  const near = {};
  for (const g of ALIKE) for (const a of g) for (const b of g) if (a !== b) (near[a] = near[a] || new Set()).add(b);
  return { all, by, alike: (a, b) => a === b || !!(near[a] && near[a].has(b)) };
})();

/* 나라: [코드, 영어, 우리말] — 국기는 07-figure.js 의 Flags 가 그린다 */
const COUNTRIES = [
  ['kr', 'Korea', '한국'], ['us', 'the USA', '미국'], ['jp', 'Japan', '일본'], ['cn', 'China', '중국'], ['fr', 'France', '프랑스'], ['it', 'Italy', '이탈리아'], ['de', 'Germany', '독일'],
  ['hu', 'Hungary', '헝가리'], ['br', 'Brazil', '브라질'], ['ca', 'Canada', '캐나다'], ['au', 'Australia', '호주'], ['gb', 'the UK', '영국'], ['se', 'Sweden', '스웨덴'], ['ng', 'Nigeria', '나이지리아'],
  ['th', 'Thailand', '태국'], ['vn', 'Vietnam', '베트남'], ['id', 'Indonesia', '인도네시아'], ['in', 'India', '인도'], ['mg', 'Madagascar', '마다가스카르']
];
const COUNTRY = Object.fromEntries(COUNTRIES.map(c => [c[0], { code: c[0], en: c[1], ko: c[2] }]));

const Quiz = {
  recent: [],                    // 방금 나온 문제(되풀이 막기)
  streak: 0, heat: 0,            // 요즘 잘 맞히면 heat 가 올라 조금 더 어려운 문제가 섞인다
  hearing: true,                 // 영어 음성이 안 나오는 기기에서는 듣기 문제를 내지 않는다

  // 고른 단계(0 첫걸음, 1 낱말, 2 문장)와 선수 레벨로 난이도 1~5 를 정한다
  tierFor(stage, lv) { return clamp(1 + stage + Math.floor((lv - 1) / 4), 1, Math.min(5, stage + 3)); },
  rollTier(t) { const c = [[t, 60], [Math.max(1, t - 1), 26 - this.heat * 8], [Math.min(5, t + 1), 12 + this.heat * 8]]; return weighted(c); },
  note(ok) { this.streak = ok ? Math.max(1, this.streak + 1) : Math.min(-1, this.streak - 1); this.heat = clamp(this.heat + (ok ? 0.15 : -0.4), -1, 1); },

  TYPES: {
    1: { pic: 30, word: 22, hear: 20, first: 12, count: 8, color: 10, coach: 4, swim: 3 },
    2: { pic: 18, word: 10, hear: 16, spell: 14, opp: 10, fill: 12, rhyme: 6, odd: 8, reply: 6, coach: 6, swim: 7, count: 3, color: 3 },
    3: { pic: 10, hear: 13, spell: 12, opp: 12, fill: 16, rhyme: 5, odd: 7, reply: 10, order: 7, coach: 6, swim: 9, seq: 6 },
    4: { pic: 4, hear: 9, spell: 8, opp: 13, fill: 22, rhyme: 3, odd: 4, reply: 13, order: 11, coach: 5, swim: 9, seq: 7 },
    5: { hear: 8, spell: 8, opp: 12, fill: 26, odd: 3, reply: 14, order: 14, coach: 3, swim: 7, seq: 6 }
  },

  // kind: 'normal' 보통, 'item' 아이템이 걸린 재미 문제, 'rescue' 가라앉았을 때의 쉬운 문제. world 이면 국기 문제도 섞는다
  make({ tier = 1, kind = 'normal', world = false, lesson = false } = {}) {
    let q = null;
    for (let i = 0; i < 30; i++) { q = this.draw(tier, kind, world, lesson); if (!this.recent.includes(q.key)) break; }      // 방금 나온 문제는 되도록 다시 뽑지 않는다
    this.recent.push(q.key); if (this.recent.length > 14) this.recent.shift();
    q.item = kind === 'item'; q.rescue = kind === 'rescue'; q.tier = q.tier || tier;
    return q;
  },
  draw(tier, kind, world, lesson) {
    if (kind === 'item') return this[chance(0.72) ? '_riddle' : '_silly'](this.rollTier(tier));
    if (kind === 'rescue') return this[pick(['_pic', '_word', '_coach'])](1);
    const weak = chance(0.2) && this.weakWord();
    if (weak) return this[pick(this.hearing ? ['_pic', '_word', '_hear'] : ['_pic', '_word'])](Math.min(3, tier), weak);
    const t = this.rollTier(tier), W = Object.assign({}, this.TYPES[t]);
    if (!this.hearing) delete W.hear;
    if (world) W.flag = 9;
    if (lesson) { W.swim *= 1.8; W.coach *= 1.8; }
    return this['_' + weighted(Object.entries(W))](t);
  },

  /* 틀린 낱말은 나중에 다시 나온다 */
  weakWord() { if (!Store.d) return null; const L = Object.keys(Store.d.words).filter(k => Store.d.words[k].bad > Store.d.words[k].ok && WordBook.by[k]); return L.length ? WordBook.by[pick(L)] : null; },
  record(q, ok) {
    this.note(ok); if (!Store.d || !q.ex) return;
    const W = Store.d.words, k = q.ex.en; if (k.length > 60) return;
    const w = W[k] = W[k] || { ok: 0, bad: 0, ko: q.ex.ko, e: q.ex.e || '', t: 0 }; ok ? w.ok++ : w.bad++; w.t = Date.now();
    const ks = Object.keys(W); if (ks.length > 400) { ks.sort((a, b) => W[a].t - W[b].t); for (const x of ks.slice(0, ks.length - 400)) delete W[x]; }
  },

  /* 낱말장과 「오늘 만난 영어」에 보일 뜻. 수수께끼 풀이(시곗바늘도 영어로 hand예요!)가 아니라 낱말의 뜻을 보여 준다. 뜻이 둘인 말은 둘 다 */
  TWO: { orange: '오렌지, 주황색', butterfly: '나비, 접영' },
  mean(en, ko) { const b = WordBook.by[en]; return this.TWO[en] || (b ? b.ko : ko); },

  /* ---- 보기 섞기 ---- */
  put(q, right, wrong) { const o = shuffle([right].concat(wrong)); q.opts = o; q.a = o.indexOf(right); return q; },
  words(t) { return WordBook.all.filter(w => w.lv <= Math.min(3, t)); },
  aWord(t) { const L = this.words(t), hard = L.filter(w => w.lv === Math.min(3, t)); return pick(hard.length && chance(0.7) ? hard : L); },
  HUMAN: ['people', 'act', 'feel', 'body'],      // 사람이 그려진 묶음. 웃는 아이 그림에는 boy 도 happy 도 맞으니 서로 섞지 않는다
  others(w, t, n) {      // 같은 묶음에서 헷갈리지 않는 보기 n 개. 모자라면 다른 묶음에서
    const out = [], ok = x => x.en !== w.en && x.e !== w.e && !WordBook.alike(x.en, w.en) && !out.some(y => y.en === x.en || y.e === x.e || WordBook.alike(x.en, y.en));
    for (const x of shuffle(this.words(Math.max(t, w.lv)).filter(x => x.cat === w.cat))) if (out.length < n && ok(x)) out.push(x);
    const H = this.HUMAN; for (const x of shuffle(this.words(Math.max(t, 1)).filter(x => x.cat !== w.cat && !(H.includes(x.cat) && H.includes(w.cat))))) if (out.length < n && ok(x)) out.push(x);
    return out;
  },
  nOpt(t) { return t >= 2 ? 3 : 2; },
  exOf(w) { return { en: w.en, ko: w.ko, e: w.e }; },

  /* ---- 문제 종류 ---- */
  _pic(t, w) { w = w || this.aWord(t); const q = { type: 'pic', key: 'pic:' + w.en, tier: t, head: '그림에 맞는 영어는?', emo: w.e, sayAfter: w.en, ex: this.exOf(w) }; return this.put(q, { t: w.en }, this.others(w, t, this.nOpt(t)).map(x => ({ t: x.en }))); },
  _word(t, w) { w = w || this.aWord(t); const q = { type: 'word', key: 'word:' + w.en, tier: t, head: '낱말에 맞는 그림은?', txt: w.en, say: w.en, pics: true, ex: this.exOf(w) }; return this.put(q, { e: w.e }, this.others(w, t, this.nOpt(t)).map(x => ({ e: x.e }))); },
  _hear(t, w) {
    w = w || this.aWord(t); const pics = t <= 2 || chance(0.4), q = { type: 'hear', key: 'hear:' + w.en, tier: t, head: pics ? '잘 듣고 그림을 골라요' : '잘 듣고 낱말을 골라요', ear: true, say: w.en, pics, ex: this.exOf(w) };
    return this.put(q, pics ? { e: w.e } : { t: w.en }, this.others(w, t, this.nOpt(t)).map(x => pics ? { e: x.e } : { t: x.en }));
  },
  LETTERS: { b: 'dp', d: 'bt', p: 'bf', m: 'nw', n: 'mh', f: 'pv', v: 'fb', l: 'rt', r: 'ln', s: 'zc', z: 'sj', c: 'ks', k: 'cg', g: 'kj', t: 'dk', j: 'gz', h: 'nw', w: 'vm', q: 'kg', x: 'sk', y: 'jw', a: 'eou', e: 'aiu', i: 'eoa', o: 'aue', u: 'oae' },
  // 이 낱말에서는 보기로 내지 않는 글자: 넣으면 나쁜 말이 되거나, 그림에 맞는 다른 말(run 의 ran 처럼)이 된다
  SKIP: {
    kite: 'k', crab: 'p', clap: 'r', socks: 'cue', bee: 'p', shirt: 'a', grapes: 'o', saxophone: 'e', think: 'w', bear: 'e', bike: 'd', turtle: 'd', fox: 'u', foot: 'k', beach: 'i', dance: 'u', camel: 'u', camera: 'u',
    run: 'am', swim: 'a', write: 'o', snowman: 'e'
  },
  wrongLetters(w, c, first) {      // 첫 글자 문제에서 c 와 k 는 소리가 같으니 서로 보기로 내지 않는다. 모자라면 아무 자음으로 채운다
    const no = c + (this.SKIP[w.en] || ''), near = first && 'ck'.includes(c) ? 'dt' : this.LETTERS[c];
    return [...new Set(shuffle([...near]).concat(shuffle([...'mnlrdt'])))].filter(x => !no.includes(x)).slice(0, 2);
  },
  _letter(w, i, t, type, head) {
    const c = w.en[i], q = { type, key: type + ':' + w.en, tier: t, head, emo: w.e, txt: w.en.slice(0, i) + '_' + w.en.slice(i + 1), say: w.en, ex: this.exOf(w), letters: true };
    return this.put(q, { t: c }, this.wrongLetters(w, c, type === 'first').map(x => ({ t: x })));
  },
  NOT_FIRST: ['phone', 'eye', 'ear', 'grapes'],      // 첫 소리와 첫 글자가 다르거나, 첫 글자를 가리면 나쁜 말이 되는 낱말
  _first(t) { let w; do w = this.aWord(1); while (w.en.includes(' ') || w.en.length > 6 || this.NOT_FIRST.includes(w.en)); return this._letter(w, 0, t, 'first', '첫 글자를 골라요'); },
  _spell(t) {
    let w; do w = this.aWord(t); while (w.en.includes(' ') || w.en.length < 3 || w.en.length > 9);
    const at = []; for (let i = 1; i < w.en.length; i++) at.push([i, 'aeiou'.includes(w.en[i]) ? 3 : 1]);
    return this._letter(w, weighted(at), t, 'spell', '빠진 글자를 골라요');
  },
  COUNTS: ['duck', 'frog', 'cat', 'dog', 'bee', 'star', 'ball', 'apple', 'banana', 'egg', 'crab', 'whale', 'pig', 'car', 'penguin', 'balloon'],
  _count(t) {
    const w = WordBook.by[pick(this.COUNTS)], n = rint(1, t > 1 ? 10 : 6), q = { type: 'count', key: 'count:' + n + w.en, tier: t, head: '몇 개인지 세어 봐요', emo: w.e, count: n, txt: 'How many ' + w.en + 's?', say: 'How many ' + w.en + 's?', sayAfter: NUMS[n], ex: { en: NUMS[n], ko: '숫자 ' + n, e: '' } };
    const o = shuffle([n - 2, n - 1, n + 1, n + 2].filter(x => x > 0 && x <= 10)).slice(0, 2); return this.put(q, { t: NUMS[n] }, o.map(x => ({ t: NUMS[x] })));
  },
  _color(t) {
    const L = COLORS.filter(c => c[3] <= t), c = pick(L), bad = (a, b) => COLOR_ALIKE.some(g => g.includes(a) && g.includes(b)), q = { type: 'color', key: 'color:' + c[0], tier: t, head: '수영 모자는 무슨 색일까요?', color: c[2], txt: 'What color is it?', say: 'What color is it?', sayAfter: c[0], ex: { en: c[0], ko: c[1], e: '' } };
    return this.put(q, { t: c[0] }, shuffle(L.filter(x => x !== c && !bad(x[0], c[0]))).slice(0, 2).map(x => ({ t: x[0] })));
  },
  OPP_ALIKE: [['small', 'short', 'low', 'thin', 'weak', 'shallow', 'light'], ['big', 'tall', 'long', 'high', 'thick', 'strong', 'deep', 'heavy'], ['down', 'low', 'below', 'sink'], ['up', 'high', 'above', 'float'], ['last', 'finish', 'late'], ['first', 'start', 'early', 'new'], ['day', 'light'], ['night', 'late'], ['push', 'start'], ['fast', 'early'], ['slow', 'late', 'quiet'], ['off', 'closed'], ['on', 'open'], ['quiet', 'low'], ['loud', 'high']],
  _opp(t) {
    const L = OPPOSITES.filter(o => o[4] <= Math.max(2, t)), hard = L.filter(o => o[4] === t), o = pick(hard.length && chance(0.6) ? hard : L), rev = !o[5] && chance(0.5), [a, b, ka, kb] = rev ? [o[1], o[0], o[3], o[2]] : o;
    const q = { type: 'opp', key: 'opp:' + a, tier: t, head: '반대말을 골라요', txt: a + ' ↔ ?', sub: ka, say: a, sayAfter: b, ex: { en: a + ' ↔ ' + b, ko: ka + ' ↔ ' + kb, e: '' } }, near = (x, y) => this.OPP_ALIKE.some(g => g.includes(x) && g.includes(y));
    const pool = []; for (const x of L) for (const w of [x[0], x[1]]) if (!x.slice(0, 2).includes(a) && !x.slice(0, 2).includes(b) && !near(w, b) && !pool.includes(w)) pool.push(w);
    return this.put(q, { t: b }, shuffle(pool).slice(0, this.nOpt(t)).map(x => ({ t: x })));
  },
  _rhyme(t) { const L = RHYMES.filter(r => r[3] <= Math.max(2, t)), r = pick(L), e = (WordBook.by[r[0]] || {}).e || ''; const q = { type: 'rhyme', key: 'rhyme:' + r[0], tier: t, head: '끝소리가 닮은 말은?', txt: r[0], emo: e, say: r[0], sayAfter: r[0] + ', ' + r[1], ex: { en: r[0] + ' – ' + r[1], ko: '끝소리가 똑같아요', e } }; return this.put(q, { t: r[1] }, r[2].map(x => ({ t: x }))); },
  ODD: ['animal', 'fruit', 'ride', 'wear', 'body'],
  _odd(t) {
    const [m, o] = shuffle(this.ODD), L = c => shuffle(this.words(t).filter(w => w.cat === c)), three = L(m).slice(0, 3), x = L(o)[0], q = { type: 'odd', key: 'odd:' + x.en + three[0].en, tier: t, head: '친구가 아닌 하나를 골라요', txt: 'Which one is different?', say: 'Which one is different?', sayAfter: x.en, small: true, ex: { en: x.en, ko: x.ko + ' (나머지는 ' + WORDS[m][0] + ')', e: x.e } };
    return this.put(q, { t: x.en, e: x.e }, three.map(w => ({ t: w.en, e: w.e })));
  },
  _seq(t) {
    const L = SEQS.filter(s => s[1] <= Math.max(3, t)), s = pick(L), A = s[2], i = rint(0, A.length - 1), n = A[(i + 1) % A.length], q = { type: 'seq', key: 'seq:' + A[i][0], tier: t, head: A[i][1] + ' 다음은?', txt: A[i][0] + ' → ?', say: A[i][0], sayAfter: n[0], ex: { en: n[0], ko: n[1], e: '' } };
    return this.put(q, { t: n[0] }, shuffle(A.filter(x => x !== n && x !== A[i])).slice(0, 2).map(x => ({ t: x[0] })));
  },
  _swim(t) {
    const L = SWIM_WORDS.filter(w => w[2] <= t), w = pick(L), o = shuffle(SWIM_WORDS.filter(x => x[0] !== w[0] && x[2] <= Math.max(2, t + 1) && !(/swim/.test(x[0]) && /swim/.test(w[0]) && x[1].slice(0, 2) === w[1].slice(0, 2)))).slice(0, 2), toEn = chance(0.55), ex = { en: w[0], ko: w[1], e: '' };
    if (toEn) return this.put({ type: 'swim', key: 'swim:' + w[0], tier: t, head: '영어로 뭐라고 할까요?', txt: w[1], kor: true, sayAfter: w[0], ex }, { t: w[0] }, o.map(x => ({ t: x[0] })));
    return this.put({ type: 'swim', key: 'swim:' + w[0], tier: t, head: '무슨 뜻일까요?', txt: w[0], say: w[0], korOpt: true, ex }, { t: w[1] }, o.map(x => ({ t: x[1] })));
  },
  _coach(t) { const L = COACH_WORDS.filter(c => c[2] <= Math.max(1, t)), c = pick(L), o = shuffle((L.length > 3 ? L : COACH_WORDS).filter(x => x !== c)).slice(0, 2), q = { type: 'coach', key: 'coach:' + c[0], tier: t, head: '코치가 뭐라고 했을까요?', txt: c[0], bubble: true, say: c[0], korOpt: true, ex: { en: c[0], ko: c[1], e: '' } }; return this.put(q, { t: c[1] }, o.map(x => ({ t: x[1] }))); },
  _fill(t) { const L = FILLS.filter(f => f[4] <= Math.max(2, t)), hard = L.filter(f => f[4] === t), f = pick(hard.length && chance(0.7) ? hard : L), full = f[0].replace('___', f[1]), q = { type: 'fill', key: 'fill:' + f[0], tier: t, head: '빈칸에 알맞은 말은?', txt: f[0], sub: f[3], sayAfter: full, long: true, ex: { en: full, ko: f[3], e: '' } }; return this.put(q, { t: f[1] }, f[2].map(x => ({ t: x }))); },
  _reply(t) { const L = REPLIES.filter(r => r[4] <= Math.max(2, t)), r = pick(L), q = { type: 'reply', key: 'reply:' + r[0], tier: t, head: '알맞은 대답을 골라요', txt: r[0], bubble: true, sub: t <= 3 ? r[3] : '', say: r[0], sayAfter: r[1], long: true, longOpt: true, ex: { en: r[0] + ' — ' + r[1], ko: r[3], e: '' } }; return this.put(q, { t: r[1] }, r[2].map(x => ({ t: x }))); },
  _order(t) { const L = ORDERS.filter(o => o[3] <= Math.max(3, t)), o = pick(L), q = { type: 'order', key: 'order:' + o[0], tier: t, head: '바르게 쓴 문장은?', txt: o[2], kor: true, sayAfter: o[0], long: true, longOpt: true, ex: { en: o[0], ko: o[2], e: '' } }; return this.put(q, { t: o[0] }, o[1].map(x => ({ t: x }))); },
  _flag() { const c = pick(COUNTRIES), o = shuffle(COUNTRIES.filter(x => x !== c)).slice(0, 2); return this.put({ type: 'flag', key: 'flag:' + c[0], head: '어느 나라 국기일까요?', flag: c[0], txt: 'Which country is this?', say: 'Which country is this?', sayAfter: c[1], ex: { en: c[1], ko: c[2], e: '' } }, { t: c[1] }, o.map(x => ({ t: x[1] }))); },
  optWord(en) { const w = WordBook.by[en.toLowerCase()]; return w ? { t: en, e: w.e } : { t: en }; },
  _riddle(t) {
    const L = RIDDLES.filter(r => r[4] <= t), hard = L.filter(r => r[4] === t), r = pick(hard.length && chance(0.65) ? hard : L), all = [r[1]].concat(r[2]), pics = all.every(x => WordBook.by[x]);      // 셋 다 그림이 있을 때만 그림을 붙인다(답이 드러나지 않게)
    const q = { type: 'riddle', key: 'riddle:' + r[0], tier: t, head: '나는 누구일까요?', txt: r[0], say: r[0].replace(/[“”]/g, ''), sayAfter: r[1], long: true, ex: { en: r[1], ko: r[3], e: (WordBook.by[r[1]] || {}).e || '' } }; if (/^(What|Which|How)/.test(r[0])) q.head = '수수께끼!';
    const f = x => pics ? this.optWord(x) : { t: x }; return this.put(q, f(r[1]), r[2].map(f));
  },
  _silly(t) { const L = SILLY.filter(s => s[4] <= t), s = pick(L), q = { type: 'silly', key: 'silly:' + s[0], tier: t, head: '엉뚱한 질문!', txt: s[0], sub: t <= 3 ? s[3] : '', say: s[0].replace(/[“”]/g, ''), sayAfter: s[1], long: true, longOpt: true, ex: { en: s[0] + ' — ' + s[1], ko: s[3] + (/^Yes/.test(s[1]) ? ' 네!' : ' 아니요!'), e: '' } }; return this.put(q, { t: s[1] }, s[2].map(x => ({ t: x }))); }
};
