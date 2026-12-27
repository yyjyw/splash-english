/* ===== 이야기 =====
   방학 놀이로 시작한 「수영학교」. 개헤엄밖에 못 하는 주인공이 꼬마 코치 콩이(Bean)와 함께 세계 대회까지 간다.
   대사를 바꾸고 싶으면 이 파일만 고치면 된다. 한 줄에 한 마디: [누가, 영어, 그림, 표정, 몸짓]
     누가: me 주인공 / bean 콩이(동생, 꼬마 코치) / dad 아빠 / mom 엄마 / max 맥스 / haru 하루 / ref 심판 펭귄 / otter 수달 아저씨 / say 해설
     그림: 말뜻을 알려 주는 그림. 이모지나 '#이름'(02-pics.js). 여러 개는 띄어 쓴다('#cap' 은 주인공이 쓴 모자)
     표정: 0 웃음 1 신남 2 어질어질 3 깜짝 4 시무룩 5 씩씩     몸짓: wave 손 흔들기, win 만세, sad 축 처짐, sink 물에 빠짐
     해설(say)의 몸짓 자리에 수영장 이름을 쓰면 장소가 바뀐다.
   where = 이야기가 펼쳐지는 곳(08-world.js 의 VENUES), lv = 시작할 수 있는 레벨, go = 이어서 할 일, art = 할 일 그림 */
