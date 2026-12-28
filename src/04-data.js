/* ===== 게임 숫자와 등장인물 =====
   난이도·속도·레벨을 바꾸고 싶으면 이 파일만 고치면 된다. */

/* 영법: lv = 열리는 선수 레벨, spd = 빠르기 비율(실제 기록 차이를 따름), pic = 그림(02-pics.js), fun = 소개, tips = 코치가 외치는 말 [영어, 그림] */
const STROKES = {
  free: { en: 'Freestyle', pic: '#free', lv: 1, spd: 1, fun: 'Left arm, right arm! It is the fastest.', tips: [['Kick! Kick! Kick!', '#kick'], ['Pull the water!', '💪 🌊'], ['Breathe to the side!', '#side']] },
  back: { en: 'Backstroke', pic: '#back', lv: 2, spd: 0.92, fun: 'Lie on your back and look at the sky.', tips: [['Look at the sky!', '#lookup'], ['Arms up and back!', '#armsup'], ['Keep your belly up!', '#belly']] },
  breast: { en: 'Breaststroke', pic: '#breast', lv: 3, spd: 0.84, fun: 'Bend and kick like a frog!', tips: [['Pull! Breathe!', '#breathe'], ['Frog kick!', '🐸 #breast'], ['Glide!', '#glide']] },
  fly: { en: 'Butterfly', pic: '#fly', lv: 4, spd: 0.96, fun: 'Both arms up, like a butterfly!', tips: [['Dolphin kick!', '🐬'], ['Both arms up!', '#armsup'], ['Fly over the water!', '🦋 🌊']] }
};
const STROKE_IDS = Object.keys(STROKES);
const DIVE = { en: 'Diving', pic: '#diving', lv: 2, fun: 'Catch the letters and spell the word!' };
const MEDLEY = ['fly', 'back', 'breast', 'free'];                       // 개인 혼영 차례
// 영어 실력 1~5 단계: [이름, 나오는 문제, 그림]. 처음에는 앞의 셋 가운데 하나에서 시작하고, 그다음부터는 답에 따라 저절로 오르내린다(03-quiz.js 의 learn)
const STAGES = [['Easy', 'ABC and words', '🐣'], ['Medium', 'Words and sentences', '🐥'], ['Hard', 'Sentences and riddles', '🦆'], ['Expert', 'Long sentences', '🐢'], ['Master', 'Tricky sentences', '🐬']];
const TITLES = [[1, 'Doggy Paddler'], [3, 'Splash Kid'], [5, 'Wave Rider'], [7, 'Speedy Seal'], [9, 'National Star'], [11, 'Sea Legend'], [15, 'Ocean Master']];

/* 레벨: 다음 레벨까지 필요한 점수 */
const needLv = n => 100 + 40 * (n - 1);             // 선수 레벨 n → n+1
const needSk = n => 50 + 20 * (n - 1);              // 영법·잠수 레벨 n → n+1 (10 이 끝)
function levelOf(xp, need, max) { let n = 1; while (n < max && xp >= need(n)) { xp -= need(n); n++; } const m = need(n); return { n, now: n >= max ? m : xp, need: m, k: n >= max ? 1 : xp / m }; }
const heroLv = () => levelOf(Store.d.xp, needLv, 30);
const engLv = () => clamp(Math.floor(Store.d.eng), 1, STAGES.length);              // 지금 영어 실력(1~5)
const engStage = () => Math.min(3, engLv()) - 1;                                  // 「Coach says」 가 쓰는 세 단계(0 Easy, 1 Medium, 2 Hard 부터)
const skillLv = id => levelOf(Store.d[id], needSk, 10);
const titleOf = n => TITLES.filter(t => t[0] <= n).pop()[1];
const isOpen = lv => Store.d.set.open || heroLv().n >= lv;

