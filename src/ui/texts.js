// 화면에 쓰는 글: 친구 소개, 월드 소개, 만든 재료
export const HEROES = {
  pip: { price: 0, about: 'The bravest puppy at Splash School. Pip never gives up!' },
  miso: { price: 400, about: 'A clever kitten. She can jump higher than anyone.', perk: { high: 1 } },
  bean: { price: 700, about: "Pip's little sister. Shells just come to her!", perk: { magnet: 1 } },
  dad: { price: 1100, about: 'He always sinks, so he has one more air bubble.', perk: { air3: 1 } },
  ollie: { price: 1600, short: 'Olive', about: 'The best coach in the ocean. Her boosts last longer.', perk: { dash: 1 } },
  flap: { price: 2200, about: 'The referee. He never drops his shells.', perk: { soft: 1 } },
  max: { price: 0, about: 'The fastest raccoon in town. Can you win his respect?', perk: { fast: 1 } },
};
export const WORLD_GOALS = { 1: { goal: 'Ask, answer, and talk about what you see.' }, 2: { goal: 'Tell stories about yesterday.' }, 3: { goal: 'Compare animals and things.' }, 4: { goal: 'Make plans and give reasons.' }, 5: { goal: 'Read clues and solve a mystery.' }, 6: { goal: 'Race the best swimmers in the world!' } };
export const CREDITS = `<p>The story, characters, art, levels, questions, music and code of <b>Splash English</b> were made for this game.</p><h3>Thank you</h3><p>Picture icons: Fluent Emoji by Microsoft (MIT)<br>3D engine: three.js (MIT)<br>Voices: made with Pocket TTS by Kyutai (CC BY 4.0), with speaker samples from the VCTK corpus (CC BY 4.0) and Alba MacKenna (CC BY 4.0)<br>Crowd sounds: made with Kokoro-82M (Apache 2.0)<br>Music sounds: FluidR3 GM by Frank Wen (MIT)<br>Fonts: Baloo 2 and Lilita One (SIL Open Font License)</p><p>No ads. No accounts. Nothing leaves this device.</p>`;
// 물길 꼬리: 헤엄칠 때 뒤로 남는 빛. 조개로 사거나(price) 황금 오리를 모아(ducks) 얻는다
export const TRAILS = {
  sky: { name: 'Sky trail', price: 300, c: [.55, .9, 1.3] }, sun: { name: 'Sunshine trail', price: 600, c: [1.3, .9, .25] }, berry: { name: 'Berry trail', price: 1000, c: [1.3, .4, .8] }, leaf: { name: 'Jungle trail', ducks: 8, c: [.5, 1.2, .4] },
  grape: { name: 'Grape trail', price: 2000, c: [.8, .5, 1.3] }, party: { name: 'Party trail', ducks: 30, c: 'party' }, rainbow: { name: 'Rainbow trail', price: 4000, c: 'rainbow' }, gold: { name: 'Golden trail', ducks: 90, c: 'gold' },
};
