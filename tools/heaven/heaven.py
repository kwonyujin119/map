# 천상세계의 유니콘 · 아기천사 · 신: 거리장과 사람 몸을 바탕으로 날개 · 망토 · 월계관을 붙이고 동작을 단다
import numpy as np, json, sys
from sculpt import *
GOLD='#d9ae58';CL=dict(skin=0,cloth=1,hair=3,gold=4,horn=5,feather=6,eye=7,hoof=8)
def new(): return dict(P=[],C=[],R=[],JI=[],W=[],I=[])
def add(m,V,F,c,cls,ji,w=None):    # ji: (점마다 뼈 둘) 또는 뼈 하나
    o=len(m['P'])//3; V=np.asarray(V,float); n=len(V); c=np.broadcast_to(hexc(c) if isinstance(c,str) else c,(n,3)); m['P']+=V.round(5).ravel().tolist(); m['C']+=c.round(4).ravel().tolist(); m['R']+=[cls]*n
    ji=np.broadcast_to([ji,ji] if np.isscalar(ji) else ji,(n,2)); w=np.ones(n) if w is None else np.broadcast_to(w,n); m['JI']+=ji.astype(int).ravel().tolist(); m['W']+=np.asarray(w,float).round(4).tolist(); m['I']+=(np.asarray(F)+o).astype(int).ravel().tolist()
def grid(nu,nv,wrap=False):        # 바깥이 앞면인 격자
    f=[]
    for i in range(nu-1+wrap):
        for j in range(nv-1): a=i*nv+j;b=((i+1)%nu)*nv+j; f+=[[a,b,a+1],[b,b+1,a+1]]
    return f
def tube(path,rad,ns=6,sq=1):
    P=[A(p,float) for p in path];V=[]
    for i,p in enumerate(P):
        d=P[min(i+1,len(P)-1)]-P[max(i-1,0)]; d/=np.linalg.norm(d); s=np.cross(d,[.13,.2,1.]); s/=np.linalg.norm(s); u=np.cross(d,s)
        for k in range(ns): a=2*np.pi*k/ns; V.append(p+rad[i]*(np.cos(a)*s*sq+np.sin(a)*u))
    n=len(P); f=[]
    for i in range(n-1):
        for k in range(ns): a=i*ns+k;b=i*ns+(k+1)%ns; f+=[[a,b,a+ns],[b,b+ns,a+ns]]
    return A(V),f
def gait2(legs,stride,lift,duty,phase,flex,N,bob,pitch,extra,once):
    fr=[]
    for n in range(N):
        t=n/N; y=bob*np.cos(2*np.pi*t*(1 if once else 2)+(2.2 if once else 0)); roll=qm(qrot(X,pitch*np.sin(2*np.pi*(t+.08)*(1 if once else 2))),qrot(Z,.012*np.sin(2*np.pi*t))); c=A([0,1.25,0]); body=c-qv(roll,c)+A([0,y,0]); B=[[*map(float,np.r_[roll,body])]]
        for i,(h,k,a,f) in enumerate(legs):
            dz,ly,fl=swing((t+phase[i])%1,duty); F=f+A([0,ly*lift*(1 if i<2 else .8),dz*stride+(.06 if i<2 else -.04)*(once>0)]); H=qv(roll,h)+body; st=-dz*stride/(h[1]-f[1]); ma=st*.55*(1 if fl==0 else 1-fl)-(-1 if flex[i]<0 else 1)*abs(flex[i])*fl
            qf=qrot(X,-ma); K0=F+qv(qf,a-f); l1=np.linalg.norm((k-h)[1:]); l2=np.linalg.norm((a-k)[1:]); sg=1 if ang(h,k)>ang(h,a) else -1; Kn=ik(H,K0,l1,l2,sg); Kn[0]=k[0]; d1=ang(H,Kn)-ang(h,k); d2=ang(Kn,K0)-ang(k,a)
            A2=Kn+A([0,-np.cos(ang(Kn,K0))*l2,np.sin(ang(Kn,K0))*l2]); A2[0]=a[0]; B+=[rel(h,H,qrot(X,-d1)),rel(k,Kn,qrot(X,-d2)),rel(a,A2,qf)]
        fr.append(B+extra(t,roll,A(body,float)))
    return fr
