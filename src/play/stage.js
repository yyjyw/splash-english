// 단계 한 판 짜기: 과정(course.js)의 짜임 글자를 진짜 토막들로 바꾼다
import { STAGES, byId, calls, rules, strokes, choose, pool } from '../english/course.js';
import { attacks } from '../english/w1b.js';
import { S, level, due } from '../core/save.js';
import { CFG } from '../config.js';
import { Gate, Pick, Collect, Build, Spell, spellable, Watch, Calls, Strokes, Play, Finish, shuffle } from './segs.js';
import { Rule } from './race.js';
export const SEG = { G: Gate, P: Pick, C: Collect, B: Build, W: Watch };
const make = (q, o) => new SEG[q.k](q, o);
const addSpell = (L, lv) => { const gi = L.map((g, i) => g instanceof Gate && !g.o.back && spellable(g.q) ? i : -1).filter(i => i >= 0), i = gi[Math.max(0, gi.length - 2)]; if (i != null) L.splice(Math.min(L.length, i + 3), 0, new Spell(L[i].q, { lv })); };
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
  });
  // 철자: 이 판에서 이미 답한 낱말 하나를, 두 토막 뒤에 글자로 다시 써 본다(시합 판은 빼고)
  if (!st.race) addSpell(L, lv);
  L.push(new Finish()); return L;
}
// 틀린 문제만 모아 다시 푸는 판
export function buildFix() { const ids = due().slice(0, 8), L = []; ids.forEach((id, i) => { if (i % 3 === 0) L.push(new Play(['line', 'weave', 'ducks'][i / 3 % 3])); const q = byId[id]; if (q) L.push(make(q, { back: 1 })); }); L.push(new Finish()); return L; }
// 오늘의 헤엄: 이미 깬 단계들의 문제를 고루 섞은 열 문제. 틀렸던 것과 오래 안 본 것이 먼저 나온다
export function buildDaily(bank) { const lv = level(), used = new Set(), old = due().filter(id => byId[id]).slice(0, 3), kp = shuffle(pool(calls, lv)); S.seen.$++; let n = 0, oi = 0; const L = 'line Q Q hop Q weave Q K Q ramp Q Q ducks Q Q under Q'.split(' ').map(t => { if (t === 'Q') { if (++n % 3 === 0 && old[oi]) return make(byId[old[oi++]], { back: 1 }); const q = choose(bank, 'any', lv, used, S.seen); S.seen[q.id] = S.seen.$; return make(q); } return t === 'K' ? new Calls([kp[0], kp[1 % kp.length]]) : new Play(t); }); addSpell(L, lv); L.push(new Finish()); return L; }
// 이 판에 필요한 것: 목소리 묶음, 등장인물, 그림
export function needs(L) { const pk = new Set(['common']), who = new Set(), pic = new Set(); for (const s of L) { const q = s.q; if (q && q.id) { pk.add(q.id.split('/')[0]); if (q.by && q.by !== 'coach') who.add(q.by); if (q.fby && q.fby !== 'coach') who.add(q.fby); for (const w of q.who || []) { who.add(w.c); if (w.hold) pic.add(w.hold); } if (q.pic || q.k === 'C') for (const c of Object.keys(q.names)) pic.add(c); if (q.k === 'W') ['dad', 'bean', 'miso', 'max', 'flap', 'pip', 'ollie'].forEach(n => who.add(n)); } if (s instanceof Rule) who.add('flap'); } return { pk: [...pk], who: [...who], pic: [...pic] }; }
export { STAGES };
