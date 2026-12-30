// 저장: 이 기기(브라우저)에만 남는다. 아이의 실력, 별, 조개, 친구, 다시 볼 문제, 모은 문장
import { CFG } from '../config.js';
// 한 기기에서 아이 셋까지 따로 저장한다(첫 화면에서 고른다)
const BASE = 'splashEnglish.v2', read = k => { try { return localStorage.getItem(k); } catch { return null; } }, keyOf = i => BASE + (i ? '.p' + i : '');
export const ME = Math.min(2, Math.max(0, +read(BASE + '.who') || 0));
const KEY = keyOf(ME), DEF = () => ({ v: 2, lv: 2, n: 0, shells: 0, xp: 0, stars: {}, hero: 'pip', caps: {}, own: ['pip'], ocap: [], miss: {}, seen: { $: 0 }, book: {}, story: {}, runs: 0, right: 0, asked: 0, sec: 0, set: { music: .7, voice: 1, sfx: .85, slow: 0, tier: -1, lvl: 0 }, tips: {} });
let mem = null;
export const S = (() => { let d = null; try { d = JSON.parse(localStorage.getItem(KEY)); } catch {} const b = DEF(); return d && d.v === 2 ? { ...b, ...d, set: { ...b.set, ...d.set } } : b; })();
export function save() { try { localStorage.setItem(KEY, mem = JSON.stringify(S)); } catch {} }
export function wipeAll() { for (const k of Object.keys(S)) delete S[k]; Object.assign(S, DEF()); save(); }
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
// 아이 실력(1~5): 맞히면 오르고 틀리면 내린다. 처음 몇 문제는 빨리 자리를 찾는다. 셋 중 하나를 찍어 맞힐 수 있는 것도 셈에 넣는다
export function rate(d, ok, tries = 1) { const p = 1 / 3 + 2 / 3 / (1 + Math.exp(-(S.lv - d) * 1.7)), k = (S.n < 10 ? .42 : S.n < 30 ? .24 : .15) * tries; S.lv = cl(S.lv + k * ((ok ? 1 : 0) - p), 1, 5); S.n++; }
export const level = () => cl(S.lv + S.set.lvl, 1, 5);
// ── 레벨: 경험치가 쌓이면 오르고, 오를 때마다 덤이 생긴다 ──
export const need = l => 60 + l * 45;
export function rank(xp = S.xp) { let l = 1, r = xp; while (r >= need(l) && l < 50) { r -= need(l); l++; } return { l, r, n: need(l) }; }
export const PERKS = { 2: ['Super dash', 'Your boosts last longer.', 'dash'], 3: ['Shell magnet', 'Shells swim to you.', 'magnet'], 4: ['Big breath', 'You have 4 air bubbles.', 'air'], 5: ['Lucky shells', 'You get 2 more shells for every right answer.', 'lucky'], 6: ['Safe start', 'You start every swim with a magic ring.', 'ring'], 8: ['Super lungs', 'You have 5 air bubbles.', 'air2'] };
export const perks = () => { const l = rank().l, o = {}; for (const [k, p] of Object.entries(PERKS)) if (l >= +k) o[p[2]] = 1; return o; };
export const starsOf = (id, t) => S.stars[id]?.[t] || 0, total = () => Object.values(S.stars).reduce((a, s) => a + s.reduce((x, y) => x + (y || 0), 0), 0);
// 다시 볼 문제: 틀린 것은 다음 판에, 맞히면 점점 뜸하게(2판 뒤, 5판 뒤) 나오고, 세 번 맞히면 졸업한다
export function missed(q) { S.miss[q.id] = { k: 0, at: S.runs + 1 }; }
export function fixed(q) { const m = S.miss[q.id]; if (!m) return; m.k++; if (m.k >= 3) delete S.miss[q.id]; else m.at = S.runs + (m.k === 1 ? 2 : 5); }
export const due = () => Object.entries(S.miss).filter(([, m]) => m.at <= S.runs + 1).sort((a, b) => a[1].at - b[1].at).map(([id]) => id);
export { CFG };

export const players = () => [0, 1, 2].map(i => { let d = null; try { d = i === ME ? S : JSON.parse(read(keyOf(i))); } catch {} return d && d.v === 2 && (d.runs || d.story?.level || i === ME) ? { i, hero: d.hero, lv: rank(d.xp).l, stars: Object.values(d.stars || {}).reduce((a, s) => a + s.reduce((x, y) => x + (y || 0), 0), 0), sel: i === ME } : { i, empty: 1, sel: i === ME }; });
export function switchTo(i) { try { localStorage.setItem(BASE + '.who', String(i)); } catch {} }
