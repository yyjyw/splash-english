// 화면 없이 확인할 수 있는 것들: 영어 문제, 이야기, 경기 규칙, 잠수, 저장.   사용: node tests/logic_check.js [검사 이름]   (몇 초)
const X = require('./load.js')(), run = require('./sim.js')(X), { Rand, Store, Quiz, WordBook, STORY, WHO, STROKES, STROKE_IDS, MEETS, MEET, MEDLEY, RIVALS, PUPS, MY_PUPS, CAPS, COUNTRIES, ITEMS, FOULS, TUNE, BEAN_SAYS, COLORS, SWIM_WORDS, COACH_WORDS, RIDDLES, Race, DiveRun, diveWords } = X;
const fs = require('fs'), path = require('path'), HAN = /[\u1100-\u11ff\u3130-\u318f\uac00-\ud7a3]/;
// 그림 글 안의 '#이름' 이 모두 그림 사전(02-pics.js)·모자 색·나라에 있는지
const drawn = e => (e || '').split(' ').every(t => { if (t[0] !== '#') return !/[a-z]/.test(t); const [k, v] = t.slice(1).split('-'); return k === 'cap' ? v === undefined || COLORS.some(c => c[0] === v) || /^[0-9a-f]{6}$/i.test(v) : k === 'flag' ? COUNTRIES.some(c => c[0] === v) : !!X.PICS[k]; });
let bad = 0, n = 0; const ok = (c, msg) => { n++; if (!c) { bad++; if (bad < 40) console.log('  ✗ ' + msg); } }, only = process.argv[2], part = (name, f) => { if (only && !name.includes(only)) return; const b = bad, m = n; f(); console.log((bad === b ? 'PASS ' : 'FAIL ') + name + ' (' + (n - m) + '가지)'); };
Rand.seed(20); Store.load();

part('영어 문제: 보기·정답·풀이가 온전한지', () => {
  const types = {}, codes = COUNTRIES.map(c => c[0]);
  for (let eng = .5; eng <= 5.5; eng += .5) for (const [kind, world, lesson, N] of [['normal', false, true, 500], ['normal', true, false, 500], ['item', true, false, 250], ['rescue', false, false, 80]]) for (let i = 0; i < N; i++) {
    const q = Quiz.make({ tier: eng, kind, world, lesson }), id = q.key; types[q.type] = (types[q.type] || 0) + 1;
    ok(q.opts.length >= (/^(Is|Can) /.test(q.txt || '') && q.type === 'silly' ? 2 : 3) && q.opts.length <= 4, id + ' 보기 수 ' + q.opts.length); ok(q.a >= 0 && q.a < q.opts.length, id + ' 정답 번호'); ok(new Set(q.opts.map(o => (o.t || '') + (o.e || ''))).size === q.opts.length, id + ' 보기가 겹침 ' + JSON.stringify(q.opts));
    ok(q.opts.every(o => o.t || o.e), id + ' 빈 보기'); ok(q.head && q.icon && q.how && q.ex && q.ex.en, id + ' 풀이 없음'); ok(q.ex.e || q.ex.note, id + ' 뜻을 알려 줄 그림이나 풀이 없음'); ok(WordBook.art[q.ex.en] && drawn(WordBook.art[q.ex.en]), id + ' 낱말장에 붙일 그림이 없음: ' + q.ex.en + ' (02-words.js 의 MORE_ART 에 넣는다)'); ok([q.emo, q.hint, q.ex.e, ...q.opts.map(o => o.e)].every(drawn), id + ' 없는 그림 ' + JSON.stringify(q)); ok(!HAN.test(JSON.stringify(q)), id + ' 한글이 있음 ' + JSON.stringify(q)); ok(!/undefined|NaN|null/.test(JSON.stringify(q)), id + ' 깨진 글자 ' + JSON.stringify(q)); ok(q.say || q.sayAfter, id + ' 읽어 줄 말 없음'); ok(q.emo || q.hint || q.txt || q.ear || q.flag || q.color || q.count, id + ' 보여 줄 것 없음'); if (q.ear) ok(q.pics || q.ex.e, id + ' 소리가 안 나올 때 보여 줄 그림 없음');
    ok(q.opts.every(o => (o.t || '').length <= 44) && (q.txt || '').length <= 100, id + ' 너무 긴 글'); if (q.flag) ok(codes.includes(q.flag), id + ' 국기'); if (q.letters) ok((q.txt.match(/_/g) || []).length === 1 && q.txt.replace('_', q.opts[q.a].t) === q.ex.en, id + ' 글자 채우기'); if (q.pics) ok(q.opts.every(o => o.e), id + ' 그림 보기');
  }
  for (const t of ['pic', 'word', 'hear', 'first', 'spell', 'count', 'color', 'opp', 'fill', 'rhyme', 'odd', 'reply', 'order', 'read', 'scene', 'seq', 'swim', 'coach', 'flag', 'riddle', 'silly']) ok(types[t] > 5, '문제 종류 ' + t + ' 가 안 나옴');
  Quiz.hearing = false; for (let i = 0; i < 1500; i++) ok(!Quiz.make({ tier: 1 + i % 5, lesson: i % 2 }).ear, '소리가 없는데 듣기 문제가 나옴'); Quiz.hearing = true;
  for (const c of 'abcdefghijklmnopqrstuvwxyz') ok((Quiz.LETTERS[c] || '').length >= 2 && !Quiz.LETTERS[c].includes(c), '헷갈리는 글자 ' + c);
});

