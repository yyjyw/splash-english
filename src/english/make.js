// 문제를 적는 짧은 틀. d 는 난이도(1~5)
import { PIC } from './pics.js';
const T = s => typeof s === 'string' ? s.replace(/’/g, "'") : s, tidy = o => { for (const k of ['q', 'a', 'f', 's', 'cue']) if (o[k]) o[k] = T(o[k]); if (o.w) o.w = o.w.map(T); return o; };   // 굽은 따옴표를 곧은 것으로 통일
const code = n => { if (!PIC[n]) throw new Error('No picture: ' + n); return PIC[n]; };
// G: 답 카드 셋. {} 자리에 답이 들어간다. o.f 전체 문장, o.by 말하는 이, o.pic 보기가 그림
export const G = (d, q, a, w, o = {}) => tidy(o.pic ? { k: 'G', d, q, ...o, pic: 1, a: code(a), w: w.map(code), names: Object.fromEntries([a, ...w].map(n => [code(n), n])), ans: a } : { k: 'G', d, q, a, w, ...o });
// P: 물 위의 친구 셋. 첫 번째가 정답
export const P = (d, q, who, o = {}) => tidy({ k: 'P', d, q, who: who.map(s => s.hold ? { ...s, hold: code(s.hold) } : s), f: q, ...o });
// C: 주문 모으기
export const C = (d, by, q, want, no, o = {}) => tidy({ k: 'C', d, by, q, want: Object.fromEntries(Object.entries(want).map(([n, c]) => [code(n), c])), no: no.map(code), names: Object.fromEntries([...Object.keys(want), ...no].map(n => [code(n), n])), f: 'Thank you! That looks yummy!', fby: by, ...o });
// B: 낱말을 차례대로. x 는 헷갈리게 섞는 낱말
export const B = (d, by, cue, s, x = [], o = {}) => tidy({ k: 'B', d, by, cue, q: cue, s, a: s, x, ...o });
// W: 짧은 장면을 보고 답하기
export const W = (d, scene, q, a, w, o = {}) => tidy({ k: 'W', d, scene, q, a, w, ...o });
// 친구 하나 적기: who('bean', 'duck', 'red', { hold: 'apple' })
export const who = (c, ride, cap, o = {}) => ({ c, ride, cap, ...o });
