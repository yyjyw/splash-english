// Splash English: 첫 화면 → 지도 → 단계 카드 → 이야기 → 헤엄 → 결과. 모든 화면을 여기서 잇는다
import { makeWorld } from './world/setup.js';
import { Input } from './core/input.js';
import { S, save, wipeAll, ME, players, switchTo, rate, level, rank, PERKS, perks, total, learn, due, wrongs, held, pearls, ducks, seenBefore, today } from './core/save.js';
import { CFG } from './config.js';
import { Hud, WHO, esc } from './ui/hud.js';
import { Screens, MED } from './ui/screens.js';
import { Audio } from './audio/audio.js';
import { canEcho, echo } from './audio/echo.js';
import { Run } from './play/run.js';
import { Race } from './play/race.js';
import { build, buildFix, buildDaily, needs } from './play/stage.js';
import { StageMap } from './play/map.js';
import { Title, Locker } from './play/scenes.js';
import { picTex } from './play/friends.js';
import { load as loadPic } from './play/cards.js';
import { CAPS, INFO } from './cast/actor.js';
import { lands } from './world/lands.js';
import { STAGES, WORLDS, stagesOf, SLOTS, prologue, intros, outros, gags, byId, PIC } from './english/course.js';
import { HELLO } from './english/lines.js';
import { full } from './play/words.js';
import { HEROES, WORLD_GOALS, CREDITS, TRAILS } from './ui/texts.js';
import { botStep } from './play/bot.js';
import { U, guess } from './gfx/engine.js';
const Q = new URLSearchParams(location.search), TEST = Q.has('test'), ui = document.getElementById('ui'), cv = document.getElementById('c'), boot = document.getElementById('boot'), touch = matchMedia('(pointer:coarse)').matches, wait = ms => new Promise(r => setTimeout(r, TEST ? Math.min(ms, 30) : ms));
const audio = new Audio({ silent: TEST && !Q.has('sound') }), A = { mode: 'boot', tier: 0, n: 1, hold: false }; let w, hud, scr, title, map, locker, theater, scene = null, run = null, after = null, gifts = [], tipT = 0;
// ── 시작 ──
const auto = () => { const g = w ? guess(w.eng.r.getContext()) : null; if (g !== null && !TEST) return g; const m = navigator.deviceMemory || 4, c = navigator.hardwareConcurrency || 4; return touch ? (m >= 6 && c >= 8 ? 2 : 1) : c >= 8 ? 2 : 1; };
// 지난번에 이 기기에서 매끄럽던 화질에서 시작한다(켤 때마다 처음 몇 초가 끊기지 않게). 사흘이 지나면 잊고 새로 짐작한다
const GK = 'splashEnglish.gfx', easy = () => { const a = auto(); try { const g = JSON.parse(localStorage.getItem(GK)); if (!TEST && g && Date.now() - g.d < 2592e5 && g.t >= 0 && g.t <= 3 && g.k > .5 && g.k <= 1) return [g.t, g.k]; } catch {} return [a, 1]; };
async function start() {
  let n = 0; const step = () => { n++; boot?.style.setProperty('--p', Math.min(1, n / 5)); }; w = await makeWorld(cv, { tier: S.set.tier >= 0 ? S.set.tier : auto(), step }); if (S.set.tier < 0) w.eng.fresh(...easy()); w.eng.onEase = (t, k) => { try { localStorage.setItem(GK, JSON.stringify({ t, k, d: Date.now() })); } catch {} }; w.eng.adapt = S.set.tier < 0 && !TEST;
  scr = new Screens(ui, act); scr.hero = S.hero; scr.mic = canEcho(); hud = new Hud(ui, { pause, again: () => run?.again(), item: () => run?.input('item'), skip: () => theater.skip() }); ui.append(scr.wave); w.wipe = f => scr.wipe(f); theater = w.newTheater(hud, audio); title = new Title(w); map = new StageMap(w); locker = new Locker(w);
  addEventListener('resize', () => { w.eng.size(innerWidth, innerHeight); hud.measure(); }); const inp = new Input(cv); inp.on = input; drag(); audio.volume({ music: S.set.music, voice: S.set.voice, sfx: S.set.sfx }); audio.rate = S.set.slow ? .86 : 1;
  await Promise.all([w.moods.set('morning'), w.track.load(lands('school'), ['gate']).then(step), w.friends.need(['pip']).then(step)]); toTitle(true); requestAnimationFrame(frame); if (location.protocol.startsWith('http') && self === top) navigator.serviceWorker?.register('sw.js').catch(() => {}); boot?.classList.add('bye'); setTimeout(() => boot?.remove(), 600); window.ready = true;
  // 나머지는 첫 화면을 보는 동안 받아 둔다
  scr.warm(); audio.loadFx().catch(() => {}); audio.load('common').catch(() => {}); for (const c of ['bean', 'dad', 'miso', 'ollie', 'max', 'flap']) await w.friends.need([c]).then(() => title.join(c)).catch(() => {}); audio.load('intro').catch(() => {}); await map.load().catch(() => {}); const st = STAGES[frontier() - 1]; w.moods.load(st.mood).catch(() => {}); await w.track.load(st.side, crossOf(st).map(c => c[1])).catch(() => {});
}
// ── 매 장면 ──
let last = 0, beat = 0, per = 1 / 60, odd = 0, half = false, miss = 0, again = 0, tries = 0;
function step(dt) { if (!A.hold) scene?.update(dt); audio.update(); }
// 화면이 새로 그려지는 간격(per)을 재서 거기에 맞춘다. 120Hz 화면에서는 매번 그리다가, 기기가 못 따라와 박자가 들쭉날쭉해지면 한 번 걸러(고른 60) 그리고 한참 뒤에 다시 해 본다
function pace(t, gap, ok) {
  if (gap > .003 && gap < per * 1.4) { per += (gap - per) * .1; odd = 0; } else if (gap < .1 && ++odd > 20) { per = gap; odd = 0; }
  if (per > .0105) { half = false; miss = 0; return; } if (half) { if (tries < 3 && t > again) { half = false; miss = 0; } return; }
  if (ok && gap < .1) miss = miss * .98 + (gap > per * 1.5 ? .02 : 0); if (miss > .12 && w.eng.adapt && w.eng.tier > 2) { w.eng.setTier(2); w.eng.fell = 1; miss = 0; } if (miss > .12) { half = true; again = t + 20000 * 3 ** tries++; }
}
function frame(t) {
  requestAnimationFrame(frame); const gap = (t - beat) / 1000; beat = t; if (TEST) return; pace(t, gap, !A.hold && !A.busy); if (half && t - last < per * 1500) return;
  let raw = (t - last) / 1000 || .016; const n = Math.round(raw / per); if (n > 0 && Math.abs(raw - n * per) < per * .25) raw = n * per; const dt = Math.min(.05, raw); last = t;   // 시계의 잔떨림은 화면 박자에 맞춰 지운다
  step(dt); w.eng.render(A.hold ? 0 : dt); if (!A.hold && !A.busy) w.eng.watch(raw, half || tries ? .1 : gap, scene === run && !!run);
}
function input(k, e) {
  if (scr.has('settings') || scr.has('gift') || A.hold) return; if (scene === theater) { if (k === 'tap') theater.tap(); } else if (scene === run && run) run.input(k);
  else if (scene === map && k === 'tap' && e.clientX !== undefined && !scr.has('card')) { const n = map.at(e.clientX, e.clientY); if (n) node(n.i); }
}
// 지도 끌기, 탈의실에서 친구 돌려 보기
function drag() { let p = null; cv.addEventListener('pointerdown', e => { p = { x: e.clientX, y: e.clientY }; }); addEventListener('pointermove', e => { if (!p) return; if (scene === map && !scr.has('card')) map.drag(e.clientY - p.y); else if (scene === locker) locker.turn(e.clientX - p.x); p = { x: e.clientX, y: e.clientY }; }); const up = () => { p = null; map?.drop(); }; addEventListener('pointerup', up); addEventListener('pointercancel', up); cv.addEventListener('wheel', e => { if (scene === map) map.scroll(e.deltaY * .02); }, { passive: true }); }
function leave() { title.close(); if (map.on) map.close(); locker.close(); if (theater.on) theater.close(); hud.story(false); hud.show(false); if (run) { run.dispose(); w.friends.free[run.o.hero].push(run.o.actor); run = null; } scene = null; audio.hush(); clearTimeout(tipT); }
// ── 첫 화면 ──
function toTitle(first) { A.mode = 'title'; scene = title; title.open(); for (const n of ['bean', 'dad', 'miso', 'ollie', 'max', 'flap']) title.join(n); scr.title(players()); }
function fullScreen(on) { try { if (on && !document.fullscreenElement) document.documentElement.requestFullscreen?.({ navigationUI: 'hide' })?.catch(() => {}); else if (!on && document.fullscreenElement) document.exitFullscreen?.(); } catch {} }
async function awake() { try { A.lock = await navigator.wakeLock?.request('screen'); } catch {} }
// ── 지도 ──
const isOpen = n => n === 1 || (S.stars[STAGES[n - 2].id] || []).some(v => v > 0) || Q.has('all'), done = n => (S.stars[STAGES[n - 1].id] || []).some(v => v > 0), frontier = () => { for (const s of STAGES) if (!done(s.n)) return isOpen(s.n) ? s.n : s.n - 1; return STAGES.length; };
// 지금 보는 월드(A.n 이 속한 곳)와 그 안에서의 자리(0부터)
const cw = () => STAGES[A.n - 1].w, li = n => STAGES[n - 1].i - 1, hasWorld = n => stagesOf(n).length > 0, worldOpen = n => hasWorld(n) && isOpen(stagesOf(n)[0].n);
const info = (lock) => { const L = stagesOf(cw()); return { cur: li(A.n), stages: Array.from({ length: SLOTS }, (_, k) => L[k] ? { n: L[k].i, open: isOpen(L[k].n) && L[k].n !== lock, stars: S.stars[L[k].id] || [] } : { n: k + 1, open: false, stars: [] }) }; };
function mapUi() { const r = rank(); scr.map({ xp: r.r / r.n, lv: r.l, hero: S.hero, world: WORLDS[cw() - 1].name, stars: total(), max: STAGES.length * 9, shells: S.shells, cur: A.n, label: STAGES[A.n - 1].race ? STAGES[A.n - 1].name : 'Stage ' + STAGES[A.n - 1].i, fix: wrongs().length, daily: dailyOn() ? (dailyDone() ? 2 : 1) : 0, streak: S.daily && S.daily.d >= dayNo() - 3 ? S.daily.k : 0 }); }
async function toMap(o = {}) {
  A.mode = 'map'; let next = o.next; const from = next ? next - 1 : 0, hop = next && STAGES[next - 1].w !== STAGES[from - 1].w; if (hop) { A.n = next; next = 0; } else if (next) A.n = from; await scr.wipe(async () => { leave(); scr.clear(); await Promise.all([w.moods.set('noon'), map.load(cw()), w.friends.need([S.hero])]); await map.show(info(next)); map.open(li(A.n), S.hero); scene = map; mapUi(); }); audio.music('home');
  if (next) { await wait(500); A.n = next; audio.sfx('unlock'); await map.show(info()); map.N[li(next)].pop = .3; await new Promise(r => map.go(li(next), r)); mapUi(); if (A.mode === 'map' && !o.quiet) card(next); }
  if (hop) { audio.sfx('unlock'); scr.toast(`World ${cw()}: ${WORLDS[cw() - 1].name} is open!`); if (A.mode === 'map' && !o.quiet) { await wait(900); card(A.n); } }
}
function node(i) { if (i >= SLOTS) { act('worlds'); return; } const s = stagesOf(cw())[i]; if (!s) { audio.sfx('bump'); scr.toast('Coming soon!'); return; } if (!isOpen(s.n)) { audio.sfx('bump'); scr.toast(`Finish Stage ${i} first!`); return; } card(s.n); }
// ── 단계 카드: 이번에 쓸 문장을 먼저 듣는다 ──
async function card(n) {
  const s = STAGES[n - 1], st = S.stars[s.id] || [], open = st[1] ? 2 : st[0] ? 1 : 0; A.n = n; A.tier = Math.min(open, [0, 1, 2].find(t => !(st[t] >= 1)) ?? 2); audio.hush(); audio.sfx('open'); const pan = scr.card(s, { stars: st, tier: A.tier, open, ducks: S.ducks[s.id] || [] }).firstChild, P = innerHeight > innerWidth; if (scene === map) map.focus(li(n), P ? 0 : pan.offsetLeft / innerWidth - 1, P ? 1 - 1.08 * pan.offsetTop / innerHeight : .06); const me = A.card = {}; audio.say(s.name, { who: 'coach' }); await audio.load(s.id).catch(() => {}); let t = audio.dur(s.name) + .5;
  s.tip.forEach(([, x], i) => { const T = t; t += audio.dur(x) + .55; setTimeout(() => { if (A.card === me && scr.has('card')) { scr.tipOn(i); audio.say(x, { who: 'coach' }); } }, T * 1000); }); setTimeout(() => { if (A.card === me) scr.tipOn(-1); }, t * 1000);
}
// ── 한 판 시작 ──
const crossOf = st => { const P = st.cross.split(/\s+/), L = []; for (let j = 0; j < 9; j++) { const n = P[j % P.length]; if (n && n !== '-') L.push([26 + j * 100, n]); } return L; };
async function prep(st, segs) { const nd = needs(segs), rv = st.race ? rivals(st) : []; await Promise.all([w.friends.need([...nd.who, ...rv, S.hero, 'ollie']), ...nd.pk.map(p => audio.load(p).catch(() => {})), ...nd.pic.map(c => Promise.all([picTex(c), loadPic(c)]).catch(() => {})), w.moods.load(st.mood || 'noon'), w.track.load(st.side, st.cross.split(/\s+/).filter(n => n !== '-'))]); await w.moods.set(st.mood || 'noon'); }
// 결승(6-10)에는 맥스가 없다: 이야기에서 맥스는 관중석에서 응원한다. 금·토요일의 Daily 시합 상대는 날마다 바뀐다
const rivals = st => { const L = st.id === '6-10' ? ['miso', 'ollie', 'dad', 'bean'] : st.id === 'daily' ? ['miso', 'max', 'ollie', 'dad', 'bean'].map((n, i, a) => a[(i + dayNo()) % a.length]) : ['max', 'miso', 'dad', 'bean']; return L.filter(n => n !== S.hero).slice(0, 3); };
async function swim(n, tier) {
  const st = STAGES[n - 1]; A.n = n; A.tier = tier; A.card = null; A.mode = 'swim'; S.story.go = 1; const segs = build(st, tier), scn = !S.story['i' + n] && intros[n];
  await scr.wipe(async () => { leave(); scr.clear(); await prep(st, segs); if (scn) { await w.friends.need(['pip', 'bean', 'dad', 'miso', 'max', 'ollie', 'flap']); tell(scn, () => { S.story['i' + n] = 1; save(); scr.wipe(() => { leave(); go(st, segs); }); }, st); } else go(st, segs); });
}
function tell(script, end, st = STAGES[0], music = 'story') { scene = theater; hud.show(false); hud.story(true); w.track.set(st.side, []); w.track.want = 0; theater.open(-30); theater.run(script, () => { hud.story(false); end(); }); audio.music(music); }
function go(st, segs) {
  const h = HEROES[S.hero], mine = perks(), p = { ...mine, ...(h.perk || {}), magnet: (mine.magnet ? 1 : 0) + (h.perk?.magnet ? 2 : 0), dash: (mine.dash ? 1 : 0) + (h.perk?.dash ? 2 : 0) }, a = w.friends.actor(S.hero); a.cap(S.caps[S.hero] || null); a.root.rotation.y = 0; w.eng.scene.add(a.root); w.track.set(st.side, crossOf(st)); w.track.want = 1; w.track.seed = Math.random() * 6;
  const WS = [0, 0, ['free', 'back'], ['back', 'breast'], ['breast', 'fly'], ['fly', 'free'], ['back', 'fly']][st.w], fr = WS ? (st.learn || st.i < 3 ? WS[0] : WS[1]) : st.learn || (st.n < 5 && !done(5)) ? 'paddle' : 'free'; run = new Run({ ...w, hud, audio, theater, gags }, { actor: a, hero: S.hero, style: fr, learnName: { back: 'Backstroke!', breast: 'Breaststroke!', fly: 'Butterfly!' }[st.learn] || 'Freestyle!', speed: CFG.speed[A.tier] * (p.fast ? 1.05 : 1), pace: [1, .96, .92][A.tier], air: CFG.air + (p.air ? 1 : 0) + (p.air2 ? 1 : 0) + (p.air3 ? 1 : 0), segs, learn: st.learn, perk: p, rookie: S.runs < 1, trail: TRAILS[S.trail]?.c, onAnswer, onFinish }); run.sw.leap = p.high ? 1.14 : 1; if (st.race) run.race = new Race(run, rivals(st)); run.st = st; run.t0 = performance.now(); hud.hero(S.hero); hud.show(true); scene = run; A.mode = 'run'; audio.hot(0); audio.music(st.race ? 'race' : 'swim'); run.begin(); awake();
}
function onAnswer(q, ok, tm, retry, how = {}) {
  S.asked++; if (ok) { S.right++; if (q.id) S.book[q.id] = (S.book[q.id] || 0) + 1; }
  const first = !q.id || !seenBefore(q.id); if (q.id && !retry && !(how.spell && !how.back)) learn(q.id, ok, !!(how.recall || how.spell), q.d);   // 방금 본 낱말의 철자는 기억으로 세지 않는다
  if (!retry && q.d && first) rate(q.d, ok);   // 처음 만난 문제로만 실력을 어림한다. 되풀이 문제는 실력 어림에 넣지 않는다(외운 것이지 어려운 것을 푼 것이 아니니까)
}
// ── 결과 ──
function onFinish(r) { S.runs++; audio.music(null); audio.jingle(r.race ? (r.race.rank === 1 ? 'win' : 'try') : 'win'); audio.sfx('cheer'); setTimeout(() => { if (run === r) result(r); }, TEST ? 0 : 2600); }
function result(r) {
  let duckGift = 0;
  const L = r.log.filter(l => !l.retry && !l.call), right = L.filter(l => l.ok).length, asked = Math.max(1, L.length), pct = right / asked, place = r.race?.rank, stars = place ? [3, 2, 1, 1][place - 1] : pct >= CFG.star3 ? 3 : pct >= CFG.star2 ? 2 : 1, st = r.st, fix = st.n === 0; const r0 = rank(), was = !fix && done(st.n), old = fix ? 0 : (S.stars[st.id] || [])[A.tier] || 0, wasOpen = !fix && st.n < STAGES.length && isOpen(st.n + 1), xp = right * 10 + stars * 10 + (stars > old ? 15 : 0);
  S.spelled = (S.spelled || 0) + r.log.filter(l => l.spell && l.ok).length; S.shells += r.shells; S.xp += xp; S.sec += (performance.now() - r.t0) / 1000; if (!fix) { const a = S.stars[st.id] || (S.stars[st.id] = [0, 0, 0]); a[A.tier] = Math.max(old, stars); } const r1 = rank(), key = st.id + '/' + A.tier, top = !fix && r.shells > (S.best[key] || 0), record = top && S.best[key]; if (top) S.best[key] = r.shells; if (r.duck && !fix) { const d = S.ducks[st.id] || (S.ducks[st.id] = [0, 0, 0]); if (!d[A.tier]) { d[A.tier] = 1; duckGift = ducks(); } } after = { n: fix ? 0 : st.n, was, more: !fix && st.n < STAGES.length, unlock: !fix && !wasOpen && st.n < STAGES.length };
  gifts = []; if (r1.l > r0.l) { const k = Object.keys(PERKS).map(Number).filter(k => k > r0.l && k <= r1.l).pop(), P = k && PERKS[k], chest = P ? 0 : 50 + 10 * r1.l; S.shells += chest; gifts.push({ tag: 'Level up!', lv: r1.l, title: P ? P[0] : `Level ${r1.l}!`, text: P ? P[1] : `A chest of ${chest} shells!`, say: P ? P[1] : '' }); } if (duckGift) { const T = Object.entries(TRAILS).find(([, t]) => t.ducks === duckGift); if (T) S.trails.push(T[0]); const nx = Object.values(TRAILS).filter(t => t.ducks > duckGift)[0]; gifts.push({ tag: 'Golden duck!', pic: 'duck', title: T ? T[1].name + '!' : `${duckGift} golden duck${duckGift > 1 ? 's' : ''}!`, text: T ? 'Put it on in the Friends room!' : nx ? `${nx.ducks - duckGift} more for the ${nx.name}!` : 'Every medal hides a new one!' }); } if (place === 1 && st.id === '1-10' && !S.own.includes('max')) { S.own.push('max'); gifts.push({ tag: 'School Cup', img: 'trophy', title: 'You won the cup!', text: 'Max wants to swim with you now!' }); } if (place === 1 && st.id === '2-10' && !S.story.rc) { S.story.rc = 1; S.shells += 100; gifts.push({ tag: 'River Race', img: 'med2', title: 'River Champion!', text: 'You win 100 shells!' }); } if (place === 1 && st.id === '3-10' && !S.story.bc) { S.story.bc = 1; S.shells += 150; gifts.push({ tag: 'Bay Cup', img: 'trophy', title: 'Bay Champion!', text: 'You win 150 shells!' }); } if (place === 1 && st.id === '4-10' && !S.story.fc) { S.story.fc = 1; S.shells += 200; gifts.push({ tag: 'Fjord Cup', img: 'trophy', title: 'Fjord Champion!', text: 'You win 200 shells!' }); } if (place === 1 && st.id === '5-10' && !S.story.cc) { S.story.cc = 1; S.shells += 250; gifts.push({ tag: 'City Cup', img: 'trophy', title: 'City Champion!', text: 'You win 250 shells!' }); } if (place === 1 && st.id === '6-10' && !S.story.wc) { S.story.wc = 1; S.shells += 500; gifts.push({ tag: 'World Cup', img: 'trophy', title: 'World Champion!', text: 'You win 500 shells!' }); } if (st.id === 'daily' && !dailyDone()) { const y = S.daily || {}, k = y.d >= dayNo() - 3 ? y.k + 1 : 1, bonus = 20 + 10 * Math.min(k, 8); S.daily = { d: dayNo(), k, best: Math.max(k, y.best || 0) }; S.shells += bonus; gifts.push({ tag: 'Daily Swim', img: 'star1', title: k > 1 ? `Daily Swim number ${k}!` : 'Daily Swim done!', text: `You win ${bonus} shells!` }); } if (!fix && old === 0 && A.tier < 2 && !place) A.medal = MED[A.tier + 1]; save();
  const hi = q => { const f = full(q), a = q.k === 'G' || q.k === 'W' ? (q.pic ? q.names?.[q.a] || '' : q.a) : ''; return a && f.includes(a) && f !== a ? esc(f).replace(esc(a), `<b>${esc(a)}</b>`) : esc(f); };
  scr.result({ stars, title: place ? ['1st place!', '2nd place!', '3rd place!', '4th place!'][place - 1] : record && stars > 1 ? 'New record!' : ['Good try!', 'Well done!', 'Fantastic!'][stars - 1], close: place > 1 && !fix, next: goal(), shells: r.shells, right, asked: L.length, best: r.best, met: L.filter(l => l.back).length, kept: L.filter(l => l.back && l.ok).length, lv0: r0.l, p0: r0.r / r0.n, xp, missed: r.missed.map(q => ({ who: q.fby || 'coach', text: full(q), html: hi(q) })), say: (q => q && { who: q.fby || 'coach', text: full(q), html: hi(q) })(L.filter(l => l.ok && l.q?.id).map(l => l.q).filter(q => full(q).split(' ').length > 2).pop()), more: after.more }); hud.show(false);
  [0, 1, 2].slice(0, stars).forEach(i => setTimeout(() => audio.sfx('star', i), TEST ? 0 : 560 + i * 450)); audio.say(place ? ['You win the race!', 'What a close race!', 'What a close race!', "Let's try again!"][place - 1] : ['One star! Good try!', 'Two stars! Well done!', 'Three stars! Fantastic!'][stars - 1], { who: place && place < 4 ? 'flap' : 'coach', after: 1.2 });
  setTimeout(() => { if (r1.l > r0.l) { scr.xpTo(1, r0.l); setTimeout(() => { scr.xpTo(r1.r / r1.n, r1.l); nextGift(); }, TEST ? 0 : 1300); } else { scr.xpTo(r1.r / r1.n, r1.l); nextGift(); } }, TEST ? 0 : 2100);
}
// 다음에 데려올 친구까지 모은 조개
const goal = () => { const h = Object.entries(HEROES).filter(([n, h]) => h.price && !S.own.includes(n)).sort((a, b) => a[1].price - b[1].price)[0]; return h ? [Math.min(S.shells, h[1].price), h[1].price, h[1].short || WHO[h[0]]] : null; };
function nextGift() { const g = gifts.shift(); if (!g || !scr.has('result')) return false; scr.gift(g); audio.jingle('level'); if (g.say) audio.say(g.say, { who: 'coach', after: 1.6 }); return true; }
// 결과판에서 「다음」: 이야기가 있으면 보고, 지도에서 다음 단계가 열린다
async function next() { const a = after || {}, pro = a.n === 1 && !S.story.pro, out = pro ? prologue : a.n && !S.story['o' + a.n] && outros[a.n] && (a.n !== 10 || (S.own.includes('max'))) && (a.n !== 20 || S.story.rc) && (a.n !== 30 || S.story.bc) && (a.n !== 40 || S.story.fc) && (a.n !== 50 || S.story.cc) && (a.n !== 60 || S.story.wc) ? outros[a.n] : null, fin = () => (a.unlock ? toMap({ next: a.n + 1 }) : (A.n = a.more ? a.n + 1 : Math.max(1, a.n || A.n), a.more ? toMap().then(() => card(A.n)) : toMap())); if (!out) return fin(); await scr.wipe(async () => { leave(); scr.clear(); const st = STAGES[a.n - 1]; await Promise.all([w.friends.need(['pip', 'bean', 'dad', 'miso', 'max', 'ollie', 'flap']), w.track.load(st.side), w.moods.set(st.mood)]); if (pro) audio.load('intro').catch(() => {}); tell(out, () => { S.story[pro ? 'pro' : 'o' + a.n] = 1; save(); lock(fin); }, st); }); }
// 오늘의 헤엄: 하루에 한 번 덤을 준다. 날마다 이어 하면 덤이 커진다
const dayNo = today, dailyOn = () => STAGES.some(s => done(s.n)), dailyDone = () => S.daily?.d === dayNo();
async function daily() {   // 금·토요일에는 친구들과 하는 시합이다
  const L = STAGES.filter(s => done(s.n)), b = L[Math.floor(Math.random() * L.length)], race = L.length > 4 && [5, 6].includes(new Date().getDay()), segs = buildDaily(L.flatMap(s => s.bank), { race, day: dayNo(), w: Math.max(...L.map(s => s.w)) }), st = { n: 0, id: 'daily', name: 'Daily Swim', race, mood: b.mood, cross: b.cross, side: b.side, w: b.w, i: b.i }; A.tier = 0; await scr.wipe(async () => { leave(); scr.clear(); await prep(st, segs); go(st, segs); }); audio.say('Time for your daily swim!', { who: 'coach', now: 1 }); }
