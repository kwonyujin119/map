# map

권유진 대시보드 — https://kwonyujin119.github.io/map/

`kwonyujin119/test0` 의 교안 · 문서 · 커밋 · 자동 작업(Actions) 상태를 글자 없이 아이콘 · 숫자 · 3D 차트로 보여 줍니다. 마우스를 올리면 이름과 값이 나옵니다.

## 쓴 공개 라이브러리(저장소 안 `vendor/` 에 그대로 넣음, CDN 없음)

| 라이브러리 | GitHub ★(2026-12-30) | 라이선스 | 쓰는 곳 |
|---|---|---|---|
| [Tabler](https://github.com/tabler/tabler) 1.8.2 | 42k | MIT | 대시보드 기본 스타일(어두운 테마) |
| [Tabler Icons](https://github.com/tabler/tabler-icons) 3.56.0 | — | MIT | 아이콘(페이지 안에 SVG 로 넣음) |
| [Apache ECharts](https://github.com/apache/echarts) 6.1.0 | 68k | Apache-2.0 | 차트 |
| [ECharts GL](https://github.com/ecomfe/echarts-gl) 2.1.0 | 2.7k | BSD-3-Clause | 3D 막대 차트 |

## 고치는 법

`src/index.template.html` 을 고친 뒤 Tabler Icons 의 outline 폴더를 주고 `python3 src/build.py <icons/outline 폴더>` 를 실행하면 `index.html` 이 다시 만들어집니다.

## 데이터

브라우저가 공개 GitHub API 와 test0 의 Pages 파일에서 직접 읽습니다(서버 · 키 없음). 5분 동안 기억해 둡니다. GitHub 비로그인 조회 한도는 시간당 60회입니다.
