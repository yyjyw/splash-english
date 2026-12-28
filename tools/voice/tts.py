#!/usr/bin/env python3
# 목소리 만들기: lines.json 의 말을 인물별 목소리로 읽어 cache/ 에 wav 로 둔다. 이미 있는 것은 건너뛴다
# 쓰는 법: python tts.py <작업 폴더> [몇 번째 일꾼] [일꾼 수]
import sys, os, json, hashlib, numpy as np
from scipy.signal import resample_poly
from fractions import Fraction
W = sys.argv[1]; me = int(sys.argv[2]) if len(sys.argv) > 2 else 0; n = int(sys.argv[3]) if len(sys.argv) > 3 else 1
# 인물: (바탕 목소리, 빠르기, 키) — 키를 올리면 작은 아이 목소리가 된다
VOICE = {'ollie': ('af_heart', .92, 1.0), 'pip': ('af_nova', .98, 1.26), 'bean': ('af_sky', .96, 1.36), 'miso': ('af_aoede', .95, 1.20), 'dad': ('am_michael', .96, .93), 'max': ('am_puck', 1.0, 1.18), 'flap': ('bm_fable', .96, 1.08)}
SR = 24000
def text_of(l):
    t = l['text']
    if l['kind'] == 'a': return t.rstrip(',') + '…'
    if l['kind'] == 'w' and t[-1].isalnum(): return t + '.'
    return t
def tag(l): v = VOICE[l['who']]; return hashlib.md5(json.dumps([text_of(l), v, l['kind'] == 'w', 3]).encode()).hexdigest()[:14]
def trim(a, th=.012, pre=.02, post=.07):
    f = 240; e = np.array([np.sqrt(np.mean(a[i:i + f] ** 2)) for i in range(0, max(1, len(a) - f), f)]); on = np.where(e > th)[0]
    if not len(on): return a
    s = max(0, on[0] * f - int(pre * SR)); t = min(len(a), (on[-1] + 1) * f + int(post * SR)); a = a[s:t].copy(); k = min(120, len(a) // 4); a[:k] *= np.linspace(0, 1, k); m = min(int(.04 * SR), len(a) // 3); a[-m:] *= np.linspace(1, 0, m) ** 1.5; return a
def level(a):   # 크기 고르기: 소리가 나는 부분의 크기를 같게
    f = 480; e = np.array([np.mean(a[i:i + f] ** 2) for i in range(0, max(1, len(a) - f), f)]); v = e[e > e.max() * .06]; r = np.sqrt(v.mean()) if len(v) else .1; a = a * (.135 / max(r, 1e-4)); p = np.abs(a).max(); return np.tanh(a * 1.05) / 1.02 if p > .93 else a
def make(K, l):
    b, sp, key = VOICE[l['who']]; sp = sp * (.92 if l['kind'] == 'w' else 1); a, sr = K.create(text_of(l), voice=b, speed=max(.5, sp / key), lang='en-gb' if b[0] == 'b' else 'en-us'); a = np.asarray(a, dtype=np.float64)
    if key != 1: q = Fraction(1 / key).limit_denominator(60); a = resample_poly(a, q.numerator, q.denominator)
    return level(trim(a))
if __name__ == '__main__':
    import onnxruntime as ort, soundfile as sf
    from kokoro_onnx import Kokoro
    o = ort.SessionOptions(); o.intra_op_num_threads = 2; s = ort.InferenceSession(W + '/model/kokoro-v1.0.onnx', o, providers=['CPUExecutionProvider']); K = Kokoro.from_session(s, W + '/model/voices-v1.0.bin'); os.makedirs(W + '/cache', exist_ok=True)
    L = {tag(l): l for l in json.load(open(sys.argv[4] if len(sys.argv) > 4 else W + '/lines.json'))}; todo = [t for i, t in enumerate(sorted(L)) if i % n == me and not os.path.exists(f'{W}/cache/{t}.wav')]; print(len(todo), 'to make', flush=True)
    for i, t in enumerate(todo):
        a = make(K, L[t]); sf.write(f'{W}/cache/{t}.tmp.wav', a.astype(np.float32), SR, subtype='PCM_16'); os.replace(f'{W}/cache/{t}.tmp.wav', f'{W}/cache/{t}.wav')
        if i % 25 == 24: print(i + 1, flush=True)
    print('done', flush=True)
