/* ===== 이야기 =====
   방학 놀이로 시작한 「수영학교」. 개헤엄밖에 못 하는 주인공이 꼬마 코치 콩이와 함께 세계 대회까지 간다.
   대사를 바꾸고 싶으면 이 파일만 고치면 된다. 한 줄에 한 마디: [누가, 영어, 우리말, 표정, 몸짓]
     누가: me 주인공 / bean 콩이(동생, 꼬마 코치) / dad 아빠 / mom 엄마 / max 맥스 / haru 하루 / ref 심판 펭귄 / otter 수달 아저씨 / say 해설(우리말만)
     표정: 0 웃음 1 신남 2 어질어질 3 깜짝 4 시무룩 5 씩씩     몸짓: wave 손 흔들기, win 만세, sad 축 처짐, sink 물에 빠짐
     우리말의 {me} 는 주인공 이름으로 바뀐다({me:은/는} 처럼 쓰면 받침에 맞는 조사까지). 해설(say)의 몸짓 자리에 수영장 이름을 쓰면 장소가 바뀐다.
   where = 이야기가 펼쳐지는 곳(08-world.js 의 VENUES), lv = 시작할 수 있는 레벨, go = 이어서 할 일 */
const STORY = [
  {
    id: 'start', ko: '수영학교 놀이', en: 'Swim School', goal: '', after: [], before: [
      ['say', '', '여름 방학 첫날, 동네 수영장.'],
      ['bean', 'Welcome to Swim School! I am Coach Bean!', '수영학교에 온 걸 환영해요! 나는 콩 코치예요!', 5],
      ['bean', 'Dad! You go first!', '아빠! 아빠부터!', 5],
      ['dad', 'Easy! Watch me!', '식은 죽 먹기지! 잘 봐!', 1, 'win'],
      ['dad', 'Blub, blub, blub…', '꼬르륵… 꼬르륵…', 2, 'sink'],
      ['bean', 'Dad, that is not swimming. That is sinking!', '아빠, 그건 수영이 아니라 가라앉기잖아!', 5],
      ['me', 'My turn! Paddle, paddle, paddle!', '내 차례! 첨벙 첨벙 첨벙!', 1, 'win'],
      ['bean', 'That is doggy paddle!', '그건 개헤엄이잖아!', 3],
      ['mom', 'A letter for you! It is from World Splash!', '편지 왔다! 「월드 스플래시」 대회에서 왔네?', 3, 'wave'],
      ['me', 'Me? World Splash?', '나? 내가 세계 대회에?', 3],
      ['dad', 'Oops! I wrote, “My puppy is number one!”', '앗! 아빠가 신청서에 「우리 {me} 세계 1등」이라고 썼어…', 4],
      ['me', 'But I can only doggy paddle!', '난 개헤엄밖에 못 하는데!', 4, 'sad'],
      ['bean', 'Listen! The REAL Swim School starts now!', '잘 들어! 진짜 수영학교는 지금부터야!', 5]
    ]
  },
  {
    id: 'free', ko: '개헤엄은 이제 그만!', en: 'No More Doggy Paddle', lv: 1, go: ['lesson', 'free'], goal: '자유형 수업 통과하기', xp: 60,
    before: [
      ['bean', 'Lesson one! Freestyle!', '첫 번째 수업! 자유형!', 5],
      ['bean', 'Kick, kick, kick! Big arms!', '발은 찰싹찰싹! 팔은 크게 크게!', 5],
      ['me', 'Can I use my ducky float?', '오리 튜브 해도 돼?', 0],
      ['bean', 'Okay. But no crying!', '좋아. 대신 울기 없기!', 5]
    ],
    after: [
      ['me', 'I did it! That was freestyle!', '해냈다! 방금 그거 자유형이었어!', 1, 'win'],
      ['bean', 'Hmm… You pass! Just barely.', '흠… 통과! 아슬아슬하게.', 5],
      ['dad', 'My arms go the wrong way!', '아빠 팔은 왜 거꾸로 돌지?', 2],
      ['bean', 'Dad, you fail. Again.', '아빠, 또 탈락.', 5]
    ]
  },
  {
    id: 'back', ko: '구름 세기', en: 'Counting Clouds', lv: 2, go: ['lesson', 'back'], goal: '배영 수업 통과하기', xp: 40,
    before: [
      ['me', "I don't like this. I can't see the water!", '이건 싫어. 누우면 물이 안 보이잖아!', 4, 'sad'],
      ['mom', 'Look up. What do you see?', '위를 봐. 뭐가 보이니?', 0],
      ['me', 'Clouds… One, two, three…', '구름… 하나, 둘, 셋…', 0],
      ['mom', 'Good. Count the clouds, and kick.', '좋아. 구름을 세면서 발을 차 봐.', 0]
    ],
    after: [
      ['me', 'Twenty clouds! I forgot to be scared!', '구름 스무 개! 무서운 걸 까먹었어!', 1, 'win'],
      ['mom', 'That is the secret.', '그게 바로 비밀이란다.', 0],
      ['dad', 'I counted one cloud. Then I fell asleep.', '아빠는 구름 하나 세고 잠들었어.', 2],
      ['bean', 'Dad!!', '아빠!!', 5]
    ]
  },
  {
    id: 'dive', ko: '사라진 호루라기', en: 'The Lost Whistle', lv: 2, go: ['dive'], goal: '잠수해서 호루라기 찾기', xp: 40,
    before: [
      ['bean', 'Oh no! My whistle!', '안 돼! 내 호루라기!', 3],
      ['bean', 'It fell into the deep, deep sea…', '깊고 깊은 바다에 빠졌어…', 4, 'sad'],
      ['say', '', '늘 씩씩하던 콩 코치가 처음으로 울먹였다.'],
      ['me', "Don't cry, Bean. I will find it!", '울지 마, 콩아. 내가 찾아 올게!', 5],
      ['otter', 'Hold your breath. Follow the letters!', '숨을 꾹 참고, 글자 방울을 따라가 보렴!', 0]
    ],
    after: [
      ['me', 'Look! Here is your whistle!', '짜잔! 네 호루라기!', 1, 'win'],
      ['bean', 'Tweet! Tweet! …Thank you.', '삑! 삑! …고마워.', 1],
      ['bean', 'But you are late for class!', '그래도 수업은 지각이야!', 5]
    ]
  },
  {
    id: 'breast', ko: '개구리 선생님', en: 'Mr. Frog', lv: 3, go: ['lesson', 'breast'], goal: '평영 수업 통과하기', xp: 40,
    before: [
      ['bean', 'Today, a special teacher! Mr. Frog!', '오늘은 특별한 선생님이 오셨어요! 개구리 선생님!', 5],
      ['dad', 'Ribbit! Ribbit!', '개굴! 개굴!', 1, 'win'],
      ['me', 'That is just Dad.', '그냥 아빠잖아.', 0],
      ['dad', 'No, no! I am a frog. Bend, push, glide!', '아니야, 난 개구리야. 굽히고, 밀고, 쭈욱!', 5]
    ],
    after: [
      ['me', 'Ribbit! I swim like a frog!', '개굴! 나 개구리처럼 헤엄친다!', 1, 'win'],
      ['dad', 'Help! My legs are stuck!', '도와줘! 다리가 안 펴져!', 2],
      ['mom', 'Every time…', '또 시작이네…', 0]
    ]
  },
  {
    id: 'town', ko: '첫 번째 대회', en: 'The Splash Cup', lv: 3, go: ['meet', 'town'], goal: '동네 수영 대회에서 3등 안에 들기', xp: 50,
    before: [
      ['me', 'Wow! So many puppies!', '우아! 강아지가 이렇게 많다니!', 3],
      ['max', "Hey, doggy paddle! I'm Max. Catch!", '안녕, 개헤엄! 난 맥스야. 받아라, 물풍선!', 1, 'win'],
      ['ref', 'Stop! Look at my sign.', '그만! 내 팻말을 보세요.', 5],
      ['ref', 'Green is GO. Red is STOP.', '초록은 GO, 빨강은 STOP!', 5],
      ['ref', 'If you throw on red, you get a card.', '빨강일 때 던지면 카드예요.', 5],
      ['ref', 'Two yellow cards, and you are out!', '옐로카드 두 장이면 퇴장입니다!', 5],
      ['bean', "Eyes open! Mouth closed! Or you'll swallow water!", '눈은 뜨고! 입은 다물고! 안 그러면 물 먹어!', 5]
    ],
    after: [
      ['me', 'A medal! A real medal!', '메달이다! 진짜 메달!', 1, 'win'],
      ['max', 'Not bad, doggy paddle. See you at World Splash!', '제법인데, 개헤엄? 월드 스플래시에서 보자!', 5],
      ['bean', "I'm not crying. It's pool water!", '나 우는 거 아니야. 수영장 물이야!', 4]
    ]
  },
  {
    id: 'fly', ko: '나비가 되는 날', en: 'Butterfly Day', lv: 4, go: ['lesson', 'fly'], goal: '접영 수업 통과하기', xp: 40,
    before: [
      ['me', "Butterfly is too hard. I can't do it!", '접영은 너무 어려워. 난 못 해!', 4, 'sad'],
      ['bean', "You can't do it… YET!", '아직 못 하는 거야. 「아직」!', 5],
      ['mom', 'Look at this.', '이것 좀 볼래?', 0],
      ['me', 'A gold medal? Mom, you were a champion?', '금메달? 엄마가 챔피언이었어?', 3],
      ['mom', "I said “I can't” one hundred times, too.", '엄마도 「난 못 해」를 백 번은 말했단다.', 0]
    ],
    after: [
      ['me', 'I can fly! I can fly!', '난다! 내가 날아!', 1, 'win'],
      ['bean', 'You pass! Super pass!', '통과! 슈퍼 통과!', 1],
      ['dad', 'I flew, too. Into the snack bar.', '아빠도 날았어. 매점으로.', 2]
    ]
  },
  {
    id: 'korea', where: 'arena', ko: '아빠의 응원 팻말', en: "Dad's Big Sign", lv: 5, go: ['meet', 'korea'], goal: '전국 어린이 대회에서 3등 안에 들기', xp: 60,
    before: [
      ['dad', 'I made a big sign for you!', '아빠가 응원 팻말을 만들었어!', 1, 'win'],
      ['bean', 'Dad… It says, “GO PUPY!”', '아빠… 「PUPY」라고 썼잖아.', 3],
      ['mom', "Puppy has three P's, honey.", '여보, puppy 에는 P가 세 개예요.', 0],
      ['me', 'I love it anyway!', '그래도 난 정말 좋아!', 1]
    ],
    after: [
      ['me', 'We did it! Thank you for the sign, Dad!', '해냈다! 팻말 고마워, 아빠!', 1, 'win'],
      ['dad', 'P-U-P-P-Y! Now I know!', 'P-U-P-P-Y! 이제 알았다!', 1],
      ['bean', 'Dad, you pass… spelling.', '아빠, 통과… 철자만.', 5]
    ]
  },
  {
    id: 'asia', where: 'sunset', ko: '새 친구', en: 'New Friends', lv: 6, go: ['meet', 'asia'], goal: '아시아 대회에서 3등 안에 들기', xp: 60,
    before: [
      ['me', 'Everybody looks so strong…', '다들 정말 세 보여…', 4, 'sad'],
      ['haru', "Hi! I'm Haru from Japan. I like your cap!", '안녕! 난 일본에서 온 하루야. 모자 멋지다!', 1, 'wave'],
      ['me', 'Thank you! Nice to meet you!', '고마워! 만나서 반가워!', 1],
      ['haru', "Let's race. And then, let's eat!", '시합하자. 그리고 같이 간식 먹자!', 1]
    ],
    after: [
      ['haru', 'You are so fast! Friends?', '너 정말 빠르다! 우리 친구 할래?', 1],
      ['me', 'Friends!', '친구!', 1, 'win'],
      ['dad', 'I made a friend, too. Noodles.', '아빠도 친구 사귀었어. 국수랑.', 1]
    ]
  },
  {
    id: 'world', where: 'night', ko: '그냥 수영학교 놀이야', en: 'It Is Only Swim School', lv: 8, go: ['meet', 'world'], goal: '세계 선수권에서 3등 안에 들기', xp: 80,
    before: [
      ['say', '', '세계에서 가장 큰 수영장. 관중석이 꽉 찼다.'],
      ['me', 'My legs are shaking…', '다리가 덜덜 떨려…', 4, 'sad'],
      ['bean', 'Tweet! Listen! It is only Swim School.', '삑! 잘 들어! 이건 그냥 수영학교 놀이야.', 5],
      ['me', 'Only… Swim School?', '그냥… 수영학교?', 0],
      ['bean', 'Yes! And you already passed.', '응! 그리고 넌 벌써 통과했잖아.', 1]
    ],
    after: [
      ['max', 'I got a red card. Again…', '나 또 레드카드 받았어…', 4, 'sad'],
      ['me', "Stop means stop, Max. Let's practice together!", '스톱은 멈추라는 거야, 맥스. 같이 연습하자!', 0],
      ['max', 'Really? …Thanks, champion.', '정말? …고마워, 챔피언.', 0]
    ]
  },
  {
    id: 'final', where: 'final', ko: '월드 그랜드 파이널', en: 'World Grand Final', lv: 10, go: ['meet', 'final'], goal: '월드 그랜드 파이널에서 1등 하기', first: true, xp: 150,
    before: [
      ['ref', 'Four strokes. One champion.', '네 가지 영법. 단 한 명의 챔피언!', 5],
      ['mom', 'Butterfly, backstroke, breaststroke, freestyle!', '접영, 배영, 평영, 자유형!', 0],
      ['mom', 'You know them all.', '넌 다 할 줄 알아.', 0],
      ['dad', 'You are always my number one.', '무슨 일이 있어도 {me:은/는} 아빠의 1등이야.', 0],
      ['me', "Let's go!", '가자!', 5, 'win']
    ],
    after: [
      ['ref', 'The new world champion!', '새로운 세계 챔피언입니다!', 1],
      ['ref', 'Who is your coach?', '코치가 누구인가요?', 0],
      ['me', 'My little sister, Bean!', '제 동생, 콩이예요!', 1, 'win'],
      ['bean', 'Tweeeeet!!', '삐이이익!!', 1],
      ['say', '', '그리고 일요일 아침, 다시 동네 수영장.', 0, 'town'],
      ['bean', 'Dad! Level one! Blow bubbles!', '아빠! 1단계! 물속에서 방울 불기!', 5],
      ['dad', 'Blub… blub… blub!', '보글… 보글… 보글!', 1, 'sink'],
      ['bean', 'Dad… you PASS!', '아빠… 통과!', 1],
      ['dad', 'I passed! I am a champion!', '통과했다! 아빠도 챔피언이다!', 1, 'win'],
      ['me', 'Again! Again!', '또 하자! 또!', 1, 'win'],
      ['say', '', '끝. 그리고 수영학교는 내일도 문을 엽니다.']
    ]
  }
];

