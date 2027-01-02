# 천상세계 자료 만들기
앱에는 필요 없고 `assets/heaven/` 를 다시 만들 때만 쓴다. 폴더 짜임은 `tools/utopia/README.md` 와 같다.
1. 신과 아기천사의 몸: `src/*.json` 을 ara3d 로 glb 로 뽑고(`ARA3D_TELEMETRY=0 DO_NOT_TRACK=1`) `bakeppl.mjs` 로 `ppl.json` 을 만든다(MakeHuman, CC0).
2. 날개 · 망토 · 월계관 · 유니콘: `python3 heaven.py uni che1 che2 god1 god2 god3 god4` → `raw/*.json`
3. 묶기: `node packh.mjs` → `heaven.bin` → `assets/heaven/actors.bin`
4. 구름: `python3 puff.py` → `assets/heaven/puff.webp`
5. 영상: `node tools/utopia/film.js <저장소> 0 w0.mp4 heaven wide` · `… h0.mp4 heaven`, 작은 판 s0 · m0 은 ffmpeg 로 줄인다.
