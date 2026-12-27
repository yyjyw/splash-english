/* ===== 게임 숫자와 등장인물 =====
   난이도·속도·레벨을 바꾸고 싶으면 이 파일만 고치면 된다. */

/* 영법: lv = 열리는 선수 레벨, spd = 빠르기 비율(실제 기록 차이를 따름) */
const STROKES = {
  free: { ko: '자유형', en: 'Freestyle', lv: 1, spd: 1, fun: '팔을 번갈아 쭉쭉! 가장 빠른 영법이에요.', tips: [['Kick! Kick! Kick!', '발로 물장구치기'], ['Pull the water!', '팔로 물 당기기'], ['Breathe to the side!', '옆으로 숨쉬기']] },
  back: { ko: '배영', en: 'Backstroke', lv: 2, spd: 0.92, fun: '하늘을 보고 누워서 가요.', tips: [['Look at the sky!', '하늘 보기'], ['Arms up and back!', '팔을 위로 뒤로'], ['Keep your belly up!', '배를 위로 올리기']] },
  breast: { ko: '평영', en: 'Breaststroke', lv: 3, spd: 0.84, fun: '개구리처럼 다리를 오므렸다 쫙!', tips: [['Pull! Breathe!', '당기고 숨쉬기'], ['Frog kick!', '개구리 발차기'], ['Glide!', '쭉 미끄러지기']] },
  fly: { ko: '접영', en: 'Butterfly', lv: 4, spd: 0.96, fun: '나비처럼 두 팔을 한꺼번에 훨훨!', tips: [['Dolphin kick!', '돌고래 발차기'], ['Both arms up!', '두 팔 함께 올리기'], ['Fly over the water!', '물 위를 날기']] }
};
const STROKE_IDS = Object.keys(STROKES);
const DIVE = { ko: '잠수', en: 'Diving', lv: 2, fun: '바닷속에서 글자 방울을 모아 낱말을 완성해요.' };
const MEDLEY = ['fly', 'back', 'breast', 'free'];                       // 개인 혼영 차례
const STAGES = [['첫걸음', '알파벳과 쉬운 낱말'], ['낱말 척척', '낱말, 반대말, 짧은 문장'], ['문장 도전', '문장, 대화, 수수께끼']];
const TITLES = [[1, '개헤엄 새내기'], [3, '첨벙 꿈나무'], [5, '물살 가르기 선수'], [7, '날쌘 물개'], [9, '국가대표'], [11, '바다의 전설'], [15, '물의 제왕']];

/* 레벨: 다음 레벨까지 필요한 점수 */
const needLv = n => 100 + 40 * (n - 1);             // 선수 레벨 n → n+1
const needSk = n => 50 + 20 * (n - 1);              // 영법·잠수 레벨 n → n+1 (10 이 끝)
function levelOf(xp, need, max) { let n = 1; while (n < max && xp >= need(n)) { xp -= need(n); n++; } const m = need(n); return { n, now: n >= max ? m : xp, need: m, k: n >= max ? 1 : xp / m }; }
const heroLv = () => levelOf(Store.d.xp, needLv, 30);
const skillLv = id => levelOf(Store.d[id], needSk, 10);
const titleOf = n => TITLES.filter(t => t[0] <= n).pop()[1];
const isOpen = lv => Store.d.set.open || heroLv().n >= lv;

/* 받는 점수 */
const REWARD = {
  lesson: { xp: [40, 50, 60], sk: [50, 60, 70] },                       // 수업·잠수: 별 1·2·3개일 때 선수 점수, 영법 점수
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
  wrong: [1.3, 0.42],                       // 틀리면 이 시간(초) 동안 이 비율로 느려진다
  gulps: 3,                                 // 물을 이만큼 먹으면 가라앉는다
  itemEvery: 3,                             // 몇 문제마다 아이템 문제가 나오나
  mercy: [6, 0.02],                         // 같은 대회에서 질 때마다(6번까지) 상대가 이만큼 느려지고 덜 맞힌다
  hasty: [0.9, 4],                          // 이 시간(초) 안에 찍어서 틀린 것이 이만큼 쌓이면 옐로카드
  limit: 16                                 // 한 문제를 기다려 주는 시간(초)
};

