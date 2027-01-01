// 내 컴퓨터 찾기: 폴더 훑기 · 찾기 · 압축을 화면과 따로(작업자에서) 돌린다. 화면이 느려지지 않는다.
// 읽기만 한다. 이름 목록은 이 브라우저(IndexedDB "map-pc")에만 두고 어디에도 보내지 않는다. 파일 내용은 저장하지 않는다.
const CAP = 400000, SKIP = /^(\$RECYCLE\.BIN|System Volume Information|node_modules|AppData|__pycache__|\..+)$/i, LEAD = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const flat = t => t.normalize("NFC").toLowerCase().replace(/[^0-9a-zㄱ-ㅎ가-힣]/g, "");
const lead = t => { let o = ""; for(const c of t){ const n = c.charCodeAt(0) - 0xac00; o += n < 0 || n > 11171 ? c : LEAD[n / 588 | 0]; } return o; };
let R = [], stop = new Set();      // R: {id, name, handle, files, n: 이름들, p: 부모 번호, d: 폴더인지, f: 찾기용 이름, l: 초성, at}
const db = () => new Promise((ok, no) => { const q = indexedDB.open("map-pc", 1); q.onupgradeneeded = () => q.result.createObjectStore("roots", {keyPath: "id"}); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); });
const store = async (mode, f) => { const d = await db(); try{ return await new Promise((ok, no) => { const t = d.transaction("roots", mode), r = f(t.objectStore("roots")); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => no(t.error); }); }finally{ d.close(); } };
const save = r => store("readwrite", s => s.put({id: r.id, name: r.name, handle: r.handle, names: r.n.join("\n"), p: Int32Array.from(r.p), d: Uint8Array.from(r.d), at: r.at, over: r.over})).catch(() => {});
const info = r => ({id: r.id, name: r.name, handle: r.handle, count: Math.max(0, r.n.length - 1), at: r.at, over: !!r.over, once: !r.handle});
const tell = () => postMessage({roots: R.map(info)});
const index = r => { r.f = r.n.map(flat); r.l = null; r.kids = null; return r; };

async function scan(r, quiet){ const n = [r.name], p = [-1], d = [1], q = [[0, r.handle]]; let on = 0, last = 0, err = 0, over = false; stop.delete(r.id);
  await new Promise(done => { const next = () => { if(stop.has(r.id)) q.length = 0; while(on < 8 && q.length){ const [i, h] = q.pop(); on++; dir(i, h).catch(() => { err++; }).finally(() => { on--; next(); }); } if(!on && !q.length) done(); };
    const dir = async (i, h) => { for await(const [name, x] of h.entries()){ if(stop.has(r.id)) return; if(SKIP.test(name) || name.includes("\n")) continue; if(n.length >= CAP){ over = true; q.length = 0; return; } const k = n.length, isDir = x.kind === "directory"; n.push(name); p.push(i); d.push(+isDir); if(isDir) q.push([k, x]);
      const t = performance.now(); if(!quiet && t - last > 300){ last = t; postMessage({scan: r.id, name: r.name, count: n.length - 1}); } } }; next(); });
  if(stop.has(r.id)) return; if(err && n.length === 1) throw new Error("읽지 못했습니다");
  Object.assign(r, {n, p, d, at: Date.now(), over}); index(r); await save(r); }