/* 받는 점수 */
const REWARD = {
  lesson: { xp: [40, 50, 60], sk: [50, 60, 70] },                       // 수업·잠수: 별 1·2·3개일 때 선수 점수, 영법 점수
  says: { xp: [20, 30, 40], trick: 5 },                                 // 「Coach says」 한 판(영법 점수는 없다). 속임수 놀이와 내가 코치 되기는 trick 만큼 더 준다
  meet: { xp: [1, 0.75, 0.6, 0.4, 0.4, 0.4], out: 0.15, sk: [70, 60, 55, 45, 45, 45] },      // 대회 1~6등: 대회 점수(MEETS 의 xp)에 곱하는 값, 영법 점수
  medley: 0.6                                                           // 혼영은 영법 점수를 네 영법에 이만큼씩 나눠 준다
};
// 대회에서 받는 점수. rank 0 = 퇴장
function meetPay(M, rank, legs) { const R = REWARD.meet, k = legs.length > 1 ? REWARD.medley : 1; return { xp: Math.round(M.xp * (rank ? R.xp[rank - 1] : R.out)), sk: rank ? Object.fromEntries(legs.map(l => [l, Math.round(R.sk[rank - 1] * k)])) : {} }; }

/* 빠르기 */
const TUNE = {
  base: 1.12, perLv: 0.05,                  // 영법 레벨 1 의 속도(m/s)와 레벨마다 느는 양
  boost: 0.95, boostTau: 1.75,              // 정답 한 번에 붙는 속도와 사그라드는 시간(초)
  fast: [2.8, 1], good: [6, 0.84], slow: 0.68,      // 2.8초 안 Perfect, 6초 안 Great, 그 뒤 Good
  combo: 0.07,                              // 연속 정답 하나마다 더 붙는 비율(6개까지)
  push: [0.05, 0.15],                       // 대회에서 문제의 난이도가 하나 오를 때마다, 읽을 시간이 1초 늘 때마다 더 붙는 비율(어려운 문제를 푸는 아이가 느려지지 않게)
  wrong: [1.3, 0.42],                       // 틀리면 이 시간(초) 동안 이 비율로 느려진다
  gulps: 3,                                 // 물을 이만큼 먹으면 가라앉는다
  itemEvery: 3,                             // 몇 문제마다 아이템 문제가 나오나
  mercy: [6, 0.02],                         // 같은 대회에서 질 때마다(6번까지) 상대가 이만큼 느려지고 덜 맞힌다
  hasty: [0.9, 4],                          // 이 시간(초) 안에 찍어서 틀린 것이 이만큼 쌓이면 옐로카드
  limit: 16                                 // 한 문제를 기다려 주는 시간(초)
};

/* 영어 실력 맞추기: 답 하나마다 실력(1~5, 소수)을 조금씩 고쳐 잡고 그 실력의 문제를 낸다. 규칙은 03-quiz.js 의 learn */
const ENG_TUNE = {
  aim: 0.85,                                // 제 실력과 같은 난이도의 문제는 이만큼 맞힌다고 본다. 크게 하면 쉬워지고 작게 하면 어려워진다
  step: [1.1, 0.4], first: 12,              // 답 하나로 움직이는 크기: 처음 first 문제(제자리를 빨리 찾는다) / 그다음(천천히 따라간다)
  run: [3, 0.25, 2.25],                     // 이만큼 넘게 이어서 맞히면, 하나마다 이만큼씩 더 크게 오른다(마지막 값까지)
  drop: 0.5,                                // 한 번 틀렸을 때 내려가는 양은 이만큼까지
  slope: 1.1,                               // 난이도 한 단계의 차이가 얼마나 큰지
  range: [0.5, 5.5],                        // 실력의 끝. 1 과 5 의 바깥을 조금 남겨 두어 끝 단계에서 한두 문제로 바뀌지 않게 한다
  mix: [72, 18, 10]                         // 제 난이도 / 하나 쉬운 것 / 하나 어려운 것을 섞는 비율
};

