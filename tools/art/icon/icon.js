// 앱 아이콘: 게임의 하늘·바다·핍을 그대로 큰 화면으로 찍어 icon-512.png, icon-192.png, icon-maskable-512.png 를 만든다(먼저 묶기를 해 둔다)
// node tools/art/icon/icon.js [나올 폴더]
const K = require('../../../tests/kit.js'), fs = require('fs'), path = require('path'), OUT = process.argv[2] || path.join(__dirname, '../../..');
// 카메라: 거리 d, 높이 cy, 보는 높이 ly, 화각 fov. sp: 찍기 몇 장면 전에 물이 튀는지
const SHOT = { any: { d: 3.15, cy: 1.3, ly: .82, fov: 33, pose: 'float', sp: 9, fr: 60, ry: .2 }, maskable: { d: 4.35, cy: 1.35, ly: .74, fov: 33, pose: 'float', sp: 9, fr: 60, ry: .2 } };
(async () => {
  const k = await K.open(), p = await k.page({ w: 640, h: 640, k: 2, touch: false, save: K.save({ set: { music: .7, voice: 1, sfx: .85, slow: 0, tier: 3, lvl: 0 }, stars: { '1-1': [3, 2, 1] }, hero: 'pip' }) }); await K.settle(p, "Object.keys(SE.w.friends.data).length >= 7"); await K.sleep(800);
  for (const [n, o] of Object.entries(SHOT)) {
    const L = await p.evaluate(async ([o, S]) => {
      const w = SE.w, E = w.eng, z = -30; SE.sim(.5); w.friends.clear(); for (const c of SE.scene.L) if (c.a) c.a.root.visible = false; SE.scene.dock.visible = w.track.g.visible = w.track.pool.visible = false; w.water.half(60); const f = w.friends.make({ c: 'pip', ride: 'ring', pose: o.pose, mood: 'happy', sc: 1.3 }, 0, z); f.ry = o.ry;
      for (let i = 0; i < o.fr; i++) { f.a.blink = f.a.lookT = 99; f.a.lookTo.set(0, 0, 0); SE.sim(1 / 30); if (i === o.fr - o.sp) { w.bits.splash(0, z - .7, 60, 1.6); w.water.poke(0, z - .5, .8, .16, 1); } }
      const c = E.cam; c.fov = o.fov; c.updateProjectionMatrix(); c.position.set(0, o.cy, z + o.d); c.lookAt(0, o.ly, z); E.focus.set(0, 0, z); E.render(1 / 60); const src = await createImageBitmap(E.r.domElement);
      return S.map(s => { const a = document.createElement('canvas'); a.width = a.height = s; const g = a.getContext('2d'); g.imageSmoothingQuality = 'high'; g.filter = 'saturate(1.14) contrast(1.05)'; g.drawImage(src, 0, 0, s, s); return a.toDataURL('image/png'); });
    }, [o, n === 'any' ? [512, 192] : [512]]);
    L.forEach((d, i) => fs.writeFileSync(path.join(OUT, n === 'any' ? `icon-${[512, 192][i]}.png` : 'icon-maskable-512.png'), Buffer.from(d.split(',')[1], 'base64')));
  }
  await k.end();
})().catch(e => { console.error(e); process.exit(1); });
