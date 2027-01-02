// 휴대폰용 유토피아 영상 찍기: node film.js <저장소 폴더> <시간대 0~3> <나올 파일.mp4> [장 수] [건너뛸 초]
// 3D 장면(vendor/utopia2.js)을 1/24초씩 넘기며 35초 한 바퀴(840장)를 찍어 바로 영상으로 묶는다. 장면을 고치면 네 시간대를 다시 찍고 화면 쪽 ?v= 숫자를 올린다.
const {chromium} = require("playwright"), http = require("http"), fs = require("fs"), path = require("path"), {spawn} = require("child_process");
(async () => {
  const [root, mood, out, count = 840, skip = 0] = process.argv.slice(2), W = 720, H = 1560, FPS = 24;
  const type = {".js": "text/javascript", ".webp": "image/webp"}, page = `<body style="margin:0"><canvas id="c" style="width:${W}px;height:${H}px;display:block"></canvas><script type="module">import {create} from "./vendor/utopia2.js"; window.U = await create(c); await U.ready(); window.ok = 1;</script>`;
  const s = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]); if(u === "/film.html"){ r.setHeader("content-type", "text/html"); return r.end(page); } const f = path.join(root, path.normalize(u)); fs.readFile(f, (e, d) => { if(e){ r.statusCode = 404; return r.end(); } r.setHeader("content-type", type[path.extname(f)] || "application/octet-stream"); r.end(d); }); }).listen(0);
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: W, height: H}}); p.on("pageerror", e => { console.log("오류", e.message); process.exit(1); });
  await p.goto(`http://localhost:${s.address().port}/film.html`); await p.waitForFunction(() => window.ok, null, {timeout: 120000});
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", FPS, "-i", "-", "-an", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-profile:v", "high", "-preset", "slow", "-crf", "27", "-maxrate", "1800k", "-bufsize", "3600k", "-aq-mode", "3", "-g", "96", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", out], {stdio: ["pipe", "inherit", "inherit"]});
  const end = new Promise(f => ff.on("close", f));
  await p.evaluate(([m, k]) => { U.mood(m); U.story(35); for(let i = 0; i < k * 24; i++) U.frame(1 / 24); }, [+mood, +skip]);
  const t0 = Date.now();
  for(let i = 0; i < +count; i++){ const d = await p.evaluate(() => { U.frame(1 / 24); return c.toDataURL("image/jpeg", .95); }); if(!ff.stdin.write(Buffer.from(d.slice(23), "base64"))) await new Promise(f => ff.stdin.once("drain", f)); if(i % 60 === 59) console.log(mood, i + 1, ((Date.now() - t0) / 1000 | 0) + "초"); }
  ff.stdin.end(); const code = await end; await b.close(); s.close(); console.log("끝", mood, code, (fs.statSync(out).size / 1e6).toFixed(2) + "MB");
})();