# ── 유니콘: 어깨 1.56m, 머리 62cm, 몸통 1.56m, 회색 피부가 비치는 흰 말 ──
def unicorn():
    w='#f1eff0';g='#c9c4c8';dk='#857c84';s=S(.030)
    L=four([(.15,1.10,.47),(.155,.88,.36),(.125,.50,.40),(.12,.17,.40)],[(.15,1.16,-.50),(.175,.88,-.34),(.14,.57,-.62),(.14,.17,-.58)])
    s.ell((0,1.20,.36),(.215,.33,.34),w,0).ell((0,1.17,0),(.235,.30,.50),w,0).ell((0,1.22,-.45),(.235,.31,.36),w,0).ell((0,1.44,.24),(.075,.10,.26),w,0).ell((0,1.03,.60),(.15,.17,.14),w,0)
    for q in(1,-1): s.ell((q*.13,1.20,-.50),(.125,.27,.25),w,0).ell((q*.125,1.18,.40),(.10,.25,.18),w,0)
    for i,(h,k,a,f) in enumerate(L):
        b=1+i*3;fr=i<2
        if fr: s.cone(h,k,.135,.088,w,b,sq=(.72,1,1)).cone(k,k+(a-k)*.45,.083,.062,w,b+1,sq=(.8,1,1)).cone(k+(a-k)*.45,a,.055,.043,w,b+1)
        else: s.cone(h,k,.20,.125,w,b,sq=(.66,1,1)).cone(k,k+(a-k)*.5,.115,.072,w,b+1,sq=(.72,1,1)).cone(k+(a-k)*.5,a,.062,.047,w,b+1).cone(a+A([0,.05,-.035]),a+A([0,.0,-.03]),.028,.03,w,b+2)
        s.ell(a,(.046,.062,.053) if fr else (.047,.07,.06),w,b+2).cone(a,f,.036,.031,w,b+2,sq=(.85,1,1.05)).cone(a+A([0,-.05,-.03]),f+A([0,.02,-.025]),.018,.018,w,b+2).ell(f,(.040,.045,.046),g,b+2).cone(f,f+A([0,-.085,.055]),.034,.038,g,b+2).cone(f+A([0,-.10,.062]),f+A([0,-.155,.088]),.050,.066,'#a89b93',b+2,CL['hoof'],hard=1)
        if 1: # 발목 털
            for j in range(5): an=np.pi*(.25+j*.125)*1.0+np.pi*.75; d=A([np.sin(an)*.045,0,np.cos(an)*.05]); s.cone(f+d*.7+A([0,.03,0]),f+d*1.35+A([0,-.085,0]),.017,.006,'#f7f5f4',b+2,CL['hair'])
    N0,N1,H0=A([0,1.36,.52]),A([0,1.68,.80]),A([0,1.93,1.00])
    s.cone(N0+A([0,-.03,-.03]),N1,.215,.135,w,13,sq=(.60,1,1)).cone(N1,H0+A([0,-.03,-.02]),.135,.098,w,14,sq=(.68,1,1))
    s.ell((0,1.905,1.06),(.083,.115,.135),w,15).ell((0,1.845,1.09),(.072,.10,.10),w,15).cone((0,1.90,1.12),(0,1.70,1.38),.078,.050,w,15,sq=(.80,1,1)).cone((0,1.80,1.13),(0,1.655,1.33),.055,.038,w,15,sq=(.8,1,1)).ell((0,1.665,1.415),(.047,.052,.055),dk,15).ell((0,1.625,1.39),(.036,.028,.045),dk,15)
    for q in(1,-1):
        s.cone((q*.056,1.995,.99),(q*.070,2.085,1.01),.032,.020,w,15,sq=(1,1,.6)).cone((q*.070,2.085,1.01),(q*.060,2.15,1.03),.020,.005,w,15,sq=(1,1,.6))
        s.ell((q*.073,1.912,1.135),(.020,.026,.030),dk,15).ell((q*.081,1.912,1.140),(.016,.021,.024),'#120d12',15,CL['eye'],hard=1).ell((q*.073,1.94,1.135),(.022,.012,.034),w,15).ell((q*.034,1.685,1.447),(.011,.016,.013),'#3a3036',15)
    def col(v,c):
        y=v[:,1];z=v[:,2]; n=noise(v,26); dap=np.clip(noise(v*A([1,1,1.]),17)*1.4,0,1)*np.exp(-((y-1.15)**2/.06))*(z<.4); c=c*(1-.10*dap[:,None]*A([1,.95,.85]))*(1+.035*n)[:,None]
        sh=np.clip((.55-y)/.4,0,1)*(y>.1); return c*(1-.16*sh[:,None])
    m=s.mesh(.0155,col,blend=.018,wb=.07); rng=np.random.default_rng(4)
    # 뿔: 나선으로 꼬인 진주빛
    hb=A([0,1.985,1.145]);hd=A([0,.80,.60]);hd/=np.linalg.norm(hd);u0=A([1.,0,0]);v0=np.cross(hd,u0);V=[];nu,nv=14,56
    for i in range(nu):
        for j in range(nv): u=j/(nv-1);a=2*np.pi*i/nu; tw=a*1-u*2*np.pi*7; r=.0265*(1-u)**.85+.0012; r*=1+.16*np.cos(tw)**3; V.append(hb-hd*.03+hd*(.66*u)+r*(np.cos(a)*u0+np.sin(a)*v0))
    add(m,V,grid(nu,nv,True),'#f3e6cf',CL['horn'],15)
    # 갈기: 목 마루에서 오른쪽으로 흘러내리는 가닥, 앞머리, 꼬리
    def lock(a,d1,ln,r,bones,wts,c,seg=7,sq=.5):
        P=[A(a,float)];d=A(d1,float)
        for i in range(seg): d=d+A([0,-.26,-.045*np.sin(i*1.1+a[2]*20)]); d/=np.linalg.norm(d); P.append(P[-1]+d*ln/seg)
        V,F=tube(P,[r*(.55+.6*np.sin(np.pi*min(1,(i+.6)/(seg+1.4))))*(1 if i<seg else .12) for i in range(seg+1)],6,sq); add(m,V,F,A(hexc(c))*(1+.10*rng.normal()),CL['hair'],bones,np.repeat([wts(i/seg) for i in range(seg+1)],6))
    crest=[A([0,1.50,.34]),A([0,1.69,.53]),A([0,1.86,.72]),A([0,1.985,.90]),A([0,2.03,1.0])]
    for i in range(54):
        u=(i+.5)/54*3.98;k=int(u);p=crest[k]+(crest[k+1]-crest[k])*(u-k); q=-1 if i%4 else 1; b=(14,13) if u>1.9 else (13,0); ln=(.52-.12*abs(u-1.8)/2)*rng.uniform(.75,1.12)*(1 if q<0 else .55)
        lock(p+A([q*.014,.0,rng.normal()*.008]),(q*rng.uniform(.75,1.1),.42,-.25+rng.normal()*.16),ln,rng.uniform(.013,.021),(16,b[0]) ,lambda s,u=u:min(.75,s*.9),['#fbf6f4','#f4ecee','#ece2ea','#f8f0e6'][i%4])
    for i in range(9): lock((rng.normal()*.018,2.035,1.02),(rng.normal()*.35,.30,1.0),.27*rng.uniform(.7,1.1),.013,(15,15),lambda s:1,'#f8f2f2',6)
    for i in range(30):
        an=rng.uniform(0,6.28);r=.035*rng.uniform(.2,1); lock((np.cos(an)*r,1.36+np.sin(an)*r,-.79),(np.cos(an)*.20,.62,-1.0),1.15*rng.uniform(.72,1.08),.022,(18,17),lambda s:max(0,min(1,s*1.5-.2)),['#fbf6f4','#f1e8ec','#e9e0ea'][i%3],11,.7)
    J=[N0,N1,H0];MA=A([0,1.72,.62]);T0,T1=A([0,1.38,-.78]),A([0,1.10,-1.06])
    def ex(nod,mane,tail,freq=2,ph=0):
        def f(t,r,b):
            c=chain(J,[qrot(X,nod*sn(freq*t,ph)),qrot(X,-nod*.7*sn(freq*t,ph+.1)),qrot(X,nod*.8*sn(freq*t,ph+.22))],r,b); n=c[0]; q=qm(A(n[:4]),qm(qrot(X,-mane*(.55+.45*sn(freq*t,ph-.2))),qrot(Z,-mane*.5*sn(freq*t,ph-.12)))); p=qv(n[:4],MA)+A(n[4:])
            return c+[rel(MA,p,q)]+chain([T0,T1],[qm(qrot(X,tail+.06*sn(freq*t,-.1)),qrot(Y,.10*sn(t))),qm(qrot(X,tail*.5+.13*sn(freq*t,-.3)),qrot(Y,.2*sn(t,-.15)))],r,b)
        return f
    wk=[.75,.25,0,.5]; m['clips']={'walk':dict(dur=1.12,len=1.75,fr=gait2(L,1.75*.65,.12,.65,wk,[1.0,1.0,.7,.7],32,.014,.010,ex(.045,.05,.03),0)),
     'canter':dict(dur=.58,len=2.75,fr=gait2(L,2.75*.40,.30,.40,[.72,.48,0,.72],[1.5,1.5,.95,.95],24,.060,.060,ex(.085,.38,.55,1,.1),1))}
    def graze(t,r,b): a=.05*sn(t);k=.5-.5*np.cos(2*np.pi*t); c=chain(J,[qrot(X,.10*k),qm(qrot(X,.10*k),qrot(Y,.35*sn(t))),qm(qrot(X,-.06*k+.03*sn(3*t)),qrot(Y,.25*sn(t,-.05)))],r,b); n=c[0]; return c+[rel(MA,qv(n[:4],MA)+A(n[4:]),qm(A(n[:4]),qrot(X,-.05*(1+sn(2*t)))))]+chain([T0,T1],[qrot(Y,.18*sn(2*t)),qrot(Y,.3*sn(2*t,-.15))],r,b)
    m['clips']['idle']=dict(dur=8,len=0,fr=[[rel(A([0,0,0]),[0,.004*sn(3*n/32),0],ID)]+[rel(p,p,ID) for l in L for p in l[:3]]+graze(n/32,ID,A([0,0,0.])) for n in range(32)]); return m