const STORY = [
  {
    id: 'start', en: 'Swim School', art: '#coach', goal: '', after: [], before: [
      ['say', 'Summer vacation! Day one at the town pool.', '☀️ #pool'],
      ['bean', 'Welcome to Swim School! I am Coach Bean!', '👋 #coach', 5],
      ['bean', 'Dad! You go first!', '👉 1️⃣', 5],
      ['dad', 'Easy! Watch me!', '💪 👀', 1, 'win'],
      ['dad', 'Blub, blub, blub…', '#bubble 😵', 2, 'sink'],
      ['bean', 'Dad, that is not swimming. That is sinking!', '🏊 ❌ #sink', 5],
      ['me', 'My turn! Paddle, paddle, paddle!', '🙋 🐾 💦', 1, 'win'],
      ['bean', 'That is doggy paddle!', '🐶 🐾 💦', 3],
      ['mom', 'A letter for you! It is from World Splash!', '✉️ 🌍 💦', 3, 'wave'],
      ['me', 'Me? World Splash?', '🌍 🏊 ❓', 3],
      ['dad', 'Oops! I wrote, “My puppy is number one!”', '✍️ 🐶 🥇', 4],
      ['me', 'But I can only doggy paddle!', '🐾 💦 😢', 4, 'sad'],
      ['bean', 'Listen! The REAL Swim School starts now!', '👂 #coach #go', 5]
    ]
  },
  {
    id: 'free', en: 'No More Doggy Paddle', art: '#free', lv: 1, go: ['lesson', 'free'], goal: 'Pass the freestyle class!', xp: 60,
    before: [
      ['bean', 'Lesson one! Freestyle!', '1️⃣ #free', 5],
      ['bean', 'Kick, kick, kick! Big arms!', '#kick #free', 5],
      ['me', 'Can I use my ducky float?', '#float ❓', 0],
      ['bean', 'Okay. But no crying!', '👌 😭 ❌', 5]
    ],
    after: [
      ['me', 'I did it! That was freestyle!', '🎉 #free', 1, 'win'],
      ['bean', 'Hmm… You pass! Just barely.', '🤔 ✅ 😅', 5],
      ['dad', 'My arms go the wrong way!', '💪 🔄 😵', 2],
      ['bean', 'Dad, you fail. Again.', '❌ #again', 5]
    ]
  },
  {
    id: 'back', en: 'Counting Clouds', art: '#back', lv: 2, go: ['lesson', 'back'], goal: 'Pass the backstroke class!', xp: 40,
    before: [
      ['me', "I don't like this. I can't see the water!", '👎 👀 🌊 ❌', 4, 'sad'],
      ['mom', 'Look up. What do you see?', '#lookup ❓', 0],
      ['me', 'Clouds… One, two, three…', '☁️ ☁️ ☁️', 0],
      ['mom', 'Good. Count the clouds, and kick.', '☁️ 🔢 #kick', 0]
    ],
    after: [
      ['me', 'Twenty clouds! I forgot to be scared!', '☁️ ×20 😄', 1, 'win'],
      ['mom', 'That is the secret.', '🤫 💡', 0],
      ['dad', 'I counted one cloud. Then I fell asleep.', '☁️ ×1 😴', 2],
      ['bean', 'Dad!!', '😤', 5]
    ]
  },
  {
    id: 'dive', en: 'The Lost Whistle', art: '#whistle', lv: 2, go: ['dive'], goal: 'Dive and find the whistle!', xp: 40,
    before: [
      ['bean', 'Oh no! My whistle!', '😱 #whistle', 3],
      ['bean', 'It fell into the deep, deep sea…', '#whistle ⬇️ 🌊', 4, 'sad'],
      ['say', 'Coach Bean is always brave. But today, she cries.', '💪 ➡️ 😢'],
      ['me', "Don't cry, Bean. I will find it!", '🤗 🔍 #whistle', 5],
      ['otter', 'Hold your breath. Follow the letters!', '#hold 🔤', 0]
    ],
    after: [
      ['me', 'Look! Here is your whistle!', '👀 #whistle 🎉', 1, 'win'],
      ['bean', 'Tweet! Tweet! …Thank you.', '#whistle 💗', 1],
      ['bean', 'But you are late for class!', '⏰ 🏃', 5]
    ]
  },
  {
    id: 'breast', en: 'Mr. Frog', art: '#breast', lv: 3, go: ['lesson', 'breast'], goal: 'Pass the breaststroke class!', xp: 40,
    before: [
      ['bean', 'Today, a special teacher! Mr. Frog!', '⭐ 🐸', 5],
      ['dad', 'Ribbit! Ribbit!', '🐸 🎵', 1, 'win'],
      ['me', 'That is just Dad.', '🐸 ❌ 👨', 0],
      ['dad', 'No, no! I am a frog. Bend, push, glide!', '🐸 #breast', 5]
    ],
    after: [
      ['me', 'Ribbit! I swim like a frog!', '🐸 🏊', 1, 'win'],
      ['dad', 'Help! My legs are stuck!', '🆘 🦵', 2],
      ['mom', 'Every time…', '🤦 🔁', 0]
    ]
  },
  {
    id: 'town', en: 'The Splash Cup', art: '🥉', lv: 3, go: ['meet', 'town'], goal: 'Win a medal in the Splash Cup!', xp: 50,
    before: [
      ['me', 'Wow! So many puppies!', '🐶 🐶 🐶', 3],
      ['max', "Hey, doggy paddle! I'm Max. Catch!", '👋 🎈 💦', 1, 'win'],
      ['ref', 'Stop! Look at my sign.', '✋ 👀', 5],
      ['ref', 'Green is GO. Red is STOP.', '#go #stop', 5],
      ['ref', 'If you throw on red, you get a card.', '#stop 🎈 ➡️ 🟨', 5],
      ['ref', 'Two yellow cards, and you are out!', '🟨 🟨 ➡️ 🟥', 5],
      ['bean', "Eyes open! Mouth closed! Or you'll swallow water!", '👀 🤐 💧', 5]
    ],
    after: [
      ['me', 'A medal! A real medal!', '🏅 🎉', 1, 'win'],
      ['max', 'Not bad, doggy paddle. See you at World Splash!', '👍 👋 🌍', 5],
      ['bean', "I'm not crying. It's pool water!", '😭 ❌ 💧', 4]
    ]
  },
  {
    id: 'fly', en: 'Butterfly Day', art: '#fly', lv: 4, go: ['lesson', 'fly'], goal: 'Pass the butterfly class!', xp: 40,
    before: [
      ['me', "Butterfly is too hard. I can't do it!", '#fly 😫 ❌', 4, 'sad'],
      ['bean', "You can't do it… YET!", '❌ ⏳ ✅', 5],
      ['mom', 'Look at this.', '👀 ✨', 0],
      ['me', 'A gold medal? Mom, you were a champion?', '🥇 👩 ❓', 3],
      ['mom', "I said “I can't” one hundred times, too.", '👩 ❌ ×100', 0]
    ],
    after: [
      ['me', 'I can fly! I can fly!', '🦋 #fly', 1, 'win'],
      ['bean', 'You pass! Super pass!', '✅ ⭐', 1],
      ['dad', 'I flew, too. Into the snack bar.', '🦋 ➡️ 🍟', 2]
    ]
  },
  {
    id: 'korea', where: 'arena', en: "Dad's Big Sign", art: '#flag-kr', lv: 5, go: ['meet', 'korea'], goal: 'Win a medal in the Korea Kids Cup!', xp: 60,
    before: [
      ['dad', 'I made a big sign for you!', '✍️ 📣 💗', 1, 'win'],
      ['bean', 'Dad… It says, “GO PUPY!”', 'PUPY ❌', 3],
      ['mom', "Puppy has three P's, honey.", 'P P P 🐶', 0],
      ['me', 'I love it anyway!', '📣 ❤️', 1]
    ],
    after: [
      ['me', 'We did it! Thank you for the sign, Dad!', '🎉 📣 💗', 1, 'win'],
      ['dad', 'P-U-P-P-Y! Now I know!', '🐶 💡', 1],
      ['bean', 'Dad, you pass… spelling.', '✏️ ✅', 5]
    ]
  },
  {
    id: 'asia', where: 'sunset', en: 'New Friends', art: '🌏', lv: 6, go: ['meet', 'asia'], goal: 'Win a medal in the Asia Cup!', xp: 60,
    before: [
      ['me', 'Everybody looks so strong…', '#strong 😨', 4, 'sad'],
      ['haru', "Hi! I'm Haru from Japan. I like your cap!", '#flag-jp #cap 👍', 1, 'wave'],
      ['me', 'Thank you! Nice to meet you!', '😊 🤝', 1],
      ['haru', "Let's race. And then, let's eat!", '🏁 ➡️ 🍙', 1]
    ],
    after: [
      ['haru', 'You are so fast! Friends?', '🚀 🤝 ❓', 1],
      ['me', 'Friends!', '🤝 💗', 1, 'win'],
      ['dad', 'I made a friend, too. Noodles.', '🤝 🍜', 1]
    ]
  },
  {
    id: 'world', where: 'night', en: 'It Is Only Swim School', art: '🌍', lv: 8, go: ['meet', 'world'], goal: 'Win a medal in the World Splash!', xp: 80,
    before: [
      ['say', 'The biggest pool in the world. So many fans!', '🌍 #pool 👏'],
      ['me', 'My legs are shaking…', '🦵 😨', 4, 'sad'],
      ['bean', 'Tweet! Listen! It is only Swim School.', '#whistle 👂 #coach', 5],
      ['me', 'Only… Swim School?', '#coach ❓', 0],
      ['bean', 'Yes! And you already passed.', '✅ 😊', 1]
    ],
    after: [
      ['max', 'I got a red card. Again…', '🟥 😢', 4, 'sad'],
      ['me', "Stop means stop, Max. Let's practice together!", '#stop 🤝 🏊', 0],
      ['max', 'Really? …Thanks, champion.', '😊 🏆', 0]
    ]
  },
  {
    id: 'final', where: 'final', en: 'World Grand Final', art: '🏆', lv: 10, go: ['meet', 'final'], goal: 'Win the gold medal!', first: true, xp: 150,
    before: [
      ['ref', 'Four strokes. One champion.', '🏊 ×4 🏆 ×1', 5],
      ['mom', 'Butterfly, backstroke, breaststroke, freestyle!', '#fly #back #breast #free', 0],
      ['mom', 'You know them all.', '💡 👍', 0],
      ['dad', 'You are always my number one.', '🥇 ❤️', 0],
      ['me', "Let's go!", '#go 💪', 5, 'win']
    ],
    after: [
      ['ref', 'The new world champion!', '🌍 🏆', 1],
      ['ref', 'Who is your coach?', '#coach ❓', 0],
      ['me', 'My little sister, Bean!', '👧 #coach', 1, 'win'],
      ['bean', 'Tweeeeet!!', '#whistle 🎵', 1],
      ['say', 'Sunday morning. Back at the town pool.', '☀️ #pool', 0, 'town'],
      ['bean', 'Dad! Level one! Blow bubbles!', '1️⃣ #blow', 5],
      ['dad', 'Blub… blub… blub!', '#bubble', 1, 'sink'],
      ['bean', 'Dad… you PASS!', '✅ 🎉', 1],
      ['dad', 'I passed! I am a champion!', '✅ 🏆', 1, 'win'],
      ['me', 'Again! Again!', '#again 😄', 1, 'win'],
      ['say', 'The End. Swim School is open tomorrow, too!', '🌙 ➡️ ☀️ #pool']
    ]
  }
];

