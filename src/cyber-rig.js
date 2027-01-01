// V. Cyber 의 47 AI: 원본 그림 조각(assets/47rig2.webp, src/rig47.py 가 만듦)을 그물로 휘어 움직인다.
// 소매는 한 장을 팔 곡선에 따라 휘고, 두 다리는 따로 들리며, 머리는 둥근 깊이로 돌아본다. 표정은 바이저 안에 눈을 그려서 만든다.
// 자연스러움의 규칙: 눈 → 머리 → 몸 → 팔 → 손 차례로 늦게 따라가고(용수철), 움직이기 전에 반대로 살짝 준비하고, 디딘 발은 미끄러지지 않는다.
const W = 369, H = 720, PX = 235, PY = 120, VW = W + PX * 2, VH = H + PY + 20, AW = 824, AH = 582, D = Math.PI / 180;
const { sin, cos, min, max, hypot, atan2, sqrt, exp, floor, PI, abs } = Math, clamp = (v, a = 0, b = 1) => max(a, min(b, v)), ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); }, rnd = (a, b) => a + Math.random() * (b - a), mix = (a, b, k) => a + (b - a) * k;

// ── 표정 ── [너비, 높이, 윗눈꺼풀 내림, 눈꺼풀 기울기(+ 안쪽이 내려옴), 아랫눈꺼풀 올림] (기본 눈 = 1, 1, 0, 0, 0). g 시선, ic 그림 눈, c 눈빛
const F2 = (e, o) => ({ l: e, r: e, ...o });
export const FACE = {
  calm: F2([1, 1, 0, 0, 0]), joy: F2([1.12, .95, 0, 0, .72]), smile: F2([1.05, 1, 0, 0, .34]), surprise: F2([1.14, 1.24, 0, 0, 0]), focus: F2([1.06, .80, .30, .16, .2], { b: [0, .32] }), alert: F2([1.04, .86, .20, .5, .06], { c: "#ffdf94", b: [-1, .62] }),
  worry: F2([.95, .88, .1, -.4, 0], { b: [-2, -.62] }), sad: F2([.92, .74, .30, -.62, 0], { g: [0, .35], b: [0, -.75], c: "#9fd6ff", tear: 1 }), sleepy: F2([1.1, .95, .80, -.05, 0], { g: [0, .3], doze: 1 }), bored: F2([1.1, .9, .5, 0, 0], { g: [.75, -.2], b: [1.5, 0] }),
  think: { l: [1, .92, 0, 0, 0], r: [1, .78, .36, .1, .12], g: [-.45, -.2], b: [-2.5, -.1, 1, .25] }, doubt: { l: [1, .74, .44, .2, .16], r: [1.04, .92, 0, 0, 0], g: [.2, .1], b: [2, .3, -3, -.15] }, wink: { l: [1.05, 1, 0, 0, .34], r: [1.1, .9, 0, 0, .8] },
  love: F2([1, 1, 0, 0, 0], { ic: "love" }), star: F2([1, 1, 0, 0, 0], { ic: "star" }), dizzy: F2([1, 1, 0, 0, 0], { ic: "dizzy" }), scan: F2([1, 1, 0, 0, 0], { ic: "scan" }) };

