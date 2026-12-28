#!/usr/bin/env python3
# 배경 음악: 악보(아래 글자)를 MIDI 로 쓰고 FluidSynth 로 연주해 이어 붙는 mp3 로 만든다. 곡은 모두 이 게임을 위해 새로 지었다
# 쓰는 법: python compose.py <작업 폴더> <내보낼 폴더>
import sys, os, struct, subprocess, random, re
import numpy as np, soundfile as sf
W, OUT = (sys.argv + ['/tmp/music', '/tmp/music'])[1:3]; SF2 = '/usr/share/sounds/sf2/FluidR3_GM.sf2'; TPB = 480; os.makedirs(W, exist_ok=True); os.makedirs(OUT, exist_ok=True)
N = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def pit(s): m = re.match(r'([A-G])([#b]?)(-?\d)', s); return N[m[1]] + {'#': 1, 'b': -1, '': 0}[m[2]] + 12 * (int(m[3]) + 1)
CH = {'': (0, 4, 7), 'm': (0, 3, 7), '7': (0, 4, 7, 10), 'm7': (0, 3, 7, 10), 'M7': (0, 4, 7, 11), 'sus': (0, 5, 7), '6': (0, 4, 7, 9), 'dim': (0, 3, 6)}
def chord(s, o=4): m = re.match(r'([A-G][#b]?)(.*)', s); r = pit(m[1] + str(o)); return [r + i for i in CH[m[2]]]
class Song:
    def __init__(s, bpm, bars, swing=0, seed=1): s.bpm, s.bars, s.sw, s.ev, s.rn = bpm, bars, swing, {}, random.Random(seed)
    def tr(s, ch, prog, vol=100, pan=64, rev=40, cho=0): s.ev[ch] = [(0, bytes([0xC0 | ch, prog])) if ch != 9 else (0, bytes([0xB0 | ch, 0, 0])), (0, bytes([0xB0 | ch, 7, vol])), (0, bytes([0xB0 | ch, 10, pan])), (0, bytes([0xB0 | ch, 91, rev])), (0, bytes([0xB0 | ch, 93, cho]))]
    def note(s, ch, t, d, p, v=90):
        if s.sw: b = t % 1; t = t + (s.sw if abs(b - .5) < .02 else 0)
        j = s.rn.uniform(-.006, .006) if t > .02 else 0; a = max(0, int((t + j) * TPB)); v = max(1, min(127, int(v + s.rn.uniform(-5, 5)))); s.ev[ch] += [(a, bytes([0x90 | ch, p, v])), (int((t + d) * TPB) - 4, bytes([0x80 | ch, p, 0]))]
    # 가락: "E5:.75 G5:.75 -:1 [C5 E5]:2" (- 는 쉼)
    def mel(s, ch, t, txt, v=95, tr=0, gate=.92):
        for q in re.findall(r'\[[^\]]+\]:[\d.]+|\S+', txt):
            if q == '|': continue
            n, d = q.rsplit(':', 1); d = float(d)
            if n != '-':
                for x in n.strip('[]').split(): s.note(ch, t, d * gate, pit(x) + tr, v + (7 if t % 1 < .01 else 0))
            t += d
        return t
    def write(s, path, reps=3, only=None):
        L = int(s.bars * 4 * TPB); tr = [b'\x00\xff\x51\x03' + struct.pack('>I', int(60e6 / s.bpm))[1:] + b'\x00\xff\x2f\x00']
        for ch, ev in s.ev.items():
            if only is not None and ch not in only: continue
            head = [e for e in ev if e[1][0] >> 4 in (0xB, 0xC)]; body = [e for e in ev if e[1][0] >> 4 in (8, 9)]; al = head + [(t + r * L, b) for r in range(reps) for t, b in body]; al.sort(key=lambda e: (e[0], e[1][0] >> 4 == 9)); o = b''; last = 0
            for t, b in al: o += var(t - last) + b; last = t
            tr.append(o + b'\x00\xff\x2f\x00')
        with open(path, 'wb') as f: f.write(b'MThd' + struct.pack('>IHHH', 6, 1, len(tr), TPB) + b''.join(b'MTrk' + struct.pack('>I', len(x)) + x for x in tr))
