import * as T from 'three';
import { Engine, U } from './gfx/engine.js';
import { Water, wavesArray } from './gfx/water.js';
import { Bits } from './gfx/splash.js';
import { Actor, loadCast, tex } from './cast/actor.js';
import { straight, sky, LANE, HALF } from './world/pool.js';
import { loadThings, thing, G as TG } from './world/things.js';
import { W as WU, loadPiece, piece, detailArray } from './world/static.js';
const P = new URLSearchParams(location.search), num = (k, d) => P.has(k) ? +P.get(k) : d;
const img = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
(async () => {
  const E = new Engine(document.getElementById('c')); E.adapt = false; E.setTier(num('tier', 3)); E.size(innerWidth, innerHeight);
  const foam = await tex('assets/tex/foam.webp'); foam.wrapS = foam.wrapT = T.RepeatWrapping; foam.minFilter = T.LinearMipmapLinearFilter; foam.generateMipmaps = true; foam.needsUpdate = true; U.uFoam.value = foam;
  const W = new Water(E); W.uni.uWaves.value = wavesArray(await img('assets/tex/waves.webp')); W.half(HALF); WU.uDetail.value = detailArray(await img('assets/tex/detail.webp')); const B = new Bits(E); const SK = sky(); E.scene.add(SK, straight()); try { const c = await new T.TextureLoader().loadAsync('assets/tex/sky.webp'); c.wrapS = T.MirroredRepeatWrapping; c.colorSpace = T.NoColorSpace; c.minFilter = T.LinearMipmapLinearFilter; SK.material.uniforms.uCl.value = c; SK.material.uniforms.uClOn.value = 1; } catch (e) {}
  if (P.get('w')) for (const [i, n] of P.get('w').split(',').entries()) for (const g of ['l', 'r']) { if (n[0] === 'x') continue; try { const m = piece(await loadPiece(n + '_' + g)); m.position.z = 8 - i * 40; E.scene.add(m); } catch (e) { console.warn(e.message); } }
  if (P.get('x')) for (const [i, n] of P.get('x').split(',').entries()) if (n !== '-') { const m = piece(await loadPiece('x_' + n)); m.position.z = -18 - i * 40; E.scene.add(m); }
  if (P.has('things')) { await loadThings(); const ks = P.get('things') ? P.get('things').split(',') : Object.keys(TG), c = num('cols', 8); ks.forEach((k, i) => { const m = thing(k, { bubble: k === 'bubble', two: k === 'wing' }); m.position.set((i % c - (c - 1) / 2) * num('gap', 1.7), 3.6 - Math.floor(i / c) * num('gap', 1.7), -1); m.rotation.y = num('ty', .5); if (['finish', 'podium', 'hurdle'].includes(k)) m.scale.setScalar(.3); E.scene.add(m); }); }
  const names = (P.get('cast') || 'pip').split(','), A = []; for (const [i, n] of names.entries()) { const a = new Actor(n, await loadCast(n)); a.root.position.set((i - (names.length - 1) / 2) * LANE, 0, 0); E.scene.add(a.root); A.push(a); }
  const mv = P.get('move') || 'free', wet = !['idle', 'talk', 'wave', 'cheer', 'proud', 'point', 'think', 'sad', 'crouch', 'sit', 'whistle', 'card'].includes(mv), sp = wet ? num('v', 6) : 0; for (const a of A) { a.play(mv, num('rate', 7), .01); a.mood(P.get('face') || 'normal'); a.swimTo = a.swim = wet ? 1 : 0; a.wantGog(wet ? 'on' : 'up'); a.flip = mv === 'back' ? 1 : 0; a.root.rotation.y = num('ry', 0) * Math.PI / 180; }
  window.sim = (sec, dt = 1 / 30) => { for (let t = 0; t < sec; t += dt) step(dt, t + dt >= sec); }; let z = 0;
  const step = (dt, draw) => { z -= sp * dt; for (const [i, a] of A.entries()) { const x = a.root.position.x; a.root.position.z = z - i * .4; a.root.position.y = wet ? W.height(x, z) + .02 * a.size + num('y', 0) : num('y', .3); a.update(dt); if (wet && num('y', 0) > -.5) { const s = Math.sin(a.t), p = a.root.position; for (const g of [1, -1]) if ((g > 0 ? s : -s) > .25 && Math.cos(a.t) * g > 0) { W.poke(x - g * .42, p.z - .75, .16, -.045, .30); } W.poke(x, p.z + .30, .30, .028, .10); W.poke(x + (Math.random() - .5) * .3, p.z + .75, .22, .05, .40); if (Math.random() < .5) B.splash(x + (Math.random() - .5) * .3, p.z + .72, 2, .55, .03, -sp * .6); if (Math.abs(s) > .3 && Math.abs(s) < .5) B.splash(x - Math.sign(s) * .42, p.z - .75, 4, .62, .02, -sp * .7); } }
    E.focus.set(0, 0, z); const c = E.cam; c.fov = num('fov', 62); c.updateProjectionMatrix(); c.position.set(num('cx', 0), num('cy', 2.6), z + num('cz', 4.6)); c.lookAt(num('lx', 0), num('ly', .2), z + num('lz', -3)); if (draw) E.render(dt); else { U.uTime.value += dt; for (const f of E.pre) f(dt, E.r); } };
  sim(num('sec', 2)); window.ready = true;
})().catch(e => { console.error(e); window.ready = 'error ' + e.message; });
