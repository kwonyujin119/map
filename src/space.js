// 유니버스 버전 홈과 모든 폴더의 배경. 코드로 그린 우주 일곱 장면(그림은 화염 결 한 장만 씀 · 글자 없음).
// 장면: 성운과 은하 → 블랙홀 → 푸른 노을의 사막 행성 → 고리 행성 → 소행성대 → 오로라 행성 → 별이 태어나는 기둥.
// 홈에서는 우주를 16초 보여 준 뒤 플래시오버가 화면을 채우고(가스 모임 4초 → 화재 8초 → 걷힘 2초), 불이 화면을 다 채운 사이에 뒤에서 장면을 바꿔 걷히면 다음 우주가 나온다.
// 폴더에서는 성운 장면 하나만, 메뉴 색이 바뀌는 동안만 그린다.
import { FLAME_FS, FLAME_KEYS } from "./flame.js";

export function start({ again, due, eco, revive, reduce, tint, tintTo, live }) {
  const cv = document.getElementById("space"), root = document.documentElement; if (!cv) return null;
  const COMMON = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 R,M;uniform float T,S;uniform vec3 C;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
float f3(vec2 p){return n(p)*.57+n(p*2.1+3.7)*.28+n(p*4.3+9.1)*.15;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float st(vec2 uv,float s,float th){vec2 g=uv*s+50.,id=floor(g),f=fract(g)-.5;float r=h(id);if(r<th)return 0.;vec2 o=vec2(h(id+1.3),h(id+7.1))-.5;float d=length(f-o*.7);return smoothstep(.1,0.,d)*(.55+.45*sin(T*(1.5+r*4.)+r*50.))*(r-th)/(1.-th);}
vec3 big(vec2 uv,float s){vec2 g=uv*s+50.,id=floor(g),f=fract(g)-.5;float r=h(id+3.7);if(r<.8)return vec3(0.);vec2 d=f-(vec2(h(id+2.1),h(id+5.3))-.5)*.5;float l=length(d),k=(r-.8)*5.,tw=.7+.3*sin(T*(1.+r*2.)+r*30.);
 float b=.0009/(l*l+.0009)*tw+(max(0.,1.-abs(d.x)*90.)*max(0.,1.-abs(d.y)*3.2)+max(0.,1.-abs(d.y)*90.)*max(0.,1.-abs(d.x)*3.2))*.7*tw;return mix(vec3(.55,.75,1.),vec3(1.,.82,.6),h(id+9.))*b*k;}
// 별 네 겹(멀수록 덜 움직인다)과 십자 빛살이 있는 밝은 별
vec3 stars(vec2 uv,vec2 p){return vec3(.8,.88,1.)*(st(uv+p*.3,150.,.9)*.9+st(uv+p*.6,80.,.9)*1.2+st(uv+p,38.,.93)*1.5+st(uv+p*1.5,17.,.95)*1.8)+big(uv+p*1.2,4.5)+big(uv+p*.8+7.3,7.)*.6;}
// 공 위의 법선. xy 는 반지름 1 기준
vec3 ball(vec2 q){return vec3(q,sqrt(max(0.,1.-dot(q,q))));}
`;
  // L = 흐린 바탕(작은 그림에 세 박자마다), F = 그 위의 또렷한 것. wd 는 세로 화면에서 1 보다 작다
  const SC = {
    nebula: { L: `vec2 q=uv*1.15+p*.6;vec2 w=vec2(fbm(q*1.4+vec2(T*.008,0.)),fbm(q*1.4+vec2(4.2,T*.01)));float f=fbm(q*2.2+w*2.4);
vec3 neb=mix(vec3(.42,.06,.5),vec3(.04,.36,.62),smoothstep(.3,.7,w.x));neb=mix(neb,vec3(1.,.38,.1),smoothstep(.55,.85,w.y)*.55);neb=mix(neb,C,.25);
c+=neb*pow(f,2.4)*1.45;c+=neb*pow(fbm(q*5.+w*3.),5.)*1.2;
vec2 mw=rot(.42)*(uv+p*.3);float bd=mw.y+.06*sin(mw.x*2.),band=exp(-bd*bd*10.),dust=smoothstep(.42,.7,fbm(mw*vec2(2.,9.)+3.));
c+=vec3(.62,.58,.78)*band*(.3+.7*fbm(mw*vec2(3.,12.)))*(1.-dust*.85)*.55;`,
      F: `vec2 mw=rot(.42)*(uv+p*.3);float bd=mw.y+.06*sin(mw.x*2.);c+=vec3(.9,.92,1.)*st(uv+p*.2,230.,.8)*exp(-bd*bd*10.)*1.4+stars(uv,p);
vec2 gp=uv-vec2(.5*A-.22,.3)+p*.5;gp=rot(-.5)*gp;gp.y*=2.3;gp=rot(T*.025)*gp;float gr=length(gp);if(gr<.75){float ga=atan(gp.y,gp.x),arm=.5+.5*sin(ga*2.-log(gr+.001)*6.);
c+=mix(vec3(.5,.62,1.),vec3(1.,.88,.7),exp(-gr*18.))*(exp(-gr*9.)*(.25+.75*arm)*fbm(gp*14.)*1.6+exp(-gr*45.)*1.2);}
float sp=fract(T/6.),sid=floor(T/6.);vec2 dir=normalize(vec2(-1.,-.42)),hp=vec2(-.2+h(vec2(sid,1.))*1.4,.25+h(vec2(sid,2.))*.35)+dir*sp*2.4,rl=uv-hp;float al=dot(rl,-dir),pe=abs(rl.x*dir.y-rl.y*dir.x);
c+=vec3(.85,.93,1.)*step(0.,al)*smoothstep(.32,0.,al)*smoothstep(.0035,0.,pe)*smoothstep(.45,.05,sp)*1.6;
vec2 pc=vec2(.3+p.x*2.,-2.2);float d=length(uv-pc)-1.78;
if(d<.004){vec3 pl=vec3(.006,.012,.032)+vec3(.02,.05,.1)*fbm((uv-pc)*6.);pl+=vec3(1.,.58,.22)*smoothstep(.72,.95,fbm((uv-pc)*30.))*smoothstep(-.4,0.,d)*.4;c=mix(c,pl,smoothstep(.003,-.003,d));}
c+=vec3(1.,.42,.12)*exp(-abs(d)*60.)*.9+vec3(.2,.6,1.)*exp(-max(d,0.)*10.)*.3*step(0.,d);` },
    // 블랙홀: 그림자 · 빛 고리 · 기울어진 원반 · 뒤쪽 원반이 휘어 위아래로 감긴 띠. 둘레의 별은 휘어 밀려난다
    hole: { L: `vec2 o=uv-mix(vec2(.03,.405),vec2(.50,.10),land);float r=length(o);vec2 b=uv-o*min(.02/(r*r+.004),1.6)+p*.5;vec2 w=vec2(fbm(b*1.6+T*.006),fbm(b*1.6+5.));float f=fbm(b*2.4+w*2.);
c+=mix(vec3(.10,.03,.20),vec3(.55,.20,.05),smoothstep(.35,.75,w.y))*pow(f,2.2)*1.2+vec3(.9,.36,.08)*exp(-r*4.2)*.28+vec3(.05,.12,.3)*pow(w.x,3.)*.9;`,
      F: `float z=mix(.60,1.,land)*(1.+.05*S);vec2 o=(rot(-.22)*(uv-mix(vec2(.03,.405),vec2(.50,.10),land)+p*1.2))/z;float r=length(o),rs=.098;vec2 b=uv-(uv-mix(vec2(.03,.405),vec2(.50,.10),land))*min(.016/(r*r+.003),1.9);c+=stars(b,p)*smoothstep(rs,rs*1.5,r);
c*=smoothstep(rs*.93,rs*1.02,r);float an=atan(o.y,o.x),dop=1.-.62*o.x/max(r,.02); // 다가오는 쪽이 밝다
vec3 hot=vec3(1.,.90,.70),mid=vec3(1.,.52,.16),col=vec3(.62,.14,.03);
{float u=(r-rs*1.1)/(rs*1.0);if(u>0.&&u<1.6){float up=o.y>0.?1.:.42,g=.55+.45*f3(vec2(u*9.,an*3.+T*.5*sign(1.)))+.07*sin(u*40.);float e=exp(-u*2.3)*smoothstep(0.,.08,u)*up*smoothstep(1.6,1.1,u);c+=mix(mid,hot,exp(-u*3.))*e*g*dop*1.15;}}
c+=hot*exp(-sq((r-rs*1.045)/.0032))*(.9+.5*dop); // 빛 고리
{vec2 d=vec2(o.x,o.y*6.6);float e=length(d),k=(e-rs*1.55)/(.43-rs*1.55);if(k>-.02&&k<1.25){float a=atan(d.y,d.x),v=T*.9/(.3+e*3.);float g=f3(vec2(e*58.,a*2.2+v*2.))*.6+f3(vec2(e*140.,a*5.+v*4.))*.55;
 float q1=smoothstep(-.02,.05,k)*pow(max(0.,1.-k*.82),2.2)*smoothstep(1.25,.8,k),front=o.y<0.?1.:smoothstep(rs*.95,rs*1.12,r);vec3 t=mix(hot,mix(mid,col,smoothstep(.25,.9,k)),smoothstep(0.,.35,k));
 float a1=clamp(q1*g*1.5,0.,1.)*front;c=c*(1.-a1*.8)+t*q1*g*front*dop*2.1;}}
c+=mid*exp(-abs(o.y)*34.)*exp(-abs(o.x)*4.6)*.34*dop;` },
    // 고리 행성: 해는 오른쪽 위. 행성 그림자가 고리에, 고리 그림자가 행성에 진다
    ring: { L: `vec2 q=uv+p*.4;float f=fbm(q*2.+vec2(3.,T*.006)),g=fbm(q*4.+f*2.);c+=vec3(.10,.16,.34)*pow(f,2.)*1.1+vec3(.34,.22,.14)*pow(g,4.)*1.6+vec3(1.,.86,.62)*exp(-length(uv-vec2(.62*A,.56))*2.6)*.22;`,
      F: `c+=stars(uv,p);vec2 pc=mix(vec2(-.12,.395),vec2(-.56,.02),land)-p*1.1;float rr=mix(.105,.235,land)*(1.+.06*S);vec2 q=rot(mix(.34,-.36,land))*(uv-pc)/rr;vec3 L=normalize(vec3(.72,.40,.42));float d=length(q);
vec2 rg=vec2(q.x,q.y*4.1);float e=length(rg),pole=q.y*4.1;
float ra=0.;if(e>1.28&&e<2.36){float k=(e-1.28)/1.08,g=.5+.5*n(vec2(e*34.,1.))+.35*n(vec2(e*110.,4.));ra=smoothstep(0.,.05,k)*smoothstep(1.,.96,k)*g*(1.-.9*smoothstep(.012,.0,abs(k-.66)-.022))*(.35+.65*smoothstep(.0,.3,k));
 {float ac=abs(rg.x*.78-rg.y*.62);ra*=1.-.84*smoothstep(1.02,.94,ac)*smoothstep(.06,-.06,rg.x*L.x+rg.y*.9);}}
vec3 rc=mix(vec3(.72,.60,.46),vec3(1.,.91,.76),n(vec2(e*20.,7.)));
if(ra>0.&&pole>0.)c=mix(c,rc*.95,min(1.,ra)*.86);
if(d<1.01){vec3 N=ball(q);float la=N.y*.97+N.z*.24,lo=atan(N.x,N.z)+T*.016;float tb=f3(vec2(lo*3.,la*9.))*.5+f3(vec2(lo*9.+la*4.,la*26.))*.22,b=la*7.+tb*1.1;
 vec3 pl=mix(vec3(.80,.60,.38),vec3(.97,.87,.68),.5+.5*sin(b*2.3));pl=mix(pl,vec3(.58,.36,.22),smoothstep(.62,.95,.5+.5*sin(b*3.7+1.)));pl=mix(pl,vec3(.56,.62,.66),smoothstep(.7,1.,abs(la)));
 float di=dot(N,L),lit=smoothstep(-.10,.75,di);float sy=(q.y*4.1+L.y*2.6*N.z),se=length(vec2(q.x-.5*N.z,sy));pl*=1.-.62*smoothstep(1.28,1.34,se)*smoothstep(2.36,2.2,se)*step(0.,sy);
 vec3 o=pl*lit*1.18+vec3(.02,.03,.05)*(1.-lit);o+=vec3(1.,.78,.5)*pow(1.-N.z,3.)*lit*.5;c=mix(c,o,smoothstep(1.008,.992,d));}
c+=vec3(.95,.72,.45)*exp(-max(d-1.,0.)*16.)*.22*smoothstep(-.5,.9,dot(normalize(q),L.xy))*step(1.,d);
if(ra>0.&&pole<=0.)c=mix(c,rc*.95,min(1.,ra)*.86);
for(int i=0;i<2;i++){float I=float(i);vec2 mo=pc+mix(vec2(.22,-.14),vec2(1.02-.3*I,.16-.42*I),land)*(i<1?1.:.9)+vec2(sin(T*.03+I)*.02,0.);float mr=i<1?.034:.017;vec2 m=(uv-mo)/mr;if(dot(m,m)<1.){vec3 N=ball(m);float cr=f3(m*3.+I*7.);c=mix(c,vec3(.62,.60,.58)*(.55+.6*cr)*smoothstep(-.05,.6,dot(N,L)),smoothstep(1.,.9,length(m)));}}` },
    // 오로라 행성: 넓은 지평선이 아래를 채우고 초록 · 자주 커튼이 선다. 오른쪽 끝에서 동이 튼다
    aurora: { L: `c=vec3(.002,.008,.022);vec2 pc=vec2(-.12+p.x*1.5,-2.02);float d=length(uv-pc)-1.80;float x=atan(uv.x-pc.x,uv.y-pc.y)*1.8;
for(int i=0;i<3;i++){float I=float(i),b=.030+.055*I+.035*sin(x*(3.+I)+T*(.11+.03*I)+I*2.)+.03*(f3(vec2(x*2.5+I*9.,T*.06))-.5);float y=d-b;float ray=.35+.95*pow(n(vec2(x*(46.-9.*I)+sin(x*9.+T*.3)*1.4,T*.35+I*5.)),2.)*(.55+.75*f3(vec2(x*5.-T*.05,I)));
 float cu=smoothstep(-.012,.008,y)*exp(-max(y,0.)*(9.+2.*I))*ray*smoothstep(.15,.55,f3(vec2(x*1.3+I*3.,T*.04+I)));c+=mix(vec3(.10,1.,.48),vec3(.75,.16,.85),smoothstep(.03,.26,y))*cu*(.95-.24*I);}`,
      F: `vec2 pc=vec2(-.12+p.x*1.5,-2.02);float d=length(uv-pc)-1.80;if(d>0.)c+=stars(uv,p)*smoothstep(0.,.05,d)*(1.-min(1.,dot(c,vec3(.7))));
vec2 sn=normalize(vec2(mix(.15,.42,land),1.));float su=dot(normalize(uv-pc),sn),day=smoothstep(.962,1.,su);
if(d<.003){vec2 q=(uv-pc)/1.8;float de=-d;vec2 g=vec2(atan(q.x,q.y)*7.+T*.006,de*mix(9.,14.,land)/(.16+de*2.2)+T*.004);float cl=smoothstep(.46,.74,fbm(g*vec2(1.5,1.)+fbm(g*2.)*.8)),ic=smoothstep(.44,.58,fbm(g*vec2(.9,.8)+20.));
 vec3 pl=mix(vec3(.006,.022,.05),vec3(.09,.14,.18),ic*.8);pl+=vec3(.20,.27,.34)*cl*.62;pl*=.5+2.3*day*exp(-de*3.);pl+=vec3(.05,.55,.28)*exp(-de*6.5)*(.20+.5*cl)*(.6+.4*sin(g.x*.9+T*.2))*.55;c=mix(c,pl,smoothstep(.003,-.003,d));}
c+=mix(vec3(.10,.50,.85),vec3(1.,.66,.36),day)*(exp(-abs(d)*95.)*(.55+1.7*day)+exp(-max(d,0.)*24.)*step(0.,d)*(.16+.4*day));
{vec2 s=pc+sn*1.803-uv;float l=length(s);c+=vec3(1.,.86,.62)*(.0016/(l*l+.0012)+exp(-l*9.)*.35)*smoothstep(0.,.35,S);}` },
    // 소행성대: 왼쪽 위 주황 별이 비추는 바위들이 세 겹으로 흐른다
    belt: { L: `vec2 sc=vec2(-.44*A,.36);float l=length(uv-sc);vec2 q=rot(.3)*(uv+p*.4);float bd=q.y+.02;float f=fbm(q*vec2(2.,5.)+vec2(T*.01,0.));c+=vec3(.05,.10,.16)*pow(fbm(uv*2.+9.),2.)+vec3(1.,.5,.18)*(exp(-l*2.3)*.42)+vec3(.62,.36,.2)*exp(-bd*bd*14.)*pow(f,1.6)*.9;`,
      F: `c+=stars(uv,p)*.8;vec2 sc=vec2(-.44*A,.36)-p*.4;{vec2 o=uv-sc;float l=length(o),a=atan(o.y,o.x),sr=mix(.055,.085,land),f=f3(vec2(a*5.,l*18.-T*.35))*.6+f3(vec2(a*13.+2.,l*30.-T*.6))*.4;if(l<sr*1.02){float g=fbm(o*46.+T*.05);c=mix(c,mix(vec3(1.,.50,.12),vec3(1.,.93,.72),g*1.15*sqrt(max(0.,1.-l*l/(sr*sr)))+.18),smoothstep(sr*1.02,sr*.97,l));}c+=vec3(1.,.58,.2)*(exp(-max(l-sr,0.)*26.)*(.35+.9*f)+exp(-l*7.)*.20)*step(sr*.98,l);}
for(int k=0;k<4;k++){float K=float(k),s=k<1?15.:k<2?8.:k<3?4.2:2.1;vec2 g=rot(.3+.04*K)*(uv+p*(.5+K*1.1))*s+vec2(T*(.05+.035*K)+K*7.3,K*3.1);vec2 id=floor(g),f=fract(g)-.5;float e=h(id+K*13.);float line=abs((id.y+.5-K*3.1)/s+.03);
 if(e>(k<3?.52:.80)&&line<(k<3?.34:.5)){vec2 o=f-(vec2(h(id+2.2),h(id+6.6))-.5)*.42;float z=.10+.20*h(id+4.4),w=(e-.5)*T*.9+e*40.;vec2 r=rot(w)*o;float a=atan(r.y,r.x),rad=z*(.80+.34*n(vec2(cos(a)*1.6+e*30.,sin(a)*1.6))+.10*n(vec2(cos(a)*5.+e*9.,sin(a)*5.)));float l=length(o);
  if(l<rad){vec2 q=o/rad;vec3 N=ball(q);vec2 rq=r/z;float b1=f3(rq*2.3+e*20.),b2=f3(rq*2.3+e*20.+vec2(.12,.05));N=normalize(N+vec3((rot(-w)*vec2(b1-b2,b1-b2))*4.,0.));vec2 wp=uv;vec3 Lg=normalize(vec3(rot(.3+.04*K)*(sc-wp),.28));float di=max(0.,dot(N,Lg));
   vec3 rk=mix(vec3(.30,.24,.21),vec3(.56,.46,.38),b1)*(.05+1.5*di)*vec3(1.1,.93,.78)+vec3(.02,.05,.08)*(1.-di);float fog=k<1?.45:k<2?.72:1.;c=mix(c,mix(vec3(.16,.09,.06),rk,fog),smoothstep(rad,rad*.94,l));}}}` },
    // 푸른 노을의 사막 행성: 먼지 하늘, 해 둘레만 푸르다. 모래 언덕 네 겹. 가장 밝은 장면
    dune: { L: `vec2 sn=vec2(-.34*A,.035-.05*S)-p*.4,o=uv-sn;float l=length(o*vec2(1.,1.25));c=mix(vec3(1.05,.62,.36),vec3(.30,.17,.17),smoothstep(-.1,.52,uv.y));c=mix(c,vec3(.42,.66,.92),exp(-l*3.9)*.9);c+=vec3(.62,.82,1.)*exp(-l*11.)*.8;float f=fbm(vec2(uv.x*1.6+T*.012,uv.y*8.+fbm(uv*3.)));c=mix(c,vec3(.95,.60,.42),smoothstep(.48,.8,f)*smoothstep(.0,.12,uv.y)*.42);c*=.94;`,
      F: `vec2 sn=vec2(-.34*A,.035-.05*S)-p*.4;c+=stars(uv,p)*smoothstep(.22,.5,uv.y)*.5;{float l=length(uv-sn);c=mix(c,vec3(.93,.98,1.),smoothstep(.030,.027,l));}
{vec2 m=uv-vec2(.30*A,.30)+p*.5;float l=length(m)/.05;if(l<1.){vec3 N=ball(m/.05);c=mix(c,c*.8+vec3(.72,.60,.52)*smoothstep(-.1,.7,dot(N,normalize(vec3(-.8,-.5,.3))))*.55,smoothstep(1.,.93,l));}}
for(int i=0;i<4;i++){float I=float(i),aa=1.6/R.y,k=1./(1.+I*.9),x=uv.x*(2.6*k+.5)+I*5.3+p.x*(1.+I*2.2)+T*.004*I;float y=.030-.070*I-.055*I*I*.42+(.022+.030*I)*(n(vec2(x*1.3,I))*1.25+.35*n(vec2(x*3.1,I+4.))-.6)+p.y*(.4+I);if(uv.y<y+aa){float de=max(0.,y-uv.y),sl=(n(vec2((x+.22)*1.3,I))-n(vec2((x-.22)*1.3,I)))*.16;float rp=.5+.5*sin((uv.x*7.+de*(70.-9.*I)+3.*f3(vec2(x*3.,de*9.)))*(3.2-.5*I));
 vec3 sd=mix(vec3(.80,.47,.30),vec3(.25,.12,.10),I*.30);sd*=.74+.55*smoothstep(-.06,.06,-sl)+.12*rp*smoothstep(0.,.05,de);sd+=vec3(.42,.60,.80)*exp(-abs(uv.x-sn.x)*3.)*exp(-de*26.)*(.75-.15*I);c=mix(c,mix(sd,vec3(.98,.60,.38),.52*exp(-I*1.15)),smoothstep(y+aa,y-aa,uv.y));}}
{float a=smoothstep(.56,.8,f3(vec2(uv.x*3.-T*.22,uv.y*14.)))*smoothstep(.06,-.10,uv.y)*smoothstep(-.5,-.1,uv.y);c=mix(c,vec3(.98,.68,.46),a*.35);}` },
    // 별이 태어나는 기둥: 뒤에서 빛이 비치는 먼지 기둥. 가운데는 비운다
    pillar: { L: `vec2 q=uv+p*.35;vec2 w=vec2(fbm(q*1.5+vec2(0.,T*.006)),fbm(q*1.5+7.));float f=fbm(q*2.1+w*1.8);c+=mix(vec3(.05,.30,.36),vec3(.85,.46,.18),smoothstep(-.42,.30,-uv.y+(w.x-.5)*.5))*(.16+1.05*pow(f,1.7));c+=vec3(.20,.55,.62)*exp(-length(uv-vec2(.05,.52))*2.1)*.55;
float sx=uv.x/max(A*.56,.27);float D=0.,E=0.;for(int i=0;i<4;i++){float I=float(i);float cx=i<1?-.82:i<2?-.50:i<3?.66:.95,tp=i<1?.34:i<2?.02:i<3?.22:-.06,wi=i<1?.19:i<2?.10:i<3?.15:.13;vec2 b=vec2(sx,uv.y)+p*(1.+I*.3);float y=tp-b.y+(fbm(vec2(b.x*7.+I*3.,b.y*3.))-.5)*.20;float cw=wi*(.42+.75*smoothstep(0.,.75,y))*(1.+.5*(f3(vec2(b.y*5.+I*9.,I))-.5));
 float e=abs(b.x-cx-.10*sin(b.y*4.+I*2.)-(f3(vec2(b.y*3.3+I*4.,2.))-.5)*.16)-cw+(fbm(vec2(b.x*9.,b.y*8.)+I)-.5)*.11;float k=max(e,-y*.8);D=max(D,smoothstep(.02,-.035,k));E=max(E,exp(-abs(k)*26.)*smoothstep(.7,-.1,y)*(1.2-.18*I));}
float tx=fbm(vec2(uv.x*6.+w.x*2.,uv.y*4.));c=mix(c,mix(vec3(.030,.016,.016),vec3(.30,.13,.065),pow(tx,2.)*1.3),D*.96);c+=vec3(1.,.66,.34)*E*.50*(.45+tx);`,
      F: `c+=stars(uv,p)*smoothstep(.10,.34,dot(c,vec3(.33)))+stars(uv,p)*.10;
for(int i=0;i<5;i++){float I=float(i);vec2 s=vec2((i<1?-.70:i<2?-.47:i<3?.56:i<4?.79:-.26)*max(A*.5,.25),i<1?.30:i<2?-.02:i<3?.19:i<4?-.10:.38)-p*(1.+.3*I);vec2 d=uv-s;float l=length(d),tw=.75+.25*sin(T*(1.1+.3*I)+I*9.);c+=mix(vec3(1.,.55,.3),vec3(.7,.9,1.),step(3.5,I))*(.00030/(l*l+.00022)+(max(0.,1.-abs(d.x)*300.)*max(0.,1.-abs(d.y)*13.)+max(0.,1.-abs(d.y)*300.)*max(0.,1.-abs(d.x)*13.))*.7)*tw;}` } };
  const ORDER = ["nebula", "hole", "dune", "ring", "belt", "aurora", "pillar"], HEAD = "float A=R.x/R.y,land=smoothstep(.75,1.25,A);vec2 uv=(gl_FragCoord.xy-.5*R)/R.y,p=M*.035+vec2(sin(T*.05),cos(T*.043))*.006;";
  const srcL = b => COMMON + `float sq(float a){return a*a;}\nvoid main(){${HEAD}vec3 c=vec3(.004,.006,.02);${b}gl_FragColor=vec4(sqrt(clamp(c*.5,0.,1.)),1.);}`;
  const srcF = b => COMMON + `uniform sampler2D N;uniform vec2 O;float sq(float a){return a*a;}\nvoid main(){${HEAD}vec3 c=texture2D(N,gl_FragCoord.xy/R+(p-O)*.45*vec2(R.y/R.x,1.)).rgb;c=c*c*2.;${b}c*=1.-.25*dot(uv*.8,uv*.8);gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)*.008,1.);}`;

  const touch = matchMedia("(hover: none)").matches, t0 = performance.now(), VIEW = 16, FO = 14, SWAP = 7; let fixed = -1, gl = null, dead = false, mx = 0, my = 0, tx = 0, ty = 0, last = 0, run = false, q = 1, slow = 0, first = true, neb, fbo, lw = 2, lh = 2, nf = 0, ox = 0, oy = 0, P = {}, flame = null, pic = 0, sc = "nebula", st = 0, ct = 0, hold = false, swapped = false;
  try { sc = ORDER[(ORDER.indexOf(localStorage.getItem("map-sp")) + 1) % ORDER.length]; localStorage.setItem("map-sp", sc); } catch { /* 저장을 막은 기기 */ }
  const home = () => root.dataset.sec === "home" && !root.dataset.ver;
  const mk = (f, keys) => { const pr = gl.createProgram(), sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(pr, o); gl.deleteShader(o); return o; }, a = sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}"), b = sh(gl.FRAGMENT_SHADER, f); gl.bindAttribLocation(pr, 0, "a"); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { if (!gl.isContextLost()) console.error("우주", gl.getShaderInfoLog(b) || gl.getProgramInfoLog(pr)); return null; } const o = { pr }; for (const k of keys) o[k] = gl.getUniformLocation(pr, k); return o; };
  const KEYS = ["C", "R", "T", "M", "O", "S", "N"], get = n => P[n] ||= { L: mk(srcL(SC[n].L), KEYS), F: mk(srcF(SC[n].F), KEYS) };
  const par = (t, lin = gl.LINEAR) => { gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, lin], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  const init = () => { gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" }); if (!gl) { dead = true; return false; } P = {}; flame = null; pic = 0; const o = get("nebula"); if (!o.L || !o.F) { gl = null; dead = true; return false; }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); neb = par(gl.createTexture()); fbo = gl.createFramebuffer(); size(); return true; };
  const size = () => { const k = Math.min(devicePixelRatio, 2) * (innerWidth < 700 ? .45 : .55) * q; cv.width = Math.round(innerWidth * k); cv.height = Math.round(innerHeight * k); if (!gl) return; lw = Math.max(2, Math.round(cv.width * .42)); lh = Math.max(2, Math.round(cv.height * .42)); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, neb); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, lw, lh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, neb, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null); nf = 0; };
  const pass = (o, w, hh, t, s) => { gl.useProgram(o.pr); gl.viewport(0, 0, w, hh); gl.uniform2f(o.R, w, hh); gl.uniform1f(o.T, t); gl.uniform1f(o.S, s); gl.uniform3f(o.C, tint[0], tint[1], tint[2]); gl.uniform2f(o.M, mx, my); gl.uniform2f(o.O, ox, oy); gl.uniform1i(o.N, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  // 플래시오버: 화염 결 그림은 처음 필요할 때 받는다. 못 받으면 코드만으로 그린다
  const fire = (t, c) => { flame ||= mk(FLAME_FS, FLAME_KEYS) || { bad: 1 }; if (flame.bad) return; if (!pic) { pic = { x: par(gl.createTexture()), ok: 0, a: 1 }; gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([10, 3, 2, 255])); const im = new Image(), me = pic, g = gl; im.decoding = "async"; im.onload = () => { if (pic !== me || gl !== g) return; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, me.x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); me.ok = 1; me.a = im.naturalWidth / im.naturalHeight; }; im.src = innerWidth >= innerHeight ? "assets/bg/fire-wide.webp" : "assets/bg/fire-tall.webp"; }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(flame.pr); gl.viewport(0, 0, cv.width, cv.height); gl.bindTexture(gl.TEXTURE_2D, pic.x); gl.uniform2f(flame.R, cv.width, cv.height); gl.uniform1f(flame.T, t); gl.uniform1f(flame.K, c); gl.uniform1f(flame.H, pic.ok); gl.uniform1f(flame.A, pic.a); gl.uniform1f(flame.V, 1); gl.uniform1i(flame.I, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.BLEND); gl.bindTexture(gl.TEXTURE_2D, neb); };
  const draw = (now, c = -1) => { mx += (tx - mx) * .04; my += (ty - my) * .04; const t = ((now - t0) / 1000) % 600, n = home() ? sc : "nebula", s = Math.min(1, st / (VIEW + FO)); for (let i = 0; i < 3; i++) tint[i] += (tintTo[i] - tint[i]) * (first ? 1 : live() ? .05 : .16); first = false; let o = get(n); if (!o.L || !o.F) o = get("nebula"); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, neb);
    if (nf++ % 3 === 0) { ox = mx * .035; oy = my * .035; gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.bindTexture(gl.TEXTURE_2D, null); pass(o.L, lw, lh, t, s); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindTexture(gl.TEXTURE_2D, neb); } if (!(c > 4.8 && c < 11.3 && flame && !flame.bad)) pass(o.F, cv.width, cv.height, t, s); /* 불이 다 가린 동안에는 뒤를 그리지 않는다 */ if (c > 0 && c < FO) fire(t, c); };
  const set = n => { sc = n; st = 0; nf = 0; cv.dataset.scene = n; };
  // 우주 16초 → 플래시오버 14초. 불이 다 가린 사이에 장면을 바꾼다. 다음 장면의 셰이더도 불이 다 가린 뒤에 만든다
  const clock = dt => { if (hold) return fixed; if (!home()) return -1; st += dt; ct += dt; const c = ct - VIEW; if (c > 5 && !swapped) get(ORDER[(ORDER.indexOf(sc) + 1) % ORDER.length]); if (c > SWAP && !swapped) { swapped = true; set(ORDER[(ORDER.indexOf(sc) + 1) % ORDER.length]); } if (c > FO) { ct = 0; swapped = false; } return c; };
  const need = () => !document.hidden && root.dataset.sec && !(root.dataset.ver && live());
  const tick = now => { if (!need()) { run = false; return; } const gap = now - last, want = (touch ? 66 : 40) * eco(); if (touch ? !due(now) || gap < want - 10 : gap < want) { touch ? again(tick, now) : requestAnimationFrame(tick); return; }
    // 느린 기기에서는 배경 크기를 줄여 부드러움을 지킨다
    if (gap < 500 && ct < VIEW) { slow = gap > want + 45 ? slow + 1 : Math.max(0, slow - .5); if (slow > 16 && q > .5) { q *= .8; slow = 0; size(); } }
    last = now; cv._n = (cv._n || 0) + 1; draw(now, clock(Math.min(gap, 200) / 1000)); if (!live() && tint.every((v, i) => Math.abs(v - tintTo[i]) < .01)) { run = false; return; } touch ? again(tick, now) : requestAnimationFrame(tick); };
  const go = () => { if (!need() || run || dead || !gl && !init()) return; if (reduce) { first = true; nf = 0; draw(t0 + 4000); return; } run = true; requestAnimationFrame(tick); };
  addEventListener("bgredraw", go); document.addEventListener("visibilitychange", go); new MutationObserver(() => { nf = 0; if (ct > VIEW && !hold) { ct = 0; swapped = false; } /* 화염 도중 나갔다 오면 가스부터 다시 */ go(); }).observe(root, { attributes: true, attributeFilter: ["data-ver", "data-sec"] });
  addEventListener("resize", () => { if (gl) { size(); go(); } }); revive(cv, () => { dead = false; if (init()) go(); });
  addEventListener("pointermove", e => { tx = e.clientX / innerWidth * 2 - 1; ty = -(e.clientY / innerHeight * 2 - 1); }, { passive: true });
  cv.dataset.scene = sc; cv._at = (n, s, c = -1) => { hold = true; fixed = c; set(n); st = s; nf = 0; draw(t0 + 1e4 + s * 1000, c); };      // 시험용: 장면 · 시각 · 플래시오버 시각
  cv._next = () => { ct = VIEW + SWAP - .3; swapped = false; }; go(); return { scene: () => sc };
}
