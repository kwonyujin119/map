import torch,numpy as np,json,sys,time,torch.nn as nn,torch.nn.functional as F
torch.set_num_threads(4);torch.manual_seed(1);rng=np.random.default_rng(1);SR=16000;WIN=17600
def load(b):
    d=np.load(f'g{b}.npz');return [d[f'arr_{i}'].astype('f4')/32768 for i in range(len(d.files))],json.load(open(f'g{b}.json'))
SKIP={'후두','후 드','전후두','후도','그후도','이후도'}
P,N,S_=[],[],[]
for b in range(12):
    X,J=load(b)
    for x,j in zip(X,J):
        if j[0]=='p':P.append(x)
        elif j[0]=='w':
            if j[2] not in SKIP:N.append(x)
        else:S_.append(x)
print(len(P),len(N),len(S_),flush=True);LONG=np.concatenate(S_)
# 특징: 25ms 창 · 10ms 간격 · 멜 40
nf=512;mel=lambda f:2595*np.log10(1+f/700);pts=700*(10**(np.linspace(mel(60),mel(7600),42)/2595)-1)*nf/SR;FB=np.zeros((40,257),'f4')
for i in range(40):
    k=np.arange(257);FB[i]=np.maximum(0,np.minimum((k-pts[i])/(pts[i+1]-pts[i]),(pts[i+2]-k)/(pts[i+2]-pts[i+1])))
FB/=FB.sum(1,keepdims=True)+1e-9;FBt=torch.tensor(FB);HW=torch.hann_window(400,periodic=False)
def feat(w):      # (B,n) → (B,40,프레임)
    fr=w.unfold(1,400,160)*HW;p=torch.fft.rfft(fr,nf).abs()**2;m=torch.log(p@FBt.T+1e-5);return m.transpose(1,2)
nrm=lambda m:m-m.mean((1,2),keepdim=True)
def noise(n):
    k=rng.integers(4);w=rng.normal(size=n)
    if k<3:
        f=np.fft.rfft(w);q=np.arange(len(f))+8.;f/=q**(k*.5);w=np.fft.irfft(f,n)
    else:
        w=np.zeros(n)
        for _ in range(4):
            a=rng.integers(len(LONG)-n);w+=LONG[a:a+n]
    return (w/(w.std()+1e-9)).astype('f4')
def warp(x):
    r=rng.uniform(.86,1.16);n=int(len(x)/r);return np.interp(np.arange(n)*r,np.arange(len(x)),x).astype('f4')
