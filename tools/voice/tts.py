#!/usr/bin/env python3
# 목소리 만들기: lines.json 의 말을 인물별 목소리로 읽어 cache/ 에 wav 로 둔다. 이미 있는 것은 건너뛴다
# 쓰는 법: python tts.py <작업 폴더> [몇 번째 일꾼] [일꾼 수]
import sys, os, json, hashlib, numpy as np
from scipy.signal import resample_poly
from fractions import Fraction
W = sys.argv[1] if len(sys.argv) > 1 else '.'; num = lambda i, d: int(sys.argv[i]) if len(sys.argv) > i and sys.argv[i].isdigit() else d; me, n = num(2, 0), num(3, 1)
# 인물: (바탕 목소리, 빠르기, 키) — 키를 올리면 작은 아이 목소리가 된다
VOICE = {'ollie': ('af_heart', .92, 1.0), 'pip': ('af_nova', .98, 1.26), 'bean': ('af_sky', .96, 1.36), 'miso': ('af_aoede', .95, 1.20), 'dad': ('am_michael', .96, .93), 'max': ('am_puck', 1.0, 1.18), 'flap': ('bm_fable', .96, 1.08)}
SR = 24000
def text_of(l):
    t = l['text']
    if l['kind'] == 'a': return t.rstrip(',') + '…'
    if l['kind'] == 'w' and t[-1].isalnum(): return t + '.'
    return t
# 한두 낱말만 읽히면 앞에 '으' 같은 소리가 붙는다(sun → "a son"). "Now... sun." 으로 읽히고 쉼 뒤만 잘라 쓴다
short = lambda l: l['kind'] == 'w' and len(l['text'].split()) <= 2
def tag(l): v = VOICE[l['who']]; return hashlib.md5(json.dumps([text_of(l), v, l['kind'] == 'w', 3] + (['now', FORM.get(l['text'], 0)] if short(l) else [])).encode()).hexdigest()[:14]
LEAD = ['Now... ', 'Listen: ', 'The word is... ', 'Say it: ']
FORM = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'form.json')))   # 다른 앞말로 읽히는 것이 더 또렷한 낱말: {낱말: LEAD 번호}
def after(a, lead):   # 앞말 뒤의 첫 쉼(50 ms 넘는 조용한 곳) 다음부터 남긴다
    f = 240; e = np.array([np.sqrt(np.mean(a[i:i + f] ** 2)) for i in range(0, len(a) - f, f)]); q = e < .004; i = 0; lo = 30 if lead < 2 else 60
    while i < len(q):
        if not q[i]: i += 1; continue
        j = i
        while j < len(q) and q[j]: j += 1
        if i > lo and j - i >= 5 and j < len(q) - 12: return a[max(0, j - 2) * f:]
        i = j
    return None
def trim(a, th=.012, pre=.02, post=.07):
    f = 240; e = np.array([np.sqrt(np.mean(a[i:i + f] ** 2)) for i in range(0, max(1, len(a) - f), f)]); on = np.where(e > th)[0]
    if not len(on): return a
    s = max(0, on[0] * f - int(pre * SR)); t = min(len(a), (on[-1] + 1) * f + int(post * SR)); a = a[s:t].copy(); k = min(120, len(a) // 4); a[:k] *= np.linspace(0, 1, k); m = min(int(.04 * SR), len(a) // 3); a[-m:] *= np.linspace(1, 0, m) ** 1.5; return a
def level(a):   # 크기 고르기: 소리가 나는 부분의 크기를 같게
    f = 480; e = np.array([np.mean(a[i:i + f] ** 2) for i in range(0, max(1, len(a) - f), f)]); v = e[e > e.max() * .06]; r = np.sqrt(v.mean()) if len(v) else .1; a = a * (.135 / max(r, 1e-4)); p = np.abs(a).max(); return np.tanh(a * 1.05) / 1.02 if p > .93 else a
def make(K, l):
    b, sp, key = VOICE[l['who']]; sp = sp * (.92 if l['kind'] == 'w' else 1); say = lambda t: np.asarray(K.create(t, voice=b, speed=max(.5, sp / key), lang='en-gb' if b[0] == 'b' else 'en-us')[0], dtype=np.float64); a = None
    if short(l):
        n = FORM.get(l['text'], 0)
        for i in [n] + [i for i in range(len(LEAD)) if i != n]:
            a = after(say(LEAD[i] + text_of(l)), i)
            if a is not None: break
    if a is None: a = say(text_of(l))
    if key != 1: q = Fraction(1 / key).limit_denominator(60); a = resample_poly(a, q.numerator, q.denominator)
    return level(trim(a))
if __name__ == '__main__':
    import onnxruntime as ort, soundfile as sf
    from kokoro_onnx import Kokoro
    o = ort.SessionOptions(); o.intra_op_num_threads = 1; s = ort.InferenceSession(W + '/model/kokoro-v1.0.onnx', o, providers=['CPUExecutionProvider']); K = Kokoro.from_session(s, W + '/model/voices-v1.0.bin'); os.makedirs(W + '/cache', exist_ok=True)
    L = {tag(l): l for l in json.load(open(sys.argv[4] if len(sys.argv) > 4 else W + '/lines.json'))}; todo = [t for i, t in enumerate(sorted(L)) if i % n == me and not os.path.exists(f'{W}/cache/{t}.wav')]; print(len(todo), 'to make', flush=True)
    for i, t in enumerate(todo):
        a = make(K, L[t]); sf.write(f'{W}/cache/{t}.tmp.wav', a.astype(np.float32), SR, subtype='PCM_16'); os.replace(f'{W}/cache/{t}.tmp.wav', f'{W}/cache/{t}.wav')
        if i % 25 == 24: print(i + 1, flush=True)
    print('done', flush=True)
