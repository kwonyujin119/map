# map

권유진 대시보드 — https://kwonyujin119.github.io/map/

폴더 다섯 개(주소 끝 `#F` `#A` `#R` `#I` `#P`):

| 폴더 | 내용 | 자료 |
|---|---|---|
| F · Fire Data | 인천 화재 통계 2020–2025(소방서별 3D, 연도별, 대형화재 48건) · 전국 10년 | `data/fire.json` (test0 교안 1002 · 002 에서 옮김) |
| A · Claude Agent AI | 내 Claude API 키로 대화(Opus 5.6 · Sonnet 5.6 · Haiku 5.5) | 키는 브라우저 localStorage 에만 저장, 요청은 api.anthropic.com 으로만 |
| R · Reference | eh 자료실의 링크 124개 · 이미지 | kwonyujin119.github.io/eh/data/*.json 을 그때그때 읽음 |
| I · ICTC DashBoard | 현장지휘관 대시보드 v29 공개용 | `i/index.html` 로 올리면 그대로 보임(아직 없음) |
| P · Presentation | test0 교안 · 문서 · 커밋 | 공개 GitHub API(비로그인 시간당 60회, 5분 기억) |

## 쓴 공개 라이브러리(`vendor/`, CDN 없음)

| 라이브러리 | ★(2026-12-30) | 라이선스 | 쓰는 곳 |
|---|---|---|---|
| [Tabler](https://github.com/tabler/tabler) 1.8.2 | 42k | MIT | 화면 틀(가로 내비 · 카드 · 격자). 쓰는 규칙만 남김 |
| [Tabler Icons](https://github.com/tabler/tabler-icons) 3.56.0 | 20k+ | MIT | 아이콘(페이지 안 SVG) |
| [Apache ECharts](https://github.com/apache/echarts) 6.1.0 | 68k | Apache-2.0 | 차트(F · P 를 열 때만 불러옴) |
| [ECharts GL](https://github.com/ecomfe/echarts-gl) 2.1.0 | 2.7k | BSD-3-Clause | 3D 막대 |
| [Anthropic TypeScript SDK](https://github.com/anthropics/anthropic-sdk-typescript) 1.25.0 | — | MIT | A 채팅(A 를 열 때만 불러옴) |

## 다시 만드는 법

- `src/index.template.html` 을 고친 뒤 `python3 src/build.py <tabler-icons/icons/outline 폴더>` → `index.html`
- CSS 줄이기: `node src/purge.mjs vendor/tabler-1.8.2.min.css index.html vendor/tabler.purged.css` (purgecss 필요)
- 채팅 묶음: `npx esbuild src/chat.js --bundle --format=esm --minify --outfile=vendor/claude-chat.js` (@anthropic-ai/sdk 필요)
