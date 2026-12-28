/* ===== 몸짓 =====
   「Coach says」 놀이에서 시키는 대로 하는 몸짓(MOVES 의 이름마다 하나). 서 있는 자세에서 부드럽게 들어갔다가 나온다.
   몸의 자리는 07-figure.js 와 같다: x 옆(+가 왼손), -y 앞, z 위. 손 자리는 어깨에서 잰 거리(m), 다리는 [앞으로 든 각, 벌림, 무릎 굽힘], arm 은 팔을 고무처럼 늘이는 배율(머리가 커서 그냥은 정수리에 손이 안 닿는다).
   길이·박자(len, beats)는 화면과 상관없는 계산이라 3D 를 못 쓰는 기기에서도 소리와 숫자를 맞추는 데 쓴다. */
const Moves = (() => {
  const S = Math.sin, C = Math.cos, PI = Math.PI, HOME = { pitch: PI / 2, yaw: 0, lean: 0, x: 0, z: 0, hop: 0, chP: 0, peP: 0, face: 0, arm: 1, wag: 1, toe: .18, sit: false };
  const hand = (b, k, x, y, z, px = 1, py = -.2, pz = -.6) => { const s = k ? 1 : -1; b.A[k] = [s * x, y, z]; b.P[k] = [s * px, py, pz]; }, hands = (b, ...p) => { hand(b, 0, ...p); hand(b, 1, ...p); };
  const legs = (b, a, c = a) => { b.L = [a, c]; }, squat = (b, a, sp = .1) => legs(b, [a, sp, a * 2, 0]), hips = b => hands(b, .13, -.10, -.33, 1, .5, .1), chair = b => { b.sit = true; legs(b, [1.38, .34, .75, 0]); };
  /* 몸짓: { each 한 번의 길이(초), n 보통 몇 번 하는지, at 소리가 나는 때(한 번 안에서 0~1), f(자세, u 한 번 안에서 0~1, i 몇 번째, T 시작하고 지난 시간, w 전체에서 0~1, 귀 모양) } */
  const D = {
    jump: { each: .66, n: 2, at: .20, f(b, u) { const v = clamp((u - .2) / .62, 0, 1), air = 4 * v * (1 - v), c = u < .2 ? S(u / .2 * PI) : u > .82 ? S((u - .82) / .18 * PI) : 0; b.hop = air * .46; squat(b, .72 * c + air * .30, .10 + air * .16); hands(b, .30, -.06, lerp(-.42, .50, smooth(.10, .34, u) - smooth(.68, .95, u))); b.face = 1; } },
    clap: { each: .36, n: 4, at: .5, f(b, u) { const o = Math.abs(C(PI * u)); hands(b, -.080 + o * .24, -.42, .04 + o * .05, 1, .1, -.35); b.face = 1; b.hop = (1 - o) * .02; b.head[2] = S(u * PI * 2) * .05; } },
    spin: { each: .62, n: 2, at: .1, f(b, u, i, T, w) { b.yaw = PI * 4 * smooth(0, 1, w); hands(b, .50, -.02, .04); b.hop = Math.abs(S(PI * u)) * .05; b.face = 1; } },
    sit: { each: 1.5, n: 1, at: .16, f(b, u, i, T) { chair(b); hands(b, .02, -.33, -.20, 1, .1, -.3); b.head[1] = S(T * 2.4) * .14; b.face = 1; } },
    wave: { each: .5, n: 3, at: .1, f(b, u, i, T) { hand(b, 1, .30 + S(T * 12) * .13, -.10, .42, 1, -.3, -.2); b.head[2] = .12; b.lean = -.05; b.face = 1; b.arm = 1.1; } },
    dance: { each: .5, n: 4, at: .1, f(b, u, i, T) { const w = T * PI * 2; for (const k of [0, 1]) hand(b, k, .36, -.14, .10 + .34 * S(w + k * PI), 1, -.2, -.3); b.lean = .15 * S(w); b.yaw = .38 * S(w / 2); b.hop = Math.abs(S(w)) * .10; b.x = .10 * S(w); legs(b, [.30 + .28 * S(w), .16, .5 + .45 * S(w), 0], [.30 - .28 * S(w), .16, .5 - .45 * S(w), 0]); b.head[2] = -.18 * S(w); b.face = 1; } },
    sleep: { each: 2, n: 1, at: .2, f(b, u, i, T) { chair(b); hand(b, 1, .10, -.27, .20, 1, .1, -.5); hand(b, 0, -.33, -.32, .17, .4, -.2, -1); b.head = [-.16 + S(T * 2.2) * .03, 0, -.42]; b.chP = -.10 + S(T * 2.2) * .03; b.face = 6; } },
    swim: { each: .5, n: 4, at: .3, f(b, u, i, T) { const ph = T * 1.25; b.pitch = .66; b.yaw = .75; for (const k of [0, 1]) { const p = loopAt(ARM.free, ph + (k ? .5 : 0)), g = ((ph + (k ? .5 : 0)) % 1 + 1) % 1, r = bump(g, .5, 1.02); b.A[k] = [(k ? 1 : -1) * p[0], p[1], p[2]]; b.P[k] = [(k ? 1 : -1) * (1 - r * .55), .25 + r, 0]; } const q = PI / 2 - b.pitch; legs(b, [q + .12 * S(T * 12), .08, .22, 0], [q - .12 * S(T * 12), .08, .22, 0]); b.head = [.62, -.25, .10 * S(ph * PI * 2)]; b.face = 1; } },
    up: { each: 1.3, n: 1, at: .12, f(b, u, i, T) { hands(b, .22, -.03, .52, 1, -.1, -.1); b.arm = 1.12; b.hop = Math.abs(S(T * 7)) * .04; b.head[0] = .16; b.face = 1; } },
    wide: { each: 1.3, n: 1, at: .12, f(b, u, i, T) { hands(b, .58, -.02, .05 + S(T * 9) * .02); b.arm = 1.10 + S(T * 9) * .03; b.chP = .12; b.face = 1; } },
    stomp: { each: .40, n: 4, at: .82, f(b, u, i) { const k = i % 2, l = u < .8 ? S(u / .8 * PI) : 0, d = u > .8 ? S((u - .8) / .2 * PI) : 0, a = [1.15 * l + .22 * d, .16, 1.55 * l + .44 * d, 0], c = [.22 * d, .16, .44 * d, 0]; legs(b, k ? c : a, k ? a : c); b.lean = (k ? 1 : -1) * .10 * l; hips(b); b.face = 5; } },
    hop: { each: .48, n: 3, at: .15, f(b, u) { const a = S(PI * u); b.hop = a * .28; legs(b, [.42, .10, 1.85, 0], [.42 * (1 - a), .02, .84 * (1 - a), 0]); hands(b, .46, -.04, .10 + a * .08); b.lean = -.07; b.face = 1; } },
    nose: { each: 1.3, n: 1, at: .2, f(b, u, i, T) { hips(b); hand(b, 1, -.125, -.55 + Math.abs(S(T * 7)) * .05, .255, 1, -.1, -.5); b.arm = [1, 1.24]; b.head[1] = 0; b.head[2] = -.06; } },
    ears: { each: 1.3, n: 1, at: .2, f(b, u, i, T, w, ear) { const top = !/flop|puff|cord/.test(ear || ''), j = S(T * 9) * .02; if (top) { hands(b, .165 + j, -.10, .60, 1, -.1, .1); b.arm = 1.34; } else { hands(b, .245 + j, -.10, .42, 1, -.2, -.2); b.arm = 1.10; } b.head[1] = 0; b.face = 1; } },
    head: { each: 1.3, n: 1, at: .2, f(b, u, i, T) { hands(b, -.02, -.16, .74 + Math.abs(S(T * 7)) * .05, 1, -.1, .1); b.arm = 1.72; b.head[1] = 0; b.head[0] = -.12; b.face = 1; } },
    tummy: { each: 1.4, n: 1, at: .2, f(b, u, i, T) { const w = T * 9; hands(b, -.125 + C(w) * .045, -.29, -.33 + S(w) * .045, 1, .1, -.3); b.chP = .10; b.face = 1; } },
    toes: { each: 1.5, n: 1, at: .3, f(b, u, i, T) { b.pitch = .04; b.yaw = 1.05; const q = PI / 2 - b.pitch; legs(b, [q + .04, .07, .16, 0]); hands(b, -.10, -.55 + Math.abs(S(T * 5)) * .04, -.13, 1, 0, 0); b.arm = 1.24; b.chP = -.22; b.head = [.70, -.55, 0]; b.toe = .10; } },
    eyes: { each: 1.5, n: 1, at: .2, f(b, u, i, T) { hands(b, .16, .10, -.42); b.head = [.02, S(T * 2) * .06, 0]; b.face = 6; } },
    mouth: { each: 1.3, n: 1, at: .2, f(b, u, i, T) { hips(b); b.head = [.16 + S(T * 14) * .02, 0, 0]; b.chP = .06; b.face = 7; } },
    tail: { each: 1.7, n: 1, at: .2, f(b, u, i, T) { b.yaw = 2.35; b.wag = 3.4; hips(b); b.head = [.04, -1.15, 0]; b.lean = S(T * 13) * .05; b.peP = .12; b.face = 1; } },
    kick: { each: .25, n: 7, at: .5, f(b, u, i, T) { const w = T * PI * 4; b.sit = true; b.pitch = 1.80; b.yaw = .80; legs(b, [1.40 + S(w) * .34, .10, .12, 0], [1.40 - S(w) * .34, .10, .12, 0]); hands(b, .20, .26, -.40, 1, .3, 0); b.head = [-.08, -.35, .06 * S(w / 2)]; b.face = 1; } },
    bubbles: { each: .3, n: 5, at: .2, f(b, u, i, T) { hands(b, -.09, -.40, .12, 1, .1, -.6); b.head[0] = .16; b.chP = S(T * 5) * .05; b.face = 3; } },
    breath: { each: 1.8, n: 1, at: .1, f(b, u, i, T) { const q = smooth(.35, 1, u); hands(b, .02, -.24, -.10, 1, .2, -.5); b.hop = Math.abs(S(T * 22)) * .012 * q; b.chP = .12; b.head = [.10, 0, S(T * 24) * .035 * q]; b.face = 8; } },
    paddle: { each: .25, n: 7, at: .3, f(b, u, i, T) { const w = T * PI * 4; b.pitch = .80; b.yaw = .70; for (const k of [0, 1]) hand(b, k, -.03, -.24 + .14 * C(w + k * PI), .36 + .13 * S(w + k * PI), 1, .1, -.4); const q = PI / 2 - b.pitch; legs(b, [q + .20 * S(w), .10, .35, 0], [q - .20 * S(w), .10, .35, 0]); b.head = [.62, -.25, .07 * S(w / 2)]; b.hop = Math.abs(S(w)) * .03; b.face = 1; } },
    frog: { each: .86, n: 2, at: .30, f(b, u) { const v = clamp((u - .3) / .52, 0, 1), a = 4 * v * (1 - v), g = 1 - Math.min(1, a * 2.2); b.hop = a * .58; b.pitch = lerp(PI / 2, 1.12, g); legs(b, [lerp(.25, 1.72, g), .58, lerp(.5, 2.15, g), 0]); hands(b, lerp(.36, -.02, g), lerp(-.12, -.34, g), lerp(.42, -.40, g), 1, 0, -.2); b.head[0] = lerp(.1, .4, g); b.toe = .8; b.face = 1; } },
    penguin: { each: .42, n: 5, at: .5, f(b, u, i, T) { const w = T * PI / .42; b.lean = .17 * S(w); b.x = .34 * S(T * 3.1); b.yaw = .40 * C(T * 3.1); hands(b, .27, .04, -.43, 1, .4, 0); legs(b, [0, .05, .45 * Math.max(0, S(w)), 0], [0, .05, .45 * Math.max(0, -S(w)), 0]); b.toe = .75; b.hop = Math.abs(S(w)) * .02; b.face = 0; } },
    crab: { each: .35, n: 6, at: .5, f(b, u, i, T) { const w = T * PI / .35, q = S(T * 16) * .03; squat(b, .66, .52); b.L[0] = [.66, .52 + .10 * S(w), 1.32, 0]; b.L[1] = [.66, .52 - .10 * S(w), 1.32, 0]; b.x = .46 * S(T * 3.0); b.hop = Math.abs(S(w)) * .03; hands(b, .30 + q, -.16, .33 + q, 1, -.1, -.4); b.arm = 1.05; b.toe = .7; b.face = 1; } },
    bird: { each: .36, n: 5, at: .1, f(b, u, i, T) { const w = T * PI * 2 / .36; hands(b, .52, .02, .06 + .32 * S(w)); b.arm = 1.12; b.hop = .16 + .12 * S(w - .9); b.pitch = 1.36; legs(b, [-.10, .06, .35, 0]); b.yaw = .40 * S(T * 3.2); b.head[0] = .28; b.face = 1; } },
    elephant: { each: .55, n: 4, at: .6, f(b, u, i, T) { const w = T * PI / .55, q = S(T * 3.6); b.pitch = 1.34; b.yaw = -.42; hand(b, 1, .02 + .22 * q, -.60, .22 + .26 * q, .2, .3, -1); hand(b, 0, -.150, -.50, .25, 1, -.1, -.5); b.arm = [1.18, 1.40]; b.lean = .10 * S(w); legs(b, [.24 + .5 * Math.max(0, S(w)), .14, .1 + .9 * Math.max(0, S(w)), 0], [.24 + .5 * Math.max(0, -S(w)), .14, .1 + .9 * Math.max(0, -S(w)), 0]); b.head = [.1, .2, 0]; } },
    monkey: { each: .5, n: 4, at: .3, f(b, u, i, T) { const w = T * PI * 2, q = S(T * 26) * .02; squat(b, .55, .34); b.lean = .17 * S(w); b.x = .14 * S(w); b.hop = Math.abs(S(w)) * .12; hand(b, 1, .00 + q, -.12, .74 + q, 1, -.1, .1); hand(b, 0, .03 + q, -.16, -.14 + q, 1.2, .3, .2); b.arm = [1, 1.70]; b.toe = .5; b.head = [0, 0, -.16 * S(w)]; b.face = 1; } },
    lion: { each: 1.6, n: 1, at: .1, f(b, u, i, T) { const q = S(T * 10) * .04; squat(b, .30, .30); b.pitch = 1.38; hands(b, .27, -.36 - q, .34 + q, 1, -.1, -.6); b.arm = 1.08; b.z = .10 * S(PI * u); b.head = [.12 + S(T * 18) * .03, S(T * 6) * .10, 0]; b.face = 7; } },
    /* 시키는 말에는 없는 것: 귀 기울여 듣기, 코치의 지휘와 팔짱, 카드 들기, 카드를 받고 앉아서 쉬기 */
    listen: { each: 2, n: 1, at: 2, f(b, u, i, T) { hand(b, 1, .235, -.06, .39, 1, -.1, -.4); hand(b, 0, .13, -.10, -.33, 1, .5, .1); b.head = [.02, .12, .16 + S(T * 3) * .02]; b.lean = -.05; } },
    boss: { each: 2, n: 1, at: 2, f(b, u, i, T) { const w = S(T * 9); hips(b); hand(b, 1, .12 + w * .05, -.44, .20 + w * .08, 1, 0, -.5); b.head = [.02 + w * .04, S(T * 2.1) * .16, S(T * 1.7) * .08]; b.hop = Math.max(0, w) * .02; b.face = w > .1 ? 1 : 5; } },
    fold: { each: 2, n: 1, at: 2, f(b, u, i, T) { hands(b, -.10, -.27, -.13, 1, .1, -.5); b.head = [.0, S(T * 1.6) * .20, S(T * 1.2) * .08]; b.lean = S(T * 1.6) * .03; b.face = 5; } },
    card: { each: 2.2, n: 1, at: .05, f(b, u, i, T) { hips(b); hand(b, 1, .13, -.10, .62, 1, -.1, -.1); b.arm = [1, 1.35]; b.head = [.02, S(T * 5) * .08, 0]; b.lean = -.05; b.hop = Math.max(0, S(T * 9)) * .02 * (1 - u); b.face = 5; } },
    bench: { each: 2, n: 1, at: 2, f(b, u, i, T) { chair(b); hands(b, -.09, -.29, -.15, 1, .1, -.5); b.head = [-.20 + S(T * 1.7) * .03, S(T * .9) * .22, .05]; b.chP = -.06; b.wag = .4; b.face = 4; } }
  };
  const has = id => !!D[id], reps = (id, n) => n > 1 ? n : D[id].n, len = (id, n) => D[id].each * reps(id, n) + .30;
  return {
    has, len, ids: Object.keys(D),
    total: L => L.reduce((a, [id, n]) => a + len(id, n), 0),
    // 이어지는 동작들 [[이름, 횟수] …] 에서 소리가 나는 때: { t 초, id, i 몇 번째, n 세는 횟수(한 번뿐이면 0) }
    beats(L) { const out = []; let t = 0; for (const [id, n] of L) { const d = D[id]; for (let i = 0; i < reps(id, n); i++) out.push({ t: t + .12 + (i + d.at) * d.each, id, i, n: n > 1 ? n : 0 }); t += len(id, n); } return out; },
    // T 초일 때 무엇을 하고 있는지: [이름, 횟수, 그 동작을 시작하고 지난 시간] 또는 끝났으면 null
    at(L, T) { for (const [id, n] of L) { const d = len(id, n); if (T < d) return [id, n, T]; T -= d; } return null; },
    // 자세 하나. w 는 서 있는 자세에서 얼마나 들어왔는지(0~1)
    pose(id, T, n, t, i, ear, loop) {
      const d = D[id], N = reps(id, n), all = d.each * N, x = clamp(T - .12, 0, all - 1e-4), T1 = loop ? T : x, br = S(t * 2.2 + i) * .02, w = loop ? smooth(0, .2, T) : Math.min(smooth(0, .16, T), 1 - smooth(all + .12, all + .30, T));
      const b = Object.assign({}, HOME, { A: [0, 1].map(k => [(k ? 1 : -1) * .26, -.02, -.44 + br]), P: [0, 1].map(k => [k ? 1 : -1, -.2, -.6]), L: [[0, .06, 0, 0], [0, .06, 0, 0]], head: [-.06, S(t * .9 + i) * .12, S(t * 1.3 + i) * .06] }), a = Object.assign({}, b, { A: b.A.slice(), P: b.P.slice(), L: b.L.slice(), head: b.head.slice() });
      d.f(a, x / d.each % 1, Math.floor(x / d.each), T1, x / all, ear); if (!a.arm.map) a.arm = [a.arm, a.arm]; if (w >= 1) return a;
      const m = (p, q) => p.map((v, j) => lerp(v, q[j], w)); for (const k of ['pitch', 'lean', 'x', 'z', 'hop', 'chP', 'peP', 'wag', 'toe']) a[k] = lerp(b[k], a[k], w); a.arm = a.arm.map(v => lerp(1, v, w)); a.yaw = id === 'spin' ? a.yaw : lerp(0, a.yaw, w); for (const k of ['A', 'P', 'L']) a[k] = [0, 1].map(j => m(b[k][j], a[k][j])); a.head = m(b.head, a.head); if (w < .5) { a.face = 0; a.sit = false; } return a;
    }
  };
})();