const path = (r, i) => { const o = []; for(let k = r.p[i]; k >= 0; k = r.p[k]) o.unshift(r.n[k]); return o.join(" › "); };
// 화면이 가진 번호는 다시 훑으면 밀린다. 이름과 경로가 맞는지 보고, 다르면 이름으로 다시 찾는다
const seek = (r, m) => { const ok = i => r.n[i] === m.t && path(r, i) === (m.path || ""); if(!r || m.t == null || m.i != null && m.i < r.n.length && ok(m.i)) return m.i; for(let i = 0; i < r.n.length; i++) if(ok(i)) return i; throw new DOMException("", "NotFoundError"); };
const row = (r, i) => ({r: r.id, i, t: r.n[i], dir: !!r.d[i], path: path(r, i)});
function find(text){ const ws = text.trim().split(/\s+/).map(flat).filter(Boolean); if(!ws.length) return {rows: [], total: 0}; const top = []; let total = 0;
  for(const r of R){ if(!r.f) continue; const N = r.f.length, cho = ws.map(w => /^[ㄱ-ㅎ]+$/.test(w)); if(cho.includes(true)) r.l ??= r.f.map(lead); const up = ws.map(() => new Uint8Array(N));      // up: 윗 폴더 이름에 그 낱말이 있는지
    for(let i = 1; i < N; i++){ let v = 0, own = 0, ok = 1; const par = r.p[i]; for(let k = 0; k < ws.length; k++){ const at = (cho[k] ? r.l : r.f)[i].indexOf(ws[k]); if(at >= 0){ own = 1; v += at ? 3 : 6; if(r.d[i]) up[k][i] = 1; } else if(up[k][par]) v += 1; else ok = 0; if(up[k][par]) up[k][i] = 1; }
      if(!ok || !own) continue; total++; v = v * 100 + (r.d[i] ? 40 : 0) - Math.min(90, r.f[i].length); if(top.length < 60) top.push([v, r, i]); else { let m = 0; for(let z = 1; z < 60; z++) if(top[z][0] < top[m][0]) m = z; if(v > top[m][0]) top[m] = [v, r, i]; } } }
  return {rows: top.sort((a, b) => b[0] - a[0]).map(x => row(x[1], x[2])), total}; }
const kids = (r, i) => { if(!r.kids){ r.kids = new Map(); r.p.forEach((p, k) => { if(p >= 0) r.kids.has(p) ? r.kids.get(p).push(k) : r.kids.set(p, [k]); }); } return r.kids.get(i) || []; };
const list = (r, i) => { const a = kids(r, i).slice().sort((x, y) => r.d[y] - r.d[x] || r.n[x].localeCompare(r.n[y], "ko", {numeric: true})); return {rows: a.slice(0, 500).map(k => row(r, k)), total: a.length, up: i ? row(r, r.p[i]) : null, here: [path(r, i), r.n[i]].filter(Boolean).join(" › ")}; };
const file = async (r, i) => { if(r.files) return r.files[i]; const nm = r.n[i], ps = []; for(let k = r.p[i]; k > 0; k = r.p[k]) ps.unshift(r.n[k]); let h = r.handle; for(const x of ps) h = await h.getDirectoryHandle(x); return (await h.getFileHandle(nm)).getFile(); };

// 폴더 꺼내기: 압축하지 않고 묶기만 한 zip(빠르고, 내용을 메모리에 쌓지 않는다)
const T = Array.from({length: 256}, (_, n) => { for(let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ n >>> 1 : n >>> 1; return n >>> 0; });
async function zip(r, i, auto, id){ const fs = [], big = {big: 1}, top = r.n[i]; let size = 0;      // 이름은 기다리기 전에 담아 둔다(그 사이 다시 훑으면 번호가 밀린다)
  const put = (name, f) => { size += f ? f.size : 0; fs.push([name, f]); if(fs.length > 65000) throw new Error("파일이 너무 많습니다(6만 5천 개까지)"); if(size > 3.9e9) throw new Error("폴더가 너무 큽니다(약 3.9GB까지)"); return auto && (fs.length > 200 || size > 30e6); };
  if(r.files){ const walk = (k, pre) => { const c = kids(r, k); if(!c.length) return put(pre, null); for(const x of c) if(r.d[x] ? walk(x, `${pre}${r.n[x]}/`) : put(pre + r.n[x], r.files[x])) return true; }; if(walk(i, top + "/")) return big; }
  else { // 목록이 아니라 지금 폴더를 그대로 읽어, 방금 생긴 파일도 빠지지 않는다
    let h = r.handle; const ps = []; for(let k = i; k > 0; k = r.p[k]) ps.unshift(r.n[k]); for(const x of ps) h = await h.getDirectoryHandle(x);
    const walk = async (d, pre) => { let n = 0; for await(const [name, x] of d.entries()){ n++; if(x.kind === "directory" ? await walk(x, `${pre}${name}/`) : put(pre + name, await x.getFile())) return true; } return n ? false : put(pre, null); }; if(await walk(h, top + "/")) return big; }
  const out = [], cen = [], enc = new TextEncoder(); let off = 0, read = 0, last = 0;
  for(const [name, f] of fs){ let c = 0xffffffff; if(f){ const rd = f.stream().getReader(); for(;;){ const {done, value: b} = await rd.read(); if(done) break; for(let z = 0; z < b.length; z++) c = T[(c ^ b[z]) & 255] ^ c >>> 8; read += b.length; const t = performance.now(); if(t - last > 300){ last = t; postMessage({zip: id, pct: size ? Math.round(read / size * 100) : 100}); } } }
    c = f ? (c ^ 0xffffffff) >>> 0 : 0; const nm = enc.encode(name), d = new Date(f ? f.lastModified : Date.now()), sz = f ? f.size : 0, v = new DataView(new ArrayBuffer(46)), dt = Math.max(0, d.getFullYear() - 1980) << 9 | d.getMonth() + 1 << 5 | d.getDate(), tm = d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1;
    v.setUint32(0, 0x02014b50, true); v.setUint16(4, 20, true); v.setUint16(6, 20, true); v.setUint16(8, 0x800, true); v.setUint16(12, tm, true); v.setUint16(14, dt, true); v.setUint32(16, c, true); v.setUint32(20, sz, true); v.setUint32(24, sz, true); v.setUint16(28, nm.length, true); v.setUint32(42, off, true);
    const h = new Uint8Array(30), hv = new DataView(h.buffer); hv.setUint32(0, 0x04034b50, true); h.set(new Uint8Array(v.buffer, 6, 24), 4); h[28] = h[29] = 0; out.push(h, nm); if(f) out.push(f); cen.push(new Uint8Array(v.buffer), nm); off += 30 + nm.length + sz; }
  const cs = cen.reduce((a, x) => a + x.length, 0), e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, fs.length, true); e.setUint16(10, fs.length, true); e.setUint32(12, cs, true); e.setUint32(16, off, true);
  return {file: new Blob([...out, ...cen, e.buffer], {type: "application/zip"}), name: top + ".zip"}; }

