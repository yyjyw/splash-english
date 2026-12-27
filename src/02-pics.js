/* ===== 그림 사전 =====
   화면에 우리말이 없으니 뜻은 그림이 알려 준다. 이모지로 나타내기 어려운 말(팔을 위로!, 깊은, 상자 안에 …)은 여기에 직접 그렸다.
   낱말·이야기 자료의 그림 자리에 쓰는 법:  '🐶' 이모지 그대로   '#deep' 여기 있는 그림   '#cap-red' 그 색 수영 모자(COLORS, '#cap' 만 쓰면 주인공이 쓴 모자)   '#flag-kr' 국기   '#month-3' 3월, '#day-2' 월요일
   여러 개를 나란히 놓으려면 띄어 쓴다: '👕 💦'
   둘을 견주는 그림(big ↔ small)은 말하는 쪽만 색칠하고 다른 쪽은 흐리게 그린다. */
const PICS = (() => {
  const K = '#17306b', RED = '#ff5a4e', SUN = '#ffd21f', FUR = '#f8dfb0', EAR = '#e2a65c', SEA = '#58cdf3', LINE = 'stroke-linejoin="round" stroke-linecap="round"', ST = (w = 4, c = K) => `stroke="${c}" stroke-width="${w}" ${LINE}`;
  const P = (d, f = 'none', s = ST()) => `<path d="${d}" fill="${f}" ${s}/>`, C = (x, y, r, f, s = ST()) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s}/>`, R = (x, y, w, h, r, f, s = ST()) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${s}/>`;
  const T = (t, x, y, z, f = K) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${z}" fill="${f}">${t}</text>`, at = (x, y, s, rot = 0, sx = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s * sx} ${s})">`;
  const limb = (d, w = 8, f = FUR) => P(d, 'none', ST(w + 7)) + P(d, 'none', ST(w, f)), flip = s => `<g transform="matrix(-1 0 0 1 100 0)">${s}</g>`, both = s => s + flip(s), drop = (x, y, s = 1) => at(x, y, s) + P('M0-9C5-3 7 0 7 4A7 7 0 0 1-7 4C-7 0-5-3 0-9z', '#7fe3ff', ST(3)) + '</g>', bub = (x, y, r) => C(x, y, r, '#e9fbff', ST(3)) + P(`M${x - r * .5} ${y - r * .1}q${r * .1}-${r * .4} ${r * .5}-${r * .45}`, 'none', ST(2.4, '#fff'));
  const leaf = s => R(8, 14, 84, 78, 10, '#fff') + P('M8 36V24Q8 14 18 14H82Q92 14 92 24V36z', RED) + P('M30 7V21M70 7V21', 'none', ST(6)) + s;      // 달력 한 장
  // 화살표: (x,y)에서 a 도 쪽으로 길이 n
  const arrow = (x, y, a, n, f = SUN) => at(x, y, 1, a) + P(`M0-6H${n - 15}V-15L${n + 3} 0 ${n - 15} 15V6H0z`, f, ST(4)) + '</g>';
  // 강아지 머리(가운데가 0,0, 반지름 22). m 표정: '' 웃음 / open 입 벌림 / puff 볼 빵빵 / shut 눈 감음 / up 위를 봄 / sad 시무룩 / hard 낑낑 / flat 흐린 쪽(견주는 그림)
  const head = (x, y, s = 1, m = '', cap = RED, rot = 0) => {
    const g = m === 'flat', L = g ? '#a9bacf' : K, w = 4 / Math.max(s, .55), Z = ST(w, L), fur = g ? '#eef3f8' : FUR, ear = g ? '#dde6ef' : EAR, e = 'M-19-10Q-36-12-33 10-24 14-17 4z', E = P(e, ear, Z) + `<g transform="scale(-1 1)">${P(e, ear, Z)}</g>`, dot = (x, y, r = 3.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${L}"/>`, arc = (x, u) => P(`M${x - 4} ${u ? 3 : 1}q4 ${u ? -5 : 5} 8 0`, 'none', ST(w * .85, L));
    const eyes = m === 'shut' ? arc(-8) + arc(8) : m === 'up' ? C(-8, 0, 5.5, '#fff', ST(w * .7)) + C(8, 0, 5.5, '#fff', ST(w * .7)) + dot(-8, -3, 2.8) + dot(8, -3, 2.8) : m === 'hard' ? P('M-12-2l8 4-8 3M12-2l-8 4 8 3', 'none', ST(w * .85)) : dot(-8, 1) + dot(8, 1);
    const mouth = m === 'open' ? `<ellipse cx="0" cy="15" rx="5.500" ry="5.500" fill="#b8323c" ${ST(w * .7)}/>` : m === 'puff' ? C(-14, 11, 8, '#ffc4b4', ST(w * .7)) + C(14, 11, 8, '#ffc4b4', ST(w * .7)) + P('M-3 15h6', 'none', ST(w * .8)) : m === 'sad' || m === 'hard' ? P('M-6 17q6-6 12 0', 'none', ST(w * .8)) : P('M-6 13q6 6 12 0', 'none', ST(w * .8, L));
    return at(x, y, s, rot) + E + C(0, 0, 22, fur, Z) + P('M-22-4Q-23-25 0-25T22-4Q0-14-22-4z', g ? '#d3deea' : cap, Z) + eyes + mouth + `<ellipse cx="0" cy="8" rx="4.500" ry="3.200" fill="${L}"/></g>`;
  };
  // 선 강아지: 팔 두 개의 길(왼쪽 어깨 38,58 / 오른쪽 어깨 62,58)과 표정을 정한다
  const stand = (l, r, m = '', shirt = '#1d9bf0', y = 0) => at(0, y, 1) + limb('M43 80 42 92') + limb('M57 80 58 92') + limb(l) + limb(r) + P('M37 56Q50 50 63 56L65 82Q50 88 35 82z', shirt) + head(50, 34, .95, m) + '</g>';
  // 물통(옆에서 본 수영장): y 가 물 높이
  const tank = (y, f = SEA) => P(`M6 ${y}q11-8 22 0t22 0t22 0t22 0V82a12 12 0 0 1-12 12H18a12 12 0 0 1-12-12z`, f), sea = (f = SEA) => R(5, 5, 90, 90, 20, f), wav = (x, y, n = 1) => P(`M${x} ${y}q6-5 12 0t12 0`.repeat(1) + (n > 1 ? `t12 0` : ''), 'none', ST(3, '#fff'));
  // 옆에서 본 헤엄: 몸이 물에 누워 있다
  const swim = (m = '', legs = 'M30 58 14 50M30 60 14 68', arm = '') => limb(legs, 7) + P('M26 58Q30 46 52 48L60 62Q44 72 30 68 24 64 26 58z', '#1d9bf0') + arm + head(68, 46, .86, m);
  const splash = (x, y, s = 1) => at(x, y, s) + P('M-14 6Q-16-6-8-2-8-16 0-10 6-18 8-4 16-8 14 6z', '#c9f5ff', ST(3.4)) + '</g>';
  // 위에서 본 네 가지 영법: 물 위의 몸과 팔다리 모양
  const top = (arms, legs, face, more = '') => sea('#7fdcf8') + P('M16 20h10M74 82h10M14 78h8M80 16h6', 'none', ST(3, '#fff')) + more + limb(legs, 7) + limb(arms, 7) + P('M39 44Q50 38 61 44L58 68Q50 73 42 68z', RED) + (face ? head(50, 28, .72, '') : C(50, 27, 14.5, RED) + P('M50 13v28', 'none', ST(3, '#fff')));
  const box = (f = '#e8a15a', x = 26, y = 52, w = 48, h = 38) => R(x, y, w, h, 4, f), ball = (x, y, r = 14, f = RED) => C(x, y, r, f) + P(`M${x - r * .5} ${y - r * .2}q${r * .1}-${r * .4} ${r * .5}-${r * .45}`, 'none', ST(3, '#fff')), GR = ST(3.4, '#a9bacf'), dim = '#e8eff6';
  const duo = (a, b, first) => first ? b(false) + a(true) : a(false) + b(true);
  const pal = (on, f) => [on ? f : dim, on ? ST() : GR];
  const bigBall = on => { const [f, s] = pal(on, RED); return C(37, 56, 30, f, s); }, smallBall = on => { const [f, s] = pal(on, SUN); return C(83, 76, 11, f, s); };
  const pencil = (y, n, f) => on => { const [c, s] = pal(on, f); return P(`M8 ${y - 9}H${n}L${n + 15} ${y} ${n} ${y + 9}H8z`, c, s) + P(`M${n} ${y - 9}v18M20 ${y - 9}v18`, 'none', s); };
  const tree = (x, h, f) => on => { const [c, s] = pal(on, f), w = 10 + h * .16; return P(`M${x} 92V${84}`, 'none', on ? ST(8) : ST(7, '#a9bacf')) + P(`M${x} ${92 - h}L${x + w} 82H${x - w}z`, c, s); };
  const book = (y, h, f) => on => { const [c, s] = pal(on, f); return R(12, y - h, 76, h, 4, c, s) + (h > 20 ? P(`M12 ${y - h * .5}H70`, 'none', on ? ST(3, '#fff') : GR) : ''); };
  const loon = (x, y, f) => on => { const [c, s] = pal(on, f); return P(`M${x} ${y + 15}q-5 7 0 13`, 'none', s) + `<ellipse cx="${x}" cy="${y}" rx="13" ry="15" fill="${c}" ${s}/>`; };
  const glass = (x, full, f) => on => { const [c, s] = pal(on, f); return (full ? P(`M${x - 14} 38H${x + 14}L${x + 11} 88H${x - 11}z`, on ? '#4fc3f0' : '#d3e2ee', 'stroke="none"') : '') + P(`M${x - 18} 24L${x - 12} 90H${x + 12}L${x + 18} 24`, 'none', s) + (full ? P(`M${x - 15} 38H${x + 15}`, 'none', on ? ST(3) : GR) : ''); };
  const pool2 = deep => P('M6 28V48H44L62 92H94V28', '#d8c7a6') + P('M6 30H94V88H64L47 46H6z', '#d5ecf6', 'stroke="none"') + (deep ? P('M66 30H94V88H66z', SEA, 'stroke="none"') + P('M80 40V80M72 48l8-9 8 9M72 72l8 9 8-9', 'none', ST(5, '#fff')) : P('M6 30H43V46H6z', SEA, 'stroke="none"') + P('M25 34V44', 'none', ST(5, '#fff'))) + P('M6 30H94M6 28V48H45L63 90H94V28', 'none');
  const saw = heavy => { const a = pal(heavy, '#5d6b7a'), b = pal(!heavy, SUN); return P('M50 62L62 92H38z', '#8ad7a5') + P('M8 74L92 46', 'none', ST(7)) + P('M14 68L10 38H38L34 58z', a[0], a[1]) + P('M17 38q7-13 14 0', 'none', a[1]) + (heavy ? T('kg', 24, 58, 15, '#fff') : '') + P('M76 48Q66 24 88 10 96 28 80 46z', b[0], b[1]) + P('M78 46Q80 30 87 16', 'none', b[1]); };
  const shirt = (more, f = '#fff') => P('M34 16L10 30 20 48 28 43V90H72V43L80 48 90 30 66 16Q50 30 34 16z', f) + more, spark = (x, y, s) => at(x, y, s) + P('M0-12L3-3 12 0 3 3 0 12-3 3-12 0-3-3z', SUN, ST(3)) + '</g>';
  const bar = y => P(`M14 ${y}H86`, 'none', ST(6)) + R(8, y - 15, 9, 30, 4, '#5d6b7a') + R(83, y - 15, 9, 30, 4, '#5d6b7a') + R(18, y - 11, 7, 22, 3, '#8b99aa') + R(75, y - 11, 7, 22, 3, '#8b99aa');
  const three = i => P('M95 14V90', 'none', ST(4)) + P('M95 14H77V30H95z', '#fff') + P('M86 14V22H77V30H86V22H95V14z', K, 'stroke="none"') + (i ? [0, 1, 2] : [2, 1, 0]).map(k => head(16 + k * 27, 70, (i ? k === 2 : k === 0) ? .6 : .46, (i ? k === 2 : k === 0) ? '' : 'flat')).join('') + arrow(i ? 70 : 16, 26, 90, 24, RED);
  const door = open => R(20, 8, 60, 84, 4, open ? '#fff3b8' : '#c98350') + (open ? P('M20 8L46 20V98L20 92z', '#c98350') + C(39, 58, 2.6, SUN, ST(2.4)) + P('M62 34l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z', SUN, ST(3)) : R(30, 18, 40, 26, 3, '#dd9a66', ST(3)) + R(30, 54, 40, 28, 3, '#dd9a66', ST(3)) + C(69, 50, 3.6, SUN, ST(3)));
  const bulb = on => P('M50 10C72 10 82 26 78 42 75 54 64 58 64 70H36C36 58 25 54 22 42 18 26 28 10 50 10z', on ? SUN : '#dfe7ef') + R(37, 70, 26, 18, 5, '#9fb0c6') + P('M38 79H62', 'none', ST(3)) + (on ? P('M6 40H12M88 40H94M14 12l5 5M86 12l-5 5', 'none', ST(5, '#ffb400')) : '');
  const sum = (t, ok) => R(8, 20, 84, 66, 10, '#fff') + T(t, 50, ok ? 66 : 70, ok ? 38 : 29);
  const line2 = up => P('M4 52H96', 'none', ST(4) + ' stroke-dasharray="1 9"') + (up ? ball(50, 26, 14) + arrow(84, 42, -90, 28) : ball(50, 78, 14) + arrow(84, 60, 90, 28));
  const A = {
    /* 코치의 말과 몸짓 */
    kick: () => tank(54) + swim('', 'M30 58 12 44M30 60 14 66') + splash(14, 40, 1.15) + drop(28, 28, .8) + drop(6, 22, .7),
    go: () => C(50, 50, 42, '#fff') + C(50, 50, 34, '#12b45a', 'stroke="none"') + T('GO', 50, 62, 34, '#fff'),
    stop: () => P('M33 8H67L92 33V67L67 92H33L8 67V33z', '#fff') + P('M36 15H64L85 36V64L64 85H36L15 64V36z', '#ee2b2b', 'stroke="none"') + T('STOP', 50, 59, 25, '#fff'),
    lookup: () => P('M22 28q-10-1-9-9 2-8 11-6 4-8 13-5 8 3 7 10 7 1 6 6-1 4-7 4z', '#fff') + arrow(80, 46, -90, 36) + head(44, 68, 1.05, 'up'),
    dive: () => tank(40) + at(50, 52, 1) + limb('M-5-26-9-42M5-26 9-42', 7) + P('M-11-26H11L9 2H-9z', '#1d9bf0') + limb('M-9-4-13 24M9-4 13 24', 7) + head(0, 18, .72, '', RED, 180) + '</g>' + splash(24, 38, .9) + splash(76, 38, .9),
    breathe: () => tank(70) + head(38, 50, 1.1, 'open') + P('M96 34H76q-7 0-7 6M98 50H70M94 66H78q-6 0-6-5', 'none', ST(5, '#59b2ee')),
    turn: () => P('M22 90V46A28 28 0 0 1 78 46V60', 'none', ST(21)) + P('M22 90V46A28 28 0 0 1 78 46V60', 'none', ST(13, SUN)) + P('M56 58H100L78 88z', SUN) + P('M66 60H90', 'none', ST(6, SUN)),
    faster: () => tank(60) + P('M4 22H30M10 36H34M2 50H22', 'none', ST(5, RED)) + `<g transform="translate(6 -2)">${swim('', 'M30 58 14 54M30 60 15 66', limb('M58 58Q76 74 90 66', 7))}</g>`,
    armsup: () => stand('M39 60Q22 48 18 18', 'M61 60Q78 48 82 18', ''),
    slow: () => tank(64) + P('M22 62Q24 32 50 32T78 62z', '#56b870') + P('M36 60l6-14h16l6 14M50 34v12', 'none', ST(3)) + C(88, 54, 10, '#a6df9b') + C(90, 51, 1.8, K, 'stroke="none"') + limb('M34 64 28 74M66 64 72 74', 5, '#a6df9b'),
    watch: () => P('M50 8Q54 8 57 13L93 78Q97 88 86 89H14Q3 88 7 78L43 13Q46 8 50 8z', SUN) + P('M50 34V58', 'none', ST(10)) + C(50, 73, 5.5, K, 'stroke="none"'),
    ahead: () => tank(68) + `<g transform="translate(-6 6)">${swim()}</g>` + arrow(46, 15, 0, 48, '#2fe08a') + P('M6 15H14M24 15H34', 'none', ST(6)),
    again: () => P('M81 50A31 31 0 1 1 68 25', 'none', ST(19)) + P('M81 50A31 31 0 1 1 68 25', 'none', ST(11, '#2fe08a')) + P('M60 40L88 34 76 8z', '#2fe08a'),
    relax: () => tank(60) + limb('M34 58 16 62', 7) + P('M14 60Q30 80 50 80T88 60Q76 52 50 54T14 60z', '#ff9ccb') + P('M30 58Q34 72 32 74M66 56Q66 70 70 74', 'none', ST(4, '#fff')) + head(62, 42, .95, 'shut') + T('z', 88, 24, 22) + T('z', 78, 14, 15),
    hold: () => sea() + head(50, 52, 1.35, 'puff') + wav(12, 20) + wav(64, 86),
    blow: () => sea() + head(40, 62, 1.15, 'open') + bub(66, 62, 8) + bub(78, 44, 10) + bub(66, 24, 7) + bub(84, 20, 5),
    marks: () => R(10, 64, 46, 30, 5, '#1d6bff') + R(6, 56, 54, 12, 4, '#fff') + limb('M30 38Q18 44 26 56M34 40Q44 46 38 56', 7) + P('M24 40Q24 20 46 26L60 40Q50 50 34 48z', '#1d9bf0') + limb('M54 38Q58 48 54 56', 7) + head(70, 34, .82, '', RED, 12) + P('M66 90q8-6 16 0t16 0', 'none', ST(4, '#59b2ee')),
    wide: () => stand('M39 60H12', 'M61 60H88', '') + P('M10 42 2 50 10 58M90 42 98 50 90 58', 'none', ST(5, RED)),
    never: () => P('M4 94V78H28V60H52V42H76V24H96V94z', '#8ad7a5') + P('M86 24V4H70V14H86', RED) + `<g transform="translate(-6 -10) scale(.62)">${stand('M39 60Q30 70 30 78', 'M61 60Q82 50 90 34', '')}</g>`,
    norun: () => C(50, 50, 43, '#fff', ST(12)) + `<g transform="translate(4 3) scale(.92)">${limb('M44 66 30 74 20 66M52 66 64 74 60 88', 7) + limb('M42 50 28 54 24 44M56 50 68 58 76 50', 6) + P('M40 46Q50 40 60 48L56 68H42z', '#1d9bf0') + head(58, 32, .68, '')}</g>` + P('M21 21 79 79', 'none', ST(10)) + C(50, 50, 43, 'none', ST(6, '#ee2b2b')) + P('M21 21 79 79', 'none', ST(5, '#ee2b2b')),
    side: () => tank(56) + limb('M34 62 14 62', 7) + P('M26 60Q34 50 52 54L56 68Q40 74 28 70z', '#1d9bf0') + head(66, 54, .95, 'open', RED, 72) + P('M60 20q0 8 6 10M76 14V28M92 20q0 8-6 10', 'none', ST(5, '#59b2ee')),
    belly: () => tank(64) + limb('M26 60 10 62M66 60Q80 50 88 34', 7) + P('M22 62Q28 42 46 42T70 62Q46 76 22 62z', '#fff8e8') + head(78, 58, .8, '', RED, 0) + arrow(44, 34, -90, 28),
    glide: () => tank(60) + P('M2 40H14M4 52H12', 'none', ST(4, '#59b2ee')) + limb('M28 60 12 61', 7) + limb('M62 58 94 52', 7) + P('M24 60Q30 50 50 51L60 62Q44 70 28 68z', '#1d9bf0') + head(64, 46, .78, ''),
    /* 영법과 수영장 물건 */
    free: () => top('M58 48Q74 38 66 12M42 48Q26 58 34 74', 'M46 68 43 88M54 68 58 85', false),
    back: () => top('M58 48Q74 38 68 12M42 48Q26 58 32 74', 'M46 68 43 88M54 68 58 85', true),
    breast: () => top('M41 48Q20 50 26 28M59 48Q80 50 74 28', 'M46 68Q24 68 34 88M54 68Q76 68 66 88', false),
    fly: () => top('M41 48Q24 30 9 48M59 48Q76 30 91 48', 'M47 68 46 90M53 68 54 90', false, splash(12, 58, .7) + splash(88, 58, .7)),
    diving: () => sea() + at(48, 54, 1, 118) + limb('M-4 18-9 34M4 18 9 34', 7) + P('M-9-6H9L8 20H-8z', '#1d9bf0') + limb('M-8 0-12 20M8 0 12 20', 6) + head(0, -14, .7, '', RED) + '</g>' + bub(76, 34, 6) + bub(84, 20, 4),
    pool: () => R(5, 14, 90, 76, 14, '#ffe9b8') + R(14, 23, 72, 58, 8, SEA) + P('M14 42H86M14 62H86', 'none', ST(4, RED) + ' stroke-dasharray="7 6"') + P('M70 8V32M82 8V32M70 18H82M70 27H82', 'none', ST(4)),
    coach: () => head(50, 42, 1.4, '', SUN) + P('M28 70Q50 92 72 70', 'none', ST(4, RED)) + `<g transform="translate(34 68) scale(.36)">${P('M10 30H78V48H60A24 24 0 1 1 24 46H10z', SUN, ST(9))}</g>`,
    towel: () => P('M6 16H94', 'none', ST(7)) + P('M22 16H78V84H22z', '#fff') + P('M22 28H78V40H22zM22 54H78V66H22z', '#ff8fbf', 'stroke="none"') + P('M22 16H78V84H22z', 'none') + P('M28 85v7M39 85v7M50 85v7M61 85v7M72 85v7', 'none', ST(4)),
    board: () => P('M22 90V38Q22 10 50 10T78 38V90Q50 98 22 90z', '#1d9bf0') + P('M34 80V40Q34 23 50 23T66 40V80', 'none', ST(5, '#fff')),
    fins: () => P('M20 8H36L40 46 46 86Q30 98 8 86L16 46z', '#ff8a1c') + P('M64 8H80L84 46 92 86Q70 98 54 86L60 46z', '#ffb52e') + P('M27 52V82M73 52V82', 'none'),
    lane: () => R(5, 8, 90, 84, 12, SEA) + R(37, 8, 26, 84, 0, '#fff3b8', 'stroke="none"') + P('M35 10V90M65 10V90', 'none', ST(6, RED) + ' stroke-dasharray="6 8"') + arrow(50, 78, -90, 52, '#2fe08a') + P('M17 8H83Q95 8 95 20V80Q95 92 83 92H17Q5 92 5 80V20Q5 8 17 8z', 'none'),
    whistle: () => P('M8 34H78V54H62A25 25 0 1 1 24 54H8z', RED) + C(43, 64, 9, '#fff') + P('M80 20l8-8M86 32h10M84 8 82 14', 'none', ST(5, '#ffb400')),
    guard: () => stand('M39 60Q22 66 20 74', 'M61 60Q74 56 80 46', '', '#ee2b2b') + P('M50 60V78M41 69H59', 'none', ST(6, '#fff')) + C(20, 78, 13, 'none', ST(12)) + C(20, 78, 13, 'none', ST(6, '#fff')),
    block: () => P('M18 92V50H74V92z', '#1d6bff') + P('M10 50L16 34H84L82 50z', '#fff') + T('1', 46, 84, 34, '#fff'),
    record: () => C(38, 60, 32, '#4fc3f0') + P('M18 44q14-10 22 0t-6 18q-14 4-16-18zM46 74q4-14 18-10 2 14-10 22-10 0-8-12z', '#56b870', ST(3)) + C(74, 30, 20, '#fff') + P('M74 30V18M74 30l8 5M70 6h8', 'none', ST(4)),
    team: () => head(28, 54, .98, '') + head(74, 54, .98, 'shut') + P('M50 18q-7-11-13-4t13 14q19-7 13-14t-13 4z', '#ff5fa8', ST(3.4)),
    warmup: () => at(6, 6, 1, -12) + stand('M39 60Q24 70 34 80', 'M61 60Q74 34 40 6', '') + '</g>',
    race: () => R(5, 8, 90, 84, 12, SEA) + P('M5 50H95', 'none', ST(5, RED) + ' stroke-dasharray="7 7"') + limb('M22 30 12 26M22 74 12 70', 6) + P('M20 30h26M36 73h12', 'none', ST(15)) + P('M20 30h26', 'none', ST(9, SUN)) + P('M22 73h20', 'none', ST(15)) + P('M22 73h20', 'none', ST(9, '#ff8fbf')) + head(58, 30, .55, '', '#1d6bff') + head(50, 72, .55, '', RED) + P('M80 9V91', 'none', ST(10, '#fff')) + P('M80 9V91', 'none', ST(10) + ' stroke-dasharray="9 9" stroke-linecap="butt"').replace('stroke-linecap="round"', ''),
    bubble: () => bub(38, 58, 26) + bub(74, 34, 15) + bub(78, 74, 9),
    swimmer: () => head(50, 54, 1.4, '') + P('M18 54H26M74 54H82', 'none', ST(5)) + C(38, 55, 11, '#c9f5ff', ST(4.5)) + C(62, 55, 11, '#c9f5ff', ST(4.5)) + C(38, 56, 4.4, K, 'stroke="none"') + C(62, 56, 4.4, K, 'stroke="none"') + P('M49 54h2', 'none', ST(4)),
    /* 반대말: 말하는 쪽만 색칠한다 */
    big: () => duo(bigBall, smallBall, true), small: () => duo(bigBall, smallBall, false),
    long: () => duo(pencil(34, 78, SUN), pencil(70, 28, RED), true), short: () => duo(pencil(34, 78, SUN), pencil(70, 28, RED), false),
    tall: () => duo(tree(34, 84, '#56b870'), tree(76, 36, '#56b870'), true), shorty: () => duo(tree(34, 84, '#56b870'), tree(76, 36, '#56b870'), false),
    thick: () => duo(book(56, 40, RED), book(90, 11, '#1d9bf0'), true), thin: () => duo(book(56, 40, RED), book(90, 11, '#1d9bf0'), false),
    high: () => P('M4 95H96', 'none', ST(4)) + duo(loon(32, 20, RED), loon(72, 70, '#1d9bf0'), true), low: () => P('M4 95H96', 'none', ST(4)) + duo(loon(32, 20, RED), loon(72, 70, '#1d9bf0'), false),
    full: () => duo(glass(27, true), glass(73, false), true), empty: () => duo(glass(27, true), glass(73, false), false),
    deep: () => pool2(true), shallow: () => pool2(false), heavy: () => saw(true), light: () => saw(false),
    first: () => three(1), last: () => three(0), left: () => arrow(92, 50, 180, 80, '#1d9bf0'), right: () => arrow(8, 50, 0, 80, '#1d9bf0'), up: () => arrow(50, 92, -90, 80, '#2fe08a'), down: () => arrow(50, 8, 90, 80, RED),
    above: () => line2(true), below: () => line2(false), on: () => bulb(true), off: () => bulb(false), open: () => door(true), closed: () => door(false),
    clean: () => shirt(spark(74, 60, .8) + spark(38, 74, .6) + spark(88, 16, .8)), dirty: () => shirt(P('M34 52q8-8 12 0t-4 12q-12 2-8-12zM54 70q10-8 14 2t-10 10q-10-2-4-12zM54 40q8-4 8 4t-8 2z', '#9b6a3c', 'stroke="none"'), '#f1ead9'),
    push: () => box('#e8a15a', 56, 46, 36, 42) + arrow(50, 24, 0, 42, '#2fe08a') + limb('M22 74 12 92M28 74 34 92', 7) + limb('M30 60 54 58', 7) + P('M16 54Q28 48 34 58L32 78H18z', '#1d9bf0') + head(24, 38, .72, ''),
    pull: () => box('#e8a15a', 6, 46, 36, 42) + arrow(8, 24, 0, 42, '#2fe08a') + P('M42 64H66', 'none', ST(5)) + limb('M78 74 68 92M84 74 92 92', 7) + limb('M74 60 58 64', 7) + P('M68 54Q80 48 86 58L84 78H70z', '#1d9bf0') + head(80, 38, .72, ''),
    float: () => tank(62) + P('M22 60Q24 48 34 54 44 58 46 48 34 30 50 22 70 18 72 36 72 42 68 48 84 54 78 66 68 76 46 74 24 74 22 60z', SUN) + P('M71 32q12 0 13 5-1 6-13 5z', '#ff8a1c') + C(60, 33, 3, K, 'stroke="none"') + wav(8, 78) + wav(68, 82),
    sink: () => tank(22) + P('M50 46V84M36 56H64M26 66Q28 86 50 86T74 66M22 72l4-8 8 6M78 72l-4-8-8 6', 'none', ST(9)) + C(50, 40, 7, 'none', ST(6)) + bub(70, 40, 5) + bub(78, 28, 4) + arrow(18, 34, 90, 32, RED),
    strong: () => stand('M39 60Q20 50 24 22', 'M61 60Q80 50 76 22', '') + bar(16), weak: () => stand('M39 60Q30 72 32 84', 'M61 60Q70 72 68 84', 'hard') + bar(84) + drop(82, 26, .8) + drop(18, 32, .7),
    easy: () => sum('1+1', true), hard: () => sum('97×86', false) + P('M80 18a15 15 0 1 1-.1 0', '#fff', ST(3.4)) + T('?', 80, 41, 24, RED),
    safe: () => tank(66) + C(50, 64, 27, 'none', ST(20)) + C(50, 64, 27, 'none', ST(13, '#fff')) + C(50, 64, 27, 'none', ST(13, RED) + ' stroke-dasharray="21.200 21.200"').replace('stroke-linecap="round"', '') + head(50, 44, 1, ''),
    danger: () => tank(58) + P('M34 60Q40 22 68 12 60 34 74 60z', '#7d8ca0') + wav(10, 76) + wav(62, 80) + at(18, 24, .34) + P('M0-42L44 36H-44z', SUN, ST(10)) + P('M0-14V10M0 24v1', 'none', ST(12)) + '</g>',
    /* 달력: 달은 숫자로, 요일은 일요일부터 세어 그날 칸을 칠한다 ('#month-3', '#day-2') */
    month: n => leaf(T(n, 50, 79, 46)), day: n => leaf([1, 2, 3, 4, 5, 6, 7].map(i => i === +n ? '' : R(4.6 + i * 10.2, 54, 8.4, 22, 3, '#dceefa', ST(2, '#9db4d0'))).join('') + R(2.4 + n * 10.2, 47, 13, 36, 4, SUN, ST(4))),
    /* 수수께끼의 답 */
    comb: () => [0, 1, 2, 3, 4, 5, 6].map(i => R(14 + i * 11, 40, 6, 34, 3, '#ff9ec7', ST(3))).join('') + R(8, 22, 84, 22, 9, '#ff9ec7'),
    starfish: () => P('M50 10 61 37 91 39 68 58 76 88 50 72 24 88 32 58 9 39 39 37z', '#ff9a3c', ST(5)) + C(42, 50, 3.4, K, 'stroke="none"') + C(58, 50, 3.4, K, 'stroke="none"') + P('M43 59q7 7 14 0', 'none', ST(3.4)) + C(50, 26, 2.6, '#ffd9a8', 'stroke="none"') + C(24, 44, 2.6, '#ffd9a8', 'stroke="none"') + C(76, 44, 2.6, '#ffd9a8', 'stroke="none"'),
    seahorse: () => P('M70 44q18-2 18 12-6 10-20 6z', '#ffe08a', ST(4)) + limb('M63 60Q58 76 62 84 60 95 48 92 40 84 49 79', 6, '#ffb13b') + limb('M56 28Q74 38 66 56L63 62', 14, '#ffb13b') + limb('M46 30 24 36', 6, '#ffb13b') + C(52, 26, 14, '#ffb13b') + P('M46 12 50 4 56 11 63 6 64 16', '#ffe08a', ST(4)) + C(49, 25, 3.2, K, 'stroke="none"') + P('M62 50q8 2 8-2M60 60q7 2 8-1', 'none', ST(3)),
    /* 빈칸 문장의 장면 */
    inbox: () => P('M22 50H78V92H22z', '#e8a15a') + ball(50, 48, 19) + P('M22 56H78V92H22z', '#e8a15a') + P('M22 50 6 36M78 50 94 36', 'none', ST(5)),
    onbox: () => box('#e8a15a', 18, 58, 64, 34) + `<g transform="translate(12 -8) scale(.86)">${P('M12 62Q14 50 24 56 34 60 36 50 24 32 40 24 60 20 62 38 62 44 58 50 74 56 68 68 58 78 36 76 14 76 12 62z', SUN)}${P('M61 34q12 0 13 5-1 6-13 5z', '#ff8a1c')}${C(50, 35, 3, K, 'stroke="none"')}</g>`,
    under: () => limb('M14 34V92M86 34V92', 5, '#c98350') + R(4, 22, 92, 14, 4, '#e8a15a') + P('M34 90Q30 66 44 64L42 50 50 56H60L68 50 67 66Q74 84 68 90z', '#8b99aa') + C(51, 66, 2.6, K, 'stroke="none"') + C(61, 66, 2.6, K, 'stroke="none"') + P('M54 72q2 3 4 0', 'none', ST(3)) + P('M34 88Q22 88 24 74', 'none', ST(5))
  };
  return A;
})();
const PIC_TAG = 'class="px" viewBox="-3 -3 106 106" aria-hidden="true"';
// 그림 자리의 글을 화면에 넣을 HTML 로 바꾼다
function pic(e) {
  return String(e || '').split(' ').map(t => {
    if (t[0] !== '#') return esc(t); const [k, v] = t.slice(1).split('-');
    if (k === 'flag') return `<img class="px fl" src="${Flags.url(v)}" alt="">`; if (k === 'cap') { const c = COLORS.find(c => c[0] === v); return `<svg class="px" viewBox="0 -20 120 120" aria-hidden="true">${capSvg(c ? c[1] : v ? '#' + v : (CAPS[Store.d.cap] || CAPS[0])[1]).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`; }
    return PICS[k] ? `<svg ${PIC_TAG}>${PICS[k](v)}</svg>` : '';
  }).join('<span class="sp"> </span>');
}
