// 목소리 조각의 이름표: 누가(who) 무슨 말(text)을 하는지로 정한다. 만드는 도구와 게임이 함께 쓴다
export const norm = s => String(s).replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/\*/g, '').replace(/\s+/g, ' ').trim();
export const bare = w => norm(w).replace(/^["'(]+|["').,!?…]+$/g, '');   // 낱말 하나: 문장부호 떼기
export const parts = s => norm(s).split('{}').map(t => t.trim()).filter(t => /[a-z0-9]/i.test(t));   // 빈칸 앞뒤로 나누기
export function vkey(who, text) { const s = (who === 'coach' ? 'ollie' : who) + '|' + norm(text); let a = 0x811c9dc5, b = 0x1b873593; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 0x01000193); b = Math.imul(b ^ (c + i), 0x5bd1e995); b ^= b >>> 15; } return (a >>> 0).toString(36) + (b >>> 0).toString(36); }