const boot = store("readonly", s => s.getAll()).then(a => { R = (a || []).map(x => index({id: x.id, name: x.name, handle: x.handle, n: x.names.split("\n"), p: x.p, d: x.d, at: x.at, over: x.over})); }, () => {});
onmessage = async ({data: m}) => { await boot; const r = R.find(x => x.id === m.r), back = o => postMessage({re: m.id, ...o});
  try{
    if(m.do === "roots"){ tell(); back({}); }
    else if(m.do === "add"){ let x = null; for(const y of R) if(y.handle && await y.handle.isSameEntry(m.handle)) x = y; if(!x) R.push(x = index({id: m.key, name: m.handle.name, handle: m.handle, n: [m.handle.name], p: [-1], d: [1], at: 0})); tell(); await scan(x); tell(); back({}); }
    else if(m.do === "scan"){ await scan(r, m.quiet); tell(); back({}); }
    else if(m.do === "once"){ const n = [m.name], p = [-1], d = [1], files = [null], at = new Map([["", 0]]); for(const [pt, f] of m.files){ const ps = pt.split("/").slice(1); if(ps.some(x => SKIP.test(x)) || n.length >= CAP) continue; let k = 0, key = ""; ps.forEach((x, z) => { key += "/" + x; if(z === ps.length - 1 || !at.has(key)){ n.push(x); p.push(k); d.push(+(z < ps.length - 1)); files.push(z < ps.length - 1 ? null : f); at.set(key, n.length - 1); } k = at.get(key); }); }
      R = R.filter(x => x.handle || x.name !== m.name); R.push(index({id: m.key, name: m.name, files, n, p, d, at: Date.now()})); tell(); back({}); }
    else if(m.do === "drop"){ stop.add(m.r); R = R.filter(x => x.id !== m.r); await store("readwrite", s => s.delete(m.r)); tell(); }
    else if(m.do === "find") back(find(m.q));
    else if(m.do === "list") back(list(r, seek(r, m)));
    else if(m.do === "file"){ const i = seek(r, m), name = r.n[i]; back({file: await file(r, i), name}); }
    else if(m.do === "zip") back(await zip(r, seek(r, m), m.auto, m.id));
  }catch(e){ back({err: e?.name === "NotAllowedError" ? "허용" : e?.name === "NotFoundError" ? "없음" : e?.message || "오류"}); } };
