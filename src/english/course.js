// 영어 과정: 월드 → 단계 → 한 판의 짜임. 문제 고르기(아이 실력 맞춤)도 여기서 한다
import * as A from './w1a.js';
import * as B from './w1b.js';
import { PIC } from './pics.js';
import * as C2 from './w2a.js';
import * as D2 from './w2b.js';
import { prologue, intros as intros1, outros as outros1, gags } from './story1.js';
import { intros2, outros2 } from './story2.js';
import { CFG } from '../config.js';
import { lands } from '../world/lands.js';
export { prologue, gags, PIC };
export const intros = { ...intros1, ...intros2 }, outros = { ...outros1, ...outros2 };
export const calls = B.calls, rules = B.rules, strokes = A.strokes5;
// 판의 짜임(plan): G 답 카드(그 단계의 문제 아무거나) · P 친구 찾기 · C 주문 · B 문장 만들기 · W 보고 답하기 · K 코치의 외침 · S 영법 배우기 · R 규칙 구역
//                 line weave hop under ramp ducks 는 조개와 장애물
export const STAGES = [
  { id: '1-1', n: 1, mood: 'morning', name: 'Get Ready!', goal: 'Things we need', icon: 'goggles', bank: A.s1, plan: 'line G G hop G weave G K G under G G', land: 'school', cross: 'gate - rings', tip: [['goggles', 'You wear goggles to see underwater.'], ['cap', 'A cap is for your head.'], ['sunscreen', 'Sunscreen protects your skin from the sun.']] },
  { id: '1-2', n: 2, mood: 'noon', name: 'Who Is It?', goal: 'Describe people', icon: 'sunglasses', bank: A.s2, plan: 'weave P P ducks P G hop P P K G P', land: 'plaza', cross: '- bridge -', tip: [['cap', 'She is wearing a red cap.'], ['balloon', 'He is holding a balloon.'], ['ladder', 'Dad is the tallest one.']] },
  { id: '1-3', n: 3, mood: 'golden', name: 'Snack Rush', goal: 'Order food politely', icon: 'hot dog', bank: A.s3, plan: 'line C G hop C G ramp C G C G', land: 'snack', cross: 'donut - -', tip: [['hot dog', "I'd like two hot dogs, please."], ['juice', 'Can I have some juice, please?'], ['cake', "No, thanks. I'm full."]] },
  { id: '1-4', n: 4, mood: 'windy', name: 'Say It Right', goal: 'Put words in order', icon: 'pencil', bank: A.s4, plan: 'weave B G ducks B B under G B K B', land: 'mill', cross: '- fence -', tip: [['goggles', 'Can I borrow your goggles?'], ['alarm clock', 'Do you know the time?'], ['snowflake', 'My feet are freezing!']] },
  { id: '1-5', n: 5, mood: 'candy', name: 'Free Swim!', goal: 'Move your body', icon: 'leg', bank: A.s5, learn: 'free', plan: 'line G S0 G hop G S1 G ramp G S2', land: 'park', cross: 'octo - slide', tip: [['hand', 'Reach with your right arm.'], ['leg', 'Kick your legs.'], ['nose', 'Turn your head and breathe.']] },
  { id: '1-6', n: 6, mood: 'sunset', name: 'What Happened?', goal: 'Talk about the past', icon: 'camera', bank: B.s6, plan: 'weave W G hop W G K W G under G G', land: 'beach', cross: '- whale -', tip: [['duck', 'Bean lost her duck.'], ['door', 'Max pushed the door.'], ['school', 'We went to the pool yesterday.']] },
  { id: '1-7', n: 7, mood: 'forest', name: 'Where Is Bean?', goal: 'Say where things are', icon: 'box', bank: B.s7, plan: 'ducks P G K P G ramp P K G P', land: 'forest', cross: 'rope - stones', tip: [['box', 'Bean is behind the box.'], ['ball', 'She is between two balls.'], ['chair', 'The towel fell off the chair.']] },
  { id: '1-8', n: 8, mood: 'aqua', name: 'Why? Because!', goal: 'Give reasons', icon: 'brain', bank: B.s8, plan: 'line G G weave G G hop G K G G', land: 'aqua', cross: '- glass -', tip: [['sun', "I'm eating ice cream because it's hot today."], ['rain', "It's raining, so let's stay inside."], ['bed', 'We rest after lunch so our stomachs feel better.']] },
  { id: '1-9', n: 9, mood: 'night', name: 'Chat Relay', goal: 'Have a conversation', icon: 'phone', bank: B.s9, plan: 'weave G G ramp G G ducks G G K G G', land: 'night', cross: 'lantern - -', tip: [['hand', 'Nice to meet you, too!'], ['gift', "Yes, I'd love to."], ['medal', "Don't worry. You'll do great."]] },
  { id: '1-10', n: 10, mood: 'arena', name: 'School Cup', goal: 'Race against Max!', icon: 'trophy', bank: B.s10, race: true, plan: 'line G ramp G X G R0 G hop X G R1 G under G G', land: 'arena', cross: 'cup - -', tip: [['penguin', 'Start when you hear the whistle.'], ['star', "Don't give up! You are almost there!"], ['trophy', 'You are in first place!']] },
  // ── 월드 2 「Jungle River」: 어제 있었던 일을 이야기하기. 3단계에서 배영을 배운다 ──
  { id: '2-1', n: 11, mood: 'forest', name: 'Jungle Diary', goal: 'Say what you did', icon: 'boat', bank: C2.s1, plan: 'line G G hop G weave G K G under G G', land: 'jungle', cross: 'rope - stones', tip: [['boat', 'Yesterday, we sailed to Jungle River.'], ['rain', 'Last night, it rained a lot.'], ['door', 'Pip opened the door and walked in.']] },
  { id: '2-2', n: 12, mood: 'jgold', name: 'What Did You See?', goal: 'Went, saw, ate, found', icon: 'crocodile', bank: C2.s2, plan: 'weave G B ducks G G hop B G K B G', land: 'jungle', cross: '- bridge -', tip: [['fish', 'Bean caught a fish, but it swam away.'], ['monkey', 'The monkey took my banana and ran away.'], ['fire', 'We sang songs around the fire.']] },
  { id: '2-3', n: 13, mood: 'jnoon', name: 'Back Float!', goal: 'Swim on your back', icon: 'cloud', bank: C2.s3, learn: 'back', strokes: C2.strokes3, plan: 'line G S0 G hop G S1 G ramp G S2', land: 'ruins', cross: 'stones - rope', tip: [['cloud', 'Lie on your back and look up at the sky.'], ['ear', 'Put your ears in the water.'], ['leg', 'Keep your legs straight and kick.']] },
  { id: '2-4', n: 14, mood: 'jsunset', name: "Did You? I Didn't!", goal: 'Ask about the past', icon: 'parrot', bank: C2.s4, plan: 'weave B G ducks B B under G B K B', land: 'ruins', cross: '- rope -', tip: [['parrot', 'Did you see the parrot? Yes, I did.'], ['fish', "Dad didn't catch any fish."], ['bed', 'Did you sleep well last night?']] },
  { id: '2-5', n: 15, mood: 'jnight', name: 'Story Time', goal: 'First, then, finally', icon: 'book', bank: C2.s5, plan: 'line G B hop G G ramp B G K G B', land: 'jungle', cross: 'lantern - -', tip: [['boat', 'First, we got on the boat.'], ['rainbow', 'Then, a rainbow came out.'], ['map', 'Finally, we found the map!']] },
  { id: '2-6', n: 16, mood: 'jmorn', name: 'Who Did It?', goal: 'Follow the clues', icon: 'key', bank: D2.s6, plan: 'weave P P ducks P G hop P P K G P', land: 'canyon', cross: '- bridge -', tip: [['hot dog', 'Someone took my hot dog! Who took it?'], ['cap', 'The thief was wearing a red cap.'], ['book', 'I was reading a book at eight o\'clock.']] },
  { id: '2-7', n: 17, mood: 'jcandy', name: 'Jungle Market', goal: 'How many? How much?', icon: 'mango', bank: D2.s7, plan: 'line C G hop C G ramp C G C G', land: 'market', cross: 'lantern - -', tip: [['mango', 'I bought three mangoes yesterday.'], ['banana', 'How many bananas did you buy?'], ['juice', 'How much juice do you want?']] },
  { id: '2-8', n: 18, mood: 'jgold', name: 'When I Was Little', goal: 'Could, used to, had to', icon: 'camera', bank: D2.s8, plan: 'line G B hop G G ramp B G K G B', land: 'ruins', cross: 'stones - rope', tip: [['bed', "When I was a baby, I couldn't walk."], ['ladder', "Miso couldn't ride a bike until she was six."], ['camera', 'Dad used to have long hair.']] },
  { id: '2-9', n: 19, mood: 'jnight', name: 'Campfire Tales', goal: 'Read a little story', icon: 'fire', bank: D2.s9, plan: 'weave G G ramp G G ducks G G K G G', land: 'canyon', cross: 'lantern - rope', tip: [['fire', 'Read the little story. Then answer.'], ['frog', 'It was only a frog!'], ['star', 'Only Bean saw the shooting star.']] },
  { id: '2-10', n: 20, mood: 'jsunset', name: 'River Race', goal: 'Race Max down the river!', icon: 'medal', bank: D2.s10, race: true, plan: 'line G ramp G X G R0 G hop X G R1 G under G G', land: 'market', cross: 'cup - -', tip: [['penguin', 'The whistle blew, and the swimmers jumped in!'], ['banana', 'Max threw a banana at me!'], ['medal', 'It was the most exciting race I have ever seen!']] },
];
export const WORLDS = [{ n: 1, name: 'Splash School' }, { n: 2, name: 'Jungle River' }, { n: 3, name: 'Coral Bay' }, { n: 4, name: 'Frosty Fjord' }, { n: 5, name: 'Sunken City' }, { n: 6, name: 'World Championship' }];
STAGES.forEach(s => { s.side = lands(s.land); [s.w, s.i] = s.id.split('-').map(Number); });
// 한 월드의 단계들(지도 한 장에 열 자리)
export const stagesOf = w => STAGES.filter(s => s.w === w), SLOTS = 10;
// 문제마다 번호표를 붙인다(되풀이 복습에 쓴다)
STAGES.forEach(s => s.bank.forEach((q, i) => { q.id = s.id + '/' + i; })); export const byId = Object.fromEntries(STAGES.flatMap(s => s.bank.map(q => [q.id, q])));
const R = Math.random;
// 아이 실력 lv 에 가까운 문제를, 최근에 안 나온 것부터 고른다
export function choose(bank, kind, lv, used, seen) {
  let L = bank.filter(q => (kind === 'any' || q.k === kind) && !used.has(q.id)); if (!L.length) L = bank.filter(q => !used.has(q.id)); if (!L.length) L = bank; const cost = q => Math.max(0, Math.abs(q.d - lv) - CFG.levelGap) * 3 + (q.d < lv - 1 ? 2 : 0) + (seen[q.id] ? 1.6 / (1 + (seen.$ - seen[q.id])) + .5 : 0) + R() * 1.2; let b = null, m = 1e9; for (const q of L) { const c = cost(q); if (c < m) { m = c; b = q; } } used.add(b.id); return b;
}
export const pool = (L, lv) => { const n = L.filter(c => Math.abs(c.d - lv) <= 1.2); return n.length >= 3 ? n : L.filter(c => c.d <= Math.max(2, lv + 1)); };