part('문장 문제: 묶음마다 겹치지 않고, 어려운 단계일수록 많이 나오는지', () => {
  const { FILLS, REPLIES, ORDERS, READS, SCENES, RIDDLES, SILLY } = X, B = { FILLS: [FILLS, 4], REPLIES: [REPLIES, 4], ORDERS: [ORDERS, 3], READS: [READS, 5], SCENES: [SCENES, 3], RIDDLES: [RIDDLES, 4], SILLY: [SILLY, 4] }, tok = e => e.split(' ').length;
  for (const k in B) {
    const [L, i] = B[k], head = L.map(r => r[0].toLowerCase().replace(/[^a-z0-9_]+/g, ' ').trim()); ok(new Set(head).size === L.length, k + ' 에 같은 문제: ' + head.filter((h, j) => head.indexOf(h) !== j)); ok(L.every((r, j) => r[i] >= 1 && r[i] <= 5 && r[i] % 1 === 0 && (!j || r[i] >= L[j - 1][i] || k === 'RIDDLES')), k + ' 의 난이도(쉬운 것부터)');
    for (const t of [3, 4, 5]) { const n = L.filter(r => r[i] === t).length; ok(n >= (k === 'SILLY' ? 8 : 12), `${k} 의 난이도 ${t} 가 ${n}개뿐`); }
  }
  for (const [txt, yes, no] of FILLS) ok(txt.split('___').length === 2 && !no.includes(yes), '빈칸은 하나: ' + txt);
  // 틀린 문장도 맞는 문장과 똑같은 낱말로만 이루어져야 한다(어순만 다르게)
  const bag = x => x.toLowerCase().replace(/[^a-z' ]/g, '').split(' ').sort().join(' '); for (const [yes, no] of ORDERS) ok(no.every(x => x !== yes && bag(x) === bag(yes) && x.slice(-1) === yes.slice(-1)), '낱말이나 끝의 점이 다름: ' + yes);
  for (const [txt, ask, yes, no, e, , full] of READS) { ok(/[.!”]$/.test(txt) && /\?$/.test(ask) && /[.!”]$/.test(full), '이야기와 물음의 끝: ' + txt); ok(txt.length + ask.length <= 108 && ask.length <= 32 && full.length <= 46, `너무 긴 이야기 ${txt.length + ask.length} ${full.length}: ` + txt); ok(tok(e) <= 3, '이야기 옆의 그림은 셋까지: ' + txt); ok(no.length === 2 && !no.includes(yes), '보기: ' + txt); }
  for (const [en, yes, no] of SCENES) { const all = [yes, ...no]; ok(en.length <= 68 && /[.!?]$/.test(en), '들려줄 문장: ' + en); ok(all.every(e => drawn(e) && [...e.replace(/[ \u200d\ufe0f\u20e3]/g, '')].length <= 32), '없는 그림: ' + en); ok(all.every(e => tok(e) === 1) || all.every(e => tok(e) <= 6), '그림의 수: ' + en); ok(new Set(all).size === 3, '같은 그림: ' + en); }
  // 하나쯤 쉬운 문제만 섞이고, 그보다 쉬운 것은 나오지 않는다
  for (const k in B) for (let i = 0; i < 400; i++) { const [L, j] = B[k], t = 3 + i % 3, r = Quiz.one(L, j, t); ok(r[j] === t || r[j] === t - 1, `${k} ${t} 에서 난이도 ${r[j]} 가 나옴`); }
  const SEN = ['fill', 'reply', 'order', 'read', 'scene'], ONE = ['pic', 'word', 'hear', 'first', 'count', 'color', 'odd'], D0 = Store.d; Store.d = Store.fix({}); Quiz.recent = [];
  const mix = [1, 2, 3, 4, 5].map(t => { let a = 0, b = 0; const N = 3000; for (let i = 0; i < N; i++) { const q = Quiz.make({ tier: t, lesson: i % 2 }); if (SEN.includes(q.type) || q.how === 'clue' || q.how === 'shout') a++; else if (ONE.includes(q.type)) b++; } return [a / N, b / N]; }), p = v => (v * 100).toFixed(0) + '%';
  ok(mix.every((m, i) => !i || (m[0] > mix[i - 1][0] && m[1] < mix[i - 1][1])), '단계마다 문장 문제는 늘고 낱말 하나짜리는 준다 ' + mix.map(m => m.map(p))); ok(mix[2][0] > .45 && mix[3][0] > .65 && mix[4][0] > .8, '문장 문제의 비율 ' + mix.map(m => p(m[0]))); ok(mix[4][1] < .03, '가장 높은 단계의 낱말 하나짜리 ' + p(mix[4][1]));
  Store.d = D0; Quiz.recent = [];
});

part('난이도: 어떤 실력의 아이도 제자리를 찾고, 열에 여덟쯤 맞히는지', () => {
  const T = X.ENG_TUNE, D0 = Store.d, mid = L => L.slice().sort((a, b) => a - b)[L.length >> 1], avg = L => L.reduce((a, b) => a + b, 0) / L.length;
  // f(q) 대로 답하는 아이가 from 에서 시작해 N 문제를 푼다
  const kid = (f, from, N) => { Store.d = Store.fix({}); Quiz.startAt(from); Quiz.recent = []; return Array.from({ length: N }, () => { const q = Quiz.make({ tier: Store.d.eng, lesson: true }), k = f(q), up = Quiz.record(q, k); return { eng: Store.d.eng, ok: k, up, q }; }); }, crowd = (f, from, N, M = 60) => { const G = Array.from({ length: M }, () => kid(f, from, N)); return { G, at: n => mid(G.map(L => L[n - 1].eng)), right: k => avg(G.map(L => L.slice(k).filter(x => x.ok).length / (N - k))) }; };
  for (const a of [1, 2, 3, 4, 5]) for (const from of [1, 2, 3]) {
    const c = crowd(q => run.knows(a, q), from, 90), at = `실력 ${a} 인 아이가 ${from} 에서 시작`; ok(Math.abs(c.at(16) - a) < 1.1, `${at}: 16문제 뒤 ${c.at(16).toFixed(1)}`); ok(Math.abs(c.at(90) - a) < .6, `${at}: 90문제 뒤 ${c.at(90).toFixed(1)}`); const r = c.right(20); ok(r > (a > 1 ? .72 : .66) && r < .92, `${at}: 맞히는 비율 ${(r * 100).toFixed(0)}%`);
  }
  // 게임이 생각하는 것과 다르게 답하는 아이들: 다 맞히기, 다 틀리기, 아무거나 찍기, 한 난이도까지는 다 알고 그 위로는 찍기
  { const c = crowd(() => true, 1, 16, 20); ok(c.at(4) < 2.6 && c.at(8) >= 2.6 && c.at(12) >= 4 && c.at(16) >= 5, '다 맞히면 ' + [4, 8, 12, 16].map(n => c.at(n).toFixed(1))); ok(c.G.every(L => L.every((x, i) => !i || x.eng >= L[i - 1].eng)), '맞혔는데 내려감'); }
  { const c = crowd(() => false, 3, 14, 20); ok(c.at(14) < 1.2 && c.G.every(L => L.every((x, i) => x.eng < (i ? L[i - 1].eng : 3) + 1e-9 && (i ? L[i - 1].eng : 3) - x.eng <= T.drop + 1e-9)), '다 틀리면 내려가되 한 번에 조금씩 ' + c.at(14).toFixed(1)); }
  { const c = crowd(q => X.chance(1 / q.opts.length), 3, 60, 40); ok(c.at(60) < 1.2, '찍기만 하면 가장 쉬운 난이도로 ' + c.at(60).toFixed(1)); }
  for (const a of [1, 2, 3, 4]) { const c = crowd(q => q.tier <= a ? X.chance(.96) : X.chance(1 / q.opts.length), 1, 90, 40), r = c.right(20); ok(c.at(90) > a - .5 && c.at(90) < a + 1.1, `난이도 ${a} 까지만 아는 아이: ${c.at(90).toFixed(1)}`); ok(r > .7, `난이도 ${a} 까지만 아는 아이가 맞히는 비율 ${(r * 100).toFixed(0)}%`); }
  // 새 단계는 처음 이를 때 한 번씩만, 낮은 것부터 알린다. 어느 답 뒤에도 끝을 넘지 않는다
  for (let g = 0; g < 80; g++) { const from = 1 + g % 3, L = kid(q => run.knows(1 + g % 5, q), from, 120), U = L.map(x => x.up).filter(Boolean); ok(U.every((u, i) => u > (i ? U[i - 1] : from) && u <= 5), `알린 단계 ${U} (${from} 에서 시작)`); ok(L.every(x => x.eng >= T.range[0] && x.eng <= T.range[1] && (!x.up || Math.floor(x.eng) === x.up)), '실력의 범위'); ok(Store.d.engTop === Math.max(from, ...U) && Store.d.engN === L.filter(x => !x.q.weak).length, '가장 높은 단계와 답한 수'); }
  // 세지 않는 답: 구조 문제, 다시 나온 낱말, 잇달아 답이 없을 때의 두 번째부터
  Store.d = Store.fix({}); Quiz.startAt(3); Quiz.away = false; const Q = Quiz.make({ tier: 3 }), put = (o, k, late) => { const a = Store.d.eng; Quiz.record(Object.assign({}, Q, { weak: false, rescue: false }, o), k, late); return Store.d.eng - a; };
  ok(put({ rescue: true }, false) === 0 && put({ rescue: true }, true) === 0 && put({ weak: true }, true) === 0 && put({ weak: true }, false) === 0 && Store.d.engN === 0, '구조 문제와 다시 나온 낱말은 세지 않는다'); ok(put({}, false, true) < 0, '한 번 늦은 것은 틀린 것으로 센다'); ok(put({}, false, true) === 0 && put({}, false, true) === 0, '자리를 비우면 더 내려가지 않는다'); ok(put({}, true) > 0 && put({}, false, true) < 0, '돌아오면 다시 센다');
  // 실력이 오르면 「Coach says」 의 묶음도 열리고, 내려가도 닫히지 않는다. 설정에서 눌러 보기만 한 것은 남기지 않는다
  Store.d = Store.fix({}); Quiz.startAt(3); ok(X.saysLv() === X.SAYS_TUNE.start[2] && X.turnLv() === X.TURN_TUNE.start[2] && Store.d.says === 1 && Store.d.turn === 1, '설정에서 고른 단계'); Quiz.startAt(1); ok(X.saysLv() === 1 && X.turnLv() === 1, '도로 낮추면 처음대로'); Store.d.eng = 2.9; ok(Quiz.learn({ tier: 3, opts: [1, 2, 3, 4] }, true) === 3 && Store.d.says === X.SAYS_TUNE.start[2] && Store.d.turn === X.TURN_TUNE.start[2], '맞혀서 오르면 묶음이 열린다'); for (let i = 0; i < 30; i++) Quiz.learn({ tier: 1, opts: [1, 2, 3, 4] }, false); ok(X.engLv() === 1 && X.saysLv() === X.SAYS_TUNE.start[2] && X.turnLv() === X.TURN_TUNE.start[2], '내려가도 닫히지 않는다');
  Store.d = D0; Quiz.recent = [];
});

part('난이도: 고르는 문제, 읽는 시간, 예전 저장값', () => {
  const D0 = Store.d, avg = L => L.reduce((a, b) => a + b, 0) / L.length;
  for (let x = 1; x <= 5.01; x += .5) { const L = Array.from({ length: 4000 }, () => Quiz.rollTier(x)), m = avg(L), near = L.filter(t => Math.abs(t - x) < 1).length / L.length; ok(L.every(t => t >= 1 && t <= 5 && t % 1 === 0), '난이도의 범위'); ok(Math.abs(m - x) < .25, `실력 ${x} 의 문제 난이도 평균 ${m.toFixed(2)}`); ok(near > .6, `실력 ${x} 와 가까운 문제 ${(near * 100).toFixed(0)}%`); }
  // 실력이 다르면 문제도 정말 달라야 한다: 읽을 글이 길어지고, 문장으로 된 문제가 늘어난다
  { const read = [1, 2, 3, 4, 5].map(t => avg(Array.from({ length: 1500 }, () => { const q = Quiz.make({ tier: t, lesson: true }); return (q.say || q.txt || '').length + avg(q.opts.map(o => (o.t || '').length)); }))); ok(read.every((v, i) => !i || v > read[i - 1] * 1.05), '난이도마다 읽을 글의 길이 ' + read.map(v => v.toFixed(0))); }
  for (let t = 1; t <= 5; t++) for (let i = 0; i < 600; i++) { const q = Quiz.make({ tier: t, kind: i % 4 ? 'normal' : 'item', world: true }), s = Quiz.readTime(q); ok(s >= .4 && s <= 8 && q.push >= 1 && q.push < 2.2, q.key + ` 읽는 시간 ${s} 빠르기 ${q.push}`); ok(q.tier >= 1 && q.tier <= 5, q.key + ' 난이도 ' + q.tier); }
  // 바로 앞에 나온 문제가 다시 나오지 않는지(틀린 낱말은 일부러 다시 낸다)
  for (let t = 1; t <= 5; t++) { Store.d = Store.fix({}); Quiz.recent = []; const L = []; let same = 0; for (let i = 0; i < 400; i++) { const q = Quiz.make({ tier: t, lesson: true }); if (L.slice(-20).includes(q.key)) same++; L.push(q.key); } ok(same < 6, `난이도 ${t}: 스무 문제 안에 되풀이 ${same}번`); }
  // 단계(stage)와 선수 레벨로 난이도를 정하던 예전 저장값은 그때 풀던 난이도에서 이어 간다
  const xpAt = n => { let s = 0; for (let i = 1; i < n; i++) s += X.needLv(i); return s; }; for (const [stage, lv, want] of [[0, 1, 1], [0, 5, 2], [0, 9, 3], [0, 20, 3], [1, 1, 2], [1, 4, 2], [1, 5, 3], [1, 9, 4], [1, 25, 4], [2, 1, 3], [2, 5, 4], [2, 9, 5], [2, 28, 5], [9, 1, 3], ['x', 1, 1]]) { const o = Store.fix({ name: 'Bori', stage, xp: xpAt(lv) }); ok(X.levelOf(o.xp, X.needLv, 30).n === lv, '선수 레벨 ' + lv); ok(o.eng === want && o.engTop === want && o.engN === 0, `예전 저장값 stage ${stage}, Lv ${lv} → ${o.eng}`); const p = Store.fix(JSON.parse(JSON.stringify(Object.assign(o, { eng: 2.4, engN: 30, engTop: 4 })))); ok(p.eng === 2.4 && p.engN === 30 && p.engTop === 4, '새 저장값은 그대로'); }
  // 잠수: 영어를 잘해도 처음에는 짧은 낱말로 헤엄치는 법부터
  for (const [eng, dive, want] of [[5.5, 0, 2], [1, 0, 1], [.5, 1500, 1], [2.6, 1500, 3], [5.5, 1500, 5]]) { Store.d = Store.fix({ eng, dive }); ok(X.diveTier() === want, `잠수 난이도 ${eng} ${dive} → ${X.diveTier()}`); }
  Store.d = D0; Quiz.recent = [];
});

part('빈칸 글자: 나쁜 말이나 두 답이 되는 글자가 안 나오는지', () => {
  const soft = 'eiy', same = (w, x) => { const a = w[0], s = soft.includes(w[1]); return (a === 'c' && x === (s ? 's' : 'k')) || (a === 'k' && x === 'c' && !s) || (a === 's' && x === 'c' && s) || (a === 'j' && x === 'g' && s) || (/^ph/.test(w) && x === 'f') || (/^kn/.test(w) && x === 'n') || (/^wr/.test(w) && x === 'r'); };
  for (const k in Quiz.SKIP) ok(WordBook.by[k], 'SKIP 의 ' + k + ' 가 낱말 은행에 없음'); for (const k of Quiz.NOT_FIRST) ok(WordBook.by[k], 'NOT_FIRST 의 ' + k + ' 가 낱말 은행에 없음');
  for (const w of WordBook.all) if (/^[a-z]{3,9}$/.test(w.en)) for (let i = 0; i < w.en.length; i++) for (let k = 0; k < 12; k++) {      // 모든 낱말, 모든 자리
    const L = Quiz.wrongLetters(w, w.en[i], i === 0); ok(L.length === 2 && L[0] !== L[1] && !L.includes(w.en[i]), w.en + ' 의 보기 글자 ' + L); ok(!L.some(x => (Quiz.SKIP[w.en] || '').includes(x)), w.en + ' 에 빼야 할 글자가 나옴'); if (!i && w.lv === 1 && w.en.length <= 6 && !Quiz.NOT_FIRST.includes(w.en)) ok(!L.some(x => same(w.en, x)), w.en + ' 의 첫소리와 같은 글자가 나옴 ' + L);
  }
  for (let i = 0; i < 1500; i++) { const q = Quiz._first(1 + i % 2); ok(!Quiz.NOT_FIRST.includes(q.ex.en), q.ex.en + ' 는 첫 글자 문제로 내지 않는다'); }
});

part('보기: 그림 하나에 답이 둘이 되지 않는지', () => {
  for (const w of WordBook.all) for (let i = 0; i < 25; i++) { const t = 1 + i % 3, L = Quiz.others(w, t, Quiz.nOpt(t)); ok(L.length === Quiz.nOpt(t), w.en + ' 보기 수'); for (const x of L) { ok(x.cat === w.cat || !(Quiz.HUMAN.includes(x.cat) && Quiz.HUMAN.includes(w.cat)), w.en + ' 와 ' + x.en + ' 가 섞임'); ok(!WordBook.alike(x.en, w.en), w.en + ' 와 ' + x.en + ' 는 헷갈림'); } }
  for (const w of WordBook.all.concat(SWIM_WORDS.concat(COACH_WORDS).map(x => ({ en: x[0] })), RIDDLES.map(r => ({ en: r[1] })))) ok(WordBook.art[w.en] && drawn(WordBook.art[w.en]), w.en + ' 의 낱말장 그림');
});

part('이야기: 등장인물·표정·갈 곳', () => {
  const acts = ['', 'wave', 'win', 'sad', 'sink', 'town', 'arena', 'sunset', 'night', 'final']; let lv = 0, xp = 0;
  STORY.forEach((S, i) => {
    ok(S.en && drawn(S.art) && S.art && (S.goal || !i), S.id + ' 제목과 할 일'); ok((S.lv || 0) >= lv, S.id + ' 레벨이 앞 장보다 낮음'); lv = S.lv || 0; xp += S.xp || 0; ok(!!S.go === i > 0, S.id + ' 할 일');
    if (S.go && S.go[0] === 'lesson') ok(STROKES[S.go[1]] && STROKES[S.go[1]].lv <= S.lv, S.id + ' 영법'); if (S.go && S.go[0] === 'meet') ok(MEET[S.go[1]] && MEET[S.go[1]].lv <= S.lv, S.id + ' 대회');
    for (const l of S.before.concat(S.after)) { ok(WHO[l[0]], S.id + ' 모르는 인물 ' + l[0]); ok(l[1] && l[2] && drawn(l[2]), S.id + ' 대사와 그림 ' + l); ok(l[3] === undefined || (l[3] >= 0 && l[3] <= 5), S.id + ' 표정 ' + l); ok(acts.includes(l[4] || ''), S.id + ' 몸짓 ' + l); ok(l[1].length <= 62, S.id + ' 대사가 너무 김 ' + l[1]); }
  });
  for (const k of [1, 2, 3, 'win', 'lose', ...Object.keys(FOULS).filter(k => !['trick', 'out'].includes(k) /* 이 둘은 대회가 아니라 「Coach says」 의 카드 */)]) ok(BEAN_SAYS[k] && BEAN_SAYS[k].every(x => x[0] && x[1] && drawn(x[1])), '콩이의 한마디 ' + k);
});

part('선수 명단: 생김새·국기·자기소개', () => {
  for (const w in RIVALS) for (const r of RIVALS[w]) { ok(PUPS[r.pup], r.en + ' 생김새'); ok(COUNTRIES.some(c => c[0] === r.c), r.en + ' 나라'); ok(r.hi && r.pic && drawn(r.pic), r.en + ' 소개'); }
  for (const p of MY_PUPS) ok(PUPS[p], p); for (const M of MEETS) for (let i = 0; i < 60; i++) { const L = X.pickRivals(M); ok(L.length === 5 && new Set(L.map(r => r.en)).size === 5, M.id + ' 다섯 명'); if (M.guest) ok(L.some(r => r.en === M.guest), M.id + ' 에 ' + M.guest + ' 없음'); }
});

part('경기 규칙: 끝까지 가고, 순위와 카드가 맞는지', () => {
  for (const M of MEETS) for (const p of [{ acc: .85, sec: 3, sk: 5, dive: 3, rude: .5 }, { acc: .3, sec: 6, sk: 1 }, { acc: .33, sec: .6, sk: 3 }]) for (let i = 0; i < 12; i++) {
    let d = [], early = false; const o = run(M.id, M.medley ? MEDLEY : [STROKE_IDS[i % 4]], p, (r, e) => { if (e.type === 'card' && e.red && e.s.yellow < 2) early = true; }), R = o.res, inn = R.filter(x => !x.out);
    ok(o.r.state === 'end', M.id + ' 경기가 끝나지 않음'); ok(!early, '경고 없이 바로 퇴장'); ok(R.length === 6 && inn.every((x, k) => x.rank === k + 1) && R.filter(x => x.out).every(x => x.rank === 0), M.id + ' 순위'); ok(inn.every((x, k) => !k || x.time >= inn[k - 1].time), M.id + ' 기록 차례'); ok(R.every(x => Number.isFinite(x.time) && x.time > 10), M.id + ' 기록');
  }
  for (let i = 0; i < 60; i++) { const o = run('', [STROKE_IDS[i % 4]], { acc: i % 3 ? .8 : .1, sec: i % 5 ? 3 : .5, sk: 1 + i % 10 }); ok(o.r.state === 'end' && o.r.me.st === 'done', '수업에서는 퇴장이 없어야 함'); ok([1, 2, 3].includes(o.r.stars()), '별'); }
  // 세 번 틀리면 가라앉고, 구조 문제를 맞히면 올라온다
  const r = new Race({ kind: 'lesson', legs: ['free'], dist: 50, me: { name: 'a', lv: () => 1, dive: 0 } }); r.start(); r.react(.5); for (let i = 0; i < 200; i++) r.step(1 / 60); for (let i = 0; i < TUNE.gulps; i++) { ok(r.me.st === 'swim', '너무 일찍 가라앉음'); r.answer(false, 3, {}); } ok(r.me.st === 'sink' && r.nSink === 1, '물을 세 번 먹으면 가라앉아야 함'); r.answer(false, 3, {}); ok(r.me.st === 'sink', '틀리면 계속 물속'); r.answer(true, 3, {}); ok(r.me.st === 'swim' && r.me.gulp === 0, '맞히면 올라와야 함');
  // STOP 일 때 공격하면 카드, 두 장이면 퇴장. 방패·정답·잠수는 공격을 막는다
  const mk = () => { const q = new Race({ kind: 'meet', legs: ['free'], dist: 100, meet: MEET.town, me: { name: 'a', lv: () => 5, dive: 5 }, rivals: X.pickRivals(MEET.town) }); q.start(); q.react(.5); for (let i = 0; i < 240; i++) q.step(1 / 60); return q; };
  const s = mk(); s.ref.go = false; s.me.items = ['balloon', 'duck']; ok(s.useItem(s.me, 0) === 'foul' && s.me.yellow === 1 && !s.me.red, 'STOP 공격은 옐로카드'); ok(s.useItem(s.me, 0) === 'foul' && s.me.red, '두 번째는 레드카드'); for (let i = 0; i < 300; i++) s.step(1 / 60); ok(s.me.st === 'out' && s.state === 'end', '퇴장하면 경기가 끝나야 함'); ok(s.result().find(x => x.s.me).rank === 0, '퇴장은 등수 없음');
  for (const how of ['shield', 'answer', 'dive']) { const q = mk(); q.useItem = q.useItem.bind(q); const f = q.sw[1]; q.fly = [{ k: 'balloon', from: f, to: q.me, t: 0, T: 1 }]; q.me.incoming = 1; if (how === 'shield') q.me.shield = true; if (how === 'answer') q.answer(true, 2, {}); if (how === 'dive') { ok(q.toggleDive(), '잠수가 안 됨'); } q.ev.length = 0; const E = []; for (let i = 0; i < 80; i++) { q.step(1 / 60); E.push(...q.ev.splice(0)); } ok(E.some(e => e.type === 'dodge' && e.s.me && e.how === how), how + ' 로 막기'); }
  for (const k in ITEMS) { const q = mk(); q.ref.go = true; q.ref.t = 9; q.me.items = [k]; const v = q.useItem(q.me, 0); ok(v === (ITEMS[k].atk ? 'throw' : 'use') && !q.me.items.length, k + ' 쓰기 ' + v); }
});

part('경기: 들어온 등수가 결승선 뒤에도 그대로인지', () => {
  let late = 0; for (let i = 0; i < 60; i++) {
    const M = MEETS[i % MEETS.length], lv = 3 + i % 7, r = new Race({ kind: 'meet', legs: M.medley ? MEDLEY : ['free'], dist: M.dist, meet: M, me: { name: 'a', lv: () => lv, dive: 3 }, rivals: X.pickRivals(M) }); r.start(); r.react(.5); let ask = 2, k = 0;
    while (r.state !== 'end' && k++ < 60 * 300) { r.step(1 / 60); if ((ask -= 1 / 60) < 0) { ask = 3; r.answer(true, 3, {}); } r.ev.length = 0; } if (r.me.st !== 'done') continue;
    const rank = r.me.rank, t = r.me.time; for (let j = 0; j < 60 * 12; j++) { r.step(1 / 60); ok(r.me.rank === rank, `${M.id} 들어온 뒤 등수가 ${rank} → ${r.me.rank}`); } const R = r.result(); ok(R.find(x => x.s.me).rank === rank, '순위표의 내 등수'); ok(R.every((x, q) => !q || x.out || x.time >= R[q - 1].time), '순위표가 기록 차례대로'); late += R.filter(x => !x.s.me && x.s.st === 'done' && x.time > t).length;
  }
  ok(late > 40, '나보다 늦게 들어온 선수가 있어야 제대로 본 것 ' + late);
});

part('잠수: 낱말을 끝까지 모을 수 있는지', () => {
  let sum = 0, runs = 0; for (const span of [5.2, 9.2]) for (let tier = 1; tier <= 5; tier++) for (let i = 0; i < 8; i++) {
    const words = diveWords(tier), r = new DiveRun({ lv: 1 + i, tier, words, span }); let t = 0; ok(new Set(words).size === 3 && words.every(w => /^[a-z]+$/.test(w.en)), '잠수 낱말');
    while (r.state !== 'end' && t < 200) { const g = r.things.filter(o => o.kind === (r.air < .3 ? 'air' : 'letter') && (o.kind === 'air' || o.ch === r.need) && o.x > r.x + r.ox).sort((a, b) => a.x - b.x)[0]; if (g) r.aim(0, g.y); r.step(1 / 60); t += 1 / 60; } ok(r.state === 'end' && r.done === 3, `잠수를 못 끝냄 tier ${tier} ${words.map(w => w.en)}`); ok(t < 160, '잠수 한 판이 너무 김 ' + t.toFixed(0)); sum += t; runs++;
  }
  ok(sum / runs < 65, '잠수가 평균으로 너무 김 ' + (sum / runs).toFixed(0));
});

part('「Coach says」: 시키는 말마다 몸짓·그림·소리가 있는지', () => {
  const { MOVES, MOVE, SAY_PACKS, SAY_MAX, Moves, Snd, PICS } = X, ids = MOVES.map(m => m[0]); let snd = 0; Snd.tone = Snd.hiss = () => { snd++; }; ok(new Set(ids).size === MOVES.length && new Set(MOVES.map(m => m[1])).size === MOVES.length, '이름이나 말이 겹침');
  for (const [id, say, pack, not, short] of MOVES) {
    ok(Moves.has(id) && PICS.DO[id] && drawn('#do-' + id), id + ' 몸짓이나 그림'); snd = 0; Snd.act(id, 0); ok(snd > 0, id + ' 소리'); ok(/^[a-z' ]+$/.test(say) && [1, 2, 3, 5, 6].includes(pack), id + ' 말과 묶음'); ok(drawn(WordBook.art[X.bigFirst(say) + '!']) && WordBook.art[X.bigFirst(say) + '!'], id + ' 낱말장 그림');
    for (const k of not ? not.split(' ') : []) ok(MOVE[k] && k !== id, id + ' 함께 내지 않을 것 ' + k); if (short) for (let n = 2; n <= 4; n++) ok(Object.keys(WordBook.art).some(k => k.startsWith(X.bigFirst(short) + ' ') && WordBook.art[k] === `#do-${id} #n-${n}`), id + ' 횟수 그림');
    const L = [[id, 1]], B = Moves.beats(L), T = Moves.total(L); ok(T > .9 && T < 3 && B.length && B.every((b, i) => b.t > 0 && b.t < T && (!i || b.t > B[i - 1].t)), id + ' 길이와 박자 ' + T.toFixed(1)); ok(Moves.at(L, 0)[0] === id && !Moves.at(L, T + .01), id + ' 차례');
    for (const loop of [false, true]) for (let t = 0; t < T + .3; t += .07) { const p = Moves.pose(id, t, 1, t, 0, 'flop', loop); ok([p.pitch, p.yaw, p.lean, p.hop, ...p.A.flat(), ...p.L.flat(), ...p.head, ...p.arm].every(Number.isFinite), id + ' 자세에 숫자가 아닌 값'); }
  }
  ok(SAY_PACKS.length === SAY_MAX + 1 && [1, 2, 3, 5, 6].every(k => X.packMoves(k).length >= 5), '묶음'); SAY_PACKS.slice(1).forEach((p, i) => { ok(p[0] && drawn(p[1]), i + 1 + '번 묶음의 보기'); if (p[2]) for (const x of p[2].split(' ')) ok(MOVE[x.split('.')[0]] && +x.split('.')[1] > 0, '보기 몸짓 ' + x); });
});

part('「Coach says」: 말과 정답이 맞고, 끝까지 가는지', () => {
  const { SaysRun, SAYS_TUNE: T, MOVE, MOVES, SAY_MAX, rand } = X, id = Object.fromEntries(MOVES.map(m => [m[1], m[0]])), short = Object.fromEntries(MOVES.filter(m => m[4]).map(m => [m[4], m[0]])), TIMES = { two: 2, three: 3, four: 4 }, kinds = new Set();
  // 영어 문장을 거꾸로 풀어서 할 일을 알아낸다: 게임이 정한 정답과 같아야 한다
  const read = s => { let m; if ((m = s.match(/^(\w+) (two|three|four) times$/))) return [[short[m[1]], TIMES[m[2]]]]; if ((m = s.match(/^before you (.+), (.+)$/))) return [[id[m[2]], 1], [id[m[1]], 1]]; if ((m = s.match(/^after you (.+), (.+)$/))) return [[id[m[1]], 1], [id[m[2]], 1]]; if ((m = s.match(/^(.+), then (.+)$/))) return [[id[m[1]], 1], [id[m[2]], 1]]; if ((m = s.match(/^(.+), (.+), and (.+)$/))) return m.slice(1).map(x => [id[x], 1]); return [[id[s], 1]]; };
  for (let lv = 1; lv <= SAY_MAX; lv++) for (let stage = 0; stage < 3; stage++) for (let g = 0; g < 40; g++) {
    const acc = [1, .9, .6, 0][g % 4], known = g % 8 < 4, r = new SaysRun({ lv, stage, fresh: !known, known: () => known }), seen = {}; let k = 0, sos = 0, late = 0, wrong = 0, demo = 0, prev = '';
    while (r.state !== 'done' && k++ < 80) {
      const fall = r.state === 'fall', i = r.i, q = r.question(), key = lv + '묶음 「' + q.say + '」'; ok(q.opts.length >= 3 && q.opts.length <= 4 && new Set(q.opts.map(o => o.e)).size === q.opts.length, key + ' 보기'); ok(q.opts[q.a].act === q.act && q.opts.every(o => o.act && drawn(o.e)), key + ' 정답 자리와 그림');
      ok(q.say === `Coach says, ${q.say.slice(12, -1)}!` && q.line === X.bigFirst(q.say.slice(12)), key + ' 말과 글'); ok(JSON.stringify(read(q.say.slice(12, -1))) === JSON.stringify(q.act), key + ' 정답이 말과 다름 ' + JSON.stringify(q.act)); ok(q.keep.length === q.act.length && q.keep.every(s => WordBook.art[s]), key + ' 낱말장에 적을 말');
      const one = q.act.length === 1; if (one) for (const o of q.opts) if (o.act !== q.act) ok(o.act[0][0] === q.act[0][0] ? o.act[0][1] !== q.act[0][1] : !MOVE[q.act[0][0]].not.includes(o.act[0][0]) && !MOVE[o.act[0][0]].not.includes(q.act[0][0]), key + ' 헷갈리는 보기 ' + o.e); ok(q.act.every(a => MOVE[a[0]].pack <= lv || fall || lv < 5), key + ' 아직 안 배운 말');
      ok(q.limit > 6 && q.limit < 26 && q.hintAt < q.limit && q.helpAt < q.limit, key + ' 시간 ' + q.limit); if (q.demo) { demo++; ok(!known && !q.fast && !fall, key + ' 콩이가 보여 줄 때가 아님'); } kinds.add(one ? q.act[0][1] > 1 ? 'times' : 'one' : /before|after/.test(q.say) ? 'before' : q.act.length > 2 ? 'three' : 'then');
      ok(fall && r.sos ? q.line === prev : q.line !== prev, key + ' 같은 말이 잇달아 나옴(구조 신호는 맞힐 때까지 같은 말) ' + prev); prev = q.line; if (!fall) { seen[q.line] = (seen[q.line] || 0) + 1; ok(seen[q.line] <= 3, key + ' 너무 자주 나옴 ' + seen[q.line]); } const good = rand() < acc, slow = !good && rand() < .3; r.answer(good, slow); if (fall) { sos++; ok(good || r.i === i, '구조 문제는 차례를 세지 않는다'); if (r.state !== 'fall') ok(r.gulp === 0, '구조된 뒤 물을 다 뱉음'); } else { if (slow) late++; else if (!good) wrong++; ok(r.i === i + 1, key + ' 차례'); if (r.dad && r.dad !== 'fall' && r.dad !== 'back') ok(!q.act.some(a => a[0] === r.dad), key + ' 아빠가 틀려야 하는데 맞음'); } ok(r.gulp <= T.gulps, '물'); ok(r.dad !== 'fall' || r.state !== 'fall', '아빠와 함께 빠지지 않는다'); r.ev.length = 0;
    }
    ok(r.state === 'done' && r.marks.length === T.n && r.marks.every(Boolean) && r.nOk + r.nBad + r.nLate === T.n && r.nBad === wrong && r.nLate === late, lv + '묶음 한 판 ' + r.state + ' ' + k); const st = r.stars(); ok(acc === 1 ? st === 3 && !sos : acc ? st >= 1 && st <= 3 : st === 1, `별 ${st} (맞힌 비율 ${acc})`); if (!known && lv < 4) ok(demo > 0, '처음 하는 말은 콩이가 보여 준다');
  }
  ok(kinds.size === 5, '말투 다섯 가지 ' + [...kinds]);
  // 틀린 말은 조금 뒤에 한 번 더 나온다
  for (let g = 0; g < 60; g++) { const r = new SaysRun({ lv: 1 + g % SAY_MAX, stage: 1 }), q = r.question(); r.answer(false, false); let hit = 0; while (r.state !== 'done') { const p = r.question(); if (p.line === q.line && p.again) { hit++; ok(r.i === T.again, '다시 나오는 때 ' + r.i); } r.answer(true, false); } ok(hit === 1, '틀린 말이 다시 나와야 함 ' + q.line); }
  // 어느 묶음까지 열리는지
  const D = Store.d; Store.d = Store.fix({ says: 'x' }); ok(X.saysLv() === 1, '처음에는 1번 묶음'); Store.d.eng = 3; ok(X.saysLv() === T.start[2], '어려운 단계는 더 열려 있다'); Store.d.says = 99; ok(X.saysLv() === SAY_MAX, '끝 묶음'); Store.d.says = 1; Store.d.set.open = true; ok(X.saysLv() === SAY_MAX, '모두 열기'); Store.d = D; ok(X.REWARD.says.xp.every((x, i) => x < X.REWARD.lesson.xp[i]), '점수는 수업보다 적게');
  // 낱말장: 긴 말은 그 안의 동작으로 적고, 차례만 틀린 것은 틀렸다고 적지 않는다
  Store.d = Store.fix({}); const q = { keep: ['Jump!', 'Sit down!'], ex: { en: 'Jump, then sit down!' } }, h = Store.d.eng; Quiz.record(q, false); ok(!Object.keys(Store.d.words).length, '차례를 틀림'); Quiz.record(q, true); ok(Store.d.words['Jump!'].ok === 1 && Store.d.words['Sit down!'].ok === 1 && !Store.d.words[q.ex.en] && Store.d.eng === h && !Store.d.engN, '낱말장'); Store.d = D;
});

part('「Coach says」 속임수: 들킬 단서가 없고, 카드와 쉬기가 맞는지', () => {
  const { SaysRun, SAYS_TUNE: T, SAY_TRICKS, SAY_MAX, MOVE, rand, chance } = X, sum = { trick: 0, demo: 0, red: 0, move: 0, dad: 0, dadRed: 0, plain: 0 }, used = new Set();
  for (const [t, lv, why] of SAY_TRICKS) ok(/^[A-Z][a-z ]+,? $/.test(t) && !/^Coach/.test(t) && lv >= 1 && lv <= SAY_MAX && (!why || /^[A-Z].+!$/.test(why)), '앞에 붙이는 말 ' + t);
  for (let lv = 1; lv <= SAY_MAX; lv++) for (let stage = 0; stage < 3; stage++) for (let g = 0; g < 48; g++) {
    const acc = [1, .8, .5, 0][g % 4], known = g % 8 < 4, r = new SaysRun({ lv, stage, trick: true, fresh: !known, known: () => known }), heard = new Set(), at = lv + '묶음 '; let k = 0, tricks = 0, row = 0, rests = 0, out = false, lost = 0, red = 0, dadRed = -1, dadN = 0;
    while (r.state !== 'done' && k++ < 90) {
      const i = r.i, fall = r.state === 'fall';
      if (r.out) {      // 레드카드 다음 차례: 쉬고, 카드는 모두 돌려준다
        ok(out && r.cards === T.cards && !fall, at + '쉴 때가 아님'); const n0 = [...r.tricks].filter(j => j >= i).length, e = r.rest(), n1 = [...r.tricks].filter(j => j > i).length; if (n1 < n0) lost++; ok(!r.out && !r.cards && r.marks[i] === 'out' && r.i === i + 1 && /^Coach says, .+!$/.test(e.line) && drawn(e.e) && MOVE[e.act[0][0]], at + '쉬는 차례'); for (const x of e.act) heard.add(x[0]); rests++; row = 0; out = false; continue;
      }
      ok(!out, at + '레드카드를 받고도 쉬지 않음'); const q = r.question(), key = at + '「' + q.say + '」', one = q.act.length === 1 && q.act[0][1] === 1; ok(q.line === (fall ? q.line : q.say) && q.teach === q.line, key + ' 글과 말'); ok(q.opts.every(o => o.act && drawn(o.e)) && q.opts.length >= 3, key + ' 보기');
      const T0 = (T.limit[i < 4 ? 0 : i >= T.n - T.fast ? 2 : 1] + (q.act.length - 1) * T.more + (fall ? 4 : 0)) * T.stage[stage]; ok(Math.abs(q.limit - T0) < 1e-9 && (fall || q.how === 'trick' && q.head === 'Move or freeze?'), key + ' 진짜와 속임수가 달라 보임');
      if (q.trick) {
        tricks++; sum.trick++; row++; ok(i > 0 && !fall, key + ' 첫 말은 진짜'); ok(row <= 2, key + ' 속임수가 세 번 잇달아 나옴'); ok(q.a === -1 && q.opts[q.bait].act === q.act && !q.helpAt && !q.again, key + ' 속임수의 보기'); ok(!/^Coach says/.test(q.say) && /^[A-Z]/.test(q.say) && q.say.endsWith('!'), key + ' 속임수의 말');
        const by = SAY_TRICKS.find(t => q.say.startsWith(t[0]) && t === q.by); if (by) { used.add(by[0]); ok(by[1] <= lv, key + ' 아직 나올 때가 아닌 말'); } else sum.plain++; ok(q.say === X.bigFirst((by ? by[0] : '') + q.ex.en[0].toLowerCase() + q.ex.en.slice(1)), key + ' 앞에 붙은 말');
        ok(q.wait > 2 && q.wait < q.limit * .75 && (!q.dadAt || q.dadAt > .5 && q.dadAt < q.wait), key + ' 기다리는 시간 ' + q.wait); if (one && !known) ok(heard.has(q.act[0][0]), key + ' 처음 듣는 말로 속임'); if (q.demo) sum.demo++; if (dadRed === i) ok(!q.dadAt, key + ' 쉬는 아빠가 움직임');
        const froze = rand() < acc, dad = !!q.dadAt && (froze || chance(.5)), c0 = r.cards; r.answer(froze, false, dad); ok(r.marks[i] === (froze ? 'ice' : 'fool') && r.i === i + 1, key + ' 표시'); if (dad) { sum.dad++; dadN++; const x = dadN % T.cards === 0; ok(r.dad === (x ? 'red' : 'yellow'), key + ' 아빠의 카드'); if (x) { sum.dadRed++; dadRed = r.i; ok(r.dadOut === r.i, key + ' 아빠가 쉴 차례'); } } else ok(!r.dad, key + ' 가만히 있던 아빠의 카드');
        const ev = r.ev.splice(0).find(e => e.type === 'card'); ok(froze ? !ev && r.cards === c0 : ev && r.cards === c0 + 1 && ev.red === (c0 + 1 === T.cards), key + ' 내 카드'); if (ev && ev.red) { red++; sum.red++; out = i + 1 < T.n; } else ok(!r.out, key + ' 옐로카드 한 장에는 쉬지 않는다');
      } else {
        if (!fall) { row = 0; sum.move++; } for (const a of q.act) heard.add(a[0]); ok(/^Coach says, /.test(q.say) && q.opts[q.a].act === q.act && !q.dadAt && !q.wait, key + ' 진짜 말'); const good = rand() < Math.max(acc, .3), c0 = r.cards; r.answer(good, !good && chance(.3)); ok(r.cards === c0 && !r.dad, key + ' 진짜 말에는 카드가 없다'); r.ev.length = 0;
      }
    }
    ok(r.state === 'done' && r.marks.length === T.n && r.marks.every(Boolean), at + '한 판 ' + r.state); ok(tricks === T.tricks - lost && tricks === r.nTrick && r.nIce + r.nFool === tricks && r.nRed === red, at + `속임수 ${tricks}번(밀려난 것 ${lost})`); ok(r.nOk + r.nBad + r.nLate + r.nFool + rests === T.n, at + '차례의 합'); if (acc === 1 && !r.nBad && !r.nLate) ok(r.stars() === 3 && !red, '다 맞히면 별 셋'); if (!acc) ok(r.stars() < 3 && red >= 1, '다 속으면 레드카드');
  }
  ok(used.size === SAY_TRICKS.length && sum.plain > sum.trick * .4 && sum.dad > sum.trick * .3 && sum.dadRed > 20 && sum.demo > 20 && sum.demo < sum.trick * .3, '골고루 나오는지 ' + JSON.stringify(sum) + [...used]);
  // 처음에 골라 둘 놀이: 연습에서 별을 둘 받기 전에는 연습(1), 그다음부터 속임수(2), 속임수에서 별을 둘 받으면 「My Turn!」(3). 고른 적이 있으면 그것
  const D = Store.d, mode = o => { Store.d = Store.fix(o); return X.saysMode(); }; ok(mode({}) === 1 && mode({ best: { says1: 1 } }) === 1 && mode({ best: { says1: 2 } }) === 2 && mode({ best: { 'town.free': 30 } }) === 1 && mode({ best: { says3: 3 }, mode: 1 }) === 1 && mode({ mode: 2 }) === 2 && mode({ best: { says1: 3, trick1: 1 } }) === 2 && mode({ best: { trick2: 2 } }) === 3 && mode({ mode: 3 }) === 3 && mode({ mode: 9 }) === 3 && Store.fix({ mode: 'x' }).mode === 0, '처음에 골라 둘 놀이'); Store.d = D; ok(X.REWARD.says.xp.every((x, i) => x + X.REWARD.says.trick < X.REWARD.lesson.xp[i]), '점수는 수업보다 적게');
});

part('「My Turn!」 낱말 카드: 그림·소리·몸짓이 있고, 어떻게 이어도 말이 되는지', () => {
  const { TURN_WHO, TURN_DO, TURN_LIKE, TURN_HOW, TURN_STEPS, TURN_MAX, TURN_TUNE: T, Moves, Snd, turnCard, turnCards, turnLine, turnAsk, turnYes, turnAct, turnArt } = X, FAM = ['dad', 'mom', 'bean']; let snd = 0; Snd.tone = Snd.hiss = () => { snd++; };
  for (const L of [TURN_WHO, TURN_DO, TURN_LIKE, TURN_HOW]) ok(new Set(L.map(x => x[0])).size === L.length && new Set(L.map(x => x[1])).size === L.length, '이름이나 말이 겹침 ' + L.map(x => x[0]));
  for (const [id, w, lv, cast] of TURN_WHO) ok(/^[A-Z][A-Za-z ]+$/.test(w) && lv >= 1 && lv <= TURN_MAX && drawn('#who-' + id) && cast.split(' ').every(c => FAM.includes(c)) && new Set(cast.split(' ')).size === cast.split(' ').length, id + ' 부르는 말과 그림');
  for (const [id, w, lv, not, n] of TURN_DO) { ok(/^[a-z]+$/.test(w) && lv >= 1 && lv <= TURN_MAX && Moves.has(id) && drawn('#do-' + id) && drawn(WordBook.art[w]) && WordBook.art[w], id + ' 말·그림·몸짓'); for (const k of not ? not.split(' ') : []) ok(TURN_DO.some(d => d[0] === k) && k !== id, id + ' 함께 내지 않을 것 ' + k); ok(n === 0 || n === 1, id + ' 횟수'); snd = 0; Snd.act(id, 0); ok(snd > 0, id + ' 소리'); }
  for (const [w, e, lv, a] of TURN_LIKE) ok(/^[a-z]+$/.test(w) && lv >= 1 && lv <= TURN_MAX && a === (/^[aeiou]/.test(w) ? 'an' : 'a') && !/(s|x|ch|sh|y|f|fe)$/.test(w.replace(/ey$/, '')) && drawn(e) && WordBook.art[w] && Moves.likes.includes(w) && X.Hats.ids.includes(w), w + ' 관사·여럿일 때의 말(s 만 붙인다)·그림·흉내·모자');
  for (const [id, w, e, lv] of TURN_HOW) ok(/^[a-z ]+$/.test(w) && lv >= 1 && lv <= TURN_MAX && drawn(e) && drawn(WordBook.art[w]) && (!/^x/.test(id) || { 2: 'two', 3: 'three' }[id[1]] + ' times' === w), id + ' 말과 그림');
  // 단계마다: 보기 셋은 그 단계의 카드로 되어 있고, 새 카드가 하나는 들어 있다. 단계마다 새로 배우는 것이 있다
  ok(TURN_STEPS.length === TURN_MAX + 1 && T.plan.length === 8 && T.plan.filter(k => k === 'trick').length === 2, '단계와 차례'); const lvOf = c => ({ who: () => TURN_WHO.find(x => x[0] === c.id)[2], do: () => TURN_DO.find(x => x[0] === c.id)[2], like: () => TURN_LIKE.find(x => x[0] === c.id)[2], how: () => TURN_HOW.find(x => x[0] === c.id)[3] })[c.k]();
  TURN_STEPS.slice(1).forEach(([demo, tail, many], i) => { const lv = i + 1; ok(demo.length === 3 && new Set(demo).size === 3 && tail.split(' ').every(t => ['like', 'how'].includes(t)), lv + '단계'); for (const s of demo) { const C = turnCards(s); ok(C.length === 3 && C.every(c => lvOf(c) <= lv) && drawn(turnArt(C)), lv + '단계의 보기 ' + s); } ok(turnCards(demo[0]).some(c => lvOf(c) === lv) || many && lv === TURN_MAX, lv + '단계의 첫 보기에 새 낱말'); });
  // 모든 카드를 모든 방법으로 이어 본다
  const seen = new Set(); for (const w of TURN_WHO) for (const d of TURN_DO) for (const x of [null, ...TURN_LIKE, ...TURN_HOW]) {
    const like = TURN_LIKE.includes(x), how = TURN_HOW.includes(x), C = turnCards([w[0], d[0], ...(x ? [x[0]] : [])].join('.')), s = turnLine(C), many = w[3].includes(' '), A = turnAct(C); ok(!seen.has(s), '같은 말 ' + s); seen.add(s); if (how && /^x/.test(x[0]) && !d[4]) continue;
    ok(s === `${w[1]}, ${d[1]}${like ? many ? ` like ${x[0]}s` : ` like ${x[3]} ${x[0]}` : how ? ' ' + x[1] : ''}!`, '문장 ' + s); const who = w[0] === 'all' ? 'everyone' : w[1], rest = s.slice(w[1].length + 2, -1); ok(turnAsk(C) === `Can ${who} ${rest}?` && turnYes(C) === `Yes! ${X.bigFirst(who)} can ${rest}!`, '물음과 대답 ' + turnAsk(C)); ok(s.length <= 36 && drawn(turnArt(C)), '너무 긴 말 ' + s);
    ok(A.cast.join(' ') === w[3] && A.hat === (like ? x[0] : '') && A.id === d[0] && A.count === (how && /^x/.test(x[0]) ? +x[0][1] : 0), s + ' 할 일'); const [[id, n]] = A.seq, sec = Moves.total(A.seq) / A.sp, B = Moves.beats(A.seq); ok(Moves.has(id) && (!A.count || n === A.count) && B.length >= n && B.every((b, i) => b.t > 0 && b.t < Moves.total(A.seq) && (!i || b.t > B[i - 1].t)), s + ' 박자'); ok(sec > .9 && sec < (A.sp < 1 ? 7 : 5.2), s + ' 걸리는 시간 ' + sec.toFixed(1));
    if (w[0] === 'dad') { snd = 0; Snd.act(id, 0); ok(snd > 0, s + ' 소리'); for (const loop of [false, true]) for (let t = 0; t < Moves.total([[id, 1]]) + .3; t += .07) { const p = Moves.pose(id, t, n, t, 0, 'flop', loop); ok([p.pitch, p.yaw, p.lean, p.hop, ...p.A.flat(), ...p.L.flat(), ...p.head, ...p.arm].every(Number.isFinite), s + ' 자세에 숫자가 아닌 값'); } }
  }
  ok(seen.size === TURN_WHO.length * TURN_DO.length * (1 + TURN_LIKE.length + TURN_HOW.length), '모두 이어 봄');
  // 흉내를 섞으면 그냥 할 때와 자세가 달라야 한다
  const far = (a, b) => { let d = 0; for (let t = .1; t < 1.4; t += .1) { const p = Moves.pose(a, t, 1, t, 0, 'flop'), q = Moves.pose(b, t, 1, t, 0, 'flop'), f = o => [o.pitch, o.yaw, o.lean, o.hop, ...o.A.flat(), ...o.L.flat(), ...o.head]; const P = f(p), Q = f(q); d = Math.max(d, ...P.map((v, i) => Math.abs(v - Q[i]))); } return d; }; for (const d of TURN_DO) for (const l of TURN_LIKE) ok(far(d[0], Moves.mix(d[0], l[0])) > .25, `${d[0]} + ${l[0]} 가 그냥 할 때와 같아 보임`);
});

part('「My Turn!」: 카드판에 답이 하나이고, 틀린 칸만 다시 고르고, 끝까지 가는지', () => {
  const { TurnRun, TURN_TUNE: T, TURN_WHO, TURN_DO, TURN_LIKE, TURN_HOW, TURN_STEPS, TURN_STARTS, TURN_MAX, turnCards, turnLine, rand, pick } = X, not = Object.fromEntries(TURN_DO.map(d => [d[0], d[3].split(' ')])), met = {}, starts = new Set();
  // 물음을 거꾸로 풀어서 골라야 할 카드를 알아낸다: 게임이 정한 답과 같아야 한다
  const read = s => { const m = s.match(/^Can (everyone|[A-Z]\w+(?: and [A-Z]\w+)?) (\w+)(?: like (?:an? )?(\w+)| (fast|slowly|two times|three times))?\?$/); if (!m) return null; const many = / and |everyone/.test(m[1]); return [m[1] === 'everyone' ? 'all' : TURN_WHO.find(w => w[1] === m[1])[0], TURN_DO.find(d => d[1] === m[2])[0], ...(m[3] ? [many ? m[3].replace(/s$/, '') : m[3]] : m[4] ? [TURN_HOW.find(h => h[1] === m[4])[0]] : [])].join('.'); };
  for (let lv = 1; lv <= TURN_MAX; lv++) for (let stage = 0; stage < 3; stage++) for (let g = 0; g < 60; g++) {
    const acc = [1, .7, .4, 0][g % 4], fresh = g % 8 < 4, known = g % 3 === 0, r = new TurnRun({ lv, stage, fresh, known: () => known }), at = lv + '단계 ', goals = new Set(), S = TURN_STEPS[lv]; let k = 0, first = 0, cards = 0, mixes = 0; ok(r.scored === 6 && r.n === 8 && r.state === 'play', at + '시작');
    while (r.state !== 'done' && k++ < 60) {
      const i = r.i, kind = T.plan[i]; let c = r.deal(); if (kind === 'free' && g % 2) c = r.deal(); /* 주사위로 카드 바꾸기 */ const key = at + `「${c.ask}」`; ok(c.kind === kind && r.i === i && !r.ready === c.pick.some(p => p < 0), key + ' 차례');
      ok(c.cols.length === (kind === 'do' || kind === 'trick' ? 2 : 3) && c.cols.every((L, j) => L.length === (kind === 'trick' && !j ? 2 : kind === 'end' && !j ? 1 : T.rows) && new Set(L.map(x => x.id)).size === L.length && L.every(x => x.k === L[0].k && x.t && x.say && drawn(x.e))), key + ' 카드의 수'); ok(['who', 'do', 'like', 'how', 'start'].indexOf(c.cols[0][0].k) === (kind === 'trick' ? 4 : 0) && c.cols[1][0].k === 'do', key + ' 칸의 차례');
      for (const L of c.cols) for (const x of L) { if (x.k !== 'start') { (met[lv] = met[lv] || new Set()).add(x.k + '.' + x.id); const src = { who: TURN_WHO, do: TURN_DO, like: TURN_LIKE, how: TURN_HOW }[x.k].find(y => y[0] === x.id); ok(src[x.k === 'how' ? 3 : 2] <= lv || kind === 'end' && x.id === 'all', key + ' 아직 안 배운 카드 ' + x.id); } else starts.add(x.id); if (x.k === 'do') for (const y of L) ok(x === y || !not[x.id].includes(y.id), key + ' 헷갈리는 카드 ' + x.id + '·' + y.id); }
      const like = c.cols[2] && c.cols[2][0].k === 'like', how = c.cols[2] && c.cols[2][0].k === 'how'; if (like) { const many = c.cols[0].map(w => w.cast.length > 1); ok(many.every(m => m === many[0]) && c.cols[2].every(x => x.en === (many[0] ? `like ${x.id}s` : `like ${TURN_LIKE.find(l => l[0] === x.id)[3]} ${x.id}`)), key + ' 하나와 여럿이 섞임'); } if (how) ok(c.cols[1].every(x => TURN_DO.find(d => d[0] === x.id)[4]), key + ' 셀 수 없는 몸짓');
      if (kind === 'mix' && !mixes++ && fresh) ok(turnLine(c.goal) === turnLine(turnCards(S[0][0])), key + ' 처음에는 시작 카드에서 본 말'); if (c.goal) { ok(c.goal.every((x, j) => c.cols[j].filter(y => y.id === x.id).length === 1), key + ' 답이 카드 가운데 하나'); ok(read(c.ask) === c.goal.map(x => x.id).join('.'), key + ' 물음과 답이 다름 ' + c.goal.map(x => x.id)); ok(!goals.has(c.ask), key + ' 한 판에 같은 말이 두 번'); goals.add(c.ask); ok(c.showAt === T.show[stage], key + ' 그림을 보여 줄 때'); } else ok(kind === 'trick' || c.ask.endsWith('!'), key);
      for (const L of c.cols) ok(L.every(x => x.pic === L[0].pic) && (L[0].pic || stage > 0 && known && !!c.goal && L[0].k !== 'who'), key + ' 그림을 감출 때가 아님');
      // 고르기: 맞게(acc) 또는 아무거나. 틀리면 틀린 칸만 다시
      let tries = 0; for (;;) {
        const want = c.cols.map((L, j) => c.lock[j] ? c.pick[j] : L.map((_, i) => i).filter(i => !c.off[j].includes(i) && (kind === 'trick' && !j ? (L[i].id !== 'coach') === (rand() < acc || tries > 0 || c.off[j].length > 0) : c.goal && rand() < acc ? L[i].id === c.goal[j].id : true)));
        want.forEach((w, j) => { if (c.lock[j]) { ok(r.choose(j, (c.pick[j] + 1) % c.cols[j].length) === null, key + ' 맞은 칸은 그대로'); return; } if (!w.length) w = c.cols[j].map((_, i) => i).filter(i => !c.off[j].includes(i)); for (const o of c.off[j]) ok(r.choose(j, o) === null, key + ' 치운 카드'); const n = pick(w); ok(r.choose(j, n) === c.cols[j][n], key + ' 고르기'); });
        ok(r.ready && r.cards.length === c.cols.length, key + ' 다 고름'); const C = r.cards, bad = c.goal ? c.goal.map((x, j) => x.id !== C[j].id ? j : -1).filter(j => j >= 0) : kind === 'trick' && C[0].id === 'coach' ? [0] : [], e = r.say(); tries++;
        ok(e.line === turnLine(C) && /^[A-Z].+!$/.test(e.line) && !/ {2}|,,/.test(e.line), key + ' 외친 말 ' + e.line); ok(e.ok === !bad.length && e.wrong.join() === bad.join() && e.first === (tries === 1), key + ' 틀린 칸 ' + bad + ' / ' + e.wrong);
        if (e.ok) { if (tries === 1 && (c.goal || kind === 'trick')) first++; if (e.fool) { cards++; ok(kind === 'trick' && !/^Coach says/.test(e.line) && e.act.cast.length === 3 && e.red === (cards > 1), key + ' 아빠의 카드'); } else ok(kind !== 'trick', key + ' 속임수'); break; }
        ok(/^(Not .+\. .+!|You said .+!)$/.test(e.not) && r.i === i && r.state === 'play', key + ' 바로잡는 말 ' + e.not); if (c.goal) ok(bad.every(j => e.not.includes('Not ' + (C[j].k === 'like' ? C[j].en.slice(5) : C[j].id === 'all' ? 'everyone' : C[j].say) + '. ')), key + ' 틀린 말이 들어 있어야 함 ' + e.not); c.cols.forEach((L, j) => ok(bad.includes(j) ? c.pick[j] === -1 && !c.lock[j] && c.off[j].length : c.lock[j] && c.pick[j] >= 0, key + ' 틀린 칸만 다시')); if (tries > 6) { ok(false, key + ' 끝나지 않음'); break; }
      }
      ok(r.i === i + 1 && r.marks[i] === (c.goal || kind === 'trick' ? tries === 1 ? 'ok' : 'again' : 'free'), key + ' 표시');
    }
    ok(r.state === 'done' && r.marks.length === 8 && r.nTry === 6 && r.nOk === first && r.dadCards === 2 && r.nTrick === 2, at + '한 판'); ok(r.stars() === (first >= T.stars[0] ? 3 : first >= T.stars[1] ? 2 : 1) && (acc < 1 || first === 6), at + `별 ${r.stars()} (한 번에 ${first})`); ok(r.said.length >= 6 && r.said.length <= 8 && new Set(r.said.map(s => s.en)).size === r.said.length && r.said.every(s => drawn(s.e)), at + '내가 한 말');
  }
  // 그 단계의 카드가 골고루 나오는지, 속임수의 첫말도 모두 나오는지
  for (let lv = 1; lv <= TURN_MAX; lv++) { const many = TURN_STEPS[lv][2], tail = TURN_STEPS[lv][1], need = [...TURN_WHO.filter(w => w[2] <= lv && (lv === TURN_MAX || w[3].includes(' ') === many)).map(w => 'who.' + w[0]), ...TURN_DO.filter(d => d[2] <= lv).map(d => 'do.' + d[0]), ...(tail.includes('like') ? TURN_LIKE.filter(l => l[2] <= lv).map(l => 'like.' + l[0]) : []), ...(tail.includes('how') ? TURN_HOW.map(h => 'how.' + h[0]) : [])]; for (const k of need) ok(met[lv].has(k), lv + '단계에서 안 나오는 카드 ' + k); }
  ok(starts.size === TURN_STARTS.length + 1, '속임수의 첫말 ' + [...starts]);
  // 어느 단계까지 열리는지
  const D = Store.d; Store.d = Store.fix({ turn: 'x' }); ok(X.turnLv() === 1, '처음에는 1단계'); Store.d.eng = 3; ok(X.turnLv() === 3, '어려운 단계는 더 열려 있다'); Store.d.turn = 99; ok(X.turnLv() === TURN_MAX, '끝 단계'); Store.d.turn = 1; Store.d.set.open = true; ok(X.turnLv() === TURN_MAX, '모두 열기'); ok(Store.fix({ turn: 2.7 }).turn === 2, '저장값'); Store.d = D;
});

part('화면 글씨: 한글이 없고, 쓰는 그림이 모두 있는지', () => {
  const src = path.join(__dirname, '..', 'src'), bare = t => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '$1').replace(/<!--[\s\S]*?-->/g, '');      // 설명글(주석)은 화면에 안 나오니 뺀다
  for (const f of fs.readdirSync(src)) bare(fs.readFileSync(path.join(src, f), 'utf8')).split('\n').forEach(t => ok(!HAN.test(t), `${f} 에 한글: ${t.trim().slice(0, 120)}`));
  ok(!HAN.test(fs.readFileSync(path.join(src, '..', 'manifest.webmanifest'), 'utf8')), 'manifest 에 한글');
  const look = (v, at) => { if (typeof v === 'string') { for (const t of v.split(' ')) if (/^#[a-z]+(-\w+)?$/.test(t) && !/^#[0-9a-f]{6}$/i.test(t)) ok(drawn(t), at + ' 없는 그림 ' + t); } else if (v && typeof v === 'object') for (const k in v) look(v[k], at + '.' + k); };
  for (const k of ['WORDS', 'OPPOSITES', 'FILLS', 'REPLIES', 'ORDERS', 'SILLY', 'SWIM_WORDS', 'COACH_WORDS', 'SEQS', 'STROKES', 'DIVE', 'ITEMS', 'FOULS', 'RIVALS', 'STORY', 'BEAN_SAYS', 'HOW', 'STAGES', 'SAY_PACKS', 'SAY_TRICKS', 'TURN_LIKE', 'TURN_HOW']) look(X[k], k);
});

part('저장: 망가진 값이 들어와도 버티는지', () => {
  const d0 = JSON.stringify(Store.defaults()); for (const v of [null, 5, 'x', [], { name: 7, xp: 'a', cap: -1, set: 3, words: { a: 1, b: { ok: 1, bad: 0 } }, medals: { 'town.free': 9, 'asia.fly': 1 }, best: { q: 'x' }, ch: 2.7, stage: 9, n: { ok: 'z' }, seen: null }, { eng: -3, engN: 2.7, engTop: 0 }, { eng: 99, engN: 'x', engTop: 77 }, { eng: 'x', stage: 'y' }, { eng: null, engTop: -1, stage: null }]) { const o = Store.fix(v && typeof v === 'object' ? v : {}); ok(typeof o.name === 'string' && Number.isFinite(o.xp) && o.set.sfx === true && Number.isFinite(o.n.ok) && o.eng >= X.ENG_TUNE.range[0] && o.eng <= X.ENG_TUNE.range[1] && Number.isInteger(o.engN) && o.engN >= 0 && Number.isInteger(o.engTop) && o.engTop >= 1 && o.engTop <= 5 && !('stage' in o) && Number.isInteger(o.ch) && !o.words.a, '저장값 고치기 ' + JSON.stringify(v)); }
  ok(JSON.stringify(Store.defaults()) === d0, '기본값이 바뀜'); const o = Store.fix({ name: '몽이', words: { dog: { ok: 2, bad: 1, ko: '개', e: '🐶', t: 5 } } }); ok(o.name === X.NO_NAME && JSON.stringify(o.words.dog) === '{"ok":2,"bad":1,"t":5}', '예전 판의 저장값에서 우리말 빼기'); ok(Store.fix({ name: '콩순' }).name === '콩순', '직접 지은 이름은 그대로');
});

part('레벨: 여는 차례와 보상', () => {
  ok(X.levelOf(0, X.needLv, 30).n === 1 && X.levelOf(1e9, X.needSk, 10).n === 10, '레벨 범위'); let p = 0; for (const M of MEETS) { ok(M.lv > p, M.id); p = M.lv; const a = X.meetPay(M, 1, ['free']), b = X.meetPay(M, 6, ['free']), c = X.meetPay(M, 0, ['free']); ok(a.xp > b.xp && b.xp > c.xp && c.xp > 0 && !c.sk.free, M.id + ' 점수'); }
  for (const c of CAPS) ok(/^#[0-9a-f]{6}$/i.test(c[1]) && c[3] >= 1, c[0]);
});

console.log(bad ? `\n${bad}가지 문제` : `\n모두 통과 (${n}가지)`); process.exit(bad ? 1 : 0);
