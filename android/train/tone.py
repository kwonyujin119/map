import sys;sys.path.insert(0,'.');from train import *
n=Net();n.load_state_dict(torch.load(sys.argv[1] if len(sys.argv)>1 else 'hood.pt'));n.eval();r=np.random.default_rng(7);T=np.arange(SR*30)/SR
def env(on,per,ph=0):return (((T+ph)%per)<on).astype('f4')
S_={'무음':T*0,'잡음':r.normal(size=len(T))*.02}
for f in(200,440,880,1500,3000):
    S_[f'삐 {f} 0.1/1']=np.sin(2*np.pi*f*T)*env(.1,1)*.4;S_[f'삐 {f} 0.4/1']=np.sin(2*np.pi*f*T)*env(.4,1)*.4
S_['전화벨']=(np.sin(2*np.pi*440*T)+np.sin(2*np.pi*480*T))*env(1,3)*.3
S_['사이렌']=np.sin(2*np.pi*np.cumsum(900+400*np.sin(2*np.pi*.4*T))/SR)*.4
m=np.zeros(len(T))
for k in range(120):
    a=int(k*.25*SR);f=220*2**(r.integers(0,24)/12);t=np.arange(int(.4*SR))/SR;z=sum(np.sin(2*np.pi*f*h*t)/h for h in(1,2,3,4))*np.exp(-t*6)*.25;m[a:a+len(z)]+=z[:len(m)-a]
S_['가락']=m
c=np.zeros(len(T));
for k in range(40):a=r.integers(len(T)-900);c[a:a+800]+=r.normal(size=800)*np.exp(-np.arange(800)/120)*.6
S_['딸깍 두드림']=c
b=r.normal(size=len(T));S_['바람']=np.convolve(b,np.ones(60)/60,'same')*(1+np.sin(2*np.pi*.7*T))*.5
tot=0
for k,y in S_.items():
    y=np.concatenate([np.zeros(WIN),y]);out=[]
    for q in(0,.002):
        w=torch.tensor((y+r.normal(size=len(y))*q).astype('f4')).unfold(0,WIN,1280)
        with torch.no_grad():s=torch.sigmoid(n(nrm(feat(w)))).numpy()
        c_=0;i=0
        while i<=len(s)-3:
            if (s[i:i+3]>.85).all():c_+=1;i+=37
            else:i+=1
        out.append(c_);tot+=c_
    if sum(out):print(k,'30초에 켜짐',out)
print('종류',len(S_),'합',tot)
