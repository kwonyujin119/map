// 사람 · 동물 · 로봇 · 나무 묶음(assets/utopia/actors.bin, 만드는 법은 tools/utopia/)을 풀어 도형과 동작 그림(가로 뼈 × 세로 시간)으로 만든다
import { BufferGeometry, BufferAttribute, DataTexture, RGBAFormat, HalfFloatType, LinearFilter, DataUtils } from "three";

export async function loadActors(url) {
  const r = await fetch(url); if (!r.ok) throw new Error("유토피아 내려받기 " + r.status);
  const b = await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(), hl = new Uint32Array(b, 0, 1)[0], head = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl))), at = 4 + hl, out = {}, clips = [], wrap = v => v << 16 >> 16;
  for (const [n, e] of Object.entries(head.m)) {
    const pv = new Int16Array(b, at + e.v, e.n * 3), pu = new Uint8Array(b, at + e.u, e.n * 12), px = new Int16Array(b, at + e.x, e.i), P = new Float32Array(e.n * 3), N = new Int8Array(e.n * 4), C = new Uint8Array(e.n * 4), J = new Uint8Array(e.n * 4), I = new Uint16Array(e.i), q = [N, N, N, N, C, C, C, C, J, J, J, J];
    for (let k = 0; k < 3; k++) for (let i = 0, p = 0; i < e.n; i++) P[i * 3 + k] = (p = wrap(p + pv[k * e.n + i])) / 32767 * e.e;
    for (let k = 0; k < 12; k++) for (let i = 0, p = 0; i < e.n; i++) { p = (p + pu[k * e.n + i]) & 255; q[k][i * 4 + k % 4] = p; } for (let i = 0, p = 0; i < e.i; i++) I[i] = p += px[i];
    const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(P, 3)); g.setAttribute("normal", new BufferAttribute(N, 4, true)); g.setAttribute("col", new BufferAttribute(C, 4, true)); g.setAttribute("jw", new BufferAttribute(J, 4)); g.setIndex(new BufferAttribute(I, 1));
    /* low = 그림자용 가벼운 면 */ const lx = new Int16Array(b, at + e.z, e.y), L = new Uint16Array(e.y); for (let i = 0, p = 0; i < e.y; i++) L[i] = p += lx[i]; out[n] = { g, low: new BufferAttribute(L, 1), c: {}, s: e.s }; for (const [k, c] of Object.entries(e.c || {})) clips.push([out[n].c[k] = { f: c.f, d: c.d, l: c.l }, c]);
  }
  // 동작마다 한 바퀴 + 앞뒤 이음 줄(세로로 부드럽게 읽힌다)
  const W = 64, H = clips.reduce((s, [, c]) => s + c.f + 2, 0), D = new Uint16Array(W * H * 4), h = DataUtils.toHalfFloat; let y = 0;
  for (const [o, c] of clips) {
    const a = new Int16Array(b, at + c.o, c.f * c.b * 7).slice(), v = (k, j, F) => a[(k * 7 + j) * c.f + F] / 32767; for (let r = 0; r < c.b * 7; r++) for (let f = 1; f < c.f; f++) a[r * c.f + f] += a[r * c.f + f - 1];
    for (let f = -1; f <= c.f; f++) for (let k = 0; k < c.b; k++) { const F = (f + c.f) % c.f, i = ((y + f + 1) * W + k * 2) * 4; let s = 1; if (F !== f) { const G = f < 0 ? 0 : c.f - 1; let d = 0; for (let j = 0; j < 4; j++) d += v(k, j, F) * v(k, j, G); s = d < 0 ? -1 : 1; } for (let j = 0; j < 4; j++) D[i + j] = h(v(k, j, F) * s); for (let j = 0; j < 3; j++) D[i + 4 + j] = h(v(k, 4 + j, F) * c.t); }
    o.y = y + 1; y += c.f + 2;
  }
  const tex = new DataTexture(D, W, H, RGBAFormat, HalfFloatType); tex.minFilter = tex.magFilter = LinearFilter; tex.needsUpdate = true; for (const o of Object.values(out)) if (o.s) o.c = out[o.s].c;
  // 가까운 나무: 줄기 + 잎 다발(네모 한 장씩)
  const trees = {}; for (const [n, t] of Object.entries(head.t)) {
    const un = (o, m) => { const d = new Int16Array(b, at + o, m * 3), a = new Float32Array(m * 3); for (let k = 0; k < 3; k++) for (let i = 0, p = 0; i < m; i++) a[i * 3 + k] = (p = wrap(p + d[k * m + i])) / 32767 * t.E; return a; };
    const w = new BufferGeometry(); w.setAttribute("position", new BufferAttribute(un(t.p, t.bn), 3)); w.setAttribute("normal", new BufferAttribute(new Int8Array(b, at + t.n, t.bn * 3).slice(), 3, true)); w.setIndex(new BufferAttribute(new Uint16Array(b, at + t.x, t.bi).slice(), 1));
    const l = new BufferGeometry(), sh = new Uint8Array(b, at + t.s, t.q), S = new Float32Array(t.q * 12), U = new Float32Array(t.q * 8), I = new Uint16Array(t.q * 6); for (let i = 0; i < t.q; i++) { S.fill(sh[i] / 255 * 1.3, i * 12, i * 12 + 12); U.set(t.uv, i * 8); const k = i * 4; I.set([k, k + 1, k + 2, k, k + 2, k + 3], i * 6); }
    l.setAttribute("position", new BufferAttribute(un(t.a, t.q * 4), 3)); l.setAttribute("normal", new BufferAttribute(new Int8Array(b, at + t.m, t.q * 12).slice(), 3, true)); l.setAttribute("uv", new BufferAttribute(U, 2)); l.setAttribute("color", new BufferAttribute(S, 3)); l.setIndex(new BufferAttribute(I, 1)); trees[n] = { wood: w, leaf: l };
  }
  return { m: out, trees, tex, W, H };
}

// 뼈 둘로 살을 움직이는 셰이더 조각. iB = (동작 첫 줄, 줄 수, 위상 0~1, 둘째 동작을 섞는 정도) · iC = (둘째 동작 첫 줄, 줄 수, 위상, -)
export const SKIN = `attribute vec4 col;attribute vec4 jw;attribute vec4 iB;attribute vec4 iC;uniform highp sampler2D tA;uniform vec2 tS;
vec3 qv(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void bone(float j,float y,out vec4 q,out vec3 t){vec2 u=vec2((j*2.+.5)/tS.x,y/tS.y);q=normalize(texture2D(tA,u));t=texture2D(tA,u+vec2(1./tS.x,0.)).xyz;}
void pose(float y,vec3 p,vec3 n,out vec3 P,out vec3 N){vec4 q;vec3 t;bone(jw.x,y,q,t);P=qv(q,p)+t;N=qv(q,n);if(jw.z<254.){vec4 r;vec3 s;bone(jw.y,y,r,s);float w=jw.z/255.;P=mix(qv(r,p)+s,P,w);N=mix(qv(r,n),N,w);}}
void skin(inout vec3 p,inout vec3 n){if(iB.y<.5)return;vec3 a=p,b=n;pose(iB.x+iB.z*iB.y+.5,a,b,p,n);if(iB.w>.01){vec3 c,d;pose(iC.x+iC.z*iC.y+.5,a,b,c,d);p=mix(p,c,iB.w);n=mix(n,d,iB.w);}}`;