/* 아이템: atk = 공격(심판이 STOP 을 들었을 때 쓰면 카드) */
const ITEMS = {
  balloon: { en: 'Water Balloon', ko: '물풍선', atk: true, fun: '바로 앞 선수에게 철퍽! 느려져요.' },
  duck: { en: 'Rubber Duck', ko: '고무 오리', atk: true, fun: '앞 선수 머리 위로 커다란 오리가 풍덩!' },
  jelly: { en: 'Jellyfish', ko: '해파리', atk: true, fun: '1등 선수를 찌릿찌릿 멈추게 해요.' },
  ink: { en: 'Octopus Ink', ko: '문어 먹물', atk: true, fun: '내 앞의 모든 선수에게 먹물을 쏴요.' },
  shield: { en: 'Bubble Shield', ko: '방울 방패', fun: '공격을 한 번 막아 줘요.' },
  fins: { en: 'Rocket Fins', ko: '로켓 오리발', fun: '3초 동안 슝슝 빨라져요.' },
  dolphin: { en: 'Dolphin Ride', ko: '돌고래 타기', fun: '돌고래가 앞으로 데려다줘요!' }
};
// 등수에 따라 나올 확률: 뒤처질수록 센 것이 나온다
function itemOdds(rank, n) { const k = n > 1 ? (rank - 1) / (n - 1) : 0; return [['balloon', 24], ['duck', 18], ['jelly', 4 + 20 * k], ['ink', 6 + 14 * k], ['shield', 26 - 18 * k], ['fins', 20], ['dolphin', 2 + 20 * k]]; }

/* 카드를 받는 까닭 */
const FOULS = {
  stop: ['STOP 팻말일 때 공격했어요', 'STOP means stop!'],
  early: ['신호보다 먼저 출발했어요', 'Wait for the beep!'],
  guess: ['생각하지 않고 마구 찍었어요', 'Think first!']
};

/* 수영 모자: [이름, 모자 색, 옷 색, 열리는 레벨] */
const CAPS = [
  ['Sunny', '#ffd21f', '#ff5a4e', 1], ['Coral', '#ff5a4e', '#ffd21f', 1], ['Ocean', '#1d6bff', '#ffffff', 1], ['Mint', '#19c9a3', '#143a6b', 1],
  ['Grape', '#8a45d6', '#ffd21f', 3], ['Bubblegum', '#ff7fc0', '#6fe0ff', 5], ['Shark', '#5d6b7a', '#ff5a4e', 7], ['Gold', '#f5b400', '#1b1f2a', 9]
];

/* 강아지 생김새. fur 털, lite 주둥이·배, dark 귀·무늬, sock 발
   ear 귀: point 쫑긋 / bat 큰 귀 / semi 반쯤 접힘 / flop 늘어짐 / puff 방울털 / cord 땋은 털     tail 꼬리: curl 말림 / long 긴 / stub 짧은 / puff 방울 / plume 풍성
   mask 까만 주둥이, patch 눈가 얼룩, blaze 이마 흰 줄, brow 눈썹 점, cheek 볼살, bangs 눈 덮는 앞머리, snout 주둥이 길이, slim 얼굴 폭, leg 다리 길이, size 몸집, belly 배 */
