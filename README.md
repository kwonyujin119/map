# map

권유진 대시보드 — https://kwonyujin119.github.io/map/

폴더 다섯 개(주소 끝 `#F` `#A` `#R` `#I` `#P`):

| 폴더 | 내용 | 자료 |
|---|---|---|
| F · Fire Data | 인천 화재 통계 2020–2025(소방서별, 연도별, 대형화재 48건) · 전국 10년 | `data/fire.json` (test0 교안 1002 · 002 에서 옮김) |
| A · Claude Agent AI | 내 Claude API 키로 대화(Opus 5.6 · Sonnet 5.6 · Haiku 5.5) | 키는 브라우저 localStorage 에만 저장, 요청은 api.anthropic.com 으로만 |
| R · Reference | eh 자료실의 링크 124개 · 이미지 | kwonyujin119.github.io/eh/data/*.json 을 그때그때 읽음 |
| I · ICTC DashBoard | 현장지휘관 대시보드 v29 공개용 | `i/index.html` 을 그대로 보여 줌 |
| P · Presentation | test0 교안 · 문서 · 커밋 | 공개 GitHub API(비로그인 시간당 60회, 5분 기억). P 를 열거나 찾기를 쓸 때만 묻는다 |

## 쓴 공개 라이브러리(`vendor/`, CDN 없음)

| 라이브러리 | ★(2026-12-30) | 라이선스 | 쓰는 곳 |
|---|---|---|---|
| [Tabler](https://github.com/tabler/tabler) 1.8.2 | 42k | MIT | 화면 틀(가로 내비 · 카드 · 격자). 쓰는 규칙만 남김 |
| [Tabler Icons](https://github.com/tabler/tabler-icons) 3.56.0 | 20k+ | MIT | 아이콘(페이지 안 SVG) |
| [Apache ECharts](https://github.com/apache/echarts) 6.1.0 | 68k | Apache-2.0 | 차트(F 를 열 때만 실행). 쓰는 차트만 묶음 `vendor/echarts-map-6.1.0.min.js` |
| [Anthropic TypeScript SDK](https://github.com/anthropics/anthropic-sdk-typescript) 1.25.0 | — | MIT | A 채팅(A 를 열 때만 불러옴) |

## 다시 만드는 법

- `src/index.template.html` 을 고친 뒤 `python3 src/build.py <tabler-icons/icons/outline 폴더>` → `index.html`
- CSS 줄이기: `node src/purge.mjs vendor/tabler-1.8.2.min.css index.html vendor/tabler.purged.css` (purgecss 필요)
- 차트 묶음: `npx esbuild src/charts.js --bundle --format=iife --minify --legal-comments=none --outfile=vendor/echarts-map-6.1.0.min.js` (echarts 필요. 첫 줄의 출처 표시를 다시 붙인다)
- 채팅 묶음: `npx esbuild src/chat.js --bundle --format=esm --minify --outfile=vendor/claude-chat.js` (@anthropic-ai/sdk 필요)

## 2100 디자인 (v3)

- 유니버스 버전 배경: `src/space.js` → `vendor/space.js`. 코드로 그린 일곱 장면(성운과 은하 · 블랙홀 · 푸른 노을의 사막 행성 · 고리 행성 · 소행성대 · 오로라 행성 · 별이 태어나는 기둥). 홈에서는 16초 머문 뒤 플래시오버 막(가스 4초 → 화재 8초 → 걷힘 2초, `src/flame.js`)이 화면을 채우고 그 뒤에서 다음 장면으로 바뀐다. 폴더에서는 성운만. 열 때마다 지난번 다음 장면부터. 휴대폰 초당 약 15장, 컴퓨터 25장
- 글꼴: Orbitron 700/900 · JetBrains Mono 500 (SIL OFL 1.1, `vendor/fonts/`).
- 효과: 유리 판 + 마우스를 따라가는 빛, HUD 모서리, 폴더 타일 테두리 빔, 캐릭터 둘레 3D 궤도 구슬, 스캔 빛, 제목 글자 스크램블, 독 확대, 화면 전환(View Transitions), 단축키 H F A R I P.
- 효과 기법 출처: eh 허브 「3D·효과」 탭(보더 빔 5-46, 독 확대 5-47, 텍스트 스크램블 5-52, 레이더 스캔 5-73, 궤도 아이콘 5-71, 스포트라이트 카드 5-78).
- `prefers-reduced-motion` 이면 모두 멈춘 화면.

- 배경 그림: `assets/bg/orbit.webp`(F·P 화면) — eh 자료실 4-282, AI 생성 · 자체 제작 · 교육용 자유 이용.
- 기관 심벌: `assets/sym/`(인천소방본부 · 지휘역량강화센터 · 인천소방학교 IFA — eh 자료실 심벌 4 · 5 · 6번, 기관 상징물 원형 그대로 · 교육 참고용 / 47 플랫폼 — SACHIL:47 앱 아이콘)
- DPV 아이콘: `assets/sym/dpv.webp` — test0 앱 아이콘(app/icons/icon-192.png)

- 앱 아이콘(`assets/app/`): ChatGPT 웹으로 만든 유리 불꽃 그림
- V. Fire 캐릭터(`assets/kyj-fire.webp`): ChatGPT 웹으로 만든 방화복 그림의 배경을 오려 낸 것
- 파이어 버전 배경: `src/fire.js` → `vendor/fire.js`(고를 때만 내려받음). 불길을 매 순간 계산하고(WebGL2 유체 — 부력 · 소용돌이 · 연소 · 가스층) 네 공간에 놓는다: 구획실(구석의 불 → 연기층 → 롤오버 → 플래시오버 → 최성기 → 배연) → 밤의 건물 창문 분출 → 복도 롤오버 → 밤의 산불. 불빛이 벽 · 바닥을 비춘다. 새로 열면 구획실부터, 가스 4초 → 화재 8초(폴더에 다녀오면 보던 장면을 잇는다). 시간은 연출용으로 압축한 것이라 교육용 시간으로 쓰지 않는다. 불꽃 결은 `assets/bg/fire-wide.webp`(ChatGPT 웹 그림). WebGL2 를 못 쓰는 기기는 `src/flame.js` 로 그린다
- V. Cyber 캐릭터(`assets/47ai.webp`): SACHIL:47 앱의 47 AI 전신 그림(test0 `assets/47ai/47ai-v1-turnout.webp`), 배경은 코드로 그림
- 후드(음성 비서 · "자비스"로 불러도 됨): 홈의 불덩이(또는 홈 버튼 메뉴의 마이크)를 누르면 아이콘이 뭉쳐 켜지고, 다시 누를 때까지 다른 폴더에서도 떠서 한국어 음성을 듣는다. 마이크를 한 번 허용한 기기에서는 누르지 않고 "후드"라고 불러도 켜진다(앱이 화면에 떠 있을 때만). 대화는 무전 교신처럼 화면에 글자로 나온다(저장 안 함). 음성 인식은 브라우저 기능(크롬은 구글 서버에서 처리)
- 후드 구체 디자인: [ElevenLabs UI](https://github.com/elevenlabs/ui) Orb(MIT, ★2.5k)의 꽃잎 · 고리 · 색띠 구조를 바탕으로 불꽃 모양 셰이더를 새로 씀
- 후드 목소리(`assets/voice/`): 공개 음성 모델 [Supertonic 3](https://huggingface.co/Supertone/supertonic-3)(OpenRAIL-M)로 미리 만든 합성 음성 146개. 문구를 바꾸면 `src/voice.py` 로 다시 만든다. 녹음이 없는 문구는 브라우저 음성이 대신 읽는다
- 버전 아이콘(`assets/ver/`): 유니버스 · 파이어 · 사이버 · 유토피아 버전의 전체 화면을 찍어 줄인 그림
- 앱 설치 단추: 홈 왼쪽 아래. 크롬 · 엣지는 설치 창이 바로 뜨고, 다른 브라우저는 설치 방법을 보여 준다. 설치한 뒤와 앱 안에서는 숨는다
- 후드는 그 자체로 AI 에이전트다(A 폴더를 거치지 않는다). 클로드 키가 있는 기기에서는 짧고 분명한 명령("레퍼런스 열어 줘")만 바로 하고, 나머지 말은 모두 클로드가 답한다. 화면 열기 · 교안 번호로 열기 · 찾기 · 내 컴퓨터에서 찾기 · 잠그기는 답과 함께 스스로 한다(`src/chat.js` `createHood`). 화재 통계와 교안 제목 목록을 알고 있다. 키는 후드의 "클로드 연결"(또는 A 폴더)에서 넣고 그 기기에만 저장한다. 키가 없으면 정해진 명령만 된다. 후드를 부른 말과 대답 뒤 40초 안의 말만 클로드로 보낸다
- 후드와 A 폴더의 연결: 키는 A 폴더에 넣는 즉시 이 기기에 저장되고, 서로 나눈 말을 다음 질문에 붙여 이어 간다(창을 닫으면 사라짐). 후드에게는 `data/fire.json` 의 요약 숫자도 준다.
- 무전 약속: "사륙(46)"은 알겠나?, "사칠(47)"은 알겠다. 후드는 사륙에 "사칠"로 답하고, 말끝에 붙으면 앞말을 처리한 뒤 "사칠"로 시작한다. 교관이 말한 "사칠"에는 신호음만 낸다.
- 자유 대화의 목소리(`vendor/hood-voice.js`): 녹음과 같은 Supertonic 3 모델을 브라우저 안(onnxruntime-web, MIT)에서 돌린다. 클로드 키가 있는 기기에서만 npm 저장소에서 약 140MB 를 한 번 받아 보관함 `map-voice-1` 에 두고(이동통신망 · 데이터 절약이면 안 받음), 파일마다 SHA-256 을 확인한다. 받기 전이거나 기기가 느리면 브라우저 음성으로 대신한다.
- 사이버 버전: `src/cyber.js`(장면) + `src/cyber-rig.js`(47 AI 몸짓 · 표정) → `vendor/cyber.js`. 사이버를 고를 때만 내려받는다. 장면 여덟(네온 거리 → 심해 해구 → 비 젖은 골목 → 해돋이 벌판 → 데이터 터널 → 회로 설원 → 도시 상공과 홀로그램 고래 → 가상 화재 훈련장)이 18~24초마다 몸짓이 끝난 뒤 바뀌고, 열 때마다 지난번 다음 장면부터 시작한다. 표정은 장면 · 몸짓 · 후드 상태(듣기 · 생각 · 말하기)를 따른다. 원본에서 나눈 조각과 코드로 그린 손은 `src/rig47.py` → `assets/47rig2.webp`. 오른손에 태블릿이 있어 거수경례 대신 목례를 한다. 고치면 `npx esbuild src/cyber.js --bundle --format=esm --minify --outfile=vendor/cyber.js`. `src/space.js` · `src/fire.js` 도 같은 방법으로 묶는다. 몸짓은 바닥 파동과 풍경 빠르기를 바꾸고, 바이저에는 장면의 빛이 비친다
- 교관 그림(유니버스 · 파이어)은 몸을 고쳐 그리지 않고 그림 전체를 움직인다. 5~10초마다, 캐릭터를 누를 때, 후드가 대답할 때 나온다.

## 캐릭터 몸짓 · PC 듣기
- 몸짓은 용수철 계산으로 움직인다(눈 → 허리 → 몸통 → 머리 → 팔 → 손 차례로 출발하고, 체중이 한쪽 발로 실린다). 47 AI 만 관절이 있고, 권유진 그림 두 장은 사진 같은 그림이라 몸 전체만 움직인다(얼굴 · 팔다리를 일그러뜨리지 않는다).
- PC: 마이크를 한 번 허용하면 다음부터 저절로 "후드"를 기다리고, 창이 가려지거나 내려가 있어도 듣는다. "마이크 꺼"라고 하면 다시 켤 때까지 저절로 켜지 않는다.

## 안드로이드 앱(`android/`, `app/map.apk`)
웹 앱은 화면이 꺼지면 마이크를 쓸 수 없어서, 폰에서는 따로 만든 앱이 "후드"를 기다린다.
- `EarService` 가 마이크 소리를 `HoodEar`(작은 신경망, `assets/hood.bin` 0.7MB)로 폰 안에서만 계산한다. 소리는 저장하거나 보내지 않는다. 부르면 화면을 켜고 `MainActivity`(MAP 웹 화면)를 잠금 화면 위에 띄운다. 폰 잠금은 풀리지 않는다.
- 웹 화면은 `window.MapNative` 가 있으면 앱 안이라고 알고, 폰의 음성 인식을 브라우저 음성 인식처럼 쓴다. `hoodring` → `called()` → `hoodcall` 순서로 대답한다.
- 화면 내용은 늘 배포된 웹을 읽으므로, 웹만 고치면 앱을 다시 깔 필요가 없다. `android/` 를 고쳤을 때만 `android/build.sh`(버전 숫자를 올린다)로 다시 만들어 `app/map.apk` 를 바꾼다.
- 서명 파일은 공개 저장소에 두지 않는다. 같은 서명 파일로 만들어야 지우지 않고 덮어 설치된다.
- 학습(`android/train/`): `gen.py`(합성 목소리) → `train.py 1 48 24 100` → 신호음 · 두드림을 더해 `train.py 1 52 14 5000 <앞 모델> 2.5e-3` → 말끝 뒤 침묵을 더해 `train.py 1 60 14 9000 <앞 모델> 2.5e-3` → `eval.py`(학습에 없는 목소리) · `tone.py`(신호음 17가지) → `export.py`.
- 기준 0.6 을 세 번 이어 넘을 때: 조용한 곳 47/48, 시끄러운 곳(8dB) 40/48, 비슷한 말 헷갈림 3~5/180, 이어 말하기 4.4분에 잘못 켜짐 0번, 신호음 8.5분에 0번. 모두 합성 목소리이고 기준도 이 표를 보고 골랐으므로 실제 목소리에서는 다를 수 있다.
- 시험: `android/` 가 바뀌면 `.github/workflows/android.yml` 이 가상 폰에서 화면을 끄고 "후드"를 들려준다. 말소리는 파일로 넣으므로 실제 마이크는 시험하지 못한다.

## 찾기
- Ctrl+K · `/` · 홈 버튼의 돋보기 · 후드에게 "○○ 찾아 줘". 교안(test0) · 자료실 링크(eh) · 폴더와 아이콘을 번호 · 낱말 · 초성으로 찾는다. 최근 연 것 6개는 이 기기에만 저장한다.
- 후드에게 "204번 교안 열어 줘"라고 하면 바로 연다. 같은 번호가 여럿이면 찾기 창에 늘어놓는다. 세 번 이어 못 알아들으면 쓸 수 있는 말을 알려 준다.

## V. Utopia
- 2500년 미래도시. 캐릭터 없이 배경만 나온다. 사이버에서 왼쪽으로 밀거나, 구름의 아이콘, "유토피아로 바꿔 줘"로 바꾼다. 누르면 가까운 사람 · 로봇이 손을 흔들고 새가 날아오른다.
- 크기는 실제 미터로 맞춘다: 탑 350~540m · 층고 3.6m · 사람 1.2~1.9m. 해는 왼쪽 앞 28° 높이 하나이고, 멀수록 공기 색(해 쪽은 노랗게, 반대쪽은 푸르게)이 짙어진다. 새로 넣는 것도 이 크기와 빛을 따른다.
- 장면은 `src/utopia.js`(three.js, MIT), 사람 · 동물 · 로봇 · 나무를 푸는 코드는 `src/utopia-actors.js`. 고치면 `npx esbuild src/utopia.js --bundle --format=esm --minify --legal-comments=eof --outfile=vendor/utopia2.js` 로 다시 묶는다(`vendor/utopia.js` 는 배포 전에 열어 둔 옛 화면용이라 다음 판에서 지운다). `create` 의 쓰는 법이 바뀌면 파일 이름의 숫자를 올린다.
- `assets/utopia/`(약 0.77MB): `actors.bin`(몸 · 걸음 · 가까운 나무) · `trees.webp`(먼 나무 그림판) · `leaf.webp` · `sky.webp`(구름). 만드는 법은 `tools/utopia/`. 이 버전을 처음 고를 때 한 번만 받아 `LIB` 보관함에 둔다. 파일을 바꾸면 `utopia.js` 의 `?v=` 숫자를 올린다.
- 부하: 같은 것은 묶어 그리고, 화면 밖 사람 · 나무는 건너뛰고, 걸음은 그래픽 칩이 계산하고, 땅 · 도시 그늘은 처음 한 번, 물에 비친 모습은 작은 그림에 네 장마다 그린다. 가까운 것부터 그리고 하늘은 맨 뒤에 그린다. 30장/초, 느리면 해상도를 낮춘다.
- 출처: 사람 몸과 옷은 MakeHuman(CC0), 걸음은 CMU 모션 자료("The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217."), 나무 뼈대와 잎은 ez-tree(MIT). 동물 · 로봇 · 탈것 · 도시 · 구름은 직접 계산해 만들었다.

## 내 컴퓨터 찾기
- 창을 열 때마다 허용된 폴더를 뒤에서 다시 훑는다(2분이 지났을 때). 폴더를 꺼낼 때는 목록이 아니라 그때의 폴더를 읽는다.
- 컴퓨터의 크롬 · 엣지에서만 보인다(구름의 돋보기 아이콘). 고른 폴더의 이름 목록을 `pc-worker.js` 가 만들어 이 브라우저(IndexedDB `map-pc`)에 두고 찾는다. 읽기만 하며 어디에도 보내지 않는다. 폴더마다 40만 개까지, 숨김 폴더 · node_modules · AppData 는 뺀다.
- 끌면 복사본이 나온다(`DownloadURL`, 크롬 계열 전용, 한 번에 하나). 폴더는 압축하지 않고 묶은 zip 으로 나온다. 200개 · 30MB 까지는 올려 두면 미리 묶고, 더 크면 한 번 끌어 묶은 뒤 다시 끈다.
- 바탕 화면 · 문서 · 다운로드 · 사용자 폴더 · C 드라이브 전체는 크롬이 막는다. 그 안의 폴더는 되고, 바탕 화면 등은 "읽기" 단추로 그 창이 열려 있는 동안만 찾는다.
- 새 창으로 보여 주는 것은 pdf · 그림 · 영상 · 소리 · 글뿐이다. html · svg 를 이 주소에서 열면 저장된 키를 읽을 수 있으므로 내려받기만 한다.

## 부하 줄이기 규칙
- 도는 빛(테두리 · 큰 아이콘)은 `transform` 으로만 움직인다. `background-position` · `--a` 각도로 움직이면 매번 다시 칠한다.
- 우주 배경은 성운을 작은 그림(0.42배)에 세 장마다 그리고 별만 매번 그린다. 후드 구슬은 보이는 둘레만 그린다(`scissor`).
- 그래픽(WebGL)은 그 화면이 보일 때 처음 준비하고, 안 보이면 반복을 멈춘다. 폴더 화면의 우주 배경은 색이 바뀌는 동안만 그린다.
- `eco()`: 충전하지 않는 배터리가 20% 아래면 배경과 캐릭터를 절반만 그린다(움직이는 빠르기는 그대로). 느린 기기에서는 배경 크기를 스스로 줄인다.
- `revive()`: 폰이 그래픽 기억을 거둬 갔다가 돌려주면 배경을 다시 만든다.
- 홈의 반복 그림은 `due(now)` 로 같은 박자에 그리고 `again(tick, now)` 로 다음 박자까지 쉰다. 반복 안에서 `offsetParent` · `clientWidth` 를 바로 묻지 않는다(`sight()` · `ResizeObserver` 를 쓴다).
- 구름 아이콘의 움직임은 빈 상자 `.cw` 에만 준다(`.ci` 에 바로 주면 모양 계산이 10배 무겁다).
- I 폴더를 나가면 `rest()` 가 안쪽 화면의 반복을 멈춘다.
- 새로 넣는 반복 효과는 위 세 가지를 지키고, 폴더 안에서는 끝없이 도는 꾸밈을 쓰지 않는다.
- 서비스 워커(`sw.js`): 올릴 때마다 `V` 를 올린다. 차트 · 글꼴 · 목소리 부품 · 녹음 · 유토피아 자료는 `LIB` 보관함이라 `V` 를 올려도 다시 받지 않는다(그 파일을 바꿀 때만 `LIB` 를 올린다). 같은 주소의 다른 앱 보관함은 건드리지 않는다(이름이 `map-` 으로 시작하는 것만 지움).
