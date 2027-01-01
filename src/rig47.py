# 47 AI 원본 그림(assets/47ai.webp)을 머리(눈을 지운 바이저) · 통짜 소매 · 손 다섯 가지 · 태블릿 · 몸통 조각으로 나눠 assets/47rig2.webp 를 만든다(원본은 그대로 둔다).
import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFilter
P='assets/47ai.webp'; im=np.array(Image.open(P).convert('RGBA')).astype(np.float32); H,W=im.shape[:2]
def poly(pts,blur=.7):
    m=Image.new('L',(W*4,H*4),0); ImageDraw.Draw(m).polygon([(x*4,y*4) for x,y in pts],fill=255); m=m.resize((W,H),Image.LANCZOS); return np.array(m.filter(ImageFilter.GaussianBlur(blur))).astype(np.float32)/255
def lay(m,src=im): o=src.copy(); o[...,3]*=m; return o
# 머리: 옷깃 선 위
collar=[(100,172),(118,181),(126,187),(140,191.5),(165,195.5),(176,194),(200,188),(230,180),(262,169),(291,153.5)]
headM=poly([(80,0),(340,0),(340,150),(300,150)]+collar[::-1]+[(80,150)])
# 오른쪽(화면) 팔
arm=[(289,196),(284,206),(282,222),(281,250),(284,280),(286,300),(289,318),(296,326),(296,338),(292,350),(291,372),(291,394),(294,402),(286,412),(278,420),(278,448),(288,452),(288,462),(296,476),(330,482),(369,470),(369,190),(300,190)]
armM=poly(arm)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
PX,PY=312,238; armM*=np.where(yy<PY,np.clip(34-np.hypot(xx-PX,yy-PY)+.5,0,1),1)          # 어깨를 둥글게(남는 모서리는 몸통에 둔다)
rgb=im[...,:3]; glove=np.clip((135-rgb.max(-1))/25,0,1)*np.clip((45-(rgb.max(-1)-rgb.min(-1)))/12,0,1); glove=cv2.GaussianBlur(cv2.morphologyEx((glove>.5).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)).astype(np.float32),(0,0),.7)
armM*=np.where((yy>400)&(xx<300)|(yy>420),glove,1)
# 왼쪽(화면) 앞팔과 태블릿
tab=[(0,222),(62,229),(66,240),(84,274),(96,300),(107,326),(107,331),(103,345),(104,352),(100,362),(40,350),(0,300)]
tabM=poly(tab)
a=im[...,3]/255
body=im.copy()
# 몸통 옆 메우기: 줄마다 바로 옆 옷 색을 이어 붙이고 바깥으로 갈수록 어둡게
edge=lambda y: np.interp(y,[196,210,230,300,345,400,456,478,482],[296,308,312,305,299,300,303,317,318])
for y in range(196,482):
    e=edge(y); sx=275 if y<456 else 262
    if 300<=y<=346: base=im[290:299,262:270,:3].mean((0,1))
    else: base=im[max(0,y-1):y+2,sx-5:sx+1,:3].mean((0,1))
    if 395<=y<420 : base=im[min(y,455)-1:y+2,266:272,:3].mean((0,1))
    for x in range(270 if y>300 else 276,int(e)+2):
        k=max(armM[y,x],0)
        if x<276 and not(300<=y<=346): continue
        if k<.02: continue
        t=np.clip((x-276)/(e-276),0,1); c=base*(1-.42*t**2)
        cov=np.clip(e-x,0,1); body[y,x,:3]=body[y,x,:3]*(1-k)+c*k; body[y,x,3]=body[y,x,3]*(1-k)+255*cov*k
    for x in range(int(e)+2,W): body[y,x,3]*=(1-armM[y,x])
# 왼쪽: 태블릿 뒤 소매
for y in range(215,365):
    e0=np.interp(y,[215,240,275,300,345,352],[108,94,82,80,92,104]); 
    for x in range(0,110):
        k=tabM[y,x]
        if k<.02: continue
        cov=np.clip(x-e0,0,1) if y<352 else 0; t=np.clip((106-x)/(106-e0+1),0,1)
        c=np.array([178,134,62.])*(1-.45*t); 
        body[y,x,:3]=body[y,x,:3]*(1-k)+c*k; body[y,x,3]=body[y,x,3]*(1-k)+255*cov*k
