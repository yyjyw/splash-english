/* ===== 게임 진행 =====
   첫 화면 → 입학 → 이야기 → 수업·잠수·대회 → 결과. 기다리는 일은 모두 게임 시계(t)로 재서, 멈추면 함께 멈춘다. */
const QUIT = { quit: true };                   // 「그만하고 나가기」를 누르면 진행 중이던 일이 이것을 던지고 끝난다
const SAYS = {                                 // 수업 중에 콩이가 외치는 말: [영어, 그림]
  good: [['Good job!', '👍'], ['Nice kick!', '#kick'], ['Wow! So fast!', '🚀'], ['Keep going!', '#ahead'], ['That is my student!', '#coach 💗']],
  bad: [['Mouth closed!', '🤐 💧'], ['Blow it out!', '#blow'], ['Try again!', '#again'], ["It's okay!", '🤗']],
  care: [['Be careful!', '#watch'], ['Slow down and think!', '#slow 🤔']],
  ice: [['Good listening!', '👂 👍'], ['You got me!', '😜'], ['Super ears!', '👂 ⭐']]      // 「Coach says」 속임수에 안 속았을 때
};
// three.js 불러오기: 같은 폴더의 파일 → 인터넷(내용이 똑같은지 THREE_HASH 로 확인한다). 다 안 되면 간단한 그림(Flat)으로 한다
const THREE_HASH = 'sha384-Lwojr+0fOVR25P8bdL6E0T2dv0q0ZT4Yy2Ia1dGOz6b5jLSzWZkdqlw0cKTQYKzT', THREE_NET = ['https://cdnjs.cloudflare.com/ajax/libs/three.js/0.159.0/three.min.js', 'https://cdn.jsdelivr.net/npm/three@0.159.0/build/three.min.js'];
const addScript = src => new Promise(ok => { const s = document.createElement('script'); if (THREE_NET.includes(src)) { s.crossOrigin = 'anonymous'; s.integrity = THREE_HASH; } s.src = src; s.onload = () => ok(hasThree()); s.onerror = () => { s.remove(); ok(false); }; document.head.appendChild(s); });
async function loadThree() { for (const s of ['three.min.js', ...THREE_NET]) if (await addScript(s)) return true; return false; }
// 글꼴: 전광판·이름표에도 쓰니 먼저 받되, 글꼴 서버가 대답하지 않으면 2.5초만 기다리고 기본 글꼴로 시작한다
const FONTS = 'https://fonts.googleapis.com/css2?family=Fredoka:wght@400..700&display=swap';
function loadFonts() {
  const css = new Promise(ok => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.crossOrigin = 'anonymous'; l.href = FONTS; l.onload = l.onerror = ok; document.head.appendChild(l); }); if (!document.fonts) return null;
  return Promise.race([css.then(() => Promise.all([500, 600, 700].map(w => document.fonts.load(w + ' 40px Fredoka', 'Splash 123')))).catch(() => { }), sleep(2500)]);
}

