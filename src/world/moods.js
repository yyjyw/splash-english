// 때와 빛: 하늘 그림, 해와 하늘 색, 물빛, 안개, 빛 번짐, 색감을 한 벌로 묶는다. 단계마다 한 벌씩 쓴다
import * as T from 'three';
import { U, playLight } from '../gfx/engine.js';
import { W } from './static.js';
import { again } from '../core/grab.js';
// sun 빛이 오는 쪽 · sc 해 색 · up/dn 위·아래에서 오는 빛 · zen/hor 하늘 · gnd 바닥 반사 · fog/fk 먼 곳의 빛깔과 짙기 · sea 수평선 아래
// scat 물빛 · glow 물속 조명 · lace 물 위 빛 줄무늬 · caus 바닥의 빛 그물 · bl 빛 번짐 · sat 색의 짙기 · tint 색감
// key 헤엄 화면의 해 쪽 · gain 그때 해의 세기 · far 안개 짙기 몇 배 · air [테두리 빛, 먼 곳 색 빼기, 해 쪽 안개, 배경 어둡게] · ray 빛줄기
// path 물 위에 길게 비치는 해·달 [방위(도), 높이(도), 색] · pool 바닥 타일 [밝은 색, 어두운 색, 줄] · tile 바닥 무늬 · mote 떠다니는 것
const day = { key: [-.72, .54, -.36], gain: 1.12, far: 1.3, air: [2.4, .62, .22, .15], ray: .48, up: [.34, .44, .60], dn: [.20, .33, .34], gnd: [.16, .46, .52], fk: .0070, scat: [.02, .50, .60], abs: [.74, .15, .085], glow: [0, 0, 0], lace: 1, caus: 1.25, bl: .42, sat: 1.10, tint: [1, 1, 1], night: 0, lamp: 0, path: null, pool: [[.50, .86, .88], [.30, .74, .80], [.04, .22, .52]], tile: 0, mote: '' };
export const MOODS = {
  morning: { ...day, sun: [-.62, .52, .34], sc: [1.34, 1.02, .70], zen: [.05, .36, .92], hor: [1.10, .98, .82], up: [.36, .43, .58], dn: [.28, .32, .30], fog: [1.02, .95, .84], sea: [.10, .52, .58], scat: [.02, .52, .56], tint: [1.03, 1.00, .96], mote: 'gull' },
  noon: { ...day, sun: [-.42, .80, .30], sc: [1.16, 1.03, .82], zen: [.03, .24, .88], hor: [.58, .92, 1.10], fog: [.62, .90, 1.08], sea: [.05, .50, .66], bl: .46, sat: 1.14, mote: 'butterfly' },
  golden: { ...day, key: [-.74, .42, -.40], gain: 1.05, air: [1.7, .55, .28, .12], ray: .34, sun: [-.74, .42, .24], sc: [1.62, 1.00, .46], zen: [.05, .30, .78], hor: [1.45, .94, .46], up: [.34, .36, .56], dn: [.34, .27, .24], gnd: [.34, .36, .36], fog: [1.28, .88, .52], sea: [.24, .44, .46], scat: [.03, .50, .58], caus: 1.15, bl: .46, sat: 1.03, tint: [1.05, 1.00, .92], mote: 'glint' },
  windy: { ...day, sun: [-.45, .76, .34], sc: [1.18, 1.06, .86], zen: [.04, .28, .88], hor: [.72, 1.00, 1.10], fog: [.74, 1.00, 1.08], sea: [.06, .54, .62], sat: 1.14, mote: 'petal' },
  candy: { ...day, sun: [-.42, .78, .34], sc: [1.24, 1.00, .92], zen: [.10, .28, .96], hor: [1.18, .84, 1.06], up: [.42, .42, .68], dn: [.34, .30, .42], gnd: [.26, .50, .62], fog: [1.14, .84, 1.04], sea: [.12, .50, .66], scat: [.03, .50, .66], bl: .50, sat: 1.12, mote: 'bubble' },
  sunset: { ...day, key: [.60, .40, -.56], gain: 1.05, air: [1.8, .5, .3, .10], ray: .30, sun: [.62, .42, -.44], sc: [1.60, .86, .50], zen: [.10, .12, .46], hor: [1.70, .74, .32], up: [.46, .33, .52], dn: [.36, .20, .26], gnd: [.36, .22, .32], fog: [1.42, .66, .36], sea: [.34, .20, .30], scat: [.04, .34, .46], abs: [.62, .20, .12], glow: [.00, .04, .06], lace: .8, caus: .7, bl: .62, sat: 1.00, tint: [1.05, .98, .96], lamp: .55, path: [3.2, 6.6, [3.0, 1.45, .55]], pool: [[.46, .78, .84], [.28, .62, .76], [.10, .18, .46]], mote: 'glint' },
  forest: { ...day, sun: [-.50, .74, .36], sc: [1.20, 1.12, .78], zen: [.06, .36, .66], hor: [.86, 1.05, .84], up: [.32, .46, .46], dn: [.18, .32, .22], gnd: [.10, .42, .34], fog: [.80, 1.02, .84], fk: .0085, sea: [.08, .50, .48], scat: [.02, .48, .44], abs: [.70, .13, .13], sat: 1.12, pool: [[.52, .82, .70], [.30, .66, .56], [.06, .34, .30]], tile: 1, mote: 'leaf' },
  aqua: { ...day, key: [-.52, .84, -.06], gain: 1.2, far: 1.15, air: [2.5, .55, .10, .26], ray: .62, sun: [-.30, .90, .30], sc: [.66, .98, 1.16], zen: [.02, .30, .62], hor: [.03, .34, .66], up: [.24, .54, .74], dn: [.10, .30, .46], gnd: [.02, .22, .44], fog: [.05, .40, .68], fk: .0125, sea: [.01, .16, .36], scat: [.03, .60, .50], abs: [.72, .085, .20], caus: 1.7, bl: .55, sat: 1.12, lamp: .8, pool: [[.40, .74, .94], [.22, .58, .84], [.04, .18, .50]], tile: 2, mote: 'bubble' },
  night: { ...day, key: [-.34, .60, -.62], gain: 1.3, air: [2.2, .4, .2, .05], ray: .2, sun: [-.34, .72, -.40], sc: [.34, .42, .72], zen: [.010, .024, .13], hor: [.17, .15, .42], up: [.17, .18, .40], dn: [.10, .22, .30], gnd: [.04, .10, .20], fog: [.13, .13, .36], fk: .0080, sea: [.02, .035, .10], scat: [.01, .16, .30], glow: [.008, .15, .25], lace: .35, caus: .5, bl: .46, sat: 1.14, tint: [1.02, 1, 1], night: 1, lamp: 1, path: [-9, 10.6, [.95, 1.0, 1.25]], pool: [[.26, .60, .78], [.13, .42, .64], [.04, .09, .32]], mote: 'firefly' },
  arena: { ...day, key: [-.30, .72, -.50], gain: 1.15, air: [1.8, .5, .1, .12], ray: .25, sun: [-.24, .92, .30], sc: [.92, .96, 1.06], zen: [.012, .05, .22], hor: [.40, .20, .42], up: [.24, .28, .48], dn: [.14, .26, .36], gnd: [.05, .16, .30], fog: [.30, .20, .44], sea: [.03, .06, .16], scat: [.015, .38, .54], glow: [.01, .12, .20], lace: .6, caus: .8, bl: .52, sat: 1.12, night: 1, lamp: 1, pool: [[.46, .82, .94], [.26, .66, .88], [.02, .06, .22]], tile: 3, mote: 'confetti' },
};
// 월드 2 「Jungle River」: 빛은 바탕 그대로, 하늘 그림(먼 풍경이 정글 산과 폭포)과 떠다니는 잎만 다르다
for (const [k, b] of [['jgold', 'golden'], ['jnoon', 'noon'], ['jsunset', 'sunset'], ['jnight', 'night'], ['jmorn', 'morning'], ['jcandy', 'candy']]) MOODS[k] = { ...MOODS[b], mote: MOODS[b].mote || 'leaf' };
// 월드 4 「Frosty Fjord」: 하늘 그림의 먼 풍경이 눈 덮인 산과 빙산이고(밤과 노을에는 오로라), 눈이 내리고, 빛이 조금 차갑다
// 월드 3·5·6 의 하늘(산호 바다 c, 가라앉은 도시 s, 세계 대회 w): 빛은 바탕과 같고 하늘 그림만 다르다
for (const p of 'csw') for (const [k, b] of [['morn', 'morning'], ['noon', 'noon'], ['gold', 'golden'], ['candy', 'candy'], ['sunset', 'sunset'], ['night', 'night']]) MOODS[p + k] = { ...MOODS[b] };
for (const [k, b] of [['fmorn', 'morning'], ['fnoon', 'noon'], ['fgold', 'golden'], ['fcandy', 'candy'], ['fsunset', 'sunset'], ['fnight', 'night']]) { const m = MOODS[b]; MOODS[k] = { ...m, mote: 'snow', tint: [m.tint[0] * .97, m.tint[1], m.tint[2] * 1.04], up: [m.up[0], m.up[1] * 1.03, m.up[2] * 1.08] }; }
// 헤엄칠 때 하늘 그림을 [얼마나 당겨(작을수록 크게), 옆으로 얼마나] 볼지: 섬·등대·산이 물길 끝에 크게 놓이게. 물속은 고래와 물고기 떼가 보이게 그대로 둔다
const PULL = { a: [.62, -.058], aqua: [1, 0], j: [.72, 0], f: [.72, -.08], c: [.62, 0], s: [.62, -.13], w: [.64, 0], arena: [1, 0] };
const rad = Math.PI / 180;
export class Moods {
  constructor(w) { this.w = w; this.pics = new Map(); this.now = ''; }
  // 하늘 그림을 미리 받아 둔다(그림 기억 장소를 아끼려고 최근 두 장만 남긴다)
  async load(n) { if (!this.pics.has(n)) this.pics.set(n, again(() => new T.TextureLoader().loadAsync(`assets/tex/sky_${n}.webp`)).then(t => { t.wrapS = T.MirroredRepeatWrapping; t.colorSpace = T.NoColorSpace; t.anisotropy = 2; t.name = n; return t; }).catch(e => { this.pics.delete(n); throw e; })); return this.pics.get(n); }
  async set(n) {
    const t = await this.load(n); this.now = n; const m = MOODS[n], { water, track, eng } = this.w, S = track.sky.material.uniforms; S.uCl.value = t; S.uClOn.value = 1; S.uPull.value.set(...(PULL[n] || (MOODS['j' + n.slice(1)] && PULL[n[0]]) || PULL.a)); for (const [k, p] of this.pics) if (k !== n && this.pics.size > 2) { this.pics.delete(k); p.then(x => x.dispose()); }
    const s = (u, v) => u.value.set(...v); s(U.uSun, m.sun); U.uSun.value.normalize(); s(U.uSunCol, m.sc); s(U.uZenith, m.zen); s(U.uHorizon, m.hor); s(U.uGround, m.gnd); s(U.uAmbUp, m.up); s(U.uAmbDn, m.dn); s(U.uFogCol, m.fog); U.uFogK.value = m.fk; U.uCausAmt.value = m.caus; s(U.uSea, m.sea); s(U.uGlow, m.glow); W.uNight.value = m.night; W.uLamp.value = m.lamp;
    s(water.uni.uScat, m.scat); s(water.uni.uAbs, m.abs); water.uni.uLace.value = m.lace; playLight(m); eng.look = { bloom: m.bl, sat: m.sat, tint: m.tint }; this.path = m.path; if (!m.path) U.uPathCol.value.set(0, 0, 0); track.paint(m.pool, m.tile); this.w.motes?.set(m.mote); this.aim();
  }
  // 하늘이 조금씩 도는 만큼 물 위의 빛 길도 함께 돈다
  aim() { if (!this.path) return; const [az, el, c] = this.path, a = az * rad - this.w.track.turn * Math.PI, e = el * rad; U.uPath.value.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); U.uPathCol.value.set(...c); }
}
