// V. Cyber 홈: 코드로 그린 여덟 가상공간이 차례로 바뀌고, 47 AI 가 장면에 맞는 몸짓과 표정을 한다. 이 버전을 처음 고를 때만 내려받는다(vendor/cyber.js).
// 장면: 네온 거리 → 심해 해구(해파리 · 물고기 떼) → 비 젖은 골목 → 해돋이 벌판 → 데이터 터널 → 회로 설원 → 도시 상공(홀로그램 고래) → 가상 화재 훈련장. 그림 파일 없음 · 글자 없음. 볼거리는 캐릭터에 가리지 않게 좌우 · 위 · 바닥에 둔다.
// 상호작용: 몸짓을 할 때마다 발밑에서 파동이 퍼지고, 걷거나 타는 몸짓에는 풍경이 빨라지며, 바이저에 장면의 빛이 비친다. 마우스(휴대폰은 기울이기 · 손끝)를 따라 시점이 돌고, 누르면 바닥에 파동이 퍼지며 캐릭터가 반응한다.
import { rig, BOX } from "./cyber-rig.js";

export function start({ again, due, eco, revive, reduce, chip, level }) {
  const $ = id => document.getElementById(id), root = document.documentElement, cv = $("cyber-bg"), hero = $("hero"), img = $("char"), holo = $("holo"), holoB = $("holo-b"); if (!cv) return null;
  const { sin, cos, min, max, hypot, PI, abs, floor: fl, random } = Math, clamp = (v, a = 0, b = 1) => max(a, min(b, v)), ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  let gl = null, bad = false, ft = 0, sky, city, floor, line, tube, land, bits, rain, mist, veil, run = false, lt = 0, t0 = performance.now(), q = 1, slow = 0, VP, eye, inv;
  const L = 176, ROWS = 22, M = { x: 0, y: 0, tx: 0, ty: 0 }, G = [0, -14], K = [[0, 0, -99], [0, 0, -99], [0, 0, -99]]; let kn = 0, kick = 0, D = 0, sp = 9, spT = 9, spN = 0, wave = [-20, 0], wN = 2.5, auto = 4, roll = 0;

  // ── 장면표 ── pal 주색 · 둘째 색 · 셋째 색 · 안개. eye 눈높이, pit 시선 각도, v 빠르기, acts [시각, 몸짓], lit 캐릭터에 닿는 빛(왼쪽, 오른쪽)
  const SC = {
    rain: { dur: 21, pal: [[.1, .85, 1], [1, .16, .62], [1, .55, .2], [.035, .05, .13]], eye: 2.3, pit: .15, v: 1.7, fov: 1, res: .84, glass: .5, city: 5.2, wet: 1, mood: "calm", acts: [[1.6, "brr"], [6.5, "look"], [12, "think"]], lit: () => [[.05, .5, .62], [.75, .12, .42]] },
    sky: { dur: 23, pal: [[.35, .75, 1], [1, .72, .32], [.55, .5, 1], [.07, .11, .3]], eye: 62, pit: -.3, v: 13, fov: 1.06, res: .82, glass: 1.4, city: 0, mood: "joy", acts: [[1.2, "surf"], [7.5, "point"], [12.5, "heart"], [17.5, "wave"]], lit: () => [[.3, .5, .85], [.55, .42, .25]] },
    tunnel: { dur: 18, pal: [[0, .95, .85], [.75, 1, .95], [.1, .4, 1], [0, .02, .04]], eye: 3, pit: .1, v: 20, fov: 1, glass: 3.4, mood: "focus", acts: [[1.2, "march"], [7, "tablet"], [13, "cheer"]], lit: n => [[.05, .55 + .15 * sin(n * 5), .5], [.1, .4, .65 + .15 * sin(n * 5 + 2)]] },
    dawn: { dur: 21, pal: [[1, .52, .42], [1, .85, .5], [.5, .3, .8], [.62, .3, .42]], eye: 4.6, pit: .12, v: 4.5, fov: 1, mood: "smile", acts: [[1.4, "yawn"], [7, "stretch"], [12.5, "wave"]], lit: () => [[1, .62, .32], [.35, .2, .5]] },
    fire: { dur: 24, pal: [[.1, .8, 1], [1, .45, .1], [1, .2, .06], [.05, .03, .035]], eye: 3.4, pit: .13, v: 0, fov: 1, mood: "alert", acts: [[1.6, "radio"], [5.2, "point"], [9, "stop"], [13, "tablet"], [19.6, "thumb"]], lit: n => { const f = blaze(), k = f * (.85 + .15 * sin(n * 11) * sin(n * 7.3)); return [[1.1 * k, .42 * k, .1 * k + .25 * (1 - f)], [.9 * k, .36 * k + .3 * (1 - f), .12 * k + .5 * (1 - f)]]; } },
    deep: { dur: 21, pal: [[.1, 1, .82], [.2, .55, 1], [.85, .5, 1], [.008, .075, .10]], eye: 3.3, pit: .17, v: 3.2, fov: 1, glass: .6, mood: "calm", acts: [[1.6, "look"], [7, "point"], [12.5, "heart"], [17, "nod"]], lit: n => [[.04, .5 + .08 * sin(n * 1.3), .46], [.08, .32, .55 + .08 * sin(n * 1.7)]] },
    snow: { dur: 20, pal: [[.25, .85, 1], [.72, .55, 1], [1, .62, .8], [.36, .44, .74]], eye: 3.2, pit: .13, v: 4.6, fov: 1, glass: 1, mood: "smile", acts: [[1.4, "brr"], [5.5, "march"], [11, "think"], [15.5, "cheer"]], lit: () => [[.34, .5, .8], [.52, .42, .78]] },
    street: { dur: 20, pal: [[0, .92, 1], [1, .14, .72], [.5, .16, 1], [.2, .035, .3]], eye: 3.7, pit: .1, v: 9, fov: 1, city: 0, mood: "calm", acts: [[1.4, "thumb"], [6, "bow"], [11, "radio"]], lit: () => [[0, .5, .6], [.7, .1, .5]] } };
  // 도시가 나오는 장면 사이에는 도시가 아닌 장면을 둔다. 열 때마다 지난번 다음 장면부터 시작한다
  const ORDER = ["street", "deep", "rain", "dawn", "tunnel", "snow", "sky", "fire"]; let sc = "street"; try { sc = ORDER[(ORDER.indexOf(localStorage.getItem("map-cy")) + 1) % ORDER.length]; localStorage.setItem("map-cy", sc); } catch { /* 저장을 막은 기기에서는 늘 거리부터 */ }
  let st = 0, nextAct = 0, out = -1, into = -1, hold = false; const CUT = .55, OPEN = .7;
  const blaze = () => sc === "fire" ? ss(0, 3.5, st) * (1 - ss(11, 18, st)) : 0, water = () => sc === "fire" ? ss(7.6, 8.4, st) * (1 - ss(18, 18.8, st)) : 0;

  // ── 셰이더 ──
  const HP = "#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n";
  const COMMON = `uniform float T;uniform vec3 W[4];
#define cy W[0]
#define mg W[1]
#define pu W[2]
#define fog W[3]
float sq(float a){return a*a;}
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}`;
  const SKY = (body) => HP + COMMON + `uniform vec2 R,M;uniform float Z,S;
void main(){vec2 p=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 q=vec2((p.x-.5)*asp,p.y-Z);float u=max(q.y,0.),wd=min(1.,asp*.9);vec3 c;${body}gl_FragColor=vec4(c,1.);}`;
  const SKIES = {
    // 네온 거리: 지평선 위 홀로그램 원반
    street: `c=mix(fog*1.5,vec3(.012,.006,.05),smoothstep(0.,.5,u));c+=mix(mg,pu,.4)*exp(-u*9.)*.35;
 vec2 o=q-vec2(-M.x*.05,.17);float r=length(o),cut=smoothstep(.35,.5,abs(fract(o.y*26.-T*.25)-.5)+smoothstep(-.12,.14,o.y)*.5);
 c+=mix(mg,vec3(1.,.55,.25),smoothstep(-.16,.16,o.y))*smoothstep(.172,.166,r)*cut*.75+mg*exp(-max(r-.166,0.)*15.)*.22;`,
    // 비: 낮게 깔린 구름이 거리 불빛을 머금는다
    rain: `float n=nz(vec2(q.x*3.+T*.05,u*7.))*.6+nz(vec2(q.x*7.-T*.08,u*15.))*.4;c=mix(fog*1.7,vec3(.012,.018,.05),smoothstep(0.,.55,u));c+=mix(mg,cy,smoothstep(-.3,.3,q.x))*n*exp(-u*5.)*.3+vec3(.05,.07,.13)*n*smoothstep(.1,.5,u);`,
    // 심해: 위에서만 희미한 빛이 내려온다. 멀리 바위산
    deep: `float n=nz(vec2(q.x*3.+T*.05,u*5.-T*.04))*.6+nz(vec2(q.x*7.-T*.07,u*11.))*.4;c=mix(vec3(.010,.085,.11),vec3(.02,.24,.29),smoothstep(.05,.75,u+(n-.5)*.16));c+=vec3(.12,.5,.5)*smoothstep(.45,.85,u)*pow(nz(vec2(q.x*11.+n*3.,u*16.-T*.25)),3.)*.55;
  for(int i=0;i<2;i++){float I=float(i),m=.05+.07*(1.-I)+.13*nz(vec2(q.x*(3.+I*2.)+I*9.,I))-.03;c=mix(c,vec3(.008,.075,.095)*(1.3-.5*I),smoothstep(m+.012,m-.012,u)*(.55+.3*I));}`,
    // 설원: 푸른 해거름, 점으로 찍은 달
    snow: `c=mix(vec3(.60,.62,.90),vec3(.30,.34,.68),smoothstep(0.,.20,u));c=mix(c,vec3(.10,.12,.34),smoothstep(.16,.62,u));float n=nz(vec2(q.x*2.4+T*.03,u*11.))*.6+nz(vec2(q.x*6.-T*.02,u*26.))*.4;c=mix(c,vec3(.62,.60,.86),smoothstep(.50,.8,n)*smoothstep(.55,.12,u)*.5);
  vec2 o=q-vec2(.33*wd,.34);float r=length(o)/(.55+.45*wd);vec2 g=fract(o*64.)-.5;float cr=nz(o*17.+4.)*.6+nz(o*38.)*.4;c+=vec3(.55,.66,1.)*exp(-max(r-.10,0.)*16.)*.24;c=mix(c,mix(vec3(.50,.58,.92),vec3(.96,.97,1.),cr),smoothstep(.106,.102,r)*smoothstep(.50,.34,length(g)*(1.3-.55*cr))*.92);
  for(int i=0;i<2;i++){float I=float(i),m=.035+.10*nz(vec2(q.x*(2.6+I*1.7)+I*5.,3.+I))*(1.-.35*I);c=mix(c,mix(vec3(.36,.40,.72),vec3(.50,.55,.86),I),smoothstep(m+.004,m-.004,u)*.8);}`,
    // 상공: 별과 큰 고리 행성, 지평선 너머 도시 빛
    sky: `c=mix(fog*2.,vec3(.008,.014,.06),smoothstep(0.,.42,u));c+=mg*exp(-u*16.)*.34+cy*exp(-u*5.)*.12;
 vec2 g=floor(gl_FragCoord.xy/3.),f=fract(gl_FragCoord.xy/3.)-.5;float s=h(g);c+=vec3(.8,.9,1.)*step(.9965,s)*(.5+.5*sin(T*(1.+s*2.)+s*90.))*smoothstep(.04,.3,u)*smoothstep(.5,.1,length(f));
 vec2 o=(q-vec2(.33*wd,.36))/(.15*(.55+.45*wd));float r=length(o);c=mix(c,mix(vec3(.05,.07,.2),mix(pu,cy,o.y*.5+.5)*.75,smoothstep(-.5,1.,dot(o,vec2(-.6,.7))))*(.86+.14*sin(o.y*34.+sin(o.x*5.+T*.2)*2.)),smoothstep(1.,.97,r));
 vec2 w=mat2(.95,-.3,.3,.95)*o;float e=length(vec2(w.x,w.y*4.6));c+=mg*smoothstep(1.35,1.4,e)*smoothstep(2.05,2.,e)*(.3+.3*sin(e*46.))*(r<1.?step(w.y,0.):1.);`,
    // 해돋이: 왼쪽에서 해가 떠오른다
    dawn: `c=mix(vec3(1.,.62,.42),vec3(.72,.34,.5),smoothstep(0.,.16,u));c=mix(c,vec3(.3,.19,.46),smoothstep(.1,.36,u));c=mix(c,vec3(.10,.09,.28),smoothstep(.3,.62,u));
 vec2 o=q-vec2(-.34*wd,.045+.05*S);float r=length(o)/(.55+.45*wd);c+=vec3(1.,.72,.4)*exp(-r*5.5)*.55;c=mix(c,mix(vec3(1.,.55,.38),vec3(1.,.93,.7),smoothstep(-.08,.1,o.y)),smoothstep(.106,.102,r)*step(.16,fract(o.y*52.)+smoothstep(-.02,.05,o.y)));
 float n=nz(vec2(q.x*2.2+T*.02,u*13.))*.6+nz(vec2(q.x*5.-T*.03,u*30.))*.4;c=mix(c,mix(vec3(1.,.66,.5),vec3(.62,.4,.66),smoothstep(.05,.4,u)),smoothstep(.5,.75,n)*smoothstep(.06,.16,u)*smoothstep(.55,.3,u)*.55);`,
    // 훈련장: 불빛을 받은 연기가 천장에 모인다
    fire: `float n=nz(vec2(q.x*3.+sin(T*.2),u*6.-T*.16))*.55+nz(vec2(q.x*7.,u*13.-T*.34))*.45,e=exp(-abs(abs(q.x)-.42*wd)*4.);c=mix(vec3(.03,.035,.05),vec3(.012,.012,.02),u)+cy*exp(-u*14.)*.08;
 float sm=smoothstep(.62-.34*S,.95-.2*S,u+n*.34);c=mix(c,mix(vec3(.05,.045,.045),vec3(.95,.34,.08),e*n*S*.85),sm*(.35+.65*S));c+=vec3(1.,.36,.08)*e*exp(-u*4.)*.28*S;
 vec2 g=abs(fract(vec2(q.x,q.y)*11.)-.5);c+=cy*smoothstep(.485,.5,max(g.x,g.y))*.07*(1.-sm);` };
  const TUBE_F = HP + COMMON + `uniform vec2 R,M;uniform float S;
void main(){vec2 p=(gl_FragCoord.xy-.5*R)/R.y*2.,o=vec2(.26*sin(T*.37)+M.x*.12,.60+.1*sin(T*.29+1.)+M.y*.08);p-=o;float r=length(p)+1e-4,z=1./r;vec2 b=vec2(sin(z*.16+T*.3),cos(z*.13+T*.22))*.05*min(z,5.);p+=b*r;r=length(p)+1e-4;z=.9/r;
 float a=atan(p.y,p.x)/6.28318+.5+T*.0035+.05*sin(z*.2+T*.25),d=z+S;vec3 c=vec3(0.);float k=exp(-z*.13);
 vec2 g=vec2(a*24.,d*1.7);g.x+=.5*mod(floor(g.y),2.);vec2 i=floor(g),f=fract(g);i.x=mod(i.x,24.);float e=min(min(f.x,1.-f.x)*1.25,min(f.y,1.-f.y)),s=h(i),w=.035+z*.006;
 float pulse=pow(.5+.5*sin(d*.55-T*2.2+sin(a*6.2832*2.)*1.4),6.),on=step(.66,s);
 c+=mix(pu,cy,s)*(on*(.16+.75*pulse)+.035)*smoothstep(w,w*2.2,e);c+=cy*(1.-smoothstep(w*.5,w*1.4,e))*(.16+.5*pulse);
 c+=mg*step(.93,s)*step(.35,fract(f.y*5.-T*2.*(.5+s)))*smoothstep(w,w*2.,e)*.55; // 자료가 흐르는 칸
 float ring=abs(fract(d*.085)-.5);c+=mix(cy,mg,.5)*smoothstep(.022,.0,.5-ring)*1.1+cy*smoothstep(.12,.0,.5-ring)*.22;
 c=c*k+mix(cy,mg,.45)*exp(-r*7.)*.85+cy*exp(-r*2.2)*.10;c*=smoothstep(3.2,.8,r)*.35+.65;gl_FragColor=vec4(c,1.);}`;
  const CITY_V = `attribute vec3 a;attribute vec4 c;attribute vec4 e;uniform mat4 P;uniform float T,Y,D,N;uniform vec2 F;uniform vec3 E;varying vec4 vE;varying vec3 vI;
void main(){float z=12.-mod(c.y-D,${L}.),x=c.x-sign(c.x)*N;float wv=distance(vec2(x,z),E.xz)-F.x;
 float up=1.+(N>0.?0.:.13*sin(T*1.1+c.z*50.)+.07*sin(T*2.7+c.z*91.))+.4*F.y*exp(-wv*wv*.012);vec3 w=vec3(x+a.x,a.y*Y*up,z+a.z);vE=e;vI=vec3(c.z,distance(w,E),a.y);gl_Position=P*vec4(w,1.);}`;
  const CITY_F = HP + COMMON + `uniform float Q,N,B;uniform vec2 F;varying vec4 vE;varying vec3 vI;
void main(){float s=vI.x,d=vI.y;vec2 u=vE.xy,sz=abs(vE.zw);vec3 ca=s<.38?cy:s<.76?mg:pu,cb=s<.38?mg:cy;vec3 c=vec3(.012,.012,.04);vec2 b=min(u,sz-u);float w=.05+d*.004;
 if(vE.z<0.){c=vec3(.02,.025,.07)+ca*smoothstep(w*2.2,0.,min(b.x,b.y))*.9;vec2 k=(u-sz*.5);c+=ca*.5*smoothstep(.35,.2,abs(length(k)-min(sz.x,sz.y)*.28))*step(.5,s);c+=vec3(1.,.25,.2)*exp(-dot(k,k)*5.)*(.5+.5*sin(T*2.2+s*60.));}
 else{vec2 g=u*vec2(.9,1.15),i=floor(g),f=fract(g);float near=smoothstep(75.+B,18.+B,d),r=h(i+floor(s*97.+.5)),lit=step(.56,r)*step(.18,f.x)*step(f.x,.86)*step(.3,f.y)*step(f.y,.8),tw=.7+.3*sin(T*(1.+r*3.)+r*40.);
 c+=mix(ca,mix(cb,vec3(1.,.8,.55),step(.9,r)),step(.8,r))*mix(.16,lit*tw*.95,near);c+=ca*(smoothstep(w*2.4,0.,b.x)+smoothstep(w*2.4,0.,sz.y-u.y))*.95;
 if(s>.62&&sz.x>5.){vec2 k=(u-vec2(sz.x*.16,sz.y*.42))/vec2(sz.x*.68,min(sz.y*.4,9.));if(k.x>0.&&k.x<1.&&k.y>0.&&k.y<1.){
  float bar=step(.5,fract(k.x*9.+floor(k.y*14.)*.37+T*.5)),wave=smoothstep(.12,0.,abs(k.y-.5-.3*sin(k.x*9.+T*2.+s*20.)));
  c=mix(c,mix(cb,ca,k.y)*(.3+.4*bar*step(.5,h(vec2(floor(k.y*14.),floor(T*2.+s*9.))))+wave)*(.8+.2*sin(k.y*90.-T*8.)),.88);}}
 // 골목: 눈높이에 가게 간판과 처마 불빛
 if(N>0.&&u.y<12.){c*=.55;float k=floor(u.x/2.3),x=fract(u.x/2.3),n=h(vec2(k,floor(s*91.)+sz.x)),y0=1.9+n*2.4,hh=2.2+fract(n*7.)*3.4,m=(u.y-y0)/hh;vec3 o=n<.3?cy:n<.66?mg:pu;float fk=n>.9?.45+.55*step(.3,fract(sin(floor(T*3.)+n*40.)*43.7)):1.;
  if(m>0.&&m<1.&&n>.22){float bx=min(x-.16,.84-x),by=min(m,1.-m)*hh,fr=smoothstep(.10,.03,abs(min(bx*2.3,by)-.10)),gy=m*hh*1.7,ty=fract(n*13.),gl=ty<.35?smoothstep(.16,.05,abs(length(vec2((x-.5)*2.3,(fract(gy*.62)-.5)*1.05))-.30)):ty<.7?smoothstep(.16,.04,abs((x-.5)*1.5+abs(fract(gy*.8-T*.4)-.5)-.22)):step(.3,fract(gy))*smoothstep(.34,.28,abs(x-.5));float in_=step(0.,bx)*step(0.,by);c=mix(c,o*.16,in_*.8)+o*(fr+gl*in_*step(.12,bx*2.3))*1.15*fk;}
  c+=o*exp(-abs(u.y-1.55)*9.)*.85*step(.3,n)*fk+o*.10*exp(-max(0.,abs(m-.5)-.5)*hh)*exp(-abs(x-.5)*2.);}
 {float x=d-F.x;c+=(ca*.9+c*1.6)*F.y*exp(-x*x*.05);}c+=ca*smoothstep(.9,0.,abs(vI.z-mod(T*7.+s*60.,60.)))*.5;}
 c=mix(fog,c,exp(-max(0.,d-B)*.017));gl_FragColor=vec4(c*Q,1.);}`;
  const FLOOR_V = `attribute vec2 a;uniform mat4 P;varying vec2 w;void main(){w=vec2(a.x*620.,a.y);gl_Position=P*vec4(w.x,0.,w.y,1.);}`;
  const FLOOR_F = HP + COMMON + `uniform vec3 E;uniform vec2 G,F;uniform float D,J,S;uniform vec3 K[3];varying vec2 w;
float ln(float x,float t){float f=abs(fract(x)-.5);return smoothstep(.5-t,.5-t*.15,f);}
void main(){float d=distance(vec3(w.x,0.,w.y),E);vec3 c=vec3(0.);float al=.7,m=exp(-dot(w-G,w-G)*.02),l=0.;
 if(J<.5||J>1.5&&J<2.5){vec2 g=vec2(w.x*.5,(w.y-D)*.5);float t=.03+d*.0035;l=max(ln(g.x,t),ln(g.y,t))*exp(-d*.022);float b=max(ln(g.x*.25,t*.3),ln(g.y*.25,t*.3))*exp(-d*.014);
  c=mix(cy,mg,smoothstep(8.,60.,d))*(l*.42+b*.55+l*m*1.5)+cy*m*.1;vec2 id=floor(g),f=fract(g);c+=mix(cy,mg,h(id))*step(.965,h(id+floor(T*.8)))*.35*exp(-d*.03)*step(.06,f.x)*step(.06,f.y);
  if(J>1.5){c*=.55;al=.86;float e=exp(-sq(abs(w.x)-9.)*.018)*exp(-sq(w.y+17.)*.006);c+=vec3(1.,.38,.08)*e*S*(.55+.45*nz(w*.5+vec2(0.,T*2.)));}}
 else if(J>2.5){vec2 v=vec2(w.x,w.y-D)*.16,i=floor(v*.25),q=abs(fract(v*.25)-.5);float n=h(floor(v*4.)),b=step(.55,h(i+.5)),rd=smoothstep(.44,.49,max(q.x,q.y));c=fog*.35+mix(mg,cy,step(.72,h(floor(v*4.)+9.)))*step(.74,n)*(.5+.5*sin(T*(.6+n)+n*80.)*.5)*(.35+.65*b)*(1.-rd)*.75+mg*rd*(.28+.35*step(.6,fract(dot(v,vec2(.5))*1.5-T*.5*(h(i)+.4))));al=1.;c*=smoothstep(360.,60.,d)*.8+.2;}
 else{ // 젖은 길: 빗방울 동심원과 얼룩진 물웅덩이
  vec2 v=vec2(w.x,w.y-D);float pd=smoothstep(.34,.6,nz(v*.24)*.7+nz(v*.9)*.3);al=mix(.62,.16,pd);c=vec3(.02,.03,.055);
  for(int k=0;k<2;k++){vec2 g=v*(k<1?.9:1.5)+float(k)*7.3,i=floor(g),f=fract(g)-.5;float s=h(i),q=fract(T*(.7+s*.5)+s*9.),r=length(f-(vec2(h(i+3.),h(i+5.))-.5)*.5);c+=vec3(.55,.8,1.)*smoothstep(.05,.0,abs(r-q*.42))*(1.-q)*1.1*exp(-d*.05);}
  c+=mix(cy,mg,step(0.,w.x))*exp(-sq(abs(w.x)-6.)*.12)*.14*exp(-d*.03);l=.3;}
 for(int i=0;i<3;i++){float s=T-K[i].z;if(s>0.&&s<4.){float r=distance(w,K[i].xy),x=r-s*20.;float ring=exp(-x*x*.35)+exp(-sq(x+4.)*.6)*.5;c+=mix(cy,mg,s*.4)*ring*(1.-s*.25)*(.5+l*2.5);}}
 {float x=d-F.x;c+=mix(cy,mg,.3)*F.y*exp(-x*x*.08)*(.25+l*3.);}
 float k=exp(-d*(J>2.5?.0062:.017));c=mix(fog*(J>2.5?1.9:1.2),c,k);al=mix(1.,al,k);gl_FragColor=vec4(c,al);}`;
  // 해돋이 벌판: 격자 땅이 좌우에서 산으로 솟고 가운데는 물길
  const LAND_V = `attribute vec2 a;uniform mat4 P;uniform float D,T,J;varying vec3 v;varying float vH;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){float z=8.-a.y*2.5+mod(D,2.5),x=a.x*2.5;float r=floor((z-D)/2.5+.5);vec2 g=vec2(a.x,mod(r,400.));float e=smoothstep(3.,26.,abs(x)),y=e*(nz(g*.22)*15.+nz(g*.6)*5.)+(1.-e)*sin(a.x*1.1+T*1.3+g.y*.7)*.14;if(J>1.5){e=smoothstep(5.,40.,abs(x));y=e*(nz(g*.16)*11.+nz(g*.5)*2.2)+nz(g*.45)*.7-.3;}else if(J>.5){e=smoothstep(3.6,10.5,abs(x));y=e*(7.+nz(g*.33)*15.+nz(g*.95)*6.)+nz(g*.8)*.5-.2;}v=vec3(x,z,y);vH=e;gl_Position=P*vec4(x,y,z,1.);}`;
  const LAND_F = HP + COMMON + `uniform vec3 E,K[3];uniform float D,J;varying vec3 v;varying float vH;
void main(){float d=distance(vec3(v.x,v.z,v.y),E);vec2 g=abs(fract(vec2(v.x,v.y-D)/2.5+.5)-.5)*2.5;float t=.03+d*.0042,l=smoothstep(t*1.6,t*.3,min(g.x,g.y));
 float k=clamp(v.z/16.,0.,1.);vec3 base=mix(mix(vec3(.20,.10,.30),vec3(.98,.55,.42),exp(-d*.03)*.35+.18*(1.-vH)),vec3(.50,.24,.42),k);base+=vec3(1.,.55,.3)*smoothstep(10.,-24.,v.x)*k*.35;
 vec2 w=vec2(v.x,v.y-D);float pr=0.;for(int i=0;i<3;i++){float s=T-K[i].z;if(s>0.&&s<3.5){float x=distance(v.xy,K[i].xy)-s*9.;pr+=(exp(-x*x*.5)+.35*exp(-sq(x+2.5)*.5))*(1.-s/3.5);}}
 if(J>.5){vec3 c;if(J<1.5){ // 해구: 바닥의 빛나는 관과 벽의 지층선
  float rk=nz(w*.5+v.z*.3)*.6+nz(w*1.7+v.z)*.4;c=mix(vec3(.010,.065,.078),vec3(.08,.30,.31),rk*rk)*(.55+.6*vH);float wv=.5*sin(w.y*.11)+.3*sin(w.y*.27+1.);
  for(int i=0;i<4;i++){float I=float(i),x=v.x-(I-1.5)*2.3-wv*(1.+.3*I),fl=(1.-vH);vec3 k=i==1||i==2?cy:mix(mg,pu,step(2.5,I));c+=k*fl*(smoothstep(.10+d*.004,.02,abs(x))*(.55+1.1*smoothstep(.86,1.,sin(w.y*.16-T*(2.2+I*.4)+I*2.)))+exp(-abs(x)*2.6)*.13);}
  float st=abs(fract(v.z*.30+rk*.9+w.y*.012)-.5);c+=mix(cy,mg,smoothstep(4.,18.,v.z))*smoothstep(.47,.5,st)*vH*(.40+1.1*smoothstep(.45,.85,nz(w*.16+vec2(T*.15,0.))));c+=vec3(.10,.42,.42)*pow(nz(vec2(v.x*.9+T*.3,w.y*.9+v.z-T*.2)),3.)*(.5+.5*vH)*.5;
  c+=cy*pr*.9;c=mix(vec3(.010,.10,.13),c,exp(-d*.026));}
 else{ // 설원: 눈 위로 회로가 비친다
  float sn=nz(w*.45)*.6+nz(w*1.5)*.4;c=mix(vec3(.25,.31,.60),vec3(.60,.67,.93),.15+.6*sn);c=mix(c,c*vec3(1.06,.94,1.12),vH);vec2 q=w*.42,i=floor(q),f=fract(q)-.5;float a=h(i),tk=.075+d*.006,ln=a<.34?abs(f.x):a<.62?abs(f.y):a<.80?max(abs(f.x-f.y)*.7,0.):9.;float tr=smoothstep(tk,tk*.35,ln),pd=smoothstep(.16,.13,length(f))*step(.8,a)+smoothstep(.02,.0,abs(length(f)-.22))*step(.8,a),pu_=smoothstep(.75,1.,sin((a<.34?w.y:w.x)*.5-T*2.4+a*20.));
  c=mix(c,mix(cy,mg,h(i+4.))*.8,(tr*(.50+.5*pu_)+pd*.85)*exp(-d*.02));c+=vec3(.9,.95,1.)*step(.992,h(floor(w*9.)))*(.5+.5*sin(T*3.+a*40.))*.5*exp(-d*.06);c=mix(c,vec3(.55,.95,1.),min(1.,pr)*.6);c=mix(vec3(.57,.60,.89),c,exp(-d*.017));}
  gl_FragColor=vec4(c,1.);return;}
 vec3 c=base*.72+mix(cy,mg,k)*l*(.55+.5*k)*exp(-d*.012);c+=mix(cy,mg,.4)*pr*(.2+l)*.9;c+=vec3(1.,.78,.5)*(1.-vH)*exp(-sq((v.x+d*.28)*.16))*(.22+.42*pow(nz(vec2(v.x*.8,(v.y-D)*3.-T*1.2)),2.));
 c=mix(vec3(1.,.60,.44),c,exp(-d*.016));gl_FragColor=vec4(c,1.);}`;
  // 불티 · 물방울 · 김: 네모 점. J 0 불 1 물 2 김
  const BITS_V = `attribute vec4 s;uniform mat4 P;uniform float T,J,S,X,U,Rz;uniform vec3 A[4];varying vec4 vC;
void main(){vec3 p;float q,z;float sd=s.w<.5?-1.:1.,f=fract(s.w*2.);
 if(J<.5){q=fract(T*(.35+s.x*.55)+s.y);float nw=step(X,6.),lv=floor(f*(3.-nw));p=vec3(sd*(X+(s.z-.5)*4.6*(1.-q*.55)+sin(T*3.+s.x*40.+q*5.)*.35*q),2.3+lv*3.1+q*(2.6+5.*s.x*s.x)*(.35+.65*S),-17.+(fract(s.x*17.)-.5)*3.4);z=(1.-q)*.50+.10;
  vec3 c=mix(vec3(1.,.93,.6),vec3(1.,.42,.06),smoothstep(.0,.35,q));c=mix(c,vec3(.5,.05,.02),smoothstep(.45,1.,q));vC=vec4(c,1.)*step(s.y*.9+.02,S)*(.62-q*.3)*(1.-nw*.56);}
 else if(J<1.5){q=fract(T*(.9+s.x*.15)+s.y);vec3 a=sd<0.?A[0]:A[1],b=vec3(sd*(X+(s.z-.5)*3.6),2.6+f*7.2,-15.6);p=mix(a,b,q)+vec3(0.,2.6*q*(1.-q)*2.,0.)+(vec3(s.x,s.y,s.z)-.5)*.9*q*q;z=.16+.22*q;vC=vec4(.35,.85,1.,1.)*S*(.75-.3*q);}
  else if(J>3.5){q=fract(T*(.07+s.x*.05)+s.y);p=vec3((fract(s.x*13.)-.5)*34.+sin(T*.6+s.w*40.)*1.1+q*2.,15.*(1.-q),4.-s.z*36.);p=floor(p*9.)/9.;z=.09+.13*f;vC=vec4(vec3(.80,.90,1.)*(.55+.35*f)*smoothstep(0.,.1,q),1.);}
  else if(J>2.5){q=fract(T*(.03+s.x*.03)+s.y);p=vec3((fract(s.x*13.)-.5)*30.+sin(T*.35+s.w*40.)*1.3,q*15.,4.-s.z*36.);z=.06+.14*f*f;vC=vec4(mix(vec3(.25,.9,.8),vec3(.5,.7,1.),f)*(.35+.5*sin(T*1.5+s.x*80.)*.5+.25)*smoothstep(0.,.1,q)*smoothstep(1.,.85,q),1.);}
  else{q=fract(T*.16+s.y);p=vec3(sd*(X+(s.z-.5)*5.+q*1.5*(s.x-.5)),5.+f*5.+q*9.,-16.);z=.7+q*1.6;vC=vec4(.55,.68,.78,1.)*S*.10*(1.-q)*smoothstep(0.,.15,q);}
 p.xyz=J<1.5?floor(p*4.5+.5)/4.5:p;gl_Position=P*vec4(p,1.);gl_PointSize=vC.r+vC.g+vC.b<.01?0.:clamp(z*U/gl_Position.w,1.,Rz);if(vC.r+vC.g+vC.b<.01)gl_Position=vec4(2.,2.,2.,1.);}`;
  const BITS_F = HP + `varying vec4 vC;void main(){vec2 p=abs(gl_PointCoord-.5);float m=max(p.x,p.y);gl_FragColor=vec4(vC.rgb*(m<.4?1.:.55),1.);}`;
  const RAIN_V = `attribute vec4 s;uniform mat4 P;uniform float T;varying float vA;void main(){float q=fract(T*(1.5+s.z*.6)+s.w),y=18.*(1.-q)-s.y*(.75+s.z*.5);vec3 p=vec3((s.x-.5)*26.,y,4.-s.z*34.);p.x+=(y)*.06;vA=(1.-s.y*.8)*.85*(1.-s.z*.6);gl_Position=P*vec4(p,1.);}`;
  const RAIN_F = HP + `varying float vA;void main(){gl_FragColor=vec4(vec3(.62,.84,1.)*vA,1.);}`;
  // 상공의 구름: 도시 위에 얇게 깔린 두 층
  const MIST_V = `attribute vec3 a;uniform mat4 P;varying vec2 w;varying float vZ;void main(){w=a.xz;vZ=a.y;gl_Position=P*vec4(a,1.);}`;
  const MIST_F = HP + COMMON + `uniform vec3 E;uniform float D;varying vec2 w;varying float vZ;void main(){vec2 v=vec2(w.x,w.y-D)*.021+vZ;float n=nz(v+T*.02)*.58+nz(v*2.6-T*.03)*.28+nz(v*6.)*.14,d=distance(vec3(w.x,vZ,w.y),E),a=smoothstep(.54,.8,n)*smoothstep(20.,70.,d)*.5*exp(-d*.005);gl_FragColor=vec4(mix(fog*2.2,mix(cy,vec3(1.),.35)*.55+mg*.12,smoothstep(.5,.9,n)),a);}`;
  // 장면을 덮었다 여는 네모 칸
  const VEIL_F = HP + COMMON + `uniform vec2 R;uniform float S;void main(){vec2 g=floor(gl_FragCoord.xy/(R.y/26.)),f=fract(gl_FragCoord.xy/(R.y/26.));float y=gl_FragCoord.y/R.y,k=h(g+3.7)*.55+(1.-y)*.45,e=S*1.08-k;if(e<0.)discard;float b=smoothstep(.10,.0,e);vec3 c=mix(fog*.5+vec3(.004,.006,.02),mix(cy,mg,h(g)),b*.75)+cy*.12*step(.93,max(f.x,f.y))*b;gl_FragColor=vec4(c,1.);}`;
  const LINE_V = `attribute vec3 a,b;attribute vec2 e;attribute vec4 c;uniform mat4 P;uniform float S;varying vec4 vC;varying float vS;
void main(){vec4 p=P*vec4(a,1.),q=P*vec4(b,1.);vec4 o=mix(p,q,e.x);vec2 d=(q.xy/max(q.w,.1)-p.xy/max(p.w,.1))*vec2(S,1.);d=normalize(d+vec2(1e-5));vec2 n=vec2(-d.y/S,d.x);
 float w=.0045+.055/max(o.w,1.);o.xy+=n*e.y*w*o.w;vC=c;vS=e.y;gl_Position=o;}`;
  const LINE_F = HP + `varying vec4 vC;varying float vS;void main(){float a=abs(vS);float g=exp(-a*a*30.)+.3*exp(-a*3.5)*(1.-a);gl_FragColor=vec4(vC.rgb*g*vC.a,1.);}`;
  const prog = (v, f, at, un) => { const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if(!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error("V. Cyber", gl.getShaderInfoLog(o)); return o; };
    const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p); if(!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    const o = {p, b: gl.createBuffer(), a: at.map(([k, n]) => [gl.getAttribLocation(p, k), n]), u: {}}; o.st = at.reduce((s, x) => s + x[1], 0); un.forEach(k => o.u[k] = gl.getUniformLocation(p, k)); return o; };
  const fill = (o, arr, dyn) => { gl.bindBuffer(gl.ARRAY_BUFFER, o.b); gl.bufferData(gl.ARRAY_BUFFER, arr, dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); o.n = arr.length / o.st; };
  const use = o => { gl.useProgram(o.p); gl.bindBuffer(gl.ARRAY_BUFFER, o.b); for(let i = 0; i < 4; i++) gl.disableVertexAttribArray(i); let f = 0; o.a.forEach(([l, n]) => { if(l >= 0){ gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, o.st * 4, f * 4); } f += n; }); };
  // 빌딩: 길 양쪽 세 줄, 앞면 · 안쪽 옆면 · 옥상
  const buildCity = () => { let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, out = [];
    for (const side of [-1, 1]) for (let row = 0; row < 3; row++) for (let i = 0; i < ROWS; i++) {
      const w = 5 + rnd() * 4, d = 4.5 + rnd() * 3, hh = (8 + rnd() * 20) * (1 + row * .45), x = side * (12 + row * 11 + rnd() * 2.5 + w / 2), z = i * L / ROWS + rnd() * 1.5, sd = rnd();
      const face = (pts, A, B, k = 1) => { const uv = [[0, 0], [A, 0], [A, B], [0, B]]; [0, 1, 2, 0, 2, 3].forEach(n => out.push(...pts[n], x, z, sd, hh, ...uv[n], A * k, B)); };
      const X = w / 2, Z = d / 2, ix = -side * X; face([[-X, 0, Z], [X, 0, Z], [X, hh, Z], [-X, hh, Z]], w, hh); face([[ix, 0, Z], [ix, 0, -Z], [ix, hh, -Z], [ix, hh, Z]], d, hh); face([[-X, hh, Z], [X, hh, Z], [X, hh, -Z], [-X, hh, -Z]], w, d, -1); }
    return new Float32Array(out); };
  const ph = (1 + Math.sqrt(5)) / 2, near = (v, l) => { const e = []; for(let i = 0; i < v.length; i++) for(let j = i + 1; j < v.length; j++) if(Math.abs(Math.hypot(v[i][0] - v[j][0], v[i][1] - v[j][1], v[i][2] - v[j][2]) - l) < .02) e.push([v[i], v[j]]); return e; };
  const cube = near([-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => [x * .8, y * .8, z * .8]))), 1.6), octa = near([[1, 0, 0], [-1, 0, 0], [0, 1.4, 0], [0, -1.4, 0], [0, 0, 1], [0, 0, -1]].map(p => p), Math.sqrt(2)).concat([[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]].flatMap(p => [[p, [0, 1.4, 0]], [p, [0, -1.4, 0]]]));
  const ico = near([-1, 1].flatMap(a => [-ph, ph].flatMap(b => [[0, a, b], [a, b, 0], [b, 0, a]])).map(p => p.map(v => v * .62)), 1.24);
  const circ = (r, ax) => Array.from({length: 28}, (_, i) => [i, i + 1].map(k => { const t = k / 28 * Math.PI * 2, c = Math.cos(t) * r, s = Math.sin(t) * r; return ax ? [c, s, 0] : [c, 0, s]; }));
  const globe = [circ(1.1, 0), circ(1.1, 1), circ(1.1, 1).map(e => e.map(([x, y]) => [0, y, x])), circ(1.5, 0)].flat();
  const mixc = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), pal = i => SC[sc].pal[i];
  const OBJ = [{ g: ico, p: [-6.6, 6.4, -13], s: 1.35, c: 0 }, { g: cube, p: [6.8, 7.6, -15], s: 1.2, c: 1 }, { g: globe, p: [7, 3.2, -11.5], s: 1, c: 0 }, { g: octa, p: [-7.2, 2.9, -12.5], s: 1, c: 1 }, { g: cube, p: [-3.6, 10.4, -22], s: 1, c: 2 }, { g: octa, p: [4, 11, -24], s: 1.2, c: 0 }].map((o, i) => ({ ...o, a: i * 1.3, k: 0 }));
  const CARS = Array.from({ length: 34 }, (_, i) => ({ x: (i % 2 ? 1 : -1) * (3.5 + (i * 7 % 5) * 1.3), y: 4.5 + (i * 5 % 9) * 1.1, o: i * 37 % 120, v: 18 + i * 11 % 38, d: i % 2 ? 1 : -1, c: i % 3 }));
  const EDGE = [0, -1, 1, -1, 1, 1, 0, -1, 1, 1, 0, 1]; let pen = new Float32Array(72 * 512);
  const seg = (out, a, b, c, al) => { let n = out.n; if(n + 72 > pen.length){ const old = pen; pen = new Float32Array(old.length * 2); pen.set(old); }
    for(let i = 0; i < 12; i += 2){ pen[n++] = a[0]; pen[n++] = a[1]; pen[n++] = a[2]; pen[n++] = b[0]; pen[n++] = b[1]; pen[n++] = b[2]; pen[n++] = EDGE[i]; pen[n++] = EDGE[i + 1]; pen[n++] = c[0]; pen[n++] = c[1]; pen[n++] = c[2]; pen[n++] = al; } out.n = n; };

  // ── 선으로 그리는 것들 ──
  const shapes = (o_, t, dt, asp, sx) => { for (const o of OBJ) { const w = o.s * 9 + o.p[2], px = (o.p[0] + sin(t * .47 + w) * 1.3 + sin(t * 1.13 + w * 2) * .5) * sx, py = o.p[1] + sin(t * .8 + w * 3) * .8, pz = o.p[2] + sin(t * .39 + w * 5) * 3, c = proj(px, py, pz), hot = max(0, 1 - hypot((c[0] - M.x) * asp, c[1] - M.y) / .55), col = pal(o.c);
      o.k += (hot - o.k) * min(1, dt * 5); o.a += dt * (.5 + o.k * 3.2 + kick * 4); const S = o.s * (1 + o.k * .3 + kick * .35) * (.55 + .45 * sx), A = o.a, B = o.a * .7 + M.x, ca = cos(A), sa = sin(A), cb = cos(B), sb = sin(B);
      const tr = (p, k) => { const x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, y = p[1] * cb - z * sb, w = p[1] * sb + z * cb; return [px + x * S * k, py + y * S * k, pz + w * S * k]; };
      for (const [a, b] of o.g) { seg(o_, tr(a, 1), tr(b, 1), col, .62 + o.k * .6); if (o.g.length < 40) seg(o_, tr(a, .5), tr(b, .5), col, .3); } } };
  const cars = (o_, t, y0, k, x0 = 0) => { for (const c of CARS) { const z = c.d > 0 ? -125 + (t * c.v + c.o) % 135 : 10 - (t * c.v + c.o) % 135, at = q => [c.x + x0 * Math.sign(c.x) + sin(q * .07 + c.o) * 1.7, c.y + y0 + sin(q * .05 + c.o * 2) * 1.5, q], n = 4, len = c.v * .13 * k; for (let i = 0; i < n; i++) seg(o_, at(z - c.d * len * i / n), at(z - c.d * len * (i + 1) / n), pal(c.c), .95 * Math.exp(min(0, z) * .012) * (1 - i / n)); } };
  // 홀로그램 고래: 등뼈를 따라 고리를 세우고 꼬리로 갈수록 크게 물결친다
  const WR = [.05, .5, .86, 1.04, 1.1, 1.06, .96, .82, .66, .5, .36, .25, .17, .12], whale = (o_, t, sx) => { const c0 = pal(0), c1 = mixc(pal(0), [1, 1, 1], .5), ph = t * .9, k = clamp(st / 22), S = 4.6 * (.62 + .38 * sx), bx = (-15 + 11 * k) * sx, by = 66.5 + sin(t * .5) * 1.2, bz = -50 + 17 * k, yaw = .5 + .12 * sin(t * .2), cs = cos(yaw), sn = sin(yaw);
      const spine = i => { const u = i / 13; return [(3.4 - u * 7.6), sin(ph * 1.6 - u * 3.2) * .62 * u * u, sin(ph * .8 - u * 2) * .2 * u]; }, put = (x, y, z) => [bx + (x * cs + z * sn) * S, by + y * S, bz + (-x * sn + z * cs) * S], ring = (i, a) => { const [x, y, z] = spine(i), r = WR[i]; return put(x, y + sin(a) * r * (sin(a) < 0 ? .78 : .92), z + cos(a) * r); }, n = 10;
      for (let i = 0; i < 14; i++) for (let j = 0; j < n; j++) { const a = j / n * PI * 2; if (i) seg(o_, ring(i - 1, a), ring(i, a), c0, .5); if (i % 2 === 0 && i < 13) seg(o_, ring(i, a), ring(i, a + PI * 2 / n), c0, .42 + .3 * sin(ph * 3 - i * .7)); }
      const [tx, ty, tz] = spine(13), fl_ = sin(ph * 1.6 - 3.9) * .5, tip = s => put(tx - 1.15, ty + fl_ * .6, tz + s * 1.5), a = put(tx, ty, tz), m = put(tx - .65, ty + fl_ * .35, tz); for (const s of [-1, 1]) { seg(o_, a, tip(s), c1, .9); seg(o_, tip(s), m, c1, .9); const f = sin(ph * 1.6 + 1) * .5, A = put(1.5, -.5, s * .85), B = put(.2, -1.1 + f, s * 2.5), C = put(.6, -.55, s * .9); seg(o_, A, B, c1, .9); seg(o_, B, C, c1, .9); seg(o_, put(2.5, .12, s * .74), put(2.34, .12, s * .78), [1, 1, 1], 1.4); } const d = spine(8); seg(o_, put(d[0], d[1] + .75, d[2]), put(d[0] - .7, d[1] + 1.2, d[2]), c1, .8); seg(o_, put(d[0] - .7, d[1] + 1.2, d[2]), put(d[0] - .8, d[1] + .55, d[2]), c1, .8); };
  // 훈련장: 좌우 모의 건물 뼈대와 물 뿌리는 드론 두 대
  const DR = [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]], fireX = asp => 8.6 * min(1, asp * .86) + .6;
  const site = (o_, t, asp) => { const X = fireX(asp), b = blaze(), c0 = pal(0), hot = mixc(c0, [1, .5, .15], b); for (const s of [-1, 1]) { const x0 = s * X - 2.9, x1 = s * X + 2.9, z0 = -14.8, z1 = -19.4; for (let f = 0; f <= 4; f++) { const y = .05 + f * 3.1, c = f && f < 4 ? hot : c0; seg(o_, [x0, y, z0], [x1, y, z0], c, .85); seg(o_, [x0, y, z1], [x1, y, z1], c, .28); for (const x of [x0, x1]) seg(o_, [x, y, z0], [x, y, z1], c, .4); if (f < 4) for (let w = 0; w < 3; w++) { const u = x0 + .5 + w * 1.75, v = y + .8, W_ = 1.3, H_ = 1.55, k = .34 + .2 * b; seg(o_, [u, v, z0], [u + W_, v, z0], hot, k); seg(o_, [u, v + H_, z0], [u + W_, v + H_, z0], hot, k); seg(o_, [u, v, z0], [u, v + H_, z0], hot, k); seg(o_, [u + W_, v, z0], [u + W_, v + H_, z0], hot, k); } } for (const x of [x0, x1]) for (const z of [z0, z1]) seg(o_, [x, 0, z], [x, 12.45, z], c0, z === z0 ? .9 : .3);
        const i = s < 0 ? 0 : 1, in_ = ss(4.5, 7.6, st), d = DR[i]; d[0] = s * (X * .42 + (1 - in_) * 9) + sin(t * .9 + i * 2) * .25; d[1] = 9.6 + sin(t * 1.3 + i) * .3 + (1 - in_) * 7; d[2] = -9.5 + sin(t * .7 + i * 3) * .4; if (in_ > .01) { const r = .62, P_ = (x, y, z) => [d[0] + x, d[1] + y, d[2] + z], w = [1, 1, 1]; for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { seg(o_, P_(0, 0, 0), P_(u * r, .1, v * r), c0, 1); for (let k = 0; k < 6; k++) { const a = k / 6 * PI * 2, e = a + PI / 3; seg(o_, P_(u * r + cos(a) * .36, .16, v * r + sin(a) * .36), P_(u * r + cos(e) * .36, .16, v * r + sin(e) * .36), c0, .55); } } seg(o_, P_(-.2, -.1, 0), P_(.2, -.1, 0), w, 1.1); } } };
  // 해돋이: 무리 지어 나는 새
  const birds = (o_, t, sx) => { for (let i = 0; i < 11; i++) { const r = i ? (i + 1 >> 1) : 0, s = i % 2 ? 1 : -1, x = (-22 + (t * 1.7) % 46 - r * 1.5) * (.4 + .6 * sx), y = 13 + sin(t * .4) * .8 + r * .22 * s, z = -34 - r * s * 1.3, f = sin(t * 5.2 - r * .6) * .55, c = [1, .9, .74]; for (const w of [-1, 1]) { seg(o_, [x, y, z], [x - .25, y + f * .6, z + w * .75], c, .85); seg(o_, [x - .25, y + f * .6, z + w * .75], [x - .6, y + f * .25, z + w * 1.35], c, .7); } } };
  // 터널: 앞으로 흘러오는 네모 조각
  const chips = (o_, t, sx) => { for (let i = 0; i < 26; i++) { const a = i * 2.4, u = (t * (.16 + i % 4 * .05) + i * .137) % 1, z = -70 + 74 * u, r = 5.4 + i % 5 * .9, x = cos(a + t * .1) * r * (.45 + .55 * sx), y = 3.4 + sin(a + t * .1) * r * .8, s = .32 + i % 3 * .16, w = t * (1 + i % 3 * .4) + i, c = pal(i % 3), k = ss(0, .3, u), e = [0, 1, 2, 3].map(n => { const b = w + n * PI / 2; return [x + cos(b) * s, y + sin(b) * s, z + sin(b + 1) * s * .6]; }); for (let n = 0; n < 4; n++) seg(o_, e[n], e[(n + 1) % 4], c, k); } };
  // 심해: 홀로그램 해파리와, 사람을 피해 도는 물고기 떼
  const LANDS = { dawn: 0, deep: 1, snow: 2 }, JL = [[-5.4, 6.4, -9, 1.5], [6.2, 4.6, -11, 1.2], [4.2, 9.6, -17, 1.5], [-3.6, 10.6, -20, 1.2], [-7.4, 3.6, -15, .9]];
  const jelly = (o_, t, sx) => { JL.forEach(([x0, y0, z0, r0], i) => { const b = t * 1.5 + i * 1.9, pu = .5 + .5 * sin(b), r = r0 * (.86 + .22 * pu) * (.62 + .38 * sx), hh = r0 * (1.05 - .25 * pu) * (.62 + .38 * sx), x = x0 * (.5 + .5 * sx) + sin(t * .23 + i * 2) * .5, y = y0 + sin(t * .4 + i) * .5 - .25 * cos(b), c = pal(i % 3), n = 10, hot = .75 + .35 * pu, pt = (k, a) => [x + cos(a) * r * sin(k * PI / 2), y + hh * cos(k * PI / 2), z0 + sin(a) * r * sin(k * PI / 2)];
      for (let j = 0; j < n; j++) { const a = j / n * PI * 2 + t * .1, d = PI * 2 / n; for (const k of [.45, .8, 1.06]) seg(o_, pt(k, a), pt(k, a + d), c, (k > 1 ? .95 : .4) * hot); for (const [u, v] of [[0, .45], [.45, .8], [.8, 1.06]]) seg(o_, pt(u, a), pt(v, a), c, .34 * hot);
        if (j % 2 === 0) { let p = pt(1.06, a); for (let m = 1; m < 6; m++) { const q = [x + cos(a) * r * (.9 - m * .1) + sin(t * 1.4 - m * .8 + j) * .1 * m, y - m * .55 * r0 * (.8 + .2 * pu), z0 + sin(a) * r * (.9 - m * .1)]; seg(o_, p, q, mixc(c, [1, 1, 1], .2), .62 * (1 - m / 7)); p = q; } } } }); };
  const school = (o_, t, sx) => { const cx = t * .16, c = mixc(pal(0), [1, 1, 1], .35); for (let i = 0; i < 30; i++) { const a = -cx - i * .085 - (i % 5) * .02, R0 = 8.6 + (i % 5) * .7, at = q => [cos(q) * R0 * (.42 + .58 * sx), 6.4 + sin(q * 2 + i % 3) * 1.1 + (i % 7 - 3) * .34, -16 + sin(q) * 7], p = at(a), d = at(a - .055), w = sin(t * 9 + i) * .14, l = .22; seg(o_, p, d, c, .95); seg(o_, [(p[0] * 2 + d[0]) / 3, p[1] + l, p[2]], d, c, .5); seg(o_, [d[0], d[1] + l, d[2] + w], p, c, .35); } };
  // 설원: 선으로 세운 바늘잎나무가 길 양옆을 지나간다
  const pines = (o_, sx) => { for (let i = 0; i < 16; i++) { const z = -112 + (i * 7.4 + D) % 118, s = i % 2 ? 1 : -1, x = s * (5.2 + i * 5 % 7 * 1.15) * (.52 + .48 * sx), S = 1 + i * 3 % 5 * .22, c = pal(i % 3 === 2 ? 1 : 0), al = ss(-112, -80, z) * .95, n = z < -60 ? 4 : 6; if (z > 1) continue; seg(o_, [x, .1, z], [x, .9 * S, z], c, al); for (let k = 0; k < 3; k++) { const y0 = (.9 + k * 1.15) * S, y1 = y0 + 1.75 * S, r = (1.35 - k * .36) * S; for (let j = 0; j < n; j++) { const a = (j + i * .3) / n * PI * 2, b = a + PI * 2 / n, p = [x + cos(a) * r, y0, z + sin(a) * r]; seg(o_, p, [x, y1, z], c, al * .7); seg(o_, p, [x + cos(b) * r, y0, z + sin(b) * r], c, al); } } } };
  const proj = (x, y, z) => { const m = VP, w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w, (m[1] * x + m[5] * y + m[9] * z + m[13]) / w]; };

  // 스스로 움직이는 부분
  const live = (t, dt) => { const S = SC[sc]; if ((spN -= dt) < 0) { spN = 1.2 + random() * 3; spT = S.v * (random() < .28 ? 1.9 + random() * .9 : .75 + random() * .6); } sp += (spT - sp) * min(1, dt * 1.4); D += dt * sp;
    wave[0] += dt * 46; wave[1] = clamp((150 - wave[0]) / 60); if ((wN -= dt) < 0) { wN = 4.5 + random() * 5; wave[0] = 0; } if (sc !== "street" && sc !== "fire") wave[1] = 0;
    if ((auto -= dt) < 0) { auto = 3 + random() * 4; if (sc === "street" || sc === "fire") K[kn++ % 3] = [(random() - .5) * 22, -8 - random() * 26, t]; } };
  const camera = (asp, t) => { const S = SC[sc], wx = sin(t * .31) * .6 + sin(t * .73 + 1) * .4, wy = sin(t * .43 + 2) * .6 + sin(t * .97) * .4, walk = sc === "rain" ? sin(t * 5.2) * .035 : 0, bank = sc === "sky" ? sin(t * .5) * .11 : 0, still = sc === "fire" ? .35 : 1, rel = S.v ? sp / S.v - 1 : 0;
    roll = -(M.x * .05 + (cos(t * .31) * .6 + cos(t * .73 + 1) * .6) * .035 * still) + bank; const yaw = M.x * .13 + wx * .07 * still + bank * .7, pit = S.pit + M.y * .045 + wy * .02 * still, f = 1 / Math.tan((asp < 1 ? 66 : 54) * S.fov * PI / 360) * (1 - rel * .05), n = .5, F = sc === "sky" ? 1400 : 260; eye = [M.x * 2.1 + wx * 1.5 * still, S.eye + M.y * .7 + wy * .8 * still * (S.eye < 3 ? .15 : 1) + walk, 6];
    let r = [cos(yaw), 0, sin(yaw)]; const d = [sin(yaw) * cos(pit), sin(pit), -cos(yaw) * cos(pit)]; let u = [r[1] * d[2] - r[2] * d[1], r[2] * d[0] - r[0] * d[2], r[0] * d[1] - r[1] * d[0]]; { const c = cos(roll), s = sin(roll), r0 = r, u0 = u; r = r0.map((v, i) => v * c + u0[i] * s); u = u0.map((v, i) => v * c - r0[i] * s); }
    const dot = v => v[0] * eye[0] + v[1] * eye[1] + v[2] * eye[2], a = f / asp, A = (F + n) / (n - F), B = 2 * F * n / (n - F); inv = { r, u, d, f, asp };
    VP = new Float32Array([r[0] * a, u[0] * f, -d[0] * A, d[0], r[1] * a, u[1] * f, -d[1] * A, d[1], r[2] * a, u[2] * f, -d[2] * A, d[2], -dot(r) * a, -dot(u) * f, dot(d) * A + B, -dot(d)]); };
  const ground = (x, y) => { const {r, u, d, f, asp} = inv, v = [0, 1, 2].map(i => d[i] + r[i] * x * asp / f + u[i] * y / f); if(v[1] > -.03) return [eye[0] + v[0] * 40, eye[2] + v[2] * 40]; const k = -eye[1] / v[1]; return [eye[0] + v[0] * k, eye[2] + v[2] * k]; };

  const TRI = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}", skies = {}, W0 = ["T", "W[0]"];
  const skyOf = n => skies[n] ||= (() => { const o = prog(TRI, SKY(SKIES[n]), [["a", 2]], ["R", "M", "Z", "S", ...W0]); if (o) o.b = veil.b, o.n = 3; return o; })();
  const init = () => { gl = cv.getContext("webgl", { antialias: true, alpha: false, powerPreference: "low-power" }); if (!gl) return false; for (const k in skies) delete skies[k];
    veil = prog(TRI, VEIL_F, [["a", 2]], ["R", "S", ...W0]); tube = prog(TRI, TUBE_F, [["a", 2]], ["R", "M", "S", ...W0]); city = prog(CITY_V, CITY_F, [["a", 3], ["c", 4], ["e", 4]], ["P", "Y", "E", "Q", "D", "F", "N", "B", ...W0]); floor = prog(FLOOR_V, FLOOR_F, [["a", 2]], ["P", "E", "G", "K[0]", "D", "F", "J", "S", ...W0]); line = prog(LINE_V, LINE_F, [["a", 3], ["b", 3], ["e", 2], ["c", 4]], ["P", "S"]);
    land = prog(LAND_V, LAND_F, [["a", 2]], ["P", "D", "E", "J", "K[0]", ...W0]); bits = prog(BITS_V, BITS_F, [["s", 4]], ["P", "T", "J", "S", "X", "U", "Rz", "A[0]"]); rain = prog(RAIN_V, RAIN_F, [["s", 4]], ["P", "T"]); mist = prog(MIST_V, MIST_F, [["a", 3]], ["P", "E", "D", ...W0]);
    if (![veil, tube, city, floor, line, land, bits, rain, mist].every(Boolean)) { gl = null; return false; }
    fill(veil, new Float32Array([-1, -1, 3, -1, -1, 3])); tube.b = veil.b; fill(city, buildCity()); fill(floor, new Float32Array([-1, 5, 1, 5, 1, -420, -1, 5, 1, -420, -1, -420])); const R_ = random;
    { const o = []; for (let j = 0; j < 46; j++) for (let i = -28; i < 28; i++) o.push(i, j, i + 1, j, i + 1, j + 1, i, j, i + 1, j + 1, i, j + 1); fill(land, new Float32Array(o)); }
    fill(bits, Float32Array.from({ length: 4 * 760 }, R_)); { const o = []; for (let i = 0; i < 300; i++) { const a = R_(), b = R_(), c = R_(); o.push(a, 0, b, c, a, 1, b, c); } fill(rain, new Float32Array(o)); }
    { const o = []; for (const y of [18, 34]) o.push(-400, y, 4, 400, y, 4, 400, y, -420, -400, y, 4, 400, y, -420, -400, y, -420); fill(mist, new Float32Array(o)); } return true; };
  const size = () => { const k = min(devicePixelRatio, 1.66) * .72 * q * (SC[sc].res || 1); cv.width = Math.round(innerWidth * k); cv.height = Math.round(innerHeight * k); };
  const draw = (now, dt = .033) => { const t = (now - t0) / 1000, W = cv.width, H = cv.height, asp = W / H, S = SC[sc], sx = min(1, asp * .82), s = min(1, dt * 4), P4 = new Float32Array(S.pal.flat()); M.x += (M.tx - M.x) * s; M.y += (M.ty - M.y) * s; kick *= Math.exp(-dt * 1.8); live(t, dt); camera(asp, t);
    const g = ground(M.x, min(M.y, .1)); G[0] = g[0]; G[1] = g[1]; const hz = proj(eye[0] + inv.d[0] * 1e4, eye[1], eye[2] + inv.d[2] * 1e4)[1] * .5 + .5, com = o => { gl.uniform1f(o.u.T, t); gl.uniform3fv(o.u["W[0]"], P4); };
    gl.viewport(0, 0, W, H); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.depthMask(true); const o_ = { n: 0 };
    if (sc === "tunnel") { use(tube); com(tube); gl.uniform2f(tube.u.R, W, H); gl.uniform2f(tube.u.M, M.x, M.y); gl.uniform1f(tube.u.S, D * .22 % 400); gl.drawArrays(gl.TRIANGLES, 0, 3); chips(o_, t, sx); }
    else { const K0 = skyOf(sc); if (!K0) return; use(K0); com(K0); gl.uniform2f(K0.u.R, W, H); gl.uniform2f(K0.u.M, M.x, M.y); gl.uniform1f(K0.u.Z, hz); gl.uniform1f(K0.u.S, sc === "fire" ? blaze() : clamp(st / S.dur)); gl.drawArrays(gl.TRIANGLES, 0, 3);
      const town = (y, k) => { use(city); com(city); gl.uniformMatrix4fv(city.u.P, false, VP); gl.uniform1f(city.u.Y, y); gl.uniform1f(city.u.Q, k); gl.uniform1f(city.u.D, D % L); gl.uniform2f(city.u.F, ...wave); gl.uniform3f(city.u.E, ...eye); gl.uniform1f(city.u.N, S.city || 0); gl.uniform1f(city.u.B, sc === "sky" ? 55 : 0); gl.drawArrays(gl.TRIANGLES, 0, city.n); }, built = "city" in S;
      const ground_ = j => { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); use(floor); com(floor); gl.uniformMatrix4fv(floor.u.P, false, VP); gl.uniform3f(floor.u.E, ...eye); gl.uniform2f(floor.u.G, ...G); gl.uniform1f(floor.u.D, D % (L * 64)); gl.uniform2f(floor.u.F, ...wave); gl.uniform1f(floor.u.J, j); gl.uniform1f(floor.u.S, blaze()); gl.uniform3fv(floor.u["K[0]"], K.flat()); gl.drawArrays(gl.TRIANGLES, 0, 6); gl.disable(gl.BLEND); };
      if (sc in LANDS) { gl.enable(gl.DEPTH_TEST); use(land); com(land); gl.uniformMatrix4fv(land.u.P, false, VP); gl.uniform1f(land.u.D, D % 1000); gl.uniform3f(land.u.E, ...eye); gl.uniform1f(land.u.J, LANDS[sc]); gl.uniform3fv(land.u["K[0]"], K.flat()); gl.drawArrays(gl.TRIANGLES, 0, land.n); if (sc === "dawn") birds(o_, t, sx); else if (sc === "deep") { jelly(o_, t, sx); school(o_, t, sx); } else pines(o_, sx); }
      else if (sc === "fire") { ground_(2); site(o_, t, asp); }
      else { const low = sc !== "sky"; gl.enable(gl.DEPTH_TEST); if (low) { town(-1, .9); gl.clear(gl.DEPTH_BUFFER_BIT); } gl.disable(gl.DEPTH_TEST); ground_(S.wet ? 1 : low ? 0 : 3); gl.enable(gl.DEPTH_TEST); town(1, 1);
        if (sc === "street") { shapes(o_, t, dt, asp, sx); cars(o_, t, 0, 1); } else if (sc === "sky") { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); use(mist); com(mist); gl.uniformMatrix4fv(mist.u.P, false, VP); gl.uniform3f(mist.u.E, ...eye); gl.uniform1f(mist.u.D, D % 1e4); gl.drawArrays(gl.TRIANGLES, 0, mist.n); gl.depthMask(true); whale(o_, t, sx); cars(o_, t, 38, .8, 2); } } }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false);
    if (o_.n) { fill(line, pen.subarray(0, o_.n), true); use(line); gl.uniformMatrix4fv(line.u.P, false, VP); gl.uniform1f(line.u.S, asp); gl.drawArrays(gl.TRIANGLES, 0, line.n); }
    if (sc === "rain") { use(rain); gl.uniformMatrix4fv(rain.u.P, false, VP); gl.uniform1f(rain.u.T, t % 1000); gl.drawArrays(gl.LINES, 0, rain.n); }
    if (sc === "deep" || sc === "snow") { use(bits); gl.uniformMatrix4fv(bits.u.P, false, VP); gl.uniform1f(bits.u.T, t % 1000); gl.uniform1f(bits.u.U, H * .9); gl.uniform1f(bits.u.Rz, H * .022); gl.uniform1f(bits.u.J, sc === "deep" ? 3 : 4); gl.drawArrays(gl.POINTS, 0, sc === "deep" ? 360 : 520); }
    if (sc === "fire") { use(bits); gl.uniformMatrix4fv(bits.u.P, false, VP); gl.uniform1f(bits.u.T, t % 1000); gl.uniform1f(bits.u.X, fireX(asp)); gl.uniform1f(bits.u.U, H * .9); gl.uniform1f(bits.u.Rz, H * .05); gl.uniform3fv(bits.u["A[0]"], DR.flat()); const puff = ss(9, 12, st) * (1 - ss(20, 23, st)); for (const [j, k, n] of [[0, blaze(), bits.n], [1, water(), 420], [2, puff, 160]]) if (k > .01) { gl.uniform1f(bits.u.J, j); gl.uniform1f(bits.u.S, k); gl.drawArrays(gl.POINTS, 0, n); } }
    gl.depthMask(true); const v = out >= 0 ? ss(0, CUT, out) : into >= 0 ? 1 - ss(0, OPEN, into) : 0; if (v > 0) { gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); use(veil); com(veil); gl.uniform2f(veil.u.R, W, H); gl.uniform1f(veil.u.S, v); gl.drawArrays(gl.TRIANGLES, 0, 3); } };

  // ── 장면 넘기기 ── 몸짓이 끝나기를 기다렸다가 네모 칸으로 덮고, 덮인 사이에 바꾼다
  const enter = n => { const was = SC[sc].res; sc = n; if (gl && was !== SC[n].res) size(); st = 0; nextAct = 0; sp = spT = SC[n].v; spN = 2; wave[1] = 0; wave[0] = 200; for (const k of K) k[2] = -99; cv.dataset.scene = n; R?.mood(SC[n].mood); };
  const direct = dt => { st += dt; if (out >= 0) { if ((out += dt) >= CUT) { out = -1; into = 0; enter(ORDER[(ORDER.indexOf(sc) + 1) % ORDER.length]); R?.glitch(.35); } } else if (into >= 0) { if ((into += dt) >= OPEN) into = -1; } else if (!hold && !chip() && (st > SC[sc].dur && !R?.busy() || st > SC[sc].dur + 7)) out = 0;
    const a = SC[sc].acts[nextAct]; if (a && st > a[0]) { nextAct++; if (!chip() && out < 0 && R) { seen = performance.now(); R.play(a[1]); stir(a[1]); } } };
  // 몸짓이 풍경에 닿는다: 발밑 파동 · 걷거나 탈 때 빨라지는 길
  const stir = n => { if (!gl || !inv) return; const g = ground(0, -.86); K[kn++ % 3] = [g[0], g[1], (performance.now() - t0) / 1000 + .25]; const k = { march: 2.1, surf: 1.7, cheer: 1.5, brr: .5, look: .7 }[n]; if (k) { spT = SC[sc].v * k; spN = 3; } };

  // ── 캐릭터 ──
  let R = null, ok = false, K2 = 1, seen = 0, taps = []; const rc = document.createElement("canvas"); rc.id = "rig"; rc.setAttribute("aria-hidden", "true"); const sheet = new Image();
  const fit = () => { if (root.dataset.ver !== "cyber" || !img.offsetWidth) return; for (const h of [holo, holoB]) if (h) Object.assign(h.style, { left: img.offsetLeft + "px", top: img.offsetTop + "px", width: img.offsetWidth + "px", height: img.offsetHeight + "px" });
    const w = img.offsetWidth, h = img.offsetHeight, k = min(w / BOX.W, h / BOX.H), l = img.offsetLeft + (w - BOX.W * k) / 2, t = img.offsetTop + (h - BOX.H * k) / 2; Object.assign(rc.style, { left: l - BOX.PX * k + "px", top: t - BOX.PY * k + "px", width: BOX.VW * k + "px", height: BOX.VH * k + "px" }); const n = min(1.7, k * min(2, devicePixelRatio || 1)); R?.narrow(img.getBoundingClientRect().left + ((w - BOX.W * k) / 2) + 500 * k > innerWidth); if (R && (n !== K2 || rc.width !== Math.round(BOX.VW * n))) { K2 = n; R.size(n); } };
  const wake = () => { R = rig(rc, sheet, { lights: n => SC[sc].lit(n), glass: n => [...SC[sc].lit(n), SC[sc].glass ?? 1] }); ok = !!R; hero.classList.toggle("rigged", ok && root.dataset.ver === "cyber"); if (ok) { K2 = 0; fit(); R.mood(SC[sc].mood); R.step(.03); R.paint(); } };
  if (!reduce) { img.after(rc); sheet.onload = wake; sheet.src = "assets/47rig2.webp"; rc.addEventListener("webglcontextlost", () => { ok = false; hero.classList.remove("rigged"); }); revive(rc, () => wake());      // 그림 장치가 끊기면 원본 그림을 보인다
     rc.style.transformOrigin = `50% ${(BOX.PY + BOX.H / 2) / BOX.VH * 100}%`; }
  const tilt = { x: 0, y: 0 }, pt = { x: 0, y: 0, at: -1e9 };
  const figure = (ms, dt) => { if (!ok) return; R.step(dt, { chip: chip(), level: chip() === "talk" ? level() : 0 }); R.paint(); const on = ms - pt.at < 2500, k = 1 - Math.exp(-dt * 7); tilt.x += ((on ? pt.x : 0) - tilt.x) * k; tilt.y += ((on ? pt.y : 0) - tilt.y) * k; const tr = `rotateY(${(tilt.x * 14).toFixed(2)}deg) rotateX(${(-tilt.y * 6).toFixed(2)}deg)`; rc.style.transform = tr; if (holo) holo.style.transform = tr; if (holoB) holoB.style.transform = tr; };

  const on = () => root.dataset.ver === "cyber" && root.dataset.sec === "home" && !document.hidden && !root.dataset.lock;
  const pace = dt => { slow = dt > 58 ? slow + 1 : max(0, slow - .5); if (slow > 24 && q > .5) { q *= .8; slow = 0; size(); } };
  // 배경은 1초에 30장까지, 캐릭터는 몸짓하는 동안 화면이 그리는 만큼(느린 기기에서는 함께 30장)
  const tick = now => { if (!on()) { run = false; return; } const quick = ok && q === 1 && eco() === 1 && (R.busy() || chip() === "talk"); if (quick) requestAnimationFrame(tick); else again(tick, now); const bg = due(now); if (!bg && !(quick && now - ft > 12)) return;
    if (bg) { const d = lt ? now - lt : 33; if (d < 500 && st > 1.2) pace(d / eco()); lt = now; const dt = min(d, 100) / 1000; direct(dt); if (gl) draw(now, dt); cv._n = (cv._n || 0) + 1; } figure(now, min(ft ? now - ft : 33, 100) / 1000); ft = now; };
  const go = () => { hero.classList.toggle("rigged", ok && root.dataset.ver === "cyber"); if (root.dataset.ver !== "cyber" && holo) holo.style.transform = holoB.style.transform = ""; if (!on()) return; fit(); requestAnimationFrame(fit); if (!gl && !bad) { if (init()) size(); else bad = true; } if (reduce) { st = 6; if (gl) draw(t0 + 3000); return; } if (!run) { run = true; lt = 0; requestAnimationFrame(tick); } };
  const aim = e => { M.tx = e.clientX / innerWidth * 2 - 1; M.ty = 1 - e.clientY / innerHeight * 2; };
  addEventListener("pointermove", e => { if (on() && !reduce) aim(e); }, { passive: true });
  hero.addEventListener("pointermove", e => { if (!on()) return; const r = hero.getBoundingClientRect(); pt.x = (e.clientX - r.left) / r.width - .5; pt.y = (e.clientY - r.top) / r.height - .5; pt.at = performance.now(); R?.point(pt.x, pt.y); }, { passive: true }); hero.addEventListener("pointerleave", () => { pt.at = -1e9; R?.unpoint(); });
  // 누르기(끌기 아님): 바닥 파동 + 도형 · 캐릭터 반응
  let dn = null; hero.addEventListener("pointerdown", e => { dn = e.target.closest(".ci,a,button") ? null : [e.clientX, e.clientY]; if (on()) R?.glitch(.25); }, true);
  hero.addEventListener("pointerup", e => { if (!dn || !on() || !gl || reduce || hypot(e.clientX - dn[0], e.clientY - dn[1]) > 10) return; dn = null; aim(e); const g = ground(M.tx, min(M.ty, -.25)); K[kn++ % 3] = [g[0], g[1], (performance.now() - t0) / 1000]; kick = 1; cv._pulse = (cv._pulse || 0) + 1; if (holo) { holo.classList.remove("hit"); void holo.offsetWidth; holo.classList.add("hit"); } }, true);
  // 저절로 하는 몸짓은 얌전한 것만, 누르면 여러 가지. 불이 난 장면에서는 눌러도 일하는 몸짓만 한다
  const CALM = ["nod", "look", "tablet", "think"], tap = () => sc === "fire" ? ["point", "stop", "radio", "tablet", "nod", "look"] : null;
  const play = n => { if (!on() || !ok) return; seen = performance.now(); hero.dataset.act = n; R.play(n); stir(n); };
  hero.addEventListener("click", e => { if (!on() || !ok || e.target.closest("a,button,.ci,[role=button]")) return; const r = img.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return; const n = performance.now(); taps = taps.filter(x => n - x < 2600); taps.push(n); if (taps.length > 4) { taps = []; play("dizzy"); } else play(R.any(tap())); });
  addEventListener("gesture", e => { if (!on() || !ok) return; const n = { salute: "bow", tilt: "think" }[e.detail] || e.detail; play(R.names.includes(n) ? n : R.any(tap())); });
  setInterval(() => { if (on() && ok && !R.busy() && performance.now() - seen > 6500 && !chip() && random() < .35) play(R.any(CALM)); }, 1500);
  // 휴대폰 기울이기(허락 없이 쓸 수 있는 기기에서만)
  let b0 = null; addEventListener("deviceorientation", e => { if (!on() || reduce || e.gamma == null || !matchMedia("(hover: none)").matches) return; if (b0 === null) b0 = e.beta; b0 += (e.beta - b0) * .01; const c = v => clamp(v, -1, 1); M.tx = c(e.gamma / 28); M.ty = c((e.beta - b0) / 24); }, { passive: true });
  revive(cv, () => { gl = null; bad = false; go(); });
  cv.dataset.scene = sc; cv._at = (n, s, x = 0, y = 0) => { hold = true; enter(n); st = s; D = s * SC[n].v; M.x = M.tx = x; M.y = M.ty = y; draw(t0 + 2e4 + s * 1000); };      // 시험용: 장면과 시각을 정해 한 장
  cv._next = () => { if (out < 0 && into < 0) out = 0; };
  img.addEventListener("load", fit); new ResizeObserver(fit).observe(img); addEventListener("resize", () => { if (gl) { size(); if (reduce) draw(t0 + 3000); } fit(); });
  let was = ""; const seeVer = () => { const v = root.dataset.ver; if (v !== was) { was = v; if (v === "cyber") setTimeout(() => { if (st < 1.2) play("wave"); }, 700); } go(); };
  new MutationObserver(seeVer).observe(root, { attributes: true, attributeFilter: ["data-ver", "data-sec", "data-lock"] }); document.addEventListener("visibilitychange", go); seeVer();
  return { play, state: () => ({ ok, run, scene: sc, st, ...(R ? R.state() : {}) }), rig: () => R, names: () => R?.names || [] };
}