def sound():      # 말이 아닌 소리: 신호음 · 벨 · 사이렌 · 가락 · 두드림 · 바람
    k=rng.integers(7);t=np.arange(WIN)/SR;y=np.zeros(WIN)
    if k<=1:
        f=np.exp(rng.uniform(np.log(120),np.log(5000)));per=rng.uniform(.12,2.5);on=per*rng.uniform(.05,.8);g=(((t+rng.uniform(0,per))%per)<on).astype('f4');w=int(rng.integers(1,200));g=np.convolve(g,np.ones(w)/w,'same')
        for h in range(1,rng.integers(1,6)+1):y+=np.sin(2*np.pi*f*h*t+rng.uniform(0,6))*rng.uniform(0,1)**(h-1)
        if rng.random()<.4:y+=np.sin(2*np.pi*f*rng.uniform(1.02,1.6)*t)
        y*=g
    elif k==2:y=np.sin(2*np.pi*np.cumsum(rng.uniform(300,2500)*(1+rng.uniform(.05,.7)*np.sin(2*np.pi*rng.uniform(.2,9)*t+rng.uniform(0,6))))/SR)
    elif k==3:
        a=0
        while a<WIN:
            f=220*2**(rng.integers(-12,30)/12);u=np.arange(min(WIN-a,int(rng.uniform(.1,.8)*SR)))/SR;y[a:a+len(u)]+=sum(np.sin(2*np.pi*f*h*u)/h**rng.uniform(.5,2) for h in range(1,6))*np.exp(-u*rng.uniform(1,15));a+=int(rng.uniform(.06,.5)*SR)
    elif k==4:
        for _ in range(rng.integers(1,7)):a=rng.integers(0,WIN-400);n=min(WIN-a,int(rng.uniform(100,4000)));z=rng.normal(size=n);w=int(rng.integers(1,40));y[a:a+n]+=np.convolve(z,np.ones(w)/w,'same')[:n]*np.exp(-np.arange(n)/(n/rng.uniform(3,9)))*rng.uniform(.2,1)
    elif k==5:
        for _ in range(rng.integers(1,5)):a=rng.integers(0,WIN-900);n=min(WIN-a,int(rng.uniform(800,6000)));f=rng.uniform(50,400);u=np.arange(n)/SR;y[a:a+n]+=np.sin(2*np.pi*f*u*np.exp(-u*rng.uniform(0,6)))*np.exp(-u*rng.uniform(5,50))
    else:y=noise(WIN)*np.convolve(rng.uniform(0,1,WIN//800+2).repeat(800)[:WIN],np.ones(400)/400,'same')
    if rng.random()<.25:y=y/(abs(y).max()+1e-9)*.5+LONG[(q:=rng.integers(len(LONG)-WIN)):q+WIN]*rng.uniform(.3,1)
    return (y/(abs(y).max()+1e-9)*.5).astype('f4')
def sample():
    y=np.zeros(WIN+4000,'f4');t=rng.random();lab=0;end=WIN
    if rng.random()<.24:t=.8;y[:WIN]=sound()
    else:end=0
    if t<.36:
        x=warp(P[rng.integers(len(P))]);lab=1;e=WIN-int(rng.uniform(0,.24)*SR)
        c=rng.random()
        if c<.12:x=x[:int(len(x)*rng.uniform(.3,.6))];lab=0      # "후"까지만 말한 것
        a=max(0,e-len(x));y[a:e]+=x[-(e-a):]
        if rng.random()<.35:
            q=a-int(rng.uniform(.03,.4)*SR)
            if q>800:z=LONG[(k:=rng.integers(len(LONG)-q)):k+q];y[:q]+=z*rng.uniform(.3,1)
        if lab and rng.random()<.35:
            q=e+int(rng.uniform(.02,.15)*SR)
            if q<WIN:y[q:WIN]+=LONG[(k:=rng.integers(len(LONG)-WIN)):k+WIN-q]
    elif t<.66:
        x=warp(N[rng.integers(len(N))]);e=WIN-int(rng.uniform(-.1,.3)*SR);a=max(0,e-len(x));y[a:e]+=x[-(e-a):]
        if rng.random()<.3 and a>2000:y[:a-800]+=LONG[(k:=rng.integers(len(LONG)-WIN)):k+a-800]
    elif end:pass
    elif t<.94 and rng.random()<.6:      # 문장 끝(또는 가운데서 끊김) 뒤에 조용해지는 것
        x=warp(S_[rng.integers(len(S_))])
        if rng.random()<.5:x=x[:int(len(x)*rng.uniform(.3,1))]
        e=WIN-int(rng.uniform(-.1,.55)*SR);x=x[-e:] if e<=len(x) else x;a=max(0,e-len(x));y[a:a+len(x)]+=x
        if rng.random()<.4 and e<WIN-800:z=sound() if rng.random()<.5 else noise(WIN)*.05;y[e:WIN]+=z[:WIN-e]*rng.uniform(.05,1)
        if e<WIN and rng.random()<.25:q=e+int(rng.uniform(.1,.4)*SR);q<WIN and np.add(y[q:WIN],LONG[(k:=rng.integers(len(LONG)-WIN)):k+WIN-q],out=y[q:WIN])
    elif t<.94:
        k=rng.integers(len(LONG)-WIN-4000);y[:WIN]=warp(LONG[k:k+int(WIN*1.2)])[:WIN]
    y=y[:WIN]
    if rng.random()<.4:      # 방 울림
        n=int(rng.uniform(.05,.35)*SR);ir=rng.normal(size=n)*np.exp(-np.arange(n)/(n/5));ir*=rng.uniform(.1,.5)/(np.sqrt((ir**2).sum())+1e-9);ir[0]=1;m=1<<16;y=np.fft.irfft(np.fft.rfft(y,m)*np.fft.rfft(ir,m),m)[:WIN]
    if rng.random()<.5:      # 마이크 음색
        f=np.fft.rfft(y);q=np.linspace(0,1,len(f));g=np.interp(q,np.linspace(0,1,7),rng.uniform(-9,9,7));y=np.fft.irfft(f*10**(g/20),WIN)
    s=np.sqrt((y**2).mean())+1e-4;y=y+noise(WIN)*(s*10**(-rng.uniform(4,36)/20) if t<.94 else .02)*(rng.random()>.08)
    if rng.random()<.12:y[:rng.integers(WIN)]*=1e-3      # 막 켜졌을 때의 빈 소리
    return (y*10**(rng.uniform(-26,6)/20)).astype('f4'),lab
class Net(nn.Module):
    def __init__(s):
        super().__init__();c=[(40,80,5,2),(80,80,5,1),(80,96,5,2),(96,96,5,1),(96,96,5,2)];L=[]
        for a,b,k,st in c:L+=[nn.Conv1d(a,b,k,st),nn.BatchNorm1d(b),nn.ReLU()]
        s.c=nn.Sequential(*L);s.f=nn.Linear(96*2,1);s.d=nn.Dropout(.3)
    def forward(s,x):
        h=s.c(x);return s.f(s.d(torch.cat([h.mean(2),h.amax(2)],1)))[:,0]
def pool(seed,n):
    global rng;rng=np.random.default_rng(seed);a=[sample() for _ in range(n)];return nrm(feat(torch.tensor(np.stack([x for x,_ in a])))).half().numpy(),np.array([l for _,l in a],'f4')
if __name__=='__main__':
    from multiprocessing import Pool
    torch.set_num_threads(1);T=float(sys.argv[1]);t0=time.time();par=int(sys.argv[2])
    with Pool(4) as pl:R=pl.starmap(pool,[(int(sys.argv[4])+i,1500) for i in range(par)])
    X=torch.tensor(np.concatenate([r[0] for r in R]));Y=torch.tensor(np.concatenate([r[1] for r in R]));print('표본',X.shape,time.time()-t0,flush=True);torch.set_num_threads(4)
    n=Net();len(sys.argv)>5 and n.load_state_dict(torch.load(sys.argv[5]));print('크기',sum(p.numel() for p in n.parameters()));o=torch.optim.AdamW(n.parameters(),2e-3,weight_decay=.01);E=int(sys.argv[3]);st=len(X)//256;sch=torch.optim.lr_scheduler.OneCycleLR(o,float(sys.argv[6]) if len(sys.argv)>6 else 4e-3,E*st)
    for e in range(E):
        q=torch.randperm(len(X));tot=0;n.train()
        for i in range(st):
            k=q[i*256:i*256+256];x=X[k].float();f0=np.random.randint(0,36);x[:,f0:f0+np.random.randint(1,6)]=0;l=F.binary_cross_entropy_with_logits(n(x),Y[k]*.97+.01);o.zero_grad();l.backward();o.step();sch.step();tot+=l.item()
        print(e,round(tot/st,4),round(time.time()-t0),flush=True)
    n.eval();torch.save(n.state_dict(),'hood.pt');print('끝')
