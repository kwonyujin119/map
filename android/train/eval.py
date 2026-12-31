import sys;from train import *
torch.set_num_threads(4);n=Net();n.load_state_dict(torch.load('hood.pt'));n.eval()
X,J=load('t');rng=np.random.default_rng(5)
def scores(y,hop=1280):
    y=np.concatenate([np.zeros(WIN,'f4')+rng.normal(size=WIN)*1e-4,y]).astype('f4');w=torch.tensor(y).unfold(0,WIN,hop)
    with torch.no_grad():return torch.sigmoid(torch.cat([n(nrm(feat(b))) for b in w.split(512)])).numpy()
def wrap(x,snr):
    z=np.zeros(len(x)+12000,'f4');z[4000:4000+len(x)]=x;s=np.sqrt((x**2).mean());return z+noise(len(z))*s*10**(-snr/20)
hit=lambda s,t,m:any(all(s[i:i+m]>t) for i in range(len(s)-m+1))
import collections
sc={q:[(j,scores(wrap(x,q))) for x,j in zip(X,J) if j[0]!='n' and j[2] not in SKIP] for q in(25,8)}
L=np.concatenate([np.concatenate([x*.6,np.zeros(4000,'f4')]) for x,j in zip(X,J) if j[0]=='n']);ls=scores(L+noise(len(L))*.004);hrs=len(L)/SR/3600
L2=np.concatenate([x for b in(3,7,11) for x,j in zip(*load(b)) if j[0]=='n']);l2=scores(L2)
def ev(s,t,m):
    c=0;i=0
    while i<=len(s)-m:
        if all(s[i:i+m]>t):c+=1;i+=12
        else:i+=1
    return c
print('시험 말소리',round(hrs*60,1),'분, 학습 말소리',round(len(L2)/SR/60,1),'분')
for m in(1,2,3):
    for t in(.5,.7,.85,.93,.97):
        r=[]
        for q in(25,8):
            p=[hit(s,t,m) for j,s in sc[q] if j[0]=='p'];w=[j[2] for j,s in sc[q] if j[0]=='w' and hit(s,t,m)];r.append(f'{q}dB 맞춤 {sum(p)}/{len(p)} 헷갈림 {len(w)}/{sum(j[0]=="w" for j,_ in sc[q])} {collections.Counter(w).most_common(4)}')
        print(m,t,' | '.join(r),'| 말소리 오작동',ev(ls,t,m),ev(l2,t,m))
