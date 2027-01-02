// 화질 맞추기 검사(바로 끝난다): node tests/ease.mjs
// 엔진의 watch·ease·fresh 만 떼어 내어, 여러 빠르기의 가짜 전화기에서 몇 초 만에 어디에 자리 잡는지 본다
import { readFileSync } from 'node:fs'; const s = readFileSync(new URL('../src/gfx/engine.js', import.meta.url), 'utf8'), a = s.indexOf('  // 화질을 새로 고른 때'), b = s.indexOf('  setTier(i) {'), c = s.indexOf('  watch(dt'), d = s.lastIndexOf('\n}'), TIERS = [1, 1.35, 1.8, 2.4];
const E = new Function('TIERS', `return class { constructor(t){ this.w = this.h = 1; this.avg = 1 / 60; this.calmT = 0; this.adapt = true; this.fresh(t); } setTier(i){ this.tier = i; } size(){} ${s.slice(a, b)} ${s.slice(c, d)} }`)(TIERS);
let bad = 0; const ok = (v, t) => { if (!v) bad++; console.log(v ? '  ok  ' : '  FAIL', t); };
// cost: 화질 3, 잘기 1 에서 한 장면을 그리는 데 걸리는 시간(초). 화면은 1/60 초 박자로만 바뀐다. lock: 박자를 묶어 둔 기기
const phone = (tier, cost, { cpu = .004, lock = 1 / 60, sec = 40 } = {}) => { const e = new E(tier); let t = 0, still = 0, n = 0; e.onEase = () => { n++; still = t; }; let dt = lock; while (t < sec) { const g = cost * (TIERS[e.tier] * e.rs / 2.4) ** 2 * [.55, .8, 1, 1][e.tier]; dt = Math.max(lock, Math.ceil(Math.max(cpu, g) * 60 - 1e-6) / 60); t += dt; e.watch(dt); } return { tier: e.tier, rs: e.rs, fps: 1 / dt, still, n, cap: e.cap }; };
const show = (n, r) => `${n}: 화질 ${r.tier} 잘기 ${r.rs} → ${r.fps.toFixed(0)}장/초, ${r.still.toFixed(1)}초 만에, ${r.n}번 바꿈`; let r;
r = phone(3, .012); ok(r.tier === 3 && r.n === 0, show('빠른 전화기', r)); r = phone(2, .034); ok(r.fps > 55 && r.still < 8, show('보통 전화기', r)); r = phone(2, .060); ok(r.fps > 55 && r.still < 8, show('느린 전화기', r)); r = phone(1, .140); ok(r.fps > 55 && r.still < 10, show('아주 느린 전화기', r));
r = phone(2, .010, { lock: 1 / 30 }); ok(r.tier === 2 && r.rs === 1 && r.cap, show('절전 모드(30으로 묶임)', r)); r = phone(1, .010, { lock: 1 / 30 }); ok(r.tier === 1 && r.rs === 1 && r.cap, show('절전 모드, 화질 1', r));
console.log(bad ? `FAILED ${bad}` : 'ALL OK'); process.exitCode = bad ? 1 : 0;
