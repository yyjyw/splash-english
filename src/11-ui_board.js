/* ===== 「My Turn!」 낱말 판 =====
   칸마다 카드를 하나씩 고르면 아래의 노란 단추에 문장이 이어 붙고, 다 고르면 그 단추를 눌러 외친다. 규칙은 10-turn.js 의 TurnRun, 차례는 12-main.js 의 myTurn, 모양은 style.css 의 「낱말 판」.
   UI(11-ui.js)에 덧붙이는 것이라 파일 이름이 그 뒤에 오게 지었다(build.py 는 이름 차례로 잇는다) */
const BOARD_ASK = { who: 'Who?', do: 'Do what?', like: 'Like what?', how: 'How?', start: 'Start' };      // 칸의 이름
Object.assign(UI, {
  bd: null,      // 지금 떠 있는 판: { run, ok(눌렀을 때), t 뜬 지 몇 초, idle 가만히 있은 지 몇 초, shown 무엇을 시킬지 그림을 보여 주었는지, done }
  // 계기판: 위쪽 줄에 여덟 번의 결과가 하나씩 찬다. 물 먹는 일이 없으니 물방울은 감춘다(style.css)
  mine(run) {
    this.last = {}; this.q = this.bd = null; for (const id of ['qbox', 'news', 'blots']) $(id).innerHTML = ''; this.bubOff(); this.diveB = null; for (const id of ['acts', 'sign', 'combo', 'rank']) $(id).classList.add('hide'); $('hud').classList.remove('says', 'rows'); $('hud').classList.add('turn');
    $('track').innerHTML = `<div class="marks">${'<i></i>'.repeat(run.n)}</div>`; this.dots = []; $('left').innerHTML = `${eTag('📣')}<b>My Turn!</b>`; this.show('hud'); this.mineTick(run);
  },
  mineTick(run) { this.set('mark', run.marks.join() + run.i, () => { [...$('track').querySelectorAll('.marks i')].forEach((e, i) => { e.className = run.marks[i] || (i === run.i ? 'now' : ''); }); }); const c = View.coach; this.bubAt(c && c.f ? 1.14 * c.f.size + (c.f.hatId ? .2 : 0) : .9); },      // 말풍선은 말하는 식구의 머리 위에

  /* ---- 판 ---- */
  // 판을 띄우고 「📣」 을 누를 때까지 기다린다. 누르면 true, 그만두면 null
  board(run) { return new Promise(ok => { const c = run.cur; this.bd = { run, ok, t: 0, idle: 0, asked: 0, shown: !c.goal || c.tries > 0 || !c.showAt, done: false }; this.drawBoard(); this.askTurn(true); if (c.tries > 1) this.glow(); }); },
  drawBoard() {
    const b = this.bd, c = b.run.cur, dice = c.kind === 'free' || c.kind === 'end', [t, sub] = { trick: ['Trick Dad!', 'Don’t say “Coach says”!'], free: ['Say anything!', 'You are the coach!'], end: ['Big finish!', 'Everyone together!'] }[c.kind] || [];
    const card = (x, j, i) => { const on = c.pick[j] === i, no = c.off[j].includes(i); return `<button class="wc${x.a ? ' a' : ''}${x.pic ? '' : ' np'}${no ? ' no' : c.lock[j] && !on ? ' off' : ''}" data-c="${j}.${i}" aria-pressed="${on}"${no || c.lock[j] ? ' disabled' : ''}>${x.pic ? eTag(x.e) : ''}${x.a ? `<small>${esc(x.a)}</small>` : ''}<span>${esc(x.t)}</span></button>`; };
    $('qbox').innerHTML = `<div class="panel board${c.cols.length < 3 ? ' c2' : ''}" id="qc"><div class="b-top"><button class="q-ear" id="qEar" aria-label="Listen again">${ic('ear')}</button>${c.goal ? `<div class="tiles" id="bTiles"></div>` : `<div class="b-ask"><b>${t}</b><small>${sub}</small></div>${eTag(c.kind === 'trick' ? '#who-dad 😜' : c.kind === 'end' ? '🎉' : '')}`}${dice ? '<button class="sq" id="bDice" aria-label="New cards">🎲</button>' : ''}</div><div class="cols${c.cols.length > 2 && c.cols[0].some(x => x.k === 'who' && x.t.length > 8) ? ' w1' : ''}">${c.cols.map((L, j) => `<div class="col k-${L[0].k}${L.length < 2 ? ' solo' : ''}" data-j="${j}"><small>${BOARD_ASK[L[0].k]}</small>${L.map((x, i) => card(x, j, i)).join('')}</div>`).join('')}</div><button class="btn main b-say" id="bSay"></button></div>`;
    $('qc').onclick = e => { const x = e.target.closest('[data-c]'); if (x) this.pickCard(...x.dataset.c.split('.').map(Number)); else if (e.target.closest('#bSay')) this.sayBoard(); else if (e.target.closest('#qEar, #bTiles')) this.askTurn(); else if (e.target.closest('#bDice')) this.dice(); };
    this.tiles(); this.fitBoard(); this.sayLine(); this.measure();
  },
  // 무엇을 시킬지 알려 주는 칸들: 처음에는 물음표, 조금 뒤에 그림(run.cur.showAt)
  tiles() { const b = this.bd, T = $('bTiles'); if (T) T.innerHTML = b.run.cur.goal.map(g => `<span class="k-${g.k}${b.shown ? ' on' : ''}">${b.shown ? pic(g.e) : '?'}</span>`).join(''); },
  // 아래 단추의 문장: 고른 말은 그 칸의 색으로, 아직이면 빈칸으로. 다음에 고를 칸은 테두리가 깜박인다
  sayLine() {
    const b = this.bd, c = b.run.cur, S = $('bSay'), ready = b.run.ready, next = c.pick.findIndex(i => i < 0); S.disabled = !ready; S.classList.toggle('ready', ready); S.innerHTML = `${eTag('📣')}<span><small>${ready ? 'Say it!' : 'Pick your words!'}</small><b>${c.cols.map((L, j) => { const x = L[c.pick[j]]; return x ? `<i class="k-${x.k}">${esc(x.en.trim())}</i>` : `<i class="gap k-${L[0].k}"></i>`; }).join(' ')}${ready ? '!' : ''}</b></span>`;
    for (const e of $('qc').querySelectorAll('.col')) e.classList.toggle('next', +e.dataset.j === next); const t = S.querySelector('b'); S.classList.remove('two'); let z = parseFloat(getComputedStyle(t).fontSize); const long = () => t.offsetHeight > z * 1.75, fs = v => { t.style.fontSize = (z = v) + 'px'; };
    while (z > 17 && long()) fs(z - .5); if (long()) { S.classList.add('two'); fs(19); while (z > 13 && (t.offsetHeight > z * 2.6 || t.offsetHeight > S.clientHeight - 6)) fs(z - .5); }      // 한 줄에 안 들어가면 두 줄로(단추의 높이는 그대로)
  },
  // 긴 낱말이 카드를 넘치면 그 칸의 글자를 함께 줄이고, 그래도 넘치면 그림을 작게(tight), 그다음에는 그림을 위에 얹는다(up)
  fitBoard() {
    const B = this.bd && $('qc'); if (!B) return; for (const col of B.querySelectorAll('.col:not(.solo)')) {
      const L = [...col.querySelectorAll('.wc')], H = parseFloat(getComputedStyle(L[0]).minHeight) - 8, set = (z = '') => { for (const e of L) e.style.fontSize = z && z + 'px'; };
      const over = () => L.some(e => { let l = 99, t = 999, r = 0, b = 0; for (const x of e.children) { l = Math.min(l, x.offsetLeft); t = Math.min(t, x.offsetTop); r = Math.max(r, x.offsetLeft + x.offsetWidth); b = Math.max(b, x.offsetTop + x.offsetHeight); if (x.scrollWidth > x.offsetWidth + 1) return true; } return l < 3 || r > e.clientWidth - 3 || b - t > H; });
      for (const [cls, min] of [['', 16], ['tight', 14.5], ['up', 11]]) { col.classList.remove('tight'); if (cls) col.classList.add(cls); set(); let z = parseFloat(getComputedStyle(L[0]).fontSize); while (z > min && over()) set(z -= .5); if (!over()) break; }
    }
  },
  pickCard(j, i) {
    const b = this.bd; if (!b || b.done || Main.hold) return; const x = b.run.choose(j, i); if (!x) return; b.idle = 0; Snd.tap(); Voice.say(x.say, { rate: .88, pitch: WHO.me.pitch });
    for (const e of $('qc').querySelectorAll(`[data-c^="${j}."]`)) { const on = e.dataset.c === j + '.' + i; e.setAttribute('aria-pressed', on); e.classList.toggle('pop1', on); } this.sayLine(); if (b.run.ready) Snd.tone(988, .16, { at: .08, vol: .09, type: 'triangle' });
  },
  sayBoard() { const b = this.bd; if (!b || b.done || Main.hold || !b.run.ready) return; b.done = true; b.ok(true); },
  dice() { const b = this.bd; if (!b || b.done || Main.hold) return; Snd.toss(); b.idle = 0; b.run.deal(); this.drawBoard(); },
  // 묻는 말을 들려준다. 소리가 안 나오는 기기에서는 그림과 글을 바로 보여 준다
  askTurn(first) {
    const b = this.bd, E = $('qEar'); if (!b) return; if (E) E.classList.add('talk'); const off = () => { if (E) E.classList.remove('talk'); }; b.idle = 0; if (!Quiz.hearing) this.reveal();
    Main.askTurn(b.run, first, { end: off, fail: () => { off(); if (this.bd === b) { this.reveal(); if (b.run.cur.goal) this.coach(b.run.cur.ask, '', 7); } } });
  },
  reveal() { const b = this.bd; if (!b || b.shown) return; b.shown = true; this.tiles(); },
  // 오래 못 고르거나 거듭 틀리면 답이 되는 카드가 반짝인다
  glow() { const b = this.bd, c = b && b.run.cur; if (c && c.goal) c.goal.forEach((g, j) => { if (!c.lock[j]) c.cols[j].forEach((x, i) => { if (x.id === g.id) $('qc').querySelector(`[data-c="${j}.${i}"]`).classList.add('glow'); }); }); },
  tickBoard(dt) { const b = this.bd; if (!b || b.done) return; b.t += dt; b.idle += dt; const c = b.run.cur; if (!b.shown && b.t > c.showAt + .4 + c.ask.length * .062) this.reveal(); if (b.idle > TURN_TUNE.idle) { this.askTurn(); if (++b.asked > 1 || c.tries) this.glow(); } },
  // 숫자 1~3 으로 다음 칸의 카드를, 백스페이스로 마지막 칸을 비우고, 엔터로 외친다
  keyBoard(k, e) {
    const b = this.bd, c = b.run.cur, next = c.pick.findIndex(i => i < 0); if (/^[1-3]$/.test(k)) this.pickCard(next < 0 ? c.pick.length - 1 : next, +k - 1); else if (k === 'backspace') { let j = c.pick.length - 1; while (j >= 0 && (c.lock[j] || c.pick[j] < 0)) j--; if (j >= 0) { c.pick[j] = -1; for (const x of $('qc').querySelectorAll(`[data-c^="${j}."]`)) x.setAttribute('aria-pressed', false); this.sayLine(); } }
    else if (k === 's') this.askTurn(); else if (k === 'enter' && b.run.ready) this.sayBoard(); else return false; e.preventDefault(); return true;
  },
  closeBoard() { const b = this.bd; this.bd = null; if (b && !b.done) { b.done = true; b.ok(null); } },

  /* ---- 외친 뒤 ---- */
  // 판을 접고 외친 말만 남긴다(식구들이 크게 보이게)
  bar(html, cls = '') { this.bd = null; this.turn++; $('qbox').innerHTML = `<div class="panel said ${cls}" id="qc">${html}</div>`; const c = $('qc'), over = () => c.firstElementChild.offsetLeft < 7 || [c, ...c.children].some(e => e.scrollWidth > e.clientWidth + 1) || [...c.querySelectorAll('b')].some(b => b.offsetHeight > parseFloat(getComputedStyle(b).fontSize) * 2.6); for (let k = 1; k > .6 && over();) c.style.setProperty('--k', k -= .03); this.measure(); },
  saying(line) { this.bar(`${eTag('📣')}<b>${esc(line)}</b>`); this.tell(line); },
  // 결과 한 줄. pairs 는 틀린 칸마다 [고른 카드, 맞는 카드, "Not Mom. Dad!"]: 하나면 옆으로 한 줄, 여럿이면 칸처럼 나란히
  verdict(ok, text, pairs = []) {
    const cut = t => t.replace(/([.!]) /g, '$1\n').split('\n'), two = ([a, b]) => `<span class="pair"><span class="e x">${pic(a.e)}</span>➜${eTag(b.e)}</span>`, many = pairs.length > 1;
    this.bar(many ? pairs.map(p => { const [n, y] = cut(p[2]); return `<div class="fix">${two(p)}<small>${esc(n)}</small><b>${esc(y)}</b></div>`; }).join('') : `${pairs.length ? two(pairs[0]) : eTag(ok ? '👏' : '🙊')}<b>${(ok && text.length > 32 ? [text] : cut(text)).map(t => `<span>${esc(t)}</span>`).join(' ')}</b>`, (ok ? 'ok' : 'no') + (many ? ' many' : '')); this.tell(text);
  },
  // 아빠가 속았을 때: 카드를 내가 준다
  giveCard(red) { this.bar(`<b>Dad moved!</b><button class="btn give" id="bCard"><i class="cd${red ? ' red' : ''}"></i><span>${red ? 'Red card!' : 'Yellow card!'}</span></button>`, 'gives'); $('bCard').onclick = () => { Main.tapV = 'card'; }; this.tell('Dad moved! Give him the card.'); }
});
