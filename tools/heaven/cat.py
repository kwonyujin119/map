# 고양이: 걷는 고양이(cat)와 앉은 고양이(cats). 어깨 25cm · 얼굴 폭 9cm · 각막 16.5mm.
# 점 색 = (줄무늬, 흰 털, 털 길이). 눈알의 색 = 눈 중심에서 본 방향(눈동자 · 홍채 · 눈꺼풀은 셰이더가 그린다)
from heaven import *
_mesh=S.mesh
def out(s,*a,**k):   # 털은 법선 쪽으로 자란다: 면을 바깥으로 돌린다
    m=_mesh(s,*a,**k); I=A(m["I"]).reshape(-1,3); P=A(m["P"]).reshape(-1,3); vol=np.einsum("ij,ij->i",P[I[:,0]],np.cross(P[I[:,1]],P[I[:,2]])).sum()
    if vol<0: m["I"]=I[:,::-1].ravel().tolist()
    return m
S.mesh=out
K=dict(fur=0,nose=1,ear=2,whisk=3,eye=9)
def raw(c): return '#%02x%02x%02x'%tuple(int(round((12.92*x if x<=.0031308 else 1.055*x**(1/2.4)-.055)*255)) for x in c)
F='#000000'
def sm(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
_mk=[(0,-.0080),(0,-.0112),(.0003,-.0141),(.0022,-.0163),(.0050,-.0184),(.0082,-.0199),(.0114,-.0206),(.0140,-.0205)]
MOUTH=[tuple(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)) for a,b,c,d in zip(*[[A(x,float) for x in ([_mk[0]]+_mk+[_mk[-1]])[q:q+len(_mk)-1]] for q in range(4)]) for t in(0,.25,.5,.75)]+[_mk[-1]]
def head(m,H,q,bone,nb):
    """머리는 따로 곱게 빚어 몸에 얹는다. H = 머리 가운데, q = 기울기"""
    s=S(.0045)
    s.ell((0,.006,-.010),(.0375,.034,.042),F,0).ell((0,.016,.012),(.028,.022,.024),F,0).ell((0,-.018,-.016),(.032,.026,.034),F,0)
    for k in(1,-1):
        s.ell((k*.0225,-.009,.011),(.0220,.0220,.0235),F,0).ell((k*.0084,-.0142,.0405),(.0116,.0096,.0128),F,0).ell((k*.0180,.0172,.0236),(.0128,.0062,.0076),F,0)
    s.cone((0,.011,.028),(0,-.0045,.0446),.0126,.0068,F,0).ell((0,-.0252,.0350),(.0100,.0068,.0098),F,0)
    def col(v,c):
        x,y,z=np.abs(v[:,0]),v[:,1],v[:,2]
        # 이마의 M 무늬, 뺨 줄, 콧잔등
        st=sm(.1,.75,np.sin(x*520+1.2+3*(y-.03)*40))*sm(.018,.030,y)*sm(-.045,-.005,z); ck=sm(.25,.85,np.sin((y+.4*z)*420+x*60))*sm(.026,.034,x)*sm(.012,-.004,y); bk=sm(.0,.7,np.sin(z*260))*sm(-.012,-.022,z)
        wh=np.clip(sm(-.006,-.016,y)*sm(.0,.02,z)+sm(.011,.004,x+.25*np.maximum(y,0))*sm(.022,.032,z)*sm(.034,.012,y),0,1); wh=np.maximum(wh,sm(-.022,-.032,y)*sm(-.02,.0,z))
        ln=.24+.76*sm(.040,-.004,z); ln=np.where(z>.042,np.maximum(.26,ln*.6),ln); ln=ln*(1-.35*sm(.010,.024,y)*(z>-.01)); ln*=1-.75*np.exp(-(((x-.0190)/.0122)**2+((y-.005)/.0125)**2))*(z>.01); ln=np.where((np.hypot(x,(y+.0062)*1.9)<.0062)&(z>.046),.02,ln); ln=ln+.35*sm(.03,.04,x)*sm(.0,-.02,y)
        # 입선 둘레는 털을 짧게 해서 선이 묻히지 않게 한다
        q=np.c_[x,y]; M=A(MOUTH); d=np.min([np.linalg.norm(q-(a+np.clip(((q-a)@(b-a))/((b-a)@(b-a)),0,1)[:,None]*(b-a)),axis=1) for a,b in zip(M[:-1],M[1:])],0); ln=np.where(z>.03,ln*sm(.0004,.0030,d),ln)
        return np.c_[np.clip(np.maximum(st,np.maximum(ck,bk)),0,1),wh,np.clip(ln,0,1)]
    h=s.mesh(.00215,col,blend=.002,wb=.01); P=A(h['P']).reshape(-1,3); face=P[P[:,2]>.02]; C=A(h['C']).reshape(-1,3); R=A(h['R']); T=lambda p:A([H+0]).repeat(len(p),0)+A(p)@Rm(q).T
    o=len(m['P'])//3; m['P']+=T(P).round(5).ravel().tolist(); m['C']+=C.round(4).ravel().tolist(); m['R']+=R.tolist(); n=len(P)
    # 목 쪽은 목뼈와 나눠 움직인다
    w=sm(-.052,-.018,P[:,2]+.35*(P[:,1]+.02)); m['JI']+=np.tile([bone,nb],(n,1)).ravel().tolist(); m['W']+=np.clip(w,0,1).round(4).tolist(); m['I']+=(A(h['I'])+o).tolist()
    # 코: 콧구멍과 인중까지 따로 곱게
    s=S(.0009); s.ell((0,-.0050,.0512),(.0055,.0019,.0032),F,0).cone((0,-.0052,.0520),(0,-.0086,.0522),.0031,.0014,F,0)
    for k in(1,-1): s.ell((k*.0032,-.0061,.0513),(.0023,.0016,.0027),F,0)
    s.cone((0,-.0080,.0520),(0,-.0105,.0516),.0018,.0009,F,0)
    def hole(g): x=np.abs(g[...,0]); return .0016*np.exp(-(((x-.0039)/.0011)**2+((g[...,1]+.0066)/.0007)**2))+.0008*np.exp(-((x/.0005)**2))*(g[...,1]<-.0062)
    h=s.mesh(.00055,None,hole,blend=.002,wb=.01); P=A(h['P']).reshape(-1,3); x=np.abs(P[:,0]); dk=np.exp(-(((x-.0040)/.0012)**2+((P[:,1]+.0068)/.0007)**2)); add(m,T(P),A(h['I']).reshape(-1,3),'#ffffff',K['nose'],bone); m['C'][-3*len(P):]=np.c_[dk,0*dk,0*dk].round(4).ravel().tolist()
    # 입선: 인중에서 양옆으로 내려가는 가는 선
    for k in(1,-1):
        pts=[]
        for a,b in MOUTH:
            d2=(face[:,0]-k*a)**2+(face[:,1]-b)**2; w=np.exp(-d2/(2*.0011**2)); pts.append(A([k*a,b,(w@face[:,2])/w.sum()+.00035]))
        V,f=tube(pts,[.00036*min(1,.55+i/6,(len(pts)-i)/16) for i in range(len(pts))],5); add(m,T(V),f,'#ffffff',K['nose'],bone); m['C'][-3*len(V):]=np.tile([.62,0,0],(len(V),1)).ravel().tolist()
    # 눈알: 반구를 촘촘한 격자로
    for k in(1,-1):
        c=A([k*.0190,.0050,.0262]);d=A([k*.34,.03,1.]);d/=np.linalg.norm(d);u=np.cross(Y,d);u/=np.linalg.norm(u);v=np.cross(d,u);V=[];D=[]
        nu,nv=40,15
        for i in range(nu):
            for j in range(nv): a=2*np.pi*i/nu;b=j/(nv-1)*1.25; l=A([np.sin(b)*np.cos(a),np.sin(b)*np.sin(a),np.cos(b)]); bul=1+.05*max(0,1-(b/.7)**2); V.append(c+.0118*bul*(l[0]*u+l[1]*v+l[2]*d)); D.append(l*.5+.5)
        f=[[x[0],x[2],x[1]] for x in grid(nu,nv,True)]; add(m,T(V),f,'#ffffff',K['eye'],bone); m['C'][-3*len(V):]=A(D).round(5).ravel().tolist()
    # 귀: 앞으로 살짝 말린 얇은 판. 안쪽은 분홍 살
    for k in(1,-1):
        b0=A([k*.0265,.0265,-.004]);up=A([k*.52,1.,-.05]);up/=np.linalg.norm(up);ac=A([k*.80,-.30,-.42]);ac-=up*(ac@up);ac/=np.linalg.norm(ac);fw=np.cross(ac,up)*k*-1; fw=fw if fw[2]>0 else -fw
        nu,nv=17,15
        for side in(0,1):
            V=[];C=[]
            for i in range(nu):
                for j in range(nv):
                    a=i/(nu-1)*2-1;t=j/(nv-1); wd=.0232*(1-t**1.9)**.85+.0006; curl=(a*a)*.0135*(1-.55*t)-.006*t*t; V.append(b0+up*(.0430*t-.010-.004*a*a*(1-t))+ac*a*wd+fw*(curl-(.0011 if side==0 else 0)*(1-abs(a)**4)))
                    C.append([.25+.5*sm(.6,1,t),0.,.55*(1-.5*t)] if side==0 else [sm(.55,1,abs(a)),0.,.5*max(sm(.62,.95,abs(a)),sm(.86,1,t))])
            f=grid(nu,nv); nrm=np.cross(V[nv]-V[0],V[1]-V[0]); 
            e=np.cross(V[(nu//2+1)*nv+5]-V[(nu//2)*nv+5],V[(nu//2)*nv+6]-V[(nu//2)*nv+5]); front=(e@fw)>0
            if (side==1)!=front: f=[[x[0],x[2],x[1]] for x in f]
            add(m,T(V),f,'#ffffff',K['ear'] if side else K['fur'],bone); m['C'][-3*len(V):]=A(C).round(4).ravel().tolist()
    # 귓속에서 바깥으로 뻗는 흰 잔털
    rt=np.random.default_rng(7)
    for k in(1,-1):
        for i in range(64):
            u=rt.random(); p=A([k*(.0165+.012*u+.002*rt.normal()),.0265+.013*rt.random()*(1-.4*u),.0045-.004*u]); d=A([k*(.15+.75*u)+rt.normal()*.10,1.,.25+.25*rt.random()]); d/=np.linalg.norm(d); L=.008+.010*rt.random(); pts=[p]
            for j in range(3): d=d+A([k*.05,-.02,-.05]); d/=np.linalg.norm(d); pts.append(pts[-1]+d*L/3)
            V,f=tube(pts,[.00022,.00020,.00014,.00004],3); add(m,T(V),f,'#ffffff',K['whisk'],bone)
    # 수염과 눈썹 털
    rg=np.random.default_rng(3)
    for k in(1,-1):
        for r in range(4):
            for c in range(3+(r<3)):
                p=A([k*(.0105+.0022*c),-.0125-.0031*r,.0490-.0035*c-.001*r]); d=A([k*1.,.16-.13*r+rg.normal()*.04,.20-.13*c]);d/=np.linalg.norm(d);L=.052+.012*rg.random()-.006*abs(r-1.4); pts=[p]
                for i in range(6): d=d+A([0,-.045,-.055]);d/=np.linalg.norm(d); pts.append(pts[-1]+d*L/6)
                V,f=tube(pts,[.00036*(1-i/6.5) for i in range(7)],3); add(m,T(V),f,'#ffffff',K['whisk'],bone)
        for c in range(3):
            p=A([k*(.0150+.003*c),.0235,.0285]);d=A([k*(.35+.2*c),1.,.25]);d/=np.linalg.norm(d);pts=[p]
            for i in range(5): d=d+A([k*.05,-.03,-.12]);d/=np.linalg.norm(d);pts.append(pts[-1]+d*.0065)
            V,f=tube(pts,[.00028*(1-i/5.5) for i in range(6)],3); add(m,T(V),f,'#ffffff',K['whisk'],bone)
def coat(v,c,chest,belly):
    x,y,z=np.abs(v[:,0]),v[:,1],v[:,2]; n=noise(v,38); st=sm(.05,.8,np.sin(z*125+2.2*n+y*18))*sm(belly-.01,belly+.05,y); leg=sm(.1,.8,np.sin(y*190+n))*sm(belly+.02,belly-.02,y)*sm(.055,.08,y)
    spine=sm(.016,.004,x)*sm(chest+.06,chest+.09,y); wh=np.clip(sm(.060,.040,y)+sm(belly+.012,belly-.004,y)*sm(.045,.02,x)*(y>.06),0,1); ln=.9-.5*sm(.09,.05,y)
    return np.c_[np.clip(np.maximum(np.maximum(st,leg),spine),0,1),wh,ln]
def paws(s,f,b,fr): 
    s.ell(f+A([0,-.004,.010]),(.0145,.0105,.0190),F,b)
    for j in(-1.5,-.5,.5,1.5): s.ell(f+A([j*.0066,-.006,.0245-abs(j)*.0028]),(.0046,.0070,.0072),F,b)
def walker():
    s=S(.0055);L=four([(.040,.205,.085),(.044,.135,.055),(.036,.060,.085),(.034,.013,.082)],[(.040,.215,-.135),(.050,.135,-.095),(.038,.070,-.170),(.036,.013,-.150)])
    s.ell((0,.205,.080),(.046,.062,.072),F,0).ell((0,.200,-.010),(.050,.056,.100),F,0).ell((0,.208,-.105),(.046,.058,.066),F,0).ell((0,.243,.070),(.024,.022,.050),F,0).ell((0,.190,.125),(.036,.046,.036),F,0)
    for i,(h,k,a,f) in enumerate(L):
        b=1+i*3;fr=i<2; s.cone(h,k,.030 if fr else .040,.019 if fr else .025,F,b,sq=(.75,1,1)).cone(k,a,.0175 if fr else .019,.0120,F,b+1).cone(a,f+A([0,.004,0]),.0125,.0125,F,b+2); paws(s,f,b+2,fr)
    N0=A([0,.235,.130]);H0=A([0,.300,.205]); s.cone(N0,H0+A([0,-.010,-.022]),.044,.034,F,13)
    T=[A(p,float) for p in [(0,.235,-.165),(0,.262,-.225),(0,.318,-.262),(0,.378,-.262),(0,.428,-.236)]]
    for j in range(4): s.cone(T[j],T[j+1],.0150-.0010*j,.0140-.0012*j,F,15+j)
    def col(v,c):
        o=coat(v,c,.20,.155); z=v[:,2];tl=(z<-.18)&(v[:,1]>.23); o[tl,0]=sm(0,.7,np.sin(v[tl,1]*210+z[tl]*120)); o[tl,1]=0; o[tl,2]=1; d=np.clip(1-np.hypot(v[:,0]/.035,(v[:,1]-.185)/.05),0,1)*(z>.13); o[:,1]=np.maximum(o[:,1],sm(0,.35,d)); return o
    m=s.mesh(.0062,col,blend=.008,wb=.022); j=A(m['JI']).reshape(-1,2).astype(int); leg=np.where((j>0)&(j<13),(j-1)//3,-1); W=A(m['W'])
    W[(leg[:,0]>=0)&(leg[:,1]>=0)&(leg[:,0]!=leg[:,1])]=1; m['W']=W.tolist()   # 다른 다리의 뼈가 발끝을 잡아당기지 않게 한다
    head(m,H0,ID,14,13); J=[N0,H0]
    def ex(a,tw):
        def f(t,r,b): return chain(J,[qrot(X,.05*a*sn(2*t)),qm(qrot(X,-.05*a*sn(2*t)+.02),qrot(Y,(.10 if a>.5 else .45)*sn(t)))],r,b)+chain(T[:4],[qm(qrot(Y,tw*sn(t,-.1*j)),qrot(X,.05*sn(t,.3-.12*j))) for j in range(4)],r,b)
        return f
    m['clips']={'walk':dict(dur=.74,len=.46,fr=gait(L,.46*.62,.034,.62,PH,[1.1,1.1,.8,.8],28,.004,ex(1,.16)))}
    m['clips']['idle']=dict(dur=6,len=0,fr=[[rel(A([0,0,0]),[0,.0012*sn(3*n/32),0],ID)]+[rel(p,p,ID) for l in L for p in l[:3]]+ex(.2,.30)(n/32,ID,A([0,0,0.])) for n in range(32)]); return m
def sitter():
    s=S(.012); s.ell((0,.085,-.070),(.072,.080,.080),F,0).ell((0,.150,-.030),(.056,.085,.066),F,0).ell((0,.205,.010),(.047,.062,.052),F,0).ell((0,.195,.040),(.036,.052,.026),F,0)
    for k in(1,-1):
        s.ell((k*.062,.065,-.045),(.032,.055,.062),F,0).cone((k*.066,.030,-.040),(k*.060,.016,.030),.022,.015,F,0); paws(s,A([k*.058,.013,.034]),0,0)
        s.cone((k*.036,.195,.030),(k*.033,.095,.050),.026,.0165,F,0).cone((k*.033,.095,.050),(k*.026,.018,.062),.0155,.0135,F,0); paws(s,A([k*.025,.013,.066]),0,1)
    N0=A([0,.240,.020]);H0=A([0,.318,.055]); s.cone(N0,H0+A([0,-.014,-.014]),.046,.036,F,1,sq=(1,1,.95))
    T=[A(p,float) for p in [(0,.020,-.140),(.070,.017,-.150),(.122,.016,-.100),(.128,.016,-.030),(.104,.016,.040),(.062,.016,.086)]]
    for j in range(5): s.cone(T[j],T[j+1],.0155-.0008*j,.0147-.0010*j,F,3+min(j,3))
    def col(v,c):
        o=coat(v,c,.24,.10); x,y,z=v.T; tl=(y<.036)&((np.abs(x)>.088)|(z<-.13)|((z>.075)&(x>.045))); ang_=np.arctan2(z+.03,x); o[tl,0]=sm(0,.7,np.sin(ang_[tl]*16)); o[tl,1]=0; o[tl,2]=1; d=np.clip(1-np.hypot(x/.042,(y-.215)/.085),0,1)*(z>.028); o[:,1]=np.maximum(o[:,1],sm(0,.3,d)); return o
    m=s.mesh(.0066,col,blend=.008,wb=.022); head(m,H0,ID,2,1)
    def f(t): return [rel(A([0,0,0]),[0,0,0],ID)]+chain([N0,H0],[qm(qrot(X,.015*sn(3*t)),qrot(Y,.22*sn(t))),qm(qm(qrot(X,-.04+.06*sn(2*t,.2)),qrot(Y,.38*sn(t,-.04))),qrot(Z,.10*sn(t,.3)))],ID,A([0,0,0.]))+chain(T[1:5],[qrot(Y,.02*sn(2*t)),qrot(Y,.06*sn(2*t,-.1)),qrot(Y,-.16*(.5+.5*sn(2*t,-.2))),qrot(Y,-.38*(.5+.5*sn(2*t,-.3)))],ID,A([0,0,0.]))
    # 얼굴 가까이 찍을 때: 카메라를 보며 고개를 조금 갸웃한다
    def g(t): return [rel(A([0,0,0]),[0,0,0],ID)]+chain([N0,H0],[qrot(X,.012*sn(2*t)),qm(qm(qrot(X,.02*sn(t,.1)),qrot(Y,.10*sn(t))),qrot(Z,.13*sn(t,.15)))],ID,A([0,0,0.]))+f(t)[3:]
    m['clips']={'idle':dict(dur=8,len=0,fr=[f(n/32) for n in range(32)]),'face':dict(dur=5,len=0,fr=[g(n/24) for n in range(24)])}; return m
if __name__=='__main__':
    for n,fn in dict(cat=walker,cats=sitter).items():
        m=fn(); json.dump(m,open(f'raw/{n}.json','w')); P=A(m['P']).reshape(-1,3); print(n,len(P),'점',len(m['I'])//3,'면',P.min(0).round(3),P.max(0).round(3),flush=True)