/* 아이템: atk = 공격(심판이 STOP 을 들었을 때 쓰면 카드), fun = 처음 얻었을 때 알려 주는 말 */
const ITEMS = {
  balloon: { en: 'Water Balloon', atk: true, fun: 'Splash! It slows the puppy in front.' },
  duck: { en: 'Rubber Duck', atk: true, fun: 'A giant duck falls on the puppy in front!' },
  jelly: { en: 'Jellyfish', atk: true, fun: 'Zap! It stops number one.' },
  ink: { en: 'Octopus Ink', atk: true, fun: 'Ink for everybody in front!' },
  shield: { en: 'Bubble Shield', fun: 'It blocks one attack.' },
  fins: { en: 'Rocket Fins', fun: 'Super fast for three seconds!' },
  dolphin: { en: 'Dolphin Ride', fun: 'A dolphin pulls you. Hold on!' }
};
// 등수에 따라 나올 확률: 뒤처질수록 센 것이 나온다
function itemOdds(rank, n) { const k = n > 1 ? (rank - 1) / (n - 1) : 0; return [['balloon', 24], ['duck', 18], ['jelly', 4 + 20 * k], ['ink', 6 + 14 * k], ['shield', 26 - 18 * k], ['fins', 20], ['dolphin', 2 + 20 * k]]; }

/* 카드를 받는 까닭: [영어, 그림] */
const FOULS = {
  stop: ['STOP means stop!', '#stop ✋'],
  early: ['Too early! Wait for the beep!', '⏳ 🔔'],
  guess: ['No guessing! Think first!', '🎲 ❌ 🤔'],
  trick: ['I didn\'t say “Coach says”!', '#nosay'],                      // 「Coach says」 속임수 놀이: 속아서 움직였을 때
  out: ['Two cards! Sit out one turn!', '#bench']                       //   옐로카드가 두 장 모였을 때
};

/* 수영 모자: [이름, 모자 색, 옷 색, 열리는 레벨] */
const CAPS = [
  ['Sunny', '#ffd21f', '#ff5a4e', 1], ['Coral', '#ff5a4e', '#ffd21f', 1], ['Ocean', '#1d6bff', '#ffffff', 1], ['Mint', '#19c9a3', '#143a6b', 1],
  ['Grape', '#8a45d6', '#ffd21f', 3], ['Bubblegum', '#ff7fc0', '#6fe0ff', 5], ['Shark', '#5d6b7a', '#ff5a4e', 7], ['Gold', '#f5b400', '#1b1f2a', 9]
];

/* 강아지 생김새. en 이름(견종), fur 털, lite 주둥이·배, dark 귀·무늬, sock 발
   ear 귀: point 쫑긋 / bat 큰 귀 / semi 반쯤 접힘 / flop 늘어짐 / puff 방울털 / cord 땋은 털     tail 꼬리: curl 말림 / long 긴 / stub 짧은 / puff 방울 / plume 풍성
   mask 까만 주둥이, patch 눈가 얼룩, blaze 이마 흰 줄, brow 눈썹 점, cheek 볼살, bangs 눈 덮는 앞머리, snout 주둥이 길이, slim 얼굴 폭, leg 다리 길이, size 몸집, belly 배 */
