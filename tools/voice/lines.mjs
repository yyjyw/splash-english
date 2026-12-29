// 게임에 나오는 모든 말을 모아 목록(JSON)으로 낸다: [{ k 이름표, who, text, pack }]
import { STAGES, prologue, intros, outros, calls, rules, strokes } from '../../src/english/course.js';
import { attacks } from '../../src/english/w1b.js';
import { LINES, HELLO } from '../../src/english/lines.js';
import { vkey, norm, parts, bare } from '../../src/audio/key.js';
import { full } from '../../src/play/words.js';
import { PERKS } from '../../src/core/save.js';
const out = [], seen = new Set(), add = (pack, who, text, kind = 's') => { text = norm(text); if (!/[a-z0-9]/i.test(text)) return; who = who === 'coach' ? 'ollie' : who; const k = vkey(who, text), id = pack + k; if (seen.has(id)) return; seen.add(id); out.push({ k, who, text, pack, kind }); };
const story = (pack, L) => L.forEach(s => { if (Array.isArray(s)) add(pack, s[0], s[1]); });
for (const [w, L] of Object.entries(LINES)) L.forEach(t => add('common', w, t)); for (const [w, t] of Object.entries(HELLO)) add('common', w, t); calls.forEach(c => { add('common', 'coach', c.q); }); for (const p of Object.values(PERKS)) add('common', 'coach', p[1]); story('intro', prologue);
for (const s of STAGES) {
  const p = s.id; add('common', 'coach', s.name); s.tip.forEach(([, t]) => add(p, 'coach', t)); if (intros[s.n]) story(p, intros[s.n]); if (outros[s.n]) story(p, outros[s.n]);
  for (const q of s.bank) { const by = q.by || 'coach', fb = q.fby || 'coach';
    if (q.k === 'B') { add(p, 'coach', q.cue); q.s.split(/\s+/).forEach(w => add(p, 'coach', bare(w), 'w')); (q.x || []).forEach(w => add(p, 'coach', bare(w), 'w')); add(p, q.by || 'coach', q.s); continue; }
    const P = parts(q.q); P.forEach((t, i) => add(p, by, t, q.q.includes('{}') ? (i === 0 && !norm(q.q).startsWith('{}') ? 'a' : 'b') : 's')); add(p, fb, full(q)); if (q.k === 'C') Object.values(q.names).forEach(n => add(p, 'coach', n, 'w')); else if (q.k !== 'P') (q.pic ? Object.values(q.names) : [q.a, ...q.w]).forEach(t => add(p, 'coach', t, 'w')); }
  if (s.learn) (s.strokes || strokes).flat().forEach(c => add(p, 'coach', c.q)); if (s.race) { rules.forEach(c => { add(p, 'flap', c.q); add(p, 'flap', c.f); }); attacks.forEach(c => { add(p, 'max', c.pre); add(p, 'coach', c.q); }); }
}
process.stdout.write(JSON.stringify(out));
