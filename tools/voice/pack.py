#!/usr/bin/env python3
# 목소리 조각을 단계마다 한 묶음으로: python pack.py <작업 폴더> <내보낼 폴더>
import sys, os, json, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); W, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
from tts import tag; from pack import pack
L = json.load(open(W + '/lines.json')); P = {}; miss = 0
for l in L:
    f = f"{W}/cache/{tag(l)}.wav"
    if not os.path.exists(f): miss += 1; continue
    P.setdefault(l['pack'], []).append((l['k'], f, sf.info(f).duration))
tot = 0
for k, I in P.items(): n = pack(I, f'{OUT}/{k}.bin', 40, 24000); tot += n; print(f'{k:7} {len(I):4} clips {sum(i[2] for i in I):6.0f} s {n / 1024:6.0f} KB')
print('total', round(tot / 1048576, 2), 'MB, missing', miss)
