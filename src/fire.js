// 파이어 버전 홈 배경. 불길은 그림을 움직이는 것이 아니라 매 순간 계산한다(WebGL2 유체). 계산한 불을 네 공간에 놓고, 그 불빛으로 벽 · 바닥 · 나무를 비춘다. 이 버전을 처음 고를 때만 내려받는다(vendor/fire.js).
// 장면: 구획실(구석의 불 → 연기층 → 롤오버 → 플래시오버 → 최성기 → 배연) → 밤의 건물 창문 분출 → 복도 롤오버 → 밤의 산불 능선. 실제 장소를 본뜨지 않았고 글자가 없다. 시간은 연출용으로 압축한 것이다.
// 칸마다 속도 · 압력 · 열 · 연료 · 연기 · 가연성 가스를 둔다. 뜨거운 곳이 떠오르고, 소용돌이가 말리고, 연료가 타며 열과 연기를 낸다. 가스는 막힌 천장에 쌓였다가 불이 붙으면 천장을 타고 번진다.
// 유체 계산을 못 하는 기기는 그림 결로 그리는 방식(flame.js)이 대신한다. 사람 바로 뒤에는 센 불을 두지 않는다.
import { FLAME_FS, FLAME_KEYS } from "./flame.js";

const fluid = (cv, onpic) => {
  const gl = cv.getContext("webgl2", { antialias: false, alpha: false, depth: false, powerPreference: "high-performance" }); if (!gl) return null;
  if (!gl.getExtension("EXT_color_buffer_float") && !gl.getExtension("EXT_color_buffer_half_float")) return null;
  const HEAD = `#version 300 es
precision highp float;precision highp sampler2D;in vec2 v;out vec4 o;uniform vec2 px;uniform float dt,t,as;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1+3.7)*.3+n(p*4.3+9.1)*.15;}
// 쌍삼차 보간: 직선 보간 네 번으로 작은 격자의 네모난 계단을 없앤다
vec4 cub(sampler2D S,vec2 u,vec2 z){vec2 q=u*z-.5,f=fract(q),i=floor(q);vec2 a=(1.-f)*(1.-f)*(1.-f)/6.,d=f*f*f/6.,b=(3.*f*f*f-6.*f*f+4.)/6.,c=1.-a-b-d,g0=a+b,g1=c+d,h0=(i-.5+b/g0)/z,h1=(i+1.5+d/g1)/z;
 return (texture(S,vec2(h0.x,h0.y))*g0.x+texture(S,vec2(h1.x,h0.y))*g1.x)*g0.y+(texture(S,vec2(h0.x,h1.y))*g0.x+texture(S,vec2(h1.x,h1.y))*g1.x)*g1.y;}
`;
  const SRC = {
    curl: `uniform sampler2D V;void main(){float a=texture(V,v+vec2(px.x,0)).y-texture(V,v-vec2(px.x,0)).y,b=texture(V,v+vec2(0,px.y)).x-texture(V,v-vec2(0,px.y)).x;o=vec4((a-b)*.5/px.y,0,0,1);}`,
    vel: `uniform sampler2D V,C,D;uniform vec4 P;uniform vec2 W;void main(){
 vec2 u=texture(V,v-dt*texture(V,v).xy*vec2(1./as,1.)).xy;vec4 d=texture(D,v);
 u.y+=dt*(4.6*d.r+.9*d.a+.25*d.b);
 float c=texture(C,v).x;vec2 g=vec2(abs(texture(C,v+vec2(px.x,0)).x)-abs(texture(C,v-vec2(px.x,0)).x),abs(texture(C,v+vec2(0,px.y)).x)-abs(texture(C,v-vec2(0,px.y)).x));
 g/=length(g)+1e-3;u+=dt*8.*px.y*c*vec2(g.y,-g.x);
 vec2 q=vec2(v.x*as,v.y);float hot=smoothstep(.03,.4,d.r);
 u+=dt*hot*vec2(15.,8.)*(vec2(fb(q*vec2(9.,5.)+vec2(t*.7,-t*4.)),fb(q*vec2(8.,5.)+vec2(9.-t*.5,-t*3.6)))-.5);
 u.x+=dt*W.x*(.3+v.y)*(.2+hot);
 vec2 m=(v-P.xy)*vec2(as,1.);u+=P.zw*exp(-dot(m,m)*90.);
 u.x/=1.+dt*1.7;u.y/=1.+dt*1.25;u*=min(1.,2.6/(length(u)+1e-4));o=vec4(u,0,1);}`,
    div: `uniform sampler2D V;uniform float op;void main(){vec2 c=texture(V,v).xy;float l=texture(V,v-vec2(px.x,0)).x,r=texture(V,v+vec2(px.x,0)).x,b=texture(V,v-vec2(0,px.y)).y,u=texture(V,v+vec2(0,px.y)).y;
 if(v.x<px.x)l=-c.x;if(v.x>1.-px.x)r=-c.x;if(v.y<px.y)b=mix(-c.y,c.y,.8);if(v.y>1.-px.y)u=mix(-c.y,c.y,op);o=vec4((r-l+u-b)*.5,0,0,1);}`,
    pre: `uniform sampler2D Q,S;void main(){o=vec4((texture(Q,v-vec2(px.x,0)).x+texture(Q,v+vec2(px.x,0)).x+texture(Q,v-vec2(0,px.y)).x+texture(Q,v+vec2(0,px.y)).x-texture(S,v).x)*.25,0,0,1);}`,
    grad: `uniform sampler2D Q,V;void main(){vec2 u=texture(V,v).xy-.5*vec2(texture(Q,v+vec2(px.x,0)).x-texture(Q,v-vec2(px.x,0)).x,texture(Q,v+vec2(0,px.y)).x-texture(Q,v-vec2(0,px.y)).x);o=vec4(u,0,1);}`,
    // r 열 · g 연료 · b 연기 · a 가연성 가스
    burn: `uniform sampler2D V,D;uniform vec4 E,K;uniform float vent;void main(){
 vec4 d=max(texture(D,v-dt*cub(V,v,vec2(textureSize(V,0))).xy*vec2(1./as,1.)),0.);float x=v.x*as,mx=abs(v.x-.5);
 float pr=mix(mix(.42,1.,smoothstep(.12,.4,mx)),smoothstep(.30,.06,v.x),K.w);      // K.w 1 이면 왼쪽 구석에서만 탄다(성장기)
 float e=smoothstep(.39,.74,fb(vec2(x*4.6+t*.23,t*1.1))*.72+n(vec2(x*17.,t*4.7))*.3)*(.45+.8*n(vec2(x*46.+t,t*9.)))*pr*(1.+1.1*E.z)+E.z*.3;
 float low=smoothstep(.055,.0,v.y);
 d.g+=dt*low*e*11.;d.r=max(d.r,low*min(e,1.)*.6);
 d.a+=dt*E.x*smoothstep(.66,1.,v.y)*(.25+fb(vec2(x*2.6+t*.2,v.y*5.-t*.3)))*1.5;
 // 불붙는 자리: 천장 한쪽에서 시작
 vec2 s=(v-K.xy)*vec2(as,1.);d.r+=dt*K.z*exp(-dot(s,s)*60.)*7.;
 float hot=smoothstep(.1,.34,d.r);
 float b1=d.g*(1.-exp(-dt*(2.6+3.*n(vec2(x*7.,v.y*7.-t*2.)))*hot)),b2=d.a*(1.-exp(-dt*2.6*E.y*hot));
 d.g-=b1;d.a-=b2;d.r+=b1*1.75+b2*3.1;d.b+=b1*.32+b2*.3;
 float al=smoothstep(.4,.72,fb(vec2(x*3.4+t*.3,v.y*3.-t*1.2)));d.g+=dt*(E.w*2.4+E.z*.8)*al;d.r+=dt*E.w*al*2.4;
 float w=fb(vec2(x*9.+2.*fb(vec2(x*4.,v.y*4.-t*2.)),v.y*5.-t*2.7));d.r=max(0.,d.r-dt*(1.9*d.r+1.1*d.r*d.r*d.r+.16)*(.45+9.*w*w*w)*(1.-.5*E.z)*mix(1.,.55,E.y*smoothstep(.55,.9,v.y)));
 d.g*=exp(-dt*.5);d.b*=exp(-dt*(.32+vent*1.2));d.a*=exp(-dt*(.03+vent*1.6));o=min(d,vec4(3.));}`,
    show: `uniform sampler2D D,V,I;uniform float fl,im,sc,st,cut,as2;uniform vec4 Z;uniform vec2 M;
// Z: 연기층 높이(0~1) · 롤오버 정도 · 최성기 정도 · 불빛 세기
float f2(vec2 p){return n(p)*.62+n(p*2.13+3.7)*.38;}
float f3(vec2 p){return n(p)*.54+n(p*2.07+3.7)*.29+n(p*4.3+9.1)*.17;}
float tri(float a){return abs(mod(a,2.)-1.);}
float gr(vec2 u){return dot(texture(I,vec2(.012+.2*tri(u.x),1.-(.05+.52*tri(u.y)))).rgb,vec3(.5,.45,.05));}
float grain(vec2 q,vec2 w){float a=fract(t*1.3),b=fract(a+.5);q+=.16*(vec2(f2(q*1.7+3.),f2(q*1.7+vec2(8.,1.)))-.5);mat2 k=mat2(1.75,.5,-.42,1.2);float A=gr(k*(q-w*(a-.5)*.42)+floor(t*1.3)*.37),B=gr(k*(q-w*(b-.5)*.42)+floor(t*1.3+.5)*.37+.5);return mix(A,B,abs(1.-2.*a));}
vec3 bb(float x){x=max(x,0.);return vec3(3.5,1.02+.5*smoothstep(.75,1.1,x),.10+.5*smoothstep(.85,1.2,x))*pow(x,2.4);}
float lo(vec2 u,float l){return textureLod(D,clamp(u,.02,.98),l).r;}
// 계산된 불을 읽는다. u 는 유체 안의 자리(0~1), k 는 결의 크기. 돌려주는 값: 색 · 가리는 정도
vec4 fire(vec2 u,float k){if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);vec2 z=vec2(textureSize(D,0));vec4 d=cub(D,u,z);vec2 vv=cub(V,u,vec2(textureSize(V,0))).xy,q=vec2(u.x*as,u.y)*k;vv*=min(1.,.9/(length(vv)+.001));
 float av=(texture(D,u+px*vec2(2.5,0)).r+texture(D,u-px*vec2(2.5,0)).r+texture(D,u+px*vec2(0,2.5)).r+texture(D,u-px*vec2(0,2.5)).r)*.25,x=max(0.,d.r+(d.r-av)*1.1);
 if(x>.03){float g=im>.5?smoothstep(.06,.62,grain(q,vv*k)):1.-abs(2.*fb(q*vec2(5.,2.4)-vec2(0.,t*1.8)+vv)-1.);x=min(x,.92+.10*fl);x*=mix(.30,1.15,g*g*.6+g*.4);x=max(0.,x-(1.-g)*.09);}
 return vec4(bb(x*1.1),smoothstep(.10,.50,x));}
float smk(vec2 u){vec4 d=texture(D,clamp(u,.01,.99));return 1.-exp(-(d.b*.8+d.a*.8));}
vec3 ember(vec2 q,float den,vec2 wind){vec3 c=vec3(0.);for(int k=0;k<3;k++){float K=float(k),s=k<1?34.:k<2?20.:9.;vec2 g=q*vec2(s,s*.7)+vec2(sin(t*.7+q.y*6.+K)*.8-wind.x*t*(1.+K*.4),-t*wind.y*(6.5-K*1.5));vec2 i=floor(g);float e=h(i+K*17.),life=.5+.5*sin(t*2.3+e*60.);vec2 f=fract(g)-.5+vec2(sin(t*2.+e*30.)*.28,0.);c+=mix(vec3(1.3,.28,.03),vec3(2.2,1.1,.38),life)*smoothstep(.10,0.,length(f*vec2(1.,.6)))*step((k<2?.964:.984)-den,e);}return c;}

// ── 방과 복도 ── 상자 안에서 밖을 보는 광선 하나. 불은 안쪽 벽 앞의 한 장과, 천장에 붙은 얇은 층 넷
vec3 room(vec2 p,bool hall){float W=hall?mix(1.25,1.9,smoothstep(.6,1.4,as2)):max(1.5,2.75*as2),H=hall?2.7:3.1,dz=hall?17.:6.2,pf=hall?15.:5.1;vec3 ro=vec3(hall?W*.42:0.,1.45,0.),rd=normalize(vec3(p.x*(hall?1.05:1.15)+(hall?-.30*min(1.,as2):0.)+M.x*.05,p.y*(hall?1.05:1.15)+.05+M.y*.03,-1.));
 ro.x+=M.x*.12;float tx=(rd.x>0.?W-ro.x:W+ro.x)/max(abs(rd.x),1e-4),ty=(rd.y>0.?H-ro.y:ro.y)/max(abs(rd.y),1e-4),tz=dz/-rd.z,tt=min(tx,min(ty,tz));vec3 P=ro+rd*tt,N=tt==tx?vec3(-sign(rd.x),0,0):tt==ty?vec3(0,-sign(rd.y),0):vec3(0,0,1);
 vec2 s=N.x!=0.?P.zy:N.y!=0.?P.xz:P.xy;float g=f2(s*1.3)*.6+f2(s*6.)*.4;vec3 al=vec3(.34,.29,.25)*(.45+.8*g);
 if(N.y==0.){vec2 b=s/vec2(.8,.4);b.x+=.5*mod(floor(b.y),2.);vec2 f=abs(fract(b)-.5);al*=1.-.42*smoothstep(.44,.49,max(f.x+.02,f.y-.01))*(1.-smoothstep(5.,14.,tt));al*=mix(1.,.24,smoothstep(.9,2.7,P.y+fb(s*2.)*.9));} // 벽돌 줄눈 · 위쪽 그을음
 else if(N.y<0.)al*=.30;else{al*=.8;float j=min(abs(fract(s.x/1.6)-.5),abs(fract(s.y/1.6)-.5));al*=.7+.3*smoothstep(.0,.015,j);}
 float door=0.;if(!hall){ // 오른쪽 안쪽의 열린 문: 아래로 바람이 들고 위로 연기가 나간다
  if(N.z>0.){vec2 o=abs(P.xy-vec2(W*.60,1.05))-vec2(.5,1.05);float e=max(o.x,o.y);if(e<0.){door=1.;al=vec3(.01);}else al*=1.+.5*smoothstep(.10,.07,e);}}
 else if(N.x!=0.){float cz=fract(-P.z/4.6+.35)-.5;vec2 o=abs(vec2(cz*4.6,P.y-1.05))-vec2(.5,1.05);float e=max(o.x,o.y);al*=e<0.?.35:1.+.6*smoothstep(.10,.06,e);}
 // 불빛: 유체의 흐린 단계를 벽 앞 네 자리에서 읽어 점광원처럼 쓴다
 vec3 L=vec3(0.);for(int i=0;i<4;i++){float I=float(i);vec2 fu=i<3?vec2(.16+.34*I,.26):vec2(.5,.9);vec3 lp=hall?(i<3?vec3((fu.x-.5)*W*1.6,.9,-pf+.5*I):vec3(0.,H-.35,-pf*(1.-.72*Z.y))):vec3((fu.x-.5)*2.*W,i<3?.9:H-.3,i<3?-pf:-pf*.55);vec3 v2=lp-P;float d2=dot(v2,v2);float e=max(lo(fu,5.5),i<1&&!hall?lo(vec2(.07,.3),4.)*.8:0.)*(i<3?1.7:1.5)+(i>2?Z.y*.55:0.)+Z.z*.14;L+=vec3(1.,.36,.085)*e*max(0.,dot(N,v2)/sqrt(d2)*.8+.2)/(d2*(hall?.20:.34)+.5);}
 vec3 c=al*(L*(5.2-3.9*Z.z-1.6*Z.y*(1.-Z.z))*Z.w+vec3(.34,.36,.44)*(1.-.6*Z.y));if(N.y>0.){float wet=.35*pow(1.-abs(rd.y),3.)+.05;vec2 r=vec2(P.x/(2.*W)+.5,clamp((pf+P.z)/pf*.5,0.,.9));c+=bb(min(.8,lo(r,4.5)))*wet*(.6+.5*g)*(1.-.6*Z.z);}
 if(!hall&&N.y<0.){float dw=max(0.,pf+P.z);c+=bb(min(.85,lo(vec2(P.x/(2.*W)+.5+(g-.5)*.05,clamp(.95-dw*.16,.05,.95)),2.5)))*exp(-dw*.55)*(.35+.9*g)*(.25+.75*Z.z);} // 벽을 탄 불이 천장으로 꺾인다
 if(door>0.)c+=vec3(.02,.03,.045)*(1.-P.y*.35);
 // 안쪽 벽 앞의 불
 {float tf=pf/-rd.z;if(tf<tt+.01){vec3 F=ro+rd*tf;vec2 u=vec2(F.x/(2.*W)+.5,F.y/H);u.x+=(fb(vec2(u.y*5.-t*1.4,1.))-.5)*.012;float ef=smoothstep(0.,.05,u.x+(fb(vec2(u.y*9.-t*2.,4.))-.5)*.05)*smoothstep(1.,.95,u.x)*(hall?1.:smoothstep(1.02,.80,u.y+(fb(vec2(u.x*9.,t*1.3))-.5)*.22));vec4 f=fire(u,hall?.6:1.)*ef;float sm=smk(u)*.55;c=mix(c,vec3(.035,.022,.018)+vec3(.5,.15,.03)*lo(u,4.5),sm*(1.-f.a));c=c*(1.-f.a*.85)+f.rgb;}}
 // 최성기: 옆벽 쪽 앞자리에도 불. 사람이 선 가운데는 비운다
 if(!hall&&Z.z>.01){float tf=2.5/-rd.z;vec3 F=ro+rd*tf;if(tf<tt){vec2 u=vec2(1.-(F.x/(2.*W)+.5),F.y/H*.9);float side=smoothstep(.42,.86,abs(F.x)/W);vec4 f=fire(u,.8);c=c*(1.-f.a*side*Z.z*.8)+f.rgb*side*Z.z;}}
 // 연기층: 바닥면 높이 hs 위로 지나온 길이만큼 짙어진다. 아랫면은 물결친다
 float hs=mix(.35,1.02,Z.x)*H;{float w=(fb(vec2(rd.x*3.+t*.1,tt*.5-t*.22))-.5)*.34;float h0=hs+w*Z.y-w*.3,inl;float te=rd.y>0.?max(0.,(h0-ro.y)/rd.y):0.;if(ro.y>h0)inl=rd.y<0.?min(tt,(ro.y-h0)/-rd.y):tt;else inl=max(0.,tt-te)*step(0.,rd.y)*step(1e-3,rd.y);
  float a=1.-exp(-inl*(hall?.42:.85));vec3 X=ro+rd*min(tt,te+.4);float tx2=f3(X.xz*1.4+vec2(0.,t*.5));vec3 glw=vec3(.55,.16,.035)*(lo(vec2(.5+X.x/(2.*W),.85),5.)*.55+Z.y*.07+Z.z*.10);float un=exp(-abs(X.y-h0)*9.)*step(.01,a);c=mix(c,(vec3(.075,.062,.056)*(1.-.5*Z.y)+glw+vec3(.34,.17,.08)*un*(1.-Z.y)*(lo(vec2(.1,.3),4.)*.9+.12))*(.55+.8*tx2),a*.90*(1.-.72*Z.z));}
 // 롤오버: 천장 바로 아래 네 층에서 불길이 안쪽부터 앞으로 구른다
 if(rd.y>.01&&Z.y>.01){for(int i=2;i>=0;i--){float I=float(i),y=H-.06-I*.2,tl=(y-ro.y)/rd.y;if(tl<0.||tl>tt+.02)continue;vec3 X=ro+rd*tl;float dist=pf+X.z;float fr=smoothstep(0.,1.6,Z.y*(pf+1.2)-dist);if(fr<=0.)continue;vec2 s2=vec2(X.x*(hall?1.1:.8),(X.z-t*(hall?3.4:2.5))*.55)+I*3.1;vec2 w2=vec2(f2(s2*1.1+t*.3),f2(s2*1.1+9.-t*.3))-.5;float r1=1.-abs(2.*f3(s2*1.3+w2*1.6)-1.),r2=1.-abs(2.*f3(s2*3.4+w2*2.-vec2(0.,t))-1.);float x=smoothstep(.56+.07*I,1.0,r1*.74+r2*.36)*(.55+.6*n(s2*.7+5.))*fr*exp(-tl*(hall?.05:.07));x*=mix(1.,.5,Z.z*.4)*smoothstep(0.,.22,W-abs(X.x));c=c*(1.-x*.7)+bb(x*.92)*.95;}}
 return c;}

// ── 밤의 건물 ── 벽면의 창 여러 개 가운데 사람에게 가리지 않는 좌우 창만 탄다. 불은 창 위쪽으로 나와 벽을 타고 오른다
vec3 facade(vec2 p){p+=M*vec2(.012,.008);float sg=min(1.,as2*.95),gx=mix(.172,.40,smoothstep(.6,1.4,as2)),gy=.335;vec3 c;float top=.455;float n1=fb(p*3.),n2=fb(p*vec2(40.,26.));
 if(p.y>top||abs(p.x)>gx*3.52){float cl=fb(vec2(p.x*2.-t*.05,p.y*3.-t*.03));c=vec3(.010,.013,.024)+vec3(.05,.03,.025)*cl*smoothstep(0.,.5,p.y);}
 else{vec2 b=p*vec2(17.,42.);b.x+=.5*mod(floor(b.y),2.);vec2 f=abs(fract(b)-.5);vec3 al=vec3(.20,.13,.105)*(.55+.55*n1+.25*n2)*(1.-.30*smoothstep(.40,.48,max(f.x-.03,f.y)));al*=p.y>top-.03?1.5:1.;c=al*vec3(.10,.13,.20);
  vec2 w=vec2(p.x/gx,(p.y+.50)/gy);vec2 id=vec2(floor(w.x+.5),floor(w.y)),q=vec2((w.x-id.x)*gx,(w.y-id.y-.56)*gy);vec2 o=abs(q)-vec2(gx*.27,gy*.27);float e=max(o.x,o.y);
  vec3 li=vec3(0.);float sm=0.;for(int i=0;i<4;i++){vec2 wi=i<1?vec2(-1.,0.):i<2?vec2(1.,1.):i<3?vec2(-2.,1.):vec2(2.,0.);if(as2<.8)wi=i<1?vec2(-1.,1.):i<2?vec2(1.,0.):i<3?vec2(-1.,2.):vec2(1.,2.);float on=smoothstep(float(i)*2.3,float(i)*2.3+2.,st);if(on<=0.)continue;vec2 wc=vec2(wi.x*gx,(wi.y+.56)*gy-.50);vec2 d=p-wc-vec2(0.,.12);float I=(lo(vec2(.14+.24*float(i),.2),5.)*1.3+.25)*on;li+=vec3(1.,.36,.08)*I*(.012/(dot(d,d)+.012)+.22*exp(-length(d)*4.));vec2 u=p-wc-vec2(0.,gy*.20);sm=max(sm,on*smoothstep(gx*.30+max(0.,u.y)*.40,0.,abs(u.x+u.y*.16+(fb(vec2(u.y*5.-t*.7,I+float(i)))-.5)*.12))*smoothstep(.0,.16,u.y)*exp(-max(0.,u.y)*1.5));
   if(all(equal(id,wi))){if(e<.0){vec2 iu=vec2(.14+.24*float(i)+q.x/gx*.30,.04+(q.y/gy+.27)*.62);float gl0=.5+.5*fb(vec2(q.x*26.+float(i)*7.,q.y*17.-t*1.7));c=mix(c,vec3(1.,.27,.035)*(.16+.75*gl0*gl0*(1.25-(q.y/gy+.27)*1.3))+bb(lo(iu,1.)*.8)*.34,on);}}}
  if(e<0.&&dot(li,vec3(1.))<9.){vec2 k=abs(q);float fr=max(smoothstep(.006,.003,k.x),smoothstep(.006,.003,abs(q.y-.02)));bool burning=false;c=mix(c,c*.25,fr);}
  c=e<0.?c+vec3(.01,.014,.022)*step(dot(c,vec3(1.)),.2):c+al*li*3.0;c+=al*.6*smoothstep(.014,.004,abs(e-.006))*(.06+li);c=mix(c,vec3(.03,.024,.024)+li*.12,sm*.88*(.55+.6*fb(p*vec2(6.,5.)-vec2(0.,t*.9))));
  // 창밖으로 나온 불: 유체의 바닥 불길을 창턱에 맞춰 놓는다
  for(int i=0;i<4;i++){vec2 wi=i<1?vec2(-1.,0.):i<2?vec2(1.,1.):i<3?vec2(-2.,1.):vec2(2.,0.);if(as2<.8)wi=i<1?vec2(-1.,1.):i<2?vec2(1.,0.):i<3?vec2(-1.,2.):vec2(1.,2.);float on=smoothstep(float(i)*2.3,float(i)*2.3+2.,st);if(on<=0.)continue;vec2 wc=vec2(wi.x*gx,(wi.y+.56)*gy-.50);vec2 u=p-wc+vec2(0.,gy*.27);if(u.y<0.||u.y>.55)continue;float ww=gx*(.27+.16*smoothstep(.06,.30,u.y));float ed=(1.-smoothstep(ww*.62,ww,abs(u.x)+(fb(vec2(u.y*14.-t*2.4,float(i)*5.))-.5)*.05))*smoothstep(.50,.26,u.y);float out_=u.y<gy*.25?.7:1.;vec4 f=fire(vec2(.14+.24*float(i)+u.x/(gx*.62)*.15,u.y*1.28),.9);c=c*(1.-f.a*ed*on*.9)+f.rgb*ed*on*out_;}}
 // 젖은 바닥
 if(p.y<-.455){float r=fb(vec2(p.x*9.,p.y*60.+t*.2));c=vec3(.012,.013,.018)+vec3(1.,.34,.07)*(lo(vec2(.5+p.x*.5,.15),5.)*.20)*(.4+r);}
 return c+ember(vec2(p.x+.9,p.y+.5),.004,vec2(.35,.75))*.8;}

// ── 밤의 산불 ── 먼 하늘의 연기, 능선 셋. 불은 둘째 능선을 따라 낮게 타고 나무 몇 그루만 꼭대기까지 오른다
float tree(float x,float y,float s,float k,float H){float m=0.;for(int j=0;j<2;j++){float J=float(j),X=x*s+J*.5,i=floor(X),f=fract(X)-.5,e=h(vec2(i,k+J*9.)),ht=H*(.45+.55*e)*(1.-.25*J)*step(.12,e),v=y/max(ht,1e-3);if(v>1.||ht<=0.)continue;float w=(1.-v)*.40*(.55+.45*(1.-fract(v*5.5+e)))+.018;m=max(m,smoothstep(w,w*.72,abs(f-(h(vec2(i,k+3.+J))-.5)*.22)));}return y<0.?1.:m;}
float rid(float x,float k){return n(vec2(x*1.1+k*7.,k))*.20+n(vec2(x*3.1,k+5.))*.06;}
vec3 wild(vec2 p){p+=M*vec2(.010,.006);float cl=fb(vec2(p.x*1.6+p.y*1.1-t*.06,p.y*2.6-t*.09)),c2=fb(vec2(p.x*3.5+p.y*2.-t*.12,p.y*6.-t*.2));vec3 c=mix(vec3(.34,.085,.022),vec3(.022,.014,.022),smoothstep(-.20,.48,p.y+.16*(cl-.5)));c+=vec3(.55,.15,.03)*pow(cl,2.2)*exp(-max(0.,p.y+.08)*3.2)*(.8+.5*lo(vec2(.5+p.x*.4,.2),5.));c=mix(c,vec3(.055,.036,.036),smoothstep(.45,.8,c2)*.6*smoothstep(-.1,.2,p.y));
 float mid=smoothstep(.02,.20,abs(p.x)),up=.10*(1.-smoothstep(.6,1.2,as2)),ax=max(as2,.9);for(int i=0;i<3;i++){float I=float(i),x=p.x+M.x*(.01+.012*I)+I*3.7,y=(i<1?.01:i<2?-.15:-.40)+(i<2?up:0.)+rid(x,I)-.06;
  if(i<2){float rt=step(0.,p.x),hh=i<1?.15:.37-.08*rt,u=p.y-y+.02;if(u>0.&&u<hh){float act=i<1?smoothstep(.34,.60,n(vec2(x*2.3,3.+t*.04))):mix(.45,1.,mid);float bx=i<1?tri(p.x*3.4/as+.5):1.-rt+(p.x+.03*sin(p.y*9.+t))*1.96/as2*(1.-.12*rt);vec4 f=fire(vec2(bx,u/hh*.92),i<1?.6:1.)*smoothstep(0.,.04,bx)*smoothstep(1.,.96,bx)*smoothstep(hh,hh*.6,u);f*=act;c=c*(1.-f.a*.85)+f.rgb*(i<1?.6:1.);}}
  float de=y-p.y,m=i<1?tree(x,-de,46.,I,.038):i<2?tree(x,-de,20.,I,.085):tree(x,-de,8.5,I,.27*smoothstep(.10,.30,abs(p.x)/max(.5,min(1.,as2))));
  if(m>0.){float glow=exp(-max(0.,de)*(i<1?20.:i<2?9.:7.)),l=lo(vec2(.5+p.x/ax*.55,.14),4.5);vec3 k=vec3(.020,.014,.014)*(1.+I*.2);k+=vec3(1.,.30,.055)*glow*(i>1?.07:.16+.5*l)*(.5+fb(vec2(x*16.,p.y*22.)));k=mix(k,vec3(.42,.11,.03),i<1?.35:i<2?.08:0.);
   if(i==1&&de>0.){float e=smoothstep(.78,.95,n(vec2(x*70.,p.y*90.)))*smoothstep(.45,.7,n(vec2(x*5.,p.y*9.)+t*.05));k+=vec3(1.5,.36,.05)*e*exp(-de*6.)*(.5+.5*sin(t*3.+x*80.));}c=mix(c,k,m);}}
 return c+ember(vec2(p.x+.9,p.y+.5),.014,vec2(.95,.42));}

void main(){vec2 p=vec2((v.x-.5)*as2,v.y-.5);
 // 아지랑이: 불 위쪽에서만 아주 조금
 float heat=lo(v-vec2(0.,.08),4.5);p+=vec2(fb(vec2(p.x*9.,p.y*12.-t*2.6))-.5,0.)*.010*min(1.,heat*1.6);
 vec3 c=sc<.5?room(p,false):sc<1.5?facade(p):sc<2.5?room(p,true):wild(p);
 if(sc<.5||(sc>1.5&&sc<2.5))c+=ember(vec2(p.x+.9,p.y+.5),.006*Z.y+.018*Z.z-.006,vec2(.1,.8))*(.4+.6*max(Z.y,Z.z));
 c+=vec3(1.,.36,.08)*fl*.07;c=1.-exp(-c*1.2);c*=cut;c*=1.-.22*dot(v-.5,v-.5)*2.;o=vec4(c+(h(v*997.+fract(t))-.5)/255.,1.);}` };
  const sh = (ty, s) => { const x = gl.createShader(ty); gl.shaderSource(x, s); gl.compileShader(x); return x; }, VS = sh(gl.VERTEX_SHADER, "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}"), P = {};
  for(const k in SRC){ const p = gl.createProgram(); gl.attachShader(p, VS); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, HEAD + SRC[k])); gl.bindAttribLocation(p, 0, "a"); gl.linkProgram(p); if(!gl.getProgramParameter(p, gl.LINK_STATUS)){ gl.isContextLost() || console.error("V. Fire", k, gl.getProgramInfoLog(p), gl.getShaderInfoLog(gl.getAttachedShaders(p)[1])); return null; } P[k] = {p, u: {}}; }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const tex = (w, h, mip) => { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x, 0); const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); return {x, f, w, h, ok}; };
  const two = (w, h) => { const s = {a: tex(w, h), b: tex(w, h)}; s.flip = () => { [s.a, s.b] = [s.b, s.a]; }; return s; };
  let vel, pre, dye, cur, dv, as = 1, T = 0, it = 10, ev = null, gust = 0, gt = 0, flash = 0; const ptr = {x: 0, y: 0, vx: 0, vy: 0};
  const make = () => { for(const s of [vel, pre, dye]) if(s) for(const q of [s.a, s.b]){ gl.deleteTexture(q.x); gl.deleteFramebuffer(q.f); } for(const q of [cur, dv]) if(q){ gl.deleteTexture(q.x); gl.deleteFramebuffer(q.f); }
    as = innerWidth / innerHeight; const n = as > 1 ? 132 : 164, w = Math.round(n * as), m = as > 1 ? 320 : 410, W = Math.round(m * as); vel = two(w, n); pre = two(w, n); cur = tex(w, n); dv = tex(w, n); dye = two(W, m); return vel.a.ok; };
  const run = (k, to, tx, un = {}, w, h) => { const q = P[k]; gl.useProgram(q.p); gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null); gl.viewport(0, 0, to ? to.w : cv.width, to ? to.h : cv.height);
    const set = (nm, v) => { const l = nm in q.u ? q.u[nm] : (q.u[nm] = gl.getUniformLocation(q.p, nm)); if(l) Array.isArray(v) ? gl[`uniform${v.length}f`](l, ...v) : gl.uniform1f(l, v); };
    set("px", [1 / w, 1 / h]); set("t", T % 600); set("as", as); for(const u in un) set(u, un[u]); let i = 0; for(const nm in tx){ const l = nm in q.u ? q.u[nm] : (q.u[nm] = gl.getUniformLocation(q.p, nm)); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tx[nm].x); gl.uniform1i(l, i++); } gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, R = (a, b) => a + Math.random() * (b - a);
  // ── 장면 ── room 0 · facade 1 · hall 2 · wild 3. 방과 복도는 한 번의 연소 주기가 장면의 길이다(세기 · 간격은 매번 다르다)
  const ORDER = ["room", "facade", "hall", "wild"], ID = { room: 0, facade: 1, hall: 2, wild: 3 }; let sc = "room", st = 0, mx = 0, my = 0, hold = false; const Z = [1, 0, 0, 1];
  // 늘 구획실부터: 가스가 모이는 4초 → 화재 8초
  // 성장기 → ig 천장 가스 착화(롤오버) → fo 플래시오버 → de 배연 시작 → end
  const plan = n => { if (n === "room") { const ig = R(2.3, 2.7), fo = 4, de = 12; return { ig, fo, de, end: de + 3.5, x: .06, k: R(.9, 1.15), cap: 1 }; } if (n === "hall") { const ig = R(3.4, 4.4); return { ig, fo: 1e3, de: ig + R(10, 11.5), end: ig + 15, x: .5, k: R(.9, 1.1), cap: 1 }; } return { ig: 1e3, fo: 1e3, de: 1e3, end: n === "facade" ? 19 : 18, x: .5, k: 1, cap: 0 }; };
  const enter = n => { sc = n; st = 0; ev = plan(n); cv.dataset.scene = n; };
  const step = dt => { T += dt; if (!ev) enter(sc); st += dt; if (st > ev.end && !hold) enter(ORDER[(ORDER.indexOf(sc) + 1) % 4]); const e = st, k = ev.k, full = ss(ev.fo - .1, ev.fo + .7, e) * (1 - ss(ev.de, ev.de + 2, e)), vent = ss(ev.de, ev.de + 2, e), roll = ss(ev.ig, ev.ig + (sc === "hall" ? 4.5 : 2.6), e) * (1 - vent); flash = e < ev.fo ? Math.exp(-((e - ev.fo) ** 2) * 9) : Math.exp(-(e - ev.fo) * 1.3);
    // 연기층: 천장에서 내려왔다가 플래시오버에서 층이 없어지고, 배연되면 걷힌다
    Z[0] = ev.cap ? Math.max(1 - .62 * ss(.5, ev.ig + .4, e), ss(0, 3, e - ev.de)) : 1; Z[1] = roll; Z[2] = full; Z[3] = 1 + .08 * Math.sin(T * 9.1) * Math.sin(T * 5.3);
    if ((gt -= dt) < 0) { gt = R(.5, 2.2); gust = sc === "wild" ? R(.02, .35) : R(-1.2, 1.2); } const a = [vel.a.w, vel.a.h], grow = sc === "room" ? 1 - ss(ev.fo - .6, ev.fo + .3, e) : 0, die = ev.cap ? vent : 0;
    run("curl", cur, { V: vel.a }, {}, ...a); run("vel", vel.b, { V: vel.a, C: cur, D: dye.a }, { dt, P: [ptr.x, ptr.y, ptr.vx, ptr.vy], W: [gust, 0] }, ...a); vel.flip(); ptr.vx = ptr.vy = 0;
    run("div", dv, { V: vel.a }, { op: ev.cap ? .95 - .95 * ss(ev.ig - 2.4, ev.ig - .8, e) * (1 - vent) : .95 }, ...a); for (let i = 0; i < it; i++) { run("pre", pre.b, { Q: pre.a, S: dv }, {}, ...a); pre.flip(); } run("grad", vel.b, { Q: pre.a, V: vel.a }, {}, ...a); vel.flip();
    run("burn", dye.b, { V: vel.a, D: dye.a }, { dt, E: [ev.cap * k * (sc === "room" ? 1.15 : .8) * (1 - ss(ev.fo, ev.fo + 1, e)) * (1 - vent), ss(ev.ig - .2, ev.ig + .3, e), (full * 1.25 + (sc === "wild" ? .40 : sc === "facade" ? .42 : 0)) * k - die * .5, Math.min(1, flash) * k * .7 * ev.cap], K: [ev.x, .9, ss(ev.ig, ev.ig + .2, e) * (1 - ss(ev.ig + .9, ev.ig + 1.4, e)), grow], vent }, dye.a.w, dye.a.h); dye.flip(); };
  const show = () => { const b = gl.TEXTURE_2D; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(b, dye.a.x); gl.texParameteri(b, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.generateMipmap(b); const end = ev?.end ?? 99, cut = hold ? 1 : ss(0, .7, st) * (1 - ss(end - .6, end, st));
    run("show", null, { D: dye.a, V: vel.a, I: img }, { fl: Math.min(1, flash) * (ev?.cap || 0), im: img.ok, sc: ID[sc], st, cut, as2: cv.width / cv.height, Z, M: [mx, my] }, dye.a.w, dye.a.h); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(b, dye.a.x); gl.texParameteri(b, gl.TEXTURE_MIN_FILTER, gl.LINEAR); };
  if (!make()) return null;
  const img = { x: gl.createTexture(), ok: 0 }; gl.bindTexture(gl.TEXTURE_2D, img.x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
  const pic = new Image(); pic.onload = () => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, img.x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pic); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); img.ok = 1; onpic?.(); }; pic.src = "assets/bg/fire-wide.webp";
  const clampV = v => Math.max(-1.6, Math.min(1.6, v));
  return { step, show, make, enter, look: (x, y) => { mx += (x - mx) * .05; my += (y - my) * .05; }, hold: v => { hold = v; }, zero: () => { st = 0; }, state: () => ({ sc, st, ev, Z: [...Z] }), glow: () => Math.min(1, .45 + Z[1] * .3 + Z[2] * .4), ease: () => { it = Math.max(8, it - 4); }, push: (x, y, dx, dy) => { ptr.x = x; ptr.y = y; ptr.vx = clampV(ptr.vx + dx); ptr.vy = clampV(ptr.vy + dy); } };
};

