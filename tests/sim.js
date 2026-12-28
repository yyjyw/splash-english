// 가짜 선수로 경기를 끝까지 돌려 본다. p = { acc 정답률, sec 평균 답하는 시간, sk 영법 레벨, dive 잠수 레벨, rude 심판을 무시할 확률 }
// acc·sec 대신 { a 진짜 영어 실력(1~5), read 글자 하나를 읽는 시간(초) }를 주면, 게임이 내는 문제를 실제로 받아 읽고 푼다. 문제의 난이도는 게임에서처럼 답에 따라 저절로 바뀐다(Store.d 가 있어야 한다)
module.exports = X => {
  const { Race, MEET, TUNE, Quiz, Store, rnd, chance, pickRivals, clamp } = X;
  const chars = q => (q.ear ? q.say : (q.txt || '') + (q.ask || '')).length + q.opts.reduce((a, o) => a + (o.t || '').length, 0) * (q.longOpt ? .8 : .5);
  // 실력이 a 인 아이가 문제 q 를 맞히는지. 같은 난이도라도 문제마다 조금씩 쉽거나 어렵다
  run.knows = (a, q) => chance(Quiz.hope(a, (q.rescue ? 1 : q.tier + (q.item ? .5 : 0)) + rnd(-.8, .8), q.opts.length));
  function run(meetId, legs, p, log) {
    const M = MEET[meetId] || null, r = new Race({ kind: M ? 'meet' : 'lesson', legs, dist: M ? M.dist : 50, meet: M, me: { name: 'Me', lv: typeof p.sk === 'function' ? p.sk : () => p.sk, dive: p.dive || 0 }, rivals: M ? pickRivals(M) : [], easy: p.easy || 0 });
    let n = 0, wait = 0, asked = 0, hold = 1.5, useAt = 2, Q = null; const cnt = { q: 0, ok: 0 };
    const next = () => { n++; asked = 0; if (!p.a) { wait = clamp(p.sec * rnd(0.6, 1.5), 0.7, TUNE.limit); return; } const sink = r.me.st === 'sink'; Q = Quiz.make({ tier: Store.d.eng, kind: sink ? 'rescue' : M && n % TUNE.itemEvery === 0 ? 'item' : 'normal', world: !!M && M.who !== 'town', lesson: !M }); wait = (1.2 + chars(Q) * p.read) * rnd(.7, 1.45); };
    r.start(); r.react(rnd(0.2, 0.8)); next();
    for (let i = 0; i < 60 * 400 && !(r.state === 'end' && r.endT > 1); i++) {
      r.step(1 / 60); const m = r.me;
      for (const e of r.ev) { const k = e.type + (e.s ? e.s.me ? ':me' : ':ai' : ''); cnt[k] = (cnt[k] || 0) + 1; if (e.type === 'card') cnt[(e.red ? 'red' : 'yellow') + (e.s.me ? ':me' : ':ai')] = (cnt[(e.red ? 'red' : 'yellow') + (e.s.me ? ':me' : ':ai')] || 0) + 1; if (log) log(r, e); } r.ev.length = 0;
      if (r.state !== 'swim') continue;
      if (hold > 0) { hold -= 1 / 60; if (hold <= 0) next(); continue; }
      asked += 1 / 60;
      if (asked >= wait) { const ok = p.a ? run.knows(p.a, Q) : chance(m.st === 'sink' ? Math.max(0.8, p.acc) : p.acc), q = p.a ? Q : { item: n % TUNE.itemEvery === 0 }; r.answer(ok, p.a ? Math.max(.95, asked - Quiz.readTime(Q)) : asked, q); if (p.a) Quiz.record(Q, ok); cnt.q++; cnt.ok += ok; hold = ok ? 1.0 : 2.0; }
      if (m.items.length && (useAt -= 1 / 60) <= 0) { const k = m.items[0], atk = X.ITEMS[k].atk; if (!atk || r.ref.go || chance(p.rude || 0)) { r.useItem(m, 0); useAt = 1.2; } }
      if (p.dive && m.incoming > 0 && m.incoming < 1.2 && !m.dive && chance(0.05)) r.toggleDive();
    }
    const R = r.result(); return { rank: R.find(x => x.s.me).rank, time: r.t, r, cnt, res: R };
  }
  return run;
};