def var(n):
    o = [n & 127]; n >>= 7
    while n: o.append((n & 127) | 128); n >>= 7
    return bytes(reversed(o))
def render(s, name, only=None, gain=.55, loop=True, db=-17, kb=96):
    m = f'{W}/{name}.mid'; w = f'{W}/{name}.wav'; s.write(m, 3 if loop else 1, only); subprocess.run(['fluidsynth', '-ni', '-q', '-g', str(gain), '-R', '1', '-C', '1', '-o', 'synth.reverb.room-size=0.55', '-o', 'synth.reverb.level=0.5', '-r', '44100', '-F', w, SF2, m], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); a, sr = sf.read(w); L = s.bars * 4 * 60 / s.bpm
    if loop: i = int((L - .5) * sr); n = int((L + 1.0) * sr); a = a[i:i + n]
    else: a = a[:int((L + 1.6) * sr)]; k = int(.5 * sr); a[-k:] *= np.linspace(1, 0, k)[:, None]
    return a, sr, L
def save(a, sr, name, g, kb=96): a = np.tanh(a * g * 1.1) / 1.1; sf.write(f'{W}/{name}_m.wav', a, sr); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{W}/{name}_m.wav', '-ac', '2', '-ar', '44100', '-b:a', f'{kb}k', f'{OUT}/{name}.mp3'], check=True)
def rms(a): return float(np.sqrt(np.mean(a ** 2)))
D = dict(kick=36, rim=37, snare=38, clap=39, chh=42, ohh=46, ltom=45, mtom=47, htom=50, crash=49, tamb=54, cow=56, ride=51, hb=60, lb=61, mc=62, hc=63, lc=64, shk=70, clav=75, hw=76, lw=77, tri=81)
def drums(s, t0, pat, v=90, ch=9):   # {'kick': 'x...x...'} 한 글자 = 16분음표, x 보통 X 세게 o 약하게
    for k, p in pat.items():
        for i, c in enumerate(p.replace(' ', '')):
            if c in 'xXo': s.note(ch, t0 + i * .25, .2, D[k], v + {'x': 0, 'X': 18, 'o': -28}[c])

