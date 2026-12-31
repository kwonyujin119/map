"""후드의 대답을 미리 녹음한다: python3 src/voice.py <모델 폴더> <문구.json>  →  assets/voice/<번호>.mp3
문구.json 은 화면에서 document.querySelector('.ci.jv')._j.phrases() 가 돌려주는 [[글, 번호], …].
모델: Supertonic 3(Supertone, OpenRAIL-M) · 엔진: sherpa-onnx(Apache-2.0) · 8번 목소리. ffmpeg 필요."""
import json, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np, sherpa_onnx as so

M, SID = sys.argv[1].rstrip("/") + "/", 8
D, U = " 일이삼사오육칠팔구", ["영", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열", "열한", "열두"]
num = lambda n: "영" if n == 0 else (("" if n < 20 else D[n // 10]) + ("십" if n >= 10 else "") + (D[n % 10] if n % 10 else ""))
READ = [("인천소방학교 · 41 플랫폼", "인천소방학교 사일 플랫폼"), ("eh 자료실", "이에이치 자료실"), ("GitHub test0를", "깃허브 테스트를"), ("GitHub map를", "깃허브 맵을"), ("GitHub test0", "깃허브 테스트"), ("GitHub map", "깃허브 맵"), ("47", "사칠"), ("3D · ", "쓰리디 "), ("DPV", "디피브이")]
def read(t):
    for a, b in READ: t = t.replace(a, b)
    t = re.sub(r"(\d+)시", lambda m: (U[int(m[1])] if int(m[1]) <= 12 else num(int(m[1]))) + " 시", t)
    return re.sub(r"(\d+)분", lambda m: num(int(m[1])) + " 분", t)
c = so.OfflineTtsConfig()
c.model.supertonic = so.OfflineTtsSupertonicModelConfig(*[M + f for f in ("duration_predictor.onnx", "text_encoder.onnx", "vector_estimator.onnx", "vocoder.onnx", "tts.json", "unicode_indexer.bin", "voice.bin")])
c.model.num_threads = 4
tts = so.OfflineTts(c)
def one(t):
    g = so.GenerationConfig(); g.sid, g.speed, g.num_steps, g.extra = SID, 1.05, 16, {"lang": "ko"}
    a = tts.generate(read(t), g); y, sr = np.array(a.samples, dtype=np.float32), a.sample_rate
    e = np.convolve(np.abs(y), np.ones(441) / 441, "same"); k = np.where(e > .008)[0]          # 앞뒤 침묵 자르기
    return y[max(0, k[0] - sr // 40):k[-1] + sr // 12], sr
def save(a):
    y, sr, f = a; y = y / max(1e-6, np.sqrt((y[np.abs(y) > .02] ** 2).mean())) * .13; y = np.clip(y, -.95, .95)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-ar", "24000", "-b:a", "48k", "-map_metadata", "-1", f], input=y.astype(np.float32).tobytes(), check=True)
with ThreadPoolExecutor(3) as ex:
    for t, i in json.load(open(sys.argv[2], encoding="utf-8")):
        y, sr = one(t); n = len(re.findall("[가-힣]", read(t))); print(f"{i}\t{len(y)/sr:.2f}초\t{len(y)/sr/n:.3f}\t{read(t)}", flush=True); ex.submit(save, (y, sr, f"assets/voice/{i}.mp3"))