const PUPS = {
  // 주인공이 고르는 강아지
  cream: { en: 'Cream', fur: '#f8dfb0', lite: '#fff8e8', dark: '#e2a65c', ear: 'semi', tail: 'curl' },
  choco: { en: 'Choco', fur: '#a56a45', lite: '#f3d6ae', dark: '#74452c', ear: 'flop', tail: 'long' },
  goguma: { en: 'Pumpkin', fur: '#f59c4e', lite: '#fff0d8', dark: '#d9762c', ear: 'point', tail: 'curl', cheek: true },
  jeom: { en: 'Dotty', fur: '#ffffff', lite: '#ffffff', dark: '#39394a', ear: 'flop', tail: 'long', patch: true },
  heug: { en: 'Sesame', fur: '#4b4654', lite: '#f3cf9b', dark: '#37323f', ear: 'point', tail: 'stub', brow: true, sock: '#f3cf9b' },
  jaebi: { en: 'Fluffy', fur: '#c9bfb6', lite: '#ffffff', dark: '#9a8c82', ear: 'flop', tail: 'plume', cheek: true },
  // 우리 가족
  bean: { en: 'Bean', fur: '#ffd38a', lite: '#fff6e0', dark: '#c9783a', ear: 'flop', tail: 'stub', cheek: true },
  dad: { en: 'Dad', fur: '#f3e6cf', lite: '#fffaf0', dark: '#d8b98c', ear: 'flop', tail: 'plume', cheek: true },
  mom: { en: 'Mom', fur: '#c98350', lite: '#ffe9c9', dark: '#96552e', ear: 'semi', tail: 'curl' },
  // 한국 친구들
  jindo: { en: 'Jindo', fur: '#fbeed6', lite: '#ffffff', dark: '#efcf9c', ear: 'point', tail: 'curl' },
  poodle: { en: 'Poodle', fur: '#d99a6c', lite: '#f3c8a0', dark: '#c17f51', ear: 'puff', tail: 'puff' },
  spitz: { en: 'Spitz', fur: '#ffffff', lite: '#ffffff', dark: '#f1ede6', ear: 'point', tail: 'plume', cheek: true },
  sigor: { en: 'Mixed breed', fur: '#e3b172', lite: '#fbe6c4', dark: '#6b4a35', ear: 'semi', tail: 'long', mask: true },
  sapsal: { en: 'Sapsali', fur: '#e7d3ac', lite: '#fff3d9', dark: '#d3b581', ear: 'cord', tail: 'plume', bangs: true },
  dachs: { en: 'Dachshund', fur: '#a65a34', lite: '#e9b27c', dark: '#7e3f22', ear: 'flop', tail: 'long', snout: 1.35, leg: .72 },
  maltese: { en: 'Maltese', fur: '#ffffff', lite: '#ffffff', dark: '#f4efe8', ear: 'puff', tail: 'plume', size: .92 },
  // 세계의 강아지들
  shiba: { en: 'Shiba Inu', fur: '#ee9a4d', lite: '#fff4e2', dark: '#dd8438', ear: 'point', tail: 'curl', cheek: true, brow: true, sock: '#fff4e2' },
  pug: { en: 'Pug', fur: '#f0d2a4', lite: '#f7e3c2', dark: '#4a3f42', ear: 'semi', tail: 'curl', mask: true, snout: .72, slim: 1.08, belly: 1.15 },
  thai: { en: 'Thai Ridgeback', fur: '#8a94a8', lite: '#c3cad8', dark: '#717b91', ear: 'bat', tail: 'long' },
  phuquoc: { en: 'Phu Quoc Ridgeback', fur: '#8c5a3c', lite: '#d9a878', dark: '#5f3a26', ear: 'point', tail: 'curl' },
  kinta: { en: 'Kintamani', fur: '#ffffff', lite: '#ffffff', dark: '#f0b483', ear: 'point', tail: 'plume', cheek: true },
  raja: { en: 'Rajapalayam', fur: '#fffaf2', lite: '#ffffff', dark: '#f3e2d0', ear: 'flop', tail: 'long', nose: '#e88f8f', slim: .94, snout: 1.15 },
  boston: { en: 'Boston Terrier', fur: '#3b3843', lite: '#ffffff', dark: '#2e2b36', ear: 'bat', tail: 'stub', blaze: true, snout: .8, sock: '#ffffff' },
  kelpie: { en: 'Kelpie', fur: '#b0592c', lite: '#e8b27a', dark: '#8b4320', ear: 'point', tail: 'long', snout: 1.15 },
  puddle: { en: 'Poodle', fur: '#fff3ee', lite: '#ffffff', dark: '#ffe1da', ear: 'puff', tail: 'puff', slim: .95 },
  levriero: { en: 'Italian Greyhound', fur: '#a9adb9', lite: '#f1f3f8', dark: '#8b90a0', ear: 'semi', tail: 'long', slim: .88, snout: 1.3, belly: .82, blaze: true },
  terrier: { en: 'Brazilian Terrier', fur: '#ffffff', lite: '#ffffff', dark: '#3a3338', ear: 'semi', tail: 'stub', patch: true },
  puli: { en: 'Puli', fur: '#45414f', lite: '#5a5566', dark: '#322f3b', ear: 'cord', tail: 'plume', bangs: true },
  newf: { en: 'Newfoundland', fur: '#3d3a46', lite: '#5b5564', dark: '#2f2c38', ear: 'flop', tail: 'plume', size: 1.12, belly: 1.12, cheek: true },
  dackel: { en: 'Dachshund', fur: '#5a3b30', lite: '#e3a063', dark: '#46291f', ear: 'flop', tail: 'long', snout: 1.35, leg: .72, brow: true, sock: '#e3a063' },
  corgi: { en: 'Corgi', fur: '#f0a050', lite: '#ffffff', dark: '#df8a38', ear: 'bat', tail: 'stub', blaze: true, leg: .74, sock: '#ffffff', cheek: true },
  vallhund: { en: 'Swedish Vallhund', fur: '#a8a08f', lite: '#f1e8d4', dark: '#7d7566', ear: 'point', tail: 'stub', leg: .82, cheek: true },
  coton: { en: 'Coton de Tulear', fur: '#ffffff', lite: '#ffffff', dark: '#efe6da', ear: 'puff', tail: 'plume', cheek: true, size: .95 }
};
const MY_PUPS = ['cream', 'choco', 'goguma', 'jeom', 'heug', 'jaebi'];

