// 휴대폰용 유토피아 영상 찍기: node film.js <저장소 폴더> <시간대 0~3> <나올 파일.mp4> [small|wide] [장 수] [건너뛸 초]
// 기본은 고화질 h*.mp4(1080x2340 · 초당 30장), small 을 붙이면 느린 기기용 m*.mp4(720x1560 · 24장), wide 를 붙이면 가로 화면용 w*.mp4(1920x1200 · 30장). 가로 작은 판 s*.mp4(1280x800 · 24장)는 w 를 ffmpeg 로 줄여 만든다. 35초 한 바퀴를 한 장씩 찍어 바로 영상으로 묶는다. 장면을 고치면 네 시간대를 다시 찍고 화면 쪽 ?v= 숫자를 올린다.
// 천상세계는 heaven 을 붙인다(시간대 자리는 0, 무지개 호수(10초 자리)에서 시작하는 40초 한 바퀴, assets/heaven/film/).
const {chromium} = require("playwright"), http = require("http"), fs = require("fs"), path = require("path"), {spawn} = require("child_process");
(async () => {
  const av = process.argv.slice(2), small = av.includes("small"), wide = av.includes("wide"), sky = av.includes("heaven"), LEN = sky ? 40 : 35, W = wide ? 1920 : small ? 720 : 1080, H = wide ? 1200 : small ? 1560 : 2340, FPS = small ? 24 : 30, [root, mood, out, count = LEN * FPS, skip = 0] = av.filter(x => x !== "small" && x !== "wide" && x !== "heaven");
  const type = {".js": "text/javascript", ".webp": "image/webp"}, page = `<body style="margin:0"><canvas id="c" style="width:${W}px;height:${H}px;display:block"></canvas><script type="module">import {create} from "./vendor/${sky ? "heaven" : "utopia2"}.js"; window.U = await create(c); await U.ready(); window.ok = 1;</script>`;
  const s = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]); if(u === "/film.html"){ r.setHeader("content-type", "text/html"); return r.end(page); } const f = path.join(root, path.normalize(u)); fs.readFile(f, (e, d) => { if(e){ r.statusCode = 404; return r.end(); } r.setHeader("content-type", type[path.extname(f)] || "application/octet-stream"); r.end(d); }); }).listen(0);
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: W, height: H}}); p.on("pageerror", e => { console.log("오류", e.message); process.exit(1); });
  await p.goto(`http://localhost:${s.address().port}/film.html`); await p.waitForFunction(() => window.ok, null, {timeout: 120000});
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", FPS, "-i", "-", "-an", "-vf", `scale=${W}:${H}:out_color_matrix=bt709:out_range=tv,format=yuv420p`, "-c:v", "libx264", "-profile:v", "high", "-preset", "slow", "-crf", small ? "27" : "21", "-maxrate", small ? "1800k" : "6000k", "-bufsize", small ? "3600k" : "12000k", "-aq-mode", "3", "-g", FPS * 4, ...(+count > LEN * FPS ? ["-force_key_frames", String(LEN)] : []), "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", out], {stdio: ["pipe", "inherit", "inherit"]});
  const end = new Promise(f => ff.on("close", f));
  // 3D 쪽 해상도 상한(220만 점)을 넘겨 정확한 크기로 그린다
  const wh = await p.evaluate(([w, h]) => { U.q0 = 1.00001 / (U.ease || 1) / Math.min(1, Math.sqrt(2.2e6 / (w * h))); U.quality(U.q0); return [c.width, c.height]; }, [W, H]); if(wh[0] !== W || wh[1] !== H) throw Error("크기가 다르다 " + wh);
  await p.evaluate(([m, k, f, s]) => { U.mood(m); U.story(s); const q = U.q0; U.quality(.12); for(let i = 0; i < k * f - 6; i++) U.frame(1 / f); U.quality(q); for(let i = 0; i < Math.min(6, k * f); i++) U.frame(1 / f); }, [+mood, +skip, FPS, sky ? 10 : LEN]);
  const t0 = Date.now();
  for(let i = 0; i < +count; i++){ const d = await p.evaluate(f => { U.frame(1 / f); return c.toDataURL("image/jpeg", .95); }, FPS); if(!ff.stdin.write(Buffer.from(d.slice(23), "base64"))) await new Promise(f => ff.stdin.once("drain", f)); if(i % 60 === 59) console.log(mood, i + 1, ((Date.now() - t0) / 1000 | 0) + "초"); }
  ff.stdin.end(); const code = await end; await b.close(); s.close(); console.log("끝", mood, code, (fs.statSync(out).size / 1e6).toFixed(2) + "MB");
})();
