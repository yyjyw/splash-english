// 놀아 보기 검사: 로봇이 단계를 끝까지 헤엄친다. node tests/play.js [몇 번째 몫] [몫의 수] [단계만 골라서 6,10]  (몫을 나누어 함께 돌리면 빠르다)
// 단계 10개 × 메달 3개 = 30판. 어떤 판은 다 맞히고, 어떤 판은 틀리고, 어떤 판은 많이 틀려 가라앉는다
const K = require('./kit.js'), me = +process.argv[2] || 0, n = +process.argv[3] || 1;
(async () => {
  const only = process.argv[4] ? process.argv[4].split(',').map(Number) : null, k = await K.open(), NS = 60, id = s => Math.ceil(s / 10) + '-' + ((s - 1) % 10 + 1), all = Object.fromEntries(Array.from({ length: NS }, (_, i) => [id(i + 1), [1, 1, 1]])), T = []; for (let t = 0; t < 3; t++) for (let s = 1; s <= NS; s++) T.push([s, t]); const p = await k.page({ w: 390, h: 844, save: K.save({ stars: all, story: { level: 2, pro: 1, ...Object.fromEntries(Array.from({ length: NS }, (_, i) => ['i' + (i + 1), 1])), o5: 1, o10: 1, o13: 1, o15: 1, o20: 1, rc: 1, o23: 1, o30: 1, bc: 1, o33: 1, o40: 1, o45: 1, o50: 1, cc: 1, o56: 1, o60: 1, wc: 1, fc: 1 } }) }), rows = [];
  for (const [i, [s, t]] of T.entries()) {
    if (only ? !only.includes(s) : i % n !== me) continue; const e0 = k.errs.length, wrong = (i + t) % 5 === 1 ? 'some' : (i + t) % 5 === 3 ? 'many' : 'none', lv = [1.4, 2.6, 4][(s + t) % 3]; await p.evaluate(([s, t, lv]) => { SE.S.lv = lv; window.done1 = 0; SE.swim(s, t).then(() => { window.done1 = 1; }); }, [s, t, lv]); await K.settle(p, 'window.done1 && SE.run && SE.scene === SE.run');
    // 장면을 보는 문제는 화면이 바뀌는 동안(진짜 시간) 기다려 주며 잘게 나누어 돌린다
    const r = await p.evaluate(async w => {
      const run = SE.run, W = w === 'none' ? [] : w === 'some' ? [2, 5] : [1, 2, 3, 4, 5, 6], nap = ms => new Promise(r => setTimeout(r, ms)); let low = 9, sunk = 0, nan = 0, sec = 0;
      while (run.phase !== 'end' && sec < 330) { const c = run.cur, still = run.phase === 'watch' || c?.go && !c.seen && c.wait <= 0; sec += SE.sim(still ? .5 : 5, { bot: 1, wrong: W, until: () => { low = Math.min(low, run.air); if (run.phase === 'sink') sunk = 1; if (!isFinite(run.sw.x + run.sw.y + run.sw.z)) nan = 1; const k = run.cur; return run.phase === 'end' || run.phase === 'watch' && !still || k?.go && !k.seen && k.wait <= 0 && !still; } }); await nap(still ? 25 : 0); }
      const L = run.log.filter(l => !l.retry && !l.call), C = run.log.filter(l => l.call); return { sec, end: run.phase === 'end', q: L.length, ok: L.filter(l => l.ok).length, call: C.length, cok: C.filter(l => l.ok).length, low, sunk, nan, shells: run.shells, rank: run.race?.rank || 0, far: Math.round(-run.sw.z) };
    }, wrong);
    await p.evaluate(() => SE.sim(.2)); await K.settle(p, "SE.scr.has('result')"); const st = await p.evaluate(id => SE.S.stars[id], id(s)); rows.push([s, t, wrong, r, st]); const err = k.errs.length > e0;
    console.log(`${id(s).padEnd(4)} ${['동', '은', '금'][t]} ${wrong.padEnd(4)} ${r.sec.toFixed(0).padStart(4)}초 ${String(r.far).padStart(4)}m 문제 ${r.ok}/${r.q} 외침 ${r.cok}/${r.call} 공기 ${r.low} ${r.sunk ? '가라앉음 ' : ''}조개 ${r.shells} ${r.rank ? r.rank + '등 ' : ''} 별 ${st}${err ? '  오류!' : ''}`);
    if (!r.end) k.ok(0, `${id(s)} 끝까지 가지 못함`); if (r.nan) k.ok(0, `${id(s)} 자리가 숫자가 아님`); if (r.q < 5) k.ok(0, `${id(s)} 문제가 적다 ${r.q}`); if (r.end && (r.sec < 50 || r.sec > 230)) k.ok(0, `${id(s)} 시간이 이상하다 ${r.sec}`); if (wrong === 'many' && !r.sunk) k.ok(0, `${id(s)} 많이 틀렸는데 가라앉지 않음`); if (wrong === 'none' && !r.rank && st[t] !== 3) k.ok(0, `${id(s)} 다 맞혔는데 별 ${st[t]}`); if (err) k.ok(0, `${id(s)} 오류`);
  }
  const miss = await p.evaluate(() => [...SE.audio.miss]); k.ok(!miss.length, '묶음에 없는 말 ' + miss.length + ' ' + miss.slice(0, 12).join(' / ')); k.ok(rows.length > 0, rows.length + '판'); await k.end();
})().catch(e => { console.error(e); process.exit(1); });