const PUPS = {
  // 주인공이 고르는 강아지
  cream: { ko: '크림', fur: '#f8dfb0', lite: '#fff8e8', dark: '#e2a65c', ear: 'semi', tail: 'curl' },
  choco: { ko: '초코', fur: '#a56a45', lite: '#f3d6ae', dark: '#74452c', ear: 'flop', tail: 'long' },
  goguma: { ko: '고구마', fur: '#f59c4e', lite: '#fff0d8', dark: '#d9762c', ear: 'point', tail: 'curl', cheek: true },
  jeom: { ko: '점박이', fur: '#ffffff', lite: '#ffffff', dark: '#39394a', ear: 'flop', tail: 'long', patch: true },
  heug: { ko: '흑임자', fur: '#4b4654', lite: '#f3cf9b', dark: '#37323f', ear: 'point', tail: 'stub', brow: true, sock: '#f3cf9b' },
  jaebi: { ko: '재롱이', fur: '#c9bfb6', lite: '#ffffff', dark: '#9a8c82', ear: 'flop', tail: 'plume', cheek: true },
  // 우리 가족
  bean: { ko: '콩이', fur: '#ffd38a', lite: '#fff6e0', dark: '#c9783a', ear: 'flop', tail: 'stub', cheek: true },
  dad: { ko: '아빠', fur: '#f3e6cf', lite: '#fffaf0', dark: '#d8b98c', ear: 'flop', tail: 'plume', cheek: true },
  mom: { ko: '엄마', fur: '#c98350', lite: '#ffe9c9', dark: '#96552e', ear: 'semi', tail: 'curl' },
  // 한국 친구들
  jindo: { ko: '진돗개', fur: '#fbeed6', lite: '#ffffff', dark: '#efcf9c', ear: 'point', tail: 'curl' },
  poodle: { ko: '푸들', fur: '#d99a6c', lite: '#f3c8a0', dark: '#c17f51', ear: 'puff', tail: 'puff' },
  spitz: { ko: '스피츠', fur: '#ffffff', lite: '#ffffff', dark: '#f1ede6', ear: 'point', tail: 'plume', cheek: true },
  sigor: { ko: '시고르자브종', fur: '#e3b172', lite: '#fbe6c4', dark: '#6b4a35', ear: 'semi', tail: 'long', mask: true },
  sapsal: { ko: '삽살개', fur: '#e7d3ac', lite: '#fff3d9', dark: '#d3b581', ear: 'cord', tail: 'plume', bangs: true },
  dachs: { ko: '닥스훈트', fur: '#a65a34', lite: '#e9b27c', dark: '#7e3f22', ear: 'flop', tail: 'long', snout: 1.35, leg: .72 },
  maltese: { ko: '말티즈', fur: '#ffffff', lite: '#ffffff', dark: '#f4efe8', ear: 'puff', tail: 'plume', size: .92 },
  // 세계의 강아지들
  shiba: { ko: '시바견', fur: '#ee9a4d', lite: '#fff4e2', dark: '#dd8438', ear: 'point', tail: 'curl', cheek: true, brow: true, sock: '#fff4e2' },
  pug: { ko: '퍼그', fur: '#f0d2a4', lite: '#f7e3c2', dark: '#4a3f42', ear: 'semi', tail: 'curl', mask: true, snout: .72, slim: 1.08, belly: 1.15 },
  thai: { ko: '타이 리지백', fur: '#8a94a8', lite: '#c3cad8', dark: '#717b91', ear: 'bat', tail: 'long' },
  phuquoc: { ko: '푸꾸옥 리지백', fur: '#8c5a3c', lite: '#d9a878', dark: '#5f3a26', ear: 'point', tail: 'curl' },
  kinta: { ko: '킨타마니', fur: '#ffffff', lite: '#ffffff', dark: '#f0b483', ear: 'point', tail: 'plume', cheek: true },
  raja: { ko: '라자팔라얌', fur: '#fffaf2', lite: '#ffffff', dark: '#f3e2d0', ear: 'flop', tail: 'long', nose: '#e88f8f', slim: .94, snout: 1.15 },
  boston: { ko: '보스턴 테리어', fur: '#3b3843', lite: '#ffffff', dark: '#2e2b36', ear: 'bat', tail: 'stub', blaze: true, snout: .8, sock: '#ffffff' },
  kelpie: { ko: '켈피', fur: '#b0592c', lite: '#e8b27a', dark: '#8b4320', ear: 'point', tail: 'long', snout: 1.15 },
  puddle: { ko: '푸들', fur: '#fff3ee', lite: '#ffffff', dark: '#ffe1da', ear: 'puff', tail: 'puff', slim: .95 },
  levriero: { ko: '이탈리안 그레이하운드', fur: '#a9adb9', lite: '#f1f3f8', dark: '#8b90a0', ear: 'semi', tail: 'long', slim: .88, snout: 1.3, belly: .82, blaze: true },
  terrier: { ko: '브라질리언 테리어', fur: '#ffffff', lite: '#ffffff', dark: '#3a3338', ear: 'semi', tail: 'stub', patch: true },
  puli: { ko: '풀리', fur: '#45414f', lite: '#5a5566', dark: '#322f3b', ear: 'cord', tail: 'plume', bangs: true },
  newf: { ko: '뉴펀들랜드', fur: '#3d3a46', lite: '#5b5564', dark: '#2f2c38', ear: 'flop', tail: 'plume', size: 1.12, belly: 1.12, cheek: true },
  dackel: { ko: '닥스훈트', fur: '#5a3b30', lite: '#e3a063', dark: '#46291f', ear: 'flop', tail: 'long', snout: 1.35, leg: .72, brow: true, sock: '#e3a063' },
  corgi: { ko: '웰시 코기', fur: '#f0a050', lite: '#ffffff', dark: '#df8a38', ear: 'bat', tail: 'stub', blaze: true, leg: .74, sock: '#ffffff', cheek: true },
  vallhund: { ko: '스웨디시 발훈트', fur: '#a8a08f', lite: '#f1e8d4', dark: '#7d7566', ear: 'point', tail: 'stub', leg: .82, cheek: true },
  coton: { ko: '꼬똥 드 툴레아', fur: '#ffffff', lite: '#ffffff', dark: '#efe6da', ear: 'puff', tail: 'plume', cheek: true, size: .95 }
};
const MY_PUPS = ['cream', 'choco', 'goguma', 'jeom', 'heug', 'jaebi'];

