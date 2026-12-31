// 검사용 로봇: 답을 알고 헤엄친다(wrong 에 적힌 번째 문제는 일부러 틀린다)
import { Gate, Pick, Collect, Build, Strokes } from './segs.js';
export function botStep(run, wrong = [], think = 2) {
  const s = run.sw, c = run.cur, to = l => { if (l != null && s.lane !== l) run.input(l < s.lane ? 'left' : 'right'); }, bad = wrong.includes(run.asked);
  if (run.phase !== 'go' || !c) return;
  if (c instanceof Gate) { if (c.t > think) { const l = bad ? (c.ok + 1) % 3 : c.ok; to(l); if (s.lane === l && c.t > think + 1) run.input('tap'); return; } }
  if (c instanceof Pick) { if (c.t > think) { to(bad ? (c.ok + 1) % 3 : c.ok); run.act ??= run.t; if (run.act < c.from) run.act = run.t; } return; }
  if (c instanceof Collect) { const n = c.rows.filter(i => !i.done && !i.kill && i.z < s.z - .5).sort((a, b) => b.z - a.z), z = n[0]?.z, row = n.filter(i => i.z === z), g = row.find(i => (c.got[i.code] || 0) < (c.q.want[i.code] || 0)); const free = [0, 1, 2].find(l => !row.some(i => i.lane === l)); if (z !== undefined) to(bad ? row.find(i => !c.q.want[i.code])?.lane : g ? g.lane : free); return; }
  if (c instanceof Build) { const q = c.R[0]; if (q) { const l = q.u.findIndex(b => b.text === q.w); to(bad ? (l + 1) % 3 : l); if (!(run.act >= c.from)) run.act = run.t; } return; }
  if (c instanceof Strokes) { if (!c.did && c.t > c.T - .2) run.input(bad ? 'tap' : c.c.k); return; }
  const o = run.field.L.filter(i => !i.K.get && !i.K.use && !i.hit && s.z - i.z > 0 && s.z - i.z < 9);
  for (const i of o) { if (i.k === 'hurdle') { if (s.z - i.z < 3.4) run.input('dive'); continue; } if (Math.abs(i.x - s.x) < .9) { const free = [0, 1, 2].filter(l => !run.field.L.some(j => !j.K.get && !j.K.use && !j.hit && Math.abs(j.z - i.z) < 3.5 && Math.abs(j.x - (l - 1) * 1.5) < .8)); if (free.length) to(free.sort((a, b) => Math.abs(a - s.lane) - Math.abs(b - s.lane))[0]); else if (s.z - i.z < 3.6) run.input('up'); } }
}
