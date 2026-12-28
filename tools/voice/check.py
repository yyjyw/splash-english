#!/usr/bin/env python3
# 만든 목소리를 받아쓰기 모델로 다시 들어 보고, 글과 많이 다른 조각을 골라낸다: python check.py <작업 폴더> <일꾼 번호> <일꾼 수>
import sys, os, json, re, difflib, numpy as np, soundfile as sf, sherpa_onnx
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tts import tag
from scipy.signal import resample_poly
W, k, n = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); M = W + '/asr/sherpa-onnx-whisper-base.en/base.en-'
R = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M + 'encoder.int8.onnx', decoder=M + 'decoder.int8.onnx', tokens=M + 'tokens.txt', num_threads=1, language='en', task='transcribe')
L, seen = [], set()
for l in json.load(open(W + '/lines.json')):
    t = tag(l)
    if t not in seen: seen.add(t); L.append((t, l))
done = {}; out = f'{W}/check{k}.jsonl'
if os.path.exists(out): done = {json.loads(x)['t']: 1 for x in open(out)}
NUM = {'1.30': 'one thirty', '1:30': 'one thirty', '110': 'one ten', '1:10': 'one ten', '$2': 'two dollars', '100': 'one hundred', '30': 'thirty', '10': 'ten', '9': 'nine', '8': 'eight', '2': 'two', '3': 'three', '1st': 'first', '2nd': 'second', '3rd': 'third', '1': 'one', '5': 'five', '4': 'four', '7': 'seven', '130': 'one thirty', '830': 'eight thirty', '8:30': 'eight thirty'}
nm = lambda s: re.sub(r'[^a-z0-9 ]', '', ' '.join(NUM.get(w.strip('.,!?'), w) for w in s.lower().replace('-', ' ').split())).split()
sim = lambda a, b: difflib.SequenceMatcher(None, ' '.join(nm(a)), ' '.join(nm(b))).ratio()
def hear(a, pre, post): s = R.create_stream(); s.accept_waveform(16000, np.concatenate([np.zeros(pre, 'float32'), a, np.zeros(post, 'float32')])); R.decode_stream(s); return s.result.text.strip()
with open(out, 'a') as f:
    for t, l in L[k::n]:
        if t in done or not os.path.exists(f'{W}/cache/{t}.wav'): continue
        a, sr = sf.read(f'{W}/cache/{t}.wav', dtype='float32'); d = len(a) / sr; a = resample_poly(a, 2, 3).astype('float32'); q = -1
        for pre, post in [(6400, 9600), (16000, 16000), (3200, 32000)]:   # 받아쓰기가 헛도는 일이 있어 앞뒤 쉼을 바꿔 다시 듣는다
            x = hear(a, pre, post); y = sim(l['text'], x)
            if y > q: q, h = y, x
            if q >= .85: break
        f.write(json.dumps({'t': t, 'who': l['who'], 'kind': l['kind'], 'text': l['text'], 'heard': h, 'q': round(q, 2), 'd': round(d, 2)}) + '\n'); f.flush()
print('done')