/* 이름표에 쓰는 이름과 목소리(rate 빠르기, pitch 높이) */
const WHO = {
  me: { ko: '나', en: '', col: '#ff5a4e', rate: 0.9, pitch: 1.25 }, bean: { ko: '콩이', en: 'Coach Bean', col: '#ff5fa8', rate: 0.98, pitch: 1.6 }, dad: { ko: '아빠', en: 'Dad', col: '#c98a35', rate: 0.86, pitch: 0.62 }, mom: { ko: '엄마', en: 'Mom', col: '#1fa396', rate: 0.88, pitch: 1.05 },
  max: { ko: '맥스', en: 'Max', col: '#1d6bff', rate: 0.98, pitch: 1.15 }, haru: { ko: '하루', en: 'Haru', col: '#e07a2c', rate: 0.92, pitch: 1.35 }, ref: { ko: '심판 펭귄', en: 'Referee', col: '#2b3a63', rate: 0.9, pitch: 0.8 }, otter: { ko: '수달 아저씨', en: 'Mr. Otter', col: '#8a5a3c', rate: 0.86, pitch: 0.75 }, say: { ko: '', en: '', col: '#2b3a63' }
};

/* 콩이의 한마디: 수업의 별 3·2·1 개, 대회에서 이겼을 때·졌을 때, 퇴장당한 까닭(FOULS)마다 */
const BEAN_SAYS = {
  3: [['Wow! Super pass!', '우아! 슈퍼 통과!'], ['Perfect! Who taught you? Me!', '완벽해! 누가 가르쳤게? 나야 나!']],
  2: [['You pass! Good job!', '통과! 잘했어!'], ['Nice! But no snacks yet!', '좋아! 간식은 아직 안 돼!']],
  1: [['You pass… just barely.', '통과… 아슬아슬하게.'], ['Again! Again!', '다시! 다시!']],
  win: [['That is MY student!', '내 제자라고요!'], ['Tweet! Champion!', '삑! 챔피언!']],
  lose: [['Not today. Try again tomorrow!', '오늘은 아니네. 내일 또 하자!'], ["You haven't won… YET!", '못 이긴 게 아니야. 「아직」이야!']],
  stop: [['Red means STOP. Say it!', '빨강은 STOP! 따라 해!'], ['Wait for GO, okay?', 'GO 가 나올 때까지 기다리기, 알았지?']],
  early: [['Listen for the beep!', '삐 소리를 잘 듣고 출발!'], ['Too early! Wait for it…', '너무 빨라! 기다렸다가… 지금!']],
  guess: [['Slow down. Think first!', '천천히! 먼저 생각하고 누르기!'], ['No guessing! Read it first!', '찍기 없기! 먼저 읽어 보기!']]
};
