// 후드 목소리(브라우저 안에서 만드는 음성). 모듈 워커.
// 모델: Supertonic 3(Supertone, OpenRAIL-M) — npm 의 공개 묶음 @3sln/donki-lle-voice-multi 0.1.1 을 npm 저장소에서 한 번 받아 이 기기에 보관한다.
// 받은 묶음의 코드는 실행하지 않고 글자(base64)로만 읽으며, 파일마다 SHA-256 을 맞춰 본다. 읽을 글은 기기 밖으로 나가지 않는다.
// 엔진: onnxruntime-web(MIT, vendor/ort). 처리 순서는 supertonic 파이썬 묶음(MIT)을 따랐다.
import * as ort from "./ort/ort.wasm.min.mjs";
ort.env.wasm.wasmPaths = new URL("./ort/", import.meta.url).href; ort.env.wasm.numThreads = 1;
const STORE = "map-voice-1", PART = 9437184, VOICE = 8, STEPS = 5, SPEED = 1.05, SR = 44100, HOP = 512 * 6;
const FILES = {
 "duration_predictor.onnx": [
  3700147,
  "c3eb91414d5ff8a7a239b7fe9e34e7e2bf8a8140d8375ffb14718b1c639325db",
  [
   "1/000"
  ]
 ],
 "text_encoder.onnx": [
  36416150,
  "c7befd5ea8c3119769e8a6c1486c4edc6a3bc8365c67621c881bbb774b9902ff",
  [
   "1/001",
   "1/002",
   "1/003",
   "1/004"
  ]
 ],
 "vector_estimator.onnx": [
  78400833,
  "20cd86fa5c6effedfda0e7cffe5b0569ca401c440a0c3a1d72bf39286c0db3fd",
  [
   "1/005",
   "1/006",
   "1/007",
   "2/000",
   "2/001",
   "2/002",
   "2/003",
   "2/004",
   "2/005"
  ]
 ],
 "vocoder.onnx": [
  25991073,
  "e923d60f53f95eb1ce235f1dc33ec56d9c057823c96fa6f8acf98f32b0da6152",
  [
   "2/006",
   "2/007",
   "3/000"
  ]
 ],
 "unicode_indexer.bin": [
  262144,
  "8402ca48e5189a8950138580b0fff64db6f072f24ac07cd54ba8b2fbb9883b30",
  [
   "3/002"
  ]
 ],
 "voice.bin": [
  517168,
  "67d5209b0ee8ce6c74105ffbe12fe6a7628aea3b4ba2fcb308a4a67938a93ce8",
  [
   "3/003"
  ]
 ]
};
const LUT = new Uint8Array(128); [..."ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"].forEach((c, i) => LUT[c.charCodeAt(0)] = i);
const url = n => new URL("../voice-model/" + n, import.meta.url).href;      // 보관함 안에서만 쓰는 이름
// `export default "…";` 안의 base64 를 풀어 넣는다
function decode(src, out, at){ let a = src.indexOf(34) + 1, b = src.lastIndexOf(34), pad = 0; while(src[b - 1] === 61){ b--; pad++; } let o = at; for(; a + 3 < b; a += 4){ const v = LUT[src[a]] << 18 | LUT[src[a + 1]] << 12 | LUT[src[a + 2]] << 6 | LUT[src[a + 3]]; out[o++] = v >> 16; out[o++] = v >> 8; out[o++] = v; }
  if(b - a >= 2){ const v = LUT[src[a]] << 18 | LUT[src[a + 1]] << 12 | (b - a > 2 ? LUT[src[a + 2]] << 6 : 0); out[o++] = v >> 16; if(b - a > 2) out[o++] = v >> 8; } return o; }
async function download(progress){ const cache = await caches.open(STORE), buf = {}, left = {}, want = {}; let done = 0; const all = Object.values(FILES).reduce((a, f) => a + f[0], 0);
  for(const n in FILES){ if(await cache.match(url(n))){ done += FILES[n][0]; continue; } buf[n] = new Uint8Array(FILES[n][0]); left[n] = FILES[n][2].length; FILES[n][2].forEach((p, i) => want[p] = [n, i]); }
  for(const pk of ["1", "2", "3"]){ if(!Object.keys(want).some(p => p.startsWith(pk + "/"))) continue; const nm = "donki-lle-voice-multi" + (pk === "1" ? "" : "-" + pk), res = await fetch(`https://registry.npmjs.org/@3sln/${nm}/-/${nm}-0.1.1.tgz`); if(!res.ok) throw new Error("내려받기 " + res.status);
    const rd = res.body.pipeThrough(new DecompressionStream("gzip")).getReader(), head = new Uint8Array(512); let hn = 0, size = 0, pad = 0, cur = null, cn = 0, hit = null;
    for(;;){ const {done: end, value: v} = await rd.read(); if(end) break; let i = 0; while(i < v.length){
        if(size > 0){ const k = Math.min(size, v.length - i); if(cur){ cur.set(v.subarray(i, i + k), cn); cn += k; done += k * .75; progress(Math.min(.99, done / all)); } size -= k; i += k; if(size || !hit) continue;
          const [n, idx] = hit, o = decode(cur, buf[n], idx * PART); if(o !== Math.min(FILES[n][0], (idx + 1) * PART)) throw new Error("모델 길이가 다릅니다"); cur = hit = null;
          if(!--left[n]){ const h = [...new Uint8Array(await crypto.subtle.digest("SHA-256", buf[n]))].map(x => x.toString(16).padStart(2, "0")).join(""); if(h !== FILES[n][1]) throw new Error("모델 확인값이 다릅니다"); await cache.put(url(n), new Response(buf[n])); delete buf[n]; } continue; }
        if(pad > 0){ const k = Math.min(pad, v.length - i); pad -= k; i += k; continue; }
        const k = Math.min(512 - hn, v.length - i); head.set(v.subarray(i, i + k), hn); hn += k; i += k; if(hn < 512) continue; hn = 0; if(!head[0]) continue;
        const txt = (a, b) => new TextDecoder().decode(head.subarray(a, b)).replace(/\0.*$/s, "").trim(), name = txt(0, 100); size = parseInt(txt(124, 136), 8) || 0; pad = (512 - size % 512) % 512; const m = name.match(/\/c\/(\d+)\.js$/); hit = m && want[pk + "/" + m[1]] || null; if(hit){ cur = new Uint8Array(size); cn = 0; } } } }
  if(Object.values(left).some(Boolean)) throw new Error("모델 일부가 없습니다"); }

