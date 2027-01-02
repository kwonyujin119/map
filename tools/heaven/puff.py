# 천상세계 구름 덩어리 그림판(가로 4 × 세로 2). 빨강 = 위에서 드는 빛, 초록 = 왼쪽, 파랑 = 오른쪽, 투명도 = 짙기 → 앱에서 시간대 색으로 다시 비춘다
import numpy as np, sys; from scipy.ndimage import map_coordinates, gaussian_filter; from scipy.spatial import cKDTree; from PIL import Image; from multiprocessing import Pool
N=96; rng=np.random.default_rng(11)
def wor(n):
    p=(np.stack(np.meshgrid(*[np.arange(n)]*3,indexing='ij'),-1)+rng.random((n,n,n,3)))/n; t=cKDTree(p.reshape(-1,3)%1,boxsize=1); c=(np.arange(N)+.5)/N; G=np.stack(np.meshgrid(c,c,c,indexing='ij'),-1); return 1-np.clip(t.query(G.reshape(-1,3),workers=4)[0].reshape(N,N,N).astype(np.float32)*n,0,1)
W1=.6*wor(4)+.28*wor(8)+.12*wor(16); W2=.6*wor(7)+.4*wor(15)
s3=lambda V,P,sc: map_coordinates(V,(P*(N/sc)).reshape(3,-1),order=1,mode='grid-wrap').reshape(P.shape[1:])
CW,CH=512,384; ASP=CW/CH
def cell(k):
    r=np.random.default_rng(40+k*7); wide=1.15 if k<4 else 1.25; n=[16,20,13,18,22,15,17,12][k]; B=[]
    for i in range(n): # 아래가 넓고 위로 솟는 덩어리들
        u=r.uniform(-1,1); h=(1-abs(u)**1.6)*r.uniform(.15,1)**.8*1.25*([.9,.7,1,.6,.45,.5,.38,.8][k]); B.append((u*.80*wide,-.52+h*.95,r.uniform(-.35,.35),r.uniform(.17,.33)*(1.1-.35*h)))
    for u in np.linspace(-.62,.62,5): B.append((u*wide,-.50+.22*(1-abs(u))*r.uniform(.4,1.3),r.uniform(-.1,.1),.27-.10*abs(u)))
    B=np.array(B); off=r.random(3)*3
    def dens(P,det=True):
        m=np.full(P.shape[1:],9.,np.float32)
        for x,y,z,R in B: m=np.minimum(m,np.sqrt((P[0]-x)**2+((P[1]-y)*1.08)**2+(P[2]-z)**2)-R)
        q=P+off[:,None,None]; d=-m*3.2+(s3(W1,q,1.15)-.42)*1.25
        if det: d=d-.42*(1-s3(W2,q,.42))*(1-np.clip(d,0,1))
        fl=np.clip((P[1]+.72)/.22,0,1); return np.clip(d*2.2,0,1)*fl*np.clip((1.28-np.abs(P[0]))/.12,0,1)*np.clip((.97-P[1])/.1,0,1)
    X,Y=np.meshgrid((np.arange(CW)+.5)/CW*2*ASP-ASP,1-(np.arange(CH)+.5)/CH*2); n=64; dt=2.0/n; T=np.ones(X.shape,np.float32); L=np.zeros((3,)+X.shape,np.float32); j=r.random(X.shape)
    S=[np.array(v)/np.linalg.norm(v) for v in([.1,1,.25],[-1,.35,.3],[1,.35,.3])]
    for i in range(n):
        P=np.stack([X,Y,1-(i+j)*dt]).astype(np.float32); d=dens(P); a=1-np.exp(-d*dt*16)
        if a.max()<1e-4: continue
        for c,s in enumerate(S):
            od=sum(dens(P+s[:,None,None]*st,False)*w for st,w in((.05,.07),(.13,.10),(.28,.18),(.5,.26))); L[c]+=T*a*(np.exp(-od*7.5)*(1-.45*np.exp(-d*6))*.86+.14*np.exp(-od*1.2))
        T*=1-a
    al=1-T; L=L/np.maximum(al,1e-3); im=np.zeros((CH,CW,4),np.float32)
    w=np.clip(al*4,0,1)
    for c in range(3): im[...,c]=gaussian_filter(L[c]*w,6)/np.maximum(gaussian_filter(w,6),1e-3)*(1-w)+L[c]*w
    im[...,3]=al; return im
if __name__=='__main__':
    with Pool(4) as p: R=p.map(cell,range(8))
    A=np.concatenate([np.concatenate(R[:4],1),np.concatenate(R[4:],1)],0); print(A[...,:3][A[...,3]>.5].mean(0),A[...,3].mean()); A[...,:3]=np.clip(A[...,:3]*1.3,0,1)**(1/1.6)
    I=(np.clip(A,0,1)*255).astype(np.uint8); Image.fromarray(I).save('puff.png'); Image.fromarray(I).save('puff.webp',quality=70,alpha_quality=70)
    c=A[...,:1]*[1,.97,.92]*.75+A[...,1:2]*[.9,.6,.75]*.25+A[...,2:3]*[.5,.6,.9]*.18; bg=np.array([.36,.58,.86]); Image.fromarray((np.clip(bg*(1-A[...,3:])+c*A[...,3:],0,1)*255).astype(np.uint8)).save('puffv.png')