export function start({ again, due, eco, revive, reduce }) {
  const root = document.documentElement; let cv = document.getElementById("fire-bg"), sim; if (!cv) return null;
  let gl = null, pr = null, tex = null, hasImg = 0, imgAR = 1, run = false, lt = 0, cur = "", t0 = performance.now(), q = 1, slow = 0, tx = 0, ty = 0;
  // 유체 계산을 못 하는 기기
  const init = () => { gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" }); if (!gl) return false; const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"], [gl.FRAGMENT_SHADER, FLAME_FS]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(p, o); } gl.bindAttribLocation(p, 0, "a"); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { gl = null; return false; } pr = {}; for (const k of FLAME_KEYS) pr[k] = gl.getUniformLocation(p, k); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([10, 3, 2, 255])); return true; };
  const pick = () => { const f = innerWidth >= innerHeight ? "assets/bg/fire-wide.webp" : "assets/bg/fire-tall.webp"; if (f === cur) return; cur = f; hasImg = 0; const im = new Image(); im.decoding = "async"; im.onload = () => { if (cur !== f || !gl) return; gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); imgAR = im.naturalWidth / im.naturalHeight; hasImg = 1; if (reduce) draw(t0 + 7500); }; im.src = f; };
  const size = () => { const k = Math.min(devicePixelRatio, 1.5) * (sim ? .5 : .62) * q; cv.width = Math.round(innerWidth * k); cv.height = Math.round(innerHeight * k); };
  const draw = now => { const t = (now - t0) / 1000; gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(pr.R, cv.width, cv.height); gl.uniform1f(pr.T, t % 600); gl.uniform1f(pr.K, t % 14); gl.uniform1f(pr.H, hasImg); gl.uniform1f(pr.A, imgAR); gl.uniform1f(pr.V, 0); gl.uniform1i(pr.I, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const on = () => root.dataset.ver === "fire" && root.dataset.sec === "home" && !document.hidden;
  // 기기가 느리면 그림 크기를 줄여 부드러움을 지킨다
  const pace = dt => { slow = dt > 58 ? slow + 1 : Math.max(0, slow - .5); if (slow > 24 && q > .5) { q *= .8; slow = 0; sim?.ease(); size(); } };
  const at = (s, n) => { if (sim) { sim.hold(true); if (n) sim.enter(n); for (let i = 0; i < s * 30; i++) sim.step(1 / 30); sim.show(); } else draw(t0 + s * 1000); };      // 시험용: 장면 n 에서 s 초를 더 계산해 그린다
  const tick = now => { if (!on()) { run = false; return; } again(tick, now); const ec = eco(); if (!due(now)) return; if (lt && now - lt < 500) pace((now - lt) / ec); const d = lt ? Math.min(now - lt, 50 * ec) / 1000 : .03; lt = now; cv._n = (cv._n || 0) + 1; if (sim) { sim.look(tx, ty); if (ec > 1) sim.step(d / 2); sim.step(d / ec); sim.show(); if (cv._n % 3 === 0) root.style.setProperty("--fire", sim.glow().toFixed(2)); } else draw(now); };
  const go = () => { if (!on()) return; if (sim === undefined) { sim = fluid(cv, () => { if (reduce && cv._still && on()) sim.show(); }); if (!sim) { const c = cv.cloneNode(); cv.replaceWith(c); cv = c; revive(cv, back); } else { size(); cv._as = innerWidth / innerHeight; } cv._at = at; cv._sim = sim; }
    if (sim && !cv._warm) { cv._warm = 1; for (let i = 0; i < 26; i++) sim.step(1 / 22); sim.zero(); /* 불씨만 미리 키우고 시계는 0 초부터: 가스 4초를 온전히 보인다 */ }
    if (sim) { if (reduce) { if (!cv._still) { cv._still = 1; at(7.5, "room"); } else sim.show(); } else if (!run) { run = true; lt = 0; requestAnimationFrame(tick); } return; }
    if (!gl) { if (!init()) return; size(); } pick(); if (reduce) { draw(t0 + 7500); return; } if (!run) { run = true; lt = 0; t0 = performance.now(); requestAnimationFrame(tick); } };
  const back = () => { if (sim) { sim = undefined; cv._still = cv._warm = 0; } else if (gl) { gl = null; cur = ""; } go(); }; revive(cv, back);
  // 손끝 · 마우스가 지나가면 불길이 밀린다
  let pp = null; addEventListener("pointermove", e => { tx = e.clientX / innerWidth * 2 - 1; ty = 1 - e.clientY / innerHeight * 2; if (!sim || !run) return; const x = e.clientX / innerWidth, y = 1 - e.clientY / innerHeight; if (pp) sim.push(x, y, (x - pp[0]) * 14, (y - pp[1]) * 14); pp = [x, y]; }, { passive: true });
  new MutationObserver(go).observe(root, { attributes: true, attributeFilter: ["data-ver", "data-sec"] }); document.addEventListener("visibilitychange", go);
  let rz; addEventListener("resize", () => { if (sim) { size(); clearTimeout(rz); rz = setTimeout(() => { if (Math.abs(innerWidth / innerHeight - (cv._as || 0)) > .12) { cv._as = innerWidth / innerHeight; sim.make(); if (reduce) at(7.5, "room"); } else if (reduce) sim.show(); }, 250); return; } if (gl) { size(); pick(); if (reduce) draw(t0 + 7500); } });
  go(); return { state: () => sim?.state() };
}