# ── ① 헤엄: 칼립소 느낌의 밝은 곡. 기본 겹 + 신나는 겹(연속으로 맞히면 켜진다) ──
def swim():
    s = Song(126, 32, seed=3); s.tr(0, 114, 104, 58, 45); s.tr(1, 24, 84, 40, 30); s.tr(2, 33, 104, 64, 8); s.tr(3, 12, 82, 88, 35); s.tr(4, 73, 82, 72, 50); s.tr(9, 0, 100, 64, 25)
    s.tr(5, 61, 92, 50, 35); s.tr(6, 48, 74, 80, 45); s.tr(7, 80, 46, 64, 40); s.tr(8, 13, 88, 36, 40)
    P = ['C', 'G', 'Am', 'F', 'C', 'G', 'F', 'G', 'F', 'C', 'Dm', 'G', 'C', 'Am', 'F', 'C']
    A = "E5:.75 G5:.75 C6:.5 B5:.5 A5:.5 G5:1 | D5:.75 G5:.75 B5:.5 A5:.5 G5:.5 D5:1 | C5:.75 E5:.75 A5:.5 G5:.5 E5:.5 C5:1 | F5:.75 A5:.75 C6:.5 A5:.5 G5:.5 F5:.5 D5:.5 | E5:.75 G5:.75 C6:.5 B5:.5 A5:.5 G5:1 | D5:.75 G5:.75 B5:.5 D6:1 B5:.5 G5:.5 | A5:.5 A5:.5 C6:.5 A5:.5 F5:.5 A5:.5 C6:1 | B5:.5 A5:.5 G5:.5 B5:.5 D6:1 -:1"
    B = "A5:1.5 C6:.5 A5:1 F5:1 | G5:1.5 E5:.5 G5:2 | F5:.75 A5:.75 D6:.5 C6:.5 A5:.5 F5:1 | G5:.5 A5:.5 B5:.5 C6:.5 D6:1 G5:1 | E6:.75 D6:.75 C6:.5 G5:1 E5:1 | C6:.75 B5:.75 A5:.5 E5:1 C5:1 | F5:.5 A5:.5 C6:.5 A5:.5 G5:.5 B5:.5 D6:.5 B5:.5 | C6:1 G5:.5 E5:.5 C5:1 -:1"
    s.mel(0, 0, A, 96); s.mel(4, 32, B, 88); s.mel(0, 32, B, 70, -12); s.mel(3, 64, A, 100); s.mel(0, 64, A, 74, -12); s.mel(0, 96, B, 100); s.mel(4, 96, B, 66, 0)
    for r in range(2):
        for b, c in enumerate(P):
            t = r * 64 + b * 4; n = chord(c, 3); hi = [x + 12 for x in n]; bs = chord(c, 2)[0]; bs = bs - 12 if bs > 43 else bs
            if c == 'F' and b == 14: seq = [('F', 0), ('G', 2)]
            else: seq = [(c, 0)]
            for i in range(8):
                cc = seq[-1][0] if len(seq) > 1 and i >= 4 else c; n = chord(cc, 3)
                if i % 2: [s.note(1, t + i * .5 + k * .012, .32, p + 12, 66 - k * 3) for k, p in enumerate(n)]
                elif i in (0, 4): [s.note(1, t + i * .5 + k * .014, .4, p, 58) for k, p in enumerate(n)]
            for o, d, iv in [(0, .7, 0), (.75, .7, 0), (1.5, .45, 7), (2, .7, 0), (2.75, .5, 12), (3.25, .3, 7), (3.5, .45, 0)]: q = seq[-1][0] if len(seq) > 1 and o >= 2 else c; rt = chord(q, 2)[0]; rt = rt - 12 if rt > 43 else rt; s.note(2, t + o, d, rt + iv, 92)
            if r == 0 or b >= 8: ar = [hi[0], hi[1], hi[2], hi[1]]; [s.note(3, t + i * .5, .3, ar[i % 4] + 12, 52 + (8 if i % 4 == 0 else 0)) for i in range(8)] if r == 0 else None
            fill = b % 8 == 7; drums(s, t, {'kick': 'x..x..x.x.....x.' if not fill else 'x..x..x.x.......', 'rim' if r == 0 and b < 8 else 'snare': '....x.......x...' if not fill else '....x..o.oxoxxXX', 'shk': 'xoxoxoxoxoxoxoxo', 'hc': '..x.....x...x...', 'lc': '......xx......x.', 'cow' if b >= 8 else 'tri': 'o.......o.......'}, 78)
            if b % 8 == 0: s.note(9, t, 1, D['crash'], 70)
            # 신나는 겹
            st = [x + 12 for x in chord(c, 3)]; [s.note(5, t + o, d, p, 92) for o, d in [(0, .3), (.75, .3), (1.5, .6), (3, .25), (3.5, .3)] for p in st]; [s.note(6, t, 3.9, p + 12, 62) for p in n]
            for i in range(16): s.note(7, t + i * .25, .16, [hi[0], hi[1], hi[2], hi[1] + 12][i % 4] + 12, 58)
    s.mel(8, 0, A, 88, 12); s.mel(8, 32, B, 88, 12); s.mel(8, 64, A, 88, 12); s.mel(8, 96, B, 88, 12); s.ev[9].sort(key=lambda e: e[0])
    return s, [0, 1, 2, 3, 4, 9], [5, 6, 7, 8]
