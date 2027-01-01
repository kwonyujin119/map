// 그림 결 + 코드로 그리는 구획실 화재 한 주기(14초). 유니버스의 장면 전환 막(V=1, 비치는 곳이 있음)과, 유체 계산을 못 하는 기기의 파이어 배경(V=0)이 함께 쓴다.
// 순서: 연기층이 내려옴(0~2.5초) → 롤오버: 천장에 모인 가스에 불이 붙어 구른다. 아래는 아직 타지 않는다(2.5~4초) → 플래시오버: 바닥까지 한꺼번에 탄다(4~4.7초) → 최성기(~12초) → 걷힘(~14초).
// 번쩍임은 한 주기에 한 번, 0.6초에 걸쳐 오른다.
export const FLAME_KEYS = ["I", "R", "T", "K", "H", "A", "V"];
export const FLAME_FS = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D I;uniform vec2 R;uniform float T,K,H,A,V;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+vec2(3.1,1.7);a*=.5;}return v;}
vec3 ramp(float x){vec3 c=mix(vec3(.03,0.,0.),vec3(.75,.1,.01),smoothstep(0.,.4,x));c=mix(c,vec3(1.,.43,.06),smoothstep(.35,.7,x));return mix(c,vec3(1.,.8,.36),smoothstep(.7,1.,x));}
vec3 im(vec2 u){u.x=1.-abs(mod(u.x,2.)-1.);return texture2D(I,vec2(u.x,1.-clamp(u.y,.004,1.))).rgb;}
vec3 flow(vec2 u,vec2 v,float s,vec2 w){float a=fract(T*s),b=fract(a+.5);vec3 x=im(u+w*(.4+a)-v*a),y=im(u+w*(.4+b)-v*b);return mix(x,y,abs(1.-2.*a));}
void main(){vec2 p=gl_FragCoord.xy/R;float ra=R.x/R.y;vec2 q=vec2(p.x*ra,p.y);
 float off=1.-smoothstep(12.,14.,K),gas=smoothstep(0.,3.2,K)*off,roll=smoothstep(2.3,3.9,K)*off,full=smoothstep(4.,4.7,K)*(1.-smoothstep(11.4,13.6,K)),fd=K-4.6,flash=fd<0.?exp(-fd*fd*9.):exp(-fd*1.3);
 vec2 uv=p;if(ra>A)uv.y=p.y*A/ra;else uv.x=(p.x-.5)*ra/A+.5;
 vec2 w=vec2(fb(q*vec2(4.,3.)-vec2(0.,T*1.3))-.47,fb(q*vec2(5.,4.)-vec2(4.,T*1.7))-.47);vec3 col=vec3(0.);
 // 벽 전체의 불: 플래시오버 뒤에는 바닥까지, 그 전에는 한쪽 구석에서만
 float corner=smoothstep(.34,.0,p.x+w.x*.2)*smoothstep(.62,.0,p.y+w.y*.2)*smoothstep(.4,2.,K)*off,wall=max(full,corner*.8*max(V,0.));if(V<.5)wall=max(wall,.55);
 if(H>.5&&wall>.01){float g=1.+.5*full+.1*sin(T*1.7+p.x*5.);vec3 a=flow(vec2(uv.x,uv.y/g*.88+.12),vec2(0.,.12),.62,w*vec2(.07,.05)),b=flow(vec2(1.18-uv.x*1.12,uv.y/g*1.3*.84+.16),vec2(0.,.16),.83,w.yx*vec2(.09,.06))*.85;col=(1.-(1.-a)*(1.-b))*wall;}
 float hg=(.05+(.14+.3*fb(vec2(q.x*2.1,T*.5)))*max(full,1.-V)+.5*full)*(1.-.35*smoothstep(.3,.0,abs(p.x-.5))),rg=1.-abs(2.*fb(q*vec2(5.,2.6)+w*1.2-vec2(0.,T*1.5))-1.);
 float tg=smoothstep(hg,0.,p.y)*smoothstep(.55,.98,rg)*max(full,1.-V);col+=ramp(tg)*tg*.7;
 // 천장: 연기층이 내려오고 그 밑면을 따라 불길이 구른다
 float d=1.-p.y,ed=p.x+w.x*.3,lay=(.08+.40*gas+.3*full)*(.75+.5*fb(vec2(q.x*1.6+T*.1,T*.16)));
 float sm=smoothstep(lay,lay*.4,d)*gas,cl=fb(vec2(q.x*2.4,d*4.2)+w*1.4+vec2(-T*.22,T*.1));col=mix(col,vec3(.05,.026,.018)+vec3(.34,.1,.02)*cl*cl*(.4+roll),sm*.88);
 float front=1.-smoothstep(roll*1.35-.3,roll*1.35,ed),z=1./(d*2.6+.42);vec2 cu=vec2(q.x*z*1.1-T*.34,d*z*4.+T*.2)+w*1.5;
 float r1=1.-abs(2.*fb(cu)-1.),r2=1.-abs(2.*fb(cu*2.3+vec2(-T*.5,3.))-1.),body=smoothstep(lay*1.25,lay*.15,d+w.y*.16)*front*roll,cf=body*smoothstep(.5,1.05,r1*.72+r2*.34);col+=ramp(cf)*cf;
 if(H>.5){vec3 f=flow(vec2(uv.x*.9-T*.05,d/(.55+.5*roll)*.85+.02),vec2(-.2,-.03),.45,w*vec2(.16,.1));col+=f*body*(.16+.6*cf);}
 float av=smoothstep(.3,.75,fb(q*vec2(2.2,1.6)+w-vec2(0.,T*.8)));col+=ramp(av)*full*(.1+.3*av)+vec3(1.,.36,.06)*flash*(.10+.45*av)*step(.01,roll);
 for(int k=0;k<2;k++){float s=k<1?22.:38.;vec2 g=q*vec2(s,s*.7)+vec2(sin(T*.7+q.y*6.)*.7,-T*(k<1?4.2:6.4));vec2 id=floor(g);float e=h(id+float(k)*17.);vec2 f=fract(g)-.5+vec2(sin(T*2.+e*30.)*.28,0.);col+=vec3(1.,.58,.18)*smoothstep(.13,0.,length(f*vec2(1.,.55)))*step(.96-.03*full,e)*(1.-p.y*.5)*max(roll,1.-V);}
 float lu=dot(col,vec3(.55,.4,.05));col=mix(col,ramp(1.-exp(-lu*1.25))*min(1.,.25+lu*1.6),.72);col=min(col,vec3(1.));col.g=min(col.g,col.r*.74);col.b=min(col.b,col.g*.36);
 // 막일 때: 연기와 불이 있는 곳만 가리고, 최성기에는 전부 가린다
 float al=V<.5?1.:clamp(max(max(sm*.9,smoothstep(.02,.45,lu)),full*1.25-.22*(1.-full)),0.,1.);gl_FragColor=vec4(col*(V<.5?1.:min(1.,al*1.2)),al);}`;
