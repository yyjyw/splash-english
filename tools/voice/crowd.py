#!/usr/bin/env python3
# 응원하는 아이들 소리 재료: python crowd.py <작업 폴더> <내보낼 폴더>. sfx.py 가 이것을 겹쳐 함성을 만든다
import sys, os; W, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tts import *
import onnxruntime as ort, soundfile as sf
from kokoro_onnx import Kokoro
o = ort.SessionOptions(); o.intra_op_num_threads = 3; K = Kokoro.from_session(ort.InferenceSession(W + '/model/kokoro-v1.0.onnx', o, providers=['CPUExecutionProvider']), W + '/model/voices-v1.0.bin')
def one(f, t, v, sp, key): a, _ = K.create(t, voice=v, speed=max(.5, sp / key), lang='en-us'); q = Fraction(1 / key).limit_denominator(60); a = level(trim(resample_poly(np.asarray(a, dtype=np.float64), q.numerator, q.denominator))); sf.write(f'{OUT}/{f}.wav', a.astype(np.float32), SR, subtype='PCM_16'); print(f, round(len(a) / SR, 2))
for i, (t, v, k) in enumerate([('Yay!', 'af_sky', 1.42), ('Yaaay!', 'af_nova', 1.34), ('Hooray!', 'af_aoede', 1.30), ('Yay!', 'am_puck', 1.55), ('Woohoo!', 'af_bella', 1.36), ('Yaaay!', 'am_echo', 1.6), ('Hooray!', 'af_jessica', 1.38), ('Yay! Yay!', 'af_sarah', 1.32)]): one(f'yay{i}', t, v, .82, k)
for i, (t, v, k) in enumerate([('Awww.', 'af_sky', 1.36), ('Awww!', 'af_nova', 1.28), ('Ohhh.', 'af_aoede', 1.25), ('Awww.', 'am_puck', 1.45)]): one(f'aww{i}', t, v, .75, k)
one('boo', 'Boo!', 'af_sky', .8, 1.36)
