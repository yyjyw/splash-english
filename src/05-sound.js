/* ===== 소리 =====
   효과음·음악은 모두 코드로 만들어 내서 소리 파일이 없다. 영어 읽기는 브라우저의 음성(speechSynthesis)을 쓴다. */
const Snd = {
  c: null, out: null, sfx: null, bgm: null, noise: null,
  init() {
    if (this.c) { if (this.c.state === 'suspended') this.c.resume().catch(() => { }); return true; }
    try {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return false; const c = this.c = new C();
      this.out = c.createDynamicsCompressor(); this.out.threshold.value = -14; this.out.ratio.value = 5; this.out.connect(c.destination);
      this.sfx = c.createGain(); this.sfx.gain.value = 0.9; this.sfx.connect(this.out); this.bgm = c.createGain(); this.bgm.gain.value = 0; this.bgm.connect(this.out);
      const n = this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.pool(); return true;
    } catch (e) { this.c = null; return false; }
  },
  on() { return !!(this.c && Store.d && Store.d.set.sfx); },
  // 음 하나: 주파수 f(끝 주파수 f2), 길이 len, 크기 vol
  tone(f, len, { at = 0, vol = 0.2, type = 'sine', f2 = 0, atk = 0.006, to } = {}) {
    if (!to && !this.on()) return; const c = this.c, t = (to ? at : c.currentTime + at), o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + atk); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g); g.connect(to || this.sfx); o.start(t); o.stop(t + len + 0.03);
  },
  // 잡음 한 번: 물 튀는 소리·관중·바람의 재료
  hiss(len, { at = 0, vol = 0.2, f = 1200, f2 = 0, q = 0.8, type = 'bandpass', atk = 0.01, to } = {}) {
    if (!to && !this.on()) return; const c = this.c, t = (to ? at : c.currentTime + at), s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + atk); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    s.connect(b); b.connect(g); g.connect(to || this.sfx); s.start(t, Math.random() * 1.2, len + 0.05);
  },
  // 물가의 잔잔한 물소리와 관중 소리(크기만 바꾼다)
  pool() {
    const c = this.c, mk = (f, q, type) => { const s = c.createBufferSource(); s.buffer = this.noise; s.loop = true; const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(b); b.connect(g); g.connect(this.sfx); s.start(); return { g, b }; };
    this.amb = { water: mk(420, 0.7, 'bandpass'), crowd: mk(900, 0.5, 'bandpass'), deep: mk(170, 0.8, 'lowpass') };
  },
  ambient(w, cr, deep) { if (!this.c || !this.amb) return; const k = Store.d.set.sfx ? 1 : 0, t = this.c.currentTime, set = (n, v) => this.amb[n].g.gain.setTargetAtTime(v * k, t, 0.4); set('water', w * 0.05); set('crowd', cr * 0.075); set('deep', deep * 0.3); },

  /* ---- 효과음 ---- */
  tap() { this.tone(620, 0.07, { vol: 0.12, f2: 880 }); },
  stroke(v = 1) { this.hiss(0.22, { vol: 0.05 * v, f: 1500, f2: 500, q: 0.7 }); },
  splash(v = 1) { this.hiss(0.5, { vol: 0.34 * v, f: 2200, f2: 380, q: 0.5 }); this.hiss(0.3, { vol: 0.16 * v, f: 500, f2: 160, q: 0.6, at: 0.03 }); },
  right(n = 1) { const k = Math.pow(2, Math.min(n - 1, 7) / 12); [523, 659, 784].forEach((f, i) => this.tone(f * k, 0.22, { at: i * 0.065, vol: 0.16, type: 'triangle' })); this.tone(1568 * k, 0.35, { at: 0.2, vol: 0.06 }); },
  wrong() { this.tone(210, 0.3, { vol: 0.2, type: 'sawtooth', f2: 95 }); },
  gulp() { for (let i = 0; i < 2; i++) { this.tone(190, 0.13, { at: 0.16 + i * 0.2, vol: 0.32, f2: 480 }); this.tone(420, 0.08, { at: 0.29 + i * 0.2, vol: 0.14, f2: 150 }); } },
  bubbles(n = 8, v = 1) { for (let i = 0; i < n; i++) this.tone(rnd(260, 620), 0.09, { at: i * 0.07 + Math.random() * 0.04, vol: 0.09 * v, f2: rnd(700, 1300) }); },
  sink() { this.tone(420, 1.3, { vol: 0.2, f2: 70, type: 'triangle' }); for (let i = 0; i < 12; i++) this.tone(rnd(200, 420), 0.1, { at: 0.2 + i * 0.1, vol: 0.1, f2: rnd(500, 900) }); },
  spout() { this.hiss(0.9, { vol: 0.3, f: 700, f2: 2600, q: 0.8 }); this.tone(330, 0.5, { vol: 0.12, f2: 990, at: 0.1 }); },
  whistle(long) { const L = long ? 0.75 : 0.28; for (const at of long ? [0, 0.85] : [0]) for (let i = 0; i < L / 0.045; i++) this.tone(2350 + (i % 2) * 190, 0.06, { at: at + i * 0.045, vol: 0.1, type: 'square' }); },
  beep(f = 880, len = 0.42) { this.tone(f, len, { vol: 0.2, type: 'square', atk: 0.002 }); },
  ice() { this.hiss(0.35, { vol: 0.14, f: 5200, f2: 9000, q: 1.5, type: 'highpass' }); [1568, 2093, 2637, 3136, 3951].forEach((f, i) => this.tone(f, 0.55, { at: i * 0.045, vol: 0.055 })); this.tone(180, 0.12, { vol: 0.16, f2: 90, type: 'triangle' }); },
  crack() { for (let i = 0; i < 4; i++) this.hiss(0.05, { at: i * 0.045, vol: 0.34 - i * 0.05, f: 2600 + i * 700, q: 0.7, atk: 0.002 }); for (let i = 0; i < 9; i++) this.tone(rnd(1900, 4300), 0.13, { at: 0.05 + Math.random() * 0.3, vol: 0.045 }); },
  poof() { this.hiss(0.22, { vol: 0.26, f: 700, f2: 2600, q: 0.6, atk: 0.004 }); this.tone(520, 0.16, { at: 0.03, vol: 0.12, f2: 1240 }); },
  tick() { this.tone(1250, 0.035, { vol: 0.09, type: 'square' }); },
  item() { [784, 988, 1175, 1568].forEach((f, i) => this.tone(f, 0.18, { at: i * 0.07, vol: 0.14, type: 'triangle' })); },
  toss() { this.tone(300, 0.35, { vol: 0.14, f2: 1300 }); },
  pop() { this.hiss(0.18, { vol: 0.4, f: 1800, f2: 300, q: 0.4 }); this.splash(0.7); },
  quack() { this.tone(720, 0.12, { vol: 0.2, type: 'sawtooth', f2: 1150 }); this.tone(1100, 0.2, { at: 0.12, vol: 0.2, type: 'sawtooth', f2: 560 }); },
  zap() { for (let i = 0; i < 9; i++) { this.tone(rnd(90, 1800), 0.05, { at: i * 0.05, vol: 0.13, type: 'sawtooth' }); this.hiss(0.05, { at: i * 0.05, vol: 0.12, f: 4200 }); } },
  ink() { this.tone(160, 0.35, { vol: 0.25, f2: 60, type: 'triangle' }); this.hiss(0.4, { vol: 0.2, f: 420, f2: 150 }); },
  shield() { this.tone(660, 0.4, { vol: 0.12, f2: 1320 }); this.tone(990, 0.5, { at: 0.08, vol: 0.09, f2: 1760 }); },
  dash() { this.hiss(0.7, { vol: 0.24, f: 400, f2: 3200, q: 1.2 }); this.tone(180, 0.6, { vol: 0.14, f2: 620, type: 'sawtooth' }); },
  dolphin() { for (let i = 0; i < 5; i++) this.tone(rnd(1500, 2100), 0.1, { at: i * 0.09, vol: 0.09, f2: rnd(2500, 3400) }); },
  claw() { for (let i = 0; i < 10; i++) this.tone(300 + i * 22, 0.06, { at: i * 0.09, vol: 0.08, type: 'square' }); },
  /* 「Coach says」 몸짓의 소리: 이름은 MOVES 와 같고, i 는 몇 번째 박자인지. 'spin~crab' 처럼 섞은 몸짓은 동작의 소리에 동물의 소리를 가끔 얹는다 */
  act(id, i = 0) {
    const [d, like] = id.split('~'); if (like) { this.act(d, i); if (i % (like === 'lion' || like === 'elephant' ? 4 : 2) === 0) this.act(like, 0); return; }
    const t = (f, len, o) => this.tone(f, len, Object.assign({ vol: 0.14, type: 'triangle' }, o)), h = (len, o) => this.hiss(len, o), boing = f => t(f, 0.3, { vol: 0.18, f2: f * 2.6 }), boop = f => t(f, 0.14, { vol: 0.2, type: 'sine', f2: f * 1.5 });
    const A = {
      jump: () => { boing(260 + i % 2 * 40); t(120, 0.12, { at: 0.42, vol: 0.2, f2: 60 }); }, hop: () => boing(380 + i % 3 * 45), clap: () => { h(0.06, { vol: 0.5, f: 1700, q: 0.9, atk: 0.002 }); h(0.05, { vol: 0.25, f: 3200, q: 0.8, atk: 0.002, at: 0.012 }); },
      spin: () => h(0.5, { vol: 0.16, f: 500, f2: 2300, q: 1.4, atk: 0.12 }), sit: () => { t(420, 0.22, { f2: 150, vol: 0.18 }); h(0.1, { at: 0.2, vol: 0.2, f: 400, q: 0.6 }); }, wave: () => t([988, 1319, 1175][i % 3], 0.22, { type: 'sine' }), dance: () => { t([523, 659, 784, 659][i % 4], 0.2); t([262, 330, 392, 330][i % 4], 0.16, { vol: 0.1, type: 'square' }); },
      sleep: () => { t(95, 0.8, { type: 'sawtooth', vol: 0.09, f2: 70 }); t(620, 0.8, { at: 0.9, vol: 0.07, type: 'sine', f2: 1050 }); }, swim: () => h(0.32, { vol: 0.22, f: 1700, f2: 500, q: 0.6 }), up: () => { t(392, 0.3, { f2: 880 }); t(1047, 0.25, { at: 0.24, vol: 0.09 }); }, wide: () => t(170, 0.5, { f2: 330, vol: 0.2 }),
      stomp: () => { t(100, 0.16, { vol: 0.34, type: 'sine', f2: 45 }); h(0.08, { vol: 0.22, f: 260, q: 0.6, atk: 0.002 }); }, nose: () => { boop(760); boop(900); }, ears: () => { boop(560); t(700, 0.14, { at: 0.16, vol: 0.18, type: 'sine', f2: 1050 }); }, head: () => { for (const k of [0, 1]) t(480, 0.06, { at: k * 0.16, vol: 0.24, type: 'sine', f2: 380 }); }, tummy: () => { t(190, 0.3, { vol: 0.16, type: 'sine', f2: 260 }); t(210, 0.3, { at: 0.34, vol: 0.14, type: 'sine', f2: 150 }); },
      walk: () => { t(i % 2 ? 150 : 175, 0.09, { vol: 0.2, type: 'sine', f2: 80 }); h(0.05, { vol: 0.12, f: 900, q: 0.8, atk: 0.002 }); }, robot: () => { t(880, 0.07, { vol: 0.08, type: 'square' }); t(660, 0.09, { at: 0.11, vol: 0.08, type: 'square', f2: 640 }); }, laugh: () => { for (let k = 0; k < 5; k++) t(620 - k * 28, 0.1, { at: k * 0.12, vol: 0.10, type: 'sine', f2: 820 - k * 30 }); },
      toes: () => t(880, 0.45, { f2: 220 }), eyes: () => { t(784, 0.4, { vol: 0.09, type: 'sine' }); t(523, 0.6, { at: 0.2, vol: 0.09, type: 'sine' }); }, mouth: () => { t(300, 0.7, { vol: 0.12, type: 'sawtooth', f2: 340, atk: 0.06 }); t(450, 0.7, { vol: 0.06, f2: 510, atk: 0.06 }); }, tail: () => { for (let k = 0; k < 6; k++) h(0.09, { at: k * 0.16, vol: 0.13, f: k % 2 ? 1500 : 1000, q: 1.2 }); },
      kick: () => h(0.16, { vol: 0.2, f: 1500, f2: 600, q: 0.6 }), paddle: () => h(0.18, { vol: 0.15, f: 1100, f2: 420, q: 0.6 }), bubbles: () => this.bubbles(3, 1.2), breath: () => { h(0.7, { vol: 0.16, f: 500, f2: 2200, q: 1.1, atk: 0.35 }); t(300, 0.5, { at: 1.1, vol: 0.05, type: 'sine', f2: 420 }); },
      frog: () => { for (const k of [0, 1]) t(170, 0.11, { at: k * 0.13, vol: 0.14, type: 'sawtooth', f2: 300 }); boing(230); }, penguin: () => t(i % 2 ? 330 : 262, 0.12, { vol: 0.16, type: 'square', f2: i % 2 ? 300 : 236 }), crab: () => { for (const k of [0, 1]) t(1500, 0.025, { at: k * 0.07, vol: 0.12, type: 'square' }); }, bird: () => t(2100, 0.13, { vol: 0.08, type: 'sine', f2: 3100 }),
      elephant: () => { if (i % 4 === 0) { t(330, 0.7, { vol: 0.12, type: 'sawtooth', f2: 720, atk: 0.05 }); t(495, 0.7, { vol: 0.05, type: 'sawtooth', f2: 1080, atk: 0.05 }); } t(75, 0.2, { vol: 0.34, type: 'sine', f2: 42 }); }, monkey: () => { t(420, 0.13, { vol: 0.16, type: 'sine', f2: 700 }); t(460, 0.13, { at: 0.16, vol: 0.14, type: 'sine', f2: 780 }); }, lion: () => { t(120, 1.1, { vol: 0.24, type: 'sawtooth', f2: 62, atk: 0.12 }); h(1.1, { vol: 0.3, f: 420, f2: 180, q: 0.5, atk: 0.14 }); }
    }; if (A[id]) A[id]();
  },
  cheer(v = 1) { this.hiss(1.8, { vol: 0.16 * v, f: 1100, f2: 1500, q: 0.6, atk: 0.3 }); for (let i = 0; i < 7; i++) this.tone(rnd(500, 900), 0.4, { at: 0.15 + Math.random() * 0.8, vol: 0.022 * v, type: 'triangle', f2: rnd(800, 1300) }); },
  aww() { this.hiss(1.2, { vol: 0.09, f: 700, f2: 350, q: 0.8, atk: 0.2 }); this.tone(440, 0.9, { vol: 0.05, f2: 290, type: 'triangle' }); },
  levelup() { [523, 659, 784, 1047, 1319].forEach((f, i) => { this.tone(f, 0.3, { at: i * 0.09, vol: 0.16, type: 'triangle' }); this.tone(f * 2, 0.2, { at: i * 0.09, vol: 0.05 }); }); },
  fanfare() { [[392, 0], [392, 0.16], [392, 0.32], [523, 0.48], [659, 0.86], [784, 1.1], [1047, 1.34]].forEach(([f, t], i) => { const L = i === 6 ? 1.1 : 0.3; this.tone(f, L, { at: t, vol: 0.13, type: 'sawtooth' }); this.tone(f * 1.5, L, { at: t, vol: 0.05, type: 'triangle' }); }); },

  /* ---- 배경 음악: 짧은 악보를 되풀이해 연주한다 ---- */
  SONG: {
    lobby: { bpm: 104, ch: ['C', 'Am', 'F', 'G'], mel: '5.6.8-65 3-1---.. 1.3.5-31 l6------. 4.6.8-64 6-4---.. 5.4.2.l7. 2---5---', drum: 0.5 },
    race: { bpm: 138, ch: ['Am', 'F', 'C', 'G'], mel: '6.6.8.6. 3-6---.. 4.4.6.8. 6-4---.. 5.5.3.5. 8-5---.. 7.7.5.2. 5-7---..', drum: 1 },
    final: { bpm: 150, ch: ['Am', 'G', 'F', 'G'], mel: '6-3-6-8- 7-6-3---  7-5-2-5- 7---5--- 8-6-4-6- 8-7-6--- 5-7-2-7- 7---....', drum: 1 },
    deep: { bpm: 84, ch: ['F', 'Am', 'Dm', 'C'], mel: '4---8--- 6---.... 6---3--- 5---.... 4---6--- 2---.... 3---5--- 1---....', drum: 0 }
  },
  SCALE: { 1: 523.25, 2: 587.33, 3: 659.25, 4: 698.46, 5: 783.99, 6: 880, 7: 987.77, 8: 1046.5 },
  CHORD: { C: [261.63, 329.63, 392], Am: [220, 261.63, 329.63], F: [174.61, 220, 261.63], G: [196, 246.94, 293.66], Dm: [146.83, 220, 174.61] },
  song: null, step: 0, next: 0,
  music(name) {
    this.want = name; if (!this.c) return; if (this.song === name) return; this.song = name; this.step = 0; this.next = this.c.currentTime + 0.1; clearInterval(this.timer);
    if (!name) { this.bgm.gain.setTargetAtTime(0, this.c.currentTime, 0.2); return; }
    const S = this.SONG[name], seq = []; let up = 1; for (const ch of S.mel.replace(/\s/g, '')) { if (ch === 'l') { up = 0.5; continue; } if (ch === '-') { const p = seq.map(x => !!x.f).lastIndexOf(true); if (p >= 0) seq[p].n++; seq.push({}); } else if (ch === '.') seq.push({}); else { seq.push({ f: this.SCALE[ch] * up, n: 1 }); } up = 1; }
    this.seq = seq; this.timer = setInterval(() => this.play(), 70); this.vol();
  },
  vol() { if (!this.c) return; const on = Store.d.set.bgm && this.song; this.bgm.gain.setTargetAtTime(on ? (this.duck ? 0.12 : 0.42) : 0, this.c.currentTime, 0.12); },
  play() {
    const c = this.c, S = this.SONG[this.song]; if (!S || c.state !== 'running') return; if (this.next < c.currentTime) this.next = c.currentTime + 0.05;
    const e = 60 / S.bpm / 2; if (!Store.d.set.bgm) return;
    while (this.next < c.currentTime + 0.3) {
      const i = this.step % 64, t = this.next, m = this.seq[i % this.seq.length], C = this.CHORD[S.ch[Math.floor(i / 16) % 4]], to = this.bgm;
      if (m && m.f) { this.tone(m.f, 0.18 + m.n * e * 0.9, { at: t, vol: 0.2, type: 'triangle', to }); this.tone(m.f * 2, 0.16, { at: t, vol: 0.05, to }); }
      if (i % 4 === 0) this.tone(C[0] / 2, e * 2.4, { at: t, vol: 0.3, type: 'triangle', to });
      if (i % 2 === 1) this.tone(C[(i >> 1) % 3] * 1, 0.22, { at: t, vol: 0.08, type: 'sine', to });
      if (S.drum) { if (i % 4 === 0) this.tone(130, 0.14, { at: t, vol: 0.34 * S.drum, f2: 45, to }); if (i % 4 === 2) this.hiss(0.09, { at: t, vol: 0.12 * S.drum, f: 2600, to }); this.hiss(0.03, { at: t, vol: 0.045, f: 7500, type: 'highpass', to }); }
      this.next += e; this.step++;
    }
  }
};