// ── 몸짓 ── 시각마다 목표. h 고개 기울기 · yw 돌아봄 · pt 끄덕임 · u 위팔 · l 앞팔 · t 태블릿 팔 · y 뜀 · lean/sway/tw 윗몸 기울기 · 무게 옮김 · 몸 돌림 · sq 무릎 굽힘 · a/b 왼발 · 오른발 들기 · f 표정 · hd 손
const wv = (m, a, f, p = 0) => t => m + a * sin(t * f + p), lift = (f, p, k) => t => k * max(0, sin(t * f + p));
const ACT = {
  wave: [[0, { u: 8, l: 6, lean: 2, sq: 5, f: "smile" }], [.16, { u: -96, l: -62, h: 3, yw: .1, lean: -3, sway: -5, f: "joy", hd: "open" }], [.5, { u: wv(-112, 3, 5.2), l: wv(-52, 24, 10.4), h: wv(5, 2.5, 5.2), lean: -4, sway: -7, f: "joy", hd: "open" }], [2.5, { u: -48, l: -52, h: 2, f: "smile", hd: "open" }], [2.72, { f: "smile" }], [3.3, {}]],
  bow: [[0, { pt: -.25, lean: -1, f: "calm" }], [.2, { pt: 1, hy: 15, sq: 9, u: 3, l: 2, f: "sleepy" }], [1.15, { pt: 1, hy: 15, sq: 9, u: 3, l: 2, f: "sleepy" }], [1.45, { pt: -.1, f: "smile" }], [2.2, {}]],
  nod: [[0, { pt: -.35 }], [.16, { pt: .8, hy: 5, f: "smile" }], [.42, { pt: -.25 }], [.64, { pt: .65, hy: 4, f: "smile" }], [.95, { f: "smile" }], [1.4, {}]],
  think: [[0, { h: 3, u: 4 }], [.18, { h: -9, hx: -4, lean: 3, sway: 6, u: -14, l: -142, f: "think", hd: "point" }], [1.3, { h: wv(-8, 2, 2), hx: -4, yw: -.25, pt: -.3, lean: 3, sway: 6, u: -12, l: -146, f: "think", hd: "point" }], [2.6, { h: 4, pt: -.3, sway: -3, u: -50, l: -112, f: "surprise", hd: "point" }], [3.4, { f: "smile" }], [3.9, {}]],
  tablet: [[0, { h: 2, t: -4 }], [.18, { t: 15, h: -7, yw: -.55, pt: .45, lean: 3, sway: 5, f: "focus" }], [1, { t: wv(13, 1.4, 7), h: wv(-7, 1.2, 2.2), yw: -.55, pt: wv(.5, .1, 4.4), u: -10, l: -18, lean: 3, sway: 5, f: "scan", beam: 1 }], [3, { t: 10, h: 2, yw: .1, pt: -.1, f: "smile", beam: 1 }], [3.5, {}]],
  point: [[0, { u: 16, l: -14, h: -3, yw: -.2, lean: -3, sway: 5 }], [.26, { u: -84, l: -8, h: 5, yw: .7, lean: 6, sway: -6, tw: .5, f: "alert", hd: "point" }], [.75, { u: wv(-80, 1.5, 3), l: -6, h: 4, yw: .6, lean: 5, sway: -5, tw: .45, f: "focus", hd: "point" }], [1.9, { u: -34, l: -34, yw: 0, f: "focus" }], [2.15, {}]],
  stop: [[0, { u: 10, lean: 2, f: "alert" }], [.2, { u: -44, l: -118, h: -2, pt: .1, lean: -3, sq: 7, f: "alert", hd: "open" }], [1.9, { u: -44, l: -116, h: 1, yw: wv(0, .35, 4), lean: -2, sq: 6, f: "alert", hd: "open" }], [2.5, {}]],
  radio: [[0, { u: 4, h: 2 }], [.18, { u: -62, l: -160, h: 8, hx: 4, yw: .5, pt: .45, lean: 1, sway: -4, f: "focus" }], [.7, { u: -62, l: -160, h: wv(8, 1.4, 7), hx: 4, yw: .5, pt: wv(.45, .1, 8), lean: 1, sway: -4, f: "alert" }], [2.6, { u: -20, l: -50, h: 1, pt: .3, f: "focus" }], [3, {}]],
  thumb: [[0, { u: 10, l: 4, sq: 5 }], [.18, { u: -38, l: -58, h: 6, lean: -3, sway: 6, yw: .1, sq: 0, f: "wink", hd: "thumb" }], [1.1, { u: -40, l: -52, h: 6, lean: -3, sway: 6, pt: .25, f: "joy", hd: "thumb" }], [1.9, {}]],
  cheer: [[0, { sq: 24, u: 14, l: -6, pt: .3, f: "joy" }], [.22, { y: 46, a: 26, b: 20, u: -142, l: -22, t: 16, pt: -.5, f: "star", hd: "open" }], [.5, { y: 0, sq: 20, u: -126, l: -40, pt: .3, f: "star", hd: "open" }], [.7, { y: 34, a: 16, b: 24, u: -146, l: -14, t: 15, pt: -.5, f: "star", hd: "open" }], [.96, { y: 0, sq: 17, u: -124, l: -40, f: "star", hd: "open" }], [1.15, { u: wv(-132, 7, 9), l: wv(-30, 14, 9), t: 8, sway: wv(0, 6, 6), f: "joy", hd: "open" }], [2.1, { f: "joy" }], [2.6, {}]],
  march: [[0, { sq: 6, lean: 2 }], [.15, { a: lift(6.6, 0, 30), b: lift(6.6, PI, 30), sway: wv(0, 7, 6.6, PI / 2 + 1.2), u: wv(4, 17, 6.6), l: wv(-26, 10, 6.6), t: wv(2, 5, 6.6, PI), tw: wv(0, .3, 6.6), hy: wv(0, 3, 13.2), f: "focus" }], [3, { f: "smile" }], [3.4, {}]],
  look: [[0, { yw: .2 }], [.15, { yw: -1, h: -3, pt: -.1, tw: -.35, sway: 4, f: "calm" }], [1, { yw: -.9, h: -3, pt: -.3, tw: -.3, sway: 4, f: "doubt" }], [1.45, { yw: 1, h: 4, pt: -.15, tw: .4, sway: -5, f: "calm" }], [2.3, { yw: .9, h: 5, pt: -.45, tw: .4, sway: -5, f: "surprise" }], [3, {}]],
  surf: [[0, { sq: 12, f: "surprise" }], [.2, { sq: 20, u: wv(-64, 12, 3.1), l: wv(-16, 8, 3.1, 1), t: wv(10, 8, 3.1, 2), lean: wv(0, 7, 3.1), sway: wv(0, 14, 3.1, .6), h: wv(0, 7, 3.1, 3.4), a: lift(1.55, 0, 9), b: lift(1.55, PI, 9), f: "star", hd: "flat" }], [3.6, { sq: 10, f: "joy" }], [4.1, {}]],
  brr: [[0, { sq: 4 }], [.15, { h: wv(0, 1.6, 38), sway: wv(0, 1.5, 31), pt: .3, sq: 12, u: 7, l: 5, t: 10, hy: 9, f: "worry" }], [1.6, { pt: -.6, h: -4, f: "doubt" }], [2.3, {}]],
  yawn: [[0, { pt: .2, f: "sleepy" }], [.4, { pt: -.9, h: -7, hy: -6, lean: -4, u: -9, l: -6, t: 5, f: "sleepy" }], [2, { pt: .5, hy: 6, sq: 5, f: "sleepy" }], [2.6, { h: wv(0, 3, 16), f: "surprise" }], [3.1, { f: "calm" }], [3.3, {}]],
  stretch: [[0, { sq: 8, pt: .2, f: "calm" }], [.25, { u: -150, l: -10, t: 20, pt: -.6, hy: -5, lean: -2, a: 3, b: 3, f: "sleepy", hd: "open" }], [1.1, { u: -152, l: -14, t: 20, lean: wv(0, 6, 2), sway: wv(0, 8, 2, .5), pt: -.55, f: "joy", hd: "open" }], [2.9, { u: -30, l: -20, sq: 6, f: "smile" }], [3.3, {}]],
  heart: [[0, { sq: 6 }], [.16, { h: -9, hx: -3, sway: 9, lean: 4, u: -16, l: -134, a: 12, f: "love", hd: "flat" }], [1, { h: 8, hx: 3, sway: -9, lean: -4, u: -14, l: -136, b: 12, f: "love", hd: "flat" }], [1.9, { f: "joy" }], [2.5, {}]],
  dizzy: [[0, { f: "surprise", y: 14, a: 8, b: 8 }], [.3, { h: wv(0, 9, 5), hx: wv(0, 6, 5, 1), sway: wv(0, 10, 5, 2), lean: wv(0, 4, 5, 2), sq: 8, u: wv(-14, 10, 5), f: "dizzy" }], [2.3, { h: wv(0, 4, 20), f: "calm" }], [2.8, {}]],
  talk: [[0, { u: -14, l: -58, h: 4, sway: 4, yw: .15, hd: "open" }], [.45, { u: -20, l: -88, h: -3, pt: -.15, lean: 2, hd: "open" }], [.95, { u: -12, l: -54, h: 5, pt: .2, sway: -3, hd: "open" }], [1.4, { u: -18, l: -78, h: 1, hd: "open" }], [1.9, {}]],
  talk2: [[0, { t: 9, h: -5, yw: -.3, lean: 2, sway: -5 }], [.6, { t: 4, u: -12, l: -48, h: 3, hd: "flat" }], [1.2, { t: 8, h: -3, u: -8, l: -30 }], [1.8, {}]] };

