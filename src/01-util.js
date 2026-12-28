'use strict';
/* ===== 공통 도구 ===== */
const $ = id => document.getElementById(id);
const TAU = Math.PI * 2;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const ease = (now, to, rate, dt) => now + (to - now) * (1 - Math.exp(-rate * dt));      // 프레임 속도와 상관없이 부드럽게 따라가기
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* 난수: 검사할 때는 Rand.seed(숫자) 로 늘 같은 판이 나오게 한다 */
const Rand = {
  f: Math.random,
  seed(n) { let s = n >>> 0; this.f = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
};
const rand = () => Rand.f();
const rnd = (a, b) => a + (b - a) * rand();
const rint = (a, b) => Math.floor(rnd(a, b + 1));
const chance = p => rand() < p;
const pick = a => a[Math.floor(rand() * a.length)];
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// 무게를 준 제비뽑기: [[값, 무게], …]
function weighted(list) { let s = 0; for (const x of list) s += x[1]; let r = rand() * s; for (const x of list) { r -= x[1]; if (r <= 0) return x[0]; } return list[list.length - 1][0]; }
function fmtSec(s) { const m = Math.floor(s / 60), r = s - m * 60; return (m ? m + ':' + (r < 10 ? '0' : '') : '') + r.toFixed(2); }

/* ===== 저장소 (이 기기의 브라우저에만 저장, 서버·계정 없음) ===== */
const NO_NAME = 'Buddy', NAME_MAX = 10;                       // 이름을 비우면 쓰는 이름, 이름의 길이
const Store = {
  key: 'swimEnglish.v1', d: null,
  defaults() {
    return {
      v: 1, name: '', cap: 0, pup: 'cream', ch: 0,
      eng: 1, engN: 0, engTop: 1,                               // 영어 실력(1~5, 소수), 지금 자리에서 시작한 뒤 답한 문제 수, 지금까지 이른 가장 높은 단계
      xp: 0, free: 0, back: 0, breast: 0, fly: 0, dive: 0,      // 선수 경험치, 영법별 점수
      says: 1, turn: 1, mode: 0,                                // 「Coach says」 놀이에서 열린 묶음(SAY_PACKS), 「My Turn!」 에서 열린 단계(TURN_STEPS), 마지막에 고른 놀이(0 아직 없음, 1 연습, 2 속임수, 3 내가 코치)
      medals: {}, best: {}, lose: {}, words: {}, seen: {},
      set: { sfx: true, bgm: true, voice: true, open: false },
      n: { plays: 0, ok: 0, bad: 0, sink: 0, yellow: 0, red: 0, hit: 0 }
    };
  },
  // 저장된 값의 꼴이 틀어져 있으면 그 칸만 기본값으로 되돌린다
  fix(d) {
    const def = this.defaults(), obj = x => !!x && typeof x === 'object' && !Array.isArray(x), out = {};
    for (const k in def) { const a = def[k], b = d[k]; out[k] = typeof a === 'object' ? (obj(b) ? Object.assign({}, a, b) : a) : typeof a === 'number' ? (Number.isFinite(b) && b >= 0 ? b : a) : typeof b === typeof a ? b : a; }
    for (const k in def.set) if (typeof out.set[k] !== 'boolean') out.set[k] = def.set[k];
    for (const k in def.n) if (!Number.isFinite(out.n[k])) out.n[k] = 0;
    for (const k in out.words) { const w = out.words[k]; if (!obj(w) || !Number.isFinite(w.ok) || !Number.isFinite(w.bad)) delete out.words[k]; else out.words[k] = { ok: w.ok, bad: w.bad, t: w.t || 0 }; }
    for (const k in out.medals) if (![1, 2, 3].includes(out.medals[k])) delete out.medals[k];
    for (const o of [out.best, out.lose]) for (const k in o) if (!Number.isFinite(o[k])) delete o[k];
    out.says = Math.max(1, Math.floor(out.says)); out.turn = Math.max(1, Math.floor(out.turn)); out.ch = Math.floor(out.ch); out.name = out.name === '\uBABD\uC774' ? NO_NAME : out.name.slice(0, NAME_MAX);      // 예전 판에서 이름을 비웠을 때 넣어 주던 우리말 이름은 영어 이름으로 바꾼다
    // 단계(stage 0~2)와 선수 레벨로 난이도를 정하던 예전 판의 저장값은 그때의 난이도에서 이어 간다
    if (!Number.isFinite(d.eng)) { const s = clamp(Math.floor(d.stage) || 0, 0, 2); out.eng = clamp(1 + s + Math.floor((levelOf(out.xp, needLv, 30).n - 1) / 4), 1, Math.min(5, s + 3)); }
    out.eng = clamp(out.eng, ...ENG_TUNE.range); out.engN = Math.floor(out.engN); out.engTop = clamp(Math.floor(Math.max(out.engTop, out.eng)), 1, STAGES.length);
    return out;
  },
  load() { let d = null; try { d = JSON.parse(localStorage.getItem(this.key)); } catch (e) { } this.d = this.fix(d && typeof d === 'object' ? d : {}); },
  save() { try { localStorage.setItem(this.key, JSON.stringify(this.d)); return true; } catch (e) { return false; } }
};