# ── ② 시합: 빠르고 힘찬 곡 ──
def race():
    s = Song(152, 24, seed=5); s.tr(0, 56, 96, 60, 40); s.tr(1, 48, 92, 84, 40); s.tr(2, 34, 108, 64, 5); s.tr(3, 61, 88, 44, 35); s.tr(4, 28, 74, 98, 15); s.tr(9, 0, 106, 64, 20); s.tr(5, 80, 52, 64, 35); s.tr(6, 47, 100, 64, 45); s.tr(7, 11, 86, 30, 45)
    P = ['Am', 'F', 'C', 'G', 'Am', 'F', 'G', 'G', 'F', 'G', 'C', 'Am', 'F', 'G', 'E', 'E', 'Am', 'F', 'C', 'G', 'F', 'G', 'Am', 'Am']
    A = "A4:.5 C5:.5 E5:1 D5:.5 C5:.5 D5:.5 E5:.5 | F5:1 E5:.5 C5:.5 A4:1 -:1 | G4:.5 C5:.5 E5:1 G5:.5 E5:.5 D5:.5 C5:.5 | D5:1.5 B4:.5 G4:1 -:1 | A4:.5 C5:.5 E5:1 A5:.5 G5:.5 E5:.5 C5:.5 | F5:1 G5:.5 A5:.5 C6:1 A5:1 | B5:.75 B5:.75 A5:.5 G5:1 B5:1 | D6:2 B5:1 G5:1"
    B = "A5:1.5 G5:.5 F5:1 A5:1 | G5:1.5 F5:.5 G5:1 B5:1 | C6:1.5 B5:.5 G5:1 E5:1 | A5:3 -:1 | F5:.5 G5:.5 A5:.5 C6:.5 A5:1 F5:1 | G5:.5 A5:.5 B5:.5 D6:.5 B5:1 G5:1 | G#5:.75 G#5:.75 B5:.5 E6:2 | E6:.5 D6:.5 B5:.5 G#5:.5 E5:2"
    C = "A5:.5 C6:.5 E6:1 D6:.5 C6:.5 D6:.5 E6:.5 | F6:1 E6:.5 C6:.5 A5:2 | G5:.5 C6:.5 E6:1 G6:.5 E6:.5 D6:.5 C6:.5 | D6:2 B5:1 G5:1 | A5:.5 A5:.5 C6:.5 A5:.5 F6:1 C6:1 | B5:.5 B5:.5 D6:.5 B5:.5 G6:1 D6:1 | A5:1 C6:1 E6:1 A6:1 | A5:3 -:1"
    s.mel(0, 0, A, 98); s.mel(1, 32, B, 100); s.mel(0, 32, B, 78, -12); s.mel(0, 64, C, 98, -12); s.mel(1, 64, C, 88)
    for b, c in enumerate(P):
        t = b * 4; n = chord(c, 3); bs = chord(c, 2)[0]; bs = bs - 12 if bs > 43 else bs
        for i in range(8): s.note(2, t + i * .5, .42, bs + (12 if i in (3, 6) else 0), 100 if i % 2 == 0 else 84)
        for i in range(16): s.note(4, t + i * .25, .14, n[[0, 0, 2, 0, 1, 0, 2, 0, 0, 0, 2, 0, 1, 2, 1, 0][i]] + 12, 70 if i % 4 else 88)
        for o in ([0, 1.5, 3] if b < 16 else [0, .75, 1.5, 2.5, 3]): [s.note(3, t + o, .34, p + 12, 84) for p in n]
        f = b % 8 == 7; drums(s, t, {'kick': 'x...x...x...x...' if not f else 'x...x...x.x.x.x.', 'snare': '....X.......X..o' if not f else '....X..xX.xxXXXX', 'chh': 'x.xox.xox.xox.xo', 'tamb': '....x.......x...'}, 88)
        if b % 4 == 0: s.note(9, t, 1, D['crash'], 84)
        for i in range(16): s.note(5, t + i * .25, .15, [n[0], n[1], n[2], n[1]][i % 4] + 24, 60)
        for o in (0, .75, 1.5, 2, 3, 3.5): s.note(6, t + o, .4, bs + 12, 92)
    s.mel(7, 0, A, 84, 12); s.mel(7, 32, B, 84, 12); s.mel(7, 64, C, 84)
    return s, [0, 1, 2, 3, 4, 9], [5, 6, 7]
