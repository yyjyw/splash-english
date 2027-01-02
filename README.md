# Splash English

헤엄치면서 영어를 배우는 3D 어린이 게임(초등 1학년부터). 강아지 핍이 물 위에 떠 있는 말을 듣고 읽고 고르며 Splash School 을 헤엄쳐 나간다.

- 하는 곳: <https://yyjyw.github.io/splash-english/> (`main` 에 올리면 1~2분 뒤 저절로 바뀐다)
- 홈 화면에 추가하면 앱처럼 전체 화면으로 열리고, 한 번 놀아 본 단계는 인터넷이 없어도 된다.
- **게임 화면에는 영어만 나온다.** 뜻은 그림과 목소리와 몸짓으로 알려 준다.
- 광고도, 계정도, 밖으로 보내는 정보도 없다. 기록은 그 기기에만 남는다.

## 놀이 방법

핍은 저절로 앞으로 헤엄친다. 손가락으로 민다.

| 손짓 | 하는 일 |
|---|---|
| ← → 밀기 | 레인 바꾸기. 고른 답이 있는 레인으로 헤엄쳐 들어간다 |
| ↑ 밀기 | 물 위로 뛰어오르기(통나무 넘기) |
| ↓ 밀기 | 잠수하기(줄 아래로 지나가기, 물속 조개 줍기) |
| 톡 누르기 | 대시! 답을 일찍 정하면 톡 눌러 먼저 달려간다("Quick!" 덤) |

컴퓨터에서는 화살표 키와 스페이스바를 쓴다.