/* ---- 영어 읽어 주기 ---- */
const Voice = {
  v: null, dead: 0, n: 0,
  has: typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined',
  init() {
    Quiz.hearing = this.has && Store.d.set.voice; if (!this.has) return;
    const load = () => { let L = []; try { L = speechSynthesis.getVoices() || []; } catch (e) { } if (!L.length) return; const en = L.filter(v => /^en/i.test(v.lang)); if (!en.length) { Quiz.hearing = false; return; } Quiz.hearing = Store.d.set.voice; this.v = en.find(v => /Google US English|Samantha|Jenny|Aria|Ava|Allison|Zira/.test(v.name)) || en.find(v => /en[-_]US/i.test(v.lang)) || en[0]; };
    load(); try { speechSynthesis.onvoiceschanged = load; } catch (e) { }
  },
  // 아이폰은 첫 손짓 안에서 한 번 말해 두어야 그다음부터 소리가 난다
  unlock() { if (!this.has || this.un) return; this.un = true; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) { } },
  stop() { this.n++; if (this.has) try { speechSynthesis.cancel(); } catch (e) { } Snd.duck = false; Snd.vol(); },
  // 읽기. 1.8초 안에 소리가 시작되지 않으면 fail 을 부른다(음성이 없는 기기)
  say(text, { rate = 0.86, pitch = 1.08, fail, end } = {}) {
    if (!this.has || !Store.d.set.voice || !text) { if (fail) setTimeout(fail, 0); return; }
    try {
      speechSynthesis.cancel(); const id = ++this.n, u = new SpeechSynthesisUtterance(text); let on = false; if (this.v) u.voice = this.v; u.lang = this.v ? this.v.lang : 'en-US'; u.rate = rate; u.pitch = pitch;
      u.onstart = () => { on = true; this.dead = 0; Snd.duck = true; Snd.vol(); }; const off = () => { if (id === this.n) { Snd.duck = false; Snd.vol(); } if (end) end(); }; u.onend = off; u.onerror = off; this.u = u;      // 크롬은 말하는 동안 u 를 잡아 두지 않으면 onend 가 안 올 때가 있다
      setTimeout(() => { if (!on && id === this.n) { if (++this.dead >= 2) Quiz.hearing = false; if (fail) fail(); } }, 1800); speechSynthesis.speak(u);
    } catch (e) { if (fail) fail(); }
  }
};
