#!/usr/bin/env python3
# 효과음: 물소리·바람 소리는 잡음을 깎아 만들고, 악기 소리는 FluidSynth 로, 아이들 환호는 목소리를 겹쳐 만든다
# 쓰는 법: python sfx.py <작업 폴더> <내보낼 파일>
import sys, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); W, OUT = sys.argv[1], sys.argv[2]; os.makedirs(W, exist_ok=True); sys.argv = [sys.argv[0], W, W]
from compose import Song, render, pit; from pack import pack
SR = 44100; rg = np.random.default_rng(4); T = lambda d: np.arange(int(d * SR)) / SR
def bp(x, lo, hi): return sosfilt(butter(2, [max(20, lo) / (SR / 2), min(.98, hi / (SR / 2))], 'band', output='sos'), x)
def nz(d): return rg.standard_normal(int(d * SR))
def ex(d, k, a=.004): t = T(d); return np.minimum(1, t / a) * np.exp(-t * k)
def add(*L):   # [(소리, 시작 초, 크기)]
    n = max(int(s * SR) + len(x) for x, s, g in L); o = np.zeros(n)
    for x, s, g in L: i = int(s * SR); o[i:i + len(x)] += x * g
    return o
def tone(f0, f1, d, k=0, vib=0, harm=(1,), curve=1.0):   # f0 → f1 로 미끄러지는 소리
    t = T(d); f = f0 * (f1 / f0) ** ((t / d) ** curve); f = f * (1 + vib * np.sin(2 * np.pi * 6.5 * t)); p = 2 * np.pi * np.cumsum(f) / SR; x = sum(a * np.sin(p * (i + 1)) for i, a in enumerate(harm)); e = np.minimum(1, t / .008) * np.minimum(1, (d - t) / .03).clip(0); return x * e * np.exp(-t * k)
def drop(f, d=.07): t = T(d); return np.sin(2 * np.pi * (f * t + f * 5.5 * t * t)) * np.exp(-t * 42) * np.minimum(1, t / .002)
def drops(n, d, lo=500, hi=2200): return add(*[(drop(rg.uniform(lo, hi), rg.uniform(.04, .1)), rg.uniform(0, d), rg.uniform(.2, 1)) for _ in range(n)])
def whoosh(d, a, b, w=1.6, pk=.45):   # 휙: 가운데가 부푸는 잡음, 주파수 a → b
    x = nz(d); n = len(x); o = np.zeros(n); S = 24; h = n // S
    for i in range(S + 1):
        c = a * (b / a) ** (i / S); y = bp(x, c / w, c * w); u = np.clip(1 - np.abs(np.arange(n) - i * h) / h, 0, 1); o += y * u
    t = np.arange(n) / n; return o * np.exp(-((t - pk) / .24) ** 2) * 2.2
def splash(p=1.0, d=None):
    d = d or .55 + .35 * p; low = bp(nz(d), 70, 420) * ex(d, 11 / p) * 1.5; mid = bp(nz(d), 700, 5200) * ex(d, 7.5 / p, .012) * .75; hi = bp(nz(d), 3500, 11000) * ex(d, 10 / p, .02) * .35; return add((low, 0, p ** .5), (mid, .01, 1), (hi, .03, 1), (drops(int(10 + 12 * p), d * .75), .08, .20))
def bubbles(n, d, lo=300, hi=900): return add(*[(drop(rg.uniform(lo, hi) * (.7 + .6 * s), .09), s * d, rg.uniform(.3, 1)) for s in np.sort(rg.uniform(0, 1, n))])
def inst(prog, txt, bpm=240, v=100, ch=0, rev=45, more=()):   # 악기로 짧은 가락
    s = Song(bpm, 2 if bpm > 200 else 1); s.tr(0, prog, 110, 64, rev); s.mel(0, 0, txt, v, 0, .95)
    for i, (q, tx, vv) in enumerate(more): s.tr(i + 1, q, 105, 64, rev); s.mel(i + 1, 0, tx, vv, 0, .95)
    a, sr, L = render(s, 'x', None, loop=False); a = a.mean(1); e = np.where(np.abs(a) > .002)[0]; a = a[max(0, e[0] - 60):min(len(a), e[-1])]; return a / np.abs(a).max()