# ── ③ 지도·첫 화면: 휘파람과 우쿨렐레 ──
def home():
    s = Song(112, 16, swing=.12, seed=7); s.tr(0, 78, 86, 64, 55); s.tr(1, 24, 92, 44, 30); s.tr(2, 32, 100, 64, 10); s.tr(3, 11, 74, 88, 50); s.tr(4, 21, 50, 84, 35); s.tr(9, 0, 84, 64, 25); s.tr(5, 71, 74, 52, 45)
    P = ['F', 'Dm', 'Bb', 'C', 'F', 'Dm', 'Bb', 'C', 'Bb', 'C', 'Am', 'Dm', 'Gm', 'C', 'F', 'C']
    A = "C5:.5 F5:.5 A5:1 G5:.5 F5:.5 A5:1 | D5:.5 F5:.5 A5:1 G5:.5 F5:.5 D5:1 | D5:.5 F5:.5 Bb5:1 A5:.5 G5:.5 F5:1 | G5:1.5 A5:.5 G5:1 E5:1 | C5:.5 F5:.5 A5:1 C6:.5 A5:.5 F5:1 | D6:.5 C6:.5 A5:1 F5:.5 G5:.5 A5:1 | Bb5:.5 A5:.5 G5:.5 F5:.5 D5:1 G5:1 | E5:.5 G5:.5 C6:1 -:2"
    B = "D6:1 Bb5:.5 D6:.5 F6:1 D6:1 | C6:1 G5:.5 C6:.5 E6:1 C6:1 | A5:.5 C6:.5 E6:1 C6:.5 A5:.5 E5:1 | F5:.5 A5:.5 D6:1 A5:2 | Bb5:.5 A5:.5 G5:1 D6:.5 Bb5:.5 G5:1 | E5:.5 G5:.5 Bb5:.5 C6:.5 E6:1 C6:1 | F6:1 C6:.5 A5:.5 F5:1 A5:1 | G5:1 E5:.5 G5:.5 C6:1 -:1"
    s.mel(0, 0, A, 84); s.mel(3, 0, A, 58, 12); s.mel(5, 32, B, 84, -12); s.mel(0, 32, B, 70)
    for b, c in enumerate(P):
        t = b * 4; n = [x + 12 for x in chord(c, 3)]; bs = chord(c, 2)[0]; bs = bs - 12 if bs > 43 else bs
        for i, v in enumerate([80, 0, 66, 58, 0, 58, 72, 58]):
            if v: [s.note(1, t + i * .5 + k * .016 * (1 if i % 2 == 0 else -1) + (0 if i % 2 == 0 else .05), .36, p, v - 4 * k) for k, p in enumerate(n + [n[0] + 12])]
        for o, d, iv in [(0, .9, 0), (1.5, .4, 0), (2, .9, 7), (3, .4, 0), (3.5, .4, 7)]: s.note(2, t + o, d, bs + iv, 92)
        [s.note(4, t, 3.8, p, 50) for p in n]; drums(s, t, {'shk': 'x.o.x.o.x.o.x.o.', 'hw': '....x.......x...', 'kick': 'x.......x.......', 'clap': '....o.......o...' if b >= 8 else '................', 'tri': 'o...............' if b % 4 == 0 else '................'}, 74)
    return s, None, None
