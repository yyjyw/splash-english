// src/ 의 계산 파일(화면과 상관없는 것)을 Node 에서 불러온다
const fs = require('fs'), path = require('path'), vm = require('vm');
module.exports = (names = ['01-util', '02-pics', '02-words', '03-quiz', '04-data', '04-story', '05-sound', '06-race', '07-figure', '07-hats', '07-moves', '10-dive', '10-says', '10-turn']) => {
  const src = names.map(n => fs.readFileSync(path.join(__dirname, '..', 'src', n + '.js'), 'utf8')).join('\n');
  const mem = {}, box = { console, Math, Date, JSON, setTimeout, localStorage: { getItem: k => k in mem ? mem[k] : null, setItem: (k, v) => { mem[k] = String(v); } } };
  vm.createContext(box);
  vm.runInContext(src + '\n;globalThis.X = { Rand, rand, rnd, chance, pick, shuffle, clamp, Store, NO_NAME, NAME_MAX, PICS, WORDS, ALIKE, COLORS, OPPOSITES, RHYMES, FILLS, REPLIES, ORDERS, READS, SCENES, RIDDLES, SILLY, SWIM_WORDS, COACH_WORDS, SEQS, WordBook, Quiz, COUNTRIES, HOW, STAGES, STROKES, STROKE_IDS, MEDLEY, ITEMS, MEETS, MEET, RIVALS, PUPS, MY_PUPS, TUNE, REWARD, TITLES, DIVE, CAPS, FOULS, STORY, WHO, BEAN_SAYS, pickRivals, itemOdds, meetPay, needLv, needSk, levelOf, heroLv, engLv, engStage, ENG_TUNE, skillLv, isOpen, titleOf, Race, DiveRun, diveWords, diveTier, DIVE_TUNE, Snd, MOVES, MOVE, SAY_PACKS, SAY_TRICKS, SAY_MAX, SAYS_TUNE, SaysRun, Moves, Hats, saysLv, saysMode, packMoves, bigFirst, TURN_WHO, TURN_DO, TURN_LIKE, TURN_HOW, TURN_STEPS, TURN_TUNE, TURN_MAX, TURN_STARTS, turnLv, turnCard, turnCards, turnLine, turnAsk, turnYes, turnAct, turnArt, TurnRun };', box);
  return box.X;
};
