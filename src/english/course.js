// 영어 과정: 월드 → 단계 → 한 판의 짜임. 문제 고르기(아이 실력 맞춤)도 여기서 한다
import * as A from './w1a.js';
import * as B from './w1b.js';
import { PIC } from './pics.js';
import { prologue, intros, outros, gags } from './story1.js';
import { CFG } from '../config.js';
export { prologue, intros, outros, gags, PIC };
export const calls = B.calls, rules = B.rules, strokes = A.strokes5;
// 판의 짜임(plan): G 답 카드(그 단계의 문제 아무거나) · P 친구 찾기 · C 주문 · B 문장 만들기 · W 보고 답하기 · K 코치의 외침 · S 영법 배우기 · R 규칙 구역
//                 line weave hop under ramp ducks 는 조개와 장애물
export const STAGES = [
  { id: '1-1', n: 1, name: 'Get Ready!', goal: 'Things we need', icon: 'goggles', bank: A.s1, plan: 'line G G hop G weave G K G under G G', side: [['yard', 'garden'], ['garden', 'yard'], ['beach', 'garden']], cross: 'gate - tubearch', tip: [['goggles', 'You wear goggles to see underwater.'], ['cap', 'A cap is for your head.'], ['sunscreen', 'Sunscreen protects your skin from the sun.']] },
  { id: '1-2', n: 2, name: 'Who Is It?', goal: 'Describe people', icon: 'sunglasses', bank: A.s2, plan: 'weave P P ducks P G hop P P K G P', side: [['garden', 'garden'], ['yard', 'beach'], ['garden', 'yard']], cross: '- bridge -', tip: [['cap', 'She is wearing a red cap.'], ['balloon', 'He is holding a balloon.'], ['ladder', 'Dad is the tallest one.']] },
  { id: '1-3', n: 3, name: 'Snack Rush', goal: 'Order food politely', icon: 'hot dog', bank: A.s3, plan: 'line C G hop C G ramp C G C G', side: [['snacks', 'beach'], ['beach', 'snacks'], ['yard', 'snacks']], cross: 'tubearch - -', tip: [['hot dog', "I'd like two hot dogs, please."], ['juice', 'Can I have some juice, please?'], ['cake', "No, thanks. I'm full."]] },
  { id: '1-4', n: 4, name: 'Say It Right', goal: 'Put words in order', icon: 'pencil', bank: A.s4, plan: 'weave B G ducks B B under G B K B', side: [['beach', 'garden'], ['garden', 'slides'], ['yard', 'yard']], cross: '- slidecross -', tip: [['goggles', 'Can I borrow your goggles?'], ['alarm clock', 'Do you know the time?'], ['snowflake', 'My feet are freezing!']] },
  { id: '1-5', n: 5, name: 'Free Swim!', goal: 'Move your body', icon: 'leg', bank: A.s5, learn: 'free', plan: 'line G S0 G hop G S1 G ramp G S2', side: [['slides', 'yard'], ['yard', 'slides'], ['garden', 'beach']], cross: 'gate - bridge', tip: [['hand', 'Reach with your right arm.'], ['leg', 'Kick your legs.'], ['nose', 'Turn your head and breathe.']] },
  { id: '1-6', n: 6, name: 'What Happened?', goal: 'Talk about the past', icon: 'camera', bank: B.s6, plan: 'weave W G hop W G K W G under G G', side: [['beach', 'beach'], ['snacks', 'yard'], ['garden', 'garden']], cross: '- tubearch -', tip: [['duck', 'Bean lost her duck.'], ['door', 'Max pushed the door.'], ['school', 'We went to the pool yesterday.']] },
  { id: '1-7', n: 7, name: 'Where Is Bean?', goal: 'Say where things are', icon: 'box', bank: B.s7, plan: 'ducks P G K P G ramp P K G P', side: [['garden', 'slides'], ['slides', 'garden'], ['beach', 'yard']], cross: 'bridge - slidecross', tip: [['box', 'Bean is behind the box.'], ['ball', 'She is between two balls.'], ['chair', 'The towel fell off the chair.']] },
  { id: '1-8', n: 8, name: 'Why? Because!', goal: 'Give reasons', icon: 'brain', bank: B.s8, plan: 'line G G weave G G hop G K G G', side: [['yard', 'snacks'], ['slides', 'slides'], ['beach', 'garden']], cross: '- - tubearch', tip: [['sun', "I'm eating ice cream because it's hot today."], ['rain', "It's raining, so let's stay inside."], ['bed', 'We rest after lunch so our stomachs feel better.']] },
  { id: '1-9', n: 9, name: 'Chat Relay', goal: 'Have a conversation', icon: 'phone', bank: B.s9, plan: 'weave G G ramp G G ducks G G K G G', side: [['snacks', 'slides'], ['garden', 'beach'], ['stadium', 'yard']], cross: 'tubearch - bridge', tip: [['hand', 'Nice to meet you, too!'], ['gift', "Yes, I'd love to."], ['medal', "Don't worry. You'll do great."]] },
  { id: '1-10', n: 10, name: 'School Cup', goal: 'Race against Max!', icon: 'trophy', bank: B.s10, race: true, plan: 'line G ramp G X G R0 G hop X G R1 G under G G', side: [['stadium', 'stadium'], ['stadium', 'stadium'], ['stadium', 'stadium']], cross: 'gate - -', tip: [['penguin', 'Start when you hear the whistle.'], ['star', "Don't give up! You are almost there!"], ['trophy', 'You are in first place!']] },
];
export const WORLDS = [{ n: 1, name: 'Splash School' }, { n: 2, name: 'Jungle River' }, { n: 3, name: 'Coral Bay' }, { n: 4, name: 'Frosty Fjord' }, { n: 5, name: 'Sunken City' }, { n: 6, name: 'World Championship' }];
// 문제마다 번호표를 붙인다(되풀이 복습에 쓴다)
STAGES.forEach(s => s.bank.forEach((q, i) => { q.id = s.id + '/' + i; })); export const byId = Object.fromEntries(STAGES.flatMap(s => s.bank.map(q => [q.id, q])));
const R = Math.random;
// 아이 실력 lv 에 가까운 문제를, 최근에 안 나온 것부터 고른다
export function choose(bank, kind, lv, used, seen) {
  let L = bank.filter(q => (kind === 'any' || q.k === kind) && !used.has(q.id)); if (!L.length) L = bank.filter(q => !used.has(q.id)); if (!L.length) L = bank; const cost = q => Math.max(0, Math.abs(q.d - lv) - CFG.levelGap) * 3 + (q.d < lv - 1 ? 2 : 0) + (seen[q.id] ? 1.6 / (1 + (seen.$ - seen[q.id])) + .5 : 0) + R() * 1.2; let b = null, m = 1e9; for (const q of L) { const c = cost(q); if (c < m) { m = c; b = q; } } used.add(b.id); return b;
}
export const pool = (L, lv) => { const n = L.filter(c => Math.abs(c.d - lv) <= 1.2); return n.length >= 3 ? n : L.filter(c => c.d <= Math.max(2, lv + 1)); };
