// 게임 세상 한 벌 만들기: 엔진, 물, 하늘, 물길, 물건, 카드, 친구, 이야기 무대
import * as T from 'three';
import { Engine, U } from '../gfx/engine.js';
import { Water, wavesArray } from '../gfx/water.js';
import { Bits } from '../gfx/splash.js';
import { Motes } from '../gfx/motes.js';
import { tex } from '../cast/actor.js';
import { FUR } from '../gfx/toy.js';
import { HALF, FLOOR } from './pool.js';
import { W as WU, detailArray } from './static.js';
import { Track } from './track.js';
import { Moods } from './moods.js';
import { SH } from './scenery.js';
import { loadThings } from './things.js';
import { Cards } from '../play/cards.js';
import { Field } from '../play/field.js';
import { Friends } from '../play/friends.js';
import { Boards } from '../play/boards.js';
import { Gates } from '../play/run.js';
import { Theater } from '../play/theater.js';
import { picture } from '../core/grab.js';
export async function makeWorld(canvas, { tier = 2, step = () => {} } = {}) {
  const eng = new Engine(canvas); eng.onTier = t => { FUR.n = [0, 5, 8, 10][t]; }; eng.setTier(tier); eng.size(innerWidth, innerHeight); const fonts = Promise.all([document.fonts.load('800 40px Baloo'), document.fonts.load('700 40px Baloo'), document.fonts.load('40px Lilita')]).catch(() => {}).then(() => step('fonts'));   // 글꼴은 못 받아도 기본 글꼴로 논다
 
  const [foam, spl, floor, waves, detail] = await Promise.all([tex('assets/tex/foam.webp'), tex('assets/tex/splash.webp'), tex('assets/tex/floor.webp'), picture('assets/tex/waves.webp'), picture('assets/tex/detail.webp'), loadThings(), fonts]); tex('assets/tex/signs.webp').then(t => { t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; SH.uSigns.value = t; }).catch(() => {}); step('things');
  foam.wrapS = foam.wrapT = T.RepeatWrapping; foam.minFilter = T.LinearMipmapLinearFilter; foam.generateMipmaps = true; foam.needsUpdate = true; U.uFoam.value = foam; for (const t of [spl, floor]) { t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; } floor.anisotropy = 4; FLOOR.value = floor;
  const water = new Water(eng); water.uni.uWaves.value = wavesArray(waves); water.half(HALF); WU.uDetail.value = detailArray(detail); const bits = new Bits(eng, water), track = new Track(eng); track.want = 1; bits.m.uniforms.uSpl.value = spl;
  const w = { eng, water, bits, track, motes: new Motes(eng), cards: new Cards(eng, bits), field: new Field(eng, water), gates: new Gates(eng, bits), friends: new Friends(eng, water, bits), boards: new Boards(eng, water, bits), onCheer: v => { WU.uCheer.value = v; } }; w.moods = track.moods = new Moods(w); w.newTheater = (ui, audio) => new Theater({ eng, water, bits, track, friends: w.friends, ui, audio, onCheer: w.onCheer }); return w;
}
