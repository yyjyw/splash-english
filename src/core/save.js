// 저장: 이 기기(브라우저)에만 남는다. 아이의 실력, 별, 조개, 친구, 다시 볼 문제, 모은 문장
import { CFG } from '../config.js';
// 한 기기에서 아이 셋까지 따로 저장한다(첫 화면에서 고른다)
const BASE = 'splashEnglish.v2', read = k => { try { return localStorage.getItem(k); } catch { return null; } }, keyOf = i => BASE + (i ? '.p' + i : '');
export const ME = Math.min(2, Math.max(0, +read(BASE + '.who') || 0));
const KEY = keyOf(ME), DEF = () => ({ v: 2, lv: 2, n: 0, shells: 0, xp: 0, stars: {}, hero: 'pip', caps: {}, own: ['pip'], ocap: [], trails: [], trail: '', ducks: {}, best: {}, mem: null, ret: [], seen: { $: 0 }, book: {}, story: {}, runs: 0, right: 0, asked: 0, sec: 0, set: { music: .7, voice: 1, sfx: .85, slow: 0, tier: -1, lvl: 0 }, tips: {} });
let mem = null;
export const S = (() => { let d = null; try { d = JSON.parse(localStorage.getItem(KEY)); } catch {} const b = DEF(); return d && d.v === 2 ? { ...b, ...d, set: { ...b.set, ...d.set } } : b; })();
export function save() { try { localStorage.setItem(KEY, mem = JSON.stringify(S)); } catch {} }
export function wipeAll() { for (const k of Object.keys(S)) delete S[k]; Object.assign(S, DEF(), { mem: {} }); save(); }
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
// 아이 실력(1~5): 맞히면 오르고 틀리면 내린다. 처음 몇 문제는 빨리 자리를 찾는다. 셋 중 하나를 찍어 맞힐 수 있는 것도 셈에 넣는다
export function rate(d, ok, tries = 1) { const p = 1 / 3 + 2 / 3 / (1 + Math.exp(-(S.lv - d) * 1.7)), k = (S.n < 10 ? .42 : S.n < 30 ? .24 : .15) * tries; S.lv = cl(S.lv + k * ((ok ? 1 : 0) - p), 1, 5); S.n++; }
export const level = () => cl(S.lv + S.set.lvl, 1, 5);
// ── 레벨: 경험치가 쌓이면 오르고, 오를 때마다 덤이 생긴다 ──
export const need = l => 60 + l * 45;
export function rank(xp = S.xp) { let l = 1, r = xp; while (r >= need(l) && l < 50) { r -= need(l); l++; } return { l, r, n: need(l) }; }
export const PERKS = { 2: ['Super dash', 'Your boosts last longer.', 'dash'], 3: ['Shell magnet', 'Shells swim to you.', 'magnet'], 4: ['Big breath', 'You have 4 air bubbles.', 'air'], 5: ['Lucky shells', 'You get 2 more shells for every right answer.', 'lucky'], 6: ['Safe start', 'You start every swim with a magic ring.', 'ring'], 8: ['Super lungs', 'You have 5 air bubbles.', 'air2'] };
export const perks = () => { const l = rank().l, o = {}; for (const [k, p] of Object.entries(PERKS)) if (l >= +k) o[p[2]] = 1; return o; };
export const ducks = () => Object.values(S.ducks).reduce((a, d) => a + d.filter(Boolean).length, 0);
export const starsOf = (id, t) => S.stars[id]?.[t] || 0, total = () => Object.values(S.stars).reduce((a, s) => a + s.reduce((x, y) => x + (y || 0), 0), 0);
// ── 기억표: 한 번이라도 답한 문제마다 [칸, 다시 볼 날, 마지막으로 본 날, 처음에 맞혔나, 가장 최근 다른 날에 맞혔나, 묻는 법] ──
// 날짜를 띄워 다시 묻는다: 1일 → 3일 → 7일 → 16일 → 35일 → 80일. 같은 날 여러 번 맞혀도 한 칸만 오른다
// 처음부터 맞힌 것은 이미 아는 것일 때가 많으니 7일 칸(아이 실력보다 쉬운 것은 16일 칸)에서, 틀린 것은 첫 칸에서 시작한다. 늦게 만났는데도 맞히면 오래 기억한 만큼 건너뛴다
// (이 숫자들은 가상의 아이로 견주어 골랐다: tests/learn.mjs)
export const GAP = [1, 3, 7, 16, 35, 80], FIRST = 3, BUCKET = [1, 3, 7, 14, 30];
export const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
export const seenBefore = id => !!S.mem[id], steps = id => S.mem[id]?.[0] || 0, form = id => S.mem[id]?.[5] || 0;
// 문장 책의 기억 구슬(0~5): 다른 날에 다시 맞혀 본 적이 없으면 하나까지만
export const pearls = id => { const m = S.mem[id]; return !m?.[0] ? 0 : m[4] === 1 ? Math.min(5, Math.max(2, m[0])) : 1; };
// 첫 시도만 적는다. hard = 떠올려 만들기·철자(틀려도 뜻까지 잊은 것은 아니니 한 칸에서 다시)
export function learn(id, ok, hard = false, d = 9) {
  const t = today(), m = S.mem[id]; if (!m) { const k = d < S.lv ? FIRST + 1 : FIRST; S.mem[id] = ok ? [k, t + GAP[k - 1], t, 1, -1, 1] : [0, t, t, 0, -1, 0]; return; } const gap = t - m[2];
  if (gap > 0) { const b = BUCKET.filter(d => d <= gap).length - 1, r = S.ret[b] || (S.ret[b] = [0, 0]); r[1]++; if (ok) r[0]++; m[4] = ok ? 1 : 0; }
  if (!ok) { m[0] = hard ? Math.min(m[0], 1) : 0; m[1] = hard ? t + 1 : t; if (!hard) m[5] = 0; }
  else if (t >= m[1]) { if (m[0]) m[5]++; else m[5] = 0; m[0] = Math.min(GAP.length, Math.max(m[0] + 1, m[0] ? GAP.filter(g => g <= gap).length + 1 : 1)); m[1] = t + GAP[m[0] - 1]; } m[2] = t;
}
// 오늘 다시 볼 것 n개: 기억할 때가 된 것과 틀렸던 것을 번갈아 섞는다. 정한 날을 (간격에 견주어) 많이 넘긴 것, 가장 최근에 틀린 것부터
const late = (m, t) => (t - m[1]) / GAP[m[0] - 1], rows = () => Object.entries(S.mem).filter(([, m]) => m[1] <= today());
// 다른 날에 또 틀린 문장은 사흘 쉬었다 묻는다: 날마다 같은 문장이 나오면 질린다
export function due(n = 1e9, ok = () => true) {
  const t = today(), L = rows().filter(([id]) => ok(id)), A = L.filter(([, m]) => m[0]).sort((a, b) => late(b[1], t) - late(a[1], t)), B = L.filter(([, m]) => !m[0] && t - m[2] >= (m[4] === 0 ? 3 : 1)).sort((a, b) => b[1][2] - a[1][2]), o = [];
  while (o.length < n && (A.length || B.length)) o.push(((o.length % 2 && B.length) || !A.length ? B : A).shift()[0]); return o;
}
export const wrongs = () => Object.keys(S.mem).filter(id => !S.mem[id][0]), held = days => Object.values(S.mem).filter(m => m[4] === 1 && m[0] && GAP[m[0] - 1] > days).length;
// 예전 저장에서 옮기기: 맞혔던 문장은 며칠에 나누어 다시 묻고, 틀렸던 것은 오늘 묻는다
if (!S.mem) { const t = today(), L = Object.keys(S.book), n = Math.max(7, Math.ceil(L.length / 12)); S.mem = {}; S.ret = []; L.forEach((id, i) => { S.mem[id] = [1, t + i % n, t, -1, -1, 1]; }); for (const id of Object.keys(S.miss || {})) S.mem[id] = [0, t, t, 0, -1, 0]; } delete S.miss;
export { CFG };

export const players = () => [0, 1, 2].map(i => { let d = null; try { d = i === ME ? S : JSON.parse(read(keyOf(i))); } catch {} return d && d.v === 2 && (d.runs || d.story?.level || i === ME) ? { i, hero: d.hero, lv: rank(d.xp).l, stars: Object.values(d.stars || {}).reduce((a, s) => a + s.reduce((x, y) => x + (y || 0), 0), 0), sel: i === ME } : { i, empty: 1, sel: i === ME }; });
export function switchTo(i) { try { localStorage.setItem(BASE + '.who', String(i)); } catch {} }
