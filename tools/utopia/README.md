# 유토피아 자료 만들기
앱에는 필요 없고, `assets/utopia/` 를 다시 만들 때만 쓴다. 작업 폴더를 `npm/`(`*.mjs`) · `ppl/`(`sculpt.py`) · `uto/`(나머지) 로 나눠 두고 돌린다.
1. `npm i three ara3d ara3d-data @dgreenheck/ez-tree meshoptimizer three-mesh-bvh esbuild` · `pip install numpy scipy scikit-image pillow`. ara3d 는 `ARA3D_TELEMETRY=0 DO_NOT_TRACK=1` 로 돌린다.
2. 사람: ara3d 로 여덟 명을 glb 로 뽑아 `ppl/glb/` 에 두고 `node bakeppl.mjs 1700`(한 명의 면 수) → `ppl/ppl.json`
3. 동물 · 로봇 · 탈것: `python3 sculpt.py [이름…]` → `ppl/raw/*.json`
4. 나무: `trees.js` 를 esbuild 로 `tbb.js` 로 묶고(`trees.html` 이 부른다) `node trees.run.js atlas at.png '[…]' 256 4`(먼 나무 그림판 → `trees.webp`), `near na.json '{…}'`(가까운 나무), `clu clA.png '[…]'`(잎 → `leaf.webp`)
5. 구름: `python3 cloud.py 70` → `sky.webp`(70 은 바라보는 방향)
6. 묶기: `node pack.mjs` → `uto/actors.bin`
