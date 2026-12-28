// 소리: 인물 목소리 묶음, 두 겹 배경 음악, 효과음. 말할 때는 음악이 저절로 작아진다
import { vkey, norm } from './key.js';
const STEP = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24], GAP = .42, MUSIC = { swim: [.5, 61.4524, 1], race: [.5, 38.3947, 1], home: [.5, 34.7857], story: [.5, 38.9] }, words = s => s.split(/\s+/).length;
const split = t => { const s = norm(t); if (!s.includes('{}')) return [s]; const i = s.indexOf('{}'), a = s.slice(0, i).trim(), b = s.slice(i + 2).trim(), ok = x => /[a-z0-9]/i.test(x); return [ok(a) ? a : null, 0, ok(b) ? b : null].filter(x => x !== null); };
async function unpack(url) { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); const b = await r.arrayBuffer(), n = new DataView(b).getUint32(0, true), ix = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))); let o = 4 + n; return ix.map(([k, l, ms]) => { const e = [k, { b, o, l, d: ms / 1000, a: null }]; o += l; return e; }); }
export class Audio {
  constructor(o = {}) {
    this.base = o.base || 'assets/'; this.on = true; this.vol = { music: .7, voice: 1, sfx: .85 }; this.clips = new Map(); this.fx = {}; this.q = []; this.cur = null; this.tok = 0; this.rate = 1; this.miss = new Set(); this.log = []; this.packs = {}; this.duck = 1; this.last = {}; this.mus = null; this.want = null; this.buf = {}; const C = window.AudioContext || window.webkitAudioContext; if (!C || o.silent) return;
    const c = this.c = new C({ latencyHint: 'interactive' }), g = (v, to) => { const n = c.createGain(); n.gain.value = v; n.connect(to); return n; }, cp = c.createDynamicsCompressor(); cp.threshold.value = -10; cp.ratio.value = 4; cp.attack.value = .004; cp.release.value = .18; cp.connect(c.destination); this.out = g(1, cp); this.gv = g(1, this.out); this.gs = g(.85, this.out); this.gm = g(.7, this.out);
    document.addEventListener('visibilitychange', () => { if (document.hidden) c.suspend(); else if (this.live) c.resume(); }); this.volume();
  }
  unlock() { this.live = true; if (this.c && this.c.state !== 'running') this.c.resume(); }
  volume(v) { if (v) Object.assign(this.vol, v); if (!this.c) return; const t = this.c.currentTime; this.gv.gain.setTargetAtTime(this.vol.voice * 1.05, t, .05); this.gs.gain.setTargetAtTime(this.vol.sfx * .8, t, .05); this.gm.gain.setTargetAtTime(this.vol.music * .62 * this.duck, t, .12); }
  // ── 묶음 읽기 ──
  load(p) { return this.packs[p] || (this.packs[p] = unpack(`${this.base}voice/${p}.bin`).then(L => { for (const [k, e] of L) if (!this.clips.has(k)) this.clips.set(k, e); }).catch(e => { delete this.packs[p]; throw e; })); }
  async loadFx() { for (const [k, e] of await unpack(this.base + 'audio/sfx.bin')) { this.fx[k] = e; this.dec(e); } }
  dec(e) { if (e.a || !this.c) return Promise.resolve(e.a); return e.p || (e.p = this.c.decodeAudioData(e.b.slice(e.o, e.o + e.l)).then(a => { e.a = a; e.p = null; return a; }, () => { e.p = null; return null; })); }
  // ── 목소리 ──
  clip(who, t) { const e = this.clips.get(vkey(who, t)); if (!e) this.miss.add(who + '|' + t); return e; }
  dur(text, who = 'coach') { if (!text) return 0; return split(text).reduce((s, t) => s + (t === 0 ? GAP + .08 : (this.clips.get(vkey(who, t))?.d ?? .45 + words(t) * .31)), 0) / this.rate; }
  get busy() { return !!(this.cur || this.q.length); }
  say(text, o = {}) {
    if (!text) return; const who = o.who || 'coach'; if (o.opt && !o.now && this.busy) return; this.log.push([who, text]); if (o.now) this.hush(); split(text).forEach((t, i) => { if (t === 0) this.q.push({ fx: 1 }); else { const e = this.clip(who, t); if (e) this.q.push({ e, after: i ? .05 : o.after || 0 }); else this.q.push({ t, who, after: i ? .05 : o.after || 0 }); } }); if (!this.c || !this.live) { this.q.length = 0; return; } if (!this.cur) this.pump();
  }
  async pump() {
    const i = this.q.shift(); if (!i) { this.cur = null; return; } const k = ++this.tok, me = this.cur = { k }, next = () => { if (this.cur === me) { this.cur = null; this.pump(); } }; if (i.fx) { this.sfx('blank'); me.t = setTimeout(next, GAP * 1000 + 60); return; }
    if (i.after) { await new Promise(r => { me.t = setTimeout(r, i.after * 1000); }); if (this.cur !== me) return; } if (!i.e) { this.speak(i.t, next, me); return; } const a = await this.dec(i.e); if (this.cur !== me) return; if (!a) { next(); return; }
    const s = this.c.createBufferSource(); s.buffer = a; s.playbackRate.value = this.rate; s.connect(this.gv); s.onended = next; me.s = s; s.start();
  }
  // 묶음에 없는 말은 기기의 영어 목소리로 읽는다
  speak(t, next, me) { const S = window.speechSynthesis; if (!S || !this.vol.voice) { me.t = setTimeout(next, 300); return; } const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = .9; u.volume = this.vol.voice; u.onend = u.onerror = next; me.u = 1; S.speak(u); }
  hush() { this.q.length = 0; const c = this.cur; this.cur = null; this.tok++; if (!c) return; clearTimeout(c.t); if (c.s) { c.s.onended = null; try { const g = this.c.createGain(); c.s.disconnect(); c.s.connect(g); g.connect(this.gv); g.gain.setTargetAtTime(0, this.c.currentTime, .015); c.s.stop(this.c.currentTime + .08); } catch {} } if (c.u) window.speechSynthesis.cancel(); }
  // ── 효과음. n 은 몇 번째인지(소리가 점점 높아진다) ──
  sfx(name, n = 0) {
    if (!this.c || !this.live) return; let k = name, r = 1, pan = 0, g = 1; if (k === 'shell' || k === 'collect') r = 2 ** (STEP[Math.min(STEP.length - 1, n)] / 12); else if (k === 'right') r = 2 ** (Math.min(7, Math.max(0, n - 1)) / 12); else if (k === 'beat') k = 'beat' + Math.max(1, Math.min(2, n)); else if (k === 'star') r = 2 ** ([0, 4, 7][n] / 12); else if (k === 'stroke') { pan = n * .4; r = .88 + Math.random() * .26; g = .8; } else if (k === 'splash' || k === 'swish') r = .92 + Math.random() * .16; if (k === 'level') { this.jingle('level'); return; }
    const e = this.fx[k], t = this.c.currentTime; if (!e?.a || t - (this.last[k] ?? -1) < .045) return; this.last[k] = t; const s = this.c.createBufferSource(); s.buffer = e.a; s.playbackRate.value = r; let to = this.gs; if (pan && this.c.createStereoPanner) { const p = this.c.createStereoPanner(); p.pan.value = pan; p.connect(to); to = p; } if (g !== 1) { const q = this.c.createGain(); q.gain.value = g; q.connect(to); to = q; } s.connect(to); s.start();
  }
  // ── 음악 ──
  async tune(n) { if (this.buf[n]) return this.buf[n]; const b = await (await fetch(`${this.base}audio/${n}.mp3`)).arrayBuffer(), O = window.OfflineAudioContext; let a; try { a = await new O(2, 1, 32000).decodeAudioData(b.slice(0)); } catch { a = await this.c.decodeAudioData(b); } return this.buf[n] = a; }
  async music(name) {
    if (!this.c || this.want === name) return; this.want = name; const o = this.mus; this.mus = null; if (o) { const t = this.c.currentTime; o.g.gain.setTargetAtTime(0, t, .22); setTimeout(() => { o.S.forEach(s => { try { s.stop(); } catch {} }); o.g.disconnect(); }, 1400); } if (!name) return; const [s, e, hot] = MUSIC[name], L = e - s; for (const k of Object.keys(this.buf)) if (!k.startsWith(name) && !k.startsWith('j_') && !(o && k.startsWith(o.n))) delete this.buf[k];
    const a = await this.tune(name).catch(() => null); if (!a || this.want !== name) return; const c = this.c, g = c.createGain(); g.connect(this.gm); g.gain.value = 0; g.gain.setTargetAtTime(1, c.currentTime, .25); const m = this.mus = { n: name, g, S: [], h: null }, go = (b, to, at, off) => { const n = c.createBufferSource(); n.buffer = b; n.loop = true; n.loopStart = s; n.loopEnd = e; n.connect(to); n.start(at, off); m.S.push(n); }; const t0 = c.currentTime + .06; go(a, g, t0, s); if (hot) { const h = await this.tune(name + '_hot').catch(() => null); if (!h || this.mus !== m) return; m.h = c.createGain(); m.h.gain.value = 0; m.h.connect(g); const at = c.currentTime + .06; go(h, m.h, at, s + (at - t0) % L); this.hot(this.hv || 0, 1); }
  }
  hot(v, force) { if (v === this.hv && !force) return; this.hv = v; const h = this.mus?.h; if (h) h.gain.setTargetAtTime(v >= 1 ? 1 : v * .5, this.c.currentTime, .4); }
  async jingle(n) { if (!this.c || !this.live) return; const a = await this.tune('j_' + n).catch(() => null); if (!a) return; const s = this.c.createBufferSource(); s.buffer = a; s.connect(this.gm2 || (this.gm2 = (() => { const g = this.c.createGain(); g.connect(this.out); return g; })())); this.gm2.gain.value = Math.max(this.vol.music, this.vol.sfx) * .75; s.start(); this.low = this.c.currentTime + a.duration - .8; }
  update() { if (!this.c) return; const w = this.low > this.c.currentTime ? .12 : this.busy ? .45 : 1; if (w !== this.duck) { this.duck = w; this.volume(); } }
}