- **공기 방울 3개.** 틀리면 물을 먹고 하나가 터진다. 다 터지면 가라앉고, 올리브 코치가 튜브를 타고 건지러 온다. 구조 문제를 맞히면 다시 올라와 이어서 헤엄친다. 틀린 문제는 조금 뒤에 한 번 더 나온다.
- **별 3개.** 한 번에 맞힌 비율로 받는다. 한 단계를 깨면 다음 단계가, 별 3개를 받으면 같은 단계의 은메달·금메달 판이 열린다. 은·금 판은 더 빠르고 문제도 어렵다. 월드 1 에서 모을 수 있는 별은 90개(10단계 × 3메달 × 3개).
- **난이도는 아이에게 맞춰진다.** 처음에 영어 수준(1·2·3)을 고르면 거기서 시작하고, 맞히면 어려운 문제가, 틀리면 쉬운 문제가 온다. 문제마다 난이도가 1~5 로 매겨져 있다.
- **시합(School Cup).** 맞히면 상대가 처지고 아이템(Turbo fins, Bubble trap, Banana peel, Big wave, Magic ring)을 받는다. 둥근 단추를 눌러 쓴다. 심판 플랩의 규칙("No jumping!")을 어기면 옐로카드, 두 장이면 레드카드로 퇴장당한다. 1등을 하면 너구리 맥스가 친구가 된다.
- **시합은 질 수도 있다.** 상대는 내 빠르기를 따라오고, 맞히면 처지고 틀리면 앞선다. 로봇으로 재면 95% 맞히면 늘 1등, 75%면 열에 여덟, 55%면 열에 넷, 35%면 열에 하나쯤 1등이다. 마지막 문제를 앞두고 1등이면 상대가 바짝 쫓아온다(`src/play/race.js` 의 `WHO`·`move`). 시합 여덟 판의 짜임은 저마다 다르고, 맥스는 5-10 부터 바나나를 던지지 않으며 결승(6-10)에는 나오지 않는다. 금·토요일의 Daily 도 시합이다.
- **새 장애물.** 월드 2 떠다니는 통, 3 옆으로 걷는 게, 4 옆 물살, 5 뛰자마자 잠수, 6 돌고래(`src/play/segs.js` 의 `more`). 은·금 판은 더 촘촘하고 앞 월드 것도 섞인다.
- **기다림 줄이기.** 레인을 고르고 가만히 있으면 저절로 빨라진다(`glide`). 답한 다음에는 바른 답을 1~2초 보여 주고 다음으로 간다. 다른 날에 또 틀린 문장은 사흘 쉬었다 나온다.
- **Perfect.** 장애물에 바짝 다가가 뛰거나 잠수하면 조개를 더 받고, 이어 갈수록 커진다.
- **황금 오리.** 단계마다 메달별로 하나씩 180마리가 숨어 있다. 8 · 30 · 90마리를 모으면 물길 꼬리를 받는다. 나머지 꼬리는 조개로 산다(`src/ui/texts.js` 의 `TRAILS`). 레벨 9 부터는 오를 때마다 조개 상자를 받는다.
- **처음 켠 아이**는 이야기보다 먼저 헤엄부터 친다. 첫 문제는 그림 카드이고, 옆으로 한 번 쓸 때까지 기다려 준다.
- **조개**로 친구(미소·빈·아빠·올리브·플랩)와 수영 모자를 산다. 친구마다 잘하는 것이 다르다.
- **철자(Spell It).** 한 판에 한 번, 방금 답한 낱말을 글자로 다시 써 본다. 코치가 문장을 읽어 주고, 빈 낱말의 글자(sh·ee·ar 같은 소리 묶음은 한 덩어리)를 레인에서 차례로 고른다. 실력이 낮으면 모음과 소리 묶음 두세 개만, 높으면 낱말 전체를 쓴다. 문제는 따로 적지 않고 답이 한 낱말(3~8글자)인 답 카드 문제에서 저절로 만들어진다(`src/play/words.js` 의 `graphs`·`NEAR`·`spellable`, `src/play/segs.js` 의 `Spell`, `src/play/stage.js`). 헷갈리는 보기는 정답과 첫 글자가 달라야 한다.
- **따라 말하기(Say It).** My Book 과 결과 화면의 빨간 마이크. 문장을 듣고 → 따라 말하고 → 내 목소리와 본보기를 이어 듣는다. 발음을 채점하지는 않고, 소리 내어 말했는지만 본다(하루 열 문장까지 조개 덤). 녹음은 한 번 들려주고 버리며 기기 밖으로 나가지 않는다(`src/audio/echo.js`, `src/main.js` 의 `sayIt`).
- **아이 셋까지 따로 저장.** 첫 화면의 얼굴 단추로 고른다. 실력·별·조개·문장 책이 아이마다 따로다(`src/core/save.js` 의 `ME`·`players`·`switchTo`).
- **관중.** 물가의 관중은 늘 몸을 흔들고, 맞히면 뛰고, 세 번 연달아 맞히면 물길을 따라 파도타기 응원을 한다(`src/world/scenery.js` 의 `uCheer`·`uWave`).
- **Fix-It** 은 틀린 문장만 모아 다시 푸는 판, **My Book** 은 배운 문장을 다시 듣는 책, **For grown-ups**(설정 안)는 며칠 뒤에도 얼마나 기억하는지, 무엇을 틀렸는지 보여 주는 어른용 화면이다.

## 오래 남게 하는 장치

