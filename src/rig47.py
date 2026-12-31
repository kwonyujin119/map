# 47 AI 원본 그림(assets/47ai.webp)을 머리 · 팔 · 태블릿 · 몸통 조각으로 나눠 assets/47rig.webp 를 만든다(원본은 그대로 둔다).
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
# 감은 눈
bl=head.copy(); em=np.zeros((H,W),np.uint8)
EYE=[(131.5,123,14,18.5),(216,107,20.5,17.5)]
for cx,cy,rx,ry in EYE: em[((xx-cx)/rx)**2+((yy-cy)/ry)**2<1]=255
rgb=cv2.inpaint(np.clip(bl[...,:3],0,255).astype(np.uint8),em,5,cv2.INPAINT_TELEA); bi=Image.fromarray(rgb).resize((W*4,H*4),Image.LANCZOS); d=ImageDraw.Draw(bi)
for cx,cy,rx,ry in EYE: r=rx*.8; d.arc([(cx-r)*4,(cy-r*.6)*4,(cx+r)*4,(cy+r*1.1)*4],200,340,fill=(190,255,255),width=18)
bl[...,:3]=np.array(bi.resize((W,H),Image.LANCZOS)).astype(np.float32)
# 위팔 · 앞팔(팔꿈치에서 둥글게 겹침)
up=lay(armM); lo=lay(armM); ex,ey=328,322
D=np.hypot(xx-ex,(yy-ey)); up[...,3]*=np.clip(np.where(yy<=ey,1,(44-D)/2+.5),0,1); lo[...,3]*=np.clip(np.where(yy>=ey,1,(41-D)/3+.5),0,1)
S={'body':body,'head':head,'blink':bl,'up':up,'lo':lo,'tab':lay(tabM)}
sheet=Image.new('RGBA',(W*3,H)); boxes={}; 
for k,b in {'body':(0,140,W,H),'head':(80,0,330,230),'blink':(80,0,330,230),'up':(270,185,W,370),'lo':(270,275,W,485),'tab':(0,215,112,365)}.items(): boxes[k]=b
pos={'body':(0,0),'head':(370,0),'blink':(622,0),'up':(370,232),'lo':(472,232),'tab':(574,232)}
out=Image.new('RGBA',(874,582))
for k,b in boxes.items(): out.paste(Image.fromarray(np.clip(S[k],0,255).astype(np.uint8)).crop(b),pos[k])
out.save('assets/47rig.webp',quality=92,method=6,exact=False); print(boxes,pos)
