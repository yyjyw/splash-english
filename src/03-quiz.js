/* ===== 문제 만들기 =====
   Quiz.make({ tier, kind }) 가 문제 하나를 만든다. 화면·소리와는 상관없는 순수한 계산이라 Node 에서도 검사할 수 있다.
   문제: { type, key, tier, item, icon·head(할 일), emo(맞힐 그림)/hint(뜻을 돕는 그림)/txt/ear/color/count/flag(보여 줄 것), say(읽어 줄 영어), opts:[{t,e}], a(정답 번호), pics(보기가 그림), ex:{en,e,note}(풀이) } */
const WordBook = (() => {
  const all = [], by = {}, art = {};
  for (const cat in WORDS) for (const [en, e, lv] of WORDS[cat][1]) { const w = { en, e, lv, cat }; all.push(w); if (!by[en]) { by[en] = w; art[en] = e; } }
  for (const [en, e] of SWIM_WORDS.concat(COACH_WORDS, MORE_ART)) art[en] = art[en] || e; NUMS.forEach((en, i) => { art[en] = [...'' + i].map(d => d + '\uFE0F\u20E3').join(''); }); for (const [en] of COLORS) art[en] = art[en] || '#cap-' + en; for (const [a, b, ea, eb] of OPPOSITES) { art[a + ' ↔ ' + b] = ea + ' ' + eb; art[b + ' ↔ ' + a] = eb + ' ' + ea; }
  for (const [t, a, , e] of FILLS) art[t.replace('___', a)] = e; for (const [q, a, , e] of REPLIES.concat(SILLY)) art[q + ' — ' + a] = e; for (const [t, , e] of ORDERS) art[t] = e; for (const r of READS) art[r[6]] = r[4]; for (const [t, e] of SCENES) art[t] = e; for (const [a, b] of RHYMES) art[a + ' – ' + b] = [art[a], art[b]].filter(Boolean).join(' '); for (const [, e, L] of SEQS) L.forEach((t, i) => { art[t] = e + '-' + (i + 1); });
  const near = {};
  for (const g of ALIKE) for (const a of g) for (const b of g) if (a !== b) (near[a] = near[a] || new Set()).add(b);
  return { all, by, art, alike: (a, b) => a === b || !!(near[a] && near[a].has(b)) };      // art: 낱말장에서 그림을 찾을 때 쓴다
})();

/* 나라: [코드, 영어] — 국기는 07-figure.js 의 Flags 가 그린다 */
const COUNTRIES = [
  ['kr', 'Korea'], ['us', 'the USA'], ['jp', 'Japan'], ['cn', 'China'], ['fr', 'France'], ['it', 'Italy'], ['de', 'Germany'],
  ['hu', 'Hungary'], ['br', 'Brazil'], ['ca', 'Canada'], ['au', 'Australia'], ['gb', 'the UK'], ['se', 'Sweden'], ['ng', 'Nigeria'],
  ['th', 'Thailand'], ['vn', 'Vietnam'], ['id', 'Indonesia'], ['in', 'India'], ['mg', 'Madagascar']
];
const COUNTRY = Object.fromEntries(COUNTRIES); for (const [c, en] of COUNTRIES) WordBook.art[en] = '#flag-' + c;

/* 문제마다 할 일: [아이콘, 영어]. 처음 두 번은 소리로도 읽어 준다(11-ui.js 의 ask) */
const HOW = {
  pic: ['🔤', 'Find the word!'], word: ['🖼️', 'Find the picture!'], hear: ['👂', 'Listen and find!'], first: ['🔤', 'Find the first letter!'], spell: ['✏️', 'Find the missing letter!'],
  count: ['🔢', 'Count them!'], color: ['🎨', 'Look at the swim cap!'], opp: ['🔄', 'Find the opposite!'], rhyme: ['🎵', 'Find the rhyme!'], odd: ['🔍', 'Find the odd one out!'], seq: ['➡️', 'What comes next?'],
  swim: ['🏊', 'Find the swim word!'], clue: ['❓', 'What is it?'], coach: ['📣', 'Listen to the coach!'], shout: ['📣', 'What does the coach say?'], fill: ['✏️', 'Fill in the blank!'], reply: ['💬', 'Pick the best answer!'],
  order: ['✅', 'Find the right sentence!'], read: ['📖', 'Read and think!'], scene: ['👂', 'Listen to the end!'], flag: ['🌏', 'Look at the flag!'], riddle: ['🕵️', 'Who am I?'], joke: ['🤔', 'Riddle time!'], silly: ['🤪', 'Silly question!']
};

