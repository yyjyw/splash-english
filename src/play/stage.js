// 단계 한 판 짜기: 과정(course.js)의 짜임 글자를 진짜 토막들로 바꾼다
import { STAGES, byId, calls, rules, strokes, choose, pool } from '../english/course.js';
import { attacks } from '../english/w1b.js';
import { S, level, due } from '../core/save.js';
import { CFG } from '../config.js';
import { Gate, Pick, Collect, Build, Watch, Calls, Strokes, Play, Finish, shuffle } from './segs.js';
import { Rule } from './race.js';
export const SEG = { G: Gate, P: Pick, C: Collect, B: Build, W: Watch };
const make = (q, o) => new SEG[q.k](q, o);
export function build(st, tier = 0) {
  const lv = Math.min(5, level() + CFG.medal[tier]), used = new Set(), T = st.plan.split(/\s+/), old = due().filter(id => byId[id] && !id.startsWith(st.id + '/') && byId[id].k === 'G').slice(0, 1), gs = T.map((t, i) => [t, i]).filter(([t]) => t === 'G').map(([, i]) => i), back = old.length ? gs[Math.floor(gs.length * .6)] : -1; S.seen.$++; const kp = shuffle(pool(calls, lv)), ru = shuffle(pool(rules, lv)); let ki = 0;
  const L = T.map((t, i) => {
    if (i === back) return make(byId[old[0]], { back: 1 });
    if (SEG[t]) { const q = choose(st.bank, t, lv, used, S.seen); S.seen[q.id] = S.seen.$; return make(q); }
    if (t === 'K') { const a = Array.from({ length: 2 + (lv > 2.4 ? 1 : 0) }, () => kp[ki++ % kp.length]); return new Calls(a); }
    if (t === 'X') return new Calls(shuffle(pool(attacks, lv)).slice(0, 2));
    if (t[0] === 'S') { const n = +t[1]; return new Strokes((st.strokes || strokes)[n], { show: [6, 3, 0][n], last: n === 2 }); }
    if (t[0] === 'R') return new Rule(ru[+t[1] % ru.length]);
    return new Play(t);
  }); L.push(new Finish()); return L;
}
// 틀린 문제만 모아 다시 푸는 판
export function buildFix() { const ids = due().slice(0, 8), L = []; ids.forEach((id, i) => { if (i % 3 === 0) L.push(new Play(['line', 'weave', 'ducks'][i / 3 % 3])); const q = byId[id]; if (q) L.push(make(q, { back: 1 })); }); L.push(new Finish()); return L; }
// 이 판에 필요한 것: 목소리 묶음, 등장인물, 그림
export function needs(L) { const pk = new Set(['common']), who = new Set(), pic = new Set(); for (const s of L) { const q = s.q; if (q && q.id) { pk.add(q.id.split('/')[0]); if (q.by && q.by !== 'coach') who.add(q.by); if (q.fby && q.fby !== 'coach') who.add(q.fby); for (const w of q.who || []) { who.add(w.c); if (w.hold) pic.add(w.hold); } if (q.pic || q.k === 'C') for (const c of Object.keys(q.names)) pic.add(c); if (q.k === 'W') ['dad', 'bean', 'miso', 'max', 'flap', 'pip', 'ollie'].forEach(n => who.add(n)); } if (s instanceof Rule) who.add('flap'); } return { pk: [...pk], who: [...who], pic: [...pic] }; }
export { STAGES };
