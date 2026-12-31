import sys,json,os,re,glob,random,numpy as np,sherpa_onnx as so
from concurrent.futures import ThreadPoolExecutor
from scipy.signal import resample_poly
random.seed(7);rng=np.random.default_rng(7);M=os.path.abspath('../tts/model')+'/'
raw=open(M+'voice.bin','rb').read();H=raw[:48];F=np.frombuffer(raw[48:],'f4').copy();T=F[:128000].reshape(10,-1);P=F[128000:].reshape(10,-1)
TR=[0,1,2,3,5,6,7,8]      # 4번과 9번 목소리는 시험용으로 빼 둔다
def bank(b,pure=False):
    d=f'bank{b}/';os.makedirs(d,exist_ok=True)
    for f in os.listdir(M):
        if f!='voice.bin' and not os.path.exists(d+f):os.symlink(M+f,d+f)
    if pure:W=np.eye(10)
    else:
        W=np.zeros((10,10))
        for i in range(10):
            k=rng.choice(TR,rng.integers(1,4),replace=False);w=rng.dirichlet(np.ones(len(k)))*1.0
            if len(k)==2 and rng.random()<.4:w=np.array([1.25,-.25])
            W[i,k]=w
    open(d+'voice.bin','wb').write(H+(W@T).astype('f4').tobytes()+(W@P).astype('f4').tobytes());return d
def mk(d):
    c=so.OfflineTtsConfig();c.model.supertonic=so.OfflineTtsSupertonicModelConfig(*[d+f for f in("duration_predictor.onnx","text_encoder.onnx","vector_estimator.onnx","vocoder.onnx","tts.json","unicode_indexer.bin","voice.bin")]);c.model.num_threads=1;return so.OfflineTts(c)
txt=[]
for f in glob.glob('../../../test0/decks/*.json'):
    for s in re.findall(r'"((?:[^"\\]|\\.){12,200})"',open(f,encoding='utf-8').read()):
        s=re.sub(r'<[^>]+>|\\n|\\.',' ',s)
        for q in re.split(r'[.?!\n]',s):
            q=re.sub(r'\s+',' ',q).strip()
            if 12<len(q)<45 and len(re.findall('[가-힣 ]',q))/len(q)>.93:txt.append(q)
txt=sorted(set(t for t in txt if '후드' not in t));random.shuffle(txt)
words=sorted(set(w for t in txt[:3000] for w in t.split() if 2<=len(w)<=4));random.shuffle(words)
HARD='푸드 우드 무드 누드 구두 호두 부두 후추 후보 후배 후반 후회 후기 훈련 훌륭 휴가 휴대폰 하드 카드 보드 코드 모드 노드 패드 헤드 로드 골드 샌드 밴드 브랜드 두부 그두 후 드 두드러기 후들후들 후다닥 후루룩 드라마 드디어 흐드러진 하루 하두 허드렛일 호스 화두 휴지 부드럽게 구드 주드 수두 루트 후끈 우두커니 오후두시 이후도 전후두 그후도 직후 추후 후임 훗날 푸들 푸르다 무드등 모두 만두 자두 앵두 연두 누구도 아무도 나도 너도 하늘 호루라기 홀드 홀로 필드 월드 올드 쉴드 빌드 푸시 후원 북두 유두 어두운 구도 부도 수도 후도 호도 휴도'.split()
POS=['후드','후드.','후드!','후드?','후드야','후드야.','후드님','헤이 후드']
jobs=[]
NB=12
for b in range(NB):
    for i in range(140):jobs.append(('p',b,random.choice(POS[:4] if i<95 else POS[4:]),i%10,random.uniform(.85,1.35)))
    for i in range(110):jobs.append(('w',b,(random.choice(HARD) if i<75 else random.choice(words)),i%10,random.uniform(.85,1.3)))
    for i in range(38):jobs.append(('n',b,txt.pop(),i%10,random.uniform(.95,1.3)))
for v in(4,9):
    for t in POS:
        for sp in(.9,1.05,1.2):jobs.append(('p','t',t,v,sp))
    for t in HARD:jobs.append(('w','t',t,v,1.05))
    for i in range(45):jobs.append(('n','t',txt.pop(),v,1.1))
random.shuffle(jobs);jobs.sort(key=lambda j:str(j[1]))
def grp(a):
    b,js=a;t=mk(f'bank{b}/');o=[]
    for j in js:
        g=so.GenerationConfig();g.sid,g.speed,g.num_steps,g.extra=j[3],j[4],5,{"lang":"ko"}
        x=t.generate(j[2],g);y=resample_poly(np.array(x.samples,'f4'),160,441);y=y/max(abs(y).max(),1e-3)*.5;k=np.where(np.convolve(abs(y),np.ones(160)/160,'same')>.012)[0]
        o.append((y[max(0,k[0]-160):k[-1]+320]*32767).astype('i2') if len(k) else np.zeros(1600,'i2'))
    np.savez(f'g{b}.npz',*o);json.dump(js,open(f'g{b}.json','w'));print(b,len(js),flush=True)
B={}
for j in jobs:B.setdefault(j[1],[]).append(j)
for b in B:
    bank(b,b=='t')
with ThreadPoolExecutor(3) as ex:list(ex.map(grp,B.items()))
print('끝')
