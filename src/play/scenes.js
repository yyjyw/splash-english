// 첫 화면(식구들이 모인 그림)과 탈의실(친구를 크게 보고 고르기)
import * as T from 'three';
import { U, faceLight } from '../gfx/engine.js';
import { thing } from '../world/things.js';
import { lands } from '../world/lands.js';
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), TOP = .385;
// 첫 화면: 나무 무대 위와 물속에 모두 모여 손을 흔든다. [이름, 자리, x, z, 몸짓, 표정, 탈것]
const CREW = [['pip', 'dock', 0, .55, 'cheer', 'happy'], ['dad', 'dock', -.98, -.35, 'wave', 'happy'], ['ollie', 'dock', 1.02, -.35, 'proud', 'happy'], ['bean', 'duck', -1.45, 2.05, 'sit', 'happy'], ['miso', 'ring', 1.45, 2.05, 'float', 'happy'], ['max', 'ring2', 2.5, .2, 'float', 'smug'], ['flap', 'ring', -2.5, .1, 'whistle', 'normal']];
export class Title {
  constructor(w) { Object.assign(this, w); this.L = []; this.t = 0; this.on = false; }
  open(z = -30) { this.on = true; this.z = z; this.t = 0; this.track.set(lands('school'), [[-z + 13, 'gate']]); this.track.want = 0; if (!this.dock) { this.dock = thing('dock'); this.eng.scene.add(this.dock); } this.dock.visible = true; this.sh = this.eng.shSize; faceLight(1); this.eng.shSize = 6; for (const c of CREW) this.join(c[0]); }
  // 받아지는 대로 한 명씩 나타난다
  join(n) { if (!this.on || !this.friends.data?.[n] || this.L.some(c => c.n === n)) return; const c = CREW.find(q => q[0] === n); if (c[1] === 'dock') { const a = this.friends.actor(n); a.play(c[4], n === 'pip' ? 6 : 4.5, .01).mood(c[5]); this.eng.scene.add(a.root); this.L.push({ n, a, c, k: 0 }); } else { const f = this.friends.make({ c: n, ride: c[1], pose: c[4], mood: c[5], sc: 1.05 }, c[2], this.z + c[3]); f.ry = -c[2] * .12; this.L.push({ n, f, c }); } }
  close() { if (!this.on) return; this.on = false; faceLight(0); this.dock.visible = false; for (const c of this.L) if (c.a) { this.eng.scene.remove(c.a.root); this.friends.free[c.n].push(c.a); } this.L = []; this.friends.clear(); if (this.sh) this.eng.shSize = this.sh; this.track.want = 1; }
  update(dt) {
    this.t += dt; const E = this.eng, P = cl((1.25 - E.w / E.h) / .7, 0, 1), s = Math.sin(this.t * .22), bob = Math.sin(this.t * 1.4) * .018, c = E.cam; this.dock.position.set(0, bob, this.z);
    for (const q of this.L) if (q.a) { q.k = Math.min(1, q.k + dt * 3); const w = 1 - .16 * P; q.a.root.position.set(q.c[2] * w, TOP + bob, this.z + q.c[3]); q.a.root.rotation.y = Math.PI - q.c[2] * .16; q.a.root.scale.setScalar(Math.max(.01, 1 + 2 * (q.k - 1) ** 3 + (q.k - 1) ** 2)); q.a.update(dt); } else { q.f.x = q.c[2] * (1 - .30 * P); }
    const f = 46 + 15 * P, dx = E.w > E.h ? -.235 * 2 * 6.1 * Math.tan(f * Math.PI / 360) * E.w / E.h : 0; c.position.set(dx + s * .8, 1.75 + .1 * Math.sin(this.t * .3) + .55 * P, this.z + 6.1 + 2.0 * P); c.up.set(0, 1, 0); c.lookAt(dx + s * .15, 1.18 + .42 * P, this.z); if (c.fov !== f) { c.fov = f; c.updateProjectionMatrix(); }
    this.friends.update(dt, c); this.track.update(this.z + 7, 0, dt); E.lens = [5.6 + 2 * P, 4, 26, .8, 3.4]; E.focus.set(0, .3, this.z + .8); E.boost = 0; this.onCheer?.(.5);
  }
}
// 탈의실: 고른 친구가 무대에서 빙그르르 돌며 인사한다
export class Locker {
  constructor(w) { Object.assign(this, w); this.t = 0; this.on = false; this.spin = 0; }
  open(z = -30) { this.on = true; this.z = z; this.track.set(lands('school'), []); this.track.want = 0; if (!this.dock) { this.dock = thing('dock'); this.eng.scene.add(this.dock); } this.dock.visible = true; this.sh = this.eng.shSize; faceLight(1); this.eng.shSize = 4; }
  put(n, cap) { if (this.a && this.n !== n) this.take(); if (!this.a) { this.a = this.friends.actor(n); this.n = n; this.eng.scene.add(this.a.root); this.k = 0; this.a.play('wave', 6, .01).mood('happy'); this.wv = 2.2; this.spin = -2.4; } this.a.cap(cap || null); }
  talk(s) { this.a?.say(s); this.a?.play('wave', 6); this.wv = Math.max(1.6, s); }
  take() { if (!this.a) return; this.eng.scene.remove(this.a.root); this.friends.free[this.n].push(this.a); this.a = null; }
  turn(px) { this.spin += px * .012; }
  close() { if (!this.on) return; this.on = false; faceLight(0); this.take(); this.dock.visible = false; if (this.sh) this.eng.shSize = this.sh; this.track.want = 1; }
  update(dt) {
    this.t += dt; const E = this.eng, P = cl((1.25 - E.w / E.h) / .7, 0, 1), c = E.cam, bob = Math.sin(this.t * 1.4) * .018; this.dock.position.set(0, bob, this.z); this.spin *= Math.exp(-dt * 1.6); const a = this.a; if (a) { this.k = Math.min(1, this.k + dt * 3); if (this.wv > 0 && (this.wv -= dt) <= 0) a.play('idle', 4.5, .3); a.root.position.set(0, TOP + bob, this.z + .4); a.root.rotation.y = Math.PI + this.spin + Math.sin(this.t * .7) * .18; a.root.scale.setScalar(Math.max(.01, 1 + 2 * (this.k - 1) ** 3 + (this.k - 1) ** 2)); a.update(dt); const sz = a.size; const d = 2.5 + sz * 1.35 + P * 1.2, shift = P < .5 ? .95 : 0; this.dx = shift; c.position.set(.2 + shift, .55 + sz * .75, this.z + d); c.up.set(0, 1, 0); c.lookAt(shift, .50 + sz * .5 - P * (.85 + sz * .25), this.z + .4); const f = 40 + 12 * P; if (c.fov !== f) { c.fov = f; c.updateProjectionMatrix(); } }
    this.track.update(this.z + 7, 0, dt); E.lens = [2.1 + (this.a?.size || 1) * 1.35 + P * 1.2, 1.2, 8, 1, 1]; E.focus.set(0, .3, this.z + .4); E.boost = 0; this.onCheer?.(.3);
  }
}
