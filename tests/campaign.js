// 이야기를 처음부터 끝까지 해 본다: 아이가 몇 번 놀아야 세계 챔피언이 되는지, 대회마다 몇 번 도전해야 하는지.   사용: node campaign.js [판수] [서툰|보통|잘하는]
const X = require('./load.js')(), run = require('./sim.js')(X), { Store, STORY, STROKES, STROKE_IDS, MEET, MEDLEY, REWARD, DIVE, heroLv, skillLv, isOpen, meetPay, chance, rnd } = X;
// a 진짜 영어 실력(1~5), read 글자 하나를 읽는 시간(초). 셋 다 Easy 에서 시작하고, 난이도는 답에 따라 저절로 움직인다
const KIDS = { '서툰 아이 (실력 1)': { a: 1, read: .2 }, '보통 아이 (실력 2.5)': { a: 2.5, read: .15 }, '잘하는 아이 (실력 4.5)': { a: 4.5, read: .1 } };
function play(kid) {
  Store.d = Store.defaults(); const d = Store.d, log = { lessons: 0, tries: {}, sec: 0, lv: {}, sk: {}, eng: {}, q: 0, ok: 0 }, lv = s => skillLv(s).n;
  const pay = (xp, sk) => { d.xp += xp; for (const k in sk) d[k] += sk[k]; };
  const lesson = id => { log.lessons++; if (id === 'dive') { const n = chance(.75) ? 3 : chance(.7) ? 2 : 1; pay(REWARD.lesson.xp[n - 1], { dive: REWARD.lesson.sk[n - 1] }); log.sec += 45; return; } const r = run('', [id], Object.assign({ sk: lv }, kid)).r, n = r.stars(); pay(REWARD.lesson.xp[n - 1], { [id]: REWARD.lesson.sk[n - 1] }); log.sec += r.t; log.q += r.nQ; log.ok += r.nOk; };
  const train = () => { const L = STROKE_IDS.filter(s => isOpen(STROKES[s].lv)).map(id => ({ id, v: d[id] })); if (isOpen(DIVE.lv)) L.push({ id: 'dive', v: d.dive + 50 }); return L.sort((a, b) => a.v - b.v)[0].id; };
  for (const S of STORY) {
    while (S.lv && !isOpen(S.lv)) lesson(train());
    if (S.go) {
      if (S.go[0] !== 'meet') lesson(S.go[0] === 'dive' ? 'dive' : S.go[1]);
      else for (let t = 1; ; t++) { const M = MEET[S.go[1]], legs = M.medley ? MEDLEY : [STROKE_IDS.slice().sort((a, b) => d[b] - d[a])[0]]; if (t === 1) { log.lv[M.id] = heroLv().n; log.sk[M.id] = lv(legs[0]); log.eng[M.id] = d.eng; } const o = run(M.id, legs, Object.assign({ sk: lv, dive: d.dive ? lv('dive') : 0, easy: d.lose[M.id] }, kid)); log.sec += o.time; log.q += o.r.nQ; log.ok += o.r.nOk; const P = meetPay(M, o.rank, legs); pay(P.xp, P.sk); if (o.rank && o.rank <= (S.first ? 1 : 3) || t >= 30) { log.tries[M.id] = t; break; } if (o.rank) d.lose[M.id] = (d.lose[M.id] || 0) + 1; lesson(train()); }
    }
    d.xp += S.xp || 0;
  }
  log.end = heroLv().n; return log;
}
module.exports = { play, KIDS, X };
if (require.main === module) {
  X.Rand.seed(3); const N = +process.argv[2] || 40, only = process.argv[3];
  for (const name in KIDS) { if (only && !name.startsWith(only)) continue; const R = Array.from({ length: N }, () => play(KIDS[name])), av = f => (R.reduce((a, r) => a + f(r), 0) / N).toFixed(1); console.log(name, '| 수업', av(r => r.lessons), '번 | 노는 시간', av(r => r.sec / 60), '분(이야기·결과 화면 빼고) | 도전', ['town', 'korea', 'asia', 'world', 'final'].map(m => `${m} ${av(r => r.tries[m])}번(Lv${av(r => r.lv[m])}, 영법 ${av(r => r.sk[m])}, 영어 ${av(r => r.eng[m])})`).join('  '), '| 마지막 Lv', av(r => r.end), '| 푼 문제', av(r => r.q), '맞힘', av(r => r.ok / r.q * 100) + '%'); }
}