# ── ④ 이야기: 살금살금 장난스러운 곡 ──
def story():
    s = Song(100, 16, swing=.14, seed=9); s.tr(0, 45, 100, 56, 40); s.tr(1, 71, 78, 78, 45); s.tr(2, 32, 92, 64, 15); s.tr(3, 70, 80, 44, 40); s.tr(4, 9, 58, 92, 55); s.tr(9, 0, 70, 64, 25)
    P = ['C', 'C', 'F', 'G', 'C', 'Am', 'Dm', 'G', 'F', 'C', 'F', 'C', 'Dm', 'G', 'C', 'G']
    A = "C5:.5 -:.5 E5:.5 -:.5 G5:.5 E5:.5 C5:.5 -:.5 | D5:.5 E5:.5 D5:.5 C5:.5 G4:1 -:1 | A4:.5 -:.5 C5:.5 -:.5 F5:.5 C5:.5 A4:.5 -:.5 | B4:.5 C5:.5 D5:.5 E5:.5 D5:1 -:1 | C5:.5 -:.5 E5:.5 -:.5 G5:.5 E5:.5 C5:.5 -:.5 | A5:.5 G5:.5 E5:.5 C5:.5 E5:1 -:1 | D5:.5 F5:.5 A5:.5 F5:.5 D5:.5 -:.5 F5:1 | G5:.5 F5:.5 E5:.5 D5:.5 G4:1 -:1"
    B = "A5:1 F5:.5 A5:.5 C6:1 A5:1 | G5:1 E5:.5 G5:.5 C6:2 | A5:1 F5:.5 A5:.5 C6:.5 D6:.5 C6:1 | G5:1.5 E5:.5 C5:2 | F5:.5 A5:.5 D6:1 C6:.5 A5:.5 F5:1 | G5:.5 B5:.5 D6:1 B5:1 G5:1 | C6:.5 G5:.5 E5:.5 G5:.5 C5:1 -:1 | G4:.5 A4:.5 B4:.5 D5:.5 G5:1 -:1"
    s.mel(0, 0, A, 96, 0, .5); s.mel(1, 32, B, 78, -12); s.mel(4, 32, B, 44, 12, .5); s.mel(3, 0, "C3:1 G2:1 C3:1 G2:1 | C3:1 G2:1 C3:1 E3:1 | F3:1 C3:1 F3:1 C3:1 | G3:1 D3:1 G2:1 D3:1 | C3:1 G2:1 C3:1 G2:1 | A2:1 E3:1 A2:1 C3:1 | D3:1 A2:1 D3:1 F3:1 | G3:1 D3:1 G2:1 B2:1", 70, 0, .45)
    for b, c in enumerate(P):
        t = b * 4; n = [x + 12 for x in chord(c, 3)]; bs = chord(c, 2)[0]; bs = bs - 12 if bs > 43 else bs
        for i in range(4): s.note(2, t + i, .5, bs + (7 if i % 2 else 0), 84); [s.note(0, t + i + .5, .25, p, 58) for p in n] if b >= 8 else None
        drums(s, t, {'hw': 'x...o...x...o...' if b < 8 else 'x..ox...x..ox...', 'shk': '..o...o...o...o.', 'tri': 'o...............' if b % 8 == 0 else '................'}, 62)
    return s, None, None
