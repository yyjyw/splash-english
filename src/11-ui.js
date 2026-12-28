/* ===== 화면 =====
   글자·단추·카드를 만들고 눌렀을 때 Main(12-main.js)에 알린다. 게임의 차례는 여기서 정하지 않는다. */

/* ---- 그림: 아이콘·아이템·강아지 얼굴 ---- */
const ICON = {
  class: '<path d="M4 8h5a3 3 0 0 1 3 2 3 3 0 0 1 3-2h5v4a4 4 0 0 1-4 4h-1a3 3 0 0 1-3-3 3 3 0 0 1-3 3H8a4 4 0 0 1-4-4zM1.5 10.500H4m16 0h2.500"/>',
  dive: '<path d="M2 6c2-2 4-2 6 0s4 2 6 0 4-2 7 0M12 10.500V20m0 0-4-4m4 4 4-4"/>',
  medal: '<circle cx="12" cy="15.500" r="5.500"/><path d="M8.600 11 5.500 3h4.300L12 9l2.200-6h4.300l-3.100 8"/>',
  says: '<path d="M4 4h16a1.800 1.800 0 0 1 1.800 1.800v8.400A1.800 1.800 0 0 1 20 16h-7.500L7 20.500V16H4a1.800 1.800 0 0 1-1.800-1.800V5.800A1.800 1.800 0 0 1 4 4zM12 7v3.500M12 13v.1"/>',
  book: '<path d="M4 5c3-1 6-.700 8 1.200C14 4.300 17 4 20 5v13.500c-3-1-6-.700-8 1.200-2-1.900-5-2.200-8-1.200zM12 6.200v13.500"/>',
  list: '<path d="M6.500 3H18a1.500 1.500 0 0 1 1.500 1.500V21H7a2 2 0 0 1-2-2V4.500A1.500 1.500 0 0 1 6.500 3zM9 8h6.500M9 12h6.500M9 16h4"/>',
  set: '<path d="M4 7.500h8m6 0h2M4 16.500h2m6 0h8"/><circle cx="15" cy="7.500" r="2.500"/><circle cx="9" cy="16.500" r="2.500"/>',
  pause: '<path d="M8.500 5v14M15.500 5v14" stroke-width="3.400"/>', play: '<path class="f" d="M6 3.500 20.500 12 6 20.500z"/>',
  ear: '<path d="M4 9.500v5h4l5 4.500V5L8 9.500zM16.500 9a4.500 4.500 0 0 1 0 6M19 6.300a8.500 8.500 0 0 1 0 11.400"/>',
  close: '<path d="M5.500 5.500l13 13M18.500 5.500l-13 13"/>', lock: '<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>',
  star: '<path class="f" d="M12 2.500l2.900 6.100 6.700.900-4.900 4.600 1.300 6.600-6-3.300-6 3.300 1.300-6.600L2.400 9.500l6.700-.900z"/>', drop: '<path class="f" d="M12 2c4.200 5.200 7 8.600 7 12.300A7 7 0 0 1 5 14.300C5 10.600 7.800 7.200 12 2z"/>',
  next: '<path d="M9 5l7 7-7 7"/>', back: '<path d="M15 5l-7 7 7 7"/>', home: '<path d="M3.500 11.500 12 4l8.500 7.500M6 10v10h12V10"/>', again: '<path d="M19.500 12a7.500 7.500 0 1 1-2.300-5.400M19.500 3v4.500H15"/>', check: '<path d="M4.500 12.500l5 5 10-11" stroke-width="3.400"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const ART = (() => {
  const S = 'stroke="#17306b" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round"', w = x => `<svg viewBox="0 0 48 48" aria-hidden="true">${x}</svg>`, eye = (x, y) => `<circle cx="${x}" cy="${y}" r="2.200" fill="#17306b"/>`;
  return {
    balloon: w(`<path d="M20 38h8l-4-5z" fill="#d92a55" ${S}/><path d="M24 4c9 0 14 7 14 15s-6 15-14 15-14-7-14-15S15 4 24 4z" fill="#ff4b74" ${S}/><path d="M17 12c-2 2-3 5-2 8" stroke="#fff" stroke-width="3.500" stroke-linecap="round" fill="none"/><path d="M38 34c2 3 4 5 4 7a3.500 3.500 0 0 1-7 0c0-2 1-4 3-7z" fill="#7fe3ff" ${S}/>`),
    duck: w(`<path d="M6 27c2-3 6-3 9-1 2 1 5 0 6-2-4-4-4-15 6-15 8 0 11 8 8 14 5 3 7 7 6 11-2 6-8 7-16 7C13 41 6 36 6 27z" fill="#ffd21f" ${S}/><path d="M35 17c4 0 7 1 7 3s-4 4-8 3z" fill="#ff8a1c" ${S}/>${eye(30, 16)}<path d="M17 31c4 3 9 3 12 0" fill="none" ${S}/>`),
    jelly: w(`<path d="M14 26c-3 5 2 7-1 14M21 27c-2 5 2 8 0 15M28 27c-2 5 2 8 0 15M35 26c-2 5 2 8 0 13" fill="none" stroke="#ff6fd8" stroke-width="3.500" stroke-linecap="round"/><path d="M7 25C7 13 14 6 24 6s17 7 17 19c-5 4-9 0-11 2-3 2-9 2-12 0-2-2-6 2-11-2z" fill="#ff9be8" ${S}/>${eye(19, 19)}${eye(29, 19)}`),
    ink: w(`<path d="M13 29c-6 0-8 5-6 8M17 32c-5 3-4 8-1 9M24 33v9M31 32c5 3 4 8 1 9M35 29c6 0 8 5 6 8" fill="none" stroke="#17306b" stroke-width="7" stroke-linecap="round"/><path d="M13 29c-6 0-8 5-6 8M17 32c-5 3-4 8-1 9M24 33v9M31 32c5 3 4 8 1 9M35 29c6 0 8 5 6 8" fill="none" stroke="#a44be0" stroke-width="3.500" stroke-linecap="round"/><path d="M24 5c9 0 14 6 14 14 0 9-6 15-14 15s-14-6-14-15c0-8 5-14 14-14z" fill="#a44be0" ${S}/><circle cx="19" cy="20" r="4" fill="#fff"/><circle cx="29" cy="20" r="4" fill="#fff"/>${eye(19.5, 20.5)}${eye(28.5, 20.5)}`),
    shield: w(`<circle cx="24" cy="24" r="18" fill="#c9f5ff" fill-opacity=".9" ${S}/><path d="M13 21c1-5 5-8 10-9" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M33 33c-3 3-6 4-10 4" stroke="#7fd6f0" stroke-width="3" stroke-linecap="round" fill="none"/>`),
    fins: w(`<path d="M15 5h7l2 14 3 15c0 3-14 3-14 0l1-15z" fill="#ff8a1c" ${S}/><path d="M31 5h6l1 14 4 15c0 3-13 3-13 0l1-15z" fill="#ffb52e" ${S}/><path d="M16 38l3 7 3-7M32 38l3 7 3-7" fill="#ff4b3e" ${S}/><path d="M19 21v11M35 21v11" ${S} fill="none"/>`),
    dolphin: w(`<path d="M4 27C8 14 20 8 30 11c-1-3 0-5 2-7 3 3 5 6 5 10 4 3 6 7 7 12-3 1-6 0-9-1-6 0-12 2-15 8-3 6-7 9-13 9 3-2 4-5 3-8-3 0-6-1-8-3 1-1 3-3 2-4z" fill="#59b2ee" ${S}/><path d="M43 25c-9-5-20-3-27 6 5-5 12-7 19-6 3 1 6 1 8 0z" fill="#eaf7ff"/>${eye(36, 19)}`)
  };
})();
// 강아지 얼굴(2D): 고르는 단추, 순위표, 진행 줄, 3D 가 안 되는 기기의 대화 장면
// mood: happy 신남 / shut 눈 감음 / open 입 크게 벌림 / puff 볼 빵빵 / hard 힘줌 / behind 뒤통수
function pupFace(p, { cap, gog, happy, mood } = {}) {
  if (mood === 'happy') happy = true;
  const K = '#2a2530', rx = 32 * (p.slim || 1), L = 50 - rx, R = 50 + rx, S = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`, E = p.ear, back = E === 'point' || E === 'bat' || E === 'semi';
  const shape = { point: 'M60 28 80 4q9 18 4 40z', bat: 'M58 28Q66 2 83 1q13 16 4 45z', semi: 'M61 26Q74 5 89 16q6 9-1 18-9-7-19-5z', flop: 'M69 24q21-5 26 18 3 23-8 29-11-3-11-24z', puff: 'M72 27q14-8 20 5 9 8 1 18 1 14-12 14-13 1-12-12-6-8 1-14-2-7 2-11z', cord: 'M66 19q23 4 27 30 2 16-1 29l-6-6-5 8-5-9-6 6q3-30-4-58z' }[E];
  const one = `<path d="${shape}" fill="${E === 'cord' || E === 'puff' ? p.lite === p.fur ? p.dark : p.dark : p.dark}" ${S}/>` + (E === 'point' ? '<path d="M68 27 78 13q4 12 1 22z" fill="#ffb9b0"/>' : E === 'bat' ? '<path d="M67 28Q71 11 81 9q6 12 0 27z" fill="#ffb9b0"/>' : ''), ears = one + `<g transform="matrix(-1 0 0 1 100 0)">${one}</g>`;
  const eye = x => happy ? `<path d="M${x - 5} 49q5-7 10 0" fill="none" ${S}/>` : mood === 'shut' ? `<path d="M${x - 6} 46q6 7 12 0" fill="none" ${S}/>` : mood === 'hard' ? `<path d="${x < 50 ? 'M31 43l10 5-10 5' : 'M69 43l-10 5 10 5'}" fill="none" ${S}/>` : `<ellipse cx="${x}" cy="48" rx="4.700" ry="6.200" fill="${K}"/><circle cx="${x + 1.6}" cy="45.500" r="1.900" fill="#fff"/>`, lens = x => `<circle cx="${x}" cy="47.500" r="10.500" fill="#dff6ff" stroke="${K}" stroke-width="3.500"/>`;
  if (mood === 'behind') return `<svg class="pf" viewBox="0 0 100 100" aria-hidden="true">${back ? ears : ''}<ellipse cx="50" cy="52" rx="${rx}" ry="32" fill="${p.fur}" ${S}/>` + (cap ? `<path d="M${L} 58Q${L - 1} 11 50 11T${R} 58Q50 68 ${L} 58z" fill="${cap}" ${S}/><path d="M50 11v51" stroke="#fff" stroke-width="4" opacity=".85"/>` : '') + (back ? '' : ears) + '</svg>';
  return `<svg class="pf" viewBox="0 0 100 100" aria-hidden="true">${back ? ears : ''}<ellipse cx="50" cy="52" rx="${rx}" ry="32" fill="${p.fur}" ${S}/>${p.patch ? `<ellipse cx="65" cy="44" rx="13" ry="15" fill="${p.dark}"/>` : ''}${p.blaze ? '<path d="M46 21h8l5 32H41z" fill="#fff"/>' : ''}${p.cheek ? `<ellipse cx="${L + 11}" cy="64" rx="10" ry="11" fill="${p.lite}"/><ellipse cx="${R - 11}" cy="64" rx="10" ry="11" fill="${p.lite}"/>` : ''}${p.brow ? `<circle cx="37" cy="37" r="3.500" fill="${p.lite}"/><circle cx="63" cy="37" r="3.500" fill="${p.lite}"/>` : ''}`
    + `<ellipse cx="50" cy="66" rx="${17 * (p.mask ? 1.15 : 1)}" ry="13" fill="${p.mask ? p.dark : p.lite}"/>${gog ? `<path d="M${L} 46H${R}" stroke="${K}" stroke-width="5"/>` + lens(36) + lens(64) : ''}${eye(36)}${eye(64)}<circle cx="${L + 9}" cy="60" r="4.500" fill="#ff9c94" opacity=".75"/><circle cx="${R - 9}" cy="60" r="4.500" fill="#ff9c94" opacity=".75"/><ellipse cx="50" cy="59.500" rx="6.500" ry="4.600" fill="${p.nose || K}"/>${happy ? `<path d="M41 66q9 4 18 0-1 12-9 12t-9-12z" fill="#b8323c" ${S}/>` : mood === 'open' ? `<ellipse cx="50" cy="73" rx="10" ry="9" fill="#b8323c" ${S}/><path d="M43 78q7-5 14 0-3 3.500-7 3.500T43 78z" fill="#ff8793"/>` : mood === 'puff' ? `<circle cx="27" cy="66" r="12" fill="#ffb3a8" ${S}/><circle cx="73" cy="66" r="12" fill="#ffb3a8" ${S}/><path d="M46 70h8" stroke="${p.mask ? '#f7e3c2' : K}" stroke-width="3.500" stroke-linecap="round"/>` : `<path d="M50 64v4m-8 0q4 5 8 0 4 5 8 0" fill="none" stroke="${p.mask ? '#f7e3c2' : K}" stroke-width="2.600" stroke-linecap="round"/>`}`
    + (p.bangs ? `<path d="M22 28q28-16 56 0 2 14-4 20-5-3-6-8-4 9-9 9-4-3-4-9-4 10-9 10-5-3-5-10-3 8-8 9-9-6-11-21z" fill="${p.fur}" ${S}/>` : '') + (cap ? `<path d="M${L + 1} 42Q${L - 1} 11 50 11T${R - 1} 42Q50 26 ${L + 1} 42z" fill="${cap}" ${S}/><path d="M50 11v18" stroke="#fff" stroke-width="4" opacity=".85"/>` : '') + (back ? '' : ears) + '</svg>';
}
const myFace = o => pupFace(PUPS[Store.d.pup] || PUPS.cream, Object.assign({ cap: (CAPS[Store.d.cap] || CAPS[0])[1] }, o));
const capSvg = c => `<svg class="q-cap" viewBox="0 0 120 84" role="img" aria-label="swim cap"><path d="M12 62C12 26 34 7 60 7s48 19 48 55c-30-9-66-9-96 0z" fill="${c}" stroke="#17306b" stroke-width="4" stroke-linejoin="round"/><path d="M60 9v45" stroke="#fff" stroke-width="5" opacity=".75"/><path d="M12 62c30-9 66-9 96 0v9c-30-9-66-9-96 0z" fill="#fff" stroke="#17306b" stroke-width="4" stroke-linejoin="round"/></svg>`;
const medalSvg = r => `<svg class="medal" viewBox="0 0 80 90" aria-hidden="true"><path d="M20 3h15l9 26-9 8zM60 3H45l-9 26 9 8z" fill="#ff5a4e" stroke="#17306b" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="58" r="27" fill="${['#ffc928', '#cfdae8', '#e0975a'][r - 1]}" stroke="#17306b" stroke-width="3.500"/><circle cx="40" cy="58" r="20" fill="none" stroke="#fff" stroke-width="2.500" opacity=".8"/><text x="40" y="69" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="31" fill="#17306b">${r}</text></svg>`;
const ORD = ['', '1st', '2nd', '3rd', '4th', '5th', '6th'], MEDAL = ['', 'Gold', 'Silver', 'Bronze'];
const myName = () => Store.d.name || NO_NAME;
const eTag = e => e ? `<span class="e">${pic(e)}</span>` : '';
// 누르면 읽어 주는 낱말 단추
const speakBtn = (en, e, cls = '') => `<button data-say="${esc(en.replace(/ [↔–] /g, ', ').replace(/ — /g, ' '))}" class="${cls}${en.length > 18 ? ' ln' : ''}">${eTag(e)}<b>${esc(en)}</b></button>`;

const UI = {
  cur: 'title', turn: 0 /* 화면이나 판이 바뀐 횟수 */, q: null, dots: [], last: {}, bub: null,
  init() {
    const on = (id, f) => $(id).addEventListener('click', f); $('btnWords').innerHTML = ic('list'); $('btnSet').innerHTML = ic('set'); $('btnPause').innerHTML = $('btnPause2').innerHTML = ic('pause'); $('btnClose').innerHTML = ic('close'); $('btnHear').innerHTML = ic('ear');
    on('btnStart', () => Main.begin()); on('btnMe', () => this.dressSheet()); on('btnWords', () => this.wordSheet()); on('btnSet', () => this.setSheet()); on('btnPause', () => Main.pause()); on('btnPause2', () => Main.pause()); on('btnClose', () => this.shut());
    on('say', () => { Main.tapV = 'next'; }); on('btnSkip', () => { Main.tapV = 'skip'; }); on('btnHear', () => { if (this.said) Main.speak(this.said); });
    on('btnJoin', () => Main.join($('inName').value)); $('joinForm').addEventListener('submit', e => { e.preventDefault(); $('inName').blur(); });      // 자판의 「완료」는 자판만 닫는다
    $('inName').maxLength = NAME_MAX; $('inName').placeholder = NO_NAME;
    $('sheet').addEventListener('click', e => { if (e.target === $('sheet')) this.shut(); });
    // 누르면 소리: 낱말 단추(data-say)는 영어를 읽어 준다
    document.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.say) return Voice.say(b.dataset.say, { fail: () => Snd.tap() }); if (!b.closest('.opts') && !b.closest('.gobtn') && b.id !== 'btnHear') Snd.tap(); });
    document.addEventListener('keydown', e => this.key(e));
    // 두 번 톡톡 눌렀을 때: 첫 번째로 화면이 바뀌었으면, 같은 자리를 이어 누른 두 번째는 새 화면의 단추로 치지 않는다
    let t0 = -1e9, x0 = 0, y0 = 0, turn = 0;
    document.addEventListener('click', e => {
      if (!e.isTrusted) return; const again = e.timeStamp - t0 < 450 && Math.hypot(e.clientX - x0, e.clientY - y0) < 40; t0 = e.timeStamp; x0 = e.clientX; y0 = e.clientY;
      if (again && turn !== this.turn) { e.stopPropagation(); e.preventDefault(); } else turn = this.turn;
    }, true);
  },
  key(e) {
    if (e.target.tagName === 'INPUT' || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return; const k = e.key.toLowerCase();
    if (k === 'escape') { if (!$('sheet').classList.contains('hide')) this.shut(); else Main.pause(); return; } if (!$('sheet').classList.contains('hide')) return;
    if (this.cur === 'hud' && this.bd && !this.bd.done && !(k === 'enter' && e.target.tagName === 'BUTTON') && this.keyBoard(k, e)) return;
    if (this.cur === 'hud') { if (/^[1-4]$/.test(k)) { this.answer(+k - 1); e.preventDefault(); } else if (k === 'e') Main.item(0); else if (k === 'r') Main.item(1); else if (k === 'd') Main.dive(); else if (k === 's' && this.q) this.sayQ(); }
    if ((k === ' ' || k === 'enter') && (e.target.tagName !== 'BUTTON' || k === ' ' && this.goOn)) { if (this.goOn) { Main.tapV = 'go'; e.preventDefault(); } else if (this.cur === 'tale') { Main.tapV = 'next'; e.preventDefault(); } else if (this.cur === 'stage') { const b = $('stageBox').querySelector('.btn.main'); if (b) { b.click(); e.preventDefault(); } } }
  },

  /* ---- 화면 바꾸기 ---- */
  show(n) { this.cur = n; this.turn++; for (const s of ['title', 'join', 'lobby', 'hud', 'sea', 'tale', 'stage']) $(s).classList.toggle('hide', s !== n); this.measure(); },
  // 위쪽 띠와 아래쪽 판 사이의 빈 곳을 재어 3D 카메라에 알려 준다
  measure() {
    const W = innerWidth, H = innerHeight, s = $(this.cur), t = s && s.querySelector('[data-top]'), d = s && s.querySelector('[data-dock]'); let x1 = W, y0 = 0, y1 = H;
    if (t) { const r = t.getBoundingClientRect(); if (r.height) y0 = r.bottom; } if (d) { const r = d.getBoundingClientRect(); if (r.height) { if (r.width < W * .62 && r.height > H * .55 && r.left > W * .3) x1 = r.left; else y1 = r.top; } }
    if (this.cur === 'hud') { const A = $('acts').getBoundingClientRect(); if (!A.height) { if (y1 < H && !$('hud').classList.contains('turn')) y1 += 60; } else if (x1 < W) y1 = A.top + 12; } if (this.cur === 'title') { y0 = H * .27; y1 = H * .95; } const line = Math.min(y0, Math.max(0, y1 - 38)) + 4; if (y1 - y0 < 120) { y0 = 0; y1 = Math.max(120, y1); } View.setFree(0, y0, x1, y1 - y0); $('news').style.top = line + 'px'; $('news').style.right = $('cut').style.right = W - x1 + 'px'; this.free = { x: 0, y: y0, w: x1, h: y1 - y0 };
  },
  ready() { const b = $('btnStart'); b.disabled = false; b.innerHTML = ic('play') + (Store.d.name || Store.d.ch ? 'Continue' : 'Start'); },
  tell(s) { $('live').textContent = s; },

  /* ---- 선수 고르기(입학·꾸미기에서 함께 쓴다. all: 아직 잠긴 모자도 보여 준다) ---- */
  picks(pup, cap, all) {
    pup.innerHTML = MY_PUPS.map(k => `<button type="button" data-k="${k}" aria-pressed="${Store.d.pup === k}" aria-label="${PUPS[k].en}">${pupFace(PUPS[k])}</button>`).join(''); const lv = heroLv().n;
    cap.innerHTML = CAPS.map((c, i) => { const ok = isOpen(c[3]) || c[3] <= lv; if (!ok && !all) return ''; return `<button type="button" data-k="${i}" aria-pressed="${Store.d.cap === i}" aria-label="${c[0]}" ${ok ? '' : 'disabled'}><svg viewBox="0 0 120 84" width="42" height="30">${capSvg(c[1]).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>${ok ? '' : `<span class="lk">Lv.${c[3]}</span>`}</button>`; }).join('');
    const wire = (box, key, num) => box.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; Store.d[key] = num ? +b.dataset.k : b.dataset.k; Store.save(); this.picks(pup, cap, all); View.dress(); }; wire(pup, 'pup'); wire(cap, 'cap', true);
  },
  /* 영어 실력. 입학할 때는 앞의 셋 가운데 시작할 곳을 고르고, 설정(all)에서는 다섯 단계와 지금 자리를 보여 준다. 답에 따라 저절로 움직이고, 누르면 거기서 다시 시작한다 */
  stages(box, all) {
    const now = engLv() - 1; box.innerHTML = (all ? STAGES : STAGES.slice(0, 3)).map((s, i) => `<button type="button" data-k="${i}" aria-pressed="${now === i}"><span class="e">${s[2]}</span> ${s[0]}${all ? '' : `<small>${s[1]}</small>`}</button>`).join('') + (all ? `<div class="rope aqua" style="--k:${(clamp(Store.d.eng, 1, 5.5) - 1) / 5}"><i></i></div><p><b>${STAGES[now][1]}.</b> It goes up when you answer well, and down when it is too hard. Tap to change it.</p>` : '');
    box.onclick = e => { const b = e.target.closest('button'); if (!b) return; Quiz.startAt(+b.dataset.k + 1); Store.save(); this.stages(box, all); };
  },
  // 새 단계에 처음 올라섰을 때: 헤엄치는 동안 뜨는 한 줄과 결과 화면의 한 줄(내려갈 때는 아무 말도 하지 않는다)
  engNews(n) { this.news(`${eTag(STAGES[n - 1][2])}English level ${n}!`, 'good', 3800); },
  engLine(n) { return n ? `<p class="hi new eng"><span><b class="lvb">English level ${n}!</b> ${STAGES[n - 1][1]}</span>${eTag(STAGES[n - 1][2])}</p>` : ''; },
  join() { $('inName').value = Store.d.name; this.picks($('joinPup'), $('joinCap')); this.stages($('joinStage')); this.show('join'); },

  /* ---- 로비 ---- */
  meBar() { const L = heroLv(); $('btnMe').innerHTML = `${myFace()}<div><b>${esc(myName())}</b> <small>Lv.${L.n} ${titleOf(L.n)}</small><div class="rope" style="--k:${L.k}"><i></i></div></div>`; },
  lobby() {
    this.meBar(); const i = Store.d.ch, S = STORY[i], n = STORY.length - 1, box = $('chap'); let h;
    const beads = `<div class="beads" role="img" aria-label="${Math.max(0, i - 1)} of ${n} chapters done">${STORY.slice(1).map((s, k) => `<i class="${k + 1 < i ? 'on' : k + 1 === i ? 'now' : ''}"></i>`).join('')}</div>`;
    if (!S) h = `${eTag('🏆')}<span class="n">The End</span><h2>World Champion ${esc(myName())}!</h2><p>Swim School is open tomorrow, too!</p>${beads}<div class="rowb"><button class="btn main" data-a="map">${ic('book')}See the story again</button></div>`;
    else {
      const ok = S.id === 'start' || isOpen(S.lv), T = ok ? null : Main.train();
      h = `${eTag(ok ? S.art : '🔒')}<span class="n">${i ? 'Chapter ' + i : 'The Story'}</span><h2>${esc(S.en)}</h2><p>${ok ? esc(S.goal || 'Open the Swim School!') : `Opens at level ${S.lv}. Take a class to level up!`}</p>${beads}<div class="rowb"><button class="btn main" data-a="${ok ? 'go' : 'train'}">${ok ? ic('play') + 'Play the story' : ic('class') + 'Practice ' + T.en}</button>${i > 0 ? `<button class="sq" data-a="map" aria-label="See the story again" style="height:54px;width:54px">${ic('book')}</button>` : ''}</div>`;
    }
    box.innerHTML = h; box.onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'go') Main.play(() => Main.chapter()); if (b.dataset.a === 'train') { const T = Main.train(); Main.play(() => T.id === 'dive' ? Main.diving() : Main.lesson(T.id)); } if (b.dataset.a === 'map') this.mapSheet(); };
    const M = $('menu'), dv = isOpen(DIVE.lv), mt = isOpen(MEETS[0].lv); M.innerHTML = [['class', 'Lessons', 'Learn to swim', true], ['dive', 'Diving', dv ? 'Spell words' : 'Level ' + DIVE.lv, dv], ['medal', 'Races', mt ? 'Win a medal' : 'Level ' + MEETS[0].lv, mt], ['says', 'Coach Says', 'Listen and move', true]].map(([k, t, sub, ok]) => `<button data-k="${k}">${ic(ok ? k : 'lock')}<span>${t}</span><small>${sub}</small>${k === 'says' && !(Store.d.seen.says && Store.d.seen.trick && Store.d.seen.turn) ? '<i class="new">NEW</i>' : ''}</button>`).join('');
    M.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'class') this.classSheet(); if (b.dataset.k === 'medal') this.meetSheet(); if (b.dataset.k === 'says') Main.play(() => Main.says()); if (b.dataset.k === 'dive') dv ? Main.play(() => Main.diving()) : this.note(`Diving opens at level ${DIVE.lv}. Take a class to level up!`); }; this.show('lobby');
  },

  /* ---- 겹쳐 뜨는 판 ---- */
  sheet(title, html, { shut = true, onShut } = {}) { this.turn++; Main.guard(); $('sheetT').textContent = title; const b = $('sheetB'); b.innerHTML = html; b.onclick = null; b.scrollTop = 0; $('btnClose').classList.toggle('hide', !shut); this.canShut = shut; this.onShut = onShut; this.focus0 = document.activeElement; $('sheet').classList.remove('hide'); return b; },
  shut(force) { if ($('sheet').classList.contains('hide') || (!this.canShut && !force)) return; this.turn++; $('sheet').classList.add('hide'); const f = this.onShut; this.onShut = null; if (this.focus0 && this.focus0.isConnected) this.focus0.focus({ preventScroll: true }); if (f) f(); },
  note(text) { this.sheet('Not yet!', `<p class="none">${esc(text)}</p><button class="btn main wide" data-x>OK</button>`).onclick = e => { if (e.target.closest('[data-x]')) this.shut(); }; },
  classSheet() {
    const b = this.sheet('Lessons', STROKE_IDS.map(id => { const s = STROKES[id], ok = isOpen(s.lv), L = skillLv(id); return `<button class="it" data-k="${id}" ${ok ? '' : 'disabled'}><span class="badge ${ok ? 'art' : 'lk'}">${ok ? pic(s.pic) : ic('lock')}</span><div>${s.en}${ok ? ` <span class="lvb">Lv.${L.n}</span>` : ''}<small>${ok ? s.fun : `Opens at level ${s.lv}`}</small>${ok ? `<div class="rope aqua" style="--k:${L.k}"><i></i></div>` : ''}</div>${ok ? ic('next') : ''}</button>`; }).join(''));
    b.onclick = e => { const x = e.target.closest('.it'); if (x && !x.disabled) { const id = x.dataset.k; Main.play(() => Main.lesson(id)); } };
  },
  bestMedal(id) { let m = 0; for (const k in Store.d.medals) if (k.split('.')[0] === id && (!m || Store.d.medals[k] < m)) m = Store.d.medals[k]; return m; },
  strokesOpen() { return STROKE_IDS.filter(id => isOpen(STROKES[id].lv)); },
  strokeChips(id, sel) { return `<div class="chips" data-strokes>${this.strokesOpen().map(s => { const m = Store.d.medals[id + '.' + s]; return `<button data-s="${s}" aria-pressed="${s === sel}">${eTag(STROKES[s].pic)}${STROKES[s].en}${m ? ' ' + ['', '🥇', '🥈', '🥉'][m] : ''}</button>`; }).join('')}</div>`; },
  topStroke() { return this.strokesOpen().slice().sort((a, b) => Store.d[b] - Store.d[a])[0]; },
  meetSheet(sel) {
    const html = MEETS.map(m => { const ok = isOpen(m.lv), md = this.bestMedal(m.id), on = sel === m.id && ok; return `<div><button class="it ${on ? 'sel' : ''}" data-k="${m.id}" ${ok ? '' : 'disabled'}><span class="badge ${ok ? md ? 'm' + md : '' : 'lk'}">${ok ? md ? `<b>${ORD[md]}</b>` : ic('medal') : ic('lock')}</span><div>${m.en}<small>${ok ? `${m.dist} m${m.medley ? ' · all four strokes' : ''}` : `Opens at level ${m.lv}`}</small></div>${ok ? ic('next') : ''}</button>${on ? `<div style="padding:11px 4px 3px;display:grid;gap:11px">${m.medley ? '' : '<h3>Pick your stroke!</h3>' + this.strokeChips(m.id, this.stk || this.topStroke())}<button class="btn main wide" data-go="${m.id}">Join the race!</button></div>` : ''}</div>`; }).join('');
    this.sheet('Races', html).onclick = e => { const s = e.target.closest('[data-s]'), g = e.target.closest('[data-go]'), x = e.target.closest('.it'); if (s) { this.stk = s.dataset.s; this.meetSheet(sel); } else if (g) { const id = g.dataset.go, k = this.stk || this.topStroke(); Main.play(() => Main.meet(id, k)); } else if (x && !x.disabled) this.meetSheet(sel === x.dataset.k ? null : x.dataset.k); }; if (sel) { const x = $('sheetB').querySelector('[data-go]'); if (x) x.scrollIntoView({ block: 'nearest' }); }
  },
  dressSheet() {
    this.sheet('My Swimmer', `<label style="display:grid;gap:4px"><h3>My name</h3><input id="dName" maxlength="${NAME_MAX}" value="${esc(Store.d.name)}" placeholder="${NO_NAME}" style="height:48px;padding:0 14px;border:3px solid var(--ink);border-radius:15px;font-size:20px;background:var(--foam);width:100%"></label><div><h3>My puppy</h3><div class="pick" id="dPup"></div></div><div><h3>My swim cap</h3><div class="pick" id="dCap"></div></div><h3>My skills</h3><div class="gain">${[...STROKE_IDS, 'dive'].map(id => { const s = STROKES[id] || DIVE, k = skillLv(id); return `<div><span>${s.en}</span><div class="rope aqua" style="--k:${isOpen(s.lv) ? k.k : 0}"><i></i></div><em>${isOpen(s.lv) ? 'Lv.' + k.n : ic('lock')}</em></div>`; }).join('')}</div>`, { onShut: () => { this.meBar(); if (this.cur === 'lobby') this.lobby(); } });
    this.picks($('dPup'), $('dCap'), true); $('dName').addEventListener('input', e => { Store.d.name = e.target.value.trim().slice(0, NAME_MAX); Store.save(); });
  },
  wordSheet() {
    const W = Store.d.words, L = Object.keys(W).sort((a, b) => W[b].t - W[a].t), bad = L.filter(k => W[k].bad > W[k].ok || (W[k].bad && W[k].ok < 2)), good = L.filter(k => !bad.includes(k)), row = (k, c) => speakBtn(k, WordBook.art[k], c);
    this.sheet('My Words', L.length ? (bad.length ? `<h3>Practice these! Tap to listen.</h3><div class="words">${bad.slice(0, 60).map(k => row(k, 'bad')).join('')}</div>` : '<p class="none">No mistakes! Great job!</p>') + (good.length ? `<h3>Words you know: ${good.length}</h3><div class="words">${good.slice(0, 120).map(k => row(k)).join('')}</div>` : '') : '<p class="none">No words yet. Take a class first!</p>');
  },
  mapSheet() {
    const i = Store.d.ch; this.sheet('The Story', STORY.map((s, k) => { const ok = k < i, now = k === i, seen = ok || Store.d.seen['b' + s.id], part = (p, t, col) => `<button class="sq part" data-r="${k}.${p}" aria-label="Play part ${t}" style="background:var(--${col})">${ic('play')}<small>${t}</small></button>`; return `<div class="it" style="box-shadow:none;${ok ? '' : 'opacity:.75'}"><span class="badge ${ok ? 'm1' : seen ? '' : 'lk'}">${k ? `<b style="font-size:24px">${k}</b>` : ic('book')}</span><div>${ok || seen || now ? esc(s.en) : '???'}<small>${ok || seen || now ? esc(s.goal || 'Open the Swim School!') : `Level ${s.lv}`}</small></div>${seen ? part('before', 1, 'paper') : ''}${ok && s.after.length ? part('after', 2, 'sun') : ''}</div>`; }).join('')).onclick = e => { const b = e.target.closest('[data-r]'); if (b) { const [k, p] = b.dataset.r.split('.'); Main.play(() => Main.tale(+k, p)); } };
  },
  switches() { return [['sfx', 'Sounds', ''], ['bgm', 'Music', ''], ['voice', 'English voice', 'Off = no listening questions']].map(([k, t, s]) => `<button class="sw" role="switch" data-sw="${k}" aria-checked="${Store.d.set[k]}"><span>${t}${s ? `<small>${s}</small>` : ''}</span><i></i></button>`).join(''); },
  flip(e) { const b = e.target.closest('[data-sw]'); if (!b) return false; const k = b.dataset.sw, v = Store.d.set[k] = !Store.d.set[k]; b.setAttribute('aria-checked', v); Store.save(); if (k === 'open') this.stk = null; if (k === 'voice') { Voice.init(); if (!v) { Quiz.hearing = false; Voice.stop(); } } Snd.vol(); return true; },
  setSheet() {
    const b = this.sheet('Settings', this.switches() + `<h3>English level</h3><div class="stages five" id="sStage"></div><button class="sw" role="switch" data-sw="open" aria-checked="${Store.d.set.open}"><span>Open everything<small>All classes and races (for grown-ups)</small></span><i></i></button><button class="btn warn wide" data-x>Start over</button>`, { onShut: () => { if (this.cur === 'lobby') this.lobby(); } });
    this.stages($('sStage'), true); b.onclick = e => { if (this.flip(e)) return; if (e.target.closest('[data-x]')) this.sheet('Erase everything?', '<p class="none">Your story, levels, medals and words will be gone. You cannot get them back!</p><div class="rowb"><button class="btn" data-n>No</button><button class="btn warn" data-y>Yes, erase</button></div>', { onShut: () => { if (this.cur === 'lobby') this.lobby(); } }).onclick = e2 => { if (e2.target.closest('[data-n]')) this.setSheet(); if (e2.target.closest('[data-y]')) { this.onShut = null; this.shut(true); Main.reset(); } }; };
  },
  pauseSheet() { this.sheet('Paused', `<button class="btn main big wide" data-r>${ic('play')}Keep swimming</button>${this.switches()}<button class="btn warn wide" data-q>${ic('home')}Stop and go home</button>`, { onShut: () => Main.resume() }).onclick = e => { if (this.flip(e)) return; if (e.target.closest('[data-r]')) this.shut(); if (e.target.closest('[data-q]')) { this.onShut = null; this.shut(true); Main.quit(); } }; },

  /* ---- 이야기 ---- */
  taleOn(S, i) { $('taleN').textContent = (i ? i + '. ' : '') + S.en; $('say').innerHTML = ''; $('btnHear').classList.toggle('hide', !Quiz.hearing); this.show('tale'); },
  line(l) {
    const w = WHO[l[0]], narr = l[0] === 'say', name = l[0] === 'me' ? myName() : w.en, face = l[0] === 'me' ? myFace({ cap: null, happy: l[3] === 1 }) : l[0] === 'ref' || l[0] === 'otter' ? '' : FAMILY[l[0]] ? pupFace(PUPS[FAMILY[l[0]].pup], { happy: l[3] === 1 }) : '';
    const b = $('say'); this.said = l; b.className = 'panel say' + (narr ? ' narr' : ''); b.innerHTML = `${narr ? '' : `<span class="tagn" style="background:${w.col}">${face}${esc(name)}</span>`}<div class="t">${esc(l[1])}</div><div class="p">${pic(l[2])}</div><span class="nx">${ic('next')}</span>`; b.style.animation = 'none'; void b.offsetWidth; b.style.animation = 'qin .22s';
    const A = $('ava'); A.classList.toggle('hide', View.ok || narr); if (!View.ok) A.innerHTML = l[0] === 'ref' ? '🐧' : l[0] === 'otter' ? '🦦' : face; this.tell((name ? name + ': ' : '') + l[1]); this.measure();
  },

  /* ---- 안내 카드 ---- */
  stage(html, cls = 'panel card') { const b = $('stageBox'); b.innerHTML = `<div class="${cls}">${html}</div>`; b.onclick = e => { const x = e.target.closest('[data-v]'); if (!x) return; if (x.dataset.v === 'quit') Main.quit(); else Main.tapV = x.dataset.v; }; this.show('stage'); return b; },
  // 카드 머리: 그림, 제목, 레벨, 닫기 단추
  top(t, e, lv) { return `<div class="res-h">${eTag(e)}<div><h2>${t}</h2></div>${lv ? `<span class="lvb">Lv.${lv}</span>` : ''}<button class="sq" data-v="quit" aria-label="Close">${ic('close')}</button></div>`; },
  // 누르면 읽어 주는 줄들: [[말, 그림, 풀이], …]
  tips(L) { return `<div class="tips">${L.map(([t, e, sub]) => `<button data-say="${esc(sub ? t + '. ' + sub : t)}">${ic('ear')}<span><b>${esc(t)}</b>${esc(sub || '')}</span>${eTag(e)}</button>`).join('')}</div>`; },
  lessonCard(id) { const s = STROKES[id]; this.stage(`${this.top(s.en, s.pic, skillLv(id).n)}<p>${s.fun}</p>${this.tips(s.tips)}<button class="btn main big wide" data-v="go">Go!</button>`); },
  diveCard(run, story) { const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches; this.stage(`${this.top(story ? 'Find the Whistle!' : 'Diving Class', story ? '#whistle' : DIVE.pic, skillLv('dive').n)}<p>${DIVE.fun}</p>${this.tips([['Move', mouse ? '🖱️' : '👆', mouse ? 'Use the mouse or the arrow keys.' : 'Drag your finger to swim.'], ['Spell', '🔤', 'Catch the letters in order.'], ['Breathe', '#breathe', 'No air? Catch an AIR bubble!']])}<button class="btn main big wide" data-v="go">Dive!</button>`); },
  // 「Coach says」: 놀이(연습·속임수·내가 코치)와 묶음을 고르고, 나올 말을 눌러 들어 본다(누르면 강아지도 움직인다. 「My Turn!」 에서는 식구들이 말한 대로 한다)
  saysCard(sel) {
    const mode = this.mode = saysMode(), mine = mode === 3, top = mine ? turnLv() : saysLv(), k = this.pack = clamp(sel || top, 1, top), key = ['', 'says', 'trick', 'turn'][mode], L = packMoves(k), E = mine ? TURN_STEPS[k][0].map(s => { const C = turnCards(s); return [turnLine(C), turnArt(C), s]; }) : L.length ? L.map(m => [bigFirst(m[1]) + '!', '#do-' + m[0], m[0] + '.1']) : [[SAY_PACKS[k][0], SAY_PACKS[k][1], SAY_PACKS[k][2]]];
    const packs = (mine ? TURN_STEPS : SAY_PACKS).slice(1).map((p, i) => { const n = i + 1, ok = n <= top, st = Store.d.best[key + n] || 0; return `<button data-p="${n}" aria-pressed="${n === k}" aria-label="Step ${n}${ok ? `, ${st} of 3 stars` : ', locked'}" ${ok ? '' : 'disabled'}>${ok ? n : ic('lock')}<small>${[1, 2, 3].map(j => `<i class="${j <= st ? 'on' : ''}">${ok ? ic('star') : ''}</i>`).join('')}</small></button>`; }).join('');
    const modes = [['Practice', '👂', 'says'], ['Tricks!', '😜', 'trick'], ['My Turn!', '📣', 'turn']].map(([t, e, s], i) => `<button data-m="${i + 1}" aria-pressed="${mode === i + 1}">${eTag(e)}${t}${i && !Store.d.seen[s] ? '<i class="new">NEW</i>' : ''}</button>`).join('');
    const chip = ([en, e, act]) => mine ? speakBtn(en, e).replace(/ data-say="[^"]*"/, ` data-line="${act}"`) : speakBtn(en, e).replace('<button ', `<button data-do="${act}" `);      // 「My Turn!」 의 보기는 내 강아지가 확성기로 말한다(Main.showLine)
    const b = this.stage(`${this.top('Coach Says', '#says')}<div class="modes">${modes}</div>${mode === 2 ? this.rules() : `<p>${mine ? 'YOU are the coach! Say it, and your family does it!' : 'Listen, tap, and move with your puppy!'}</p>`}<div class="packs${mine ? ' six' : ''}">${packs}</div><button class="btn main big wide" data-v="go">Go!</button><h3>Tap and try!</h3><div class="words">${E.map(chip).join('')}</div>`, 'panel card slim'), f = b.onclick;
    const c = b.firstChild, y = c.querySelector('.packs [aria-pressed=true]').getBoundingClientRect().bottom + 9 - c.querySelector('[data-v=go]').getBoundingClientRect().top; if (y > 0) c.scrollTop = y;      // 낮은 화면: 고른 묶음이 「Go!」에 가리지 않게
    b.onclick = e => { const p = e.target.closest('[data-p]'), d = e.target.closest('[data-do]'), m = e.target.closest('[data-m]'), r = e.target.closest('[data-rule]'), l = e.target.closest('[data-line]'); if (m || p || d) Main.ruleOff(); if (l) Main.showLine(l.dataset.line); else if (m) { const n = +m.dataset.m; if (n !== mode) { Store.d.mode = n; Store.save(); if ((n === 3) !== mine) Main.deckFor(n === 3); this.saysCard((n === 3) !== mine ? 0 : k); this.turn--; } } else if (r) Main.showRule(+r.dataset.rule); else if (p) { if (+p.dataset.p !== k) { this.saysCard(+p.dataset.p); this.turn--; } } else if (d) Main.moves('me', d.dataset.do.split(' ').map(x => { const [id, n] = x.split('.'); return [id, +n]; })); else f(e); };
  },
  // 속임수의 규칙 두 줄: 누르면 콩이가 말하고 식구들이 몸으로 보여 준다
  rules() { return `<div class="rule">${[[1, 'Coach says, jump!', 'Move!', '#do-jump'], [0, 'Jump!', 'Freeze!', '#ice']].map(([k, t, d, e]) => `<button data-rule="${k}" class="${k ? 'go' : 'ice'}">${eTag(e)}<span>“${t}”<b>${d}</b></span></button>`).join('')}</div>`; },
  ruleCard() { const b = this.stage(`${this.top('Tricks!', '😜')}${this.rules().replace('"rule"', '"rule big"')}<button class="btn main big wide" data-v="go">Got it!</button>`), f = b.onclick; b.onclick = e => { const r = e.target.closest('[data-rule]'); if (r) Main.showRule(+r.dataset.rule); else f(e); }; },
  ruleOn(k) { for (const b of $('stageBox').querySelectorAll('[data-rule]')) b.classList.toggle('on', +b.dataset.rule === k); },
  meetCard(M, legs) { const md = legs.length > 1; this.stage(`${this.top(M.en, '🏁')}<p class="len">${M.dist} m ${md ? 'Medley' : STROKES[legs[0]].en}</p><div class="legs">${legs.map(s => `<span>${eTag(STROKES[s].pic)}${md ? `<small>${STROKES[s].en}</small>` : ''}</span>`).join('')}</div><button class="btn main big wide" data-v="go">Meet the swimmers</button><button class="btn wide" data-v="skip">Skip to the race</button>`); },
  pickStroke(M) { const b = this.stage(`${this.top('Pick your stroke!', '🏁')}<p>${M.en}, ${M.dist} m</p>${this.strokeChips(M.id, this.stk || this.topStroke())}<button class="btn main big wide" data-v="go">This one!</button>`), f = b.onclick; b.onclick = e => { const s = e.target.closest('[data-s]'); if (s) { this.stk = s.dataset.s; this.pickStroke(M); } else f(e); }; },
  rival(s, k, n) { this.stage(`<div class="riv">${pupFace(PUPS[s.who.pup], { happy: true })}<div><b>${esc(s.name)}</b><small><img src="${Flags.url(s.c)}" alt="">${COUNTRY[s.c]} · ${PUPS[s.who.pup].en}</small></div></div><p class="hi">“${esc(s.who.hi)}”${eTag(s.who.pic)}</p><div class="rowb"><button class="btn" data-v="skip">Skip</button><button class="btn main" data-v="next">Next ${k}/${n}</button></div>`); if (k > 1) this.turn--; /* 「Next」는 빨리 눌러 넘길 수 있게 */ },
  goBtn(on) { this.goOn = true; if (!on) { this.stage('<button class="gobtn" data-v="go"><span>Wait…<small>Tap when you hear BEEP!</small></span></button>', ''); } else { const b = $('stageBox').querySelector('.gobtn'); if (b) { b.classList.add('on'); b.innerHTML = 'GO!'; } } },

  /* ---- 경기 계기판 ---- */
  race(r) {
    const meet = r.kind === 'meet'; $('hud').classList.remove('says', 'rows', 'turn'); this.last = {}; this.q = null; $('qbox').innerHTML = ''; $('news').innerHTML = ''; $('blots').innerHTML = ''; this.bubOff(); $('acts').classList.toggle('hide', !meet); $('sign').classList.toggle('hide', !meet); $('combo').classList.add('hide');
    const R = $('rank'); R.classList.toggle('hide', !meet); R.textContent = ''; $('track').innerHTML = `<div class="rope aqua" style="--k:0"><i></i></div>` + r.sw.map(s => s.me ? '' : `<span class="dot" style="background:${(View.ok && View.act[s.i] ? View.act[s.i].col : CAPS[(s.i + 1) % 8][1])}"></span>`).join('') + `<span class="dot me">${myFace({ gog: true })}</span>`;
    this.dots = [...$('track').querySelectorAll('.dot')]; this.dots.unshift(this.dots.pop()); this.fill = $('track').querySelector('.rope'); this.acts(r); this.show('hud'); this.trackW = $('track').clientWidth - 34;
  },
  // 「Coach says」 계기판: 위쪽 줄에는 헤엄친 거리 대신 열두 번의 결과가 하나씩 찬다. 속임수에서는 이름 대신 받은 카드가 보인다
  says(run) {
    this.last = {}; this.q = null; for (const id of ['qbox', 'news', 'blots']) $(id).innerHTML = ''; this.bubOff(); this.diveB = null; for (const id of ['acts', 'sign', 'combo', 'rank']) $(id).classList.add('hide'); $('hud').classList.toggle('rows', run.lv > 6); $('hud').classList.remove('turn'); $('hud').classList.add('says');
    $('track').innerHTML = `<div class="marks">${'<i></i>'.repeat(SAYS_TUNE.n)}</div>`; this.dots = []; if (!run.trick) $('left').innerHTML = `${eTag('#says')}<b>Coach Says</b>`; this.show('hud'); this.saysTick(run);
  },
  saysTick(run) {
    this.set('mark', run.marks.join() + run.i, () => { [...$('track').querySelectorAll('.marks i')].forEach((e, i) => { e.className = run.marks[i] || (i === run.i ? 'now' : ''); }); }); this.gulps(run.gulp); this.combo(run.combo); this.bubAt(.62);
    if (run.trick) this.set('cards', run.cards, v => { $('left').innerHTML = `<span class="cards${v >= SAYS_TUNE.cards ? ' red' : ''}" role="img" aria-label="Yellow cards: ${v} of ${SAYS_TUNE.cards}">${[...Array(SAYS_TUNE.cards)].map((_, i) => `<i class="${i < v ? 'on' : ''}"></i>`).join('')}</span>`; });
  },
  gulps(n) { this.set('gulp', n, v => { const G = $('gulps'); G.innerHTML = [0, 1, 2].map(i => `<span class="${i < v ? 'on' : ''}">${ic('drop')}</span>`).join(''); G.classList.toggle('full', v >= 2); G.setAttribute('aria-label', `Water swallowed: ${v} of 3`); }); },
  combo(n) { this.set('combo', n, v => { const C = $('combo'); C.classList.toggle('hide', v < 2); C.innerHTML = `<b>${v}</b> combo`; }); },
  // 말풍선은 콩이를 따라다닌다
  bubAt(up) { if (!this.bub) return; const p = View.screen('coach', up), F = this.free, e = this.bub.e; const { w, h } = this.bub, m = w / 2 + 6; e.style.left = clamp(p && p.on ? p.x : F.w * .7, m, Math.max(m, F.w - m)) + 'px'; e.style.top = clamp(p && p.on ? p.y : F.y + 90, F.y + h + 2, Math.max(F.y + h + 2, F.y + F.h - 10)) + 'px'; },
  set(k, v, f) { if (this.last[k] !== v) { this.last[k] = v; f(v); } },
  raceTick(r) {
    const m = r.me, meet = r.kind === 'meet', W = this.trackW; r.sw.forEach((s, i) => { const d = this.dots[i], x = Math.round(clamp(s.d / r.dist, 0, 1) * W) + 17; if (d && d._x !== x) { d._x = x; d.style.transform = `translateX(${x}px)`; } }); this.fill.style.setProperty('--k', clamp(m.d / r.dist, 0, 1).toFixed(3));
    this.set('rank', m.rank, v => { if (!meet) return; const R = $('rank'); R.textContent = ORD[v] || ''; R.classList.remove('hot'); void R.offsetWidth; R.classList.add('hot'); }); this.set('left', Math.max(0, Math.ceil(r.dist - m.d)), v => { $('left').innerHTML = `${meet ? '' : eTag(STROKES[m.stroke].pic)}<b>${v} m</b>`; });
    this.gulps(m.gulp); this.combo(m.combo);
    if (meet) {
      this.set('sign', r.ref.go + '|' + r.ref.warn, () => { const S = $('sign'); S.textContent = r.ref.go ? 'GO' : 'STOP'; S.className = 'sign' + (r.ref.go ? '' : ' stop') + (r.ref.warn ? ' soon' : ''); for (const b of $('acts').querySelectorAll('.atk')) b.classList.toggle('no', !r.ref.go); }); this.set('items', m.items.join(), () => this.acts(r)); const b = this.diveB; if (b) { b.style.setProperty('--k', m.air.toFixed(2)); this.set('dv', m.dive > 0, v => { b.classList.toggle('on', v); b.querySelector('span').firstChild.textContent = v ? 'Up' : 'Dive'; }); }
      const inc = m.incoming > 0 ? (r.fly.find(f => f.to === m) || {}).k : ''; this.set('inc', inc || '', k => { const old = $('qbox').querySelector('.warnbar'); if (old) old.remove(); if (k) $('qbox').insertAdjacentHTML('beforeend', `<div class="warnbar">${ART[k]}Answer or dive!</div>`); });
    }
    this.set('ink', m.ink > 0, v => { if (!v) for (const s of $('blots').children) s.classList.add('off'); }); this.bubAt(1.55);
  },
  acts(r) {
    const A = $('acts'), m = r.me; if (r.kind !== 'meet') { A.innerHTML = ''; this.diveB = null; return; } const n0 = this.nIt || 0;
    A.innerHTML = [0, 1].map(i => { const k = m.items[i], T = ITEMS[k]; return k ? `<button class="slot ${T.atk ? 'atk' : ''} ${T.atk && !r.ref.go ? 'no' : ''} ${i >= n0 ? 'new' : ''}" data-i="${i}">${ART[k]}<span><b>${T.en}</b><small>${T.atk ? 'Throw it!' : 'Use it!'}</small></span></button>` : `<span class="slot none" aria-hidden="true">${ic('star')}</span>`; }).join('') + `<button class="slot dive" data-d ${m.diveLv ? '' : 'disabled'}>${ic('dive')}<span>Dive<small>${m.diveLv ? 'Dodge!' : 'Learn it first'}</small></span></button>`;
    this.nIt = m.items.length; this.diveB = A.querySelector('.dive'); this.last.dv = undefined; A.onclick = e => { const s = e.target.closest('[data-i]'); if (s) Main.item(+s.dataset.i); else if (e.target.closest('[data-d]')) Main.dive(); };
  },

  /* ---- 문제 카드 ---- */
  body(q) {
    if (q.type === 'says') return `<button class="q-ear" id="qEar" aria-label="Listen again">${ic('ear')}</button><div class="q-txt wait" id="qShow">${q.rescue ? 'Help! Listen!' : esc(q.head)}</div>`;
    if (q.type === 'read') return `<div class="q-txt long"><span class="q-hint">${pic(q.hint)}</span>${esc(q.txt)}<b class="ask">${esc(q.ask)}</b></div>`;      // 짧은 이야기: 그림은 글 옆에, 물음은 따로 한 줄
    let h = ''; if (q.flag) h += `<img class="q-flag" src="${Flags.url(q.flag)}" alt="flag">`; if (q.color) h += capSvg(q.color); if (q.count) h += `<div class="q-count">${`<span>${pic(q.emo)}</span>`.repeat(q.count)}</div>`; else if (q.emo) h += `<div class="q-emo">${pic(q.emo)}</div>`;
    if (q.ear) h += `<button class="q-ear" id="qEar">${ic('ear')}Listen</button><div class="q-txt hide" id="qShow"></div>`; if (q.hint) h += `<div class="q-hint">${pic(q.hint)}</div>`;
    if (q.txt) h += q.letters ? `<div class="lets${q.txt.length > 7 ? ' many' : ''}">${[...q.txt].map(c => c === '_' ? '<span class="gap">?</span>' : `<span>${esc(c)}</span>`).join('')}</div>` : `<div class="q-txt${q.long ? ' long' : q.txt.length > 15 ? ' mid' : ''}${q.bubble ? ' bub' : ''}">${esc(q.txt).replace('___', '<span class="gap"></span>')}</div>`;
    return h;
  },
  // 문제를 띄우고 답을 기다린다. 돌려주는 값: { i, sec, raw } (시간이 다 되면 i = -1), 경기가 끝나면 null
  ask(q, prog) {
    return new Promise(ok => {
      const n = q.opts.length, lab = q.item ? '🎁 Item' : q.rescue ? 'SOS' : prog || '', long = !!q.longOpt, S = Store.d.seen, k = 'q' + q.how, how = !(S[k] >= 2); if (how) S[k] = (S[k] || 0) + 1;      // 처음 두 번은 할 일(head)도 읽어 준다
      $('qbox').innerHTML = `<div class="panel q${q.item ? ' item' : ''}${q.rescue ? ' rescue' : ''}${long ? ' tall' : ''}${q.type === 'says' ? ' says' : q.type === 'read' ? ' read' : q.type === 'scene' ? ' scene' : ''}" id="qc"><div class="q-head">${lab ? `<span class="lab">${lab}</span>` : ''}<b><span class="e">${q.icon}</span>${q.rescue ? 'Swim up! ' : ''}${esc(q.head)}</b>${q.say && !q.ear && Quiz.hearing ? `<button class="sq" id="qSay" aria-label="Listen" style="width:40px;height:34px;border-width:2.5px;box-shadow:none">${ic('ear')}</button>` : ''}</div><div class="q-time" id="qTime"><i></i></div><div class="q-body">${this.body(q)}</div><div class="opts n${n}${q.pics ? ' pics' : ''}${q.opts.every(o => o.e && o.t) ? ' both' : ''}${long ? ' long' : ''}${q.rows ? ' rows' : ''}">${q.opts.map((o, i) => `<button class="opt" data-i="${i}"${o.t ? '' : ` aria-label="Picture ${i + 1}"`}><kbd>${i + 1}</kbd>${eTag(o.e)}${o.t ? `<span>${esc(o.t)}</span>` : ''}</button>`).join('')}</div></div>`; 
      this.q = { q, how, t: 0, ok, done: false, grace: Quiz.readTime(q) + (how ? 1.6 : 0) }; $('qc').querySelector('.opts').onclick = e => { const b = e.target.closest('.opt'); if (b) this.answer(+b.dataset.i); }; this.fit();
      for (const id of ['qEar', 'qSay']) if ($(id)) $(id).onclick = () => this.sayQ(); this.last.inc = undefined; this.tell(q.head + ' ' + (q.ear ? '' : [q.txt, q.ask].filter(Boolean).join(' '))); this.sayQ(true);
    });
  },
  // 긴 낱말이 단추를 넘치면 보기의 글자를 다 함께 줄이고, 너무 작아지면 한 줄에 하나씩 놓는다
  fit() {
    const c = this.q, B = c && !c.done && $('qc').querySelector('.opts'); if (!B) return; const O = [...B.children], over = () => O.some(o => { const s = o.lastElementChild, p = getComputedStyle(o); return o.scrollWidth > o.clientWidth || s.offsetWidth > o.clientWidth - parseFloat(p.paddingLeft) - parseFloat(p.paddingRight) + 1; });
    for (const long of [!!c.q.longOpt, true]) { B.classList.toggle('long', long); for (const o of O) o.style.fontSize = ''; let z = parseFloat(getComputedStyle(O[0]).fontSize); while (z > 16 && over()) { z--; for (const o of O) o.style.fontSize = z + 'px'; } if (!over()) return; }
  },
  sayQ(first) {
    const c = this.q; if (!c) return; const q = c.q, E = $('qEar'), bean = q.type === 'says', say = (first && c.how ? q.head + ' ' : '') + (q.say || ''); if (!say) return; if (E) E.classList.add('talk'); if (bean) { Deck.talk = .4 + say.length * .07; if (!first) c.more = c.t - c.grace + 1.6 + say.length * .08; }      // 다시 들으면 속임수도 그만큼 더 기다린다
    const off = () => { if (E) E.classList.remove('talk'); }; Voice.say(say, { rate: bean ? first ? q.fast ? 1.12 : .94 : .74 : first ? .84 : .7, pitch: bean ? WHO.bean.pitch : undefined, end: off, fail: () => { off(); if (q.ear && this.q === c) this.showEar(q); } });
  },
  // 글이 정해진 높이를 넘치면 들어갈 때까지 글자를 줄인다(글이 나올 때 카드가 커져서 단추가 움직이지 않게)
  squeeze(e, box, H, min = 14) { let z = parseFloat(getComputedStyle(e).fontSize); while (z > min && (box.scrollHeight > H + 1 || box.scrollWidth > box.clientWidth + 1)) e.style.fontSize = --z + 'px'; },
  // 소리가 안 나오는 기기: 듣기 문제를 글자나 그림으로 보여 준다
  showEar(q) { const s = $('qShow'); if (!s) return; if (q.type === 'says') { const H = s.parentNode.clientHeight; s.className = 'q-txt'; s.textContent = q.line; this.squeeze(s, s, H, 13); return; } s.className = 'q-txt' + (q.long || q.type === 'scene' || q.say.length > 26 ? ' long' : ''); if (q.pics) s.textContent = q.say; else { s.className = 'q-emo'; s.innerHTML = pic(q.ex.e); } },
  tickQ(dt) { const c = this.q; if (!c || c.done) return; c.t += dt; const u = Math.max(0, c.t - c.grace), T = $('qTime'), max = c.q.limit || TUNE.limit; if (c.q.line && !c.shown && (c.q.hintAt < 0 || u > c.q.hintAt)) { c.shown = true; this.showEar(c.q); } if (T) { T.firstChild.style.transform = `scaleX(${clamp(1 - u / max, 0, 1).toFixed(3)})`; T.className = 'q-time' + (u > TUNE.good[0] ? ' s' : u > TUNE.fast[0] ? ' g' : ''); } if (u > (c.q.trick ? Math.min(max, Math.max(c.q.wait, c.more || 0)) : max)) this.answer(-1); },
  // 「Coach says」에서는 말이 시작되자마자 누른 것은 앞 화면에서 이어 누른 것으로 보고 세지 않는다
  answer(i) { const c = this.q; if (!c || c.done || i >= c.q.opts.length || Main.hold || (i >= 0 && c.q.type === 'says' && c.t < SAYS_TUNE.early)) return; c.done = true; c.ok({ i, raw: c.t, sec: c.t < TUNE.hasty[0] ? c.t : Math.max(TUNE.hasty[0], c.t - c.grace) }); },
  // 속임수(q.trick)는 맞는 보기가 없다(q.a = -1): 가만히 있었으면 보기가 모두 얼고, 왜 속임수인지 한 줄로 알려 준다
  mark(q, i, title) {
    const box = $('qc'); if (!box) return; const ok = i === q.a, O = box.querySelectorAll('.opt'), en = q.how === 'trick' ? q.line : q.ex.en, e = !q.trick ? q.ex.e : ok ? '#ice' : '#nosay', says = q.type === 'says', note = q.trick ? q.by[2] || 'No “Coach says”!' : q.ex.note, t = q.trick ? `“${en}”` : en.length > 46 ? (q.opts[q.a] || {}).t || en : en, sub = note ? `<small>${esc(note)}</small>` : ''; box.querySelector('.opts').classList.add('done'); if (q.trick && ok) box.querySelector('.opts').classList.add('ice'); if (O[q.a]) O[q.a].classList.add('yes'); if (!ok && O[i]) O[i].classList.add('no');
    box.insertAdjacentHTML('beforeend', `<div class="fb ${ok ? q.trick ? 'ok ice' : 'ok' : 'bad'}${Math.max(t.length, (note || '').length) > 20 ? ' tiny' : ''}"><b>${esc(title)}${says ? sub : ''}</b>${q.hint || q.rows ? '' : eTag(e)}<span>${esc(t).replace(q.how === 'trick' && !q.trick ? /^Coach says,/ : /^$/, '<em>$&</em>')}${says ? '' : sub}</span></div>`); if (says) { const f = box.querySelector('.fb'), s = f.lastChild, m = f.querySelector('b small'); if (m) this.squeeze(m, m.parentNode, 1e4, 13); this.squeeze(s, s, f.getBoundingClientRect().bottom - s.getBoundingClientRect().top - 8); } this.tell((ok ? 'Right! ' : 'Not quite. ') + en + (note ? '. ' + note : ''));
  },
  // 레드카드로 쉬는 차례: 고르는 단추 대신, 콩이가 시키는 말과 그림을 보여 준다
  rest(r) { $('qbox').innerHTML = `<div class="panel q says rest" id="qc"><div class="q-body">${eTag('#bench')}<b>Sit out one turn!</b></div><div class="look">${eTag(r.e)}<span>${esc(r.line)}</span></div></div>`; this.tell('Sit out one turn! ' + r.line); },
  closeQ() { this.closeBoard(); const c = this.q; this.q = null; $('qbox').innerHTML = ''; if (c && !c.done) { c.done = true; c.ok(null); } },

  /* ---- 뜨는 것들 ---- */
  pop(t, cls = '', sub, dy = 0, at = 'me') { const p = View.screen(at, 1.1), F = this.free, e = document.createElement('div'); e.className = 'pop ' + cls; e.innerHTML = esc(t) + (sub ? `<small>${esc(sub)}</small>` : ''); e.style.left = clamp(p && p.on ? p.x : F.w / 2, 110, F.w - 110) + 'px'; e.style.top = clamp((p && p.on ? p.y : F.y + F.h * .4) + dy, F.y + 40, F.y + F.h - 30) + 'px'; $('fx').appendChild(e); setTimeout(() => e.remove(), 1500); },
  news(html, cls = '', ms = 2600) { const N = $('news'), e = document.createElement('div'); e.className = cls; e.innerHTML = html; N.appendChild(e); while (N.children.length > 2) N.firstChild.remove(); setTimeout(() => e.remove(), ms); },
  coach(en, e, sec = 2.8) { this.bubOff(); const b = document.createElement('div'); b.className = 'bub3' + ($('hud').classList.contains('turn') ? ' row' : ''); b.innerHTML = `<b>${esc(en)}</b>${eTag(e)}`; b.style.left = '-400px'; $('fx').appendChild(b); this.bub = { e: b, t: sec, w: b.offsetWidth, h: b.offsetHeight }; View.talk = Math.min(sec, 1.8); },
  bubOff() { if (this.bub) { this.bub.e.remove(); this.bub = null; } },
  big(t, sub) { this.bigOff(); const e = document.createElement('div'); e.className = 'big3'; e.id = 'big3'; e.innerHTML = esc(t) + (sub ? `<small>${esc(sub)}</small>` : ''); e.style.top = this.free.y + this.free.h * (this.cur === 'hud' ? .20 : .07) + 'px'; e.style.right = innerWidth - this.free.w + 'px'; e.style.fontSize = Math.min(84, this.free.w * .92 / (Math.max(5, t.length) * .56)) + 'px'; $('fx').appendChild(e); },
  bigOff() { const e = $('big3'); if (e) e.remove(); },
  foul(red, why) { const [t, e] = FOULS[why]; $('cut').innerHTML = `<div class="foul ${red ? 'red' : ''}"><i></i><p><b>${red ? 'Red Card!' : 'Yellow Card!'}</b>${esc(t)}${eTag(e)}</p></div>`; setTimeout(() => { $('cut').innerHTML = ''; }, 2100); },
  // 먹물 자국: 손으로 누르면 지워진다
  blots(n = 6) { const B = $('blots'), d = $('hud').querySelector('.dock').getBoundingClientRect(); let h = ''; for (let i = 0; i < n; i++) { const w = 130 + Math.random() * 110, x = d.left + (i + .5) / n * d.width - w / 2 + (Math.random() - .5) * 40, y = d.top + d.height * .22 + Math.random() * d.height * .62 - w / 2; h += `<svg viewBox="0 0 100 100" style="left:${x}px;top:${y}px;width:${w}px;height:${w}px;transform:rotate(${Math.random() * 360}deg)"><path d="M50 14c9 0 11 9 19 7 9-2 15 4 13 12-2 7 9 10 9 19s-11 9-10 18c1 8-7 14-15 11-8-2-9 9-18 9s-9-11-17-9c-9 3-16-4-14-12 2-9-9-9-9-18s11-11 9-19c-2-7 5-13 12-10 8 2 11-8 21-8z" fill="#3a1a5c"/><circle cx="12" cy="16" r="6" fill="#3a1a5c"/><circle cx="88" cy="84" r="5" fill="#3a1a5c"/><circle cx="40" cy="38" r="6" fill="#7b4fb0"/></svg>`; } B.innerHTML = h; B.onclick = e => { const s = e.target.closest('svg'); if (s) { s.classList.add('off'); Snd.tap(); } }; },
  tick(dt) { this.tickQ(dt); this.tickBoard(dt); if (this.bub && (this.bub.t -= dt) <= 0) this.bubOff(); },

  /* ---- 바다 계기판 ---- */
  sea(run) { this.last = {}; this.show('sea'); this.seaTick(run); this.measure(); },
  seaTick(run) {
    const w = run.word, got = run.state === 'end' ? w.en.length : run.got, easy = run.tier <= 2, hint = easy || run.idle > 8; this.set('w', run.wi + '|' + got + '|' + hint, () => { $('dvWord').innerHTML = `${eTag(w.e)}<div><div class="lets">${[...w.en].map((c, i) => `<span class="${i < got ? 'on' : i === got ? 'now' : 'g'}">${i < got || easy || (i === got && hint) ? c : '·'}</span>`).join('')}</div><small>Word ${Math.min(run.wi + 1, run.words.length)} of ${run.words.length}</small></div>`; });
    const A = $('dvAir'); A.querySelector('.rope').style.setProperty('--k', run.air.toFixed(3)); this.set('low', run.air < .25 && run.state === 'play', v => A.classList.toggle('low', v));
  },

  /* ---- 결과 ---- */
  stars(n) { return `<div class="stars" role="img" aria-label="${n} of 3 stars">${[1, 2, 3].map(i => `<span class="${i <= n ? 'on' : ''}">${ic('star')}</span>`).join('')}</div>`; },
  gains(g) { const bar = (n, a, b, add, cls) => `<div><span>${n}</span><div class="rope ${cls}" style="--k:${b.n > a.n ? 0 : a.k}" data-k="${b.k}"><i></i></div><em>+${add}</em></div>`; return `<div class="gain">${bar(`Level ${g.b.n}`, g.a, g.b, g.xp, '')}${g.sk.slice(0, 1).map(s => bar(`${(STROKES[s.id] || DIVE).en} ${s.b.n}`, s.a, s.b, s.add, 'aqua')).join('')}</div>`; },
  grow() { setTimeout(() => { for (const r of $('stageBox').querySelectorAll('[data-k]')) r.style.setProperty('--k', r.dataset.k); }, 350); },
  bean(kind) { const [t, e] = pick(BEAN_SAYS[kind]); return { html: `<div class="cheer">${pupFace(PUPS.bean, { cap: '#ff5a4e', happy: kind === 'win' || kind > 1 })}<p><b>${esc(t)}</b>${eTag(e)}</p></div>`, en: t }; },
  wordChips(L) { if (!L.length) return ''; const seen = new Set(), U = L.filter(x => !seen.has(x.ex.en) && seen.add(x.ex.en)); return `<h3>Tap to listen!</h3><div class="words">${U.sort((a, b) => a.ok - b.ok).slice(0, 12).map(x => speakBtn(x.ex.en, x.ex.e, x.ok ? '' : 'bad')).join('')}</div>`; },
  stats(L) { return `<div class="stats">${L.map(s => `<div><b>${s[1]}</b>${s[0]}</div>`).join('')}</div>`; },
  resLesson(o) { const B = this.bean(o.stars); this.stage(`<div class="res-h"><div>${this.stars(o.stars)}<h2>${o.title}</h2></div><div class="stamp">PASS</div></div>${o.extra || ''}${B.html}${this.stats(o.stats)}${this.gains(o.gain)}<div class="rowb"><button class="btn" data-v="again">${ic('again')}Again</button><button class="btn main" data-v="next">Next</button></div>${this.wordChips(o.words)}`); this.grow(); return B.en; },
  resMeet(o) {
    const B = this.bean(o.rank === 1 ? 'win' : o.out || (o.pass ? 2 : 'lose')), head = o.out ? `${eTag('🟥')}<div><h2>Red Card!</h2><p>You are out!</p></div>` : `${o.rank <= 3 ? medalSvg(o.rank) : ''}<div><h2>${ORD[o.rank]} place!</h2><p>${o.rank <= 3 ? MEDAL[o.rank] + ' medal!' : 'Good race!'}</p>${o.newBest ? '<span class="lvb" style="background:var(--ok)">New best time!</span>' : ''}</div>`;
    this.stage(`<div class="res-h">${head}</div>${o.extra || ''}${B.html}<div class="table">${o.rows.map(r => `<div class="${r.s.me ? 'me' : ''}"><b>${r.rank || '-'}</b><img src="${Flags.url(r.s.c)}" alt=""><span>${esc(r.s.me ? myName() : r.s.name)}</span><span>${r.out ? 'Out' : fmtSec(r.time)}</span></div>`).join('')}</div>${this.stats(o.stats)}${this.gains(o.gain)}<div class="rowb"><button class="btn${o.on ? '' : ' main'}" data-v="again">${ic('again')}Try again</button><button class="btn${o.on ? ' main' : ''}" data-v="next">${o.on ? 'Next' : 'Go home'}</button></div>${this.wordChips(o.words)}`); this.grow(); return B.en;
  },
  levelUp(a, b) {
    const L = []; for (let n = a + 1; n <= b; n++) { for (const id of STROKE_IDS) if (STROKES[id].lv === n) L.push([STROKES[id].pic, 'New class: ' + STROKES[id].en]); if (DIVE.lv === n) L.push([DIVE.pic, 'New class: ' + DIVE.en]); for (const m of MEETS) if (m.lv === n) L.push(['🏁', 'New race: ' + m.en]); for (const c of CAPS) if (c[3] === n) L.push([`#cap-${c[1].slice(1)}`, 'New swim cap: ' + c[0]]); for (const t of TITLES) if (t[0] === n) L.push(['⭐', `You are a ${t[1]} now!`]); }
    this.stage(`<div class="lvup"><h2>Level Up!</h2><div class="n">Lv.${b}</div>${L.length ? `<ul>${L.map(x => `<li>${eTag(x[0])}${x[1]}</li>`).join('')}</ul>` : '<p>You swim a little better now!</p>'}</div><button class="btn main big wide" data-v="next">Yay!</button>`);
  },
  skillUp(id, n) {
    const s = STROKES[id] || DIVE, L = id === 'dive' ? [['#hold', 'You can hold your breath longer!'], n === 2 && ['#diving', 'Now you can dive in a race!']] : [n === 3 && id === 'free' ? ['#float', 'Bye-bye, ducky! You can swim alone!'] : ['🚀', 'You are faster now!'], n >= 10 ? ['🏆', 'You swim like a champion!'] : n >= 6 ? ['#strong', 'Long, strong arms and legs!'] : ['💦', 'Good kicks! Good arms!']];
    this.stage(`<div class="lvup">${eTag(s.pic)}<h2>${s.en}</h2><div class="n">Lv.${n}</div><ul>${L.filter(Boolean).map(x => `<li>${eTag(x[0])}${x[1]}</li>`).join('')}</ul></div><button class="btn main big wide" data-v="next">Yay!</button>`);
  },
  chapterEnd(S, i, g) { const N = STORY[i + 1], ok = N && isOpen(N.lv); this.stage(`<div class="lvup">${eTag(S.art)}<span class="n" style="font-size:42px">${i ? `Chapter ${i} done!` : 'Done!'}</span><h2>${esc(S.en)}</h2>${g ? `<p class="lvb" style="background:var(--ok)">+${g.xp} XP</p>` : ''}<ul><li>${N ? `${eTag(ok ? N.art : '🔒')}Next: ${esc(N.en)}${ok ? '' : ` (level ${N.lv})`}` : '🌍 You are the world champion!'}</li></ul></div>${N ? `<div class="rowb"><button class="btn" data-v="home">${ic('home')}Go home</button>${ok ? '<button class="btn main" data-v="next">Next chapter</button>' : ''}</div>` : '<button class="btn main big wide" data-v="home">Go home</button>'}`); }
};
