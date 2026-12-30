#!/usr/bin/env python3
# 목소리 만들기: lines.json 의 말을 인물별 목소리로 읽어 cache/ 에 wav 로 둔다. 이미 있는 것은 건너뛴다
# 쓰는 법: python tts.py <작업 폴더> [몇 번째 일꾼] [일꾼 수]
import sys, os, json, hashlib, numpy as np
from scipy.signal import resample_poly
from fractions import Fraction
W = sys.argv[1] if len(sys.argv) > 1 else '.'; num = lambda i, d: int(sys.argv[i]) if len(sys.argv) > i and sys.argv[i].isdigit() else d; me, n = num(2, 0), num(3, 1)
# 인물: (바탕 목소리(Pocket TTS 의 이름), 안 씀, 키) — 키를 올리면 작은 아이 목소리가 된다
VOICE = {'ollie': ('eve', 1., 1.0), 'pip': ('mary', 1., 1.12), 'bean': ('azelma', 1., 1.14), 'miso': ('jane', 1., 1.08), 'dad': ('george', 1., .97), 'max': ('alba', 1., 1.18), 'flap': ('paul', 1., 1.06)}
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
    # K: (모델, {목소리 이름: 상태}). 키를 올린 인물은 다 읽은 소리를 줄여서(빨라지고 높아짐) 아이 목소리로 만든다
    b, sp, key = VOICE[l['who']]; M, ST = K
    if b not in ST: ST[b] = M.get_state_for_audio_prompt(b)
    a = np.asarray(M.generate_audio(ST[b], text_of(l)).numpy(), dtype=np.float64)
    if key != 1: q = Fraction(1 / key).limit_denominator(60); a = resample_poly(a, q.numerator, q.denominator)
    a = a * (.5 / max(np.abs(a).max(), 1e-4))   # 소리 크기가 들쭉날쭉해서, 먼저 크기를 맞춘 뒤에 조용한 앞뒤를 자른다(여린 끝소리가 잘리지 않게 문턱을 낮춘다)
    return level(trim(a, .005, .03, .11))
if __name__ == '__main__':
    import soundfile as sf, torch
    from pocket_tts import TTSModel
    torch.set_num_threads(1); torch.manual_seed(int(os.environ.get('SEED', 7))); K = (TTSModel.load_model(), {}); os.makedirs(W + '/cache', exist_ok=True)
    L = {tag(l): l for l in json.load(open(sys.argv[4] if len(sys.argv) > 4 else W + '/lines.json'))}; redo = set(json.load(open(os.environ['REDO']))) if os.environ.get('REDO') else None   # REDO=<꼬리표 목록 json>, SEED=<수>: 잘못 읽힌 것만 다른 씨앗으로 다시 읽는다
    todo = [t for i, t in enumerate(sorted(L)) if i % n == me and (t in redo if redo is not None else not os.path.exists(f'{W}/cache/{t}.wav'))]; print(len(todo), 'to make', flush=True)
    for i, t in enumerate(todo):
        a = make(K, L[t]); sf.write(f'{W}/cache/{t}.tmp.wav', a.astype(np.float32), SR, subtype='PCM_16'); os.replace(f'{W}/cache/{t}.tmp.wav', f'{W}/cache/{t}.wav')
        if i % 25 == 24: print(i + 1, flush=True)
    print('done', flush=True)