const Quiz = {
  recent: [], KEEP: 40,          // 방금 나온 문제(되풀이 막기)와 기억하는 수
  run: 0, away: false,           // 이어서 맞힌 수, 바로 앞의 문제에 답이 없었는지
  hearing: true,                 // 영어 음성이 안 나오는 기기에서는 듣기 문제를 내지 않는다

  /* ---- 아이의 실력에 저절로 맞추기 ----
     Store.d.eng 이 아이의 영어 실력이다. 2.6 이면 난이도 2 와 3 의 문제를 4:6 으로 섞어 낸다. 맞히면 조금 오르고 틀리면 내려가서, 열에 여덟쯤 맞히는 자리에 머문다.
     제 실력보다 어려운 문제를 맞히면 크게 오르고, 쉬운 문제를 틀리면 크게 내린다. 숫자는 04-data.js 의 ENG_TUNE */
  rollTier(x) { const a = Math.floor(x), t = clamp(a + (chance(x - a) ? 1 : 0), 1, 5), m = ENG_TUNE.mix; return weighted([[t, m[0]], [Math.max(1, t - 1), m[1]], [Math.min(5, t + 1), m[2]]]); },
  // 실력이 x 인 아이가 난이도 b 의 문제를 맞힐 확률. 보기가 n 개면 찍어도 n 번에 한 번은 맞는다
  hope(x, b, n) { const T = ENG_TUNE, g = 1 / n; return g + (1 - g) / (1 + Math.exp(-T.slope * (x - b)) * (1 - T.aim) / (T.aim - g)); },
  // 여기서부터 시작한다(입학할 때와 설정에서 고를 때)
  startAt(n) { const D = Store.d; D.eng = D.engTop = n; D.engN = 0; this.run = 0; },
  // 답 하나로 실력을 고쳐 잡는다. 처음 이르는 단계에 올라서면 그 번호를, 아니면 0 을 돌려준다
  learn(q, ok, late) {
    const D = Store.d, T = ENG_TUNE, gone = late && this.away; this.away = !!late; if (gone || q.rescue || q.weak) return 0;      // 잇달아 답이 없으면 자리를 비운 것이다. 구조 문제와 다시 나온 낱말도 세지 않는다
    this.run = ok ? this.run + 1 : 0; const k = T.step[D.engN++ < T.first ? 0 : 1] * clamp(1 + (this.run - T.run[0]) * T.run[1], 1, T.run[2]), d = k * ((ok ? 1 : 0) - this.hope(D.eng, q.tier + (q.item ? .5 : 0), q.opts.length));
    D.eng = clamp(D.eng + Math.max(-T.drop, d), ...T.range); D.says = Math.max(D.says, SAYS_TUNE.start[engStage()]); D.turn = Math.max(D.turn, TURN_TUNE.start[engStage()]);      // 이렇게 열린 「Coach says」 묶음은 실력이 도로 내려가도 닫히지 않는다
    const n = engLv(); return n > D.engTop ? D.engTop = n : 0;
  },

  /* 난이도마다 문제 종류가 나오는 비율. 3 부터는 문장으로 된 문제(fill, reply, order, read, scene)가 많아지고, 5 에서는 낱말 하나만 알면 되는 문제가 거의 없다 */
  TYPES: {
    1: { pic: 30, word: 22, hear: 20, first: 12, count: 8, color: 10, coach: 4, swim: 3 },
    2: { pic: 18, word: 10, hear: 16, spell: 14, opp: 10, fill: 12, rhyme: 6, odd: 8, reply: 6, coach: 6, swim: 7, count: 3, color: 3 },
    3: { pic: 5, hear: 7, spell: 9, opp: 9, fill: 18, rhyme: 4, odd: 4, reply: 11, order: 9, coach: 5, swim: 7, seq: 4, read: 8, scene: 10 },
    4: { hear: 3, spell: 5, opp: 8, fill: 22, odd: 2, reply: 14, order: 12, coach: 3, swim: 6, seq: 4, read: 13, scene: 13 },
    5: { spell: 4, opp: 6, fill: 23, reply: 15, order: 14, swim: 4, seq: 2, read: 16, scene: 15 }
  },

  // kind: 'normal' 보통, 'item' 아이템이 걸린 재미 문제, 'rescue' 가라앉았을 때의 쉬운 문제. world 이면 국기 문제도 섞는다
  // tier 는 난이도 1~5. 소수이면 두 난이도를 섞는다
  make({ tier = 1, kind = 'normal', world = false, lesson = false } = {}) {
    let q = null;
    for (let i = 0; i < 30; i++) { q = this.draw(tier, kind, world, lesson); if (!this.recent.includes(q.key)) break; }      // 방금 나온 문제는 되도록 다시 뽑지 않는다
    this.recent.push(q.key); if (this.recent.length > this.KEEP) this.recent.shift();
    [q.icon, q.head] = HOW[q.how = q.how || q.type]; q.item = kind === 'item'; q.rescue = kind === 'rescue'; q.tier = q.tier || tier; q.push = 1 + TUNE.push[0] * (q.tier - 1) + TUNE.push[1] * (this.readTime(q) - .4);
    return q;
  },
  draw(tier, kind, world, lesson) {
    if (kind === 'item') return this[chance(0.72) ? '_riddle' : '_silly'](this.rollTier(tier));
    if (kind === 'rescue') return this[pick(['_pic', '_word', '_coach'])](1);
    const weak = chance(tier < 3.5 ? 0.2 : 0.08) && this.weakWord();      // 어려운 단계에서는 낱말 하나짜리 되풀이를 줄인다
    if (weak) return Object.assign(this[pick(this.hearing ? ['_pic', '_word', '_hear'] : ['_pic', '_word'])](clamp(Math.round(tier), 1, 3), weak), { weak: true });
    const t = this.rollTier(tier), W = Object.assign({}, this.TYPES[t]);
    if (!this.hearing) { delete W.hear; delete W.scene; }
    if (world) W.flag = 9;
    if (lesson) for (const k of ['swim', 'coach']) if (W[k]) W[k] *= 1.8;
    return this['_' + weighted(Object.entries(W))](t);
  },

  /* 틀린 낱말은 나중에 다시 나온다 */
  weakWord() { if (!Store.d) return null; const L = Object.keys(Store.d.words).filter(k => Store.d.words[k].bad > Store.d.words[k].ok && WordBook.by[k]); return L.length ? WordBook.by[pick(L)] : null; },
  // 돌려주는 값은 learn 과 같다(새로 이른 단계 또는 0)
  record(q, ok, late) {
    if (!Store.d || !q.ex) return 0;
    // keep: 「Coach says」의 긴 말은 통째로가 아니라 그 안의 동작들을 적는다. 차례를 틀린 것은 낱말을 모르는 것이 아니라서 틀렸다고 적지 않는다
    const W = Store.d.words; for (const k of q.keep ? (ok || q.keep.length < 2 ? q.keep : []) : [q.ex.en]) { if (k.length > 75) continue; const w = W[k] = W[k] || { ok: 0, bad: 0, t: 0 }; ok ? w.ok++ : w.bad++; w.t = Date.now(); }
    const ks = Object.keys(W); if (ks.length > 400) { ks.sort((a, b) => W[a].t - W[b].t); for (const x of ks.slice(0, ks.length - 400)) delete W[x]; }
    return q.keep ? 0 : this.learn(q, ok, late);      // 「Coach says」 의 말은 실력을 고쳐 잡는 데 쓰지 않는다(난이도가 묶음으로 따로 정해진다)
  },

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
  // 목록에서 하나를 고른다: 난이도(k 번째 칸)가 t 인 것을 먼저, 가끔은 하나 쉬운 것도. 더 쉬운 것은 다시 나오지 않는다
  one(L, k, t) { const H = L.filter(x => x[k] === t), A = L.filter(x => x[k] === t || x[k] === t - 1); return pick(H.length && chance(.7) ? H : A.length ? A : L); },
  // 글이 길면 읽는 시간(초)을 따로 준다. 이만큼은 빠르기를 재지 않고(11-ui.js 의 ask), 맞히면 그만큼 더 세게 나간다(make 의 push)
  readTime(q) { const len = q.long || q.ear || q.bubble || q.count ? (q.say || q.txt || '').length + (q.longOpt ? q.opts.reduce((a, o) => a + (o.t || '').length, 0) * .5 : 0) : 4; return clamp(len * .07, .4, 7) + (q.count ? q.count * .25 : 0); },
  exOf(w) { return { en: w.en, e: w.e }; },

  /* ---- 문제 종류 ---- */
  _pic(t, w) { w = w || this.aWord(t); const q = { type: 'pic', key: 'pic:' + w.en, tier: t, emo: w.e, sayAfter: w.en, ex: this.exOf(w) }; return this.put(q, { t: w.en }, this.others(w, t, this.nOpt(t)).map(x => ({ t: x.en }))); },
  _word(t, w) { w = w || this.aWord(t); const q = { type: 'word', key: 'word:' + w.en, tier: t, txt: w.en, say: w.en, pics: true, ex: this.exOf(w) }; return this.put(q, { e: w.e }, this.others(w, t, this.nOpt(t)).map(x => ({ e: x.e }))); },
  _hear(t, w) {
    w = w || this.aWord(t); const pics = t <= 2 || chance(0.4), q = { type: 'hear', key: 'hear:' + w.en, tier: t, ear: true, say: w.en, pics, ex: this.exOf(w) };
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
  _letter(w, i, t, type) {
    const c = w.en[i], q = { type, key: type + ':' + w.en, tier: t, emo: w.e, txt: w.en.slice(0, i) + '_' + w.en.slice(i + 1), say: w.en, ex: this.exOf(w), letters: true };
    return this.put(q, { t: c }, this.wrongLetters(w, c, type === 'first').map(x => ({ t: x })));
  },
  NOT_FIRST: ['phone', 'eye', 'ear', 'grapes'],      // 첫 소리와 첫 글자가 다르거나, 첫 글자를 가리면 나쁜 말이 되는 낱말
  _first(t) { let w; do w = this.aWord(1); while (w.en.includes(' ') || w.en.length > 6 || this.NOT_FIRST.includes(w.en)); return this._letter(w, 0, t, 'first'); },
  _spell(t) {
    let w; do w = this.aWord(t); while (w.en.includes(' ') || w.en.length < 3 || w.en.length > 9);
    const at = []; for (let i = 1; i < w.en.length; i++) at.push([i, 'aeiou'.includes(w.en[i]) ? 3 : 1]);
    return this._letter(w, weighted(at), t, 'spell');
  },
  COUNTS: ['duck', 'frog', 'cat', 'dog', 'bee', 'star', 'ball', 'apple', 'banana', 'egg', 'crab', 'whale', 'pig', 'car', 'penguin', 'balloon'],
  _count(t) {
    const w = WordBook.by[pick(this.COUNTS)], n = rint(1, t > 1 ? 10 : 6), q = { type: 'count', key: 'count:' + n + w.en, tier: t, emo: w.e, count: n, txt: 'How many ' + w.en + 's?', say: 'How many ' + w.en + 's?', sayAfter: NUMS[n], ex: { en: NUMS[n], e: '', note: '= ' + n } };
    const o = shuffle([n - 2, n - 1, n + 1, n + 2].filter(x => x > 0 && x <= 10)).slice(0, 2); return this.put(q, { t: NUMS[n] }, o.map(x => ({ t: NUMS[x] })));
  },
  _color(t) {
    const L = COLORS.filter(c => c[2] <= t), c = pick(L), bad = (a, b) => COLOR_ALIKE.some(g => g.includes(a) && g.includes(b)), q = { type: 'color', key: 'color:' + c[0], tier: t, color: c[1], txt: 'What color is it?', say: 'What color is it?', sayAfter: c[0], ex: { en: c[0], e: '#cap-' + c[0] } };
    return this.put(q, { t: c[0] }, shuffle(L.filter(x => x !== c && !bad(x[0], c[0]))).slice(0, 2).map(x => ({ t: x[0] })));
  },
  OPP_ALIKE: [['small', 'short', 'low', 'thin', 'weak', 'shallow', 'light'], ['big', 'tall', 'long', 'high', 'thick', 'strong', 'deep', 'heavy'], ['down', 'low', 'below', 'sink'], ['up', 'high', 'above', 'float'], ['last', 'finish', 'late'], ['first', 'start', 'early', 'new'], ['day', 'light'], ['night', 'late'], ['push', 'start'], ['fast', 'early'], ['slow', 'late', 'quiet'], ['off', 'closed'], ['on', 'open'], ['quiet', 'low'], ['loud', 'high'],
    ['afraid', 'weak', 'sad'], ['brave', 'strong', 'happy'], ['rude', 'loud', 'dirty', 'dangerous'], ['polite', 'quiet', 'clean'], ['outside', 'open', 'off'], ['inside', 'closed', 'on'], ['careless', 'dangerous', 'fast'], ['careful', 'safe', 'slow'], ['leave', 'start', 'disappear', 'lose'], ['arrive', 'finish', 'appear', 'win'], ['asleep', 'night', 'quiet', 'closed'], ['awake', 'day', 'loud', 'open', 'early'], ['different', 'new'], ['false', 'closed', 'off'], ['true', 'open', 'on', 'right']],
  OPP_SKIP: { light: ['day', 'night'], right: ['false'], arrive: ['left'], high: ['deep'], deep: ['high'] },      // 뜻이 둘인 말(light 가벼운/밝은, right 오른쪽/맞는)에서는 다른 뜻으로도 맞는 보기를 빼 둔다
  _opp(t) {
    const L = OPPOSITES.filter(o => o[4] <= Math.max(2, t)), o = this.one(L, 4, Math.max(2, t)), rev = !o[5] && chance(0.5), [a, b, ea, eb] = rev ? [o[1], o[0], o[3], o[2]] : o;
    const q = { type: 'opp', key: 'opp:' + a, tier: t, emo: ea, txt: a + ' ↔ ?', say: a, sayAfter: b, ex: { en: a + ' ↔ ' + b, e: ea + ' ' + eb } }, near = (x, y) => this.OPP_ALIKE.some(g => g.includes(x) && g.includes(y));
    const pool = []; for (const x of L) for (const w of [x[0], x[1]]) if (!x.slice(0, 2).includes(a) && !x.slice(0, 2).includes(b) && !near(w, b) && !(this.OPP_SKIP[a] || []).includes(w) && !pool.includes(w)) pool.push(w);
    return this.put(q, { t: b }, shuffle(pool).slice(0, this.nOpt(t)).map(x => ({ t: x })));
  },
  _rhyme(t) { const L = RHYMES.filter(r => r[3] <= Math.max(2, t)), r = pick(L), art = x => WordBook.art[x] || '', e = art(r[0]); const q = { type: 'rhyme', key: 'rhyme:' + r[0], tier: t, txt: r[0], emo: e, say: r[0], sayAfter: r[0] + ', ' + r[1], ex: { en: r[0] + ' – ' + r[1], e: (e + ' ' + art(r[1])).trim(), note: 'They rhyme!' } }; return this.put(q, { t: r[1] }, r[2].map(x => ({ t: x }))); },
  ODD: ['animal', 'fruit', 'ride', 'wear', 'body'],
  _odd(t) {
    const [m, o] = shuffle(this.ODD), L = c => shuffle(this.words(t).filter(w => w.cat === c)), three = L(m).slice(0, 3), x = L(o)[0], q = { type: 'odd', key: 'odd:' + x.en + three[0].en, tier: t, txt: 'Which one is different?', say: 'Which one is different?', sayAfter: x.en, ex: { en: x.en, e: x.e, note: `The others are ${WORDS[m][0]}.` } };
    return this.put(q, { t: x.en, e: x.e }, three.map(w => ({ t: w.en, e: w.e })));
  },
  _seq(t) {
    const L = SEQS.filter(s => s[0] <= Math.max(3, t)), s = pick(L), A = s[2], i = rint(0, A.length - 1), j = (i + 1) % A.length, n = A[j], q = { type: 'seq', key: 'seq:' + A[i], tier: t, hint: s[1] + '-' + (i + 1), txt: A[i] + ' → ?', say: A[i], sayAfter: n, ex: { en: n, e: s[1] + '-' + (j + 1), note: `${A[i]} → ${n}` } };
    return this.put(q, { t: n }, shuffle(A.filter(x => x !== n && x !== A[i])).slice(0, 2).map(x => ({ t: x })));
  },
  // 수영 낱말: 그림 보고 낱말, 낱말 보고 그림, (3단계부터) 영어 설명 듣고 낱말
  _swim(t) {
    const w = pick(SWIM_WORDS.filter(w => w[3] <= t && w[3] > t - 3)), [en, e, clue] = w, o = shuffle(SWIM_WORDS.filter(x => x[0] !== en && x[1] !== e && x[3] <= Math.max(2, t + 1) && !WordBook.alike(x[0], en))).slice(0, 2), q = { type: 'swim', key: 'swim:' + en, tier: t, ex: { en, e } };
    if (t >= 3 && clue && chance(t > 4 ? 1 : 0.5)) return this.put(Object.assign(q, { how: 'clue', txt: clue, say: clue, sayAfter: en, long: true }), { t: en }, o.map(x => ({ t: x[0] })));
    if (chance(0.5)) return this.put(Object.assign(q, { how: 'word', txt: en, say: en, pics: true }), { e }, o.map(x => ({ e: x[1] })));
    return this.put(Object.assign(q, { emo: e, sayAfter: en }), { t: en }, o.map(x => ({ t: x[0] })));
  },
  // 코치의 말: 듣고 그림 고르기, (3단계부터) 그림 보고 코치의 말 고르기
  _coach(t) {
    const c = pick(COACH_WORDS.filter(c => c[2] <= Math.max(1, t))), [en, e] = c, o = shuffle(COACH_WORDS.filter(x => x !== c && x[2] <= Math.max(2, t) && !WordBook.alike(x[0], en))).slice(0, 2), q = { type: 'coach', key: 'coach:' + en, tier: t, ex: { en, e } };
    if (t >= 3 && chance(0.5)) return this.put(Object.assign(q, { how: 'shout', emo: e, sayAfter: en, longOpt: true }), { t: en }, o.map(x => ({ t: x[0] })));
    return this.put(Object.assign(q, { txt: en, bubble: true, say: en, pics: true }), { e }, o.map(x => ({ e: x[1] })));
  },
  _fill(t) { const f = this.one(FILLS, 4, Math.max(2, t)), full = f[0].replace('___', f[1]), q = { type: 'fill', key: 'fill:' + f[0], tier: t, hint: f[3], txt: f[0], sayAfter: full, long: true, ex: { en: full, e: f[3] } }; return this.put(q, { t: f[1] }, f[2].map(x => ({ t: x }))); },
  _reply(t) { const r = this.one(REPLIES, 4, Math.max(2, t)), q = { type: 'reply', key: 'reply:' + r[0], tier: t, hint: r[3], txt: r[0], bubble: true, say: r[0], sayAfter: r[1], long: true, longOpt: true, ex: { en: r[0] + ' — ' + r[1], e: r[3] } }; return this.put(q, { t: r[1] }, r[2].map(x => ({ t: x }))); },
  _order(t) { const o = this.one(ORDERS, 3, Math.max(3, t)), q = { type: 'order', key: 'order:' + o[0], tier: t, hint: o[2], sayAfter: o[0], long: true, longOpt: true, ex: { en: o[0], e: o[2] } }; return this.put(q, { t: o[0] }, o[1].map(x => ({ t: x }))); },
  // 짧은 이야기와 물음. 풀이에는 답만이 아니라 온전한 문장을 보여 주고 읽어 준다
  _read(t) { const [txt, ask, yes, no, e, , full] = this.one(READS, 5, Math.max(3, t)), q = { type: 'read', key: 'read:' + txt, tier: t, hint: e, txt, ask, say: txt.replace(/[“”]/g, '') + ' ' + ask, sayAfter: full.replace(/[“”]/g, ''), long: true, longOpt: [yes, ...no].some(x => x.length > 15), ex: { en: full, e } }; return this.put(q, { t: yes }, no.map(x => ({ t: x }))); },
  // 문장을 끝까지 듣고 그림 고르기. 그림이 여러 개인 문제(rows)는 한 줄에 하나씩 놓는다
  _scene(t) { const [en, yes, no] = this.one(SCENES, 3, Math.max(3, t)), q = { type: 'scene', key: 'scene:' + en, tier: t, ear: true, say: en, pics: true, rows: [yes, ...no].some(x => x.includes(' ')), ex: { en, e: yes } }; return this.put(q, { e: yes }, no.map(x => ({ e: x }))); },
  _flag() { const c = pick(COUNTRIES), o = shuffle(COUNTRIES.filter(x => x !== c)).slice(0, 2); return this.put({ type: 'flag', key: 'flag:' + c[0], flag: c[0], txt: 'Which country is this?', say: 'Which country is this?', sayAfter: c[1], ex: { en: c[1], e: '#flag-' + c[0] } }, { t: c[1] }, o.map(x => ({ t: x[1] }))); },
  optWord(en) { const w = WordBook.by[en.toLowerCase()]; return w ? { t: en, e: w.e } : { t: en }; },
  _riddle(t) {
    const r = this.one(RIDDLES, 4, t), all = [r[1]].concat(r[2]), pics = all.every(x => WordBook.by[x]);      // 셋 다 그림이 있을 때만 그림을 붙인다(답이 드러나지 않게)
    const q = { type: 'riddle', key: 'riddle:' + r[0], tier: t, how: /\?$/.test(r[0]) ? 'joke' : 'riddle', txt: r[0], say: r[0].replace(/[“”]/g, ''), sayAfter: r[1], long: true, ex: { en: r[1], e: (WordBook.by[r[1]] || {}).e || '', note: r[3] } };
    const f = x => pics ? this.optWord(x) : { t: x }; return this.put(q, f(r[1]), r[2].map(f));
  },
  _silly(t) { const s = this.one(SILLY, 4, t), q = { type: 'silly', key: 'silly:' + s[0], tier: t, hint: s[3], txt: s[0], say: s[0].replace(/[“”]/g, ''), sayAfter: s[1], long: true, longOpt: true, ex: { en: s[0] + ' — ' + s[1], e: s[3], note: /^Yes/.test(s[1]) ? 'Of course!' : 'No way!' } }; return this.put(q, { t: s[1] }, s[2].map(x => ({ t: x }))); }
};