# ── 사람 몸 ──
PPL=None
def body(n):
    global PPL
    if PPL is None: PPL=json.load(open('ppl.json'))
    d=PPL[n]; m={k:list(d[k]) for k in('P','C','R','JI','W','I')}; return d,m,A([j[1:] for j in d['joints']]),[j[0] for j in d['joints']]
def quat_of(f): return A(f[:4]),A(f[4:])
lum=lambda C: C@A([.3,.59,.11])
def leafring(m,c,rx,rz,bone,y,n=22):
    for i in range(n):
        a=np.pi*.14+(2*np.pi-.28*np.pi)*i/(n-1) - np.pi/2+np.pi/2; 
        for up in(1,-1):
            p=c+A([np.sin(a)*rx,y,np.cos(a)*rz]); t=A([np.cos(a),0,-np.sin(a)])*(1 if a<np.pi else -1)*-1; o=A([np.sin(a),0,np.cos(a)]); d=t*.8+A([0,up*.55,0])+o*.35; d/=np.linalg.norm(d); s=np.cross(d,o); s/=np.linalg.norm(s); L=.042; add(m,[p,p+d*L*.5+s*L*.2+o*.004,p+d*L,p+d*L*.5-s*L*.2+o*.004],[[0,1,2],[0,2,3]],GOLD,CL['gold'],bone)