const VS = `attribute vec2 p;attribute vec3 u;uniform vec4 V;uniform vec2 O;varying vec3 vU;varying vec2 vP;void main(){vP=p;vU=u;gl_Position=vec4((p.x+O.x+V.x)/V.z*2.-1.,1.-(p.y+O.y+V.y)/V.w*2.,0.,1.);}`;
// 그림 위에 주사선 · 훑는 빛 · 장면의 빛(왼쪽 L, 오른쪽 Q)을 얹는다
const FS = `precision mediump float;uniform sampler2D S;uniform float M,Y;uniform vec3 L,Q,G;varying vec3 vU;varying vec2 vP;
void main(){vec4 c;if(M>1.5){float r=length(vU.xy);c=vec4(0.,0.,.02,1.)*smoothstep(1.,.1,r)*.62*vU.z;gl_FragColor=c;return;}
 c=texture2D(S,vU.xy)*vU.z;if(c.a<.004)discard;if(M>.5){gl_FragColor=c;return;}
 if(G.x+G.y+G.z>0.){gl_FragColor=vec4(G,1.)*c.a*.5;return;}
 float ln=step(1.,mod(gl_FragCoord.y,4.));c.rgb=mix(c.rgb,vec3(.5,.93,1.)*c.a,(1.-ln)*.12);c.rgb*=mix(1.,.94,ln);
 float s=(vP.x-190.)/150.,lu=dot(c.rgb,vec3(.3,.6,.1));c.rgb+=(L*smoothstep(.25,-1.1,s)+Q*smoothstep(-.15,1.1,s))*(.05*c.a+lu*.34);
 float d=vP.y-Y;c.rgb=mix(c.rgb,vec3(.62,.98,1.)*c.a,d<0.?.55*exp(d*.022):.8*exp(-d*.5));gl_FragColor=c;}`;

