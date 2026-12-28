/* ===== 동물 털모자 =====
   「My Turn!」 놀이에서 "like a crab" 이라고 하면 머리에 퐁 하고 생기는 털실 모자. 게는 집게 장갑, 새는 날개도 함께 낀다. 몸짓은 07-moves.js 의 mix.
   머리에 붙는 자리(07-figure.js 의 this.head): 가운데 (0, 0, HZ), 반지름 HR, 얼굴은 -y, 정수리는 +z */
const HR = .295, HZ = .262;
const Hats = (() => {
  const T3 = () => THREE, P = (g, c, k = .15) => paint(g, c, k), B = (r, x, y, z, c, k = .15, ry = r, rz = r, a = 0, b = 0, d = 0) => P(put(ball(r, ry, rz, 14, 10), x, y, z, a, b, d), c, k);
  // 털실로 뜬 둥근 모자: 수영모(와 줄무늬)를 덮고 얼굴은 내놓는다. 테두리는 도톰한 고무뜨기
  const dome = (c, rim, w = 1) => { const T = T3(), a = HR * 1.19, tilt = Math.PI / 2 - .70, L = [P(put(put(new T.SphereGeometry(a, 28, 14, 0, TAU, 0, Math.PI * .515), 0, 0, 0, tilt), 0, 0, HZ, 0, 0, 0, w, 1, 1), c, .08)]; for (let i = 0; i < 26; i++) { const q = i / 26 * TAU, g = put(ball(.034, .034, .046, 8, 6), Math.cos(q) * a * 1.005, .012, Math.sin(q) * a * 1.005); put(g, 0, 0, 0, tilt); L.push(P(put(g, 0, 0, HZ, 0, 0, 0, w, 1, 1), i % 2 ? rim : c, .08)); } return L; };
  // 모자 위의 눈: 흰자와 검은 눈동자와 반짝임(+z 위, -y 앞)
  const eye = (x, y, z, r, white = '#ffffff') => [B(r, x, y, z, white, .5), B(r * .56, x, y - r * .62, z + r * .10, '#1d2233', .8, r * .5, r * .66), B(r * .17, x + r * .20, y - r * 1.06, z + r * .42, '#ffffff', 1)];
  // 끝이 뾰족한 깃털이나 털 뭉치: 뿌리에서 dir 쪽으로
  const tuft = (r, len, x, y, z, rx, ry, c) => P(put(put(new (T3().ConeGeometry)(r, len, 9), 0, len / 2, 0), x, y, z, rx, ry, 0), c, .1);
  const two = f => [-1, 1].flatMap(f);
  const MAKE = {
    crab: () => dome('#f2553d', '#ff8a6b').concat(two(s => [P(tube([[s * .10, -.10, HZ + .30], [s * .125, -.13, HZ + .40], [s * .13, -.16, HZ + .48]], () => .026, 8), '#f2553d'), ...eye(s * .13, -.175, HZ + .53, .070), ...[0, 1, 2].map(i => tuft(.030, .10, s * (.33 + i * .012), -.02 + i * .075, HZ + .02 - i * .05, 0, 0, '#d63f2b')).map(g => put(g, 0, 0, 0))])),
    frog: () => dome('#58b947', '#8edb6c').concat(two(s => [B(.112, s * .165, -.085, HZ + .325, '#58b947', .1), ...eye(s * .165, -.125, HZ + .345, .084)])),
    monkey: () => dome('#8a5a36', '#a8744a').concat(two(s => [B(.115, s * .385, .02, HZ + .055, '#8a5a36', .1, .055, .125), B(.080, s * .392, -.022, HZ + .050, '#f3c79a', .1, .035, .088)]), [[0, .20, .13], [.055, .02, .11], [-.055, .02, .11]].map(([x, d, l]) => tuft(.034, l, x, .02, HZ + .335, Math.PI / 2 + .25, 0, '#6e4527'))),
    penguin: () => dome('#2b3350', '#ffffff').concat(two(s => eye(s * .105, -.215, HZ + .285, .046)), [P(put(new (T3().ConeGeometry)(.062, .17, 14), 0, -.40, HZ + .215, Math.PI, 0, 0, 1.25, 1, .72), '#ff9a1f', .4)]),
    lion: () => [...Array(20)].map((_, i) => { const a = i / 20 * TAU, r = HR * 1.27; return B(.088, Math.cos(a) * r, .045 + (i % 2) * .05, HZ + Math.sin(a) * r * 1.02, i % 2 ? '#d9731f' : '#b9541a', .05, .085, .088); }).concat([...Array(12)].map((_, i) => { const a = i / 12 * TAU, r = HR * .98; return B(.105, Math.cos(a) * r, .20, HZ + Math.sin(a) * r, i % 2 ? '#c4621c' : '#a94a16', .05); }), [B(.27, 0, .19, HZ + .03, '#b9541a', .05, .17, .27)], two(s => [B(.078, s * .235, -.01, HZ + .385, '#f2b04a', .1, .045), B(.048, s * .235, -.040, HZ + .385, '#ffd9a0', .1, .025)])),
    elephant: () => dome('#8fa3b8', '#b4c4d4').concat(two(s => [P(put(ball(.225, .040, .250, 18, 12), s * .47, .05, HZ - .015, 0, s * -.16, s * .30), '#8fa3b8', .1), P(put(ball(.160, .030, .185, 16, 10), s * .475, .018, HZ - .015, 0, s * -.16, s * .30), '#f4b6c2', .1)]), [P(tube([[0, -.24, HZ + .285], [0, -.36, HZ + .325], [0, -.44, HZ + .43], [0, -.41, HZ + .54]], u => .064 - u * .026, 10), '#8fa3b8', .1), B(.040, 0, -.405, HZ + .55, '#f4b6c2', .1)]),
    bird: () => dome('#35a7e8', '#8ad4ff').concat(two(s => eye(s * .125, -.200, HZ + .300, .052)), [P(put(new (T3().ConeGeometry)(.070, .22, 14), 0, -.42, HZ + .225, Math.PI, 0, 0, 1.05, 1, .85), '#ffb52e', .4), tuft(.045, .22, 0, .02, HZ + .33, Math.PI / 2 - .30, 0, '#ffd21f'), tuft(.040, .19, .06, .06, HZ + .32, Math.PI / 2 - .62, .3, '#ff7fa8'), tuft(.040, .19, -.06, .06, HZ + .32, Math.PI / 2 - .62, -.3, '#ff7fa8')]),
    robot: () => { const T = T3(), L = [P(put(new T.BoxGeometry(.74, .64, .30, 2, 2, 2), 0, .055, HZ + .245), '#b9c6d3', .7), P(put(new T.BoxGeometry(.78, .68, .05), 0, .055, HZ + .10), '#7f90a3', .7), P(put(new T.CylinderGeometry(.016, .016, .16, 8), 0, .02, HZ + .47, Math.PI / 2), '#7f90a3', .6), B(.052, 0, .02, HZ + .57, '#ff4a5a', 1)]; return L.concat(two(s => [P(put(new T.CylinderGeometry(.085, .085, .07, 18), s * .40, .03, HZ + .10, 0, 0, Math.PI / 2), '#ffd21f', .6), P(put(new T.CylinderGeometry(.045, .045, .09, 14), s * .41, .03, HZ + .10, 0, 0, Math.PI / 2), '#7f90a3', .6), P(put(new T.CylinderGeometry(.052, .052, .04, 16), s * .15, -.275, HZ + .265), '#49e0ff', 1)])); }
  };
  // 게의 집게 장갑과 새의 날개(손에 붙는다. +z 가 손끝)
  const HAND = {
    crab: s => { const claw = (d, r, l) => P(tube([[0, 0, .02], [d * .085, 0, .10], [d * .095, 0, .10 + l * .55], [d * .030, 0, .10 + l]], u => r * (1 - u * .72), 9), '#f2553d', .35); return [B(.098, 0, 0, .02, '#f2553d', .35, .075, .095), claw(1, .062, .17), claw(-1, .052, .145), P(put(new (T3().TorusGeometry)(.066, .022, 8, 18), 0, 0, -.075), '#ff8a6b', .2)]; },
    bird: s => [0, 1, 2, 3, 4].map(i => P(put(ball(.046, .020, .150 - i * .010, 10, 8), s * (.120 - i * .004), 0, .03 - i * .075, 0, s * (Math.PI / 2 - .50 - i * .06), 0), i % 2 ? '#8ad4ff' : '#35a7e8', .1)).concat([P(put(ball(.050, .024, .185, 12, 8), s * .040, .004, -.12), '#1f86c4', .1)])
  };
  const G = {}, geo = (k, f) => G[k] || (G[k] = merge(f()));
  return {
    ids: Object.keys(MAKE),
    // f 의 모자를 바꾼다. 쫑긋 선 귀는 모자 속에 넣는다
    wear(f, kind) {
      if (f.hatId === (kind || '')) return; for (const m of f.hatM || []) { if (m.parent) m.parent.remove(m); freeMat(m); } f.hatM = []; f.hatId = kind || ''; const up = !/flop|puff|cord/.test(f.earKind); if (f.top) f.top.visible = !kind; for (const e of f.ears) e.visible = !kind || (!up && kind !== 'lion' && kind !== 'elephant' && kind !== 'robot'); if (!kind || !MAKE[kind]) return;
      const M = toyMat(), add = (g, p) => { const m = mesh(g, M); Ink.add(m); p.add(m); f.hatM.push(m); return m; }; add(geo(kind, MAKE[kind]), f.head); if (HAND[kind]) f.arm.forEach((a, i) => { add(geo(kind + i, () => HAND[kind](i ? 1 : -1)), a.fo).position.z = L_FO + .045; });
    }
  };
})();
