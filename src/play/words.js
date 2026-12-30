// 문제를 완성된 문장으로
export const full = q => q.f || (q.q.includes('{}') ? q.q.replace('{}', q.pic ? (q.names?.[q.a] || '') : q.a) : q.a), words = s => (s || '').split(/\s+/).filter(Boolean).length;
// 철자 놀이: 낱말을 소리 묶음으로 나누기, 헷갈리는 보기
const GR = ['igh', 'sh', 'ch', 'th', 'wh', 'ph', 'ck', 'ng', 'qu', 'ee', 'oo', 'ea', 'ai', 'ay', 'oa', 'ou', 'ow', 'ar', 'or', 'er', 'ir', 'ur', 'll', 'ss', 'tt'];
export const graphs = w => { const o = []; for (let i = 0; i < w.length;) { const g = GR.find(g => w.startsWith(g, i) && !(g[1] === 'r' && /[aeiour]/.test(w[i + 2] || ''))) || w[i]; o.push(g); i += g.length; } return o; };
export const NEAR = { a: 'eu', e: 'ia', i: 'ey', o: 'ua', u: 'oa', b: 'dp', c: 'ks', d: 'bt', f: 'vt', g: 'jk', h: 'nk', j: 'gy', k: 'cg', l: 'ri', m: 'nw', n: 'mh', p: 'bq', q: 'pg', r: 'ln', s: 'zc', t: 'dl', v: 'fw', w: 'vm', x: 'sz', y: 'ji', z: 'sx',
  sh: ['ch', 'th'], ch: ['sh', 'th'], th: ['sh', 'ch'], wh: ['th', 'ch'], ph: ['sh', 'th'], ck: ['sh', 'ng'], ng: ['ck', 'sh'], qu: ['ch', 'sh'], ll: ['ss', 'tt'], ss: ['ll', 'tt'], tt: ['ll', 'ss'], ee: ['oo', 'ai'], oo: ['ee', 'ai'], ea: ['oo', 'ai'], ai: ['ee', 'oo'], ay: ['ee', 'oo'], oa: ['ee', 'ai'], ou: ['ee', 'ai'], ow: ['ee', 'ai'], ar: ['or', 'er'], or: ['ar', 'er'], er: ['ar', 'or'], ir: ['ar', 'or'], ur: ['ar', 'or'], igh: ['ee', 'oo'] };   // 헷갈리는 보기는 정답과 첫 글자가 달라야 한다(a 다음 r 처럼 나눠 골라도 말이 되면 안 되니까)
export const spellable = q => q.k === 'G' && !q.pic && q.q.includes('{}') && /^[a-z]{3,8}$/.test(q.a);