export function rig(cv, sheet, { lights, glass }) {
  const gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: "low-power" }); if (!gl) return null;
  const mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error("47 AI", gl.getShaderInfoLog(o)); return o; };
  const pg = gl.createProgram(); gl.attachShader(pg, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(pg, mk(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pg); if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) return null; gl.useProgram(pg);
  const un = Object.fromEntries(["V", "O", "M", "Y", "L", "Q", "G"].map(k => [k, gl.getUniformLocation(pg, k)])), bp = gl.createBuffer(), bi = gl.createBuffer(), ap = gl.getAttribLocation(pg, "p"), au = gl.getAttribLocation(pg, "u");
  gl.bindBuffer(gl.ARRAY_BUFFER, bp); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bi); gl.enableVertexAttribArray(ap); gl.enableVertexAttribArray(au); gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(au, 3, gl.FLOAT, false, 20, 8);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); const tx = img => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  const EX = 104, EY = 68, EW = 164, EH = 94, ek = 2.5, ec = document.createElement("canvas"); ec.width = EW * ek; ec.height = EH * ek; const ex = ec.getContext("2d"), T0 = tx(sheet), T1 = tx(ec);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0); gl.uniform4f(un.V, PX, PY, VW, VH);

  // 용수철: 이름 → [빠르기, 감쇠]
  const cfg = { h: [9, .62], hx: [8, .75], hy: [10, .62], yw: [9.5, .78], pt: [11, .68], u: [10.5, .7], l: [12, .6], t: [8, .55], y: [17, .85], lean: [8.5, .74], sway: [7.5, .82], tw: [8, .8], sq: [13, .6], a: [17, .8], b: [17, .8], gx: [26, .9], gy: [26, .9], beam: [8, 1] };
  const ks = Object.keys(cfg), zero = () => Object.fromEntries(ks.map(k => [k, 0])), P = zero(), V = zero(), G = zero();
  const LAG = { y: 40, a: 40, b: 40, gx: 60, gy: 60, sq: 34, sway: 26, lean: 20, tw: 20, yw: 14, pt: 16, h: 13, u: 12, l: 9, t: 10 };      // 클수록 먼저 출발한다
  const spring = (o, dt) => { for (let n = max(1, Math.ceil(dt / .008)), h = dt / n; n--;) for (const k of ks) { const [w, z] = cfg[k]; G[k] += ((o[k] || 0) - G[k]) * (1 - exp(-h * (LAG[k] || 12))); V[k] += ((G[k] - P[k]) * w * w - 2 * z * w * V[k]) * h; P[k] += V[k] * h; } };

  // ── 휘기 ── 원본 자리 → 놓일 자리
  let br = 0, now = 0; const HIP = 470, bell = (y, c, w) => exp(-(((y - c) / w) ** 2)), O = [0, 0], R = [0, 0];
  const fx = y => { const u = (H - y) / H; return P.sway * sin(clamp(u / .72, 0, 1.25) * PI) + P.lean * 4.2 * max(0, u) ** 1.7; }, fy = y => { const sq = P.sq + br * 1.6; return y >= HIP ? y + sq * clamp((H - 62 - y) / (H - 62 - HIP)) : y + sq - br * 2.4 * bell(y, 230, 90); };
  // side: -1 왼다리 1 오른다리. 든 다리는 허벅지가 짧아지고 무릎이 앞으로 나오며 발끝이 처진다
  const body = (x, y, side = 0) => { const w = 1 + br * .012 * bell(y, 260, 80), up = ss(470, 330, y); let X = 195 + (x - 195) * w + fx(y) + P.tw * 13 * cos(clamp((x - 200) / 125, -1, 1) * PI / 2) * up, Y = fy(y);
    if (up > 0) { const c = ss(-20, -120, P.u) * ss(225, 300, x) * ss(300, 210, y); Y -= 11 * c; X -= 5 * c; }
    if (side && y > 455) { const k = max(0, side < 0 ? P.a : P.b), e = side < 0 ? 158 : 272, s = ss(455, 640, y); Y -= k * s; X += side * k * .16 * bell(y, 555, 60); X = e + (X - e) * (1 + k * .0032 * bell(y, 555, 70)); if (y > 625) { const r = k * .0065 * -side * .6, cx = e + fx(640), cy = 645 - k, dx = X - cx, dy = Y - cy, t = ss(625, 660, y); X += (-dy * r) * t; Y += (dx * r + k * .07 * (side < 0 ? (200 - x) / 90 : (x - 200) / 130)) * t; } }
    O[0] = X; O[1] = Y - P.y; return O; };
  const C = [198, 112], head = (x, y) => { const nx = (x - C[0]) / 94, ny = (y - C[1]) / 90, z = sqrt(max(0, 1 - nx * nx - ny * ny)), e = clamp((abs(nx) - .86) * 5); let X = x + P.yw * (19 * z - 5 * (1 - z) * e), Y = y + P.pt * (15 * z - 4 * clamp(-ny - .7, 0, .4) * 2.5);
    const a = P.h * D, dx = X - 204, dy = Y - 184, c = cos(a), s = sin(a), y0 = 184; O[0] = 204 + dx * c - dy * s + fx(y0) + P.hx + P.tw * 11; O[1] = y0 + dx * s + dy * c + fy(y0) - y0 + P.hy - P.y; return O; };
  const tab = (x, y) => { const a = P.t * D + atan2(fx(318) - fx(358), 40), dx = x - 96, dy = y - 338, c = cos(a), s = sin(a); O[0] = 96 + dx * c - dy * s + fx(338) + P.tw * 3; O[1] = 338 + dx * s + dy * c + fy(338) - 338 - P.y; return O; };
  // 팔: 어깨 → 팔꿈치 → 손목 중심선을 부드러운 곡선으로 다시 놓는다
  const AX = [312, 322, 328, 328, 325], AYs = [185, 275, 322, 360, 404], axis = y => { for (let i = 1; i < 5; i++) if (y <= AYs[i] || i === 4) { const k = (y - AYs[i - 1]) / (AYs[i] - AYs[i - 1]); return AX[i - 1] + (AX[i] - AX[i - 1]) * k; } };
  const N = 30, CX = new Float32Array(N + 1), CY = new Float32Array(N + 1), CA = new Float32Array(N + 1), S0 = 238, S1 = 404;
  const arm = () => { const bend = abs(P.l), wd = 24 + bend * .22, c = ss(-20, -120, P.u); body(306, 238); let x = O[0] + 6 - 4 * c, y = O[1] - 3 * c; const st = (S1 - S0) / N, base = atan2(fx(218) - fx(258), 40); for (let i = 0; i <= N; i++) { const q = S0 + st * i, k = ss(322 - wd, 322 + wd, q), a = base + (P.u + P.l * k) * D; CX[i] = x; CY[i] = y; CA[i] = a; const dx = axis(q + st) - axis(q), l = hypot(dx, st), t = atan2(-dx, st) + a; x += -sin(t) * l; y += cos(t) * l; } };
  const sleeve = (x, y) => { const q = clamp((y - S0) / (S1 - S0) * N, 0, N), i = min(N - 1, floor(q)), k = q - i, cx = mix(CX[i], CX[i + 1], k), cy = mix(CY[i], CY[i + 1], k), a = mix(CA[i], CA[i + 1], k), yy = S0 + (S1 - S0) * q / N, dx = x - axis(yy), dy = y - yy; O[0] = cx + dx * cos(a) - dy * sin(a); O[1] = cy + dx * sin(a) + dy * cos(a); return O; };

  // ── 그물 ── 꼭짓점 (x, y, u, v, 짙기)
  const vb = new Float32Array(5 * 2600), ib = new Uint16Array(12000); let nv = 0, ni = 0; const runs = [];
  const grid = (sx, sy, sw, sh, ox, oy, nx, ny, f, al = 1, opt) => { const b = nv, from = ni; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, v = j / ny, x = ox + sw * u; let y = oy + sh * v; if (opt) y = mix(opt(x), oy + sh, v); f(x, y); const k = nv++ * 5; vb[k] = O[0]; vb[k + 1] = O[1]; vb[k + 2] = (sx + x - ox) / AW; vb[k + 3] = (sy + y - oy) / AH; vb[k + 4] = al; } for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = b + j * (nx + 1) + i, c = a + nx + 1; ib[ni++] = a; ib[ni++] = a + 1; ib[ni++] = c; ib[ni++] = c; ib[ni++] = a + 1; ib[ni++] = c + 1; } return [from, ni - from]; };
  const COL = [[95, 174], [118, 181], [126, 187], [140, 191.5], [165, 195.5], [176, 194], [200, 188], [230, 180], [262, 169], [291, 153.5], [300, 152]], collar = x => { for (let i = 1; i < COL.length; i++) if (x <= COL[i][0]) { const [a, c] = COL[i - 1], [b, d] = COL[i]; return c + (d - c) * clamp((x - a) / (b - a)); } return 152; };
  const HAND = { open: [622, 0], flat: [722, 0], point: [622, 120], thumb: [722, 120] }; let hd = "", hp = "", hk = 1;
  const hand = (n, al) => { if (n) { const k = .98, [sx, sy] = HAND[n], i = N, a = CA[i], c = cos(a), s = sin(a); return grid(sx, sy, 100, 120, 0, 0, 1, 1, (x, y) => { const dx = (x - 46) * k, dy = (y - 9) * k - 6; O[0] = CX[i] + dx * c - dy * s; O[1] = CY[i] + dx * s + dy * c; return O; }, al); } return grid(472, 232, 99, 105, 270, 380, 4, 4, sleeve, al); };

  // ── 눈 ──
  const E = { l: [1, 1, 0, 0, 0], r: [1, 1, 0, 0, 0] }, EV = { l: [0, 0, 0, 0, 0], r: [0, 0, 0, 0, 0] }; let face = "calm", ic = "", icK = 0, bw = 0, bf = [0, 0], bAt = 2, bTo = -1, lvl = 0, fAt = 0;
  const EYE = { l: [131.5, 123, 12.2, 15.6, -.06], r: [216, 107, 18.4, 15.4, -.13] };
  const visor = new Path2D("M111 101C150 87 200 78 226 78.5C246 79 254 84 257 97C259 108 258 118 252 124C242 132 150 151 117 151C112 140 109 116 111 101Z");
  const eyes = dt => { const fc = FACE[face], w = 21, z = .78; for (const s of ["l", "r"]) for (let i = 0; i < 5; i++) for (let n = 2; n--;) { EV[s][i] += ((fc[s][i] - E[s][i]) * w * w - 2 * z * w * EV[s][i]) * dt / 2; E[s][i] += EV[s][i] * dt / 2; }
    if (fc.ic && ic !== fc.ic && icK < .05) ic = fc.ic; icK = clamp(icK + (fc.ic && fc.ic === ic ? dt : -dt) * 8); if (now > bAt) { bTo = now + .17; bAt = now + (Math.random() < .05 ? .32 : rnd(2, 6)); }
    const bl = now < bTo ? clamp(min((bTo - now) / .09, (now - bTo + .17) / .06)) : 0, c = fc.c || "#d2fdff"; bw = clamp(bw + (fc.b ? dt : -dt) * 9); if (fc.b) bf = fc.b; ex.setTransform(1, 0, 0, 1, 0, 0); ex.clearRect(0, 0, ec.width, ec.height); ex.setTransform(ek, 0, 0, ek, -EX * ek, -EY * ek); ex.save(); ex.clip(visor);
    if (ic === "scan" && icK > 0) { const u = sin((now - fAt) * 4.2) * .5 + .5, x = 126 + 112 * u, y = 125 - 21 * u; for (const [r, a] of [[30, .16], [18, .3], [8, 1]]) { ex.globalAlpha = a * icK; ex.fillStyle = r < 10 ? "#effeff" : "#6af4ff"; ex.beginPath(); ex.ellipse(x, y, r * .55, r < 10 ? 17 : 22, -.1, 0, 7); ex.fill(); } ex.globalAlpha = .5 * icK; ex.strokeStyle = "#a8f8ff"; ex.lineWidth = 1.6; ex.beginPath(); ex.moveTo(118, 128); ex.lineTo(250, 103); ex.stroke(); }
    for (const s of ["l", "r"]) { const [ox, oy, rx, ry, rot] = EYE[s], e = E[s], q = s === "l" ? 1 : -1, X = ox + P.gx * 8, Y = oy + P.gy * 6.5 - P.gx * 1.4 + bw * 3.2, rw = rx * e[0] * (1 + bl * .1), rh = ry * max(.05, e[1] * (1 - bl * .94) * (fc.doze ? .86 + .22 * sin((now - fAt) * 1.7) : 1)) * (1 + lvl * .16); ex.save(); ex.translate(X, Y); ex.rotate(rot); const a0 = 1 - icK;
      if (a0 > .02) { ex.save(); const top = -rh + 2 * rh * clamp(e[2]), sl = e[3] * rh * q; if (e[2] > .02 || abs(e[3]) > .02) { ex.beginPath(); ex.moveTo(-rw * 1.7, top - sl * 1.2); ex.lineTo(rw * 1.7, top + sl * 1.2); ex.lineTo(rw * 1.7, rh * 2); ex.lineTo(-rw * 1.7, rh * 2); ex.closePath(); ex.clip(); }
        const shape = k => { ex.beginPath(); ex.ellipse(0, 0, rw * k, rh * k, 0, 0, 7); ex.fill(); }; ex.globalAlpha = a0 * .2; ex.fillStyle = "#7df6ff"; shape(1.34); ex.globalAlpha = a0; ex.fillStyle = c; shape(1); ex.fillStyle = "#ffffff"; ex.globalAlpha = a0 * .6; shape(.6); ex.restore();
        // 눈썹: 작은 화면에서도 집중 · 경계 · 걱정 · 슬픔이 갈라져 보이게 한다
        if (bw > .02) { const k = s === "l" || bf.length < 3 ? 0 : 2, y = -ry * .98 - 3.4 + bf[k], t = bf[k + 1] * (bf.length > 2 ? 1 : q); ex.globalAlpha = a0 * bw; ex.strokeStyle = c; ex.lineWidth = 3.6; ex.lineCap = "round"; ex.beginPath(); ex.moveTo(-rx * .78, y - t * rx * .55); ex.lineTo(rx * .78, y + t * rx * .55); ex.stroke(); }
        if (fc.tear && s === "r") { const u = ((now - fAt) * .55) % 1; ex.globalAlpha = a0 * (1 - u) * .95; ex.fillStyle = "#8fe0ff"; ex.beginPath(); ex.ellipse(rx * .55, rh * .7 + u * 17, 2.6, 4.2, 0, 0, 7); ex.fill(); }
        // 웃는 눈: 아랫눈꺼풀이 둥글게 밀고 올라와 초승달만 남긴다
        if (e[4] > .02) { ex.globalCompositeOperation = "destination-out"; ex.globalAlpha = 1; ex.fillStyle = "#000"; ex.beginPath(); const k = e[4]; ex.ellipse(0, rh * (2.35 - 1.95 * k), rw * 1.42, rh * 1.22, 0, 0, 7); ex.fill(); ex.globalCompositeOperation = "source-over"; } }
      if (icK > .02 && ic !== "scan") { const t = now - fAt, k = ry * (1.02 + .1 * sin(t * 7)) * (.4 + .6 * icK), wx = s === "l" ? .86 : 1.1; ex.globalAlpha = icK; ex.scale(wx, 1); ex.fillStyle = ic === "love" ? "#ff8fc4" : ic === "star" ? "#fff3a6" : "#d2fdff"; ex.beginPath();
        if (ic === "love") { ex.moveTo(0, k * .95); ex.bezierCurveTo(-k * 1.5, -k * .1, -k * .75, -k * 1.15, 0, -k * .42); ex.bezierCurveTo(k * .75, -k * 1.15, k * 1.5, -k * .1, 0, k * .95); ex.fill(); }
        else if (ic === "star") { for (let i = 0; i < 10; i++) { const r = i % 2 ? k * .5 : k * 1.12, a = i * PI / 5 - PI / 2 + sin(t * 3) * .15; ex[i ? "lineTo" : "moveTo"](cos(a) * r, sin(a) * r); } ex.closePath(); ex.fill(); }
        else { ex.strokeStyle = "#d2fdff"; ex.lineWidth = 2.6; ex.lineCap = "round"; for (let i = 0; i < 44; i++) { const a = i * .36 - t * 7 * q, r = i / 43 * k; ex[i ? "lineTo" : "moveTo"](cos(a) * r, sin(a) * r); } ex.stroke(); } }
      ex.restore(); }
    // 바이저 반사: 지금 장면의 빛과 움직임이 유리에 비친다. 눈 뒤에 깐다
    if (glass) { ex.globalAlpha = 1; ex.globalCompositeOperation = "destination-over"; const [A, B, sp] = glass(now), css = (v, a) => `rgba(${v.map(n => Math.round(255 * clamp(n))).join()},${a})`, g = ex.createLinearGradient(108, 0, 262, 0); g.addColorStop(0, css(A, .46)); g.addColorStop(.38, css(A, .05)); g.addColorStop(.66, css(B, .05)); g.addColorStop(1, css(B, .46)); ex.fillStyle = g; ex.fillRect(104, 68, 164, 94);
      for (let i = 0; i < 7; i++) { const u = (i / 7 + now * sp * .05 + P.yw * .12 + 8) % 1, e = abs(u - .5) * 2, x = 185 + (u - .5) * 166, h = 7 + (i * 37 % 11) * 1.6; ex.fillStyle = css(i % 2 ? A : B, .34 * e * e); ex.beginPath(); ex.ellipse(x, 133 - u * 26 - h * .5, 2.2 + 2.4 * (1 - e), h, -.12, 0, 7); ex.fill(); } }
    ex.restore(); gl.bindTexture(gl.TEXTURE_2D, T1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ec); };

  // ── 몰기 ──
  let narrow = false, act = null, t0 = 0, pace = 1, big = 1, glitch = -1, mood = "calm", mini = 0, miniF = "", last = ""; const look = { x: 0, y: 0, at: 0 }, pt = { x: 0, y: 0, at: -99 }, wob = (a, b, c) => sin(now * a + c) * .6 + sin(now * b + c * 2.3) * .4;
  const begin = n => { act = n; t0 = now; pace = rnd(.9, 1.08); big = rnd(.88, 1.12); }, setFace = n => { if (n !== face) { face = n; fAt = now; } };
  const step = (dt, { chip = "", level = 0 } = {}) => { now += dt; lvl = level; const q = ACT[act], a = (now - t0) * pace; let g = {}; if (q) { let fr = {}; for (const f of q) if (a >= f[0]) fr = f[1]; for (const k in fr) g[k] = typeof fr[k] === "function" ? fr[k](a) : fr[k]; if (a > q[q.length - 1][0] + .25) act = null; }
    if (chip === "talk" && !act && Math.random() < dt * .9) begin(Math.random() < .6 ? "talk" : "talk2");
    // 눈이 먼저 가고 머리가 늦게 따라간다
    if (now > look.at) { const far = Math.random() < .55; look.x = far ? rnd(-1, 1) : 0; look.y = far ? rnd(-.6, .5) : 0; look.at = now + rnd(1.3, 4); } const pty = now - pt.at < 2.5, lx = clamp(pty ? pt.x * 2 : chip === "hear" ? .3 : look.x, -1, 1), ly = clamp(pty ? pt.y * 2 : look.y, -1, 1), calm = act ? .3 : 1;
    if (now > mini) { miniF = Math.random() < .5 ? ["smile", "think", "doubt", "focus", "bored", "joy"][Math.random() * 6 | 0] : ""; mini = now + (miniF ? rnd(1.2, 2.6) : rnd(2, 5)); } setFace(g.f || (chip === "hear" ? "surprise" : chip === "think" ? "think" : chip === "talk" ? "smile" : miniF || mood));
    if (narrow && act === "point" && g.hd) g.u -= 60; if (narrow && act === "surf" && g.hd) { g.u *= .55; g.l -= 46; }      // 좁은 화면에서는 손이 화면 밖으로 나가지 않게 위로 뻗는다
    const want = g.hd || ""; if (want !== hd) { hp = hd; hd = want; hk = 0; } hk = min(1, hk + dt * 9);
    br = sin(now * 1.55) * .7 + sin(now * 3.1) * .12; const o = { ...g }; for (const n of ["h", "lean", "sway", "t", "yw"]) o[n] = (o[n] || 0) * big; const fg = FACE[face].g || [0, 0];
    o.gx = clamp((o.yw || 0) * .7 + lx * calm + fg[0], -1, 1); o.gy = clamp((o.pt || 0) * .5 + ly * .8 * calm + fg[1], -1, 1); o.yw = clamp((o.yw || 0) + lx * .62 * calm, -1.15, 1.15); o.pt = (o.pt || 0) + ly * .5 * calm + level * .28 * sin(now * 9); o.tw = (o.tw || 0) + P.yw * .16;
    o.sway = (o.sway || 0) + wob(.55, .83, 1) * 7 * calm; o.lean = (o.lean || 0) + wob(.43, .71, 4) * 1.4 * calm; o.h = (o.h || 0) + wob(.6, 1.1, 2) * 1.8 * calm + lx * 2 * calm - V.lean * .14 - V.sway * .03; o.hy = (o.hy || 0) - br * 1.3;
    o.u = (o.u || 0) + (wob(.7, 1.3, 5) * 1.6 - br * .8) * calm - V.sway * .05 - V.lean * .1 - V.y * .02; o.l = (o.l || 0) - 3 - V.u * .05 + wob(.9, 1.5, 7) * 2 * calm - level * 6; o.t = (o.t || 0) + (wob(.8, 1.2, 3) * 1.8 + br * .7) * calm - V.sway * .06 + V.y * .012; spring(o, dt); P.a = max(0, P.a); P.b = max(0, P.b); P.y = max(0, P.y); };
  const paint = () => { nv = ni = 0; runs.length = 0; arm(); const g = (...a) => grid(...a);
    // 그림자: 뛰면 작아지고 옅어진다. 든 발 쪽은 더 옅다
    const sh = (x, y, rx, k) => { const r = rx * (1 - P.y * .004), b = nv, f = ni; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([u, v]) => { const q = nv++ * 5; vb[q] = x + u * r; vb[q + 1] = y + v * r * .24; vb[q + 2] = u; vb[q + 3] = v; vb[q + 4] = k * (1 - P.y * .008); }); for (const i of [0, 1, 2, 2, 1, 3]) ib[ni++] = b + i; runs.push([2, f, 6]); }; sh(150, 678, 88, 1 - P.a * .012); sh(272, 704, 84, 1 - P.b * .012);
    const A = ni; g(0, 0, W, 320, 0, 140, 12, 18, (x, y) => body(x, y)); g(0, 320, 205, 260, 0, 460, 6, 20, (x, y) => body(x, y, -1)); g(205, 320, 164, 260, 205, 460, 5, 20, (x, y) => body(x, y, 1)); g(574, 232, 112, 150, 0, 215, 1, 1, tab); g(370, 0, 250, 230, 80, 0, 16, 15, head); runs.push([0, A, ni - A]);
    { const b = nv, f = ni, nx = 12, ny = 7; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, v = j / ny; head(EX + EW * u, EY + EH * v); const k = nv++ * 5; vb[k] = O[0]; vb[k + 1] = O[1]; vb[k + 2] = u; vb[k + 3] = v; vb[k + 4] = 1; } for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = b + j * (nx + 1) + i, c = a + nx + 1; for (const q of [a, a + 1, c, c, a + 1, c + 1]) ib[ni++] = q; } runs.push([1, f, ni - f]); }
    const B = ni; g(95, 0, 205, 100, 95, 140, 22, 3, (x, y) => body(x, y), 1, collar); if (hk < 1) hand(hp, min(1, 2 - 2 * hk)); hand(hd, min(1, 2 * hk)); g(370, 232, 99, 225, 270, 185, 5, 34, sleeve); runs.push([0, B, ni - B]);
    gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.COLOR_BUFFER_BIT); gl.bufferData(gl.ARRAY_BUFFER, vb.subarray(0, nv * 5), gl.DYNAMIC_DRAW); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ib.subarray(0, ni), gl.DYNAMIC_DRAW);
    const [L, Q] = lights(now); gl.uniform3fv(un.L, L); gl.uniform3fv(un.Q, Q); gl.uniform1f(un.Y, -200 + (now % 5.2) / 5.2 * 1150);
    const pass = (ox, oy, c, eye) => { gl.uniform2f(un.O, ox, oy); gl.uniform3fv(un.G, c); for (const [m, f, n] of runs) { if (c[0] + c[1] + c[2] && m) continue; if (!eye && m === 1) continue; gl.uniform1f(un.M, m); gl.bindTexture(gl.TEXTURE_2D, m === 1 ? T1 : T0); gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, f * 2); } };
    if (now < glitch) { const k = rnd(4, 10); pass(-k, 0, [0, .94, 1]); pass(k, 0, [1, .16, .74]); } pass(now < glitch ? rnd(-3, 3) : 0, 0, [0, 0, 0], true); };
  const size = k => { cv.width = Math.round(VW * k); cv.height = Math.round(VH * k); };
  const KEYS = Object.keys(ACT).filter(k => !k.startsWith("talk") && k !== "dizzy"), any = L => { const p = (L || KEYS).filter(k => k !== last); return p[Math.random() * p.length | 0]; };
  return { narrow: v => { narrow = v; }, step: (dt, o) => { step(dt, o); eyes(min(dt, .034)); }, paint, size, names: Object.keys(ACT), play: n => { if (!ACT[n]) return false; last = n; begin(n); return true; }, any, glitch: s => { glitch = now + s; }, mood: m => { mood = m; mini = now + rnd(2, 4); miniF = ""; }, point: (x, y) => { pt.x = x; pt.y = y; pt.at = now; }, unpoint: () => { pt.at = -99; }, busy: () => !!act || now - pt.at < 2.5, state: () => ({ act, face, hd, P: { ...P } }), show: f => { setFace(f); mood = f; miniF = ""; mini = now + 99; }, tabAt: () => { tab(40, 250); return [O[0], O[1], P.beam]; }, get now() { return now; } };
}
export const BOX = { W, H, PX, PY, VW, VH };
