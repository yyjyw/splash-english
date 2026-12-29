// 게임 세상 한 벌 만들기: 엔진, 물, 하늘, 물길, 물건, 카드, 친구, 이야기 무대
import * as T from 'three';
import { Engine, U } from '../gfx/engine.js';
import { Water, wavesArray } from '../gfx/water.js';
import { Bits } from '../gfx/splash.js';
import { tex } from '../cast/actor.js';
import { HALF } from './pool.js';
import { W as WU, detailArray } from './static.js';
import { Track } from './track.js';
import { loadThings } from './things.js';
import { Cards } from '../play/cards.js';
import { Field } from '../play/field.js';
import { Friends } from '../play/friends.js';
import { Boards } from '../play/boards.js';
import { Gates } from '../play/run.js';
import { Theater } from '../play/theater.js';
const img = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(src)); i.src = src; });
export async function makeWorld(canvas, { tier = 2, step = () => {} } = {}) {
  const eng = new Engine(canvas); eng.setTier(tier); eng.size(innerWidth, innerHeight); const fonts = Promise.all([document.fonts.load('800 40px Baloo'), document.fonts.load('700 40px Baloo'), document.fonts.load('40px Lilita')]).then(() => step('fonts'));
  const [foam, waves, detail, sky] = await Promise.all([tex('assets/tex/foam.webp'), img('assets/tex/waves.webp'), img('assets/tex/detail.webp'), new T.TextureLoader().loadAsync('assets/tex/skysea.webp'), loadThings(), fonts]); step('things');
  foam.wrapS = foam.wrapT = T.RepeatWrapping; foam.minFilter = T.LinearMipmapLinearFilter; foam.generateMipmaps = true; foam.needsUpdate = true; U.uFoam.value = foam;
  const water = new Water(eng); water.uni.uWaves.value = wavesArray(waves); water.half(HALF); WU.uDetail.value = detailArray(detail); const bits = new Bits(eng), track = new Track(eng); sky.wrapS = T.MirroredRepeatWrapping; sky.colorSpace = T.NoColorSpace; track.sky.material.uniforms.uCl.value = sky; track.sky.material.uniforms.uClOn.value = 1; track.want = 1;
  const w = { eng, water, bits, track, cards: new Cards(eng, bits), field: new Field(eng, water), gates: new Gates(eng, bits), friends: new Friends(eng, water, bits), boards: new Boards(eng, water, bits), onCheer: v => { WU.uCheer.value = v; } }; w.newTheater = (ui, audio) => new Theater({ eng, water, bits, track, friends: w.friends, ui, audio, onCheer: w.onCheer }); return w;
}