/* 이름표에 쓰는 이름과 목소리(rate 빠르기, pitch 높이). me 는 어린이가 적은 이름으로 보인다 */
const WHO = {
  me: { en: '', col: '#ff5a4e', rate: 0.9, pitch: 1.25 }, bean: { en: 'Coach Bean', col: '#ff5fa8', rate: 0.98, pitch: 1.6 }, dad: { en: 'Dad', col: '#c98a35', rate: 0.86, pitch: 0.62 }, mom: { en: 'Mom', col: '#1fa396', rate: 0.88, pitch: 1.05 },
  max: { en: 'Max', col: '#1d6bff', rate: 0.98, pitch: 1.15 }, haru: { en: 'Haru', col: '#e07a2c', rate: 0.92, pitch: 1.35 }, ref: { en: 'Referee', col: '#2b3a63', rate: 0.9, pitch: 0.8 }, otter: { en: 'Mr. Otter', col: '#8a5a3c', rate: 0.86, pitch: 0.75 }, say: { en: '', col: '#2b3a63', rate: 0.88, pitch: 1 }
};

/* 콩이의 한마디 [영어, 그림]: 수업의 별 3·2·1 개, 대회에서 이겼을 때·졌을 때, 퇴장당한 까닭(FOULS)마다 */
const BEAN_SAYS = {
  3: [['Wow! Super pass!', '✅ ⭐'], ['Perfect! Who taught you? Me!', '💯 #coach']],
  2: [['You pass! Good job!', '✅ 👍'], ['Nice! But no snacks yet!', '👍 🍪 ❌']],
  1: [['You pass… just barely.', '✅ 😅'], ['Again! Again!', '#again']],
  win: [['That is MY student!', '#coach 💗'], ['Tweet! Champion!', '#whistle 🏆']],
  lose: [['Not today. Try again tomorrow!', '#again ☀️'], ["You haven't won… YET!", '⏳ 🏆']],
  stop: [['Red means STOP. Say it!', '#stop'], ['Wait for GO, okay?', '⏳ #go']],
  early: [['Listen for the beep!', '👂 🔔'], ['Too early! Wait for it…', '⏳ 🔔']],
  guess: [['Slow down. Think first!', '#slow 🤔'], ['No guessing! Read it first!', '🎲 ❌ 📖']]
};
