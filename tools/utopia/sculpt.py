# 동물 · 로봇 · 탈것: 거리장(SDF)을 부드럽게 이어 빚고, 뼈대와 걸음걸이를 붙여 낸다
import numpy as np, json, sys
from skimage.measure import marching_cubes
A=np.array
def hexc(h): v=A([int(h[i:i+2],16) for i in (1,3,5)])/255; return np.where(v<=.04045,v/12.92,((v+.055)/1.055)**2.4)
def qrot(ax,a): ax=A(ax,float); ax/=np.linalg.norm(ax); return np.r_[ax*np.sin(a/2),np.cos(a/2)]
def qm(a,b): x1,y1,z1,w1=a; x2,y2,z2,w2=b; return A([w1*x2+x1*w2+y1*z2-z1*y2,w1*y2-x1*z2+y1*w2+z1*x2,w1*z2+x1*y2-y1*x2+z1*w2,w1*w2-x1*x2-y1*y2-z1*z2])
def qv(q,v): u=A(q[:3]); v=A(v,float); return v+2*np.cross(u,np.cross(u,v)+q[3]*v)
def Rm(q): return np.stack([qv(q,e) for e in np.eye(3)],1)
ID=A([0,0,0,1.])
class S:
    def __init__(s,k=.04): s.p=[]; s.k=k
    def cone(s,a,b,ra,rb,c,bone,cls=0,sq=(1,1,1),hard=0): s.p.append(('c',A(a,float),A(b,float),ra,rb,hexc(c),bone,cls,A(sq,float),hard)); return s
    def ell(s,c0,r,c,bone,cls=0,q=ID,hard=0): s.p.append(('e',A(c0,float),A(r,float),Rm(q),0,hexc(c),bone,cls,None,hard)); return s
    def box(s,c0,h,rd,c,bone,cls=0,q=ID,hard=1): s.p.append(('b',A(c0,float),A(h,float),Rm(q),rd,hexc(c),bone,cls,None,hard)); return s
    def tor(s,c0,R,r,c,bone,cls=0,q=ID,hard=1): s.p.append(('t',A(c0,float),R,Rm(q),r,hexc(c),bone,cls,None,hard)); return s
    def d(s,X):
        D=[]
        for t in s.p:
            if t[0]=='c':
                a,b,ra,rb,sq=t[1],t[2],t[3],t[4],t[8]; P=(X-a)/sq; B=(b-a)/sq; h=np.clip((P@B)/max(B@B,1e-9),0,1); D.append((np.linalg.norm(P-h[...,None]*B,axis=-1)-(ra+(rb-ra)*h))*sq.min())
            elif t[0]=='e': P=(X-t[1])@t[3]; k0=np.linalg.norm(P/t[2],axis=-1); k1=np.linalg.norm(P/t[2]**2,axis=-1); D.append(k0*(k0-1)/np.maximum(k1,1e-6))
            elif t[0]=='b': P=np.abs((X-t[1])@t[3])-t[2]+t[4]; D.append(np.linalg.norm(np.maximum(P,0),axis=-1)+np.minimum(P.max(-1),0)-t[4])
            else: P=(X-t[1])@t[3]; D.append(np.hypot(np.hypot(P[...,0],P[...,2])-t[2],P[...,1])-t[4])
        return np.stack(D,0)
    def field(s,X):
        D=s.d(X); hard=A([t[9] for t in s.p],bool); o=np.full(X.shape[:-1],1e3)
        if (~hard).any(): E=D[~hard]; m=E.min(0); o=m-s.k*np.log(np.exp(-np.clip((E-m)/s.k,0,40)).sum(0))
        if hard.any(): o=np.minimum(o,D[hard].min(0))
        return o
    def mesh(s,step,colf=None,disp=None,blend=.02,wb=.05):
        lo=[];hi=[]
        for t in s.p:
            if t[0]=='c': r=max(t[3],t[4])*t[8].max(); lo.append(np.minimum(t[1],t[2])-r); hi.append(np.maximum(t[1],t[2])+r)
            elif t[0]=='t': lo.append(t[1]-t[2]-t[4]); hi.append(t[1]+t[2]+t[4])
            else: e=np.abs(t[3])@t[2]; lo.append(t[1]-e); hi.append(t[1]+e)
        lo=np.min(lo,0)-3*step-s.k; hi=np.max(hi,0)+3*step+s.k; ax=[np.arange(lo[i],hi[i]+step,step) for i in range(3)]; V=np.empty([len(a) for a in ax],np.float32)
        for i in range(0,len(ax[0]),12): G=np.stack(np.meshgrid(ax[0][i:i+12],ax[1],ax[2],indexing='ij'),-1); F=s.field(G); V[i:i+12]=F+(disp(G) if disp else 0)
        v,f,_,_=marching_cubes(V,0,spacing=(step,)*3); v=v+lo; f=f[:,::-1]
        D=s.d(v); m=D.min(0); w=np.exp(-np.clip((D-m)/blend,0,60)); w/=w.sum(0); near=D.argmin(0); cl=A([t[7] for t in s.p])[near]; hard=A([t[9] for t in s.p],bool)[near]
        C=w.T@A([t[5] for t in s.p]); C[hard]=A([t[5] for t in s.p])[near][hard]
        if colf: C=colf(v,C)
        nb=max(t[6] for t in s.p)+1; W=np.zeros((len(v),nb)); ww=np.exp(-np.clip((D-m)/wb,0,60)); ww[:,hard]=0; ww[near[hard],np.where(hard)[0]]=1
        for i,t in enumerate(s.p): W[:,t[6]]=np.maximum(W[:,t[6]],ww[i])
        o=np.argsort(-W,1)[:,:2]; a=W[np.arange(len(v)),o[:,0]]; b=W[np.arange(len(v)),o[:,1]] if nb>1 else a*0
        if nb==1: o=np.c_[o,o]
        return dict(P=v.round(5).ravel().tolist(),C=C.round(4).ravel().tolist(),R=cl.tolist(),JI=o.ravel().tolist(),W=(a/(a+b)).round(4).tolist(),I=f.ravel().tolist())
