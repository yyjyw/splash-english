/* ===== 화면 =====
   글자·단추·카드를 만들고 눌렀을 때 Main(12-main.js)에 알린다. 게임의 차례는 여기서 정하지 않는다. */

/* ---- 그림: 아이콘·아이템·강아지 얼굴 ---- */
const ICON = {
  class: '<path d="M4 8h5a3 3 0 0 1 3 2 3 3 0 0 1 3-2h5v4a4 4 0 0 1-4 4h-1a3 3 0 0 1-3-3 3 3 0 0 1-3 3H8a4 4 0 0 1-4-4zM1.5 10.500H4m16 0h2.500"/>',
  dive: '<path d="M2 6c2-2 4-2 6 0s4 2 6 0 4-2 7 0M12 10.500V20m0 0-4-4m4 4 4-4"/>',
  medal: '<circle cx="12" cy="15.500" r="5.500"/><path d="M8.600 11 5.500 3h4.300L12 9l2.200-6h4.300l-3.100 8"/>',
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
function pupFace(p, { cap, gog, happy } = {}) {
  const K = '#2a2530', rx = 32 * (p.slim || 1), L = 50 - rx, R = 50 + rx, S = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`, E = p.ear, back = E === 'point' || E === 'bat' || E === 'semi';
  const shape = { point: 'M60 28 80 4q9 18 4 40z', bat: 'M58 28Q66 2 83 1q13 16 4 45z', semi: 'M61 26Q74 5 89 16q6 9-1 18-9-7-19-5z', flop: 'M69 24q21-5 26 18 3 23-8 29-11-3-11-24z', puff: 'M72 27q14-8 20 5 9 8 1 18 1 14-12 14-13 1-12-12-6-8 1-14-2-7 2-11z', cord: 'M66 19q23 4 27 30 2 16-1 29l-6-6-5 8-5-9-6 6q3-30-4-58z' }[E];
  const one = `<path d="${shape}" fill="${E === 'cord' || E === 'puff' ? p.lite === p.fur ? p.dark : p.dark : p.dark}" ${S}/>` + (E === 'point' ? '<path d="M68 27 78 13q4 12 1 22z" fill="#ffb9b0"/>' : E === 'bat' ? '<path d="M67 28Q71 11 81 9q6 12 0 27z" fill="#ffb9b0"/>' : ''), ears = one + `<g transform="matrix(-1 0 0 1 100 0)">${one}</g>`;
  const eye = x => happy ? `<path d="M${x - 5} 49q5-7 10 0" fill="none" ${S}/>` : `<ellipse cx="${x}" cy="48" rx="4.700" ry="6.200" fill="${K}"/><circle cx="${x + 1.6}" cy="45.500" r="1.900" fill="#fff"/>`, lens = x => `<circle cx="${x}" cy="47.500" r="10.500" fill="#dff6ff" stroke="${K}" stroke-width="3.500"/>`;
  return `<svg class="pf" viewBox="0 0 100 100" aria-hidden="true">${back ? ears : ''}<ellipse cx="50" cy="52" rx="${rx}" ry="32" fill="${p.fur}" ${S}/>${p.patch ? `<ellipse cx="65" cy="44" rx="13" ry="15" fill="${p.dark}"/>` : ''}${p.blaze ? '<path d="M46 21h8l5 32H41z" fill="#fff"/>' : ''}${p.cheek ? `<ellipse cx="${L + 11}" cy="64" rx="10" ry="11" fill="${p.lite}"/><ellipse cx="${R - 11}" cy="64" rx="10" ry="11" fill="${p.lite}"/>` : ''}${p.brow ? `<circle cx="37" cy="37" r="3.500" fill="${p.lite}"/><circle cx="63" cy="37" r="3.500" fill="${p.lite}"/>` : ''}`
    + `<ellipse cx="50" cy="66" rx="${17 * (p.mask ? 1.15 : 1)}" ry="13" fill="${p.mask ? p.dark : p.lite}"/>${gog ? `<path d="M${L} 46H${R}" stroke="${K}" stroke-width="5"/>` + lens(36) + lens(64) : ''}${eye(36)}${eye(64)}<circle cx="${L + 9}" cy="60" r="4.500" fill="#ff9c94" opacity=".75"/><circle cx="${R - 9}" cy="60" r="4.500" fill="#ff9c94" opacity=".75"/><ellipse cx="50" cy="59.500" rx="6.500" ry="4.600" fill="${p.nose || K}"/>${happy ? `<path d="M41 66q9 4 18 0-1 12-9 12t-9-12z" fill="#b8323c" ${S}/>` : `<path d="M50 64v4m-8 0q4 5 8 0 4 5 8 0" fill="none" stroke="${p.mask ? '#f7e3c2' : K}" stroke-width="2.600" stroke-linecap="round"/>`}`
    + (p.bangs ? `<path d="M22 28q28-16 56 0 2 14-4 20-5-3-6-8-4 9-9 9-4-3-4-9-4 10-9 10-5-3-5-10-3 8-8 9-9-6-11-21z" fill="${p.fur}" ${S}/>` : '') + (cap ? `<path d="M${L + 1} 42Q${L - 1} 11 50 11T${R - 1} 42Q50 26 ${L + 1} 42z" fill="${cap}" ${S}/><path d="M50 11v18" stroke="#fff" stroke-width="4" opacity=".85"/>` : '') + (back ? '' : ears) + '</svg>';
}
const myFace = o => pupFace(PUPS[Store.d.pup] || PUPS.cream, Object.assign({ cap: (CAPS[Store.d.cap] || CAPS[0])[1] }, o));
const capSvg = c => `<svg class="q-cap" viewBox="0 0 120 84" role="img" aria-label="수영 모자"><path d="M12 62C12 26 34 7 60 7s48 19 48 55c-30-9-66-9-96 0z" fill="${c}" stroke="#17306b" stroke-width="4" stroke-linejoin="round"/><path d="M60 9v45" stroke="#fff" stroke-width="5" opacity=".75"/><path d="M12 62c30-9 66-9 96 0v9c-30-9-66-9-96 0z" fill="#fff" stroke="#17306b" stroke-width="4" stroke-linejoin="round"/></svg>`;
const medalSvg = r => `<svg class="medal" viewBox="0 0 80 90" aria-hidden="true"><path d="M20 3h15l9 26-9 8zM60 3H45l-9 26 9 8z" fill="#ff5a4e" stroke="#17306b" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="58" r="27" fill="${['#ffc928', '#cfdae8', '#e0975a'][r - 1]}" stroke="#17306b" stroke-width="3.500"/><circle cx="40" cy="58" r="20" fill="none" stroke="#fff" stroke-width="2.500" opacity=".8"/><text x="40" y="69" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="31" fill="#17306b">${r}</text></svg>`;
const ORD = ['', '1st', '2nd', '3rd', '4th', '5th', '6th'];
const myName = () => Store.d.name || '몽이';
const fillName = s => s.replace(/\{me(?::([^/}]+)\/([^}]+))?\}/g, (m, a, b) => a ? josa(myName(), a, b) : myName());
const speakBtn = (en, ko, e, cls = '') => `<button data-say="${esc(en.replace(/ [↔–] /g, ', ').replace(/ — /g, ' '))}" class="${cls}">${e ? `<span class="e">${e}</span>` : ''}<span><b>${esc(en)}</b>${ko ? `<br>${esc(ko)}` : ''}</span></button>`;

const UI = {
  cur: 'title', turn: 0 /* 화면이나 판이 바뀐 횟수 */, q: null, dots: [], last: {}, bub: null,
  init() {
    const on = (id, f) => $(id).addEventListener('click', f); $('btnWords').innerHTML = ic('list'); $('btnSet').innerHTML = ic('set'); $('btnPause').innerHTML = $('btnPause2').innerHTML = ic('pause'); $('btnClose').innerHTML = ic('close');
    on('btnStart', () => Main.begin()); on('btnMe', () => this.dressSheet()); on('btnWords', () => this.wordSheet()); on('btnSet', () => this.setSheet()); on('btnPause', () => Main.pause()); on('btnPause2', () => Main.pause()); on('btnClose', () => this.shut());
    on('say', () => { Main.tapV = 'next'; }); on('btnSkip', () => { Main.tapV = 'skip'; });
    on('btnJoin', () => Main.join($('inName').value)); $('joinForm').addEventListener('submit', e => { e.preventDefault(); $('inName').blur(); });      // 자판의 「완료」는 자판만 닫는다
    $('sheet').addEventListener('click', e => { if (e.target === $('sheet')) this.shut(); });
    // 누르면 소리: 낱말 단추(data-say)는 영어를 읽어 준다
    document.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.say) return Voice.say(b.dataset.say, { fail: () => Snd.tap() }); if (!b.closest('.opts') && !b.closest('.gobtn')) Snd.tap(); });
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
    if (this.cur === 'hud') { if (/^[1-4]$/.test(k)) { this.answer(+k - 1); e.preventDefault(); } else if (k === 'e') Main.item(0); else if (k === 'r') Main.item(1); else if (k === 'd') Main.dive(); else if (k === 's' && this.q) this.sayQ(); }
    if ((k === ' ' || k === 'enter') && (e.target.tagName !== 'BUTTON' || k === ' ' && this.goOn)) { if (this.goOn) { Main.tapV = 'go'; e.preventDefault(); } else if (this.cur === 'tale') { Main.tapV = 'next'; e.preventDefault(); } else if (this.cur === 'stage') { const b = $('stageBox').querySelector('.btn.main'); if (b) { b.click(); e.preventDefault(); } } }
  },

  /* ---- 화면 바꾸기 ---- */
  show(n) { this.cur = n; this.turn++; for (const s of ['title', 'join', 'lobby', 'hud', 'sea', 'tale', 'stage']) $(s).classList.toggle('hide', s !== n); this.measure(); },
  // 위쪽 띠와 아래쪽 판 사이의 빈 곳을 재어 3D 카메라에 알려 준다
  measure() {
    const W = innerWidth, H = innerHeight, s = $(this.cur), t = s && s.querySelector('[data-top]'), d = s && s.querySelector('[data-dock]'); let x1 = W, y0 = 0, y1 = H;
    if (t) { const r = t.getBoundingClientRect(); if (r.height) y0 = r.bottom; } if (d) { const r = d.getBoundingClientRect(); if (r.height) { if (r.width < W * .62 && r.height > H * .55 && r.left > W * .3) x1 = r.left; else y1 = r.top; } }
    if (this.cur === 'hud') { const A = $('acts').getBoundingClientRect(); if (!A.height) { if (y1 < H) y1 += 60; } else if (x1 < W) y1 = A.top + 12; } if (this.cur === 'title') { y0 = H * .27; y1 = H * .95; } if (y1 - y0 < 120) { y0 = 0; y1 = Math.max(120, y1); } View.setFree(0, y0, x1, y1 - y0); $('news').style.top = y0 + 4 + 'px'; $('news').style.right = $('cut').style.right = W - x1 + 'px'; this.free = { x: 0, y: y0, w: x1, h: y1 - y0 };
  },
  ready() { const b = $('btnStart'); b.disabled = false; b.textContent = Store.d.name || Store.d.ch ? '이어서 하기' : '시작하기'; },
  tell(s) { $('live').textContent = s; },

  /* ---- 선수 고르기(입학·꾸미기에서 함께 쓴다. all: 아직 잠긴 모자도 보여 준다) ---- */
  picks(pup, cap, all) {
    pup.innerHTML = MY_PUPS.map(k => `<button type="button" data-k="${k}" aria-pressed="${Store.d.pup === k}" aria-label="${PUPS[k].ko}">${pupFace(PUPS[k])}</button>`).join(''); const lv = heroLv().n;
    cap.innerHTML = CAPS.map((c, i) => { const ok = isOpen(c[3]) || c[3] <= lv; if (!ok && !all) return ''; return `<button type="button" data-k="${i}" aria-pressed="${Store.d.cap === i}" aria-label="${c[0]}" ${ok ? '' : 'disabled'}><svg viewBox="0 0 120 84" width="42" height="30">${capSvg(c[1]).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>${ok ? '' : `<span class="lk en">Lv.${c[3]}</span>`}</button>`; }).join('');
    const wire = (box, key, num) => box.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; Store.d[key] = num ? +b.dataset.k : b.dataset.k; Store.save(); this.picks(pup, cap, all); View.dress(); }; wire(pup, 'pup'); wire(cap, 'cap', true);
  },
  stages(box) { box.innerHTML = STAGES.map((s, i) => `<button type="button" data-k="${i}" aria-pressed="${Store.d.stage === i}">${s[0]}<small>${s[1]}</small></button>`).join(''); box.onclick = e => { const b = e.target.closest('button'); if (!b) return; Store.d.stage = +b.dataset.k; Store.save(); this.stages(box); }; },
  join() { $('inName').value = Store.d.name; this.picks($('joinPup'), $('joinCap')); this.stages($('joinStage')); this.show('join'); },

  /* ---- 로비 ---- */
  meBar() { const L = heroLv(); $('btnMe').innerHTML = `${myFace()}<div><b>${esc(myName())}</b> <small>Lv.${L.n} ${titleOf(L.n)}</small><div class="rope" style="--k:${L.k}"><i></i></div></div>`; },
  lobby() {
    this.meBar(); const i = Store.d.ch, S = STORY[i], n = STORY.length - 1, lv = heroLv().n, box = $('chap'); let h;
    const beads = `<div class="beads" role="img" aria-label="이야기 ${n}장 가운데 ${Math.max(0, i - 1)}장 끝">${STORY.slice(1).map((s, k) => `<i class="${k + 1 < i ? 'on' : k + 1 === i ? 'now' : ''}"></i>`).join('')}</div>`;
    if (!S) h = `<span class="n">이야기 끝</span><h2>세계 챔피언 ${esc(myName())}!</h2><p>수영학교는 내일도 문을 엽니다.</p>${beads}<div class="rowb"><button class="btn main" data-a="map">${ic('book')}이야기 다시 보기</button></div>`;
    else {
      const ok = S.id === 'start' || isOpen(S.lv), T = ok ? null : Main.train();
      h = `<span class="n">${i ? i + '장' : '이야기'} <span class="en">${esc(S.en)}</span></span><h2>${esc(S.ko)}</h2><p>${ok ? esc(S.goal || '수영학교 문을 열어요') : `선수 레벨 ${S.lv} 이 되면 열려요. 수업으로 레벨을 올려요!`}</p>${beads}<div class="rowb"><button class="btn main" data-a="${ok ? 'go' : 'train'}">${ok ? ic('play') + '이야기 이어 가기' : ic('class') + T.ko + ' 훈련하기'}</button>${i > 0 ? `<button class="sq" data-a="map" aria-label="이야기 다시 보기" style="height:54px;width:54px">${ic('book')}</button>` : ''}</div>`;
    }
    box.innerHTML = h; box.onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'go') Main.play(() => Main.chapter()); if (b.dataset.a === 'train') { const T = Main.train(); Main.play(() => T.id === 'dive' ? Main.diving() : Main.lesson(T.id)); } if (b.dataset.a === 'map') this.mapSheet(); };
    const M = $('menu'), dv = isOpen(DIVE.lv), mt = isOpen(MEETS[0].lv); M.innerHTML = [['class', '영법 교실', 'Lessons', true], ['dive', '잠수 교실', dv ? 'Diving' : 'Lv.' + DIVE.lv, dv], ['medal', '대회', mt ? 'Meets' : 'Lv.' + MEETS[0].lv, mt]].map(([k, ko, en, ok]) => `<button data-k="${k}">${ic(ok ? k : 'lock')}<span>${ko}</span><span class="en">${en}</span></button>`).join('');
    M.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'class') this.classSheet(); if (b.dataset.k === 'medal') this.meetSheet(); if (b.dataset.k === 'dive') dv ? Main.play(() => Main.diving()) : this.note(`잠수 교실은 선수 레벨 ${DIVE.lv} 부터 들어갈 수 있어요.`); }; this.show('lobby');
  },

  /* ---- 겹쳐 뜨는 판 ---- */
  sheet(title, en, html, { shut = true, onShut } = {}) { this.turn++; Main.guard(); $('sheetT').innerHTML = `${esc(title)}${en ? `<span class="en">${esc(en)}</span>` : ''}`; const b = $('sheetB'); b.innerHTML = html; b.onclick = null; b.scrollTop = 0; $('btnClose').classList.toggle('hide', !shut); this.canShut = shut; this.onShut = onShut; this.focus0 = document.activeElement; $('sheet').classList.remove('hide'); return b; },
  shut(force) { if ($('sheet').classList.contains('hide') || (!this.canShut && !force)) return; this.turn++; $('sheet').classList.add('hide'); const f = this.onShut; this.onShut = null; if (this.focus0 && this.focus0.isConnected) this.focus0.focus({ preventScroll: true }); if (f) f(); },
  note(text) { this.sheet('알려 드려요', '', `<p class="none">${esc(text)}</p><button class="btn main wide" data-x>알겠어요</button>`).onclick = e => { if (e.target.closest('[data-x]')) this.shut(); }; },
  classSheet() {
    const b = this.sheet('영법 교실', 'Swimming Lessons', STROKE_IDS.map(id => { const s = STROKES[id], ok = isOpen(s.lv), L = skillLv(id); return `<button class="it" data-k="${id}" ${ok ? '' : 'disabled'}><span class="badge ${ok ? '' : 'lk'}">${ok ? `<b>Lv.${L.n}</b>` : ic('lock')}</span><div>${s.ko} <span class="en">${s.en}</span><small>${ok ? s.fun : `선수 레벨 ${s.lv} 부터 배워요`}</small>${ok ? `<div class="rope aqua" style="--k:${L.k}"><i></i></div>` : ''}</div>${ok ? ic('next') : ''}</button>`; }).join(''));
    b.onclick = e => { const x = e.target.closest('.it'); if (x && !x.disabled) { const id = x.dataset.k; Main.play(() => Main.lesson(id)); } };
  },
  bestMedal(id) { let m = 0; for (const k in Store.d.medals) if (k.split('.')[0] === id && (!m || Store.d.medals[k] < m)) m = Store.d.medals[k]; return m; },
  strokesOpen() { return STROKE_IDS.filter(id => isOpen(STROKES[id].lv)); },
  strokeChips(id, sel) { return `<div class="chips" data-strokes>${this.strokesOpen().map(s => { const m = Store.d.medals[id + '.' + s]; return `<button data-s="${s}" aria-pressed="${s === sel}">${STROKES[s].ko}${m ? ' ' + ['', '금', '은', '동'][m] : ''}</button>`; }).join('')}</div>`; },
  topStroke() { return this.strokesOpen().slice().sort((a, b) => Store.d[b] - Store.d[a])[0]; },
  meetSheet(sel) {
    const story = STORY[Store.d.ch], html = MEETS.map(m => { const ok = isOpen(m.lv), md = this.bestMedal(m.id), on = sel === m.id && ok; return `<div><button class="it ${on ? 'sel' : ''}" data-k="${m.id}" ${ok ? '' : 'disabled'}><span class="badge ${ok ? md ? 'm' + md : '' : 'lk'}">${ok ? md ? `<b>${ORD[md]}</b>` : ic('medal') : ic('lock')}</span><div>${m.ko}<span class="en" style="display:block">${m.en}</span><small>${ok ? `${m.dist} m${m.medley ? ' · 네 가지 영법을 모두' : ''}` : `선수 레벨 ${m.lv} 부터 나갈 수 있어요`}</small></div>${ok ? ic('next') : ''}</button>${on ? `<div style="padding:11px 4px 3px;display:grid;gap:11px">${m.medley ? '' : '<h3>어떤 영법으로 나갈까요?</h3>' + this.strokeChips(m.id, this.stk || this.topStroke())}<button class="btn main wide" data-go="${m.id}">출전하기</button></div>` : ''}</div>`; }).join('');
    this.sheet('대회', 'Swim Meets', html).onclick = e => { const s = e.target.closest('[data-s]'), g = e.target.closest('[data-go]'), x = e.target.closest('.it'); if (s) { this.stk = s.dataset.s; this.meetSheet(sel); } else if (g) { const id = g.dataset.go, k = this.stk || this.topStroke(); Main.play(() => Main.meet(id, k)); } else if (x && !x.disabled) this.meetSheet(sel === x.dataset.k ? null : x.dataset.k); }; if (sel) { const x = $('sheetB').querySelector('[data-go]'); if (x) x.scrollIntoView({ block: 'nearest' }); }
  },
  dressSheet() {
    const L = heroLv(), b = this.sheet('내 선수', 'My Swimmer', `<label style="display:grid;gap:4px"><h3>이름</h3><input id="dName" maxlength="8" value="${esc(Store.d.name)}" placeholder="몽이" style="height:48px;padding:0 14px;border:3px solid var(--ink);border-radius:15px;font-size:20px;background:var(--foam);width:100%"></label><div><h3>강아지</h3><div class="pick" id="dPup"></div></div><div><h3>수영 모자</h3><div class="pick" id="dCap"></div></div><h3>실력</h3><div class="gain">${[...STROKE_IDS, 'dive'].map(id => { const s = STROKES[id] || DIVE, k = skillLv(id); return `<div><span>${s.ko}</span><div class="rope aqua" style="--k:${isOpen(s.lv) ? k.k : 0}"><i></i></div><em>${isOpen(s.lv) ? 'Lv.' + k.n : '잠김'}</em></div>`; }).join('')}</div>`, { onShut: () => { this.meBar(); if (this.cur === 'lobby') this.lobby(); } });
    this.picks($('dPup'), $('dCap'), true); $('dName').addEventListener('input', e => { Store.d.name = e.target.value.trim().slice(0, 8); Store.save(); });
  },
  wordSheet() {
    const W = Store.d.words, L = Object.keys(W).sort((a, b) => W[b].t - W[a].t), bad = L.filter(k => W[k].bad > W[k].ok || (W[k].bad && W[k].ok < 2)), good = L.filter(k => !bad.includes(k)), row = (k, c) => speakBtn(k, Quiz.mean(k, W[k].ko), (WordBook.by[k] || W[k]).e, c);
    this.sheet('낱말장', 'My Words', L.length ? `<h3>한 번 더 볼 말 ${bad.length}개 — 누르면 읽어 줘요</h3>${bad.length ? `<div class="words">${bad.slice(0, 60).map(k => row(k, 'bad')).join('')}</div>` : '<p class="none">틀린 말이 하나도 없어요. 대단해요!</p>'}${good.length ? `<h3>맞힌 말 ${good.length}개</h3><div class="words">${good.slice(0, 120).map(k => row(k)).join('')}</div>` : ''}` : '<p class="none">아직 비어 있어요. 수업에서 푼 낱말이 여기에 모여요.</p>');
  },
  mapSheet() {
    const i = Store.d.ch; this.sheet('이야기', 'The Story', STORY.map((s, k) => { const ok = k < i, now = k === i, seen = ok || Store.d.seen['b' + s.id]; return `<div class="it" style="box-shadow:none;${ok ? '' : 'opacity:.75'}"><span class="badge ${ok ? 'm1' : seen ? '' : 'lk'}">${k ? `<b style="font-size:24px">${k}</b>` : ic('book')}</span><div>${ok || seen || now ? esc(s.ko) : '???'}<small class="en">${ok || seen || now ? esc(s.en) : `Lv.${s.lv}`}</small></div>${seen ? `<button class="sq" data-r="${k}.before" aria-label="앞 이야기 보기">${ic('play')}</button>` : ''}${ok && s.after.length ? `<button class="sq" data-r="${k}.after" aria-label="뒷이야기 보기" style="background:var(--sun)">${ic('play')}</button>` : ''}</div>`; }).join('') + '<p class="none" style="padding:4px">흰 단추는 앞 이야기, 노란 단추는 뒷이야기예요.</p>').onclick = e => { const b = e.target.closest('[data-r]'); if (b) { const [k, p] = b.dataset.r.split('.'); Main.play(() => Main.tale(+k, p)); } };
  },
  switches() { return [['sfx', '효과음', ''], ['bgm', '배경 음악', ''], ['voice', '영어 읽어 주기', '끄면 듣기 문제가 나오지 않아요']].map(([k, t, s]) => `<button class="sw" role="switch" data-sw="${k}" aria-checked="${Store.d.set[k]}"><span>${t}${s ? `<small>${s}</small>` : ''}</span><i></i></button>`).join(''); },
  flip(e) { const b = e.target.closest('[data-sw]'); if (!b) return false; const k = b.dataset.sw, v = Store.d.set[k] = !Store.d.set[k]; b.setAttribute('aria-checked', v); Store.save(); if (k === 'open') this.stk = null; if (k === 'voice') { Voice.init(); if (!v) { Quiz.hearing = false; Voice.stop(); } } Snd.vol(); return true; },
  setSheet() {
    const b = this.sheet('설정', 'Settings', this.switches() + `<h3>영어 단계</h3><div class="stages" id="sStage"></div><button class="sw" role="switch" data-sw="open" aria-checked="${Store.d.set.open}"><span>모두 열기<small>레벨과 상관없이 모든 교실과 대회에 들어가요(어른용)</small></span><i></i></button><button class="btn warn wide" data-x>처음부터 다시 하기</button>`, { onShut: () => { if (this.cur === 'lobby') this.lobby(); } });
    this.stages($('sStage')); b.onclick = e => { if (this.flip(e)) return; if (e.target.closest('[data-x]')) this.sheet('정말 지울까요?', '', '<p class="none">이야기, 레벨, 메달, 낱말장이 모두 사라져요. 되돌릴 수 없어요.</p><div class="rowb"><button class="btn" data-n>아니요</button><button class="btn warn" data-y>모두 지우기</button></div>', { onShut: () => { if (this.cur === 'lobby') this.lobby(); } }).onclick = e2 => { if (e2.target.closest('[data-n]')) this.setSheet(); if (e2.target.closest('[data-y]')) { this.onShut = null; this.shut(true); Main.reset(); } }; };
  },
  pauseSheet() { this.sheet('잠깐 멈춤', 'Paused', `<button class="btn main big wide" data-r>${ic('play')}계속하기</button>${this.switches()}<button class="btn warn wide" data-q>${ic('home')}그만하고 나가기</button>`, { onShut: () => Main.resume() }).onclick = e => { if (this.flip(e)) return; if (e.target.closest('[data-r]')) this.shut(); if (e.target.closest('[data-q]')) { this.onShut = null; this.shut(true); Main.quit(); } }; },

  /* ---- 이야기 ---- */
  taleOn(S, i) { $('taleN').textContent = (i ? i + '장 ' : '') + S.ko; $('say').innerHTML = ''; this.show('tale'); },
  line(l) {
    const w = WHO[l[0]], narr = l[0] === 'say', ko = esc(fillName(l[2])), name = l[0] === 'me' ? myName() : w.ko, face = l[0] === 'me' ? myFace({ cap: null, happy: l[3] === 1 }) : l[0] === 'ref' || l[0] === 'otter' ? '' : FAMILY[l[0]] ? pupFace(PUPS[FAMILY[l[0]].pup], { happy: l[3] === 1 }) : '';
    const b = $('say'); b.className = 'panel say' + (narr ? ' narr' : ''); b.innerHTML = `${narr ? '' : `<span class="tagn" style="background:${w.col}">${face}${esc(name)}</span>`}${l[1] ? `<div class="e">${esc(l[1])}</div>` : ''}<div class="k">${ko}</div><span class="nx">${ic('next')}</span>`; b.style.animation = 'none'; void b.offsetWidth; b.style.animation = 'qin .22s';
    const A = $('ava'); A.classList.toggle('hide', View.ok || narr); if (!View.ok) A.innerHTML = l[0] === 'ref' ? '🐧' : l[0] === 'otter' ? '🦦' : face; this.tell((l[1] ? l[1] + ' ' : '') + fillName(l[2])); this.measure();
  },

  /* ---- 안내 카드 ---- */
  stage(html, cls = 'panel card') { const b = $('stageBox'); b.innerHTML = `<div class="${cls}">${html}</div>`; b.onclick = e => { const x = e.target.closest('[data-v]'); if (!x) return; if (x.dataset.v === 'quit') Main.quit(); else Main.tapV = x.dataset.v; }; this.show('stage'); return b; },
  lessonCard(id) { const s = STROKES[id], L = skillLv(id); this.stage(`<div class="res-h"><div><h2><span class="en">${s.en}</span>${s.ko} 교실</h2></div><span class="lvb">Lv.${L.n}</span><button class="sq" data-v="quit" aria-label="그만두기">${ic('close')}</button></div><p style="color:var(--ink2)">${s.fun}</p><div class="tips">${s.tips.map(t => `<button data-say="${esc(t[0])}">${ic('ear')}<span><b>${esc(t[0])}</b>${t[1]}</span></button>`).join('')}</div><button class="btn main big wide" data-v="go">출발!</button>`); },
  diveCard(run, story) { this.stage(`<div class="res-h"><div><h2><span class="en">${story ? 'Find the Whistle!' : 'Diving Class'}</span>${story ? '호루라기를 찾아라' : '잠수 교실'}</h2></div><span class="lvb">Lv.${skillLv('dive').n}</span><button class="sq" data-v="quit" aria-label="그만두기">${ic('close')}</button></div><div class="tips"><div>${ic('dive')}<span><b>Move</b>손가락으로 끌면 그쪽으로 헤엄쳐요 (자판은 화살표)</span></div><div>${ic('star')}<span><b>Spell</b>그림을 보고 글자 방울을 차례대로 모아요</span></div><div>${ic('drop')}<span><b>Breathe</b>숨이 모자라면 AIR 방울을 잡아요</span></div></div><button class="btn main big wide" data-v="go">잠수!</button>`); },
  meetCard(M, legs) { this.stage(`<div style="text-align:center;display:grid;gap:4px;position:relative"><span style="position:absolute;right:0;top:0"><button class="sq" data-v="quit" aria-label="그만두기">${ic('close')}</button></span><h2 style="padding:0 48px"><span class="en">${M.en}</span>${M.ko}</h2><p class="en" style="font-size:21px;color:var(--deep)">${M.dist} m ${legs.length > 1 ? 'Medley' : STROKES[legs[0]].en}</p><p style="color:var(--ink2)">${legs.length > 1 ? legs.map(s => STROKES[s].ko).join(' → ') : STROKES[legs[0]].ko} ${M.dist} 미터</p></div><button class="btn main big wide" data-v="go">선수 소개 보기</button><button class="btn wide" data-v="skip">바로 출발대로</button>`); },
  pickStroke(M) { const b = this.stage(`<div class="res-h"><div><h2>어떤 영법으로 나갈까요?</h2></div><button class="sq" data-v="quit" aria-label="그만두기">${ic('close')}</button></div><p style="color:var(--ink2)">${M.ko} ${M.dist} m</p>${this.strokeChips(M.id, this.stk || this.topStroke())}<button class="btn main big wide" data-v="go">이걸로 할래요</button>`), f = b.onclick; b.onclick = e => { const s = e.target.closest('[data-s]'); if (s) { this.stk = s.dataset.s; this.pickStroke(M); } else f(e); }; },
  rival(s, k, n) { const c = COUNTRY[s.c], p = PUPS[s.who.pup]; this.stage(`<div class="riv">${pupFace(p, { happy: true })}<div><b>${esc(s.en)}</b> <span style="font-size:19px">${esc(s.name)}</span><small><img src="${Flags.url(s.c)}" alt="">${c ? c.en.replace(/^the /, 'the ') : ''} · ${p.ko}</small><p>“${esc(s.who.hi)}”</p><small>${esc(s.who.hiKo)}</small></div></div><div class="rowb"><button class="btn" data-v="skip">그만 볼래요</button><button class="btn main" data-v="next">다음 ${k}/${n}</button></div>`); if (k > 1) this.turn--; /* 「다음」은 빨리 눌러 넘길 수 있게 */ },
  goBtn(on) { this.goOn = true; if (!on) { this.stage('<button class="gobtn" data-v="go"><span>Wait…<small style="display:block">삐 소리가 나면 눌러요!</small></span></button>', ''); } else { const b = $('stageBox').querySelector('.gobtn'); if (b) { b.classList.add('on'); b.innerHTML = 'GO!'; } } },

  /* ---- 경기 계기판 ---- */
  race(r) {
    const meet = r.kind === 'meet'; this.last = {}; this.q = null; $('qbox').innerHTML = ''; $('news').innerHTML = ''; $('blots').innerHTML = ''; this.bubOff(); $('acts').classList.toggle('hide', !meet); $('sign').classList.toggle('hide', !meet); $('combo').classList.add('hide');
    const R = $('rank'); R.classList.toggle('hide', !meet); R.textContent = ''; $('track').innerHTML = `<div class="rope aqua" style="--k:0"><i></i></div>` + r.sw.map(s => s.me ? '' : `<span class="dot" style="background:${(View.ok && View.act[s.i] ? View.act[s.i].col : CAPS[(s.i + 1) % 8][1])}"></span>`).join('') + `<span class="dot me">${myFace({ gog: true })}</span>`;
    this.dots = [...$('track').querySelectorAll('.dot')]; this.dots.unshift(this.dots.pop()); this.fill = $('track').querySelector('.rope'); this.acts(r); this.show('hud'); this.trackW = $('track').clientWidth - 34;
  },
  set(k, v, f) { if (this.last[k] !== v) { this.last[k] = v; f(v); } },
  raceTick(r) {
    const m = r.me, meet = r.kind === 'meet', W = this.trackW; r.sw.forEach((s, i) => { const d = this.dots[i], x = Math.round(clamp(s.d / r.dist, 0, 1) * W) + 17; if (d && d._x !== x) { d._x = x; d.style.transform = `translateX(${x}px)`; } }); this.fill.style.setProperty('--k', clamp(m.d / r.dist, 0, 1).toFixed(3));
    this.set('rank', m.rank, v => { if (!meet) return; const R = $('rank'); R.textContent = ORD[v] || ''; R.classList.remove('hot'); void R.offsetWidth; R.classList.add('hot'); }); this.set('left', Math.max(0, Math.ceil(r.dist - m.d)), v => { $('left').innerHTML = `${meet || r.legs.length > 1 ? '' : STROKES[m.stroke].ko + ' '}<b>${v} m</b>`; });
    this.set('gulp', m.gulp, v => { const G = $('gulps'); G.innerHTML = [0, 1, 2].map(i => `<span class="${i < v ? 'on' : ''}">${ic('drop')}</span>`).join(''); G.classList.toggle('full', v >= 2); G.setAttribute('aria-label', `물 먹은 횟수 ${v}/3`); }); this.set('combo', m.combo, v => { const C = $('combo'); C.classList.toggle('hide', v < 2); C.innerHTML = `<b>${v}</b> 연속`; });
    if (meet) {
      this.set('sign', r.ref.go + '|' + r.ref.warn, () => { const S = $('sign'); S.textContent = r.ref.go ? 'GO' : 'STOP'; S.className = 'sign' + (r.ref.go ? '' : ' stop') + (r.ref.warn ? ' soon' : ''); for (const b of $('acts').querySelectorAll('.atk')) b.classList.toggle('no', !r.ref.go); }); this.set('items', m.items.join(), () => this.acts(r)); const b = this.diveB; if (b) { b.style.setProperty('--k', m.air.toFixed(2)); this.set('dv', m.dive > 0, v => { b.classList.toggle('on', v); b.querySelector('span').firstChild.textContent = v ? '올라가기' : '잠수'; }); }
      const inc = m.incoming > 0 ? (r.fly.find(f => f.to === m) || {}).k : ''; this.set('inc', inc || '', k => { const old = $('qbox').querySelector('.warnbar'); if (old) old.remove(); if (k) $('qbox').insertAdjacentHTML('beforeend', `<div class="warnbar">${ART[k]}${ITEMS[k].ko}! 맞히거나 잠수해요</div>`); });
    }
    this.set('ink', m.ink > 0, v => { if (!v) for (const s of $('blots').children) s.classList.add('off'); }); if (this.bub) { const p = View.screen('coach', 1.55), F = this.free; const e = this.bub.e; e.style.left = clamp(p && p.on ? p.x : F.w * .7, 90, F.w - 90) + 'px'; e.style.top = clamp(p && p.on ? p.y : F.y + 90, F.y + 74, F.y + F.h - 10) + 'px'; }
  },
  acts(r) {
    const A = $('acts'), m = r.me; if (r.kind !== 'meet') { A.innerHTML = ''; this.diveB = null; return; } const n0 = this.nIt || 0;
    A.innerHTML = [0, 1].map(i => { const k = m.items[i]; return k ? `<button class="slot ${ITEMS[k].atk ? 'atk' : ''} ${ITEMS[k].atk && !r.ref.go ? 'no' : ''} ${i >= n0 ? 'new' : ''}" data-i="${i}">${ART[k]}<span><b class="en">${ITEMS[k].en}</b><small>${ITEMS[k].ko}</small></span></button>` : `<span class="slot none" aria-hidden="true">${ic('star')}</span>`; }).join('') + `<button class="slot dive" data-d ${m.diveLv ? '' : 'disabled'} style="padding-left:12px"><span>잠수<small class="en">${m.diveLv ? 'Dive' : '교실에서 배워요'}</small></span>${ic('dive')}</button>`;
    this.nIt = m.items.length; this.diveB = A.querySelector('.dive'); this.last.dv = undefined; A.onclick = e => { const s = e.target.closest('[data-i]'); if (s) Main.item(+s.dataset.i); else if (e.target.closest('[data-d]')) Main.dive(); };
  },

  /* ---- 문제 카드 ---- */
  body(q) {
    let h = ''; if (q.flag) h += `<img class="q-flag" src="${Flags.url(q.flag)}" alt="국기">`; if (q.color) h += capSvg(q.color); if (q.count) h += `<div class="q-count">${`<span>${q.emo}</span>`.repeat(q.count)}</div>`; else if (q.emo) h += `<div class="q-emo">${q.emo}</div>`;
    if (q.ear) h += `<button class="q-ear" id="qEar">${ic('ear')}다시 듣기</button><div class="q-txt hide" id="qShow"></div>`;
    if (q.txt) h += q.letters ? `<div class="lets${q.txt.length > 7 ? ' many' : ''}">${[...q.txt].map(c => c === '_' ? '<span class="gap">?</span>' : `<span>${esc(c)}</span>`).join('')}</div>` : `<div class="q-txt${q.kor ? ' ko' : ''}${q.long ? ' long' : ''}${q.bubble ? ' bub' : ''}">${esc(q.txt).replace('___', '<span class="gap"></span>')}</div>`;
    if (q.sub) h += `<div class="q-sub">${esc(q.sub)}</div>`; return h;
  },
  // 문제를 띄우고 답을 기다린다. 돌려주는 값: { i, sec, raw } (시간이 다 되면 i = -1), 경기가 끝나면 null
  ask(q, prog) {
    return new Promise(ok => {
      const n = q.opts.length, lab = q.item ? '아이템 문제' : q.rescue ? '구조 문제' : prog || ''; const long = !!q.longOpt, cls = `opts n${n}${q.pics ? ' pics' : ''}${long ? ' long' : ''}`;
      $('qbox').innerHTML = `<div class="panel q${q.item ? ' item' : ''}${q.rescue ? ' rescue' : ''}" id="qc"><div class="q-head">${lab ? `<span class="lab">${lab}</span>` : ''}<b>${esc(q.rescue ? '맞히면 물 위로 올라가요! ' + q.head : q.head)}</b>${q.say && !q.ear && Quiz.hearing ? `<button class="sq" id="qSay" aria-label="영어로 듣기" style="width:40px;height:34px;border-width:2.5px;box-shadow:none">${ic('ear')}</button>` : ''}</div><div class="q-time" id="qTime"><i></i></div><div class="q-body">${this.body(q)}</div><div class="${cls}">${q.opts.map((o, i) => `<button class="opt${q.korOpt ? ' ko' : ''}" data-i="${i}"><kbd>${i + 1}</kbd>${o.e ? `<span class="e">${o.e}</span>` : ''}${o.t ? `<span>${esc(o.t)}</span>` : ''}</button>`).join('')}</div></div>`;
      const len = (q.long || q.ear || q.bubble || q.count ? (q.say || q.txt || '').length + (long ? q.opts.reduce((a, o) => a + (o.t || '').length, 0) * .5 : 0) : 4); this.q = { q, t: 0, ok, done: false, grace: clamp(len * .07, .4, 5.5) + (q.count ? q.count * .25 : 0) }; $('qc').querySelector('.opts').onclick = e => { const b = e.target.closest('.opt'); if (b) this.answer(+b.dataset.i); };
      for (const id of ['qEar', 'qSay']) if ($(id)) $(id).onclick = () => this.sayQ(); this.last.inc = undefined; this.tell(q.head + ' ' + (q.ear ? '' : q.txt || '')); this.sayQ(true);
    });
  },
  sayQ(first) { const c = this.q; if (!c || !c.q.say) return; const q = c.q, E = $('qEar'); if (E) E.classList.add('talk'); Voice.say(q.say, { rate: first ? .84 : .7, end: () => { if (E) E.classList.remove('talk'); }, fail: () => { if (E) E.classList.remove('talk'); if (q.ear && this.q === c) this.showEar(q); } }); },
  // 소리가 안 나오는 기기: 듣기 문제를 글자나 그림으로 보여 준다
  showEar(q) { const s = $('qShow'); if (!s) return; s.classList.remove('hide'); if (q.pics) s.textContent = q.say; else { s.textContent = q.ex.e || q.ex.ko; if (q.ex.e) s.style.font = '64px/1 var(--emo)'; } },
  tickQ(dt) { const c = this.q; if (!c || c.done) return; c.t += dt; const u = Math.max(0, c.t - c.grace), T = $('qTime'); if (T) { T.firstChild.style.transform = `scaleX(${clamp(1 - u / TUNE.limit, 0, 1).toFixed(3)})`; T.className = 'q-time' + (u > TUNE.good[0] ? ' s' : u > TUNE.fast[0] ? ' g' : ''); } if (u > TUNE.limit) this.answer(-1); },
  answer(i) { const c = this.q; if (!c || c.done || i >= c.q.opts.length || Main.hold) return; c.done = true; c.ok({ i, raw: c.t, sec: c.t < TUNE.hasty[0] ? c.t : Math.max(TUNE.hasty[0], c.t - c.grace) }); },
  mark(q, i, title) {
    const box = $('qc'); if (!box) return; const ok = i === q.a, O = box.querySelectorAll('.opt'); box.querySelector('.opts').classList.add('done'); if (O[q.a]) O[q.a].classList.add('yes'); if (!ok && O[i]) O[i].classList.add('no'); const en = q.ex.en, right = q.opts[q.a].t || en;
    box.insertAdjacentHTML('beforeend', `<div class="fb ${ok ? 'ok' : 'bad'}${(en.length > 46 ? right : en).length + (q.ex.ko || '').length > 34 ? ' tiny' : ''}"><b>${esc(title)}</b>${q.ex.e ? `<span class="e">${q.ex.e}</span>` : ''}<span>${q.ex.ko && q.ex.ko.startsWith(en) ? '' : `<span class="en">${esc(en.length > 46 ? right : en)}</span> `}${esc(q.ex.ko || '')}</span></div>`); this.tell((ok ? '맞았어요. ' : '틀렸어요. ') + en + ' ' + (q.ex.ko || ''));
  },
  closeQ() { const c = this.q; this.q = null; $('qbox').innerHTML = ''; if (c && !c.done) { c.done = true; c.ok(null); } },

  /* ---- 뜨는 것들 ---- */
  pop(t, cls = '', sub, dy = 0, at = 'me') { const p = View.screen(at, 1.1), F = this.free, e = document.createElement('div'); e.className = 'pop ' + cls; e.innerHTML = esc(t) + (sub ? `<small>${esc(sub)}</small>` : ''); e.style.left = clamp(p && p.on ? p.x : F.w / 2, 110, F.w - 110) + 'px'; e.style.top = clamp((p && p.on ? p.y : F.y + F.h * .4) + dy, F.y + 40, F.y + F.h - 30) + 'px'; $('fx').appendChild(e); setTimeout(() => e.remove(), 1500); },
  news(html, cls = '') { const N = $('news'), e = document.createElement('div'); e.className = cls; e.innerHTML = html; N.appendChild(e); while (N.children.length > 2) N.firstChild.remove(); setTimeout(() => e.remove(), 2600); },
  coach(en, ko, sec = 2.8) { this.bubOff(); const e = document.createElement('div'); e.className = 'bub3'; e.innerHTML = `<b>${esc(en)}</b>${esc(ko)}`; e.style.left = '-400px'; $('fx').appendChild(e); this.bub = { e, t: sec }; View.talk = Math.min(sec, 1.8); },
  bubOff() { if (this.bub) { this.bub.e.remove(); this.bub = null; } },
  big(t, sub) { this.bigOff(); const e = document.createElement('div'); e.className = 'big3'; e.id = 'big3'; e.innerHTML = esc(t) + (sub ? `<small>${esc(sub)}</small>` : ''); e.style.top = this.free.y + this.free.h * (this.cur === 'hud' ? .20 : .07) + 'px'; e.style.right = innerWidth - this.free.w + 'px'; e.style.fontSize = Math.min(84, this.free.w * .92 / (Math.max(5, t.length) * .56)) + 'px'; $('fx').appendChild(e); },
  bigOff() { const e = $('big3'); if (e) e.remove(); },
  foul(red, why) { const f = FOULS[why]; $('cut').innerHTML = `<div class="foul ${red ? 'red' : ''}"><i></i><p><b>${red ? 'Red Card!' : 'Yellow Card!'}</b>${esc(f[0])}<br><span class="en">${esc(f[1])}</span></p></div>`; setTimeout(() => { $('cut').innerHTML = ''; }, 2100); },
  // 먹물 자국: 손으로 누르면 지워진다
  blots(n = 6) { const B = $('blots'), d = $('hud').querySelector('.dock').getBoundingClientRect(); let h = ''; for (let i = 0; i < n; i++) { const w = 130 + Math.random() * 110, x = d.left + (i + .5) / n * d.width - w / 2 + (Math.random() - .5) * 40, y = d.top + d.height * .22 + Math.random() * d.height * .62 - w / 2; h += `<svg viewBox="0 0 100 100" style="left:${x}px;top:${y}px;width:${w}px;height:${w}px;transform:rotate(${Math.random() * 360}deg)"><path d="M50 14c9 0 11 9 19 7 9-2 15 4 13 12-2 7 9 10 9 19s-11 9-10 18c1 8-7 14-15 11-8-2-9 9-18 9s-9-11-17-9c-9 3-16-4-14-12 2-9-9-9-9-18s11-11 9-19c-2-7 5-13 12-10 8 2 11-8 21-8z" fill="#3a1a5c"/><circle cx="12" cy="16" r="6" fill="#3a1a5c"/><circle cx="88" cy="84" r="5" fill="#3a1a5c"/><circle cx="40" cy="38" r="6" fill="#7b4fb0"/></svg>`; } B.innerHTML = h; B.onclick = e => { const s = e.target.closest('svg'); if (s) { s.classList.add('off'); Snd.tap(); } }; },
  tick(dt) { this.tickQ(dt); if (this.bub && (this.bub.t -= dt) <= 0) this.bubOff(); },

  /* ---- 바다 계기판 ---- */
  sea(run) { this.last = {}; this.show('sea'); this.seaTick(run); this.measure(); },
  seaTick(run) {
    const w = run.word, got = run.state === 'end' ? w.en.length : run.got, easy = run.tier <= 2, hint = easy || run.idle > 8; this.set('w', run.wi + '|' + got + '|' + hint, () => { $('dvWord').innerHTML = `<span class="e">${w.e}</span><div><div class="lets">${[...w.en].map((c, i) => `<span class="${i < got ? 'on' : i === got ? 'now' : 'g'}">${i < got || easy || (i === got && hint) ? c : '·'}</span>`).join('')}</div><small>${esc(w.ko)} (${Math.min(run.wi + 1, run.words.length)}/${run.words.length})</small></div>`; });
    const A = $('dvAir'); A.querySelector('.rope').style.setProperty('--k', run.air.toFixed(3)); this.set('low', run.air < .25 && run.state === 'play', v => A.classList.toggle('low', v));
  },

  /* ---- 결과 ---- */
  stars(n) { return `<div class="stars" role="img" aria-label="별 ${n}개">${[1, 2, 3].map(i => `<span class="${i <= n ? 'on' : ''}">${ic('star')}</span>`).join('')}</div>`; },
  gains(g) { const bar = (n, a, b, add, cls) => `<div><span>${n}</span><div class="rope ${cls}" style="--k:${b.n > a.n ? 0 : a.k}" data-k="${b.k}"><i></i></div><em>+${add}</em></div>`; return `<div class="gain">${bar(`선수 Lv.${g.b.n}`, g.a, g.b, g.xp, '')}${g.sk.slice(0, 1).map(s => bar(`${(STROKES[s.id] || DIVE).ko} Lv.${s.b.n}`, s.a, s.b, s.add, 'aqua')).join('')}</div>`; },
  grow() { setTimeout(() => { for (const r of $('stageBox').querySelectorAll('[data-k]')) r.style.setProperty('--k', r.dataset.k); }, 350); },
  bean(kind) { const b = pick(BEAN_SAYS[kind]); return { html: `<div class="cheer">${pupFace(PUPS.bean, { cap: '#ff5a4e', happy: kind === 'win' || kind > 1 })}<p><b>${esc(b[0])}</b>${esc(b[1])}</p></div>`, en: b[0] }; },
  wordChips(L) { if (!L.length) return ''; const seen = new Set(), U = L.filter(x => !seen.has(x.ex.en) && seen.add(x.ex.en)); return `<h3>오늘 만난 영어 — 누르면 읽어 줘요</h3><div class="words">${U.sort((a, b) => a.ok - b.ok).slice(0, 12).map(x => speakBtn(x.ex.en.replace(' ↔ ', ', ').replace(' — ', ' '), Quiz.mean(x.ex.en, x.ex.ko), x.ex.e, x.ok ? '' : 'bad')).join('')}</div>`; },
  resLesson(o) { const B = this.bean(o.stars); this.stage(`<div class="res-h"><div>${this.stars(o.stars)}<h2>${o.title}</h2></div><div class="stamp">PASS<small>통과</small></div></div>${B.html}<div class="stats">${o.stats.map(s => `<div><b>${s[1]}</b>${s[0]}</div>`).join('')}</div>${this.gains(o.gain)}<div class="rowb"><button class="btn" data-v="again">${ic('again')}한 번 더</button><button class="btn main" data-v="next">계속</button></div>${this.wordChips(o.words)}`); this.grow(); return B.en; },
  resMeet(o) {
    const B = this.bean(o.rank === 1 ? 'win' : o.out || (o.pass ? 2 : 'lose')), head = o.out ? '<div><h2><span class="en">Red Card!</span>퇴장당했어요</h2></div>' : `${o.rank <= 3 ? medalSvg(o.rank) : ''}<div><h2><span class="en">${ORD[o.rank]} place!</span>${o.rank === 1 ? '금메달!' : o.rank === 2 ? '은메달!' : o.rank === 3 ? '동메달!' : `${o.rank}등으로 들어왔어요`}</h2>${o.newBest ? '<span class="lvb" style="background:var(--ok)">내 최고 기록!</span>' : ''}</div>`;
    this.stage(`<div class="res-h">${head}</div>${B.html}<div class="table">${o.rows.map(r => `<div class="${r.s.me ? 'me' : ''}"><b>${r.rank || '-'}</b><img src="${Flags.url(r.s.c)}" alt=""><span style="font-family:var(--ko);font-weight:400">${esc(r.s.me ? myName() : r.s.name)}</span><span>${r.out ? '퇴장' : fmtSec(r.time)}</span></div>`).join('')}</div><div class="stats">${o.stats.map(s => `<div><b>${s[1]}</b>${s[0]}</div>`).join('')}</div>${this.gains(o.gain)}<div class="rowb"><button class="btn${o.on ? '' : ' main'}" data-v="again">${ic('again')}다시 도전</button><button class="btn${o.on ? ' main' : ''}" data-v="next">${o.on ? '계속' : '나가기'}</button></div>${this.wordChips(o.words)}`); this.grow(); return B.en;
  },
  levelUp(a, b) {
    const L = []; for (let n = a + 1; n <= b; n++) { for (const id of STROKE_IDS) if (STROKES[id].lv === n) L.push(`${STROKES[id].ko} 교실이 열렸어요`); if (DIVE.lv === n) L.push('잠수 교실이 열렸어요'); for (const m of MEETS) if (m.lv === n) L.push(`${m.ko}에 나갈 수 있어요`); for (const c of CAPS) if (c[3] === n) L.push(`새 수영 모자 ${c[0]}`); for (const t of TITLES) if (t[0] === n) L.push(`새 별명 「${t[1]}」`); }
    this.stage(`<div class="lvup" style="display:grid;gap:8px"><h2>Level Up!</h2><div class="n">Lv.${b}</div>${L.length ? `<ul>${L.map(x => `<li>${x}</li>`).join('')}</ul>` : '<p>수영이 조금 더 늘었어요!</p>'}</div><button class="btn main big wide" data-v="next">좋아요!</button>`);
  },
  skillUp(id, n) { const s = STROKES[id] || DIVE; this.stage(`<div class="lvup" style="display:grid;gap:8px"><h2>${s.ko} 실력이 늘었어요!</h2><div class="n">Lv.${n}</div><ul>${(id === 'dive' ? ['숨을 더 오래 참을 수 있어요', n === 2 ? '대회에서 잠수로 공격을 피할 수 있어요' : ''] : [n === 3 && id === 'free' ? '오리 튜브 졸업! 이제 혼자 헤엄쳐요' : '더 빨라졌어요', n >= 10 ? '자세가 국가대표 같아요' : n >= 6 ? '팔다리가 쭉쭉 뻗어요' : '첨벙거림이 줄었어요']).filter(Boolean).map(x => `<li>${x}</li>`).join('')}</ul></div><button class="btn main big wide" data-v="next">좋아요!</button>`); },
  chapterEnd(S, i, g) { const N = STORY[i + 1]; this.stage(`<div class="lvup" style="display:grid;gap:8px">${i ? `<span class="n" style="font-size:42px">${i}장 끝!</span>` : ''}<h2>${esc(S.ko)}</h2>${g ? `<p class="lvb" style="background:var(--ok)">+${g.xp} XP</p>` : ''}${N ? `<ul><li>다음 이야기: <b style="font-weight:400">${esc(N.ko)}</b>${N.lv > heroLv().n && !Store.d.set.open ? ` (Lv.${N.lv} 부터)` : ''}</li></ul>` : '<ul><li>모든 이야기를 마쳤어요. 이제 진짜 세계 챔피언!</li></ul>'}</div>${N ? `<div class="rowb"><button class="btn" data-v="home">${ic('home')}수영장으로</button>${N.lv <= heroLv().n || Store.d.set.open ? '<button class="btn main" data-v="next">다음 이야기</button>' : ''}</div>` : '<button class="btn main big wide" data-v="home">수영장으로</button>'}`); }
};
