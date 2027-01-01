# 뭉게구름 둘레 그림: 구름 층을 따라가며 햇빛이 얼마나 통과하는지 더한다
import sys
SH=float(sys.argv[1]) if len(sys.argv)>1 else 0
import numpy as np; from scipy.ndimage import map_coordinates,gaussian_filter,zoom; from PIL import Image
rng=np.random.default_rng(5); N=96
def per(f):
    o=np.zeros((N,)*3,np.float32);a=1
    for i in range(4):
        n=f*2**i
        if n>N//2: break
        g=rng.random((n,)*3).astype(np.float32); c=np.arange(N)*n/N; G=np.stack(np.meshgrid(c,c,c,indexing='ij')); o+=a*map_coordinates(g,G.reshape(3,-1),order=3,mode='grid-wrap',output=np.float32).reshape(N,N,N);a*=.5
    return (o-o.min())/(o.max()-o.min())
def wor(n):
    p=(np.stack(np.meshgrid(*[np.arange(n)]*3,indexing='ij'),-1)+rng.random((n,n,n,3)))/n; from scipy.spatial import cKDTree; t=cKDTree(p.reshape(-1,3)%1,boxsize=1); c=(np.arange(N)+.5)/N; G=np.stack(np.meshgrid(c,c,c,indexing='ij'),-1); d=t.query(G.reshape(-1,3),workers=4)[0].reshape(N,N,N).astype(np.float32); return 1-np.clip(d*n,0,1)
B=per(4); W1=.625*wor(5)+.25*wor(10)+.125*wor(20); D=.6*wor(8)+.4*wor(16); base=np.clip(B*.45+W1*.75,0,1.2)
def s3(V,P,sc): return map_coordinates(V,(P*(N/sc)).reshape(3,-1),order=1,mode='grid-wrap').reshape(P.shape[1:])
Wd,Ht=2048,720; az=np.deg2rad(((np.arange(Wd)+.5)/Wd-.5)*124+SH); el=np.deg2rad(1.0+((np.arange(Ht)+.5)/Ht)[::-1]**1.25*49); S0=np.array([-.80,.46,.30]);S0/=np.linalg.norm(S0)
b0,b1=1500.,3300.; COV=per(3)[:,:,0]
def dens(P,det=True):
    h=np.clip((P[1]-b0)/(b1-b0),0,1); cv=map_coordinates(COV,np.stack([P[0],P[2]]).reshape(2,-1)*(N/26000.),order=1,mode='grid-wrap').reshape(h.shape); cv=np.clip((cv-.57)/.26,0,1); top=.18+.82*cv; sh=np.clip(h/.07,0,1)*np.clip((top-h)/.30,0,1); d=s3(base,P,3600.)*sh-(1.0-.60*cv)*.70
    if det: d=d-.16*(1-s3(D,P,900.))*(1-np.clip(d*3,0,1))
    return np.clip(d*3.2,0,1)
def row(rows):
    E,A=np.meshgrid(el[rows],az,indexing='ij'); dr=np.stack([np.cos(E)*np.sin(A),np.sin(E),-np.cos(E)*np.cos(A)]); ca,sa=np.cos(np.deg2rad(SH)),np.sin(np.deg2rad(SH)); S=np.array([S0[0]*ca-S0[2]*sa,S0[1],S0[0]*sa+S0[2]*ca]); t0=b0/dr[1]; t1=np.minimum(b1/dr[1],t0+14000); n=72; dt=(t1-t0)/n; T=np.ones(E.shape,np.float32); L=np.zeros(E.shape,np.float32); mu=(dr*S[:,None,None]).sum(0); ph=.55+.45*np.clip(mu,0,1)**6*2.2; j=rng.random(E.shape)
    for i in range(n):
        P=dr*(t0+(i+j)*dt); d=dens(P)
        if d.max()<=0: continue
        od=0
        for k,st in enumerate((90,200,420,800)): od=od+dens(P+S[:,None,None]*st,False)*(70,130,260,480)[k]
        h=np.clip((P[1]-b0)/(b1-b0),0,1); sun=(np.exp(-od*.011)+.28*np.exp(-od*.0028))*ph*(1-.55*np.exp(-d*9)); amb=.34+.34*h; a=1-np.exp(-d*dt*.012); L+=T*a*(sun*.82+amb); T*=1-a
    far=np.exp(-t0/26000); al=(1-T)*np.clip((far-.06)/.3,0,1); return L/np.maximum(1-T,1e-3),al
from multiprocessing import Pool
if __name__=='__main__':
    with Pool(3) as p: R=p.map(row,[range(i,min(Ht,i+16)) for i in range(0,Ht,16)])
    L=np.concatenate([r[0] for r in R]);a=np.concatenate([r[1] for r in R]); print(L[a>.5].min(),L[a>.5].max(),a.mean()); L=gaussian_filter(L,.6);a=gaussian_filter(a,.6); g=np.clip(L/1.5,0,1)**(1/2.2); im=np.zeros((Ht,Wd,4),np.uint8); im[...,:3]=(g*255)[...,None]; im[...,3]=a*255; Image.fromarray(im).save('sky.png'); Image.fromarray(im).save('sky.webp',quality=62,alpha_quality=60)
    bg=np.array([[88,140,196]])*np.ones((Ht,Wd,1)); Image.fromarray((bg*(1-a[...,None])+im[...,:3]*a[...,None]).astype(np.uint8)).save('skyv.png')