def trill(d): t = T(d); f = 2750 + 90 * np.sin(2 * np.pi * 31 * t); x = np.sin(2 * np.pi * np.cumsum(f) / SR) + .5 * np.sin(2 * np.pi * np.cumsum(f * 1.27) / SR); return (x * (.55 + .45 * np.sin(2 * np.pi * 31 * t)) + bp(nz(d), 2200, 5200) * .25) * np.minimum(1, t / .015) * np.minimum(1, (d - t) / .05).clip(0)
def thump(f0=180, f1=60, d=.16): return tone(f0, f1, d, 16) + bp(nz(d), 200, 1500) * ex(d, 60) * .5
S = {}
S['swish'] = (add((whoosh(.20, 700, 2600), 0, 1), (drops(4, .12), .04, .15)), .26)
S['leap'] = (add((whoosh(.30, 400, 2400), 0, .8), (splash(.45), 0, .55), (tone(330, 760, .20, 5), 0, .16)), .42)
S['splash'] = (splash(1), .50); S['bigsplash'] = (add((splash(2.4), 0, 1), (thump(110, 40, .35), 0, 1.3), (drops(26, 1.0), .25, .18)), .85)
S['dive'] = (add((splash(.5), 0, .6), (bubbles(14, .5, 260, 620), .08, .5), (whoosh(.4, 900, 240), 0, .5)), .42); S['up'] = (add((bubbles(8, .25, 400, 1100), 0, .4), (splash(.6), .12, .7)), .40)
S['stroke'] = (splash(.28, .28), .10); S['kick'] = (splash(.4, .3), .2)
S['dash'] = (add((whoosh(.55, 380, 3200, pk=.35), 0, 1), (inst(80, 'C5:.25 G5:.25 C6:.5', 300, 80), .02, .16)), .50)
S['right'] = (inst(12, 'C6:.25 E6:.25 G6:.25 C7:1', 240, 112, more=[(9, 'C6:.25 E6:.25 G6:.25 [C7 E7]:1.4', 84), (46, 'C5:.25 E5:.25 G5:.25 C6:1.4', 70)]), .60)
S['wrong'] = (add((inst(57, 'Eb3:.7 -:.1 D3:.7 -:.1 C3:1.4', 200, 92), 0, .42), (bubbles(12, .7, 220, 520), .10, .55)), .48)
S['nice'] = (inst(9, 'G6:.25 C7:1', 240, 96), .40); S['collect'] = (inst(12, 'C6:.6', 240, 110, more=[(9, 'C7:.8', 60)]), .50)
S['beat1'] = (inst(12, 'E6:.5', 240, 100), .42); S['beat2'] = (inst(9, 'G6:.25 [C7 E7]:1', 260, 104, more=[(12, 'G5:.25 C6:.6', 90)]), .55)
S['sink'] = (add((tone(950, 170, 1.25, 0, .02, (1, .12), .8), 0, .35), (bubbles(26, 1.2, 180, 600), .15, .5)), .50)
S['rescue'] = (inst(46, 'C4:.125 E4:.125 G4:.125 B4:.125 C5:.125 E5:.125 G5:.125 B5:.125 C6:.125 E6:.125 G6:.125 C7:1', 200, 100), .50)
S['shell'] = (inst(9, 'E6:.45', 300, 96, more=[(12, 'E6:.3', 60)])[:int(.42 * SR)], .30); S['pearl'] = (inst(9, 'C7:.2 E7:.2 G7:.2 C8:1', 300, 96, more=[(8, 'C6:.2 E6:.2 G6:.2 C7:1', 90)]), .45)
S['ramp'] = (add((whoosh(.7, 300, 3000, pk=.5), 0, .7), (tone(320, 1250, .5, 0, .012, (1, .15)), .03, .22)), .48)
S['bump'] = (add((thump(260, 80, .18), 0, 1), (inst(115, 'C5:.3', 300, 120)[:int(.2 * SR)], 0, .8), (tone(900, 520, .12, 12), .03, .3)), .60)
S['clear'] = (add((whoosh(.16, 1200, 3200), 0, .6), (inst(12, 'G6:.3', 300, 70)[:int(.25 * SR)], .02, .35)), .22)
S['item'] = (inst(8, 'G5:.15 C6:.15 E6:.15 G6:.15 C7:.15 E7:.15 G7:1', 260, 100, more=[(14, 'C5:2', 40)]), .48); S['throw'] = (add((whoosh(.28, 500, 2600, pk=.35), 0, 1), (tone(420, 980, .2, 4), 0, .15)), .42)
S['trap'] = (add((tone(210, 980, .22, 3), 0, .5), (inst(8, 'E6:.2 B6:.2 E7:.8', 260, 80), .16, .35), (bubbles(8, .3), .15, .3)), .50); S['pop'] = (add((tone(1100, 260, .05, 20), 0, 1), (nz(.012) * np.linspace(1, 0, int(.012 * SR)), 0, .4)), .45)
S['slip'] = (add((tone(480, 1650, .22, 0, 0, (1, .2)), 0, .5), (tone(1650, 380, .34, 0, .02, (1, .2)), .21, .5)), .42)
S['whistle'] = (add((trill(.16), 0, 1), (trill(.55), .22, 1)), .42); S['count'] = (inst(12, 'C5:.5', 240, 120, more=[(115, 'C5:.3', 80)])[:int(.35 * SR)], .50)
S['pass'] = (inst(56, 'G5:.25 C6:.6', 260, 92), .32); S['sign'] = (add((inst(115, 'G4:.25 -:.1 C5:.4', 260, 112), 0, .8), (inst(9, 'C7:1', 240, 60), .12, .3)), .42)
S['wave'] = (add((whoosh(1.5, 180, 1500, 2.2, .4), 0, 1.2), (splash(1.6), .45, .5)), .62)
kw = lambda: add((tone(1250, 1950, .06, 0, 0, (1, .6, .4, .25)), 0, .7), (tone(1950, 1050, .24, 3, .01, (1, .6, .45, .25)), .055, .8)); S['gull'] = (add((kw(), 0, 1), (kw(), .34, .9), (kw(), .62, .7)), .30)
S['snatch'] = (add((whoosh(.16, 900, 3800), 0, 1), (tone(700, 1500, .1, 6), .05, .3)), .42); S['hop'] = (tone(300, 720, .16, 4, 0, (1, .2)), .28); S['bounce'] = (add((tone(240, 95, .16, 14), 0, 1), (bp(nz(.04), 500, 3000) * ex(.04, 90), 0, .5)), .50)
S['splat'] = (add((thump(150, 60, .12), 0, .8), (bp(nz(.22), 300, 2400) * ex(.22, 22), 0, 1), (drops(5, .15, 300, 900), .03, .3)), .50)
S['click'] = (inst(12, 'E6:.3', 300, 80)[:int(.16 * SR)], .30); S['open'] = (add((whoosh(.24, 500, 1700), 0, .4), (inst(12, 'C6:.2 G6:.5', 300, 78), .03, .6)), .36); S['back'] = (inst(12, 'G5:.2 C5:.5', 300, 78), .32)
S['star'] = (inst(9, 'C7:.12 E7:.12 G7:1.4', 240, 104, more=[(11, '[C6 E6 G6]:1.5', 92), (46, 'C5:.12 G5:.12 C6:1', 80)]), .60); S['buy'] = (inst(9, 'C7:.15 G7:.15 C8:.15 G7:.15 C8:1', 280, 96, more=[(11, '-:.6 [C6 E6 G6]:1.2', 90)]), .50); S['tick'] = (inst(9, 'C7:.2', 300, 70)[:int(.09 * SR)], .22)
S['unlock'] = (add((inst(115, 'C5:.2 G5:.2', 300, 110), 0, .6), (inst(11, 'C5:.2 E5:.2 G5:.2 C6:.2 E6:.2 G6:1.4', 240, 100), .18, 1)), .55); S['blank'] = (inst(12, 'E5:.35 A5:.6', 240, 92)[:int(.42 * SR)], .42)
S['wipe'] = (add((bubbles(30, .6, 350, 1300), 0, .45), (whoosh(.7, 300, 1600, pk=.4), 0, .5)), .34); S['gasp'] = (add(*[(bp(nz(.38), 900 * k, 3300 * k) * np.minimum(1, T(.38) / .25) ** 1.5 * np.minimum(1, (.38 - T(.38)) / .05), rg.uniform(0, .05), .6) for k in (1, 1.15, .85)]), .34)
# 아이들 목소리로 만든 환호(cache 에 만들어 둔 짧은 말들을 겹친다)
C = W + '/crowd'; have = sorted(os.listdir(C)) if os.path.isdir(C) else []
def crowd(tag, n, sp, d):
    L = [f for f in have if f.startswith(tag)]; o = []
    for i in range(n):
        a, sr = sf.read(f'{C}/{L[i % len(L)]}'); q = rg.uniform(.92, 1.12); a = resample_poly(a, int(SR / 100 / q), int(sr / 100)); o.append((a, rg.uniform(0, sp), rg.uniform(.5, 1)))
    x = add(*o); x = x[:int(d * SR)]; k = int(.3 * SR); x[-k:] *= np.linspace(1, 0, k); return x + bp(np.pad(nz(d), (0, SR))[:len(x)], 900, 2600) * .012
if have: S['cheer'] = (crowd('yay', 16, .55, 2.0), .55); S['yay'] = (crowd('yay', 6, .16, 1.3), .48); S['aww'] = (crowd('aww', 6, .12, 1.4), .42); S['boo'] = (sf.read(f'{C}/boo.wav')[0], .55); S['finish'] = (add((crowd('yay', 20, .9, 2.8), 0, 1), (whoosh(1.2, 500, 5000, 2.4, .1), 0, .25)), .62)
items = []
for k, (x, pk) in S.items():
    sr = 24000 if k == 'boo' else SR; x = x / np.abs(x).max() * pk; f = f'{W}/s_{k}.wav'; sf.write(f, x, sr); items.append((k, f, len(x) / sr))
print(len(items), 'sounds', pack(items, OUT, 80, 44100), 'bytes'); print(' '.join(f'{k}:{d:.2f}' for k, _, d in items))
