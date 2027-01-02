// 단계 한 판 짜기: 과정(course.js)의 짜임 글자를 진짜 토막들로 바꾼다
import { STAGES, byId, calls, rules, strokes, choose, pool } from '../english/course.js';
import { attacks } from '../english/w1b.js';
import { S, level, due, wrongs, steps, form, seenBefore } from '../core/save.js';
import { CFG } from '../config.js';
import { Gate, Pick, Collect, Build, Spell, spellable, Recall, Watch, Calls, Strokes, Play, Finish, shuffle, pick } from './segs.js';
import { Rule } from './race.js';
import { tail } from './words.js';
const NEW = ['drift', 'crabs', 'slide', 'combo', 'dolphins'];   // 월드 2 · 3 · 4 · 5 · 6 에서 처음 나오는 장애물
export const SEG = { G: Gate, P: Pick, C: Collect, B: Build, W: Watch };
const make = (q, o) => new SEG[q.k](q, o);
// 며칠 만에 다시 묻는 문제. 틀렸던 것은 먼저 그대로 묻고, 그다음부터는 듣고 만들기 → 철자 → 그대로 → … 로 묻는 법을 바꾼다. 고르기만 해서는 말로 나오지 않으니까
export function review(id, lv = level(), plain = false) {
  const q = byId[id], k = form(id) % 3, max = lv < 1.8 ? 4 : lv < 3 ? 5 : 6, o = { back: steps(id) ? 1 : 0, max, lv }; if (plain) return make(q, o); const re = k && tail(q, max), sp = k && spellable(q); return k === 1 && re || k === 2 && re && !sp ? new Recall(q, o) : sp ? new Spell(q, o) : make(q, o);
}
// 되풀이 문제를 판 전체에 고르게 끼운다. 처음 하는 단계는 답 카드 자리의 절반까지만 바꿔 넣고, 이미 깬 단계는 어느 자리든 바꾼다. 판이 길어지지 않게 더하는 것은 하나까지
function weave(L, ids, lv, any, plain) {
  const at = L.map((s, i) => s.q?.id ? i : -1).filter(i => i >= 0), free = at.slice(1).filter(i => any || L[i] instanceof Gate && !(L[i] instanceof Watch)); let swap = any ? 9 : Math.floor((free.length + 1) * .5), add = 1; const out = L.slice(), ins = [];
  ids.forEach((id, n) => { const p = at[Math.min(at.length - 1, Math.max(1, Math.round((n + 1) * at.length / (ids.length + 1))))], k = free.sort((a, b) => Math.abs(a - p) - Math.abs(b - p))[0]; if (swap > 0 && k !== undefined) { free.shift(); swap--; out[k] = review(id, lv, plain); } else if (add-- > 0) ins.push([p, review(id, lv, plain)]); });
  ins.forEach(([p, s]) => out.splice(p, 0, s)); return out;
}
const addSpell = (L, lv) => { if (L.some(s => s instanceof Spell)) return; const gi = L.map((g, i) => g instanceof Gate && !g.o.back && spellable(g.q) ? i : -1).filter(i => i >= 0), i = gi[Math.max(0, gi.length - 2)]; if (i != null) L.splice(Math.min(L.length, i + 3), 0, new Spell(L[i].q, { lv })); };
export function build(st, tier = 0) {
  const lv = Math.min(5, level() + CFG.medal[tier]), used = new Set(), T = st.plan.split(/\s+/), kp = shuffle(pool(calls, lv)), ru = shuffle(pool(rules, lv)); S.seen.$++; let ki = 0;
  // 다시 볼 것: 처음 하는 단계는 둘, 이미 깬 단계를 또 하면 넷, 시합과 영법 배우기는 하나
  const old = (S.stars[st.id] || []).some(v => v > 0), again = st.race || st.learn ? 1 : old ? 4 : 2, ids = due(again, id => byId[id] && (!st.race || byId[id].k === 'G')); ids.forEach(id => used.add(id)); const up = Math.min(level() > 3.6 ? 5 : 4.1, lv + CFG.stretch * Math.min(1, ids.length / 2));   // 금메달 판이라도 아주 어려운 문장은 그만큼 읽는 아이에게만
  // 이 월드에서 새로 나온 장애물 하나는 꼭, 은·금 판에서는 앞 월드 것까지 둘
  const plays = T.map((t, i) => /^(line|weave|hop|under|ramp|ducks)$/.test(t) ? i : -1).filter(i => i >= 0), swap = {}, seenIt = NEW.slice(0, st.w - 1); if (!st.race && seenIt.length) { const at = plays.slice(1); swap[at[(st.i + tier) % at.length]] = seenIt[seenIt.length - 1]; if (tier && at.length > 1) swap[at[(st.i + tier + 1) % at.length]] = pick(seenIt.length > 1 ? seenIt.slice(0, -1) : ['line', 'weave', 'ducks']); }
  const hide = S.ducks[st.id]?.[tier] ? -1 : plays[Math.max(1, plays.length - 1 - st.i % 2)];
  let qn = 0; const last = T.filter(t => SEG[t]).length, first = !old;
  let L = T.map((t, i) => {
    if (SEG[t] && !qn && st.n === 1 && !S.runs) { qn++; const q = st.bank.find(q => q.pic && q.d === 1); used.add(q.id); return make(q); }   // 맨 처음 만나는 문제는 그림 카드
    if (SEG[t]) { const q = choose(st.bank, t, ++qn === last && first ? Math.max(1, lv - .8) : up, used, S.seen); return make(q); }   // 처음 하는 단계의 마지막 문제는 쉬운 것으로: 기분 좋게 끝난다
    if (t === 'K') { const a = Array.from({ length: 2 + (lv > 2.4 ? 1 : 0) }, () => kp[ki++ % kp.length]); return new Calls(a); }
    if (t === 'X') return new Calls(shuffle(pool(attacks, lv)).slice(0, 2));
    if (t[0] === 'S') { const n = +t[1]; return new Strokes((st.strokes || strokes)[n], { show: [6, 3, 0][n], last: n === 2 }); }
    if (t[0] === 'R') return new Rule(ru[+t[1] % ru.length]);
    return new Play(swap[i] || t, { hard: tier, duck: i === hide ? tier + 1 : 0 });
  });
  L = weave(L, ids, level(), old && !st.race && !st.learn, st.race); mark(L);
  // 철자: 이 판에서 이미 답한 낱말 하나를, 두 토막 뒤에 글자로 다시 써 본다(시합 판은 빼고)
  if (!st.race) addSpell(L, lv);
  L.push(new Finish()); return L;
}
const mark = L => { for (const s of L) if (s.q?.id) S.seen[s.q.id] = S.seen.$; };
// 틀린 문제만 모아 다시 푸는 판
export function buildFix() { const ids = wrongs().filter(id => byId[id]).slice(0, 8), L = []; ids.forEach((id, i) => { if (i % 3 === 0) L.push(new Play(['line', 'weave', 'ducks'][i / 3 % 3])); L.push(make(byId[id], { fix: 1 })); }); L.push(new Finish()); return L; }
// 오늘의 헤엄: 기억할 때가 된 문장이 먼저(열 문제 가운데 여덟까지), 나머지는 깬 단계에서 아직 안 나온 문제
const DAYS = ['line Q Q hop Q weave Q K Q ramp Q Q ducks Q Q under Q', 'weave Q Q ramp Q Q hop K Q Q under Q Q line Q Q', 'ducks Q Q line Q K Q under Q Q ramp Q Q weave Q Q', 'hop Q Q ducks Q Q ramp Q K Q weave Q Q under Q Q', 'ramp Q Q under Q Q ducks K Q Q hop Q Q weave Q Q'];
export function buildDaily(bank, o = {}) {
  const worlds = o.w || 1, kinds = NEW.slice(0, worlds - 1);
  const lv = level(), used = new Set(), old = due(8, id => byId[id]), kp = shuffle(pool(calls, lv)), fresh = bank.filter(q => !seenBefore(q.id)); old.forEach(id => used.add(id)); S.seen.$++; const up = Math.min(5, lv + CFG.stretch * Math.min(1, old.length / 2)); const Q = shuffle([...old.map(id => () => review(id, lv, o.race)), ...Array.from({ length: 10 - old.length }, () => () => make(choose(fresh.length > 12 ? fresh : bank, 'any', up, used, S.seen)))]);
  let pn = 0; const L = DAYS[(o.day || 0) % DAYS.length].split(' ').map(t => t === 'Q' ? Q.pop()() : t === 'K' ? o.race ? new Rule(pick(pool(rules, lv))) : new Calls([kp[0], kp[1 % kp.length]]) : new Play(++pn % 2 === 0 && kinds.length ? pick(kinds) : t)); mark(L); if (!o.race) addSpell(L, lv); L.push(new Finish()); return L;
}
// 이 판에 필요한 것: 목소리 묶음, 등장인물, 그림
export function needs(L) { const pk = new Set(['common']), who = new Set(), pic = new Set(); for (const s of L) { const q = s.q; if (q && q.id) { pk.add(q.id.split('/')[0]); if (q.by && q.by !== 'coach') who.add(q.by); if (q.fby && q.fby !== 'coach') who.add(q.fby); for (const w of q.who || []) { who.add(w.c); if (w.hold) pic.add(w.hold); } if (q.pic || q.k === 'C') for (const c of Object.keys(q.names)) pic.add(c); if (q.k === 'W') ['dad', 'bean', 'miso', 'max', 'flap', 'pip', 'ollie'].forEach(n => who.add(n)); } if (s instanceof Rule) who.add('flap'); } return { pk: [...pk], who: [...who], pic: [...pic] }; }
export { STAGES };