/* 세계의 강아지 선수들 (모두 지어낸 인물). pup = 생김새(PUPS), hi = 자기소개, s = 빠르기, w = 똑똑함, t = 장난기 (1 이 보통) */
const RIVALS = {
  town: [
    { en: 'Bori', ko: '보리', c: 'kr', pup: 'jindo', hi: 'Hi! I like balls.', hiKo: '안녕! 나는 공을 좋아해.', s: 1.01, w: 1, t: 1 },
    { en: 'Mocha', ko: '모카', c: 'kr', pup: 'poodle', hi: 'Hello! I can swim fast.', hiKo: '안녕! 나는 빨리 수영할 수 있어.', s: 1.03, w: 1.05, t: 0.6 },
    { en: 'Gamja', ko: '감자', c: 'kr', pup: 'sigor', hi: "I'm hungry! Woof!", hiKo: '나 배고파! 멍!', s: 0.96, w: 0.9, t: 1.5 },
    { en: 'Gureum', ko: '구름', c: 'kr', pup: 'spitz', hi: "Let's have fun!", hiKo: '재미있게 하자!', s: 0.99, w: 1.1, t: 0.7 },
    { en: 'Boksil', ko: '복실', c: 'kr', pup: 'sapsal', hi: "I can't see! My hair is too long.", hiKo: '앞이 안 보여! 털이 너무 길어.', s: 1, w: 0.95, t: 1 },
    { en: 'Hodu', ko: '호두', c: 'kr', pup: 'dachs', hi: 'My legs are short, but I am fast!', hiKo: '다리는 짧지만 나는 빨라!', s: 1.02, w: 0.96, t: 1.4 },
    { en: 'Sarang', ko: '사랑', c: 'kr', pup: 'maltese', hi: 'Look! My cap is new.', hiKo: '이거 봐! 내 모자 새거야.', s: 0.98, w: 1.02, t: 0.9 }
  ],
  asia: [
    { en: 'Haru', ko: '하루', c: 'jp', pup: 'shiba', hi: "Hi, I'm Haru from Japan.", hiKo: '안녕, 나는 일본에서 온 하루야.', s: 1.03, w: 1.05, t: 0.7 },
    { en: 'Ming', ko: '밍', c: 'cn', pup: 'pug', hi: "Hello! I'm from China. I love naps.", hiKo: '안녕! 나는 중국에서 왔어. 낮잠을 좋아해.', s: 1, w: 1.02, t: 1 },
    { en: 'Mali', ko: '말리', c: 'th', pup: 'thai', hi: 'I like mangoes!', hiKo: '나는 망고를 좋아해!', s: 1.01, w: 1, t: 1.2 },
    { en: 'Linh', ko: '린', c: 'vn', pup: 'phuquoc', hi: "I'm from Vietnam. Nice to meet you!", hiKo: '나는 베트남에서 왔어. 만나서 반가워!', s: 1, w: 1.08, t: 0.8 },
    { en: 'Budi', ko: '부디', c: 'id', pup: 'kinta', hi: 'I can hold my breath for a long time.', hiKo: '나는 숨을 오래 참을 수 있어.', s: 0.98, w: 0.95, t: 1.5 },
    { en: 'Arjun', ko: '아르준', c: 'in', pup: 'raja', hi: 'I practice every morning.', hiKo: '나는 매일 아침 연습해.', s: 1.01, w: 1.05, t: 0.9 }
  ],
  world: [
    { en: 'Max', ko: '맥스', c: 'us', pup: 'boston', hi: "I'm Max. I love water balloons!", hiKo: '나는 맥스. 물풍선을 정말 좋아해!', s: 1.03, w: 0.96, t: 1.8 },
    { en: 'Ruby', ko: '루비', c: 'au', pup: 'kelpie', hi: "G'day! I swim in the ocean.", hiKo: '안녕! 나는 바다에서 수영해.', s: 1.04, w: 1, t: 0.9 },
    { en: 'Leo', ko: '레오', c: 'fr', pup: 'puddle', hi: 'Bonjour! Do you like my hair?', hiKo: '봉주르! 내 머리 어때?', s: 1.03, w: 1.02, t: 1 },
    { en: 'Luca', ko: '루카', c: 'it', pup: 'levriero', hi: 'I run fast, and I swim fast!', hiKo: '나는 달리기도 수영도 빨라!', s: 1.02, w: 0.97, t: 1.2 },
    { en: 'Tiago', ko: '티아고', c: 'br', pup: 'terrier', hi: "I'm small, but I'm strong!", hiKo: '나는 작지만 힘이 세!', s: 1.02, w: 1, t: 1.3 },
    { en: 'Mila', ko: '밀라', c: 'hu', pup: 'puli', hi: 'My hair dries very, very slowly.', hiKo: '내 털은 아주아주 천천히 말라.', s: 1.02, w: 1.06, t: 0.6 },
    { en: 'Chloe', ko: '클로이', c: 'ca', pup: 'newf', hi: 'I like cold water. Brrr!', hiKo: '나는 찬물이 좋아. 부르르!', s: 1.05, w: 1.0, t: 0.8 },
    { en: 'Finn', ko: '핀', c: 'de', pup: 'dackel', hi: 'I never give up.', hiKo: '나는 절대 포기하지 않아.', s: 1, w: 1.03, t: 0.8 },
    { en: 'Lily', ko: '릴리', c: 'gb', pup: 'corgi', hi: "Good luck! You'll need it!", hiKo: '행운을 빌어! 필요할 거야!', s: 1.01, w: 1.05, t: 1.1 },
    { en: 'Astrid', ko: '아스트리드', c: 'se', pup: 'vallhund', hi: 'Breathe in, breathe out.', hiKo: '숨 들이쉬고, 내쉬고.', s: 1.02, w: 1.02, t: 0.7 },
    { en: 'Tiana', ko: '티아나', c: 'mg', pup: 'coton', hi: "I'm from Madagascar. Hello, everyone!", hiKo: '나는 마다가스카르에서 왔어. 모두 안녕!', s: 1.01, w: 1.05, t: 1 },
    { en: 'Haru', ko: '하루', c: 'jp', pup: 'shiba', hi: 'We meet again!', hiKo: '우리 또 만났네!', s: 1.02, w: 1.06, t: 0.8 }
  ]
};