def god(n,cloth,hair,cape=None,laurel=True,staff=False):
    d,m,J,nm=body(n); b=nm.index; P=A(m['P']).reshape(-1,3);C=A(m['C']).reshape(-1,3);R=A(m['R']); H=P[:,1].max(); cl=(R==1)|(R==2)|(R==4); l=lum(C)
    if n=='g2': # 너무 부푼 치마를 좁히고 세로 주름을 넣는다
        u=np.clip((J[0][1]+.06-P[:,1])/.5,0,1); a=np.arctan2(P[:,0],P[:,2]); k=np.where(cl,1-.40*u+.045*u*np.sin(a*17+2*np.sin(a*3)),1); P[:,0]*=k; P[:,2]*=k
    ml=np.median(l[cl]); g=(l<ml*.45)&cl if n=='g3' else np.zeros(len(P),bool); fold=1+.05*np.sin(np.arctan2(P[:,0],P[:,2])*23+P[:,1]*3)
    C[cl]=(hexc(cloth)*np.clip(.82+.18*l/ml,.7,1.08)[:,None]*fold[:,None])[cl]; hem=P[cl][:,1].min(); g|=cl&(P[:,1]<hem+.035); C[g]=hexc(GOLD); R[cl]=CL['cloth']; R[g]=CL['gold']; h=R==3; C[h]=hexc(hair)*np.clip(.65+.35*l[h]/max(1e-4,np.median(l[h])),.5,1.3)[:,None]; sk=R==0; C[sk]=C[sk]*.72+.20*A([1,.93,.86])
    m['P']=P.ravel().tolist();m['C']=C.ravel().tolist();m['R']=R.tolist(); nb=len(J); sp=b('Spine2'); hd=b('Head')
    if laurel:
        y0=J[hd][1]+(H-J[hd][1])*.60; s=(np.abs(P[:,1]-y0)<.03)&((R==0)|(R==3)); rx=np.abs(P[s,0]).max()+.004; zc=(P[s,2].max()+P[s,2].min())/2; rz=(P[s,2].max()-P[s,2].min())/2+.004; leafring(m,A([0,y0,zc]),min(rx,.115),min(rz,.135),hd,0)
    if cape:
        nu,nv=41,15;V=[];w=[];y0=H*.825;y1=H*.05
        for i in range(nu):
            th=(i/(nu-1)*2-1)
            for j in range(nv): v=j/(nv-1); a=th*(1.25-.15*v); r=H*(.088+.075*v**.8)*(1+ (.10+.02*np.sin(i*3.1))*v**.6*np.sin(th*16+1.7*np.sin(th*5))); sag=.035*H*(1-v)*(1-abs(th))**2; V.append([np.sin(a)*r*(1.12-.1*v),y0+(y1-y0)*v+.03*H*abs(th)*(1-v)-sag*.3,-np.cos(a)*r*.85-.012*H+.01*H]); w.append(1-np.clip(v*1.25-.1,0,1))
        cc=np.tile(hexc(cape),(nu*nv,1)); V=A(V); edge=(np.arange(nu*nv)%nv>=nv-1)|(np.arange(nu*nv)//nv<1)|(np.arange(nu*nv)//nv>nu-2); cc[edge]=hexc(GOLD); add(m,V,grid(nu,nv),cc,CL['cloth'],(sp,nb),w)
    if staff: # 오른손의 수정 지팡이
        hn=J[b('RightHand')]+A([-.02,-.055,.06]); V,F=tube([hn+A([0,y,0]) for y in(-.95,-.5,0,.5,.92)],[.014]*5,8); add(m,V,F,GOLD,CL['gold'],nb+1); 
        for r,y,c in((.055,1.03,CL['horn']),(.03,.93,CL['gold'])): V,F=tube([hn+A([0,y+e*r*1.6,0]) for e in(-1,-.35,.35,1)],[.002,r,r,.002],6); add(m,V,F,'#e9f4ff' if c==5 else GOLD,c,nb+1)
    m['clips']={}; pv=A([0,J[sp][1],-.02])
    for cn,c in d['clips'].items():
        if cn not in('walk','idle'): continue
        F=len(c['fr']);fr=[]
        for i,f in enumerate(c['fr']):
            t=i/F;q,p=quat_of(f[sp]); k=1 if cn=='walk' else .25; q2=qm(q,qm(qrot(X,.10*k+.05*k*sn(2*t)),qrot(Z,.05*k*sn(t,-.12)))); o=[*f,rel(pv,qv(q,pv)+p,q2)]
            if staff: hq,hp=quat_of(f[b('RightHand')]); o.append(rel(hn,qv(hq,hn)+hp,qrot(X,-.03+.06*k*sn(t,.3))))
            fr.append(o)
        m['clips'][cn]=dict(dur=c['dur']*(1.45 if cn=='walk' else 1.6),fr=fr)
    # 디딘 발이 뒤로 가는 길이로 걸음 길이를 잰다
    ft=b('LeftFoot');z=[ (qv(f[ft][:4],J[ft])+A(f[ft][4:]))[2] for f in m['clips']['walk']['fr']]; m['clips']['walk']['len']=float((max(z)-min(z))*1.72); m['clips']['idle']['len']=0; print(n,'걸음',round(m['clips']['walk']['len'],2),'뼈',nb+1+staff); return m
def wings(m,root,tip_bone0,span,c='#fbf8f6'):   # 깃털 날개: 첫째깃 10 · 둘째깃 10 · 덮깃 두 줄
    for si,q in enumerate((1,-1)):
        r=root*A([q,1,1]); el=r+A([q*.34,.20,-.10])*span; wr=r+A([q*.60,.30,-.08])*span; b0,b1=tip_bone0+si*2,tip_bone0+si*2+1
        V,F=tube([r,r+(el-r)*.5+A([0,.01,0]),el,wr,wr+A([q*.10,-.02,-.02])*span],[.030*span,.034*span,.030*span,.022*span,.006*span],7); wt=np.repeat([1,1,.5,0,0],7); add(m,V,F,c,CL['feather'],(b0,b1),wt)
        def feather(p,d,L,wd,bone,w,cc,lift):
            d=A(d,float);d/=np.linalg.norm(d); n=A([0,.12,-1.]); n-=d*(n@d); n/=np.linalg.norm(n); s=np.cross(n,d); VV=[];nn=7
            for i in range(nn):
                u=i/(nn-1); ww=wd*(.45+.75*np.sin(np.pi*min(1,u*.62+.16)))*(1 if u<.8 else np.sqrt(max(0,1-((u-.8)/.2)**2))+.03); pc=p+d*L*u+n*(lift+.10*L*u*u)
                for e in(-1,0,1): VV.append(pc+s*e*ww*(1.15 if e>0 else .8)*.5-n*abs(e)*wd*.10)
            f=[]
            for i in range(nn-1):
                for e in(0,1): a=i*3+e; f+=[[a,a+1,a+3],[a+1,a+4,a+3]]
            add(m,VV,f,np.repeat([A(hexc(cc))*(1-.10*(1-i/(nn-1))) for i in range(nn)],3,0),CL['feather'],(b0,b1),w)
        for i in range(10): u=i/9; feather(wr+(wr-el)*.35*u,(q*(.18+.95*u),-1+.78*u,-.06),(.60+.20*np.sin(u*2.4))*span,.085*span,b1,0,c,0)
        for i in range(11): u=i/10; p=r+(el-r)*(u*2) if u<.5 else el+(wr-el)*(u*2-1); feather(p,(q*(-.10+.30*u),-1,-.05),(.36+.24*u)*span,.088*span,b0,1-np.clip((u-.35)/.4,0,1),c,-.004)
        for row,(ln,ns,cc) in enumerate(((.26,15,'#fffdfb'),(.14,18,'#ffffff'))):
            for i in range(ns): u=i/(ns-1)*1.12; p=r+(el-r)*(u*2) if u<.5 else el+(wr-el)*(u*2-1); feather(p+A([0,.012*(row+1),0])*span,(q*(-.05+.75*u*u),-1+.35*u,0),ln*span*(.8+.35*u),.066*span,b0,1-np.clip((u-.35)/.4,0,1),cc,-.010*(row+1))
def cherub(name,cloth,hair):
    d,m,J,nm=body('c1'); b=nm.index; P=A(m['P']).reshape(-1,3);C=A(m['C']).reshape(-1,3);R=A(m['R']);l=lum(C); par={}
    for s_ in('Left','Right'):
        for a_,c_ in(('Shoulder','Arm'),('Arm','ForeArm'),('ForeArm','Hand'),('UpLeg','Leg'),('Leg','Foot'),('Foot','ToeBase'),('ToeBase','Toe_End')): par[s_+c_]=s_+a_
        par[s_+'Shoulder']='Spine2';par[s_+'UpLeg']='Hips'
    par.update(Spine='Hips',Spine1='Spine',Spine2='Spine1',Neck='Spine2',Head='Neck',HeadTop_End='Head',WeaponR='RightHand'); kid={'Hips':'Spine','Spine':'Spine1','Spine1':'Spine2','Spine2':'Neck','Neck':'Head','Head':'HeadTop_End',**{s_+a_:s_+c_ for s_ in('Left','Right') for a_,c_ in(('Arm','ForeArm'),('ForeArm','Hand'),('UpLeg','Leg'),('Leg','Foot'))}}
    Sm=[];
    for n in nm:
        ln,gi=(1.03,1.03) if n in('Head','HeadTop_End') else (.45,.80) if n=='Neck' else (.62,.80) if n in('Hips','Spine','Spine1','Spine2') else (.60,.92) if 'UpLeg' in n else (.52,.92) if n.endswith('Leg') else (.56,.88) if 'Arm' in n else (.72,.72) if 'Shoulder' in n else (.66,.66)
        if n in kid: e=A([0,1,0]) if n in('Hips','Spine','Spine1','Spine2','Neck','Head') else J[b(kid[n])]-J[b(n)]; e=e/np.linalg.norm(e); Sm.append(gi*np.eye(3)+(ln-gi)*np.outer(e,e))
        else: Sm.append(ln*np.eye(3))
    J2=np.zeros_like(J); order=sorted(nm,key=lambda n:(lambda k,c=0:c if k not in par else 99)(n)); done={'Hips'}; J2[b('Hips')]=J[b('Hips')]*.6
    while len(done)<len(nm):
        for n in nm:
            if n not in done and par[n] in done: p=b(par[n]); J2[b(n)]=J2[p]+Sm[p]@(J[b(n)]-J[p]); done.add(n)
    JI=A(m['JI']).reshape(-1,2);W=A(m['W']); T=lambda j: np.einsum('nij,nj->ni',A(Sm)[j],P-J[j])+J2[j]; P2=T(JI[:,0])*W[:,None]+T(JI[:,1])*(1-W)[:,None]
    cl=(R==1)|(R==2); ml=np.median(l[cl]); C[cl]=hexc(cloth)*np.clip(.8+.2*l[cl]/ml,.7,1.1)[:,None]; hem=P2[cl][:,1].min(); g=cl&(P2[:,1]<hem+.016); C[g]=hexc(GOLD); R[cl]=1;R[g]=4; h=R==3; C[h]=hexc(hair)*np.clip(.55+.45*l[h]/np.median(l[h]),.5,1.5)[:,None]; sk=R==0; C[sk]=C[sk]*.62+.30*A([1,.86,.78])
    y0=P2[:,1].min(); P2[:,1]-=y0;J2[:,1]-=y0; m['P']=P2.ravel().tolist();m['C']=C.ravel().tolist();m['R']=R.tolist(); nb=len(J); sp=b('Spine2'); root=A([.030,J2[b('LeftShoulder')][1]-.03,-.058]); wings(m,root,nb,.52)
    print('아기천사 키',round(P2[:,1].max(),2),'머리',round(P2[:,1].max()-J2[b('Head')][1],2))
    def pose(t,fly,beats):
        Q={n:ID for n in nm}; am=.75+.25*np.cos(2*np.pi*t); ph=t*beats; fl=np.sin(2*np.pi*ph); y=-.030*np.sin(2*np.pi*ph+.9)*am+.05*sn(t)
        Q['Hips']=qm(qrot(X,.95 if fly else .12),qrot(Z,.06*sn(t))); Q['Spine1']=qrot(X,-.12+.03*fl); Q['Spine2']=qrot(X,-.10); Q['Neck']=qrot(X,-.25 if fly else .03); Q['Head']=qm(qrot(X,-.35 if fly else .05*sn(2*t)),qrot(Y,.28*sn(t,.1)))
        for s_,q in(('Left',1),('Right',-1)):
            a=.12*sn(t*2,.25*q); Q[s_+'UpLeg']=qm(qrot(X,(.10 if fly else (-.55 if q>0 else .25))+a),qrot(Z,q*.05)); Q[s_+'Leg']=qrot(X,(.30 if fly else (1.0 if q>0 else .75))+.10*sn(t*2,.25*q-.1)); Q[s_+'Foot']=qrot(X,.55)
            Q[s_+'Arm']=qm(qrot(X,-(1.9 if fly and q>0 else .9 if fly else 1.0 if q>0 else .5)+.10*sn(t,.2*q)),qrot(Z,q*(.15 if fly else .30+.12*sn(t*2)))); Q[s_+'ForeArm']=qrot(X,-.35-.12*sn(t*2,.1*q))
        G={};pos={};G['Hips']=Q['Hips'];pos['Hips']=J2[b('Hips')]+A([0,y,0]); dn={'Hips'}
        while len(dn)<len(nm):
            for n in nm:
                if n not in dn and par[n] in dn: p=par[n]; G[n]=qm(G[p],Q[n]); pos[n]=pos[p]+qv(G[p],J2[b(n)]-J2[b(p)]); dn.add(n)
        o=[rel(J2[b(n)],pos[n],G[n]) for n in nm]; G0=G['Spine2'];p0=pos['Spine2']-qv(G0,J2[sp])
        for q in(1,-1):
            r=root*A([q,1,1]);el=r+A([q*.34,.20,-.10])*.52; a=am*(.62*fl+.10); c2=am*(.55*np.sin(2*np.pi*ph-1.1)); w1=qm(G0,qm(qrot(Y,q*(.30+.18*np.cos(2*np.pi*ph))),qrot(Z,q*a))); p1=qv(G0,r)+p0; w2=qm(w1,qm(qrot(Z,q*c2),qrot(Y,q*.15*np.cos(2*np.pi*ph)))); p2=p1+qv(w1,el-r); o+=[rel(r,p1,w1),rel(el,p2,w2)]
        return o
    m['clips']={'hover':dict(dur=2.4,len=0,fr=[pose(n/60,0,6) for n in range(60)]),'fly':dict(dur=2.4,len=0,fr=[pose(n/60,1,5) for n in range(60)])}; return m
LIST=dict(uni=unicorn,god1=lambda:god('g1','#f4efe6','#dcd8d4','#e9edf7',True,True),god2=lambda:god('g2','#f8f3f1','#7a5236','#dfeaf6'),god3=lambda:god('g3','#f3eee4','#a8793f','#d6e3f2'),god4=lambda:god('g4','#efe6da','#4b3326','#f4e6ea'),che1=lambda:cherub('a','#fdf9f5','#d9a860'),che2=lambda:cherub('b','#eef4fb','#8a5a34'))
if __name__=='__main__':
    for n in sys.argv[1:]: m=LIST[n](); json.dump(m,open(f'raw/{n}.json','w')); print(n,len(m['P'])//3,'점',len(m['I'])//3,'면',flush=True)