/* 세계의 강아지 선수들 (모두 지어낸 인물). pup = 생김새(PUPS), hi = 자기소개, pic = 자기소개 그림, s = 빠르기, w = 똑똑함, t = 장난기 (1 이 보통) */
const RIVALS = {
  town: [
    { en: 'Bori', c: 'kr', pup: 'jindo', hi: 'Hi! I like balls.', pic: '❤️ ⚽', s: 1.01, w: 1, t: 1 },
    { en: 'Mocha', c: 'kr', pup: 'poodle', hi: 'Hello! I can swim fast.', pic: '🏊 🚀', s: 1.03, w: 1.05, t: 0.6 },
    { en: 'Gamja', c: 'kr', pup: 'sigor', hi: "I'm hungry! Woof!", pic: '😋 🍖', s: 0.96, w: 0.9, t: 1.5 },
    { en: 'Gureum', c: 'kr', pup: 'spitz', hi: "Let's have fun!", pic: '😄 🎉', s: 0.99, w: 1.1, t: 0.7 },
    { en: 'Boksil', c: 'kr', pup: 'sapsal', hi: "I can't see! My hair is too long.", pic: '🙈 ❓', s: 1, w: 0.95, t: 1 },
    { en: 'Hodu', c: 'kr', pup: 'dachs', hi: 'My legs are short, but I am fast!', pic: '🦵 🚀', s: 1.02, w: 0.96, t: 1.4 },
    { en: 'Sarang', c: 'kr', pup: 'maltese', hi: 'Look! My cap is new.', pic: '#cap-pink ✨', s: 0.98, w: 1.02, t: 0.9 }
  ],
  asia: [
    { en: 'Haru', c: 'jp', pup: 'shiba', hi: "Hi, I'm Haru from Japan.", pic: '#flag-jp 👋', s: 1.03, w: 1.05, t: 0.7 },
    { en: 'Ming', c: 'cn', pup: 'pug', hi: "Hello! I'm from China. I love naps.", pic: '#flag-cn 😴', s: 1, w: 1.02, t: 1 },
    { en: 'Mali', c: 'th', pup: 'thai', hi: 'I like mangoes!', pic: '❤️ 🥭', s: 1.01, w: 1, t: 1.2 },
    { en: 'Linh', c: 'vn', pup: 'phuquoc', hi: "I'm from Vietnam. Nice to meet you!", pic: '#flag-vn 🤝', s: 1, w: 1.08, t: 0.8 },
    { en: 'Budi', c: 'id', pup: 'kinta', hi: 'I can hold my breath for a long time.', pic: '#hold ⏱️', s: 0.98, w: 0.95, t: 1.5 },
    { en: 'Arjun', c: 'in', pup: 'raja', hi: 'I practice every morning.', pic: '🌅 🏊', s: 1.01, w: 1.05, t: 0.9 }
  ],
  world: [
    { en: 'Max', c: 'us', pup: 'boston', hi: "I'm Max. I love water balloons!", pic: '🎈 💦 ❤️', s: 1.03, w: 0.96, t: 1.8 },
    { en: 'Ruby', c: 'au', pup: 'kelpie', hi: "G'day! I swim in the ocean.", pic: '🏊 🌊', s: 1.04, w: 1, t: 0.9 },
    { en: 'Leo', c: 'fr', pup: 'puddle', hi: 'Bonjour! Do you like my hair?', pic: '👋 💇 ❓', s: 1.03, w: 1.02, t: 1 },
    { en: 'Luca', c: 'it', pup: 'levriero', hi: 'I run fast, and I swim fast!', pic: '🏃 🏊 🚀', s: 1.02, w: 0.97, t: 1.2 },
    { en: 'Tiago', c: 'br', pup: 'terrier', hi: "I'm small, but I'm strong!", pic: '#small #strong', s: 1.02, w: 1, t: 1.3 },
    { en: 'Mila', c: 'hu', pup: 'puli', hi: 'My hair dries very, very slowly.', pic: '💦 🐌 ☀️', s: 1.02, w: 1.06, t: 0.6 },
    { en: 'Chloe', c: 'ca', pup: 'newf', hi: 'I like cold water. Brrr!', pic: '❤️ 💧 🥶', s: 1.05, w: 1.0, t: 0.8 },
    { en: 'Finn', c: 'de', pup: 'dackel', hi: 'I never give up.', pic: '#never', s: 1, w: 1.03, t: 0.8 },
    { en: 'Lily', c: 'gb', pup: 'corgi', hi: "Good luck! You'll need it!", pic: '🍀 😉', s: 1.01, w: 1.05, t: 1.1 },
    { en: 'Astrid', c: 'se', pup: 'vallhund', hi: 'Breathe in, breathe out.', pic: '#breathe 😌', s: 1.02, w: 1.02, t: 0.7 },
    { en: 'Tiana', c: 'mg', pup: 'coton', hi: "I'm from Madagascar. Hello, everyone!", pic: '#flag-mg 👋', s: 1.01, w: 1.05, t: 1 },
    { en: 'Haru', c: 'jp', pup: 'shiba', hi: 'We meet again!', pic: '👋 🔁', s: 1.02, w: 1.06, t: 0.8 }
  ]
};