/* 대회: lv = 출전할 수 있는 레벨, guest = 늘 나오는 선수(이야기의 맞수), dist = 거리(m), spd·wit·beat = 상대의 속도(m/s)·정답률·한 문제에 걸리는 초, atk = 아이템을 쓰는 간격(초), aim = 나를 노릴 확률, band = 거리가 벌어졌을 때 맞춰 주는 정도 */
const MEETS = [
  { id: 'town', ko: '동네 수영 대회', en: 'Splash Cup', lv: 3, dist: 50, venue: 'town', who: 'town', guest: 'Max', spd: 1.12, wit: 0.52, beat: 5.8, atk: 17, aim: 0.25, band: 0.016, xp: 90 },
  { id: 'korea', ko: '전국 어린이 대회', en: 'Korea Kids Cup', lv: 5, dist: 100, venue: 'arena', who: 'town', spd: 1.18, wit: 0.58, beat: 5.4, atk: 16, aim: 0.32, band: 0.014, xp: 130 },
  { id: 'asia', ko: '아시아 대회', en: 'Asia Cup', lv: 6, dist: 100, venue: 'sunset', who: 'asia', guest: 'Haru', spd: 1.24, wit: 0.63, beat: 5.2, atk: 15, aim: 0.36, band: 0.012, xp: 170 },
  { id: 'world', ko: '세계 선수권', en: 'World Splash Championship', lv: 8, dist: 100, venue: 'night', who: 'world', guest: 'Max', spd: 1.30, wit: 0.68, beat: 5, atk: 14, aim: 0.4, band: 0.01, xp: 220 },
  { id: 'final', ko: '월드 그랜드 파이널', en: 'World Grand Final', lv: 10, dist: 200, venue: 'final', who: 'world', guest: 'Max', medley: true, spd: 1.29, wit: 0.7, beat: 4.9, atk: 14, aim: 0.42, band: 0.009, xp: 360 }
];
const MEET = Object.fromEntries(MEETS.map(m => [m.id, m]));
// 다섯 명을 뽑되 이야기의 맞수는 꼭 넣는다
function pickRivals(m) { const L = shuffle(RIVALS[m.who]), g = m.guest && RIVALS.world.concat(RIVALS.asia).find(r => r.en === m.guest && (m.who !== 'asia' || r.hi.includes('from'))), five = L.filter(r => !g || r.en !== g.en).slice(0, g ? 4 : 5); if (g) five.splice(rint(0, 4), 0, g); return five; }
