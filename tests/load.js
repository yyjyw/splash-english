// src/ 의 계산 파일(화면과 상관없는 것)을 Node 에서 불러온다
const fs = require('fs'), path = require('path'), vm = require('vm');
module.exports = (names = ['01-util', '02-words', '03-quiz', '04-data', '06-race']) => {
  const src = names.map(n => fs.readFileSync(path.join(__dirname, '..', 'src', n + '.js'), 'utf8')).join('\n');
  const mem = {}, box = { console, Math, Date, JSON, setTimeout, localStorage: { getItem: k => k in mem ? mem[k] : null, setItem: (k, v) => { mem[k] = String(v); } } };
  vm.createContext(box);
  vm.runInContext(src + '\n;globalThis.X = { Rand, rand, rnd, chance, pick, shuffle, clamp, josa, Store, WORDS, ALIKE, COLORS, OPPOSITES, RHYMES, FILLS, REPLIES, ORDERS, RIDDLES, SILLY, SWIM_WORDS, COACH_WORDS, SEQS, WordBook, Quiz, COUNTRIES, STROKES, STROKE_IDS, MEDLEY, ITEMS, MEETS, MEET, RIVALS, TUNE, CAPS, needLv, needSk, levelOf, Race };', box);
  return box.X;
};