/* 대회: lv = 출전할 수 있는 레벨, guest = 늘 나오는 선수(이야기의 맞수), dist = 거리(m), spd·wit·beat = 상대의 속도(m/s)·정답률·한 문제에 걸리는 초, atk = 아이템을 쓰는 간격(초), aim = 나를 노릴 확률, band = 거리가 벌어졌을 때 맞춰 주는 정도 */
const MEETS = [
  { id: 'town', en: 'Splash Cup', lv: 3, dist: 50, venue: 'town', who: 'town', guest: 'Max', spd: 1.12, wit: 0.52, beat: 5.8, atk: 17, aim: 0.25, band: 0.016, xp: 90 },
  { id: 'korea', en: 'Korea Kids Cup', lv: 5, dist: 100, venue: 'arena', who: 'town', spd: 1.18, wit: 0.58, beat: 5.4, atk: 16, aim: 0.32, band: 0.014, xp: 130 },
  { id: 'asia', en: 'Asia Cup', lv: 6, dist: 100, venue: 'sunset', who: 'asia', guest: 'Haru', spd: 1.24, wit: 0.63, beat: 5.2, atk: 15, aim: 0.36, band: 0.012, xp: 170 },
  { id: 'world', en: 'World Splash Championship', lv: 8, dist: 100, venue: 'night', who: 'world', guest: 'Max', spd: 1.30, wit: 0.68, beat: 5, atk: 14, aim: 0.4, band: 0.01, xp: 220 },
  { id: 'final', en: 'World Grand Final', lv: 10, dist: 200, venue: 'final', who: 'world', guest: 'Max', medley: true, spd: 1.29, wit: 0.7, beat: 4.9, atk: 14, aim: 0.42, band: 0.009, xp: 360 }
];
const MEET = Object.fromEntries(MEETS.map(m => [m.id, m]));
// 다섯 명을 뽑되 이야기의 맞수는 꼭 넣는다
function pickRivals(m) { const L = shuffle(RIVALS[m.who]), g = m.guest && RIVALS.world.concat(RIVALS.asia).find(r => r.en === m.guest && (m.who !== 'asia' || r.hi.includes('from'))), five = L.filter(r => !g || r.en !== g.en).slice(0, g ? 4 : 5); if (g) five.splice(rint(0, 4), 0, g); return five; }
