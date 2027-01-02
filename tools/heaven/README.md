# 천상세계 자료 만들기
앱에는 필요 없고 `assets/heaven/` 를 다시 만들 때만 쓴다. 폴더 짜임은 `tools/utopia/README.md` 와 같다.
1. 신과 아기천사의 몸: `src/*.json` 을 ara3d 로 glb 로 뽑고(`ARA3D_TELEMETRY=0 DO_NOT_TRACK=1`) `bakeppl.mjs` 로 `ppl.json` 을 만든다(MakeHuman, CC0).
2. 날개 · 망토 · 월계관 · 유니콘: `python3 heaven.py uni che1 che2 god1 god2 god3 god4` → `raw/*.json`
   고양이: `python3 cat.py` → `raw/cat.json`(걷는 고양이) · `raw/cats.json`(앉은 고양이). 점 색은 줄무늬 · 흰 털 · 털 길이이고 눈알 색은 눈 중심에서 본 방향이다. 참고한 수치: [각막 지름 약 16.5mm](https://scilit.com/publications/299030eecc0afc3abc542677a975f954), [걷는 속도 초속 0.54~0.74m](https://pmc.ncbi.nlm.nih.gov/articles/PMC5539443)
3. 묶기: `node packh.mjs` → `heaven.bin` → `assets/heaven/actors.bin`
4. 구름: `python3 puff.py` → `assets/heaven/puff.webp`
5. 영상: `node tools/utopia/film.js <저장소> 0 w0.mp4 heaven wide` · `… h0.mp4 heaven`, 작은 판 s0 · m0 은 ffmpeg 로 줄인다.