# 옷깃 안쪽 어두운 면
hb=headM; inner=poly([(120,182),(150,172),(200,162),(250,152),(289,152),(262,171),(200,190),(165,197),(140,193)],1)
for c,v in enumerate((58,38,16)): body[...,c]=body[...,c]*(1-hb)+v*hb
body[...,3]=body[...,3]*(1-hb)+255*inner*hb
# 머리: 옷깃에 가린 아래쪽을 둥글게 이어 그림
head=lay(headM)
line=np.interp(np.arange(W),[p[0] for p in collar],[p[1] for p in collar])
for x in range(118,284):
    L=int(line[x])-4; bot=195+ -((x-196)/88)**2*46+14
    src=im[L-3:L,x,:3].mean(0)
    for y in range(L,int(bot)+1):
        t=(y-L)/30; head[y,x,:3]=src*(1-.35*t); head[y,x,3]=255*np.clip(bot-y,0,1)
coat=((head[...,0]-head[...,2])>45)&(head[...,0]<235)&(yy>148)&(xx<290)&((head[...,0]-head[...,1])>8); head[...,3]*=1-cv2.GaussianBlur(cv2.dilate(coat.astype(np.uint8),np.ones((3,3),np.uint8)).astype(np.float32),(0,0),.6)
# 눈 지운 바이저: 눈은 화면에서 그린다(표정)
em=np.zeros((H,W),np.uint8)
for cx,cy,rx,ry in [(131.5,123,14.5,19),(216,107,21,18)]: em[((xx-cx)/rx)**2+((yy-cy)/ry)**2<1]=255
hv=head.copy(); hv[...,:3]=cv2.inpaint(np.clip(head[...,:3],0,255).astype(np.uint8),em,7,cv2.INPAINT_TELEA)
k=cv2.GaussianBlur(em.astype(np.float32)/255,(0,0),1.5)[...,None]; hv[...,:3]=hv[...,:3]*(1-k)+cv2.GaussianBlur(hv[...,:3],(0,0),3)*k
# 발밑에 그려져 있던 그림자를 지운다(움직이는 그림자는 화면에서 그린다)
A=body[...,3]; low=(yy>625); solid=cv2.GaussianBlur((A>170).astype(np.float32),(0,0),.9); body[...,3]=np.where(low,255*np.clip((solid-.3)*1.9,0,1),A)
# 소매: 어깨에서 손목까지 한 장. 손은 소매 끝 아래에 끼운다
slv=lay(armM*(1-np.where(yy>392,glove,0))); fist=lay(armM*np.where(yy>386,glove,0))
# 장갑 낀 손: 마디를 둥근 막대로 세우고 높이에서 빛을 계산한다. 손목(45, 12)에서 손가락이 아래로 뻗은 모습
def hand(caps,seams=(),w=100,h=120,q=4):
    X,Y=np.meshgrid((np.arange(w*q)+.5)/q,(np.arange(h*q)+.5)/q); Z=np.full(X.shape,-9.,np.float64); E=np.zeros(X.shape)
    for (ax,ay,ra,bx,by,rb,z) in caps:
        dx,dy=bx-ax,by-ay; t=np.clip(((X-ax)*dx+(Y-ay)*dy)/(dx*dx+dy*dy+1e-6),0,1); r=ra+(rb-ra)*t; d=np.hypot(X-ax-dx*t,Y-ay-dy*t)
        zz=np.where(d<r,np.sqrt(np.maximum(r*r-d*d,0))*.8+z,-9); E=np.maximum(E,np.clip((r-d)*1.5,0,1)); m=np.maximum(Z,zz); soft=np.clip(2.2-np.abs(Z-zz),0,2.2)**2*.11; Z=np.where((Z>-8)&(zz>-8),m+soft,m)
    Zs=cv2.GaussianBlur(np.where(Z<-8,-2,Z),(0,0),q*.55); gy,gx=np.gradient(Zs*q/1.0); gx/=1; gy/=1; n=np.stack([-gx,-gy,np.full_like(gx,1.25)],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True)
    L=np.array([.45,-.55,.7]); L/=np.linalg.norm(L); dif=np.clip((n*L).sum(-1),0,1); hv_=L+np.array([0,0,1.]); hv_/=np.linalg.norm(hv_); sp=np.clip((n*hv_).sum(-1),0,1)**14
    c=14+46*dif+46*sp; c=c*(.55+.45*np.clip(E*1.,0,1))
    for (ax,ay,bx,by) in seams:
        dx,dy=bx-ax,by-ay; t=np.clip(((X-ax)*dx+(Y-ay)*dy)/(dx*dx+dy*dy),0,1); d=np.hypot(X-ax-dx*t,Y-ay-dy*t); c=c*(1-.5*np.exp(-(d/.55)**2))+14*np.exp(-((d-1.3)/.6)**2)
    o=np.stack([c*.97,c*.99,c*1.05,np.clip(E,0,1)*255],-1).astype(np.float32); p=o[...,:3]*o[...,3:]/255; p=cv2.resize(p,(w,h),interpolation=cv2.INTER_AREA); a=cv2.resize(o[...,3],(w,h),interpolation=cv2.INTER_AREA); return np.dstack([p/np.maximum(a[...,None]/255,1e-3),a])
