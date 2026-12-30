import { PurgeCSS } from "purgecss"; import fs from "fs";
const [css, html, out] = process.argv.slice(2);
const r = await new PurgeCSS().purge({ content: [html], css: [css], variables: false, keyframes: true, fontFace: true, safelist: { standard: [/^col-/, /^row/, /^g-/, /^mt-/, /^text-/, /^form-/, /^navbar/, /^container/, /^page/, /^gap-/, /^d-/], greedy: [/data-bs-theme/] } });
fs.writeFileSync(out, "/* Tabler 1.8.2 (MIT) — 이 페이지에서 쓰는 규칙만 남김 */\n" + r[0].css);