OUT={}
def rel(rest,pos,q): return [*map(float,np.r_[q,A(pos)-qv(q,rest)])]     # 뼈의 기본 자리 → 지금 자리
# ── 네발 걸음: 디딘 발은 땅에 붙어 뒤로 밀리고, 든 발은 접혀 앞으로 나간다 ──
def swing(u,duty):
    if u<duty: k=u/duty; return .5-k,0,0
    k=(u-duty)/(1-duty); e=k*k*(3-2*k); return -.5+e,np.sin(np.pi*k)**1.2,np.sin(np.pi*k)
def ik(h,a,l1,l2,sgn):
    d=a-h; L=min(np.linalg.norm(d),(l1+l2)*.9995); c=np.clip((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1); th=np.arctan2(d[2],-d[1])+sgn*np.arccos(c); return h+A([0,-np.cos(th)*l1,np.sin(th)*l1])
ang=lambda a,b: np.arctan2((b-a)[2],-(b-a)[1])
def gait(legs,stride,lift,duty,phase,flex,N,bob,extra,order=None):
    fr=[]
    for n in range(N):
        t=n/N; y=bob*np.cos(4*np.pi*t); roll=qrot([0,0,1],bob*1.1*np.sin(2*np.pi*t)); body=[0,y,0]; B=[]; root=(roll,A(body)); B.append([*map(float,np.r_[roll,body])])
        for i,(h,k,a,f) in enumerate(legs):
            dz,ly,fl=swing((t+phase[i])%1,duty); F=f+A([0,ly*lift,dz*stride]); H=qv(roll,h)+body; st=-dz*stride/(h[1]-f[1]); ma=st*.55*(1 if fl==0 else 1-fl)-(-1 if flex[i]<0 else 1)*abs(flex[i])*fl
            qf=qrot([1,0,0],-ma); K0=F+qv(qf,a-f); l1=np.linalg.norm((k-h)[1:]); l2=np.linalg.norm((a-k)[1:]); sg=1 if ang(h,k)>ang(h,a) else -1; Kn=ik(H,K0,l1,l2,sg); Kn[0]=k[0]; d1=ang(H,Kn)-ang(h,k); d2=ang(Kn,K0)-ang(k,a)
            # 닿지 않으면 발목을 뼈 길이에 맞춘다
            A2=Kn+A([0,-np.cos(ang(Kn,K0))*l2,np.sin(ang(Kn,K0))*l2]); A2[0]=a[0]
            B+= [rel(h,H,qrot([1,0,0],-d1)),rel(k,Kn,qrot([1,0,0],-d2)),rel(a,A2,qf)]
        fr.append(B+extra(t,roll,A(body,float)))
    return fr
def chain(js,qs,roll,body):   # 목 · 코 · 꼬리처럼 이어진 뼈
    o=[];q=roll;p=qv(roll,js[0])+body
    for i,j in enumerate(js):
        if i: p=p+qv(q,j-js[i-1])
        q=qm(q,qs[i]); o.append(rel(j,p,q))
    return o
X=[1,0,0];Y=[0,1,0];Z=[0,0,1]; sn=lambda t,p=0: np.sin(2*np.pi*(t+p))
def legpair(F,Hh): return [A(p,float)*A([s,1,1]) for s in(1,-1) for p in F],[A(p,float)*A([s,1,1]) for s in(1,-1) for p in Hh]
def four(F,Hh): f=[[A(p,float)*A([s,1,1]) for p in F] for s in(1,-1)]; h=[[A(p,float)*A([s,1,1]) for p in Hh] for s in(1,-1)]; return [f[0],f[1],h[0],h[1]]
PH=[.25,.75,.0,.5]
def noise(v,f): return np.sin(v[...,0]*f+1.3*np.sin(v[...,1]*f*1.3))*np.sin(v[...,1]*f*1.1+1.7*np.sin(v[...,2]*f*.9))*np.sin(v[...,2]*f*1.2+1.1*np.sin(v[...,0]*f*1.1))
# 사슴(꽃사슴 어깨 0.95m)
def deer(ant):
    br='#7d5233';lg='#6b4a32';cr='#cdb594';s=S(.022); L=four([(.085,.70,.34),(.083,.50,.29),(.075,.28,.325),(.075,.075,.325)],[(.085,.72,-.36),(.098,.52,-.23),(.083,.335,-.445),(.083,.075,-.41)])
    s.ell((0,.735,.27),(.135,.19,.27),br,0).ell((0,.72,-.02),(.135,.16,.33),br,0).ell((0,.77,-.33),(.13,.165,.23),br,0).ell((0,.84,.30),(.07,.1,.2),br,0)
    for i,(h,k,a,f) in enumerate(L):
        b=1+i*3; fr=i<2; s.cone(h,k,.092 if fr else .115,.045 if fr else .06,br,b,sq=(.62,1,1)).cone(k,a,.041 if fr else .046,.021 if fr else .023,lg,b+1).ell(a,(.022,.03,.026),lg,b+2).cone(a,f,.018,.0155,lg,b+2).cone(f,f+A([0,-.035,.02]),.0175,.017,lg,b+2).cone(f+A([0,-.045,.025]),f+A([0,-.062,.04]),.019,.021,'#231b16',b+2,4,hard=1)
    N0,N1,H0=A([0,.82,.42]),A([0,1.02,.57]),A([0,1.19,.66]); s.cone(N0,N1,.115,.078,br,13,sq=(.72,1,1)).cone(N1,H0,.078,.058,br,14,sq=(.8,1,1)).ell((0,1.235,.70),(.052,.062,.085),br,15).cone((0,1.225,.76),(0,1.185,.885),.042,.026,'#8a6142',15).ell((0,1.18,.905),(.02,.017,.014),'#1a1412',15,4)
    for q in(1,-1):
        s.ell((q*.105,1.29,.64),(.062,.03,.014),'#94694a',15,q=qm(qrot(Z,q*.55),qrot(Y,-q*.3))).ell((q*.045,1.245,.745),(.011,.013,.014),'#0d0a08',15,4,hard=1)
        if ant:
            a='#a58d6c'; s.cone((q*.03,1.29,.66),(q*.11,1.43,.60),.013,.011,a,15).cone((q*.11,1.43,.60),(q*.17,1.62,.64),.011,.0085,a,15).cone((q*.05,1.33,.65),(q*.07,1.43,.75),.009,.006,a,15).cone((q*.13,1.49,.61),(q*.15,1.6,.73),.009,.006,a,15).cone((q*.17,1.62,.64),(q*.15,1.72,.70),.0085,.005,a,15)
    s.cone((0,.84,-.53),(0,.70,-.60),.034,.022,'#5a3c28',16,sq=(.8,1,1))
    def col(v,c):
        y=v[:,1];bel=np.clip((.655-y)/.06,0,1)*(np.abs(v[:,2])<.5)*(y>.52); c=c*(1-bel[:,None]*.75)+hexc(cr)*bel[:,None]*.75
        ru=np.exp(-((v[:,2]+.55)**2+(y-.72)**2)/.006)[:,None]; c=c*(1-ru*.8)+hexc('#e6dccb')*ru*.8
        bk=np.clip((y-.86)/.06,0,1)*(v[:,2]<.35)*(v[:,2]>-.55); c=c*(1-.35*bk[:,None])
        sp=(noise(v*A([1,1.2,1]),62)>.42)*(y>.68)*(y<.87)*(np.abs(v[:,2])<.48); c=np.where(sp[:,None],c*.45+hexc('#e9dcc6')*.55,c); return c*(1+.10*noise(v,40))[:,None]
    m=s.mesh(.0095,col,blend=.02,wb=.045)
    J=[N0,N1,H0];TL=A([0,.84,-.53])
    ex=lambda t,r,b: chain(J,[qrot(X,.04*sn(2*t)),qrot(X,-.05*sn(2*t,.1)),qrot(X,.05*sn(2*t,.2))],r,b)+chain([TL],[qrot(Y,.2*sn(t))],r,b)
    def graze(t,r,b): # 풀을 뜯다가 고개를 들어 살핀다
        g=1/(1+np.exp(-12*(np.cos(2*np.pi*t)+.25))); w=.05*sn(t*6)*g; return chain(J,[qrot(X,1.15*g),qm(qrot(X,.75*g+w),qrot(Y,.5*(1-g)*sn(t,.25))),qrot(X,-.35*g+w)],r,b)+chain([TL],[qrot(Y,.5*sn(t*5)*(1-g))],r,b)
    st=lambda N,e:[[rel(A([0,0,0]),[0,0,0],ID)]+[rel(p,p,ID) for l in L for p in l[:3]]+e(n/N,ID,A([0,0,0.])) for n in range(N)]
    m['clips']={'walk':dict(dur=1.15,len=.95,fr=gait(L,.95*.66,.10,.66,PH,[1.0,1.0,.75,.75],24,.012,ex)),'idle':dict(dur=9,fr=st(32,graze))}; return m
def elephant():
    c='#786f67';s=S(.07);L=four([(.36,1.5,.80),(.36,.98,.74),(.35,.5,.80),(.35,.13,.82)],[(.34,1.45,-.86),(.36,.95,-.70),(.34,.48,-.92),(.34,.13,-.88)])
    s.ell((0,1.74,.58),(.52,.66,.66),c,0).ell((0,1.66,-.1),(.60,.66,.92),c,0).ell((0,1.72,-.72),(.52,.68,.60),c,0).ell((0,2.12,-.05),(.26,.26,.72),c,0)
    for i,(h,k,a,f) in enumerate(L):
        b=1+i*3;fr=i<2; s.cone(h,k,.30 if fr else .36,.20 if fr else .23,c,b,sq=(.8,1,1)).cone(k,a,.19 if fr else .2,.155,c,b+1).cone(a,f+A([0,.02,0]),.15,.17,c,b+2).cone(f,f+A([0,-.06,.02]),.172,.178,'#6b625a',b+2)
        for j in(-1,0,1): s.ell(f+A([j*.085,-.085,.165-abs(j)*.03]),(.036,.034,.022),'#b9ac98',b+2,hard=1)
    N0=A([0,1.95,1.12]);T=[A(p,float) for p in [(0,2.0,1.93),(0,1.58,2.14),(0,1.12,2.20),(0,.68,2.13)]]
    s.cone(N0,(0,2.2,1.5),.46,.40,c,13,sq=(.85,1,1)).ell((0,2.42,1.58),(.36,.40,.36),c,13).ell((.14,2.66,1.58),(.19,.17,.22),c,13).ell((-.14,2.66,1.58),(.19,.17,.22),c,13).ell((0,2.12,1.72),(.31,.33,.30),c,13).cone((0,1.84,1.60),(0,1.66,1.82),.15,.09,c,13)
    R=[.235,.17,.13,.10,.072]; E=A([0,.36,2.25])
    for j in range(4): s.cone(T[j],T[j+1] if j<3 else E,R[j],R[j+1],c,14+j)
    s.cone(E,(0,.27,2.37),.07,.055,'#84786f',17)
    for q in(1,-1):
        s.ell((q*.56,2.18,1.30),(.045,.44,.30),'#857a71',18 if q>0 else 19,q=qm(qrot(Y,-q*.5),qrot(Z,q*.12))).ell((q*.60,1.84,1.27),(.04,.24,.18),'#90827a',18 if q>0 else 19,q=qrot(Y,-q*.5)).ell((q*.315,2.28,1.80),(.03,.035,.035),'#14100d',13,4,hard=1).cone((q*.17,1.80,1.86),(q*.24,1.50,2.18),.055,.045,'#d9cfb6',13,1,hard=1).cone((q*.24,1.50,2.18),(q*.25,1.42,2.50),.045,.018,'#e0d7c0',13,1,hard=1)
    s.cone((0,1.9,-1.36),(0,1.05,-1.50),.055,.028,c,20).ell((0,.95,-1.51),(.035,.13,.035),'#2c2622',20)
    def disp(g): return .005*noise(g,7)
    def col(v,cc): n=noise(v,7);w=np.sin(v[:,1]*46+3*noise(v,2.5)); pk=np.exp(-((v[:,2]-2.0)**2/.06+(v[:,1]-1.9)**2/.12))*(v[:,2]>1.7); cc=cc*(1+.10*n+.07*w)[:,None]; cc=cc*(1-.25*pk[:,None])+hexc('#a98577')*.25*pk[:,None]; du=np.clip((.7-v[:,1])/.7,0,1)[:,None]; return cc*(1-.3*du)+hexc('#8a7558')*.3*du
    m=s.mesh(.028,col,disp,blend=.05,wb=.13); EA=[A([q*.36,2.25,1.42]) for q in(1,-1)];TL=A([0,1.9,-1.36])
    def ex(t,r,b):
        hq=qrot(X,.03*sn(2*t)); hd=chain([N0,T[0],T[1],T[2],T[3]],[hq]+[qm(qrot(X,.05*sn(t,-.08*j)-.02*j),qrot(Z,.05*sn(t,-.1*j))) for j in range(4)],r,b); q=qm(r,hq); e=[rel(p,qv(q,p-N0)+qv(r,N0)+b,qm(q,qrot(Y,-sg*(.22+.25*sn(t*2,.15*sg))))) for p,sg in zip(EA,(1,-1))]; return hd+e+chain([TL],[qrot(Z,.22*sn(t))],r,b)
    st=[[rel(A([0,0,0]),[0,0,0],ID)]+[rel(p,p,ID) for l in L for p in l[:3]]+ex(n/32,ID,A([0,0,0.])) for n in range(32)]
    m['clips']={'walk':dict(dur=2.3,len=1.9,fr=gait(L,1.9*.72,.16,.72,PH,[.34,.34,.26,.26],32,.02,ex)),'idle':dict(dur=6,fr=st)}; return m
def dog():
    c='#ffffff';s=S(.016);L=four([(.062,.42,.19),(.062,.285,.155),(.055,.135,.175),(.055,.045,.175)],[(.06,.43,-.19),(.066,.29,-.11),(.056,.165,-.235),(.056,.045,-.215)])
    s.ell((0,.415,.15),(.083,.122,.155),c,0,1).ell((0,.43,-.03),(.073,.09,.17),c,0,1).ell((0,.44,-.17),(.072,.092,.115),c,0,1)
    for i,(h,k,a,f) in enumerate(L): b=1+i*3;fr=i<2; s.cone(h,k,.06 if fr else .072,.032 if fr else .042,c,b,1,sq=(.62,1,1)).cone(k,a,.029,.019,c,b+1,1).cone(a,f,.018,.0165,c,b+2,1).cone(f+A([0,-.02,0]),f+A([0,-.024,.03]),.02,.019,c,b+2,1)
    N0,H0=A([0,.50,.25]),A([0,.615,.345]); s.cone(N0,H0,.072,.054,c,13,1,sq=(.85,1,1)).ell((0,.655,.375),(.057,.056,.066),c,14,1).cone((0,.64,.43),(0,.625,.515),.034,.024,c,14,1).ell((0,.638,.54),(.014,.012,.01),'#0d0b0a',14,4,hard=1)
    for q in(1,-1): s.ell((q*.056,.66,.355),(.014,.05,.03),'#c9a98a',14,1,q=qrot(Z,q*.3)).ell((q*.028,.672,.43),(.008,.009,.008),'#0a0807',14,4,hard=1)
    s.cone((0,.50,-.26),(0,.60,-.38),.022,.016,c,15,1).cone((0,.60,-.38),(0,.70,-.39),.016,.009,c,15,1)
    def col(v,cc): u=np.clip((.37-v[:,1])/.06,0,1)[:,None]*(v[:,1]>.3)[:,None]; return cc*(1-.0*u)*(1+.12*noise(v,55))[:,None]
    m=s.mesh(.007,col,blend=.012,wb=.03);TL=A([0,.50,-.26])
    ex=lambda t,r,b: chain([N0,H0],[qrot(X,.06*sn(2*t)),qm(qrot(X,-.05*sn(2*t)),qrot(Y,.15*sn(t)))],r,b)+chain([TL],[qrot(Y,.55*sn(3*t))],r,b)
    m['clips']={'walk':dict(dur=.62,len=.72,fr=gait(L,.72*.55,.07,.55,[0,.5,.55,.05],[1.1,1.1,.8,.8],20,.008,ex))}; return m
def dogbot(): # 네발 순찰 로봇: 스팟 비율(길이 1.1m · 걷는 높이 0.61m)
    w='#c9cdd0';k='#23272c';g='#4a5058';s=S(.006);L=four([(.16,.56,.34),(.16,.29,.20),(.16,.10,.31),(.16,.045,.345)],[(.16,.56,-.34),(.16,.29,-.48),(.16,.10,-.37),(.16,.045,-.335)])
    s.box((0,.57,0),(.11,.075,.50),.05,w,0,5).box((0,.648,0),(.075,.012,.36),.01,k,0,4).box((0,.545,0),(.114,.018,.44),.012,k,0,4).box((0,.57,.49),(.088,.058,.05),.04,k,0,6).ell((0,.585,.538),(.05,.012,.012),'#bff3ff',0,7,hard=1).box((0,.70,.1),(.05,.035,.07),.02,w,0,5).ell((0,.735,.1),(.028,.02,.028),k,0,6,hard=1)
    for i,(h,kn,a,f) in enumerate(L):
        b=1+i*3;q=1 if i%2==0 else -1; s.cone(h-A([q*.06,0,0]),h+A([q*.012,0,0]),.056,.056,k,0,6,hard=1).cone(h,h+(kn-h)*.97,.052,.036,w,b,5,sq=(.72,1,1),hard=1).cone(kn-A([.028,0,0]),kn+A([.028,0,0]),.033,.033,k,b,6,hard=1).cone(kn,a,.022,.017,g,b+1,6,hard=1).cone(a,f,.017,.016,g,b+2,6,hard=1).ell(f+A([0,-.017,0]),(.026,.028,.03),'#15171a',b+2,4,hard=1)
    m=s.mesh(.0085); m['clips']={'walk':dict(dur=.72,len=.72,fr=gait(L,.72*.55,.08,.55,[0,.5,.5,0],[.1,.1,.1,.1],20,.006,lambda t,r,b:[])),'run':dict(dur=.3,len=2.1,fr=gait(L,.66,.15,.36,[0,.5,.5,0],[.25,.25,.25,.25],20,.022,lambda t,r,b:[])),'idle':dict(dur=2.4,len=0,fr=gait(L,.0001,0,.99,[0,0,0,0],[.1,.1,.1,.1],8,.006,lambda t,r,b:[]))}; return m
def carrier(): # 정원 로봇: 화분을 싣고 다니는 큰 네발 운반 로봇(어깨 1.5m)
    w='#c4c8c6';k='#272c30';g='#555c62';t='#7f8f86';s=S(.02);L=four([(.5,1.35,.72),(.52,.78,.48),(.52,.26,.70),(.52,.12,.76)],[(.5,1.35,-.72),(.52,.78,-.96),(.52,.26,-.74),(.52,.12,-.68)])
    s.box((0,1.38,0),(.36,.17,1.02),.12,w,0,5).box((0,1.30,0),(.375,.05,.92),.03,k,0,4).box((0,1.40,1.04),(.24,.12,.10),.08,k,0,6).ell((0,1.44,1.14),(.13,.022,.02),'#bff3ff',0,7,hard=1).box((0,1.66,-.12),(.40,.16,.68),.05,'#6d5a49',0,4).box((0,1.80,-.12),(.35,.03,.63),.02,'#2e241b',0,4)
    for i,(h,kn,a,f) in enumerate(L):
        b=1+i*3;q=1 if i%2==0 else -1; s.cone(h-A([q*.22,0,0]),h+A([q*.03,0,0]),.15,.15,k,0,6,hard=1).cone(h,kn,.135,.085,w,b,5,sq=(.7,1,1),hard=1).cone(kn-A([.07,0,0]),kn+A([.07,0,0]),.085,.085,k,b,6,hard=1).cone(kn,a,.06,.045,g,b+1,6,hard=1).cone(a,f,.045,.045,g,b+2,6,hard=1).ell(f+A([0,-.045,.01]),(.085,.075,.11),'#15171a',b+2,4,hard=1)
    m=s.mesh(.024); m['clips']={'walk':dict(dur=1.5,len=1.5,fr=gait(L,1.5*.62,.16,.62,PH,[.1,.1,.1,.1],24,.012,lambda t,r,b:[])),'run':dict(dur=.7,len=4.6,fr=gait(L,1.25,.30,.40,[0,.5,.5,0],[.25,.25,.25,.25],24,.04,lambda t,r,b:[]))}; return m
def android(v): # 사람 뼈대를 그대로 쓰는 로봇: 걸음은 사람의 보행 기록을 따른다
    J={j[0]:A(j[1:]) for j in json.load(open('ppl.json'))['m1']['joints']};nm=[j[0] for j in json.load(open('ppl.json'))['m1']['joints']];b=lambda n:nm.index(n)
    w,f,k=[('#c8ccce','#6f777d','#202429'),('#b9b2a6','#4c4a48','#1d1c1c')][v]; s=S(.012); hp,sp,ch,nk,hd=[J[n] for n in('Hips','Spine1','Spine2','Neck','Head')]
    sh=J['LeftArm'][1]; y=sh-.10; cz=(ch[2]+nk[2])/2; s.ell((0,y,cz+.012),(.158,.150,.108),w,b('Spine2'),5).ell((0,sh-.005,cz-.005),(.15,.062,.078),w,b('Spine2'),5).ell((0,(y+hp[1])/2+.01,(cz+hp[2])/2+.008),(.112,.16,.084),f,b('Spine1'),4).ell((0,hp[1]-.005,hp[2]+.005),(.138,.085,.092),w,b('Hips'),5).cone(A([0,sh-.01,cz-.01]),hd+A([0,.03,.0]),.05,.041,k,b('Neck'),4)
    H=hd+A([0,.105,.025]); s.ell(H,(.073,.112,.092),w,b('Head'),5).ell(H+A([0,-.004,.036]),(.066,.082,.080),'#0c0f13',b('Head'),6,hard=1)
    for q in(1,-1): s.ell(H+A([q*.072,.0,-.005]),(.008,.022,.022),f,b('Head'),6,hard=1)
    s.ell((0,y+.05,cz+.113),(.013,.013,.006),'#a8f0ff',b('Spine2'),7,hard=1)
    for q,Sd in((1,'Left'),(-1,'Right')):
        a,e,h=J[Sd+'Arm'],J[Sd+'ForeArm'],J[Sd+'Hand'];d=(h-e)/np.linalg.norm(h-e); s.ell(a,(.056,.06,.058),w,b(Sd+'Arm'),5).cone(a+(e-a)*.15,a+(e-a)*.86,.045,.037,w if v else f,b(Sd+'Arm'),4 if not v else 5).ell(e,(.037,.037,.037),k,b(Sd+'ForeArm'),6,hard=1).cone(e+(h-e)*.14,e+(h-e)*.9,.041,.029,w,b(Sd+'ForeArm'),5).cone(h,h+d*.065,.026,.030,k,b(Sd+'Hand'),4,sq=(1,1,1))
        for j in range(4): z=(j-1.5)*.017; s.cone(h+d*.075+A([0,0,z]),h+d*(.15-.008*abs(j-1.2))+A([-q*.012,0,z]),.0085,.0068,k,b(Sd+'Hand'),4)
        s.cone(h+d*.03+A([0,0,.025]),h+d*.085+A([-q*.01,0,.05]),.0095,.007,k,b(Sd+'Hand'),4)
        u,n,t=J[Sd+'UpLeg'],J[Sd+'Leg'],J[Sd+'Foot'];to=J[Sd+'ToeBase']; s.cone(u+A([0,-.01,0]),u+(n-u)*.88,.079,.054,w,b(Sd+'UpLeg'),5,sq=(.92,1,1)).ell(u+A([q*.035,.01,0]),(.045,.05,.055),k,b(Sd+'UpLeg'),6).ell(n,(.047,.05,.05),k,b(Sd+'Leg'),6,hard=1).ell(n+A([0,0,.03]),(.034,.045,.026),w,b(Sd+'Leg'),5,hard=1).cone(n+(t-n)*.13,n+(t-n)*.9,.053,.034,w,b(Sd+'Leg'),5).ell(n+(t-n)*.32+A([0,0,-.022]),(.044,.09,.042),f,b(Sd+'Leg'),4).ell(t,(.034,.034,.034),k,b(Sd+'Foot'),6,hard=1)
        s.box(A([t[0],.042,(t[2]*.55+to[2]*.45)+.005]),(.042,.034,.088),.028,w,b(Sd+'Foot'),5).box(A([to[0],.03,to[2]+.035]),(.042,.022,.05),.02,f,b(Sd+'ToeBase'),4).box(A([t[0],.012,(t[2]*.55+to[2]*.45)]),(.043,.012,.092),.01,k,b(Sd+'Foot'),4)
    m=s.mesh(.0085,blend=.006,wb=.008); m['skel']='m1'; return m
def swan():
    w='#e9e9e4';s=S(.03); s.ell((0,.12,0),(.20,.17,.40),w,0).ell((0,.17,.20),(.15,.15,.20),w,0).cone((0,.17,-.34),(0,.26,-.56),.09,.02,w,0)
    for q in(1,-1): s.ell((q*.135,.22,-.06),(.07,.13,.34),'#dcdcd6',0,q=qrot(X,-.12)).cone((q*.10,.27,-.3),(q*.05,.33,-.56),.05,.012,'#d3d3cc',0)
    pts=[(0,.24,.33),(0,.42,.43),(0,.60,.40),(0,.75,.33),(0,.86,.36),(0,.885,.42)];r=[.085,.056,.046,.042,.043,.046]
    for i in range(5): s.cone(pts[i],pts[i+1],r[i],r[i+1],w,1 if i<3 else 1)
    s.ell((0,.88,.45),(.043,.045,.065),w,1).cone((0,.868,.50),(0,.845,.60),.024,.014,'#c8682a',1,hard=1).ell((0,.885,.505),(.018,.018,.02),'#15110f',1,hard=1)
    m=s.mesh(.013,lambda v,c:c*(1+.05*noise(v*A([1,1,.4]),60))[:,None],blend=.01,wb=.05); n=A([0,.24,.33]); m['clips']={'idle':dict(dur=5,fr=[[rel(A([0,0,0]),[0,0,0],ID),rel(n,n,qm(qrot(X,.07*sn(i/24)),qrot(Y,.18*sn(i/24,.2))))] for i in range(24)])}; return m
def bird(): # 날개 두 마디를 접었다 편다. 날개는 면을 직접 짠다
    s=S(.02); s.ell((0,0,0),(.075,.07,.24),'#e4e6e6',0).cone((0,.01,.17),(0,.035,.30),.055,.04,'#eceded',0).ell((0,.045,.33),(.038,.038,.05),'#eceded',0).cone((0,.038,.37),(0,.025,.44),.014,.005,'#c98b3a',0,hard=1).ell((0,.0,-.30),(.075,.012,.14),'#d9dcdd',0)
    m=s.mesh(.012,blend=.01); P,C,R,JI,W,I=[m[k] for k in('P','C','R','JI','W','I')]; n=14
    for q in(1,-1):
        o=len(P)//3
        for i in range(n+1):
            u=i/n; x=.05+u*.80; le=.13+.06*np.sin(u*2.2)-.20*max(0,u-.45)**1.3*2; ch=(.24-.05*u)*(1-.72*max(0,(u-.55)/.45)**2)*(1+(.10*np.sin(u*40) if u>.6 else .03*np.sin(u*50)))
            for j in range(4):
                v=j/3; P+= [q*x,.03+.022*np.sin(np.pi*min(1,v*1.3+.15))+.05*np.sin(u*2.2),le-v*ch]; dk=np.clip((u-.72)/.15,0,1)*.9+.18*v; C+=[*((hexc('#e6e8e8')*(1-dk)+hexc('#2a2d31')*dk))]; R.append(0); e=np.clip((u-.34)/.16,0,1); a=1 if q>0 else 3; JI+=[a,a+1]; W.append(float(1-e))
        for i in range(n):
            for j in range(3): a=o+i*4+j; t=[a,a+4,a+1,a+1,a+4,a+5]; I+=t if q<0 else t[::-1]
    fl=[]; 
    for k in range(20):
        t=k/20; a=.62*np.sin(2*np.pi*t)+.12; e=-.55*max(0,np.sin(2*np.pi*(t-.22)))-.05*1; B=[rel(A([0,0,0]),[0,-.05*np.sin(2*np.pi*t),0],ID)]; b0=A([0,-.05*np.sin(2*np.pi*t),0])
        for q in(1,-1): h=A([q*.05,.03,0]);el=A([q*.36,.07,0]); q1=qrot(Z,q*a); q2=qm(q1,qrot(Z,q*e)); B+=[rel(h,h+b0,q1),rel(el,h+b0+qv(q1,el-h),q2)]
        fl.append(B)
    m['clips']={'walk':dict(dur=.55,fr=fl),'idle':dict(dur=4,fr=[[rel(A([0,0,0]),[0,0,0],ID)]+[x for q in(1,-1) for h,el,q1 in[(A([q*.05,.03,0]),A([q*.36,.07,0]),qrot(Z,q*(.13+.03*sn(i/8))))] for x in(rel(h,h,q1),rel(el,h+qv(q1,el-h),qm(q1,qrot(Z,-q*.16))))] for i in range(8)])}; return m
def pod(): # 여섯 회전날개 비행차(길이 7m)
    w='#d5d8d9';k='#1c2126';g='#0e1a24';s=S(.12); s.cone((0,0,1.9),(0,.12,-.6),.62,.80,w,0,5,sq=(.95,1,1)).cone((0,.12,-.6),(0,.42,-3.3),.72,.14,w,0,5).ell((0,.0,2.4),(.5,.46,.9),w,0,5).ell((0,.27,1.55),(.60,.56,1.42),g,0,6,hard=1).ell((0,.55,-.2),(5.4,.075,.52),w,0,5).ell((0,1.15,-3.35),(.05,.72,.42),w,0,5,q=qrot(X,-.35)).ell((0,1.72,-3.6),(1.5,.045,.28),w,0,5)
    for x,z in[(2.6,.55),(4.9,.25),(1.5,-3.5)]:
        for q in(1,-1): s.cone((q*x,.62 if z>0 else 1.72,z-.5),(q*x,.66 if z>0 else 1.74,z+.55),.13,.11,k,0,6,hard=1).tor((q*x,.70 if z>0 else 1.80,z+.5),.72 if z>0 else .5,.022,'#aeb4b8',0,4)
    s.ell((0,.05,3.28),(.28,.02,.03),'#dff7ff',0,7,hard=1).cone((-.5,-.62,1.2),(-.5,-.62,-.9),.045,.045,k,0,4,hard=1).cone((.5,-.62,1.2),(.5,-.62,-.9),.045,.045,k,0,4,hard=1)
    return s.mesh(.05,blend=.02)
def drone():
    w='#cfd3d5';k='#22262b';s=S(.03); s.ell((0,0,0),(.19,.085,.30),w,0,5).ell((0,-.02,.24),(.09,.055,.08),k,0,6,hard=1).ell((0,-.03,.315),(.025,.02,.012),'#bff3ff',0,7,hard=1).box((0,-.19,0),(.15,.09,.19),.03,'#9b7c57',0,4)
    for x in(1,-1):
        for z in(1,-1): s.cone((x*.1,.02,z*.14),(x*.48,.06,z*.42),.03,.02,k,0,4).cone((x*.48,.03,z*.42),(x*.48,.11,z*.42),.035,.03,k,0,6,hard=1).tor((x*.48,.10,z*.42),.25,.012,w,0,5)
    return s.mesh(.012,blend=.01)
def train():
    w='#d3d7d8';g='#101c26';s=S(.12); s.box((0,0,0),(1.35,1.45,5.1),.75,w,0,5,hard=0).box((0,.38,0),(1.37,.42,4.7),.18,g,0,6).box((0,-.75,0),(1.375,.05,5.0),.03,'#2b8f80',0,4).box((0,-1.35,0),(.9,.28,4.6),.1,'#2a2f34',0,4)
    return s.mesh(.11,blend=.02)
def ship(): # 하늘 정원 비행선: 길이 60m
    w='#cfd4d5';s=S(1.2); s.ell((0,0,0),(8.2,5.2,26),w,0,5).ell((0,-3.4,4),(5,2.6,13),'#15242f',0,6,hard=1).ell((0,0,-20),(13,.5,4),w,0,5).ell((0,4.2,-21),(.5,5,4),w,0,5).ell((0,2.6,0),(6.8,3.6,19),'#3f5530',0,4,hard=1)
    for q in(1,-1): s.ell((q*11,-.6,2),(6,.4,3.4),w,0,5,q=qrot(Z,q*.12)).tor((q*14,-.2,2),2.2,.25,'#3a4147',0,4)
    return s.mesh(.42,blend=.1)
# ── 사람 뼈대 로봇의 달리기 · 방수 자세: 발과 손이 갈 자리를 정하고 뼈를 거꾸로 맞춘다 ──
def arc(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);v=np.cross(a,b);q=np.r_[v,1+a@b]; return q/np.linalg.norm(q) if np.linalg.norm(q)>1e-6 else A([0,1,0,0.])
def human(Jn,hip,lean,twist,feet,hands,toe=(0,0),head=0):
    J={j[0]:A(j[1:4],float) for j in Jn};nm=[j[0] for j in Jn];Q={};P={};O=A(hip,float)
    def put(n,par,q=ID): P[n]=P[par]+qv(Q[par],J[n]-J[par]); Q[n]=qm(Q[par],A(q,float))
    Q['Hips']=qm(qrot(Y,twist*.5),qrot(X,lean*.35));P['Hips']=O; put('Spine','Hips',qrot(X,lean*.25));put('Spine1','Spine',qm(qrot(Y,-twist*.8),qrot(X,lean*.25)));put('Spine2','Spine1',qm(qrot(Y,-twist*.7),qrot(X,lean*.15)));put('Neck','Spine2',qm(qrot(Y,twist),qrot(X,-lean*.5)));put('Head','Neck',qrot(X,-lean*.4+head));put('HeadTop_End','Head')
    def limb(a,b,c,par,T,pole):
        P[a]=P[par]+qv(Q[par],J[a]-J[par]);l1=np.linalg.norm(J[b]-J[a]);l2=np.linalg.norm(J[c]-J[b]);d=A(T,float)-P[a];L=min(np.linalg.norm(d),(l1+l2)*.998);u=d/np.linalg.norm(d);co=np.clip((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1);w=A(pole,float)-u*(A(pole,float)@u);w/=np.linalg.norm(w);e=P[a]+u*l1*co+w*l1*np.sqrt(1-co*co);h=P[a]+u*L
        Q[a]=qm(arc(qv(Q[par],J[b]-J[a]),e-P[a]),Q[par]);P[b]=e;Q[b]=qm(arc(qv(Q[a],J[c]-J[b]),h-e),Q[a]);P[c]=h;Q[c]=Q[b]
    for i,S_ in enumerate(('Left','Right')):
        q=1-2*i; limb(S_+'UpLeg',S_+'Leg',S_+'Foot','Hips',feet[i],(q*.12,0,1)); Q[S_+'Foot']=qrot(X,toe[i]); put(S_+'ToeBase',S_+'Foot');put(S_+'Toe_End',S_+'ToeBase'); put(S_+'Shoulder','Spine2'); limb(S_+'Arm',S_+'ForeArm',S_+'Hand',S_+'Shoulder',hands[i],(q*.5,-.7,-.5))
    o=[]
    for n in nm:
        if n not in P: put(n,'RightHand')
        o.append(rel(J[n],P[n],Q[n]))
    return o
def droidclips(Jn):
    run=[];N=24
    for n in range(N):
        t=n/N;ft=[];to=[];hd=[];hip=A([0,.875+.045*np.cos(4*np.pi*(t-.40)),0])
        for i in(0,1):
            u=(t+.5*i)%1;q=1-2*i
            if u<.30: k=u/.30;z=.34-.86*k;y=.098+.10*max(0,k-.6)**1.5*4;a=-.18+.9*max(0,k-.5)*1.6
            else:
                k=(u-.30)/.70;e=k*k*(3-2*k);z=-.52+.98*e-.12*np.sin(np.pi*max(0,(k-.7)/.3));y=.098+.10+.42*np.sin(np.pi*min(1,k*1.08))**1.1-.10*k;a=.9*(1-k)**1.5+.55*np.sin(np.pi*k)-.18*k
            ft.append((q*.085,y,z));to.append(a);g=np.sin(2*np.pi*(t+.5*i)+.5);hd.append((q*(.20-.05*max(0,-g)),1.10+.14*max(0,-g)+hip[1]-.875,.16-.30*g))
        run.append(human(Jn,hip,.27,.30*np.sin(2*np.pi*t+.5),ft,hd,to))
    aim=[]
    for n in range(16):
        t=n/16;k=np.sin(2*np.pi*t);j=.006*np.sin(4*np.pi*t); aim.append(human(Jn,(0,.855+.008*k,.02+j),.20,-.22+.02*k,[(.15,.098,.30),(-.19,.098,-.27)],[(.00,1.14+.006*k,.50+j),(-.13,1.07+.006*k,.20+j)],(0,.12),.05))
    return dict(run=dict(dur=.5,len=4.0,fr=run),aim=dict(dur=1.4,len=0,fr=aim))
L=dict(stag=lambda:deer(1),doe=lambda:deer(0),eleph=elephant,dog=dog,dogbot=dogbot,carrier=carrier,droid1=lambda:android(0),droid2=lambda:android(1),swan=swan,bird=bird,pod=pod,drone=drone,train=train,ship=ship)
if __name__=='__main__':
    if sys.argv[1:]==['clips']: d=json.load(open('ppl.json'));d['m1']['clips'].update(droidclips(d['m1']['joints']));json.dump(d,open('ppl.json','w'));sys.exit()
    for n in sys.argv[1:]: m=L[n](); json.dump(m,open(f'raw/{n}.json','w')); print(n,len(m['P'])//3,'점',len(m['I'])//3,'면',flush=True)