async function fix() { const segs = buildFix(), st = { n: 0, id: 'fix', name: 'Fix-It', mood: 'noon', cross: 'gate - rings', side: lands('school') }; A.tier = 0; await scr.wipe(async () => { leave(); scr.clear(); await prep(st, segs); go(st, segs); }); audio.say("Let's fix your mistakes!", { who: 'coach', now: 1 }); }
// ── 탈의실 ──
const PERK_PIC = { high: 'ic_high', magnet: 'ic_magnet', air3: 'bubble', dash: 'bolt', soft: 'shell', fast: 'bolt' }; let view = 'pip', trailView = false; const CAPL = ['red', 'blue', 'yellow', 'green', 'pink', 'purple', 'black'], CAPP = 80;
function lockUi() { scr.hero = S.hero; const own = S.own.includes(view); scr.locker({ view, hero: S.hero, shells: S.shells, heroes: Object.entries(HEROES).map(([n, h]) => ({ n, name: WHO[n], tag: h.short || WHO[n], short: h.short || WHO[n], about: h.about, perk: PERK_PIC[Object.keys(h.perk || {})[0]], price: h.price, own: S.own.includes(n) })), caps: own && INFO[view].cap ? [{ k: '', hex: INFO[view].cap[0], line: INFO[view].cap[1], own: 1, sel: !S.caps[view] }, ...CAPL.map(k => ({ k, hex: CAPS[k], own: S.ocap.includes(k), sel: S.caps[view] === k, price: CAPP }))] : null, swap: own && ducks() + S.trails.length + S.ocap.length + S.runs > 3, trails: own && trailView ? [{ k: '', name: 'No trail', own: 1, sel: !S.trail }, ...Object.entries(TRAILS).map(([k, t]) => ({ k, name: t.name, c: t.c, price: t.price, ducks: t.ducks, have: ducks(), own: S.trails.includes(k), sel: S.trail === k }))] : null }); }
async function toLocker() { A.mode = 'locker'; view = S.hero; await scr.wipe(async () => { leave(); scr.clear(); await Promise.all([w.moods.set('morning'), w.track.load(lands('school')), w.friends.need(Object.keys(HEROES))]); locker.open(); locker.put(view, S.caps[view]); scene = locker; lockUi(); }); audio.music('home'); hello(); }
function hello() { const t = HELLO[view]; audio.say(t, { who: view, now: 1 }); locker.talk(audio.dur(t, view)); }
// ── 문장 책 ──
let tab = 1; function book() { const s = STAGES[tab - 1], got = q => S.book[q.id], line = q => ({ who: q.fby || (q.k === 'B' ? q.by : 0) || 'coach', text: full(q), html: esc(full(q)), k: pearls(q.id) }); const uniq = L => { const m = new Map(); for (const l of L) { const o = m.get(l.text); if (!o) m.set(l.text, l); else o.k = Math.max(o.k, l.k); } return [...m.values()]; }; const all = uniq(s.bank.map(line)), L = uniq(s.bank.filter(got).map(line)); audio.load(s.id).catch(() => {}); scr.book({ sel: tab, name: s.name, goal: s.goal, tabs: stagesOf(s.w).map(t => ({ n: t.n, icon: t.icon, got: uniq(t.bank.filter(got).map(line)).length, all: uniq(t.bank.map(line)).length })), lines: L, left: all.length - L.length }); }
// ── 설정 ──
function settings() { scr.settings({ ...S.set, fs: S.set.fs ?? 1, fsOk: touch && document.fullscreenEnabled, on: (k, v) => { S.set[k] = v; audio.volume({ [k]: v }); save(); } }); }
function setTo(v) { const [k, x] = v.split(':'), n = +x; S.set[k] = n; if (k === 'tier') { try { localStorage.removeItem(GK); } catch {} w.eng.fresh(n >= 0 ? n : auto()); w.eng.adapt = n < 0; } if (k === 'slow') { audio.rate = n ? .86 : 1; audio.say("Hi! I'm Pip. Let's swim!", { who: 'pip', now: 1 }); } if (k === 'fs') fullScreen(n); save(); settings(); }
// 어른용 기록: 얼마나 했나가 아니라 얼마나 남았나를 보여 준다. 모두 이 기기에서 아이가 실제로 답한 기록이다
function grown() {
  const m = Math.round(S.sec / 60), pc = (a, b) => b ? Math.round(a / b * 100) + '%' : '-', n = Object.keys(S.book).length, L = level(), nm = L < 1.8 ? 'Words' : L < 2.6 ? 'Short sentences' : L < 3.4 ? 'Sentences' : L < 4.2 ? 'Long sentences' : 'Short stories', bad = wrongs().filter(id => byId[id]), now = due(1e9, id => byId[id]).length;
  const M = Object.values(S.mem), pair = M.filter(r => r[3] >= 0 && r[4] >= 0), f1 = pair.filter(r => r[3]).length, f2 = pair.filter(r => r[4]).length, keep = ['1 or 2 days', '3 to 6 days', '1 week', '2 to 4 weeks', 'a month or more'].map((t, i) => S.ret[i] ? `After ${t}: <b>${pc(...S.ret[i])}</b> (${S.ret[i][0]} of ${S.ret[i][1]})` : '').filter(Boolean);
  scr.sheet('grown', 'For grown-ups', `<h3>How much stays in memory</h3>${keep.length ? `<p>Right on the first try, when a sentence came back:</p><p>${keep.join('<br>')}</p>` : '<p>Sentences start to come back in a day or more. Then you will see here how many your child still remembers.</p>'}${pair.length ? `<p>The same ${pair.length} sentences: <b>${pc(f1, pair.length)}</b> right the first time, <b>${pc(f2, pair.length)}</b> right the last time they came back.</p>` : ''}<p>Guessing one of three cards gives about 33%.</p><p>Strong for a week or more: <b>${held(6)}</b><br>Strong for a month or more: <b>${held(30)}</b><br>Ready to come back today: <b>${now}</b></p>
  <h3>The best way to play</h3><p>Ten to fifteen minutes on most days works better than one long swim a week. Start with the Daily swim, then do one stage. Say one sentence aloud at the end.</p>
  <h3>So far</h3><p>Swims: <b>${S.runs}</b><br>Time swimming: <b>${m} min</b><br>Right answers: <b>${pc(S.right, S.asked)}</b> of ${S.asked}<br>Sentences met and answered: <b>${n}</b> of ${Object.keys(byId).length}<br>Reading level now: <b>${nm}</b> (${L.toFixed(1)} of 5)<br>Waiting to be fixed: <b>${bad.length}</b><br>Words spelled: <b>${S.spelled || 0}</b><br>Sentences said aloud: <b>${S.spoke || 0}</b></p>${bad.length ? `<h3>Needs more practice</h3><p>${bad.slice(0, 6).map(id => esc(full(byId[id]))).join('<br>')}</p>` : ''}
  <h3>How it teaches</h3><p>A sentence your child gets wrong comes back in the same swim, and then after about 1, 3, 7, 16, 35 and 80 days. A sentence your child already knows comes back after one or two weeks. First your child chooses an answer. Later your child builds the same sentence from listening, or spells the word. The red microphone plays your child's voice back once and then throws it away. It never leaves this device.</p>${WORLDS.filter(o => hasWorld(o.n)).map(o => `<h3>What World ${o.n} teaches</h3><p>${stagesOf(o.n).map(s => `${s.i}. ${esc(s.goal)}`).join('<br>')}</p>`).join('')}<p>Everything is saved only on this device.</p><button class="btn coral" data-a="reset"><b>Start again from zero</b></button>`);
}
// 따라 말하기: 듣고 → 말하고 → 내 목소리와 본보기를 이어 듣는다. 하루 열 문장까지 조개 덤
let eco = null;
async function sayIt(text, who) {
  if (eco) { eco.stop = true; return; } const ctl = eco = { stop: false }; audio.hush(); A.card = {}; const mus = on => { if (!audio.c) return; if (on) audio.volume(); else audio.gm.gain.setTargetAtTime(0, audio.c.currentTime, .06); }; mus(0); const e = scr.echo({ who, text }), T = { listen: 'Listen...', rec: 'Your turn! Say it!', mine: 'This is you!', model: 'Listen again!', nomic: 'Please turn on the microphone.' }, set = (k, t) => { e.dataset.s = k; e.querySelector('.et').textContent = t; };
  const r = await echo(audio, text, who, (k, p, lv) => { if (scr.S.echo !== e) { ctl.stop = ctl.quit = true; return; } if (k === 'rec') { e.style.setProperty('--p', p); e.style.setProperty('--l', lv); if (e.dataset.s !== 'rec') set('rec', T.rec); } else set(k, T[k]); }, ctl);
  if (eco === ctl) eco = null; mus(1); if (scr.S.echo !== e || !r.ok) return;
  if (r.spoke) { const d = S.said?.d === dayNo() ? S.said : (S.said = { d: dayNo(), L: [] }); S.spoke = (S.spoke || 0) + 1; let bonus = 0; if (!d.L.includes(text) && d.L.length < 10) { d.L.push(text); bonus = 3; S.shells += bonus; } save(); set('done', bonus ? `Great speaking! +${bonus}` : 'Great speaking!'); audio.sfx('star', 2); } else set('quiet', "I couldn't hear you. Tap and try again!");
}
// 뒤로 가기 단추: 판을 접거나 쉬게 한다
function pause() { if (scene !== run || !run || A.hold || !['ready', 'go', 'out', 'sink'].includes(run.phase)) return; A.hold = true; audio.hush(); audio.sfx('open'); scr.pause(); }
function resume() { scr.off('pause'); A.hold = false; run?.again(); }
const closeTop = () => { if (scr.has('echo')) { if (eco) eco.stop = eco.quit = true; eco?.kill?.(); audio.hush(); scr.off('echo'); audio.sfx('back'); return true; } for (const k of ['credits', 'grown', 'settings', 'worlds', 'book', 'card']) if (scr.has(k)) { scr.off(k); if (k === 'card') { A.card = null; audio.hush(); map.focus(null); } audio.sfx('back'); return true; } return false; };
async function act(a, v, b) {
  if (A.busy) return; audio.unlock(); if (!['say', 'swim', 'gift', 'play'].includes(a)) audio.sfx('click');
  if (a === 'play') { audio.sfx('open'); if (touch && S.set.fs !== 0) fullScreen(true); audio.music('home'); audio.say('Splash English!', { who: 'pip' }); if (!S.story.level) { scr.off('title'); scr.levels(); audio.say('How good is your English?', { who: 'coach' }); return; } A.n = frontier(); return lock(() => toMap()); }
  if (a === 'level') { S.lv = [1.25, 2.1, 3.1][v - 1]; S.n = 0; S.story.level = +v; save(); S.story.i1 = 1; return lock(() => swim(1, 0)); }   // 처음에는 이야기보다 헤엄이 먼저다. 이야기는 첫 판을 마치고 본다
  if (a === 'home') return lock(() => toMap()); if (a === 'stage') { A.n = +v; return card(A.n); } if (a === 'tier') { A.tier = +v; scr.tier(A.tier); return; } if (a === 'swim') { audio.sfx('dash'); return lock(() => swim(+v, A.tier)); }
  if (a === 'who') { if (+v !== ME) { audio.sfx('open'); switchTo(+v); location.reload(); } return; }
  if (a === 'echo') return sayIt(b.dataset.t, b.dataset.w);
  if (a === 'say') { b.classList.add('now'); setTimeout(() => b.classList.remove('now'), audio.dur(b.dataset.t, b.dataset.w) * 1000 + 150); A.card = {}; scr.tipOn(-1); b.classList.add('now'); audio.say(b.dataset.t, { who: b.dataset.w, now: 1 }); return; }
  if (a === 'close') { if (!closeTop() && scene === locker) return lock(() => toMap()); return; } if (a === 'locker') return lock(toLocker); if (a === 'view') { view = v; locker.put(v, S.caps[v]); lockUi(); hello(); return; } if (a === 'wear') { S.hero = view; save(); audio.sfx('item'); lockUi(); return; }
  if (a === 'buy') { const p = HEROES[v].price; if (S.shells < p) return; S.shells -= p; S.own.push(v); S.hero = v; save(); audio.sfx('buy'); lockUi(); hello(); return; } if (a === 'cap') { if (v && !S.ocap.includes(v)) { if (S.shells < CAPP) { audio.sfx('bump'); scr.toast('You need more shells!'); return; } S.shells -= CAPP; S.ocap.push(v); audio.sfx('buy'); } if (v) S.caps[view] = v; else delete S.caps[view]; save(); locker.put(view, S.caps[view]); lockUi(); return; }
  if (a === 'swap') { trailView = !trailView; audio.sfx('open'); lockUi(); return; }
  if (a === 'trail') { const t = TRAILS[v]; if (v && !S.trails.includes(v)) { if (t.ducks) { audio.sfx('bump'); scr.toast(`Find ${t.ducks} golden ducks!`); return; } if (S.shells < t.price) { audio.sfx('bump'); scr.toast('You need more shells!'); return; } S.shells -= t.price; S.trails.push(v); audio.sfx('buy'); } S.trail = v; save(); lockUi(); return; }
  if (a === 'book') { tab = A.n; audio.sfx('open'); return book(); } if (a === 'tab') { tab = +v; return book(); } if (a === 'fix') { if (wrongs().length) return lock(fix); return; } if (a === 'daily') { if (dailyOn()) return lock(daily); return; } if (a === 'settings') return settings(); if (a === 'set') return setTo(v); if (a === 'grown') return grown();
  if (a === 'credits') return scr.sheet('credits', 'Credits', CREDITS); if (a === 'reset') { if (!b.dataset.sure) { b.dataset.sure = 1; b.innerHTML = '<b>Tap again to erase</b>'; return; } wipeAll(); location.reload(); return; }
  if (a === 'worlds') { scr.worlds(WORLDS.map(o => ({ ...o, ...WORLD_GOALS[o.n], open: worldOpen(o.n), soon: !hasWorld(o.n), now: o.n === cw(), stars: `${stagesOf(o.n).reduce((a, s) => a + (S.stars[s.id] || []).reduce((x, y) => x + y, 0), 0)} / ${stagesOf(o.n).length * 9}` })), S.hero); WORLDS.some(o => !hasWorld(o.n)) && audio.say('More worlds are coming soon!', { who: 'coach', opt: 1 }); return; }
  if (a === 'world') { scr.off('worlds'); const L = stagesOf(+v); if (+v === cw() || !worldOpen(+v)) return; A.n = Math.min(Math.max(frontier(), L[0].n), L[L.length - 1].n); return lock(() => toMap()); }
  if (a === 'resume') return resume(); if (a === 'restart') { A.hold = false; return lock(() => (run.st.n ? swim(run.st.n, A.tier) : fix())); } if (a === 'quit') { A.hold = false; return lock(() => toMap()); }
  if (a === 'gift') { scr.off('gift'); audio.sfx('item'); if (!nextGift() && A.medal) { scr.toast(A.medal + ' medal is open!'); A.medal = null; } return; } if (a === 'replay') return lock(() => (after.n ? swim(after.n, A.tier) : wrongs().length ? fix() : toMap())); if (a === 'next') return lock(next);
}
// 화면이 바뀌는 동안은 단추를 두 번 누르지 못하게
async function lock(f) { A.busy = true; try { await f(); } catch (e) { console.error(e.stack || e); lost(); } finally { A.busy = false; } }
// 인터넷이 끊겨 다음 장면에 쓸 것을 끝내 못 받았을 때: 멈추지 않고 다시 해 보게 한다
function lost() { A.hold = false; if (scene !== null) { scr.toast('No internet. Please try again!'); return; } scr.clear(); hud.show(false); hud.story(false); scr.lost(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); else if (A.lock) awake(); }); addEventListener('keydown', e => { if (e.code === 'Escape' || e.code === 'KeyP') { if (scr?.has('pause')) resume(); else if (!closeTop()) pause(); } }); addEventListener('pointerdown', () => audio.unlock(), { once: true });
if (!TEST) { history.replaceState({ b: 1 }, ''); history.pushState({ g: 1 }, ''); addEventListener('popstate', () => { if (scene === title || !scr) return; history.pushState({ g: 1 }, ''); if (scr.has('pause')) resume(); else if (!closeTop()) { if (scene === run) pause(); else if (scene === locker) lock(() => toMap()); else if (scene === map) lock(async () => { await scr.wipe(async () => { leave(); scr.clear(); await w.moods.set('morning'); toTitle(); }); }); } }); }
// 그림 장치가 끊기면(오래 다른 앱을 쓰다 돌아왔을 때 등) 다시 연다. 모은 것은 이미 저장되어 있다
cv.addEventListener('webglcontextlost', e => {
  e.preventDefault(); A.hold = true; const go = () => { const t = Date.now(), K = 'splashEnglish.lost'; let p = t; try { p = +sessionStorage.getItem(K) || 0; sessionStorage.setItem(K, t); } catch {} if (t - p > 20000) location.reload(); else scr?.toast('Please close the game and open it again.'); };
  if (document.hidden) document.addEventListener('visibilitychange', () => setTimeout(go, 200), { once: true }); else setTimeout(go, 400);
});
window.SE = { A, S, act, save, audio, get run() { return run; }, get scene() { return scene; }, get w() { return w; }, get scr() { return scr; }, get theater() { return theater; }, get map() { return map; }, get hud() { return hud; }, step, bot: botStep, sim(sec, o = {}) { const d = o.dt || 1 / 30; for (let t = 0; t < sec - 1e-6; t += d) { if (o.bot && run && scene === run) { A.bt = (A.bt || 0) + d; if (A.bt > .3) { A.bt = 0; botStep(run, o.wrong || [], o.think ?? 2); } } step(d); if (o.until?.()) return t; U.uTime.value += d; if (sec - t < 1.2) { w.eng.scene.updateMatrixWorld(); for (const f of w.eng.pre) f(d, w.eng.r); } } if (o.draw) w.eng.render(1 / 60); return sec; }, swim, toMap, card, STAGES, byId, play(t, id, end) { leave(); scr.clear(); tell(t === 'pro' ? prologue : t === 'i' ? intros[id] : t === 'o' ? outros[id] : gags[id], end); } };
// 화면에 끼운 그림을 못 받았으면 조금 뒤 다시 받는다
addEventListener('error', e => { const i = e.target; if (i?.tagName !== 'IMG' || !i.src || (i.again = (i.again || 0) + 1) > 4) return; setTimeout(() => { if (i.isConnected) i.src = i.src; }, 500 * i.again); }, true);
start().catch(e => { console.error(e.stack || e); window.ready = 'error ' + e.message; window.oops?.(/webgl/i.test(e.message) ? 'This device cannot show 3D games.' : ''); });
