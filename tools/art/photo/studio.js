// 사진관: 등장인물 얼굴·물건 그림을 게임과 같은 빛으로 찍는다(검은 바탕·흰 바탕 두 장 → 투명 그림)
// 묶기: esbuild tools/art/photo/studio.js --bundle --minify --format=iife --outfile=build/photo.js
import * as T from 'three';
import { Engine, U } from '../../../src/gfx/engine.js';
import { Actor, loadCast, tex } from '../../../src/cast/actor.js';
import { loadThings, thing } from '../../../src/world/things.js';
const P = new URLSearchParams(location.search), num = (k, d) => P.has(k) ? +P.get(k) : d;
(async () => {
  const E = new Engine(document.getElementById('c')); E.adapt = false; E.setTier(3); E.size(innerWidth, innerHeight); U.uFoam.value = await tex('assets/tex/foam.webp'); U.uCausAmt.value = 0; U.uFogK.value = 0; U.uBend.value.set(0, 0); await loadThings();
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); const bg = new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { c: { value: 0 } }, vertexShader: 'void main(){ gl_Position = vec4(position.xy, .9999, 1.); }', fragmentShader: 'uniform float c; void main(){ gl_FragColor = vec4(vec3(c), 1.); }' }), q = new T.Mesh(g, bg); q.frustumCulled = false; q.renderOrder = -1000; E.scene.add(q); E.end.u.uBloom.value = 0; E.end.m.fragmentShader = E.end.m.fragmentShader.replace(/c \*= 1\. - \.22[^;]*;/, ''); E.end.m.needsUpdate = true;
  let cur = null; window.shoot = async o => {
    if (cur) E.scene.remove(cur); let a = null; if (o.cast) { a = new Actor(o.cast, await loadCast(o.cast)); a.swim = a.swimTo = 0; a.play(o.pose || 'idle', 4, .01); a.t = o.t ?? 1.2; a.mood(o.face || 'normal'); a.wantGog(o.gog || 'up'); a.root.rotation.y = Math.PI + (o.ry || 0); a.blink = 99; a.lookT = 99; a.lookTo.set(o.lx || 0, o.ly || 0, 0); if (o.say) a.talk = 9; for (let i = 0; i < 40; i++) { a.t = o.t ?? 1.2; a.rate = 0; a.update(1 / 30); a.blink = 99; a.lookT = 99; a.lk.set(0, 0, 0); } cur = a.root; } else { cur = new T.Group(); const m = thing(o.thing, { two: true }); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); cur.add(m); }
    E.scene.add(cur); const s = a ? a.size : 1, c = E.cam; c.fov = o.fov || 26; c.updateProjectionMatrix(); const h = (o.y ?? 1.12) * s; c.position.set(0, h + (o.up ?? .10) * s, (o.d ?? 2.6) * s); c.lookAt(0, h, 0); E.focus.set(0, h, 0); const out = []; for (const b of [0, 1]) { bg.uniforms.c.value = b; E.end.u.uBloom.value = 0; const t = E.tier; E.render(1e-4); out.push(E.r.domElement.toDataURL('image/png')); } return out; };
  window.ready = true;
})().catch(e => { console.error(e); window.ready = 'error ' + e.message; });
