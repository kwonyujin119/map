# 유토피아 자료 만들기
앱에는 필요 없고, `assets/utopia/` 를 다시 만들 때만 쓴다. 작업 폴더를 `npm/`(`*.mjs`) · `ppl/`(`sculpt.py`) · `uto/`(나머지) 로 나눠 두고 돌린다.
1. `npm i three ara3d ara3d-data @dgreenheck/ez-tree meshoptimizer three-mesh-bvh esbuild` · `pip install numpy scipy scikit-image pillow`. ara3d 는 `ARA3D_TELEMETRY=0 DO_NOT_TRACK=1` 로 돌린다.
2. 사람: ara3d 로 여덟 명을 glb 로 뽑아 `ppl/glb/` 에 두고 `node bakeppl.mjs 1700`(한 명의 면 수) → `ppl/ppl.json`
3. 동물 · 로봇 · 탈것: `python3 sculpt.py [이름…]` → `ppl/raw/*.json`
4. 나무: `trees.js` 를 esbuild 로 `tbb.js` 로 묶고(`trees.html` 이 부른다) `node trees.run.js atlas at.png '[…]' 256 4`(먼 나무 그림판 → `trees.webp`), `near na.json '{…}'`(가까운 나무), `clu clA.png '[…]'`(잎 → `leaf.webp`)
5. 구름: `python3 cloud.py 70` → `sky.webp`(70 은 바라보는 방향)
6. 묶기: `node pack.mjs` → `uto/actors.bin`

## 35초 이야기와 소방 장비 (src/utopia-fire.js · src/utopia-crew.js · src/utopia-gear.js)

0~10초 평온 · 10~15초 탑 화재 · 15~18초 소방차와 로봇 출동 · 18~20초 소방헬기와 소방정 · 20~30초 방수 · 30~35초 완진. `U.story(초)` 로 그 시각을 바로 볼 수 있다. 코드 안의 시각은 화면 시각에서 5초를 뺀 값이다.

시점은 `utopia-fire.js` 의 `SHOTS` 표에서 바꾼다(불난 층 → 호수 앞 도로 → 호수 위 → 현장 앞마당 → 로봇 어깨 너머 → 대피 → 방수 드론 → 공중 전경 → 공원). 기기에서 동작 줄이기를 켜면 시점이 바뀌지 않고 공원 전경에 머문다.
공원의 사람형 · 네발 · 운반 로봇과 드론은 모두 출동하고(`away` · `route`), 현장에서는 `utopia-crew.js` 가 불 끄기와 대피 안내를 맡긴다. 대피로(`EXIT`)는 불붙은 잔해가 떨어진 앞면을 피해 탑 옆면 비상구로 나온다. 달리기 · 방수 자세는 `python3 sculpt.py clips`(사람형) 로 `ppl.json` 에 더한 뒤 `pack.mjs` 로 묶는다.
장비는 코드로 만든 모델이며 사진 · 상표는 쓰지 않았다. 치수와 배치를 참고한 공개 자료:

- 전기 펌프차: https://www.rosenbauer.com/Sharepoint/VehiclesRT/Documents/PM91x_RT_DataSheet_RT-DemoCEEU1_PM912_EN.pdf
- 소방헬기: https://sustainability.lockheedmartin.com/content/dam/lockheed-martin/rms/documents/firehawk/9366_Firehawk_SellSheet_2025.pdf
- 소방정: https://ral.ca/2010/04/29/three-forty-three-first-pair-world-class-high-performance-fireboats-new-york-city/
- 무인소방로봇: https://www.hyundai-rotem.co.kr/ko/company/press/details.do?seq=2368
- 고층 방수 드론(제조사 주장 성능): https://www.interschutz.de/product/firefighting-tethered-drone-fire-truck/517365/N1606897
- 네발 방수 로봇: https://www.unitree.com/industry/fireRescue/
- 무인소방로봇 현장 배치: https://www.hankyung.com/article/202602252912i
- 사람형 로봇 소방 훈련(아직 대부분 실패): https://www.notebookcheck.net/Humanoids-flop-in-first-real-firefighting-drill-at-World-Robot-Games.1370784.0.html

사람형 로봇이 호스를 잡고 불을 끄는 모습은 미래 연출이며 지금 현장에서 쓰는 능력이 아니다.
물줄기 사거리와 헬기 위치는 화면 연출이며 실제 성능 · 전술 기준이 아니다.
