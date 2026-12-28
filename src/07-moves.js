/* ===== 몸짓 =====
   「Coach says」 놀이에서 시키는 대로 하는 몸짓(MOVES 의 이름마다 하나). 서 있는 자세에서 부드럽게 들어갔다가 나온다.
   몸의 자리는 07-figure.js 와 같다: x 옆(+가 왼손), -y 앞, z 위. 손 자리는 어깨에서 잰 거리(m), 다리는 [앞으로 든 각, 벌림, 무릎 굽힘], arm 은 팔을 고무처럼 늘이는 배율(머리가 커서 그냥은 정수리에 손이 안 닿는다).
   길이·박자(len, beats)는 화면과 상관없는 계산이라 3D 를 못 쓰는 기기에서도 소리와 숫자를 맞추는 데 쓴다. */
const Moves = (() => {
  const S = Math.sin, C = Math.cos, PI = Math.PI, HOME = { pitch: PI / 2, yaw: 0, lean: 0, x: 0, z: 0, hop: 0, chP: 0, peP: 0, face: 0, arm: 1, wag: 1, toe: .18, sit: false };
  const hand = (b, k, x, y, z, px = 1, py = -.2, pz = -.6) => { const s = k ? 1 : -1; b.A[k] = [s * x, y, z]; b.P[k] = [s * px, py, pz]; }, hands = (b, ...p) => { hand(b, 0, ...p); hand(b, 1, ...p); };
  const legs = (b, a, c = a) => { b.L = [a, c]; }, squat = (b, a, sp = .1) => legs(b, [a, sp, a * 2, 0]), hips = b => hands(b, .13, -.10, -.33, 1, .5, .1), chair = b => { b.sit = true; legs(b, [1.38, .34, .75, 0]); };
  /* 몸짓: { each 한 번의 길이(초), n 보통 몇 번 하는지, at 소리가 나는 때(한 번 안에서 0~1), f(자세, u 한 번 안에서 0~1, i 몇 번째, T 시작하고 지난 시간, w 전체에서 0~1, 귀 모양, N 모두 몇 번), turn 이면 끝까지 돈다 } */
  const D = {
    jump: { each: .66, n: 2, at: .20, f(b, u) { const v = clamp((u - .2) / .62, 0, 1), air = 4 * v * (1 - v), c = u < .2 ? S(u / .2 * PI) : u > .82 ? S((u - .82) / .18 * PI) : 0; b.hop = air * .46; squat(b, .72 * c + air * .30, .10 + air * .16); hands(b, .30, -.06, lerp(-.42, .50, smooth(.10, .34, u) - smooth(.68, .95, u))); b.face = 1; } },
    clap: { each: .36, n: 4, at: .5, f(b, u) { const o = Math.abs(C(PI * u)); hands(b, -.080 + o * .24, -.42, .04 + o * .05, 1, .1, -.35); b.face = 1; b.hop = (1 - o) * .02; b.head[2] = S(u * PI * 2) * .05; } },
    spin: { each: .62, n: 2, at: .1, turn: true, f(b, u, i, T, w, ear, N) { b.yaw = PI * 2 * N * smooth(0, 1, w); hands(b, .50, -.02, .04); b.hop = Math.abs(S(PI * u)) * .05; b.face = 1; } },
    sit: { each: 1.5, n: 1, at: .16, f(b, u, i, T) { chair(b); hands(b, .02, -.33, -.20, 1, .1, -.3); b.head[1] = S(T * 2.4) * .14; b.face = 1; } },
    wave: { each: .5, n: 3, at: .1, f(b, u, i, T) { hand(b, 1, .30 + S(T * 12) * .13, -.10, .42, 1, -.3, -.2); b.head[2] = .12; b.lean = -.05; b.face = 1; b.arm = 1.1; } },
    dance: { each: .5, n: 4, at: .1, f(b, u, i, T) { const w = T * PI * 2; for (const k of [0, 1]) hand(b, k, .36, -.14, .10 + .34 * S(w + k * PI), 1, -.2, -.3); b.lean = .15 * S(w); b.yaw = .38 * S(w / 2); b.hop = Math.abs(S(w)) * .10; b.x = .10 * S(w); legs(b, [.30 + .28 * S(w), .16, .5 + .45 * S(w), 0], [.30 - .28 * S(w), .16, .5 - .45 * S(w), 0]); b.head[2] = -.18 * S(w); b.face = 1; } },
    sleep: { each: 2, n: 1, at: .2, f(b, u, i, T) { chair(b); hand(b, 1, .10, -.27, .20, 1, .1, -.5); hand(b, 0, -.33, -.32, .17, .4, -.2, -1); b.head = [-.16 + S(T * 2.2) * .03, 0, -.42]; b.chP = -.10 + S(T * 2.2) * .03; b.face = 6; } },
    walk: { each: .40, n: 6, at: .5, f(b, u, i, T) { const w = T * PI / .40, p = T * 2.1; b.x = .46 * S(p); b.yaw = 1.0 * C(p); for (const k of [0, 1]) { hand(b, k, .20, -.05 - .30 * S(w + k * PI), -.36 + .10 * Math.abs(S(w)), 1, .4, 0); b.L[k] = [.55 * S(w + (k ? 0 : PI)), .05, .2 + .6 * Math.max(0, C(w + (k ? 0 : PI))), 0]; } b.hop = Math.abs(S(w)) * .04; b.head[2] = S(w) * .07; b.face = 1; } },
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
    /* 시키는 말에는 없는 것: 귀 기울여 듣기, 코치의 지휘와 팔짱, 카드 들기, 카드를 받고 앉아서 쉬기, 배를 잡고 웃기, 확성기로 외치기, 경례 */
    listen: { each: 2, n: 1, at: 2, f(b, u, i, T) { hand(b, 1, .235, -.06, .39, 1, -.1, -.4); hand(b, 0, .13, -.10, -.33, 1, .5, .1); b.head = [.02, .12, .16 + S(T * 3) * .02]; b.lean = -.05; } },
    boss: { each: 2, n: 1, at: 2, f(b, u, i, T) { const w = S(T * 9); hips(b); hand(b, 1, .12 + w * .05, -.44, .20 + w * .08, 1, 0, -.5); b.head = [.02 + w * .04, S(T * 2.1) * .16, S(T * 1.7) * .08]; b.hop = Math.max(0, w) * .02; b.face = w > .1 ? 1 : 5; } },
    fold: { each: 2, n: 1, at: 2, f(b, u, i, T) { hands(b, -.10, -.27, -.13, 1, .1, -.5); b.head = [.0, S(T * 1.6) * .20, S(T * 1.2) * .08]; b.lean = S(T * 1.6) * .03; b.face = 5; } },
    card: { each: 2.2, n: 1, at: .05, f(b, u, i, T) { hips(b); hand(b, 1, .13, -.10, .62, 1, -.1, -.1); b.arm = [1, 1.35]; b.head = [.02, S(T * 5) * .08, 0]; b.lean = -.05; b.hop = Math.max(0, S(T * 9)) * .02 * (1 - u); b.face = 5; } },
    bench: { each: 2, n: 1, at: 2, f(b, u, i, T) { chair(b); hands(b, -.09, -.29, -.15, 1, .1, -.5); b.head = [-.20 + S(T * 1.7) * .03, S(T * .9) * .22, .05]; b.chP = -.06; b.wag = .4; b.face = 4; } },
    laugh: { each: 2, n: 1, at: 2, f(b, u, i, T) { hands(b, -.11, -.29, -.30, 1, .1, -.3); b.head = [.20 + S(T * 15) * .04, S(T * 2) * .12, S(T * 3.1) * .10]; b.chP = .08 + S(T * 15) * .03; b.hop = Math.abs(S(T * 9)) * .03; b.wag = 3; b.face = 1; } },
    shout: { each: 2, n: 1, at: 2, f(b, u, i, T) { hips(b); hand(b, 0, -.17, -.56, .22, 1, -.1, -.5); b.arm = [1.24, 1]; b.yaw = -.72 + S(T * 1.4) * .10; b.pitch = 1.46; b.head = [-.02 + S(T * 13) * .025, 0, S(T * 2.3) * .05]; b.hop = Math.abs(S(T * 6)) * .02; b.face = S(T * 11) > -.3 ? 7 : 1; } },
    salute: { each: .8, n: 1, at: 2, f(b, u, i, T) { hand(b, 1, .02, -.27, .44, 1, -.1, -.1); b.arm = [1, 1.22]; b.chP = .10; b.head = [.02, 0, .10]; b.face = 1; } }
  };

  /* ---- 섞기: "spin like a crab" ----
     무엇을(jump·spin …)이 몸 전체의 움직임을, 동물이 팔 모양·앉은 깊이·걸음새를 맡는다. 헤엄(swim)과 잠(sleep)은 동물마다 따로 정했다(개구리는 평영으로 헤엄치고, 펭귄은 서서 잔다).
     PACE 는 한 번의 길이에 곱하는 값, LIKE 는 (자세, 무엇을, 한 번 안에서 0~1, 몇 번째, 지난 시간) 을 받아 그 동물답게 고친다 */
  const PACE = { crab: 1, frog: 1.15, monkey: 1, penguin: 1, lion: 1.1, elephant: 1.3, bird: 1.15, robot: 1.25 };
  const airOf = u => { const v = clamp((u - .2) / .62, 0, 1); return 4 * v * (1 - v); }, two = f => { for (const k of [0, 1]) f(k, k * PI); };
  // 앉은 깊이를 더한다(c 는 0~1). 다리를 번갈아 드는 움직임은 반쯤 남는다
  const low = (b, a, sp, kn, c = 1) => { b.L = b.L.map(l => [l[0] * (1 - c * .5) + a * c, Math.max(l[1], sp * c), l[2] * (1 - c * .5) + kn * c, 0]); };
  // 두 손을 그 동물의 자리 H(k) 에 두고, 손뼉·인사·점프·춤처럼 손을 쓰는 말이면 거기서 그 동작을 한다
  const gest = (b, d, u, T, H) => two((k, h) => { let [x, y, z, px = 1, py = -.1, pz = -.4] = H(k); if (d === 'clap') { x = lerp(-.07, x + .12, Math.abs(C(PI * u))); y = Math.min(y, -.32); } if (d === 'wave' && k) { x += S(T * 12) * .16; z = Math.max(z, .36); } if (d === 'jump') z += (smooth(.10, .34, u) - smooth(.68, .95, u)) * .16; if (d === 'dance') z += S(T * PI * 2 + h) * .14; hand(b, k, x, y, z, px, py, pz); });
  // 엎드려 헤엄칠 때의 몸: 물장구 치는 다리와 든 고개
  const prone = (b, T, p = .66, sp = 12, amp = .12) => { b.pitch = p; b.yaw = .75; const q = PI / 2 - p; legs(b, [q + amp * S(T * sp), .08, .25, 0], [q - amp * S(T * sp), .08, .25, 0]); b.head = [.62, -.25, 0]; };
  const stroke = (b, name, ph, off = 0) => two(k => { const p = loopAt(ARM[name], ph + (k ? off : 0)), g = ((ph + (k ? off : 0)) % 1 + 1) % 1, r = bump(g, .5, 1.02); b.A[k] = [(k ? 1 : -1) * p[0], p[1], p[2]]; b.P[k] = [(k ? 1 : -1) * (name === 'breast' ? .8 : 1 - r * .4), name === 'breast' ? .45 : .25 + r, 0]; });
  const LIKE = {
    // 집게를 치켜들고, 다리를 벌려 쪼그린 채 옆으로 옆으로
    crab(b, d, u, i, T) {
      const q = S(T * 16) * .03; b.toe = .7; b.arm = 1.05;
      if (d === 'sleep') { hands(b, .34, -.12, .22 + S(T * 2.2) * .05, 1, -.1, -.4); b.head = [-.26 + S(T * 2.2) * .04, 0, .16]; b.L = [[1.38, .50, .75, 0], [1.38, .50, .75, 0]]; return; }
      if (d === 'swim') { b.pitch = 1.02; b.yaw = 0; b.x = .44 * S(T * 3); two((k, h) => { hand(b, k, .40, -.22, .16 + .20 * S(T * 10 + h), 1, -.1, -.4); b.L[k] = [.95 + .30 * S(T * 12 + h), .58, 1.20, 0]; }); b.head = [.36, 0, S(T * 10) * .06]; b.hop = .10 + .05 * S(T * 5); return; }
      gest(b, d, u, T, () => [.32 + q, -.16, .33 + q]); low(b, .62, .50, 1.24, d === 'jump' ? 1 - airOf(u) * .8 : 1); if (d === 'walk') { b.yaw = 0; b.x = 0; } b.x += (d === 'spin' ? .15 : d === 'jump' ? .55 : .44) * S(T * 3);
    },
    // 깊이 쪼그려 앉아 폴짝폴짝
    frog(b, d, u, i, T) {
      const g = d === 'jump' ? 1 - Math.min(1, airOf(u) * 2.2) : 1, hop = Math.abs(S(PI * u)); b.toe = .8;
      if (d === 'swim') { const ph = T * .85; prone(b, T); stroke(b, 'breast', ph); const f = loopAt(FROG, ph).slice(), q = PI / 2 - b.pitch; f[0] += q; b.L = [f, f.slice()]; b.x = .14 * S(ph * PI * 2 - 1.2); b.hop = .05 + .05 * S(ph * PI * 2); return; }
      if (d === 'jump') { b.hop = airOf(u) * .62; b.pitch = lerp(PI / 2, 1.12, g); hands(b, lerp(.36, -.02, g), lerp(-.12, -.34, g), lerp(.42, -.40, g), 1, 0, -.2); b.L = [0, 1].map(() => [lerp(.25, 1.72, g), .58, lerp(.5, 2.15, g), 0]); b.head[0] = lerp(.1, .4, g); return; }
      if (d === 'sleep') { b.sit = false; b.pitch = 1.10; legs(b, [1.72, .58, 2.15, 0]); hands(b, -.02, -.34, -.38 + S(T * 2.2) * .01, 1, 0, -.2); b.head = [.02 + S(T * 2.2) * .05, 0, -.30]; b.chP = -.06 + S(T * 2.2) * .05; return; }
      gest(b, d, u, T, () => [.26, -.36, -.12, 1, .1, -.2]); low(b, 1.20, .58, 1.85); b.pitch = 1.24; b.head[0] = .30; if (d !== 'stomp') b.hop = hop * (d === 'spin' || d === 'walk' ? .20 : .12);
    },
    // 한 손은 머리를, 한 손은 겨드랑이를 긁적긁적
    monkey(b, d, u, i, T) {
      const w = T * PI * 2, q = S(T * 26) * .02; b.toe = .5;
      if (d === 'sleep') { hand(b, 1, .02, -.10, .72, 1, -.1, .1); hand(b, 0, -.08 + S(T * 5) * .04, -.27, -.26, 1, .1, -.4); b.arm = [1, 1.70]; b.head = [-.12 + S(T * 2.2) * .04, 0, .30]; b.lean = .10 + S(T * 2.2) * .03; return; }
      if (d === 'swim') { prone(b, T, .80, 13, .20); hand(b, 1, -.03, -.24 + .16 * C(T * 13), .36 + .15 * S(T * 13), 1, .1, -.4); hand(b, 0, .05 + q, -.12, -.16 + q, 1.2, .3, .2); b.head[2] = .16 * S(w); b.hop = Math.abs(S(w)) * .10; b.lean = .10 * S(w); return; }
      if (d === 'clap') { const o = Math.abs(C(PI * u)); hands(b, lerp(.04, .36, o), -.08, lerp(.70, .56, o), 1, -.1, .1); b.arm = 1.62; }
      else if (d === 'walk') { two((k, h) => hand(b, k, .24, -.14 - .20 * S(T * PI / .40 + h), -.60, 1, .2, -.1)); b.arm = 1.30; b.pitch = 1.30; b.head[0] = .26; }
      else { hand(b, 0, .03 + q, -.16, -.14 + q, 1.2, .3, .2); if (d === 'wave') hand(b, 1, .22 + S(T * 12) * .20, -.06, .66, 1, -.1, .1); else hand(b, 1, .00 + q, -.12, .74 + q, 1, -.1, .1); b.arm = [1, 1.70]; if (d === 'jump' && airOf(u) > .3) { hand(b, 0, .26, -.06, .62, 1, -.1, .1); hand(b, 1, .26, -.06, .62, 1, -.1, .1); b.arm = 1.5; } }
      low(b, .52, .34, 1.04, d === 'jump' ? 1 - airOf(u) : 1); b.lean += .15 * S(w); if (d !== 'jump' && d !== 'stomp') b.hop = Math.abs(S(w)) * .12;
    },
    // 날개를 뻣뻣하게 내리고 뒤뚱뒤뚱
    penguin(b, d, u, i, T) {
      const w = T * PI / .42; b.toe = .75;
      if (d === 'sleep') { b.sit = false; legs(b, [0, .05, .06, 0]); hands(b, .25, .02, -.44, 1, .4, 0); b.head = [-.46 + S(T * 1.7) * .05, .20, .16]; b.lean = S(T * 1.7) * .09; b.chP = -.04; return; }
      if (d === 'swim') { prone(b, T, .56, 15, .16); two(k => hand(b, k, .34, .06 + .24 * S(T * 9), -.26, 1, .3, 0)); b.x = .10 * S(T * 4.5); b.hop = .05 + .05 * S(T * 4.5); return; }
      const f = d === 'jump' ? airOf(u) * .5 + .3 * Math.abs(S(T * 18)) : 0, wv = d === 'wave'; two((k, h) => { let x = .27 + f * .22, y = .04, z = -.43 + f * .5; if (d === 'spin') { x = .38; z = -.30; } if (d === 'dance') { x = .36; z = -.32 + .22 * S(T * PI * 2 + h); } if (d === 'clap') { x = lerp(-.05, .40, Math.abs(C(PI * u))); y = -.36; z = -.22; } if (wv && k) { x = .48; y = -.02; z = -.04 + .26 * S(T * 12); } hand(b, k, x, y, z, 1, .4, 0); });
      if (d === 'jump') { b.hop *= .5; legs(b, [.05, .05, .10, 0]); } else if (d === 'stomp') b.L = b.L.map(l => [l[0] * .45, .06, l[2] * .55, 0]); else two((k, h) => { b.L[k] = [0, .05, d === 'spin' ? .04 : .45 * Math.max(0, S(w + (k ? h : 0))), 0]; }); b.lean = (d === 'spin' ? .06 : .17) * S(w); if (d === 'walk') { b.x = .34 * S(T * 3.1); b.yaw = .40 * C(T * 3.1); } b.arm = 1; b.face = 1;
    },
    // 앞발을 들고 어흥
    lion(b, d, u, i, T) {
      const q = S(T * 10) * .04, roar = T % 1.5 < .95; b.pitch = 1.38; b.arm = 1.08; b.face = roar ? 7 : 5;
      if (d === 'sleep') { b.pitch = PI / 2; const y = 1 - smooth(.7, 1.05, T); b.face = y > .4 ? 7 : 6; two((k, h) => hand(b, k, lerp(k ? -.10 : -.06, .40, y), lerp(-.32, -.02, y), lerp(-.20, .44, y), 1, 0, -.4)); b.head = [lerp(-.22, .26, y) + S(T * 2.2) * .04, 0, lerp(.22, 0, y)]; b.arm = 1; return; }
      if (d === 'swim') { prone(b, T, .84, 12, .20); two((k, h) => hand(b, k, .02, -.26 + .16 * C(T * 11 + h), .36 + .15 * S(T * 11 + h), 1, .1, -.4)); b.head = [.78 + S(T * 18) * .03, -.3, S(T * 5) * .12]; b.hop = .04 + Math.abs(S(T * 5.5)) * .05; return; }
      gest(b, d, u, T, k => d === 'walk' ? [.20, -.34 - .14 * S(T * PI / .40 + k * PI), .10 + .24 * Math.max(0, C(T * PI / .40 + k * PI)), 1, -.1, -.6] : [.27, -.36 - q, .34 + q, 1, -.1, -.6]); low(b, .30, .30, .60, d === 'jump' ? 1 - airOf(u) * .8 : 1); b.head = [.12 + (roar ? S(T * 18) * .03 : 0), S(T * 4) * .12, b.head[2]]; if (d === 'jump') b.z = .30 * airOf(u); if (d === 'spin') { b.head[1] = -.95; b.wag = 3.4; }
    },
    // 코에 댄 팔이 코끼리 코. 느릿느릿 쿵쿵
    elephant(b, d, u, i, T) {
      const w = T * PI / .55, q = S(T * 3.6); b.arm = [1.18, 1.40]; b.toe = .3; const nose = (x, y, z) => { hand(b, 1, x, y, z, .2, .3, -1); hand(b, 0, -.150, -.50, .25, 1, -.1, -.5); };
      if (d === 'sleep') { b.sit = false; b.pitch = 1.38; legs(b, [.16, .12, .06, 0]); nose(.04 + .14 * S(T * 1.8), -.44, -.24); b.head = [-.22 + S(T * 1.8) * .04, .10, .08]; b.lean = S(T * 1.8) * .05; return; }
      if (d === 'swim') { prone(b, T, .92, 9, .26); nose(-.06 + .05 * S(T * 4), -.42, .58); b.head = [.52, -.2, .06 * S(T * 4)]; b.hop = .04 + .06 * S(T * 4); b.face = 8; return; }
      if (d === 'clap') { const o = Math.abs(C(PI * u)); hands(b, lerp(-.06, .62, o), lerp(-.58, -.04, o), .10 + o * .10, 1, .1, -.3); b.arm = 1.22; }
      else nose(d === 'wave' ? .04 + .40 * S(T * 8) : .02 + .22 * q, -.58, d === 'wave' ? .44 : d === 'jump' ? .10 + .50 * airOf(u) : .22 + .26 * q);
      b.pitch = 1.36; if (d === 'jump') { b.hop *= .34; if (u > .80) b.lean = S(T * 60) * .03; } else if (d === 'stomp') b.L = b.L.map(l => [l[0] * 1.05, .22, l[2], 0]); else two((k, h) => { const s = Math.max(0, S(w + h)); b.L[k] = [.24 + .5 * s, .16, .1 + .9 * s, 0]; }); if (d === 'walk') { b.x = .30 * S(T * 1.6); b.yaw = -.42 + .3 * C(T * 1.6); b.hop = 0; } if (d !== 'spin' && d !== 'jump') b.lean = .10 * S(w); b.face = 1;
    },
    // 날개를 퍼덕퍼덕, 두둥실
    bird(b, d, u, i, T) {
      const w = T * PI * 2 / .36; b.arm = 1.12;
      if (d === 'sleep') { b.sit = false; legs(b, [0, .03, 0, 0], [.55, .05, 1.75, 0]); hands(b, .17, -.05, -.32, 1, .3, 0); b.arm = 1; b.head = [-.24 + S(T * 1.9) * .03, .80, -.34]; b.lean = S(T * 1.9) * .06; return; }
      if (d === 'swim') { const ph = T * .95; prone(b, T); stroke(b, 'fly', ph); legs(b, [.90 + .30 * S(ph * PI * 4), .03, .35, 0]); b.hop = .14 + .12 * S(ph * PI * 2 - .6); b.chP = S(ph * PI * 2 - 2.3) * .20; return; }
      two((k, h) => { let x = .52, y = .02, z = .06 + .32 * S(w); if (d === 'walk') { x = .36; y = .05; z = -.20 + .10 * S(w); } if (d === 'spin') z = .08 + .12 * S(w); if (d === 'dance') z = .10 + .34 * S(T * PI * 2 + h); if (d === 'clap') { const o = Math.abs(C(PI * u)); x = lerp(-.05, .56, o); y = lerp(-.50, .02, o); z = .12; } if (d === 'wave') { if (k) z = .16 + .34 * S(T * 11); else { x = .30; z = -.34; } } hand(b, k, x, y, z, 1, -.2, -.3); });
      b.pitch = 1.40; b.head[0] = .20; if (d === 'jump') { b.hop *= 1.45; legs(b, [-.10 * airOf(u), .06, .5, 0]); } else if (d === 'walk') { b.head[0] = .16 + .26 * S(T * PI * 2 / .40); b.hop = 0; } else if (d === 'spin') { b.lean = .22; b.hop = .10 + .05 * S(w); b.x = .22 * S(b.yaw); b.z = .22 * C(b.yaw) - .22; } else if (d !== 'stomp') { b.hop = .13 + .10 * S(w - .9); legs(b, [-.08, .06, .35, 0]); }
    },
    // 뚝, 뚝, 끊어서(시간을 계단처럼 흐르게 한다: mix)
    robot(b, d, u, i, T) {
      const flip = Math.floor(T * 1.6) % 2, turn = S(T * 2.4) > 0 ? .34 : -.34, ell = (k, z) => hand(b, k, .05, -.30, z, .2, .6, -1), cop = (k, up, x = .30) => hand(b, k, x, -.02, up ? .28 : -.28, 1, 0, up ? -1 : 1); b.toe = .10; b.arm = 1; b.face = 0;
      if (d === 'sleep') { b.sit = false; const z = T % 1.9 > 1.6 ? .10 : 0; legs(b, [.30, .06, .30, 0]); b.pitch = 1.24 + z; hands(b, .12, -.36, -.42, 1, .3, 0); b.head = [-.52 + z * 2, z * 2, 0]; b.chP = -.16; b.face = 6; return; }
      if (d === 'swim') { const ph = T * 1.05; prone(b, T, .66, 7, .20); two((k, h) => { const a = ph * PI * 2 + h; hand(b, k, .10, -.52 * S(a), .52 * C(a), 1, .2, 0); }); return; }
      if (d === 'clap') { const o = Math.abs(C(PI * u)); hands(b, lerp(-.08, .26, o), -.36, .02, 1, .1, -.6); } else if (d === 'wave') { cop(1, true, .30 + (S(T * 9) > 0 ? .16 : -.12)); ell(0, -.24); } else if (d === 'dance' || d === 'spin') { cop(0, !flip); cop(1, !!flip); } else if (d === 'jump') hands(b, .26, .02, -.46, 1, .3, 0); else two((k, h) => ell(k, -.14 + .18 * S(T * PI / .50 + h)));
      if (d === 'walk') { b.x = .30 * S(T * 1.4); b.yaw = .5 * C(T * 1.4); two((k, h) => { const s = S(T * PI / .50 + (k ? 0 : PI)); b.L[k] = [.55 * Math.max(0, s), .07, .15 * Math.max(0, s), 0]; }); } else if (d === 'jump') legs(b, [0, .07, .04, 0]); else if (d !== 'stomp') legs(b, [0, .08, .03, 0]); if (d === 'dance') { b.lean = flip ? .16 : -.16; b.yaw = flip ? .4 : -.4; b.hop = 0; b.x = 0; } b.head = [0, d === 'spin' ? 0 : turn, 0];
    }
  };
  const stair = t => { const q = t * 4.6; return (Math.floor(q) + smooth(0, .42, q % 1)) / 4.6; };
  function mix(d, l) {
    const id = d + '~' + l, A = D[d], each = A && A.each * (PACE[l] || 1) * (d === 'jump' && l === 'frog' ? 1.13 : 1); if (!A || !LIKE[l]) return d;
    if (!D[id]) D[id] = { each, n: A.n, at: A.at, turn: A.turn, f(b, u, i, T, w, ear, N) { if (l === 'robot') { const x = stair((i + u) * each); T = stair(T); u = x / each % 1; i = Math.floor(x / each); w = Math.min(1, x / each / N); } A.f(b, u, i, T, w, ear, N); LIKE[l](b, d, u, i, T); } }; return id;
  }
  const has = id => !!D[id], reps = (id, n) => n > 1 ? n : D[id].n, len = (id, n) => D[id].each * reps(id, n) + .30;
  return {
    has, len, mix, ids: Object.keys(D), likes: Object.keys(LIKE), each: id => D[id].each,
    total: L => L.reduce((a, [id, n]) => a + len(id, n), 0),
    // 이어지는 동작들 [[이름, 횟수] …] 에서 소리가 나는 때: { t 초, id, i 몇 번째, n 세는 횟수(한 번뿐이면 0) }
    beats(L) { const out = []; let t = 0; for (const [id, n] of L) { const d = D[id]; for (let i = 0; i < reps(id, n); i++) out.push({ t: t + .12 + (i + d.at) * d.each, id, i, n: n > 1 ? n : 0 }); t += len(id, n); } return out; },
    // T 초일 때 무엇을 하고 있는지: [이름, 횟수, 그 동작을 시작하고 지난 시간] 또는 끝났으면 null
    at(L, T) { for (const [id, n] of L) { const d = len(id, n); if (T < d) return [id, n, T]; T -= d; } return null; },
    // 자세 하나. w 는 서 있는 자세에서 얼마나 들어왔는지(0~1)
    pose(id, T, n, t, i, ear, loop) {
      const d = D[id], N = reps(id, n), all = d.each * N, x = clamp(T - .12, 0, all - 1e-4), T1 = loop ? T : x, br = S(t * 2.2 + i) * .02, w = loop ? smooth(0, .2, T) : Math.min(smooth(0, .16, T), 1 - smooth(all + .12, all + .30, T));
      const b = Object.assign({}, HOME, { A: [0, 1].map(k => [(k ? 1 : -1) * .26, -.02, -.44 + br]), P: [0, 1].map(k => [k ? 1 : -1, -.2, -.6]), L: [[0, .06, 0, 0], [0, .06, 0, 0]], head: [-.06, S(t * .9 + i) * .12, S(t * 1.3 + i) * .06] }), a = Object.assign({}, b, { A: b.A.slice(), P: b.P.slice(), L: b.L.slice(), head: b.head.slice() });
      d.f(a, x / d.each % 1, Math.floor(x / d.each), T1, x / all, ear, N); if (!a.arm.map) a.arm = [a.arm, a.arm]; if (w >= 1) return a;
      const m = (p, q) => p.map((v, j) => lerp(v, q[j], w)); for (const k of ['pitch', 'lean', 'x', 'z', 'hop', 'chP', 'peP', 'wag', 'toe']) a[k] = lerp(b[k], a[k], w); a.arm = a.arm.map(v => lerp(1, v, w)); a.yaw = d.turn ? a.yaw : lerp(0, a.yaw, w); for (const k of ['A', 'P', 'L']) a[k] = [0, 1].map(j => m(b[k][j], a[k][j])); a.head = m(b.head, a.head); if (w < .5) { a.face = 0; a.sit = false; } return a;
    }
  };
})();