const Main = {
  t: 0, last: 0, speed: 1, hold: false, busy: false, race: null, run: null, cs: null, moveN: 0, dived: false, waits: [], tapV: null, itemAt: 0, diveAt: 0, crouch: false, keys: new Set(), log: [],

  async boot() {
    Store.load(); UI.init(); this.size(); addEventListener('resize', () => this.size()); addEventListener('orientationchange', () => setTimeout(() => this.size(), 250));
    const [ok] = await Promise.all([loadThree(), loadFonts()]); if (!ok || !View.init($('cv'))) { $('cv').classList.add('hide'); $('flat').classList.remove('hide'); }
    Voice.init(); this.size(); View.lobby(); UI.show('title'); UI.ready(); requestAnimationFrame(t => { this.last = t; this.loop(t); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) { Voice.stop(); this.pause(); if (Snd.c) Snd.c.suspend().catch(() => { }); } else if (Snd.c) Snd.c.resume().catch(() => { }); });
    // 바다에서는 손가락·마우스가 가리키는 쪽으로 헤엄친다(손가락에 가리지 않게 조금 위로)
    const go = e => { if (this.run && this.dived && !this.hold) Sea.pointer(e.clientX, e.clientY - (e.pointerType === 'touch' ? 52 : 0)); }; for (const c of [$('cv'), $('flat')]) { c.addEventListener('pointerdown', go); c.addEventListener('pointermove', go); }
    addEventListener('keydown', e => this.keys.add(e.key.toLowerCase())); addEventListener('keyup', e => this.keys.delete(e.key.toLowerCase())); addEventListener('blur', () => this.keys.clear());
    addEventListener('storage', e => { if (e.key === Store.key && !this.busy) { Store.load(); if (UI.cur === 'lobby') UI.lobby(); } });      // 다른 창에서 한 만큼 따라간다
    addEventListener('popstate', () => this.back());
    // 클로드 페이지로 열었을 때: 새 판이 올라와 다시 열려도 쓰던 이름과 진행이 남게 한다
    const hot = window.claude && window.claude.hot; if (hot && hot.snapshot && hot.ready) { hot.snapshot(() => ({ d: Store.d, name: $('inName').value })); hot.ready(h => { if (!h) return; if (h.name) $('inName').value = String(h.name).slice(0, NAME_MAX); if (h.d && UI.cur === 'title' && !Store.d.ch && !Store.d.xp) { Store.d = Store.fix(h.d); UI.ready(); } }); }
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && self === top) navigator.serviceWorker.register('sw.js').catch(() => { });
  },
  size() { const w = innerWidth, h = innerHeight; View.resize(w, h); Flat.resize(w, h); UI.fit(); UI.measure(); if (UI.cur === 'hud' && $('track').firstChild) { UI.trackW = $('track').clientWidth - 34; for (const d of UI.dots) d._x = -1; } if (this.hold) View.frame(0); },
  begin() { Snd.init(); Voice.unlock(); if (Store.d.name || Store.d.ch) this.home(); else { UI.join(); Snd.music('lobby'); } },
  join(name) { Store.d.name = name.trim().slice(0, NAME_MAX) || NO_NAME; Store.save(); if (document.activeElement) document.activeElement.blur(); this.play(() => this.chapter()); },
  reset() { Store.d = Store.defaults(); Store.save(); Quiz.recent = []; Quiz.startAt(1); Quiz.away = false; UI.stk = null; Voice.init(); Snd.vol(); View.lobby(); UI.ready(); UI.show('title'); },

  /* ---- 시계와 기다리기 ---- */
  loop(ts) {
    requestAnimationFrame(t => this.loop(t)); const d0 = clamp((ts - this.last) / 1000, 0, .1), dt = this.hold ? 0 : d0 * this.speed; this.last = ts; if (document.hidden || this.hold) return;
    this.t += dt; if (this.crouch) View.mark = Math.min(1, View.mark + dt * 1.7); if (this.race) this.raceStep(this.race, dt); if (this.run) this.diveStep(this.run, dt); if (this.cs) this.saysStep(this.cs, dt); UI.tick(dt); this.check();
    if (View.ok) View.frame(dt); else { Flat.frame(this.t, this.race, this.run); Flat.deck(Deck.flat(dt)); }
  },
  until(f) { return new Promise((ok, no) => this.waits.push({ f, ok, no })); },
  after(s) { const T = this.t + s; return this.until(() => this.t >= T); },
  // 누를 때까지 기다린다. max 초가 지나면 저절로 넘어가고, early 초 안에 누른 것은 앞 화면에서 이어 누른 것으로 보고 세지 않는다
  tap(max, early = 0) { this.tapV = null; const t0 = this.t, T = t0 + (max || 1e9); return this.until(() => { if (this.t < t0 + early && this.tapV !== 'skip') this.tapV = null; return this.tapV || (this.t >= T && 'time'); }); },
  check() { const W = this.waits; for (let i = 0; i < W.length; i++) { const w = W[i], v = w.f(); if (v) { W.splice(i--, 1); w.ok(v); } } },
  // 한 가지 활동을 시작부터 끝까지. 끝나거나 그만두면 첫 화면으로
  async play(fn) { if (this.busy) return; this.busy = true; this.guard(); UI.onShut = null; UI.shut(true); try { await fn(); } catch (e) { if (e !== QUIT) console.error(e); } this.busy = false; this.home(); },
  quit() { this.hold = false; this.race = this.run = this.cs = null; const W = this.waits; this.waits = []; for (const w of W) w.no(QUIT); UI.closeQ(); Voice.stop(); },
  pause() { if (!this.busy || this.hold || !(UI.cur === 'hud' || UI.cur === 'sea')) return; this.hold = true; Voice.stop(); Snd.duck = true; Snd.vol(); UI.pauseSheet(); },
  resume() { this.hold = false; Snd.duck = false; Snd.vol(); this.last = performance.now(); if (UI.q && !UI.q.done) UI.sayQ(); if (UI.bd && !UI.bd.done) UI.askTurn(); },
  // 안드로이드의 「뒤로」: 게임에서 나가 버리지 않고, 겹쳐 뜬 판을 닫거나 카드를 닫거나 잠깐 멈춘다. 첫 화면에서는 두 번 누르면 나간다
  guard() { if (self !== top) return; try { if (!history.state || !history.state.swim) history.pushState({ swim: 1 }, ''); } catch (e) { } },
  back() { const open = () => !$('sheet').classList.contains('hide'), x = UI.cur === 'stage' && $('stageBox').querySelector('[data-v=quit]'); if (open()) UI.shut(); else if (x) x.click(); else this.pause(); if (this.busy || open()) this.guard(); },
  home() { Store.save(); this.race = this.run = this.cs = null; Deck.stop(); this.dived = this.hold = this.crouch = false; this.waits = []; UI.closeQ(); UI.bubOff(); UI.goOn = false; for (const id of ['fx', 'cut', 'blots']) $(id).innerHTML = ''; Voice.stop(); Sea.stop(); View.lobby(); UI.lobby(); Snd.music('lobby'); Snd.ambient(.6, .12, 0); },

  /* ---- 이야기 ---- */
  async tale(i, part) {
    const S = STORY[i], L = S[part], cast = [...new Set(L.map(l => l[0]))]; if (!L.length) return; Snd.music('lobby'); View.story(cast, S.where || 'town'); UI.taleOn(S, i);
    for (const l of L) {
      if (l[0] === 'say' && VENUES[l[4]]) View.story(cast, l[4]); View.line(l[0], l[3], l[4]); UI.line(l); this.speak(l);
      if (await this.tap(0, .3) === 'skip') break;
    }
    UI.said = null; Voice.stop();
  },
  // 대사 한 마디의 소리: 꼬르륵(Blub)·삐(Tweet) 는 효과음으로 내고, 이어지는 말은 읽어 준다. 「다시 듣기」도 이것을 부른다
  speak(l) {
    const [who, en, , , act] = l, w = WHO[who], tweet = /^twe/i.test(en), words = en.replace(/^(?:(?:blub|twe+t)\W*)+/i, ''), say = () => { if (words && UI.said === l) Voice.say(words, { rate: w.rate, pitch: w.pitch }); }; Voice.stop();
    if (act === 'sink') { Snd.splash(1); Snd.bubbles(10); } else if (tweet) Snd.whistle(/tweee/i.test(en)); else if (act === 'win') Snd.tone(660, .25, { vol: .1, f2: 990 }); if (tweet) this.after(.55).then(say, () => { }); else say();
  },
  // 이야기 한 장: 앞 이야기 → 할 일 → 뒷이야기. 통과한 순간 표시해 두어서, 「한 번 더」를 하다가 나가거나 앱을 꺼도 다시 하지 않는다
  passed(S) { if (S) Store.d.seen['p' + S.id] = 1; },
  async chapter() {
    for (;;) {
      const i = Store.d.ch, S = STORY[i]; if (!S || (S.lv && !isOpen(S.lv))) return; if (!Store.d.seen['b' + S.id]) { await this.tale(i, 'before'); Store.d.seen['b' + S.id] = 1; Store.save(); }
      if (S.go) { const [what, id] = S.go, ok = () => Store.d.seen['p' + S.id]; if (!ok()) await (what === 'meet' ? this.meet(id, null, S) : what === 'dive' ? this.diving(S) : this.lesson(id, S)); if (!ok()) return; await this.tale(i, 'after'); }
      Store.d.ch = i + 1; const g = this.award(S.xp || 0); if (!S.go) continue;
      this.race = this.run = null; UI.chapterEnd(S, i, g); Snd.fanfare(); const v = await this.tap(); await this.ups(g); if (v !== 'next' || !STORY[i + 1] || !isOpen(STORY[i + 1].lv)) return;
    }
  },
  // 레벨이 모자랄 때 권하는 수업: 가장 덜 배운 것
  train() { const L = UI.strokesOpen().map(id => ({ id, en: STROKES[id].en, v: Store.d[id] })); if (isOpen(DIVE.lv)) L.push({ id: 'dive', en: DIVE.en, v: Store.d.dive + 50 }); return L.sort((a, b) => a.v - b.v)[0]; },
  award(xp, sk = {}) { const a = heroLv(), K = Object.keys(sk), s0 = K.map(k => skillLv(k)); Store.d.xp += xp; for (const k of K) Store.d[k] += sk[k]; Store.save(); return { xp, a, b: heroLv(), sk: K.map((k, i) => ({ id: k, add: sk[k], a: s0[i], b: skillLv(k) })) }; },
  async ups(g) { for (const s of g.sk) if (s.b.n > s.a.n) { UI.skillUp(s.id, s.b.n); Snd.levelup(); Voice.say('Great! You are getting better!'); await this.tap(); break; } if (g.b.n > g.a.n) { UI.levelUp(g.a.n, g.b.n); Snd.levelup(); Voice.say('Level up!'); await this.tap(); } },

  /* ---- 영법 교실 ---- */
  async lesson(id, S) {
    for (;;) {
      const r = this.race = new Race({ kind: 'lesson', legs: [id], dist: POOL, me: { name: myName(), lv: s => skillLv(s).n, dive: 0 } }); this.log = []; this.ct = 5; View.setup(r, id === 'free' && skillLv(id).n <= 2); UI.lessonCard(id); Snd.music('lobby'); Voice.say(STROKES[id].en); await this.tap();
      UI.race(r); Snd.music('race'); View.mark = 0; this.crouch = true; UI.big('Ready?'); Voice.say('Ready?'); await this.after(1.1); UI.big('Set…'); Snd.beep(520, .16); await this.after(.8); UI.big('GO!'); Snd.whistle(); this.crouch = false; r.start(); r.react(.4); this.asking(r); await this.after(.7); UI.bigOff();
      await this.until(() => r.state === 'end'); UI.closeQ(); UI.bubOff(); Snd.cheer(.8); UI.big('Finish!'); await this.after(1.7); UI.bigOff(); Store.d.n.plays++;
      this.passed(S); const n = r.stars(), g = this.award(REWARD.lesson.xp[n - 1], { [id]: REWARD.lesson.sk[n - 1] }); Snd.fanfare(); Snd.music('lobby');
      Voice.say(UI.resLesson({ stars: n, title: `${STROKES[id].en} Class`, stats: [['Right', `${r.nOk}/${r.nQ}`], ['Best combo', r.best], ['Time', fmtSec(r.me.time)]], gain: g, words: this.log, extra: UI.engLine(this.engNew) }), WHO.bean); const v = await this.tap(); await this.ups(g); if (v !== 'again') return;
    }
  },
  // 문제를 내고 답을 받는 일. 경기가 끝날 때까지 되풀이한다
  asking(r) { this.askLoop(r).catch(e => { if (e !== QUIT) console.error(e); }); },
  async askLoop(r) {
    const M = r.meet, N = { perfect: 'Perfect!', great: 'Great!', good: 'Good!' }, on = () => this.race === r && r.state === 'swim' && !(r.me.redT > 0); let n = 0; this.engNew = 0; await this.after(1.5);
    while (on()) {
      const sink = r.me.st === 'sink', item = !sink && !!M && ++n % TUNE.itemEvery === 0, q = Quiz.make({ tier: Store.d.eng, kind: sink ? 'rescue' : item ? 'item' : 'normal', world: !!M && M.who !== 'town', lesson: !M }), a = await UI.ask(q, M || sink ? '' : 'Q' + (r.nQ + 1)); if (!a || !on()) break;
      const late = a.i < 0, ok = a.i === q.a; let title = 'Oops!'; if (late) { r.timeout(); title = "Time's up!"; } else { const x = r.answer(ok, a.sec, q); if (ok) title = x && x.grade ? N[x.grade] : 'Phew!'; }
      const up = Quiz.record(q, ok, late); if (up) { this.engNew = up; Snd.levelup(); UI.engNews(up); } this.log.push({ ex: q.ex, ok }); Store.d.n[ok ? 'ok' : 'bad']++; UI.mark(q, a.i, title); const say = q.sayAfter || (ok && q.say ? '' : q.ex.en); if (say) Voice.say(say.replace(' ↔ ', ', '), { rate: ok ? .95 : .8 }); else if (ok) Voice.stop();
      await this.after(ok ? 1.1 : 2.3); UI.closeQ();
    }
    if (this.race === r) UI.closeQ();
  },

  /* ---- 대회 ---- */
  async meet(id, stroke, S) {
    const M = MEET[id]; if (S && !M.medley) { if (UI.strokesOpen().length > 1) { View.lobby(); UI.pickStroke(M); await this.tap(); stroke = UI.stk || UI.topStroke(); } else stroke = 'free'; }
    for (;;) {
      const legs = M.medley ? MEDLEY : [stroke || 'free'], r = this.race = new Race({ kind: 'meet', legs, dist: M.dist, meet: M, me: { name: myName(), lv: s => skillLv(s).n, dive: Store.d.dive > 0 ? skillLv('dive').n : 0 }, rivals: pickRivals(M), easy: Store.d.lose[id] }); this.log = [];
      View.setup(r); UI.meetCard(M, legs); Snd.music(null); Snd.fanfare(); Snd.ambient(.5, .6, 0); Voice.say(`${M.en}! ${M.dist} meters, ${legs.length > 1 ? 'medley' : STROKES[legs[0]].en}.`); if (await this.tap() !== 'skip') await this.lineup(r, id); View.focus = null; Voice.stop();
      Snd.music(id === 'final' ? 'final' : 'race'); await this.gun(r); this.asking(r); await this.after(.8); UI.bigOff(); await this.until(() => r.state === 'end'); UI.closeQ(); const m = r.me, out = m.red; $('blots').innerHTML = '';
      if (out) Snd.aww(); else { Snd.beep(1250, .3); Snd.cheer(1.2); if (m.rank === 1) Snd.fanfare(); UI.big(`${ORD[m.rank]}!`, m.rank <= 3 ? MEDAL[m.rank] + ' medal!' : 'Good race!'); } await this.after(out ? 2.4 : 2.6); UI.bigOff();
      const R = r.result(), rank = out ? 0 : m.rank, look = View.act.map(a => a.look), top = R.filter(x => !x.out).slice(0, 3), key = `${id}.${legs.length > 1 ? 'medley' : legs[0]}`, D = Store.d; D.n.plays++; D.n.hit += r.nHit; if (rank >= 1 && rank <= 3) D.medals[key] = Math.min(D.medals[key] || 9, rank); const best = !out && (!D.best[key] || m.time < D.best[key]), had = !!D.best[key]; if (best) D.best[key] = +m.time.toFixed(2);
      this.race = null; if (View.ok) View.podium(top.map(x => ({ look: look[x.s.i] })), !top.some(x => x.s.me), M); const pass = rank >= 1 && rank <= (S && S.first ? 1 : 3); if (pass) { D.lose[id] = 0; this.passed(S); } else if (!out) D.lose[id] = (D.lose[id] || 0) + 1; const P = meetPay(M, rank, legs), g = this.award(P.xp, P.sk);
      Snd.music('lobby'); if (pass) Snd.fanfare(); Voice.say(UI.resMeet({ rank, out: out && m.why, pass, on: pass || !!(S && D.seen['p' + S.id]), newBest: best && had, rows: R, stats: [['Right', `${r.nOk}/${r.nQ}`], ['Hits', r.nHit], ['Sinks', r.nSink]], gain: g, words: this.log, extra: UI.engLine(this.engNew) }), WHO.bean); const v = await this.tap(); await this.ups(g); if (v !== 'again') return;
    }
  },
  // 선수 소개: 처음 나가는 대회는 모두, 그다음부터는 두 명만
  async lineup(r, id) { const all = r.sw.filter(s => !s.me), first = !Store.d.seen['m' + id], L = first ? all : shuffle(all).slice(0, 2); Store.d.seen['m' + id] = 1; let k = 0; for (const s of L) { View.focus = s.i; const a = View.act[s.i]; if (a) a.hello = true; UI.rival(s, ++k, L.length); Voice.say(s.who.hi, { rate: .9, pitch: .8 + (s.i * 7 % 5) * .18 }); const v = await this.tap(8); if (a) a.hello = false; if (v === 'skip') break; } },
  // 출발: 삐 소리가 난 다음에 눌러야 한다. 먼저 누르면 부정 출발(막 넘어온 0.8초 동안은 앞 화면에서 이어 누른 것으로 보고 봐준다)
  async gun(r) {
    for (;;) {
      UI.goBtn(false); View.mark = 0; this.crouch = true; UI.big('Take your marks…'); Voice.say('Take your marks.'); const t1 = this.t + .8, T = this.t + rnd(2.1, 3.7), v = await this.until(() => { if (this.t < t1) this.tapV = null; return this.tapV ? 'early' : this.t >= T && 'beep'; });
      if (v === 'early') { UI.goOn = this.crouch = false; UI.bigOff(); r.card(r.me, 'early'); if (r.me.red) { UI.race(r); r.start(); return; } await this.after(2.3); View.mark = -1; continue; }
      Snd.beep(); UI.big('GO!'); UI.goBtn(true); r.start(); r.hold(); const t0 = this.t; await this.until(() => this.tapV || this.t - t0 > 1.8); const sec = this.t - t0; UI.goOn = this.crouch = false; r.react(sec); UI.race(r); UI.pop(sec < .3 ? 'Super start!' : sec < .6 ? 'Great start!' : 'Go!', sec < .6 ? 'perfect' : 'great', sec.toFixed(2) + ' s'); return;
    }
  },

  /* ---- 경기 한 걸음 ---- */
  raceStep(r, dt) {
    const n = Math.max(1, Math.ceil(dt * 60 - .01)); for (let i = 0; i < n; i++) r.step(dt / n); for (const e of r.ev.splice(0)) { View.event(e); this.event(r, e); } const m = r.me; if (UI.cur === 'hud') UI.raceTick(r);
    const h = Math.floor(m.ph * 2); if (h !== this.half) { this.half = h; if (m.st === 'swim' && !(m.dive > 0) && r.state === 'swim') Snd.stroke(clamp(m.v / 1.6, .4, 1.3)); }
    if ((this.amb = (this.amb || 0) - dt) < 0) { this.amb = .4; const u = m.dive > 0 || m.st === 'sink' ? 1 : 0; Snd.ambient(u ? .2 : .5 + m.v * .25, r.meet ? (u ? .15 : .45 + .5 * smooth(r.dist - 20, r.dist, m.d)) : .12, u); const o = r.order && r.order.map(s => s.i).join(); if (r.meet && View.ok && r.state === 'swim' && o !== this.ord && (this.bt = (this.bt || 0) - .4) < 0) { this.ord = o; this.bt = 1.2; World.board({ title: r.meet.en, rows: r.order.map(s => s.me ? myName() : s.name) }); } }
    if (!r.meet && r.state === 'swim' && (this.ct -= dt) < 0 && m.st === 'swim') { this.ct = rnd(8, 12); UI.coach(...pick(STROKES[m.stroke].tips)); }
  },
  event(r, e) {
    const me = e.s && e.s.me, nm = s => s.me ? 'you' : esc(s.name), T = e.type;
    if (T === 'plunge') Snd.splash(me ? 1 : .22); if (T === 'turn' && me) Snd.splash(.5); if (T === 'stroke' && me) { UI.big(STROKES[e.s.stroke].en + '!'); this.after(1.3).then(() => UI.bigOff(), () => { }); }
    if (T === 'right' && me) { Snd.right(e.combo); UI.pop({ perfect: 'Perfect!', great: 'Great!', good: 'Good!' }[e.grade], e.grade, e.combo > 1 ? e.combo + ' combo' : ''); if (!r.meet && chance(.5)) { UI.coach(...pick(SAYS.good)); this.ct = rnd(6, 9); } if (e.combo % 5 === 0) Snd.cheer(.7); }
    if (T === 'gulp' && me) { Snd.wrong(); Snd.gulp(); if (e.n < TUNE.gulps) UI.pop('Gulp!', 'bad'); if (!r.meet && e.n < 3) { UI.coach(...pick(e.n === 2 ? SAYS.care : SAYS.bad)); this.ct = rnd(6, 9); } } if (T === 'dry' && me) UI.news('You blew the water out!', 'good'); if (T === 'late' && me) Snd.aww();
    if (T === 'sink') { if (me) { Snd.sink(); Store.d.n.sink++; UI.pop('Help!', 'bad', 'Blub, blub…'); } else UI.news(`${nm(e.s)} is sinking!`); } if (T === 'rescue' && me) { Snd.spout(); UI.pop('Phew!', 'great', 'You are up again!'); }
    if (T === 'item' && me) { Snd.item(); UI.pop(ITEMS[e.item].en + '!', 'item', '', 78); const D = Store.d.seen, k = 'i' + e.item; if (!D[k]) { D[k] = 1; UI.news(ART[e.item] + esc(ITEMS[e.item].fun), 'good', 4500); } } if (T === 'noTarget' && me) UI.news('Nobody is ahead of you!');
    if (T === 'throw') { const mine = e.to.some(x => x.me); if (me) { Snd.toss(); UI.news(`${ART[e.item]}➜ ${e.to.length > 1 ? 'everybody ahead' : nm(e.to[0])}`, 'good'); } else if (mine) { Snd.toss(); Snd.beep(700, .12); } }
    if (T === 'use') { if (e.item === 'shield') Snd.shield(); if (e.item === 'fins') Snd.dash(); if (e.item === 'dolphin') { Snd.dolphin(); Snd.splash(.7); } if (me) UI.pop(ITEMS[e.item].en + '!', 'item'); else UI.news(`${ART[e.item]}${nm(e.s)}: ${ITEMS[e.item].en}!`); }
    if (T === 'dodge' && me) { Snd.shield(); UI.pop('Dodge!', 'perfect', { dive: 'Under the water!', shield: 'The bubble stopped it!', answer: 'Your answer stopped it!' }[e.how]); }
    if (T === 'hit') { const k = e.item, f = { balloon: 'pop', duck: 'quack', jelly: 'zap', ink: 'ink' }[k], near = me || e.from.me; if (near) { Snd[f](); if (k === 'duck') Snd.splash(.6); } if (me) { UI.pop({ balloon: 'Splash!', duck: 'Quack!', jelly: 'Zap!', ink: 'Splat!' }[k], 'bad'); UI.news(`${ART[k]}${nm(e.from)} hit you!`, 'bad'); if (k === 'ink') UI.blots(); } else if (e.from.me) { UI.news(`${ART[k]}You hit ${nm(e.s)}!`, 'good'); Snd.cheer(.4); } else if (chance(.5)) UI.news(`${nm(e.from)} ${ART[k]} ${nm(e.s)}`); }
    if (T === 'dive' && me) { Snd.splash(.6); Snd.bubbles(7); } if (T === 'surface' && me) { Snd.splash(.5); if (e.gasp) UI.pop('Gasp!', 'bad', 'Out of air!'); }
    if (T === 'card') { Snd.whistle(e.red); if (me) { UI.foul(e.red, e.why); Store.d.n[e.red ? 'red' : 'yellow']++; Voice.say(e.red ? 'Red card! You are out!' : 'Yellow card! ' + FOULS[e.why][0], { pitch: .8 }); if (e.red) { UI.closeQ(); Snd.claw(); } } else UI.news(`${nm(e.s)}: ${e.red ? 'red' : 'yellow'} card!`, 'bad'); }
    if (T === 'out') { if (!me) UI.news(`${nm(e.s)} is out!`, 'bad'); } if (T === 'ref' && UI.cur === 'hud') { if (e.go) Snd.tone(880, .12, { vol: .08 }); else Snd.whistle(); } if (T === 'finish' && !me && r.state === 'swim') UI.news(`${nm(e.s)} is ${ORD[e.s.rank] || 'in'}!`);
  },
  // 두 번 톡톡 눌러 아이템을 둘 다 쓰거나 잠수했다가 바로 나오지 않게, 같은 단추는 0.4초 뒤에야 다시 듣는다
  meetOn() { return !!(this.race && this.race.kind === 'meet'); },
  item(i) { const r = this.race; if (!this.meetOn() || this.hold || r.state !== 'swim' || !r.me.items[i] || this.t < this.itemAt) return; this.itemAt = this.t + .4; if (!r.useItem(r.me, i) && r.me.items[i] && r.me.st !== 'swim') UI.news('Not now!'); },
  dive() { const r = this.race; if (!this.meetOn() || this.hold || r.state !== 'swim' || this.t < this.diveAt) return; this.diveAt = this.t + .4; if (!r.me.diveLv) return UI.news('Learn it in Diving Class!'); const was = r.me.dive > 0; if (!r.toggleDive() && !was) UI.news('Out of breath! Wait a little!'); },

  /* ---- 「Coach says」: 듣고 움직이기 ---- */
  async says() {
    let sel = 0;
    for (;;) {
      this.cs = null; this.deckFor(saysMode() > 2); Snd.ambient(.5, .2, 0); Snd.music('lobby'); UI.saysCard(sel); await this.tap(); const D = Store.d, k = UI.pack, trick = UI.mode === 2, key = (trick ? 'trick' : 'says') + k; this.ruleOff();
      if (UI.mode > 2) { sel = await this.myTurn(k); if (sel < 0) return; continue; } D.seen.says = 1; if (trick && !D.seen.trick) { UI.ruleCard(); this.ruleTour(); await this.tap(); this.ruleOff(); D.seen.trick = 1; }
      const run = new SaysRun({ lv: k, stage: engStage(), trick, fresh: !D.best['says' + k] && !D.best['trick' + k], known: s => !!D.words[s] && D.words[s].ok > 0 }); this.log = [];
      UI.says(run); this.cs = run; Snd.music('race'); UI.big('Ready?'); Voice.say('Are you ready?', WHO.bean); Deck.talk = 1; await this.after(1.5); UI.big('Listen!'); Snd.whistle(); await this.after(.8); UI.bigOff();
      while (run.state !== 'done') await this.command(run);
      UI.closeQ(); UI.bubOff(); for (const w of ['me', 'mom', 'dad']) Deck.mood(w, 'win'); if (run.stars() > 1) Deck.mood('bean', 'clap'); Deck.cheer(60); Snd.cheer(1); UI.big('Good job!'); await this.after(1.9); UI.bigOff(); this.cs = null; D.n.plays++;
      const n = run.stars(), more = n >= 2 && k === saysLv() && k < SAY_MAX; D.best[key] = Math.max(D.best[key] || 0, n); if (more) D.says = k + 1; const g = this.award(REWARD.says.xp[n - 1] + (trick ? REWARD.says.trick : 0)); sel = 0; Snd.fanfare(); Snd.music('lobby');
      Voice.say(UI.resLesson({ stars: n, title: 'Coach Says', stats: [['Right', `${run.nOk}/${SAYS_TUNE.n}`], ...(trick ? [['Tricks', `${run.nIce}/${run.nTrick}`], ['Cards', run.nFool]] : [['Best combo', run.best], ['Splashes', run.nFall]])], gain: g, words: this.log, extra: more ? `<p class="hi new"><span><b class="lvb" style="background:var(--ok)">Step ${k + 1} is open!</b> ${esc(SAY_PACKS[k + 1][0])}</span>${eTag(SAY_PACKS[k + 1][1])}</p>` : '' }), WHO.bean); const v = await this.tap(); await this.ups(g); if (v !== 'again') return; if (!more) sel = k;
    }
  },
  // 의자에 앉는 코치: 「My Turn!」 에서는 내 강아지, 나머지 놀이에서는 콩이
  deckFor(mine) { Deck.start(mine); Voice.say(mine ? 'Today, you are the coach!' : 'Coach says, let’s move!', WHO.bean); Deck.talk = 1.8; },
  /* 속임수의 규칙을 몸으로 보여 준다: 1 이면 "Coach says, jump!" 에 다 함께 뛰고, 0 이면 "Jump!" 에 아빠만 뛰었다가 카드를 받는다.
     다른 것을 누르거나 놀이로 넘어가면(ruleOff) 하던 것을 멈춘다 */
  ruleN: 0,
  ruleOff() { this.ruleN++; this.moveN++; Deck.stopActs(); Deck.thaw(); for (const w of ['me', 'mom', 'dad', ...(Deck.turn ? ['bean'] : [])]) { Deck.mood(w, ''); Deck.hat(w, ''); } Deck.show = ''; Deck.zoom = 0; UI.bubOff(); UI.ruleOn(-1); },
  async showRule(go) {
    this.ruleOff(); const id = this.ruleN, J = [['jump', 1]], step = async s => { await this.after(s); if (id !== this.ruleN) throw QUIT; };
    try {
      UI.ruleOn(go); for (const w of ['me', 'mom', 'dad']) Deck.mood(w, 'listen', go ? 1.5 : .9); Voice.say(go ? 'Coach says, jump!' : 'Jump!', WHO.bean); Deck.talk = go ? 1.5 : .8; await step(go ? 1.5 : .9);
      if (go) { Deck.act('mom', J, .1); Deck.act('dad', J, .2); this.moves('me', J); await step(1.9); }
      else { Deck.act('dad', J); Snd.act('jump', 0); await step(.25); Snd.ice(); Deck.freeze(['me', 'mom']); await step(.75); Snd.whistle(); Deck.card(false); Deck.mood('dad', 'sad', 1.8); await step(.8); Deck.thaw(); Snd.crack(); await step(1); }
      UI.ruleOn(-1); return true;
    } catch (e) { if (e !== QUIT) console.error(e); return false; }
  },
  async ruleTour() { const id = ++this.ruleN; try { Voice.say('Listen for the magic words!', WHO.bean); Deck.talk = 1.8; await this.after(2.1); if (id !== this.ruleN) return; for (const go of [1, 0, 1, 0]) if (!await this.showRule(go)) return; Voice.say('Got it?', WHO.bean); Deck.talk = .8; } catch (e) { if (e !== QUIT) console.error(e); } },
  // 몸짓을 시키고, 소리와 세는 숫자를 박자에 맞춘다. 돌려주는 값은 다 하는 데 걸리는 시간(초)
  moves(w, seq, sp = 1) {
    const id = ++this.moveN; Deck.act(w, seq, 0, sp); for (const b of Moves.beats(seq)) this.after(b.t / sp).then(() => { if (id !== this.moveN) return; Snd.act(b.id, b.i); if (w === 'me') Deck.beat(b.id, b.i); if (b.n && this.cs) UI.pop(String(b.i + 1), 'perfect', '', 0, w === 'me' ? 'me' : 'coach'); }, () => { });
    return Moves.total(seq) / sp;
  },
  // 시키는 말 하나: 듣고 → 고르고 → 다 함께 움직인다
  async command(run) {
    const T = SAYS_TUNE, sos = run.state === 'fall', i = run.i; if (!sos && i === T.n - T.fast) { UI.big('Faster!'); Snd.whistle(); Voice.say('Faster!', { rate: 1.15, pitch: WHO.bean.pitch }); Deck.talk = .8; await this.after(1.1); UI.bigOff(); }
    if (this.dadSit) Deck.mood('dad', ''); this.dadGo = false; this.dadSit = run.trick && run.dadOut === i; if (this.dadSit) Deck.mood('dad', 'bench'); if (run.out) return this.bench(run);
    const q = run.question(), sp = q.fast ? 1.3 : q.act.length > 1 ? 1.15 : 1; for (const w of this.dadSit ? ['me', 'mom'] : ['me', 'mom', 'dad']) Deck.mood(w, 'listen', 2.2); if (q.demo) this.after(1).then(() => { if (UI.q && UI.q.q === q) this.moves('bean', q.act); }, () => { });
    this.helped = q.helpAt <= 0; const a = await UI.ask(q, ''); if (!a) throw QUIT; if (q.trick) return this.tricked(run, q, a, sp); const late = a.i < 0, ok = a.i === q.a, mine = late ? null : q.opts[a.i].act;
    run.answer(ok, late); if (!sos) { Quiz.record(q, ok); this.log.push({ ex: q.ex, ok }); Store.d.n[ok ? 'ok' : 'bad']++; } UI.mark(q, a.i, ok ? (a.sec < 2.5 ? 'Perfect!' : 'Great!') : late ? run.trick && !sos ? 'I said “Coach says”!' : "Time's up!" : 'Oops!'); this.moveN++; Deck.stopActs(); for (const w of ['me', 'mom', 'dad']) Deck.mood(w, '');
    const ev = run.ev.splice(0), has = t => ev.find(e => e.type === t); if (sos) return this.sos(run, q, ok, has('rescue'));
    // 엄마는 늘 맞게, 아빠는 가끔 엉뚱하게
    const mom = () => { Deck.act('mom', q.act, .12, sp); if (this.dadSit) Deck.mood('dad', 'bench'); else if (run.dad === 'back') { Deck.back('dad'); Snd.splash(.6); } else if (run.dad && run.dad !== 'fall') { Deck.act('dad', [[run.dad, 1]], .3, sp); this.after(1).then(() => UI.news('Oh, Dad! That is not it!'), () => { }); } else Deck.act('dad', q.act, .35, sp); };
    if (ok) { Snd.right(run.combo); Voice.say(q.sayAfter, { rate: q.fast ? 1.1 : 1, pitch: 1.2 }); mom(); const sec = this.moves('me', q.act, sp); if (has('combo')) { Deck.cheer(); Snd.cheer(.6); UI.pop(run.combo + ' combo!', 'great', '', -40); } if (has('dry')) UI.news('You blew the water out!', 'good'); await this.after(Math.max(1.5, sec + .15)); }
    else {
      Snd.wrong(); mom(); if (mine) { const sec = this.moves('me', mine, sp); await this.after(Math.min(sec, 2.4)); if (run.state !== 'fall') { Snd.gulp(); UI.pop('Gulp!', 'bad'); Deck.mood('me', 'sad', 1.6); } } else Snd.aww();
      // 콩이가 바르게 다시 보여 준다
      Voice.say(q.teach, { rate: .85, pitch: WHO.bean.pitch }); Deck.talk = 1; await this.after(this.moves('bean', q.act, Math.max(sp, 1.1)) + .3);
    }
    UI.closeQ(); Deck.stopActs(); if (run.dad === 'fall') { Deck.fall('dad'); await this.after(Deck.FALL); Snd.splash(1.1); UI.news('Splash! Dad fell in!', 'good'); await this.after(.6); }
    if (run.state === 'fall') await this.plunge();
  },
  async plunge() { Deck.mood('me', ''); Deck.fall('me'); UI.pop('Whoa!', 'bad'); await this.after(Deck.FALL); Snd.splash(1.3); Snd.sink(); Store.d.n.sink++; await this.after(.5); UI.pop('Help!', 'bad', 'Blub, blub…'); await this.after(1.1); },
  // 속임수가 끝났을 때: 안 움직였으면 얼음이 되었다가 와장창 깨지고, 속아서 움직였으면 콩이가 호루라기를 불고 카드를 든다. 엄마는 늘 안 속고, 아빠는 가끔 먼저 움직인다(dadGo)
  async tricked(run, q, a, sp) {
    const ok = a.i < 0, dad = this.dadGo, cold = dad || this.dadSit ? ['mom'] : ['mom', 'dad'], say = (t, s) => { Voice.say(t, WHO.bean); Deck.talk = s; }, melt = () => { for (const e of $('fx').querySelectorAll('.pop.ice')) e.remove(); }; run.answer(ok, false, dad); Store.d.n[ok ? 'ok' : 'bad']++; const ev = run.ev.splice(0), has = t => ev.find(e => e.type === t);
    this.moveN++; Voice.stop(); Deck.who.bean.seq = null; UI.mark(q, a.i, ok ? 'Freeze!' : 'Oops!'); for (const w of ['me', 'mom', 'dad']) if (w !== 'dad' || !this.dadSit) Deck.mood(w, '');
    if (ok) {
      Snd.ice(); Deck.freeze(['me', ...cold]); UI.pop('Freeze!', 'ice'); if (has('dry')) UI.news('You blew the water out!', 'good'); await this.after(run.dad ? .9 : 1.25);
      if (run.dad) { const red = run.dad === 'red', D = Deck.who.dad; melt(); Snd.whistle(red); Deck.card(red); UI.pop(red ? 'Red card!' : 'Oops!', 'bad', red ? 'Dad sits out one turn!' : 'Dad moved!', 0, D.g ? D.g.position : 'me'); Deck.mood('dad', 'sad', 2.4); await this.after(1.1); }
      melt(); Deck.thaw(); Snd.crack(); Snd.right(run.combo); if (has('combo')) { Deck.cheer(); Snd.cheer(.6); UI.pop(run.combo + ' combo!', 'great', '', -40); } Deck.mood('me', 'win', 1.3); const [w, e] = q.by[2] ? [q.by[2], '#nosay'] : pick(SAYS.ice); UI.coach(w, e, 1.6); say(w, 1.4); if (!run.dad) Deck.act('bean', [['clap', 1]], .1); await this.after(1.7);
    } else {
      const red = has('card').red; Snd.wrong(); Deck.freeze(cold); const sec = this.moves('me', q.opts[a.i].act, sp); await this.after(Math.min(sec, .9)); Snd.whistle(red); Deck.card(red); UI.foul(red, red ? 'out' : 'trick'); Store.d.n[red ? 'red' : 'yellow']++; if (run.dad) UI.news(run.dad === 'red' ? 'Dad sits out one turn, too!' : 'Dad moved, too!', 'bad'); say(red ? 'Red card! Two cards! Sit out one turn!' : 'Yellow card! I didn’t say, Coach says!', 2);
      await this.after(.9); Deck.stopActs(); Deck.mood('me', 'sad', 2); await this.after(1.4); Deck.thaw(); Snd.crack(); await this.after(.5);
    }
    UI.closeQ(); Deck.stopActs();
  },
  // 레드카드를 받은 다음 차례: 앉아서 쉬는 동안, 식구들이 하는 것을 보고 듣는다
  async bench(run) {
    const r = run.rest(); Deck.mood('me', 'bench'); UI.rest(r); Voice.say('Sit out one turn!', WHO.bean); Deck.talk = 1.2; await this.after(1.6); Voice.say(r.line, WHO.bean); Deck.talk = 1.4; Deck.mood('mom', 'listen', 1.6); if (!this.dadSit) Deck.mood('dad', 'listen', 1.6); await this.after(1.7);
    const sec = this.moves('mom', r.act); if (!this.dadSit) Deck.act('dad', r.act, .25); await this.after(sec + .5); UI.closeQ(); Deck.stopActs(); Deck.mood('me', ''); if (run.state !== 'done') { Snd.shield(); UI.pop('You are back!', 'great'); await this.after(.9); }
  },
  // 물에 빠졌을 때: 맞히면 뛰어오르고, 거듭 못 맞히면 엄마가 건져 준다
  async sos(run, q, ok, up) {
    Voice.say(q.sayAfter, { rate: 1, pitch: 1.2 }); if (ok) Snd.right(1); else { Snd.wrong(); Snd.bubbles(8); } await this.after(ok ? .7 : 1.7); UI.closeQ(); if (!up) return;
    Deck.back('me'); Snd.spout(); Snd.splash(.7); await this.after(Deck.BACK); UI.pop('Phew!', 'great', up.self ? 'You are up again!' : 'Mom helped you!'); if (run.i < SAYS_TUNE.n) await this.after(.9);
  },
  /* ---- 「My Turn!」: 내가 코치 되기 ----
     한 판을 한다. 돌려주는 값은 다음에 골라 둘 단계(0 이면 새로 열린 것), 그만하면 -1 */
  async myTurn(k) {
    const D = Store.d, key = 'turn' + k, W = D.words, ok = s => !!W[s] && W[s].ok > 0, run = new TurnRun({ lv: k, stage: engStage(), fresh: !D.best[key], known: w => { const d = TURN_DO.find(d => d[1] === w); return ok(w) || !!d && !!MOVE[d[0]] && ok(bigFirst(MOVE[d[0]].say) + '!'); } });      // 「Coach says」 에서 맞힌 동작은 아는 낱말로 친다
    D.seen.says = D.seen.turn = 1; UI.mine(run); this.cs = run; UI.big('My Turn!'); Deck.mood('me', 'win', 2); this.word('bean', run.fresh ? 'You are the coach! Pick the words, and say it!' : 'You are the coach!'); await this.after(run.fresh ? 3 : 1.9); UI.bigOff();
    while (run.state !== 'done') await this.myCall(run);
    UI.closeQ(); UI.bubOff(); for (const w in Deck.who) Deck.mood(w, 'win'); Deck.cheer(60); Snd.cheer(1); UI.big('Great job, Coach!'); await this.after(2); UI.bigOff(); this.cs = null; D.n.plays++;
    const n = run.stars(), more = n >= 2 && k === turnLv() && k < TURN_MAX, N = more && turnCards(TURN_STEPS[k + 1][0][0]); D.best[key] = Math.max(D.best[key] || 0, n); if (more) D.turn = k + 1; const g = this.award(REWARD.says.xp[n - 1] + REWARD.says.trick); Snd.fanfare(); Snd.music('lobby');
    Voice.say(UI.resLesson({ stars: n, title: 'My Turn!', stats: [['Right', `${run.nOk}/${run.scored}`], ['New lines', run.said.length], ['Cards for Dad', run.dadCards]], gain: g, words: run.said.map(s => ({ ex: { en: s.en, e: s.e }, ok: s.ok })), extra: N ? `<p class="hi new"><span><b class="lvb" style="background:var(--ok)">Step ${k + 1} is open!</b> ${esc(turnLine(N))}</span>${eTag(turnArt(N))}</p>` : '' }), WHO.bean); const v = await this.tap(); await this.ups(g); return v !== 'again' ? -1 : more ? 0 : k;
  },
  // 식구 하나가 말한다: 제 목소리로, 말풍선(bub)과 함께. 소리의 끝을 기다릴 일이 있으면 cb 의 end·fail
  word(w, text, bub, cb = {}, rate = 1) { const V = WHO[w], sec = .5 + text.length * .065 / rate; Deck.ask(w, sec); if (bub) UI.coach(bub[0], bub[1], Math.max(sec, 1.4)); Voice.say(text, Object.assign({ rate: V.rate * rate, pitch: V.pitch }, cb)); return sec; },
  // 무엇을 시킬지 묻는 말. 콩이가 묻고, 콩이에게 시킬 차례에는 엄마가 묻는다
  askTurn(run, first, cb) { const c = run.cur, w = c.goal && /bean/.test(c.goal[0].id) ? 'mom' : 'bean'; this.word(w, c.ask, c.goal ? ['Listen, Coach!', '👂'] : c.kind === 'trick' ? ['Trick Dad!', '😜'] : c.kind === 'end' ? ['Big finish!', '🎉'] : ['Say anything!', '💭'], cb, first ? .95 : .76); },
  // 한 차례: 시킬 말을 듣고 → 카드로 문장을 만들고 → 외치면 → 식구들이 말한 그대로 한다. 틀렸으면 틀린 칸만 다시 고른다
  async myCall(run) {
    const c = run.deal(), all = !c.goal && c.kind !== 'free'; for (const w in Deck.who) Deck.mood(w, ''); if (all) Deck.call(['dad', 'mom', 'bean']);
    for (;;) {
      if (!await UI.board(run)) throw QUIT; UI.bubOff(); const r = run.say(), D = Store.d; UI.saying(r.line); if (r.fool) { await this.foolDad(r); break; }
      await this.obey(r.C); const w = c.goal && /bean/.test(c.goal[0].id) ? 'mom' : 'bean';
      if (r.ok) {
        const yes = turnYes(r.C); Snd.right(run.nOk); UI.verdict(true, yes); this.word(w, yes); if (r.words.length && r.first) Quiz.record({ keep: r.words, ex: { en: r.line } }, true); if (c.goal) D.n[r.first ? 'ok' : 'bad']++; if (run.nOk > 1 && r.first && c.goal) { Deck.cheer(); Snd.cheer(.5); } await this.after(Math.max(1.9, .9 + yes.length * .06)); break;
      }
      // 무엇이 틀렸는지: 말한 것과 시키려던 것을 나란히 보여 주고, 그 칸만 다시 고른다
      Snd.wrong(); for (const j of r.wrong) if (c.goal && c.goal[j].word) Quiz.record({ keep: [c.goal[j].word], ex: { en: r.line } }, false); UI.verdict(false, r.not, c.goal ? r.wrong.map(j => [r.C[j], c.goal[j], run.contrast(r.C[j], c.goal[j])]) : []); this.word(w, r.not, null, {}, .9); await this.after(Math.max(2, .9 + r.not.length * .07)); this.hats('');
    }
    for (const w in Deck.who) Deck.mood(w, ''); this.hats(''); Deck.show = '';
  },
  hats(kind, L = ['dad', 'mom', 'bean']) { let any = !kind; for (const w of L) { const c = Deck.who[w], had = c && c.f && c.f.hatId; if (!kind && !had) continue; Deck.hat(w, kind); any = true; if (!kind) Snd.poof(); } if (kind && any) Snd.poof(); },
  // 내가 확성기로 외친다. 소리가 끝날 때까지(안 끝난다고 알려 주지 않는 기기에서는 말의 길이만큼) 기다린다
  async shout(line) { let said = false; const t0 = this.t, end = () => { said = true; }; Deck.mood('me', 'shout'); Voice.say(line, { rate: .92, pitch: WHO.me.pitch, end, fail: end }); await this.until(() => this.t > t0 + (said ? 1.25 : 1.4 + line.length * .085)); Deck.mood('me', ''); },
  /* 말한 그대로 하기: 외치면 → "OK, Coach!" → 앞으로 나와 동물 모자를 쓰고 → 몸짓. on 은 이어서 해도 되는지 보는 함수(시작 카드에서 다른 것을 누르면 QUIT 을 던진다) */
  async obey(C, on = () => { }) {
    const A = turnAct(C), L = A.cast, step = async s => { await this.after(s); on(); }, rest = Object.keys(Deck.who).filter(w => w !== 'me' && !L.includes(w)); for (const w of L) Deck.mood(w, 'listen', 9); await this.shout(turnLine(C)); on();
    for (const w of L) { Deck.mood(w, ''); Deck.act(w, [['salute', 1]], 0, 1.5); } this.word(L[0], 'OK, Coach!', ['OK, Coach!', '👍']); await step(.62); const go = Deck.call(L); if (go) await step(go); if (A.hat) this.hats(A.hat, L); Deck.show = turnArt(C);
    for (const w of rest) Deck.mood(w, 'laugh', 9); Deck.mood('me', 'clap', 9); Deck.zoom = UI.cur === 'hud' ? L.length : 0; await step(this.perform(A) + .1); Deck.zoom = 0; for (const w in Deck.who) Deck.mood(w, '');
  },
  // 시킨 몸짓을 하고, 소리와 세는 숫자를 박자에 맞춘다. 돌려주는 값은 걸리는 시간(초)
  perform(A, L = A.cast) {
    const id = ++this.moveN, D = Deck.who[L[0]]; L.forEach((w, j) => Deck.act(w, A.seq, .08 * j, A.sp));
    for (const b of Moves.beats(A.seq)) this.after(b.t / A.sp).then(() => { if (id !== this.moveN) return; Snd.act(b.id, b.i); for (const w of L) Deck.beat(b.id, b.i, w); if (A.count) UI.pop(String(b.i + 1), 'perfect', '', 0, D && D.g ? D.g.position : 'me'); }, () => { }); return Moves.total(A.seq) / A.sp;
  },
  // 아빠 속이기: "Coach says" 없이 말하면 아빠만 움직인다. 내가 카드를 주고, 두 번째에는 레드카드라 물에 빠진다
  async foolDad(r) {
    const A = r.act, D = Deck.who.dad, at = D.g ? D.g.position : 'me'; for (const w of A.cast) Deck.mood(w, 'listen', 9); await this.shout(r.line); for (const w of A.cast) Deck.mood(w, ''); Deck.show = '#who-dad ' + r.C[1].e; const sec = this.perform(A, ['dad']); await this.after(.35); Snd.ice(); Deck.freeze(['mom', 'bean']); UI.pop('Freeze!', 'ice', '', 0, Deck.who.bean.g ? Deck.who.bean.g.position : 'coach');
    await this.after(clamp(sec - .35, .8, 1.5)); this.moveN++; Deck.stopActs(); Deck.mood('dad', 'sad', 20); UI.giveCard(r.red); await this.tap(8, .25); UI.bar(`<i class="cd${r.red ? ' red' : ''}"></i><b>${r.red ? 'Red card! Splash!' : 'Yellow card!'}</b>`); Snd.whistle(r.red); Deck.card(r.red); this.word('dad', 'Oh, no!', ['Oh, no!', '😅']); Store.d.n.ok++; await this.after(1.3);
    Deck.thaw(); Snd.crack(); Deck.mood('mom', 'laugh', 6); Deck.mood('bean', 'laugh', 6); Snd.act('laugh');
    if (r.red) { Deck.mood('dad', ''); Deck.fall('dad'); await this.after(Deck.FALL); Snd.splash(1.2); UI.pop('Splash!', 'great', '', 0, at); await this.after(1.3); Deck.back('dad'); Snd.spout(); await this.after(Deck.BACK); } else { this.word('bean', 'Ha ha! You got him, Coach!', ['You got him!', '😜']); Deck.mood('bean', 'laugh', 3); await this.after(1.9); }
  },
  // 시작 카드의 보기를 눌렀을 때: 내 강아지가 말하고 식구들이 그대로 한다
  async showLine(s) { this.ruleOff(); const id = this.ruleN, C = turnCards(s); try { await this.obey(C, () => { if (id !== this.ruleN) throw QUIT; }); this.hats(''); Deck.show = ''; } catch (e) { if (e !== QUIT) console.error(e); } },
  saysStep(run, dt) {
    if (run instanceof TurnRun) { if (UI.cur === 'hud') UI.mineTick(run); return; } if (UI.cur === 'hud') UI.saysTick(run); const c = UI.q, q = c && c.q; if (!q || c.done) return; const u = c.t - c.grace; if (!this.helped && u > q.helpAt) { this.helped = true; this.moves('bean', q.act); UI.coach('Like this!', '#ahead', 2); }
    if (q.dadAt && !this.dadGo && u > q.dadAt) { this.dadGo = true; Deck.act('dad', q.act, 0, q.fast ? 1.3 : 1); Snd.act(q.act[0][0], 0); }
  },

  /* ---- 잠수 교실 ---- */
  async diving(S) {
    for (;;) {
      const tier = diveTier(), run = this.run = new DiveRun({ lv: skillLv('dive').n, tier, words: diveWords(tier), span: innerHeight > innerWidth ? 9.2 : 5.2 }), words = run.words.slice(); this.dived = false; Sea.start(run, S ? 'whistle' : 'star'); UI.diveCard(run, S); Snd.music('deep'); Snd.ambient(.1, 0, 1); await this.tap();
      UI.sea(run); this.dived = true; Snd.splash(.8); Snd.bubbles(12); Voice.say(run.word.en); await this.until(() => run.state === 'end' && run.endT > 3.6); this.dived = false; Store.d.n.plays++; this.passed(S); const n = run.stars(), g = this.award(REWARD.lesson.xp[n - 1], { dive: REWARD.lesson.sk[n - 1] });
      Snd.fanfare(); Voice.say(UI.resLesson({ stars: n, title: S ? 'You found the whistle!' : 'Diving Class', stats: [['Words', words.length], ['Oops', run.wrong], ['Out of air', run.gasps]], gain: g, words: words.map(w => ({ ex: { en: w.en, e: w.e }, ok: true })) }), WHO.bean); const v = await this.tap(); await this.ups(g); if (v !== 'again') { Sea.stop(); return; }
    }
  },
  diveStep(d, dt) {
    if (!this.dived) return; const K = this.keys, x = (K.has('arrowright') || K.has('d') ? 1 : 0) - (K.has('arrowleft') || K.has('a') ? 1 : 0), y = (K.has('arrowup') || K.has('w') ? 1 : 0) - (K.has('arrowdown') || K.has('s') ? 1 : 0); if (x || y) d.move(x * dt * 5, y * dt * 6.5);
    const n = Math.max(1, Math.ceil(dt * 60 - .01)), at = { x: d.x + d.ox, y: d.y, z: 0 }; for (let i = 0; i < n; i++) d.step(dt / n); if (UI.cur === 'sea') UI.seaTick(d);
    for (const e of d.ev.splice(0)) {
      Sea.event(e); const T = e.type; if (T === 'letter') { Snd.tone(523 * Math.pow(2, e.i * 2 / 12), .25, { vol: .18, type: 'triangle' }); if (d.got) Voice.say(e.ch, { rate: 1 }); } if (T === 'word') { Snd.right(3); UI.pop(e.w.en, 'perfect', e.w.e, 0, at); Voice.say(e.w.en); const W = Store.d.words, w = W[e.w.en] = W[e.w.en] || { ok: 0, bad: 0, t: 0 }; w.ok++; w.t = Date.now(); this.after(1.5).then(() => { if (this.run === d && d.state === 'play') Voice.say(d.word.en, { rate: .75 }); }, () => { }); }
      if (T === 'bad') { Snd.wrong(); UI.pop('Oops!', 'bad', `Find ${e.need}!`, 0, at); } if (T === 'air') Snd.bubbles(6); if (T === 'sting') { Snd.zap(); UI.pop('Ouch!', 'bad', 'Jellyfish!', 0, at); } if (T === 'gasp') { Snd.gulp(); UI.pop('Gasp!', 'bad', 'Out of air!', 0, at); } if (T === 'end') { Snd.levelup(); Snd.cheer(.6); }
    }
  }
};
Main.boot();
