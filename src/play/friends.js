// 물 위의 친구들: 튜브·오리·뗏목에 탄 등장인물 셋(「누구일까?」「어디 있을까?」)과 옆에서 말을 거는 친구
import * as T from 'three';
import { Actor, loadCast } from '../cast/actor.js';
import { thing } from '../world/things.js';
import { share, LIT, U } from '../gfx/engine.js';
import { BEND, LIGHT } from '../gfx/glsl.js';
import { pic } from './cards.js';
const v = new T.Vector3(), damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
// 타는 것마다: [물건, 물건 높이, 앉는 높이, 앞뒤, 몸짓]
const RIDE = { ring: ['float', -.02, -.40, 0, 'float'], ring2: ['float2', -.02, -.40, 0, 'float'], duck: ['duck', -.10, .30, .06, 'sit'], flamingo: ['flamingo', -.05, .02, .02, 'sit'], raft: ['raft', -.06, .15, 0, 'idle'], none: [null, 0, -.52, 0, 'float'] };
// 손에 든 그림(게임 속 그림 카드와 같은 그림)
const PV = `${BEND} varying vec2 q; varying vec3 vMv; void main(){ q = uv; vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`, PF = `${LIGHT} uniform sampler2D t; uniform float uA; varying vec2 q; varying vec3 vMv; void main(){ vec4 c = texture2D(t, q); if (c.a < .35) discard; vec3 k = pow(c.rgb / max(c.a, .01), vec3(2.2)) * .95; gl_FragColor = vec4(fog(k, -vMv.z, vec3(0., 0., 1.)), 1.); }`, texs = {};
export async function picTex(code) { if (texs[code]) return texs[code]; const i = await pic(code); if (!i) throw new Error('pic ' + code); const t = new T.Texture(i); t.colorSpace = T.NoColorSpace; t.premultiplyAlpha = false; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return texs[code] = t; }
export function picMesh(code, s = 1) { const m = new T.Mesh(new T.PlaneGeometry(s, s), new T.ShaderMaterial({ vertexShader: PV, fragmentShader: PF, side: T.DoubleSide, uniforms: { ...share(...LIT), t: { value: null }, uA: { value: 1 } } })); m.frustumCulled = false; m.visible = false; m.set = c => { m.code = c; picTex(c).then(t => { if (m.code !== c) return; m.material.uniforms.t.value = t; m.visible = true; }).catch(() => {}); return m; }; if (code) m.set(code); return m; }
export class Friends {
  constructor(eng, water, bits) { this.e = eng; this.w = water; this.b = bits; this.free = {}; this.L = []; this.t = 0; }
  // 받아 오면서 한 명씩 미리 만들어 둔다: 셰이더·그림을 이때 준비해야 놀이 중에 처음 나타나는 순간 화면이 멈칫하지 않는다. 탈것·손에 든 그림의 셰이더도 함께(wk 는 그 셰이더가 지워지지 않게 붙잡아 둔다)
  need(names) { return Promise.all([...new Set(names)].map(async n => { const d = (this.data || (this.data = {}))[n] = await loadCast(n), M = this.made || (this.made = {}); if (M[n]) return; M[n] = 1; const a = new Actor(n, d), r = this.e.r; if (d.m) r.initTexture(d.m); if (d.c) r.initTexture(d.c); if (!this.wk) { this.wk = new T.Group().add(thing('float'), thing('float', { two: true }), picMesh()); this.warm?.(this.wk); } this.warm?.(a.root); (this.free[n] || (this.free[n] = [])).push(a); })); }
  actor(n) { const f = this.free[n] || (this.free[n] = []); const a = f.pop() || new Actor(n, this.data[n]); a.cap(null); a.wantGog('up'); a.swim = a.swimTo = 0; a.roll = a.pitch = 0; a.root.scale.setScalar(1); a.root.rotation.set(0, Math.PI, 0); a.root.visible = true; return a; }
  // 한 무리 만들기. s: { c 이름, cap, gog, mood, pose, ride, hold 그림, props [[물건, x, y, z, 돌림, 크기]], at [x, y, z], ry }
  make(s, x = 0, z = -99) {
    const g = new T.Group(), f = { g, s, x, z, y: 0, st: 'in', t: 0, ph: Math.random() * 6, parts: [] }, R = RIDE[s.ride || 'ring']; this.e.scene.add(g); if (R[0]) { const m = thing(R[0]); m.position.y = R[1]; if (s.ride === 'duck') m.rotation.y = .95; if (s.ride === 'flamingo') m.rotation.y = .7; g.add(m); f.ride = m; }
    for (const p of s.props || []) { const m = thing(p[0], { two: p[0] === 'shade' }); m.position.set(p[1] || 0, p[2] || 0, p[3] || 0); m.rotation.y = p[4] || 0; m.scale.setScalar(p[5] || 1); g.add(m); f.parts.push(m); }
    if (s.c) { const a = f.a = this.actor(s.c); a.root.position.set(s.at?.[0] || 0, (s.at?.[1] ?? 0) + R[2] * (s.ride === 'raft' ? 1 : a.size), (s.at?.[2] || 0) + R[3]); a.root.rotation.y = Math.PI + (s.ry || 0); a.play(s.pose || R[4], s.rate || 4.5, .01).mood(s.mood || 'normal'); f.pose = s.pose || R[4]; if (s.cap) a.cap(s.cap); a.wantGog(s.gog === undefined ? 'up' : s.gog); g.add(a.root); if (s.hold) { const h = f.hold = picMesh(s.hold, .72); g.add(h); } } g.scale.setScalar(.01); f.sc = s.sc || 1; this.L.push(f); return f;
  }
  remove(f) { this.e.scene.remove(f.g); if (f.a) { f.g.remove(f.a.root); this.free[f.s.c].push(f.a); } if (f.hold) f.hold.material.dispose(); f.gone = 1; this.L = this.L.filter(q => q !== f); }
  clear() { for (const f of this.L.slice()) this.remove(f); }
  react(f, k) { if (!f.a) return; f.st = k; f.t = 0; if (k === 'yay') { f.a.play('cheer', 7).mood('happy'); f.vy = 3.4; this.b.splash(f.x, f.z, 20, 1.2); } else if (k === 'no') f.a.play(f.s.ride === 'raft' ? 'talk' : 'float', 7).mood('squeeze'); else if (k === 'me') f.a.play('wave', 6).mood('happy'); }
  update(dt, cam) {
    this.t += dt; for (const f of this.L) { f.t += dt; const g = f.g, h = this.w.on ? this.w.height(f.x, f.z) : 0; if (f.vy) { f.y += f.vy * dt; f.vy -= 10 * dt; if (f.y < 0) { f.y = 0; f.vy = 0; this.b.splash(f.x, f.z, 16, 1); } } const k = Math.min(1, g.scale.x / f.sc + dt * 3.2); g.scale.setScalar(f.sc * k); g.position.set(f.x, h + f.y + Math.sin(this.t * 1.7 + f.ph) * .025, f.z); g.rotation.z = Math.sin(this.t * 1.3 + f.ph) * .045; g.rotation.x = Math.sin(this.t * 1.1 + f.ph * 2) * .03; g.rotation.y = damp(g.rotation.y, f.ry || 0, 6, dt);
      // 화면 밖(넉넉히 잡아서)에 있으면 그리지도 움직이지도 않는다. 먼 곳이 휘는 만큼과 그림자 길이를 여유로 둔다
      const P = cam.projectionMatrix.elements, d = -v.copy(g.position).applyMatrix4(cam.matrixWorldInverse).z, far = Math.max(0, d - 7), R = 3 * f.sc + (Math.abs(U.uBend.value.x) + Math.abs(U.uBend.value.y)) * far * far; if (!(g.visible = d > -R && Math.abs(v.x) * P[0] < Math.max(d, 0) + R * (P[0] + 1) && Math.abs(v.y) * P[5] < Math.max(d, 0) + R * (P[5] + 1))) continue;
      if (f.a) { f.a.update(dt); if (f.hold) { const b = f.a.B.handL; b.getWorldPosition(v); g.worldToLocal(v); f.hold.position.set(v.x + .04, v.y + .30, v.z + .16); f.hold.quaternion.copy(g.quaternion).invert().multiply(cam.quaternion); } } if (Math.random() < dt * 1.2) this.w.poke(f.x + (Math.random() - .5) * .8, f.z, .35, .03, .12); }
  }
}