| 기준 | 근거 | 게임에서 |
|---|---|---|
| 다시 읽기보다 떠올려 답하기 | 초등 5학년 교실 연구에서 7일 뒤 시험 67 % 대 49 %([PMC12372469](https://pmc.ncbi.nlm.nih.gov/articles/PMC12372469/)) | 모든 되풀이는 문제로 묻는다 |
| 날짜를 띄워 여러 번 | 외국어 학습 실험 48개를 모은 분석에서 중간 이상의 효과([Kim](https://ir.lib.uwo.ca/etd/8600/)). 8~9세는 하루 뒤든 여드레 뒤든 비슷했고, 다시 보는 것 자체가 중요했다([Cambridge](https://www.cambridge.org/core/product/DFAD98F9D5B1547579EA1CC7D339B85D/core-reader)) | 틀린 문장은 그 판에서 한 번 더, 그다음 1 · 3 · 7 · 16 · 35 · 80일 뒤. 처음부터 맞힌 문장은 7일이나 16일 뒤부터 |
| 말로 나오게 하려면 만들어 보기 | 뜻을 떠올리는 연습은 이해에, 낱말을 떠올리는 연습은 표현에 도움(대학생 연구, [Yanagisawa](https://www.jstage.jst.go.jp/article/katejournal/30/0/30_11/_article)) | 되풀이할 때 고르기 → 듣고 문장 만들기(`Recall`) → 철자(`Spell`)로 묻는 법이 바뀐다 |
| 너무 어렵지 않게 | 초등 5학년 적응형 연습 프로그램은 정답률 75 %쯤에 맞춘다([PMC10299571](https://pmc.ncbi.nlm.nih.gov/articles/PMC10299571)) | 처음 만난 문제로만 실력을 어림하고, 쉬워진 되풀이와 조금 어려운 새 문제를 섞는다 |

- 기억표는 `src/core/save.js` 의 `S.mem`(문장마다)과 `S.ret`(며칠 뒤에 맞힌 비율). 되풀이를 끼우는 곳은 `src/play/stage.js` 의 `weave`·`review`·`buildDaily`. 처음 하는 단계에는 둘, 이미 깬 단계에는 넷, Daily 에는 여덟까지 들어간다.
- My Book 의 보라색 구슬은 다른 날에 다시 맞힌 만큼 찬다.
- `node tests/learn.mjs` 의 어림: 하루 두 판, 일주일에 닷새, 12주를 하면 몰랐던 문장 가운데 120~150개가 쉰 지 한 달 뒤에도 남는다(이 장치가 없던 판은 같은 시간에 90~125개). **가상의 아이로 견준 값이지 실제 효과를 잰 것이 아니다.** 진짜 효과는 For grown-ups 의 기록으로 본다.

## 월드 1 「Splash School」

| 단계 | 배우는 것 | 놀이 |
|---|---|---|
| 1 Get Ready! | 물건의 쓰임(You wear goggles to see underwater.) | 답 카드 |
| 2 Who Is It? | 생김새와 하고 있는 일(She is wearing a red cap.) | 물 위의 친구 찾기 |
| 3 Snack Rush | 공손하게 주문하기(I'd like two hot dogs, please.) | 주문을 듣고 모으기 |
| 4 Say It Right | 낱말 순서(Can I borrow your goggles?) | 문장 만들기 |
| 5 Free Swim! | 몸 움직이기(Kick your legs.) — 자유형을 배운다 | 구령에 맞춰 젓기 |
| 6 What Happened? | 지난 일(Bean lost her duck.) | 짧은 장면을 보고 답하기 |
| 7 Where Is Bean? | 자리(She is between two balls.) | 숨은 친구 찾기 |
| 8 Why? Because! | 까닭(…because it's hot today.) | 답 카드 |
| 9 Chat Relay | 대화 이어 가기(Yes, I'd love to.) | 대답 고르기 |
| 10 School Cup | 모두 섞어서 | 맥스와 시합 |

## 월드 2 「Jungle River」

월드 1 의 School Cup 을 마치면 열린다. 어제 있었던 일을 이야기하는 법을 배우고, 3단계에서 배영을 배운 뒤로는 누워서 헤엄친다. 지도는 같은 물길에 정글 옷을 입힌 섬(`ISLE2=1 tools/art/island.py` → `map0b`~`map6b`)이다.

| 단계 | 배우는 것 | 놀이 |
|---|---|---|
| 1 Jungle Diary | -ed 로 끝나는 지난 일(Yesterday, we sailed to Jungle River.) | 답 카드 |
| 2 What Did You See? | 모양이 바뀌는 지난 일(went, saw, ate, found) | 답 카드, 문장 만들기 |
| 3 Back Float! | 몸의 자리(Lie on your back and look up at the sky.) — 배영을 배운다 | 구령에 맞춰 젓기 |
| 4 Did You? I Didn't! | 지난 일을 묻고 아니라고 말하기(Did you see the parrot?) | 문장 만들기, 답 카드 |
| 5 Story Time | 차례대로 이야기하기(First, then, finally, when, while, until) | 답 카드, 문장 만들기 |
| 6 Who Did It? | 단서 듣기(The thief was wearing a red cap.) | 범인 찾기 |
| 7 Jungle Market | 몇 개·얼마나(How many bananas did you buy?) | 주문을 듣고 모으기 |
| 8 When I Was Little | 예전과 지금(could, used to, had to) | 답 카드, 문장 만들기 |
| 9 Campfire Tales | 두세 문장짜리 이야기를 읽고 답하기 | 답 카드 |
| 10 River Race | 모두 섞어서 | 맥스와 시합 |

단계 번호는 처음부터 이어 센다(`2-1` 은 11번). 문제는 `src/english/w2a.js`·`w2b.js`, 이야기는 `src/english/story2.js`, 물가 풍경은 `tools/art/lands.py` 의 `jungle`·`ruins`·`market`·`canyon`, 하늘은 `make_skies.py` 의 `j…` 여섯 장.

## 월드 3 「Coral Bay」

월드 2 의 River Race 다음에 열린다. 둘을 견주고 여럿 가운데 으뜸을 말하는 법을 배우고, 3단계에서 평영을 배운 뒤로는 평영으로 헤엄친다. 지도는 산호·등대·난파선이 있는 섬(`ISLE3=1 tools/art/island.py` → `map0c`~`map6c`)이다.

| 단계 | 배우는 것 | 놀이 |
|---|---|---|
| 1 Bigger or Smaller? | 둘을 견주기(A whale is bigger than a crab.) | 답 카드, 문장 만들기 |
| 2 The Biggest of All | 으뜸(the biggest, the fastest, the most) | 답 카드, 친구 찾기 |
| 3 Frog Kick! | 몸 쓰는 차례(Pull, breathe, kick, glide.) — 평영을 배운다 | 구령에 맞춰 젓기 |
| 4 Good, Better, Best | better·worse, more·most, as … as | 답 카드, 문장 만들기 |
| 5 Reef Riddles | 수수께끼(I have eight arms. What am I?) | 그림 답 카드, 친구 찾기 |
| 6 Whose Is It? | 누구 것(mine, yours, his, hers, ours, theirs) | 친구 찾기, 답 카드 |
| 7 Treasure Hunt | 자리 말(between, behind, through), 수 견주기 | 주문을 듣고 모으기 |
| 8 Too Big, Not Big Enough | too · enough · so … that | 답 카드, 문장 만들기 |
| 9 Letters in Bottles | 짧은 편지를 읽고 답하기 | 답 카드 |
| 10 Bay Cup | 모두 섞어서 | 맥스와 시합 |

문제는 `src/english/w3a.js`·`w3b.js`, 이야기는 `src/english/story3.js`, 물가 풍경은 `tools/art/lands.py` 의 `reef`·`wreck`.

## 월드 4 「Frosty Fjord」

월드 3 의 Bay Cup 다음에 열린다. 앞으로 할 일과 일어날 일, 까닭과 조건을 말하는 법을 배우고, 3단계에서 접영을 배운 뒤로는 접영으로 헤엄친다. 지도는 통나무집·이글루·빙산이 있는 눈 섬(`ISLE4=1 tools/art/island.py` → `map0d`~`map6d`)이다. 하늘은 눈 덮인 산과 빙산이 보이는 `fmorn`·`fnoon`·`fgold`·`fcandy`·`fsunset`·`fnight`(밤과 노을에는 오로라, `tools/art/make_skies.py` 의 `FROST`)를 쓰고 눈이 내린다.

| 단계 | 배우는 것 | 놀이 |
|---|---|---|
| 1 Tomorrow's Plan | 할 일(I'm going to build a snowman.) | 답 카드, 문장 만들기 |
| 2 What Will Happen? | 앞일(will, won't) | 답 카드, 문장 만들기 |
| 3 Dolphin Kick! | 몸 쓰는 차례(Kick, breathe, dive.) — 접영을 배운다 | 구령에 맞춰 젓기 |
| 4 Because and So | 까닭과 결과(because, so, but) | 답 카드, 문장 만들기 |
| 5 Snow Day | 권하는 말(Let's, Shall we, How about) — 쉬어 가는 단계 | 주문을 듣고 모으기 |
| 6 If It Snows… | 만약(If it snows, we will …) | 답 카드, 문장 만들기 |
| 7 Who Will Win? | 짐작하는 말(I think, maybe, probably) | 친구 찾기, 답 카드 |
| 8 Should, Must, Have To | 해야 하는 일과 하면 좋은 일 | 답 카드, 문장 만들기 |
| 9 Weather Report | 날씨 알림을 읽고 답하기 | 답 카드 |
| 10 Fjord Cup | 모두 섞어서 | 맥스와 시합 |

문제는 `src/english/w4a.js`·`w4b.js`, 이야기는 `src/english/story4.js`, 물가 풍경은 `tools/art/lands.py` 의 `frost`·`ice`.

## 월드 5 「Sunken City」

월드 4 의 Fjord Cup 다음에 열린다. 물에 잠긴 옛 도시에서 세 개의 열쇠를 찾는 이야기로, 해 본 일·그때 하던 일·전해 들은 말처럼 긴 문장을 다룬다. 네 영법을 다 배운 뒤라 접영과 자유형으로 헤엄친다. 지도는 대리석 기둥과 둥근 지붕이 있는 섬(`ISLE5=1 python island.py`, 조각 이름 끝 `e`).

| 단계 | 배우는 것 | 놀이 |
|---|---|---|
| 1 Have You Ever…? | 해 본 일(Have you ever seen a shark?) | 답 카드, 문장 만들기 |
| 2 What Were You Doing? | 그때 하던 일(was diving when …) | 답 카드, 문장 만들기 |
| 3 The One Who… | 가려 말하기(the girl who has a book) | 친구 찾기, 답 카드 |
| 4 It Was Built Long Ago | 만들어진 것(is made, was built) | 답 카드, 문장 만들기 |
| 5 Collect the Clues | 단서 듣고 모으기 — 쉬어 가는 단계 | 주문을 듣고 모으기 |
| 6 He Said That… | 전해 들은 말(Dad said he was hungry.) | 답 카드, 문장 만들기 |
| 7 It Used to Be… | 예전과 지금(used to) | 답 카드, 문장 만들기 |
| 8 Could You Tell Me…? | 공손히 묻기 | 답 카드, 문장 만들기 |
| 9 The Old Story | 옛이야기를 읽고 답하기 | 답 카드 |
| 10 City Cup | 모두 섞어서 | 맥스와 시합 |

문제는 `src/english/w5a.js`·`w5b.js`, 이야기는 `src/english/story5.js`, 물가 풍경은 `tools/art/lands.py` 의 `city`·`palace`.

## 월드 6 「World Championship」

월드 5 의 City Cup 다음에 열린다. 세계 대회에 나가 예선(3단계)·준결승(6단계)·결승(10단계) 세 번 시합한다. 나라와 말, 큰 수, 시각과 날짜, 길 묻기, 인터뷰, 엽서 읽기, 마음을 나타내는 말을 배우고 앞 월드의 문장을 섞어 되짚는다. 지도는 세계 대회 날의 잔치 섬이다: 선수촌 천막, 먹거리 잔치, 응원 언덕, 연습 못, 마스코트 마당, 횃불 언덕, 메달 마당, 잔치 광장, 경기장(`ISLE6=1 python island.py` 의 `g2`~`g9`, 조각 이름 끝 `f`).

| 단계 | 배우는 것 | 놀이 |
|---|---|---|
| 1 Where Are You From? | 나라와 말(She is from Japan. She is Japanese.) | 답 카드, 문장 만들기 |
| 2 Around the World | 큰 수와 세계 이야기 | 답 카드, 문장 만들기 |
| 3 The Heats | 월드 1·2 되짚기 | 예선 시합 |
| 4 What Time Is It There? | 시각과 날짜(a quarter past, on Sunday) | 답 카드, 문장 만들기 |
| 5 Which Way to the Pool? | 길 묻기 — 쉬어 가는 단계 | 친구 찾기, 주문을 듣고 모으기 |
| 6 The Semi-final | 월드 3·4 되짚기 | 준결승 시합 |
| 7 Interview Time | 묻는 말 총정리 | 답 카드, 문장 만들기 |
| 8 Postcards Home | 엽서를 읽고 답하기 | 답 카드 |
| 9 The Night Before | 마음을 나타내는 말, 힘을 주는 말 | 답 카드, 문장 만들기 |
| 10 The Final | 모두 섞어서 | 결승 시합 |

문제는 `src/english/w6a.js`·`w6b.js`, 이야기는 `src/english/story6.js`, 물가 풍경은 `tools/art/lands.py` 의 `grand`·`avenue`.

## Daily Swim

지도 오른쪽 위의 해 단추. 이미 깬 단계들의 문제를 고루 섞은 열 문제짜리 판이고, 틀렸던 문제와 오래 안 본 문제가 먼저 나온다. 하루에 한 번 조개 덤을 주고, 날마다 이어 하면 덤이 커진다(`src/main.js` 의 `daily`, `src/play/stage.js` 의 `buildDaily`).

## 살아 있는 움직임

- **영법** (`src/cast/moves.js`): 팔은 자세 표를 부드럽게 잇는 길을 따라 움직인다(입수 → 미끄러짐 → 당기기 → 되돌리기). 팔뚝·종아리·발은 조금 늦게 따라오고, 배영은 하늘을 보고 눕는다.
- **땅 위** (`src/cast/moves.js`): 발은 땅에 붙이고(`plant`) 몸무게를 이 발 저 발로 옮긴다. 걸음은 뒤꿈치부터 딛는다.
- **귀·꼬리·숨** (`src/cast/actor.js` 의 `life`, `chain`): 스프링 사슬로 흔들리고, 젖으면 처진다.
- **눈과 표정** (`src/cast/actor.js`, `src/gfx/toy.js` 의 `eye`): 시선이 톡톡 옮겨 가고 깜박임과 표정이 스프링으로 바뀐다.
- **털** (`src/gfx/toy.js`): 결을 따라 반짝이고, 헤엄치면 젖어 짙어지고 뭉친다.
- **물** (`src/play/swimmer.js` 의 `feel`): 물결에 뜨고 기울며, 줄을 바꾸면 몸이 눕는다. 놀이 판정에는 영향이 없다.

- **첨벙임** (`src/gfx/splash.js` 의 `crown`, `fan`, `lens`): 물에 떨어지면 물이 왕관처럼 솟고 화면에 물방울이 맺힌다. 팔과 발이 칠 때마다 튀고, 평영·접영은 두 팔 두 발이 함께 친다.
- **문제가 기다려 주기** (`src/play/segs.js` 의 `waits`): 아직 못 골랐으면 문이 다가오지 않고 기다린다. 톡 누르면 바로 간다.

## 애니메이션 영화 같은 화면

유명 애니메이션과 게임의 실제 화면을 옆에 놓고 뒤지는 것부터 하나씩 고친 결과다(참고 그림은 저장소에 넣지 않는다).

- **초점** (`src/gfx/engine.js`): 인물은 또렷하고 뒤는 카메라 렌즈처럼 부드럽게 흐려진다. 문제가 나와 있는 동안은 흐림을 끄므로 답은 언제나 또렷하다.
- **맞닿은 그늘과 색** (`src/gfx/engine.js`): 물건이 맞닿은 틈이 은은하게 어둡고, 그늘은 푸르게, 밝은 곳은 따뜻하게 물든다.
- **얼굴** (`src/gfx/toy.js`, `src/cast/actor.js`): 흰자위와 밝은 눈동자, 살이 접힌 입술, 이와 혀. 인사·이야기·축하 때는 물안경을 이마로 올린다.
- **잎** (`src/world/leaves.js`): 잎 무늬가 있는 면에 작은 잎 다발을 심어 나무와 덤불의 윤곽이 복슬복슬하다.
- **관중의 털** (`src/world/scenery.js`): 가까운 관중은 짧은 털로 덮인다(가장 높은 화질에서만).

화질은 기기 빠르기에 맞춰 저절로 오르내린다. 느리면 먼저 그림의 잘기를, 그다음 화질을 한 단계씩 낮추고, 알맞은 값을 사흘 동안 기억해 다음에 켤 때 거기서 시작한다(`src/gfx/engine.js` 의 `watch`·`ease`). 초점과 그늘은 위의 두 단계, 관중의 털은 맨 위 단계에서만 켜진다.

## 헤엄 화면
- `src/gfx/spray.js`: 물보라. 솟아서 찢어지는 얇은 물막, 포물선을 그리는 방울, 떨어진 자리의 고리(셰이더가 시간으로 셈한다).
- `src/gfx/water.js`: 수면. 선수가 만드는 잔물결과 V 자취, 풀어지는 거품, 물 밑으로 비치는 몸.
- `src/cast/moves.js`·`actor.js`·`src/gfx/toy.js`: 영법 자세, 헤엄칠 때만 바뀌는 몸 비율, 젖고 마르는 털.
- `src/world/crowd.js`: 관중을 한 마리씩 알아보고 저마다 다른 박자로 움직인다. 손가락·발가락과 발바닥 살, 새의 노란 발은 셰이더가 몸 자리에서 그린다(`paws`). 팔 자세 표 `ARM` 은 `tools/art/crowd.py` 의 `ARMS` 와 같아야 한다.
- 가로 화면: 답 카드가 뜨면 카메라가 물러나고(`src/play/run.js` 의 `wq`) 카드 아래끝이 주인공 앞손 위에 오게 자리를 잡는다(`src/play/cards.js` 의 `update`). 낱말 표지판은 세로 화면보다 가까이 띄운다(`src/play/segs.js` 의 `HOLD`).

## 고치기

`src/` 의 파일을 고친 뒤 아래 「묶기」를 하면 게임에 들어간다. `play/`, `index.html`, `sw.js` 는 저절로 만들어지니 손으로 고치지 않는다.

| 고칠 것 | 파일 |
|---|---|
| 빠르기, 공기 방울 수, 생각할 시간, 별 기준, 은·금 난이도 | `src/config.js` |
| 문제: 1~5단계 / 6~10단계, 심판 규칙, 코치의 외침 | `src/english/w1a.js` / `src/english/w1b.js` |
| 단계의 순서·목표·짜임(`plan`)·배경 | `src/english/course.js` |
| 이야기와 대사 | `src/english/story1.js` |
| 물가 구경꾼과 친구들의 짧은 말 | `src/english/lines.js` |
| 문제에 쓰는 그림 이름 | `src/english/pics.js` |
| 친구 값과 소개, 월드 소개, 만든 재료 | `src/ui/texts.js` |
| 레벨이 오를 때 받는 선물 | `src/core/save.js` 의 `PERKS` |
| 화면 모양: 놀이 중의 표시·단추·제목판 / 메뉴·카드·지도 위 단추 | `src/ui/style.css` / `src/ui/screens.css` |
| 메뉴와 카드에 들어가는 내용 | `src/ui/screens.js` |
| 지도의 메달 색, 카메라, 떠다니는 것들 / 구름·무지개·빛 고리 | `src/play/map.js` / `src/play/mapfx.js` |
| 단계마다의 때와 빛(하늘·해·물빛·색감) | `src/world/moods.js` |
| 놀이 규칙 / 시합과 아이템 | `src/play/segs.js`, `src/play/run.js` / `src/play/race.js` |
| 물·빛·그림자 / 캐릭터 재질 / 표정과 몸짓 | `src/gfx/` / `src/gfx/toy.js` / `src/cast/actor.js`, `src/cast/moves.js` |

### 문제 적는 법

맨 앞 숫자가 난이도(1~5)다. 답은 늘 첫 번째에 적고, 게임이 알아서 섞는다.

```js
G(1, 'You wear {} to see clearly underwater.', 'goggles', ['a towel', 'flip-flops'])      // 답 카드. {} 자리에 답이 들어간다
G(3, 'The floor is slippery. What should you do?', 'Walk slowly.', ['Run fast.', 'Jump high.'], { f: 'The floor is slippery, so walk slowly.' })   // f: 맞힌 뒤 읽어 주는 온전한 문장
C(1, 'miso', "I'd like three fish, please.", { fish: 3 }, ['shrimp', 'cheese', 'carrot'])  // 주문 모으기
B(1, 'dad', 'Dad wants to know the time. What does he ask?', 'Do you know the time?', ['are'])   // 문장 만들기. 상황(코치가 읽어 준다), 만들 문장, 헷갈리게 섞는 낱말
```

새 문장을 넣으면 목소리도 만들어야 한다(아래). 목소리가 없는 문장은 소리 없이 글로만 나온다.

## 묶기

```
npm install --no-save three@0.188.0 esbuild@0.28.2
node tools/build.mjs
```

그림·모형·소리를 다시 만드는 도구도 `tools/` 에 있다. 게임만 고칠 때는 필요 없다.

- 캐릭터: `tools/art/make_cast.py`(찰흙 빚듯 모양과 색을 적은 `cast.py` 를 3D 모형으로) → `gltfpack` 으로 줄여 `assets/cast/`
- 물가 풍경: `tools/art/baker.py 이름`(단계마다의 마을은 `lands.py`, 물길을 가로지르는 볼거리는 `crosses.py`, 소품은 `props3.py`~`props6.py`, 구경꾼은 `crowd.py`) → 햇빛·하늘빛·등불을 Blender 로 구워 `assets/world/`
- 단계 지도의 섬: `tools/art/island.py`(열 마을과 물길을 한 섬에 놓고 일곱 토막으로 구워 `assets/world/map0`~`map6`, 물길의 자리는 `src/play/route.json`), 메달 표지 `marks.py`
- 단추·제목판·튜브 테두리·메달·월드 그림: `SPP=64 tools/art/ui.py [이름]`(Blender 로 입체로 그려 `assets/ui/`). 늘어나는 모양은 CSS 의 `border-image` 가 잘라 쓴다
- 물에 뜨는 물건: `tools/art/things.py`, `things2.py`(띠무늬는 `kit.py` 의 `bands`·`candy` 로 또렷하게 나눈다)
- 하늘 `make_skies.py`(구름은 `clouds.py`; 월드 2 는 `JUNGLE`, 월드 4 는 `FROST`, 월드 3·5·6 은 `THEME` 의 산호 바다 `c…`·가라앉은 도시 `s…`·세계 대회 `w…`, 대회의 밤과 노을에는 불꽃놀이), 물결·표면 무늬 `make_textures.py`, 물보라·거품·바닥 그림 `make_water.py`, 간판 `signs.py`
- 얼굴 그림: `tools/art/photo/`, 앱 아이콘: `node tools/art/icon/icon.js`(게임 화면으로 찍는다)
- 목소리: `tools/voice/lines.mjs`(말 모으기) → `tts.py`(읽기) → `check.py`(받아쓰기로 확인) → `pack.py`(묶기). `tts.py` 는 Pocket TTS(`pip install pocket-tts "tokenizers<1" soundfile`)로 읽고, 인물별 목소리는 그 안의 `VOICE` 표에서 고른다. 잘못 읽힌 것만 다시 읽으려면 `REDO=<꼬리표 목록.json> SEED=<수>` 를 준다
- 음악·효과음: `tools/music/compose.py`, `tools/music/sfx.py`

## 검사

playwright 가 필요하다. 몫으로 나누어 함께 돌리면 빠르다.

- `node tests/content.mjs` — 문제마다 그림·목소리가 있는지, 화면 그림이 다 있는지, 보기가 겹치지 않는지, 한글이 섞이지 않았는지(몇 초)
- `node tests/ease.mjs` — 느린 전화기에서 화질이 몇 초 만에 알맞게 내려가는지(바로 끝난다)
- `node tests/learn.mjs` — 날짜를 띄운 복습이 정한 대로 도는지, 만들기 문제의 답이 하나인지, 가상의 아이에게 얼마나 남는지(몇 초)
- `node tests/play.js 0 4` … `node tests/play.js 3 4` — 로봇이 10단계 × 3메달, 30판을 끝까지 헤엄친다(다 맞히는 판, 몇 개 틀리는 판, 많이 틀려 가라앉는 판)
- `node tests/screens.js first` / `own` / `live` / `net` / `offline` — 진짜로 눌러 가며 처음 켠 아이의 길, 친구 사기와 다시 풀기, 소리, 인터넷이 잠깐·오래 끊겼을 때
- `node tests/screens.js screens 390x844` — 화면 크기마다 글이 넘치거나 단추가 가려지지 않는지, 한글이 보이지 않는지

## 가져다 쓴 것

[LICENSES.md](LICENSES.md) 에 모았다. 이야기·등장인물·생김새·문제·음악은 모두 이 게임을 위해 새로 만든 것이고, 다른 게임이나 만화영화와 관계없다.
