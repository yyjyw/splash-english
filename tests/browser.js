// play_check.js 와 layout_check.js 가 함께 쓰는 것: 작은 웹서버와 게임 화면 열기
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', '..'), TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
exports.serve = () => new Promise(ok => { const s = http.createServer((q, r) => { let p = decodeURI(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; fs.readFile(path.join(root, p), (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' }); r.end(e ? '' : d); }); }).listen(0, () => ok(s)); });
exports.launch = () => chromium.launch({ args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-angle=swiftshader', '--autoplay-policy=no-user-gesture-required'] });
// o: { w, h, touch, store 저장값, init 먼저 실행할 코드 }. 돌려준 페이지의 errs 에 오류가 쌓인다
exports.open = async (b, s, o) => {
  const touch = o.touch !== false, cx = await b.newContext({ viewport: { width: o.w, height: o.h }, hasTouch: touch, isMobile: touch }), p = await cx.newPage(); p.errs = [];
  p.on('console', m => { const t = m.text(); if ((m.type() === 'error' || m.type() === 'warning') && !/GPU stall|GL Driver|swiftshader|ERR_CERT|Failed to load resource|deprecated with r150|Creating WebGL|Error creating WebGL/i.test(t)) p.errs.push(t.slice(0, 200)); }); p.on('pageerror', e => p.errs.push(e.message));
  await cx.addInitScript((o.init || '') + (o.store ? `try { if (!localStorage.getItem('swimEnglish.v1')) localStorage.setItem('swimEnglish.v1', ${JSON.stringify(JSON.stringify(o.store))}); } catch (e) {}` : ''));
  await p.goto(`http://127.0.0.1:${s.address().port}/swim/`); await p.waitForFunction('!document.getElementById("btnStart").disabled', null, { timeout: 30000 }); return p;
};