let M = null;
async function load(fetchIt, progress){ const cache = await caches.open(STORE); const have = async () => { for(const n in FILES) if(!await cache.match(url(n))) return false; return true; };
  if(!await have()){ if(!fetchIt) return false; await download(progress); } const get = async n => (await cache.match(url(n))).arrayBuffer(), make = async n => ort.InferenceSession.create(await get(n), {executionProviders: ["wasm"]});
  const v = await get("voice.bin"), ix = new Int32Array(await get("unicode_indexer.bin")), T = (d, s, t = "float32") => new ort.Tensor(t, d, s), at = 48;
  M = {ix, ttl: T(new Float32Array(v, at + VOICE * 12800 * 4, 12800), [1, 50, 256]), dp: T(new Float32Array(v, at + 128000 * 4 + VOICE * 128 * 4, 128), [1, 8, 16]), D: await make("duration_predictor.onnx"), E: await make("text_encoder.onnx"), V: await make("vector_estimator.onnx"), O: await make("vocoder.onnx"), T}; return true; }
const gauss = n => { const z = new Float32Array(n); for(let i = 0; i < n; i++) z[i] = Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283185307 * Math.random()); return z; };
async function say(text){ const {T, ix} = M; let s = text.normalize("NFKD").replace(/\s+/g, " ").trim(); if(!/[.!?,]$/.test(s)) s += "."; s = `<ko>${s}</ko>`;
  const ids = [...s].map(c => c.length > 1 ? -1 : ix[c.charCodeAt(0)] ?? -1).filter(v => v >= 0), n = ids.length, id = T(BigInt64Array.from(ids.map(BigInt)), [1, n], "int64"), mk = T(new Float32Array(n).fill(1), [1, 1, n]);
  const sec = (await M.D.run({text_ids: id, style_dp: M.dp, text_mask: mk})).duration.data[0] / SPEED, em = (await M.E.run({text_ids: id, style_ttl: M.ttl, text_mask: mk})).text_emb;
  const L = Math.max(1, Math.ceil(sec * SR / HOP)), lm = T(new Float32Array(L).fill(1), [1, 1, L]); let z = gauss(144 * L);
  for(let k = 0; k < STEPS; k++) z = (await M.V.run({noisy_latent: T(z, [1, 144, L]), text_emb: em, style_ttl: M.ttl, latent_mask: lm, text_mask: mk, current_step: T(new Float32Array([k]), [1]), total_step: T(new Float32Array([STEPS]), [1])})).denoised_latent.data;
  const w = (await M.O.run({latent: T(z, [1, 144, L])})).wav_tts.data, end = Math.min(w.length, sec * SR | 0);
  // 앞뒤 침묵을 자르고 녹음한 대답과 크기를 맞춘다(src/voice.py 와 같은 기준)
  let a = 0, b = end - 1; while(a < b && Math.abs(w[a]) < .012) a++; while(b > a && Math.abs(w[b]) < .012) b--; a = Math.max(0, a - SR / 40 | 0); b = Math.min(end, b + SR / 12 | 0); let q = 0, c = 0; for(let i = a; i < b; i++) if(Math.abs(w[i]) > .02){ q += w[i] * w[i]; c++; }
  const g = c ? .13 / Math.sqrt(q / c) : 1, out = new Float32Array(b - a); for(let i = a; i < b; i++) out[i - a] = Math.max(-.95, Math.min(.95, w[i] * g)); return out; }
let job = 0, chain = Promise.resolve();
onmessage = e => { const d = e.data; if(d.load){ let last = -1; load(d.fetch, p => { const v = Math.floor(p * 100); if(v !== last) postMessage({pct: last = v}); }).then(ok => postMessage(ok ? {ready: true} : {none: true}), er => postMessage({fail: String(er?.message || er)})); return; }
  if(d.stop){ job = 0; return; } job = d.id; chain = chain.then(async () => { for(let i = 0; i < d.parts.length; i++){ if(job !== d.id) return; const pcm = await say(d.parts[i]); if(job !== d.id) return; postMessage({id: d.id, pcm, sr: SR, last: i === d.parts.length - 1}, [pcm.buffer]); } }).catch(er => postMessage({id: d.id, err: String(er?.message || er)})); };