# ── ⑤ 짧은 팡파르 ──
def jingle(kind):
    if kind == 'win': s = Song(138, 2, seed=11); s.tr(0, 56, 104, 58, 45); s.tr(1, 61, 96, 72, 40); s.tr(2, 9, 90, 80, 55); s.tr(3, 33, 104, 64, 10); s.tr(9, 0, 104, 64, 30); s.mel(0, 0, "G4:.33 C5:.33 E5:.34 G5:1 E5:.5 G5:1.5 | C6:3 -:1", 108); s.mel(1, 0, "[E4 G4]:1 [C5 E5]:1 [G4 C5]:.5 [C5 E5]:1.5 | [E5 G5 C6]:3 -:1", 92); s.mel(2, 0, "C6:.25 E6:.25 G6:.25 C7:.25 -:1 G6:.25 C7:.25 E7:.25 G7:.25 -:1 | C7:1", 82); s.mel(3, 0, "C2:1 G2:1 C2:.5 G2:1.5 | C2:3", 100); drums(s, 0, {'kick': 'x...x...x.x.....X...............', 'snare': '....x...x.xxxxxxX...............'}, 92); s.note(9, 4, 2, D['crash'], 104)
    if kind == 'level': s = Song(132, 2, seed=12); s.tr(0, 11, 104, 58, 60); s.tr(1, 46, 96, 72, 60); s.tr(2, 48, 84, 64, 50); s.tr(3, 61, 90, 70, 40); s.mel(0, 0, "C5:.25 E5:.25 G5:.25 C6:.25 D5:.25 F5:.25 A5:.25 D6:.25 E5:.25 G#5:.25 B5:.25 E6:.25 F5:.25 A5:.25 C6:.25 F6:.25 | G6:3", 104); s.mel(1, 0, "C4:.25 E4:.25 G4:.25 C5:.25 D4:.25 F4:.25 A4:.25 D5:.25 E4:.25 G#4:.25 B4:.25 E5:.25 F4:.25 A4:.25 C5:.25 F5:.25 | [C4 G4 C5 E5]:3", 96); s.mel(2, 0, "[E4 G4 C5]:1 [F4 A4 D5]:1 [G#4 B4 E5]:1 [A4 C5 F5]:1 | [G4 C5 E5 G5]:3", 84); s.mel(3, 4, "[C4 G4 C5]:2.6", 86)
    if kind == 'try': s = Song(108, 2, swing=.12, seed=13); s.tr(0, 71, 100, 56, 45); s.tr(1, 45, 96, 74, 45); s.tr(2, 32, 100, 64, 20); s.tr(3, 11, 80, 88, 55); s.mel(0, 0, "E5:.5 D5:.5 C5:.5 A4:.5 G4:1 C5:1 | E5:.5 G5:.5 C6:2 -:1", 92, 0); s.mel(1, 0, "[C4 E4]:.5 -:.5 [F4 A4]:.5 -:.5 [E4 G4]:.5 -:.5 [F4 G4]:.5 -:.5 | [E4 G4 C5]:.5 -:.5 [G4 C5 E5]:2", 84); s.mel(2, 0, "C2:.8 -:.2 F2:.8 -:.2 G2:.8 -:.2 G2:.8 -:.2 | C2:2", 90); s.mel(3, 4, "-:1 C6:.25 E6:.25 G6:.5 C7:1", 74)
    if kind == 'place': s = Song(144, 1, seed=14); s.tr(0, 56, 100, 60, 40); s.tr(1, 61, 94, 70, 40); s.tr(9, 0, 100, 64, 30); s.mel(0, 0, "C5:.25 C5:.25 C5:.5 G5:2.4", 104); s.mel(1, 0, "[E4 G4]:.25 [E4 G4]:.25 [E4 G4]:.5 [C5 E5 G5]:2.4", 92); drums(s, 0, {'snare': 'xxx.X...', 'kick': 'x...X...'}, 96); s.note(9, 1, 2, D['crash'], 100)
    return s
if __name__ == '__main__':
    meta = {}
    for name, f, target in [('swim', swim, .115), ('race', race, .125), ('home', home, .10), ('story', story, .075)]:
        if len(sys.argv) > 3 and name not in sys.argv[3:]: continue
        s, base, hot = f(); a, sr, L = render(s, name, base); g = target / rms(a); save(a, sr, name, g); meta[name] = {'s': .5, 'e': round(.5 + L, 4)}
        if hot: h, _, _ = render(s, name + '_hot', hot); save(h, sr, name + '_hot', min(g * 1.0, target * .62 / rms(h))); meta[name]['hot'] = 1
        print(name, f'{L:.1f}s', 'peak', round(float(np.abs(a * g).max()), 2))
    for k in ['win', 'level', 'try', 'place']:
        if len(sys.argv) > 3 and k not in sys.argv[3:]: continue
        a, sr, L = render(jingle(k), 'j_' + k, None, loop=False); save(a, sr, 'j_' + k, .15 / rms(a[:int(L * sr)]), 112); print(k, f'{len(a) / sr:.1f}s')
    import json; print(json.dumps(meta))
