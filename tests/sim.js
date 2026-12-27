// 가짜 선수로 경기를 끝까지 돌려 본다. p = { acc 정답률, sec 평균 답하는 시간, sk 영법 레벨, dive 잠수 레벨, rude 심판을 무시할 확률 }
module.exports = X => {
  const { Race, MEET, TUNE, rnd, chance, pickRivals, clamp } = X;
  function run(meetId, legs, p, log) {
    const M = MEET[meetId] || null, r = new Race({ kind: M ? 'meet' : 'lesson', legs, dist: M ? M.dist : 50, meet: M, me: { name: 'Me', lv: typeof p.sk === 'function' ? p.sk : () => p.sk, dive: p.dive || 0 }, rivals: M ? pickRivals(M) : [], easy: p.easy || 0 });
    const think = () => clamp(p.sec * rnd(0.6, 1.5), 0.7, TUNE.limit), next = () => { n++; wait = think(); asked = 0; };
    let n = 0, wait = 0, asked = 0, hold = 1.5, useAt = 2; const cnt = {};
    r.start(); r.react(rnd(0.2, 0.8)); next();
    for (let i = 0; i < 60 * 400 && !(r.state === 'end' && r.endT > 1); i++) {
      r.step(1 / 60); const m = r.me;
      for (const e of r.ev) { const k = e.type + (e.s ? e.s.me ? ':me' : ':ai' : ''); cnt[k] = (cnt[k] || 0) + 1; if (e.type === 'card') cnt[(e.red ? 'red' : 'yellow') + (e.s.me ? ':me' : ':ai')] = (cnt[(e.red ? 'red' : 'yellow') + (e.s.me ? ':me' : ':ai')] || 0) + 1; if (log) log(r, e); } r.ev.length = 0;
      if (r.state !== 'swim') continue;
      if (hold > 0) { hold -= 1 / 60; if (hold <= 0) next(); continue; }
      asked += 1 / 60;
      if (asked >= wait) { const ok = chance(m.st === 'sink' ? Math.max(0.8, p.acc) : p.acc), q = { item: n % TUNE.itemEvery === 0 }; r.answer(ok, asked, q); hold = ok ? 1.0 : 2.0; }
      if (m.items.length && (useAt -= 1 / 60) <= 0) { const k = m.items[0], atk = X.ITEMS[k].atk; if (!atk || r.ref.go || chance(p.rude || 0)) { r.useItem(m, 0); useAt = 1.2; } }
      if (p.dive && m.incoming > 0 && m.incoming < 1.2 && !m.dive && chance(0.05)) r.toggleDive();
    }
    const R = r.result(); return { rank: R.find(x => x.s.me).rank, time: r.t, r, cnt, res: R };
  }
  return run;
};