CUFF=[(26,13,9,66,13,9,2),(28,22,7,64,22,7,1)]; PALM=[(33,42,16,59,42,16,0),(32,62,13.5,59,62,13.5,0),(40,50,16,52,52,16,-2)]
OPEN=hand(CUFF+PALM+[(25,67,9.2,13,91,8,1),(39,71,9.6,34,105,8.4,2),(53,71,9.6,57,105,8.4,2),(66,65,9,80,91,7.6,1),(64,42,10.5,88,54,8.6,3)],[(27,57,64,58),(38,36,54,50)])       # 편 손(엄지가 오른쪽)
FLAT=hand(CUFF+PALM+[(26,66,9,26,98,7.8,1),(39,71,9.2,40,107,8,2),(52,71,9.2,53,106,8,2),(65,66,8.6,64,96,7.4,1),(66,42,10,75,66,7.6,3)],[(27,57,64,57)])                # 모은 손
POINT=hand(CUFF+PALM+[(28,66,10,29,72,9.4,3),(41,68,10.4,42,75,10,4),(54,68,10.2,54,74,9.8,4),(65,64,9.4,70,108,7.8,1),(65,44,11,52,64,8.6,7)],[(27,57,60,57)])                # 검지만 편 손
THUMB=hand(CUFF+PALM+[(29,66,10.4,30,73,9.8,3),(42,68,10.6,43,75,10,4),(54,68,10.6,54,75,10,4),(65,64,10,65,70,9.4,3),(66,42,11.5,90,31,9,3)],[(27,57,64,57)])               # 엄지 편 손
fist[...,3]*=np.where((xx<281)&(yy<404),0,1); slv[...,3]*=np.where((yy>396)&(xx<290),0,1)
S={'body':body,'head':hv,'slv':slv,'fist':fist,'tab':lay(tabM)}
boxes={'body':(0,140,W,H),'head':(80,0,330,230),'slv':(270,185,W,410),'fist':(270,380,W,485),'tab':(0,215,112,365)}; pos={'body':(0,0),'head':(370,0),'slv':(370,232),'fist':(472,232),'tab':(574,232)}
out=Image.new('RGBA',(824,582)); im8=lambda a: Image.fromarray(np.clip(a,0,255).astype(np.uint8))
for k,b in boxes.items(): out.paste(im8(S[k]).crop(b),pos[k])
for k,(x,y) in zip((OPEN,FLAT,POINT,THUMB),((622,0),(722,0),(622,120),(722,120))): out.paste(im8(k),(x,y))
out.save('assets/47rig2.webp',quality=92,method=6,exact=False); print(boxes,pos)
