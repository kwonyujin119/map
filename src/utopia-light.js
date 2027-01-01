// V. Utopia 의 시간대: 아침 안개 · 한낮 · 노을 · 밤. 35초 이야기가 한 바퀴 돌 때마다 다음 시간대로 넘어간다(처음은 보는 사람의 지금 시각)
// 해(밤에는 달) · 하늘 · 공기 · 창문 불빛을 모두 아래 값으로 정하고, 셰이더는 이 값만 읽는다. 색은 한낮을 1 로 본 선형 값이다.
import { DataTexture, Vector3, Vector4 } from "three";
const V = (...a) => new Vector3(...a), u = value => ({ value });
// dir 해 쪽 · sun 해의 빛 · hemi 하늘빛/땅빛 · A 공기 B 해 쪽 공기 D 짙기 · Z X 하늘 아래/위 · I 볕 U 그늘에 곱하는 색 · H 해의 반짝임 · C K 구름 그늘/볕 · N 밤 · W 켜진 창의 비율 · G 지평선의 도시 불빛 · e 노출
export const MOODS = [
  { id: "morning", dir: [-.72, .25, .26], sun: ["#ffc48a", 3.9], hemi: ["#b3c6e6", "#6a6654", 1.25], A: [.64, .70, .80], B: [1.30, .96, .66], D: 2.1, Z: [.36, .52, .78], X: [.10, .22, .48], I: [1.05, .86, .66], U: [.95, .98, 1.05], H: [1.3, .9, .55], C: [.46, .47, .58], K: [1.38, 1.10, .86], N: .08, W: .05, G: [0, 0, 0], e: 1.38 },
  { id: "day", dir: [-.80, .46, .30], sun: ["#ffe4bd", 4.3], hemi: ["#a6c6f2", "#66683f", 1.35], A: [.47, .64, .88], B: [1.02, .90, .72], D: .78, Z: [.235, .44, .80], X: [.055, .17, .47], I: [1, 1, 1], U: [1, 1, 1], H: [1, 1, 1], C: [.34, .42, .56], K: [1.34, 1.26, 1.13], N: 0, W: 0, G: [0, 0, 0], e: 1.42 },
  { id: "sunset", dir: [.048, .150, -.989], sun: ["#ff9a4e", 5.2], hemi: ["#8d8fc4", "#5c4638", 1.05], A: [.36, .32, .47], B: [1.35, .58, .26], D: .44, Z: [.34, .34, .56], X: [.055, .09, .27], I: [1.1, .66, .42], U: [.62, .56, .76], H: [2.6, 1.15, .36], C: [.26, .20, .30], K: [1.55, .74, .40], N: .40, W: .13, G: [.20, .06, .02], e: 1.36 },
  { id: "night", dir: [-.52, .58, .46], sun: ["#9dbbff", .62], hemi: ["#3b5690", "#1b2230", .62], A: [.030, .050, .105], B: [.055, .085, .15], D: .95, Z: [.018, .036, .095], X: [.004, .010, .034], I: [.115, .15, .24], U: [.065, .09, .16], H: [.10, .13, .2], C: [.020, .030, .060], K: [.085, .11, .18], N: 1, W: .25, G: [.11, .065, .045], e: 1.72 },
];
export const now = () => { const h = new Date().getHours(); return h < 5 || h >= 20 ? 3 : h < 9 ? 0 : h < 17 ? 1 : 2; };
const none = new DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); none.needsUpdate = true;
export const light = () => ({ zS: u(V()), zA: u(V()), zB: u(V()), zZ: u(V()), zX: u(V()), zI: u(V()), zU: u(V()), zH: u(V()), zC: u(V()), zK: u(V()), zG: u(V()), zN: u(0), zW: u(0), zD: u(1), zF: u(new Vector4()), zV: u(new Vector4()), zL: u(none) });
export const apply = (L, m) => { L.zS.value.set(...m.dir).normalize(); for (const k of "ABZXIUHCKG") L["z" + k].value.set(...m[k]); L.zN.value = m.N; L.zW.value = m.W; L.zD.value = m.D; };
// zF 불빛 · zV 현장 작업등 [자리, 세기] · zL 공원 등불이 땅에 떨어진 그림
export const GLSL = `
#ifndef ZL_
#define ZL_
uniform vec3 zS,zA,zB,zZ,zX,zI,zU,zH,zC,zK,zG;uniform float zN,zW,zD;uniform vec4 zF,zV;uniform sampler2D zL;
vec3 glim(vec3 w){vec3 c=vec3(0.);if(zF.w>.001){vec3 f=zF.xyz-w;c+=vec3(1.,.34,.07)*zF.w*(1400./(dot(f,f)+1400.));}if(zV.w>.001){vec3 f=zV.xyz-w;float d=dot(f,f);c+=vec3(.92,.96,1.)*zV.w*(260./(d+260.))*smoothstep(9000.,500.,d);}
 if(zN>.01&&abs(w.x)<74.&&w.z>-31.5&&w.z<59.)c+=texture2D(zL,vec2(w.x/150.+.5,(w.z+32.)/92.)).rgb*zN*1.15*exp(-max(w.y-3.4,0.)*.9);return c;}
#endif
`;
