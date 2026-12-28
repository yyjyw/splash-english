# 이야기 장면과 새 놀이에 쓰는 물건들 → assets/world/more.bin (만드는 법은 things.py 와 같다)
import sys, os, json, zlib, struct, tempfile, numpy as np
from kit import *
from props import *
from props2 import *
import make_world as W
import things  # 금색 같은 재질 이름을 함께 쓴다
M('wd1', '#d99a5b', .12); M('wd2', '#c98645', .12); M('wd3', '#e6b274', .12); M('wdk', '#8a5a33', .1); M('wick', '#e0b168', .05); M('wick2', '#c08a45', .05); M('foamy', '#ffffff', .5); M('steel', '#cfd8e4', .8); M('navy2', '#23406e', .35)
def planks(k, w, d, y, n, h=.09):
    for i in range(n): x = -w / 2 + w * (i + .5) / n; k.put(rbox((w / n - .025, h, d), .02, 1, (1, 1, 4)), ('wd1', 'wd3', 'wd1', 'wd2')[(i * 7) % 4], (x, y, 0))
def dock(k):
    """물 위의 이야기 무대: 나무판 + 줄무늬 튜브 테두리"""
    planks(k, 5.0, 3.1, .34, 13); k.put(rbox((5.0, .16, 3.1), .04, 1, (6, 1, 4)), 'wdk', (0, .22, 0))
    P = smooth([(-2.55, .20, 1.50), (-1.2, .20, 1.66), (0, .20, 1.68), (1.2, .20, 1.66), (2.55, .20, 1.50)], 31); v, t, n = tube(P, .17, 10); i = np.r_[np.repeat(np.arange(31), 10), np.zeros(len(v) - 310, int)]; k.put((v, t, n), 'foamy', color=np.where((((i + 1) // 3) % 2 == 0)[:, None], lin('#ff5a4f'), lin('#ffffff')))
    for g in (1, -1): k.put(cyl(.11, .09, .95, 10), 'white', (2.38 * g, .30, 1.38)); k.put(ball(.13, 10, 7), 'yellow', (2.38 * g, 1.32, 1.38)); k.put(cyl(.11, .09, .95, 10), 'white', (2.38 * g, .30, -1.38)); k.put(ball(.13, 10, 7), 'yellow', (2.38 * g, 1.32, -1.38)); k.put(tube([(2.38 * g, 1.12, 1.38), (2.38 * g, .92, .5), (2.38 * g, .92, -.5), (2.38 * g, 1.12, -1.38)], .035, 7), 'red')
def raft(k):
    planks(k, 1.30, 1.10, .16, 5, .08)
    for g in (1, -1): v, t, n = tube([(-.70, .04, .50 * g), (.70, .04, .50 * g)], .13, 10); k.put((v, t, n), 'foamy', color=lin('#ffffff') if g > 0 else lin('#ffffff'))
    for g in (1, -1): [k.put(torus(.132, .022, 12, 6), 'red', (x, .04, .50 * g), (0, 0, 90)) for x in (-.45, 0, .45)]
def crate(k, s=.62):
    k.put(rbox((s, s, s), .03), 'wd3', (0, s / 2, 0))
    for g in (1, -1):
        for a in (-1, 1): k.put(rbox((s * 1.05, .10, .05), .015), 'wd2', (0, s / 2 + a * s * .42, g * s * .5)); k.put(rbox((.05, .10, s * 1.05), .015), 'wd2', (g * s * .5, s / 2 + a * s * .42, 0)); k.put(rbox((.10, s, .06), .015), 'wd2', (a * s * .46, s / 2, g * s * .5)); k.put(rbox((.06, s, .10), .015), 'wd2', (g * s * .5, s / 2, a * s * .46))
def openbox(k, w=.84, h=.46, d=.70):
    """뚜껑 없는 파란 장난감 상자: 안에 들어갈 수 있다"""
    for g in (1, -1): k.put(rbox((w, h, .06), .025), 'sky', (0, h / 2, g * (d / 2 - .03))); k.put(rbox((.06, h, d), .025), 'sky', (g * (w / 2 - .03), h / 2, 0)); k.put(rbox((w + .06, .09, .10), .035), 'yellow', (0, h, g * (d / 2 - .03))); k.put(rbox((.10, .09, d + .06), .035), 'yellow', (g * (w / 2 - .03), h, 0))
    k.put(rbox((w - .1, .05, d - .1), .02), 'sky', (0, .03, 0)); a = np.arange(10) / 10 * TAU + np.pi / 2; r = np.where(np.arange(10) % 2, .065, .14); k.put(plate(np.c_[r * np.cos(a), r * np.sin(a)], .03, .008), 'white', (0, h * .48, d / 2 + .005))
def basket(k):
    prof = [(0, 0), (.30, 0), (.34, .04), (.40, .26), (.44, .46), (.40, .46), (.36, .26), (.31, .06), (0, .05)]; v, t, n = lathe(prof, 26, 50); a = np.arctan2(v[:, 0], v[:, 2]); c = np.where(((np.floor((a / TAU + .5) * 26 + 1e-3) + np.floor(v[:, 1] / .077)) % 2 == 0)[:, None], lin('#e8bc74'), lin('#c8924c')); k.put((v, t, n), 'wick', color=c); k.put(torus(.42, .045, 26, 8), 'wick2', (0, .47, 0)); k.put(torus(.32, .035, 22, 7), 'wick2', (0, .03, 0))
def sunshade(k): parasol(k, 'pink', 'yellow', 2.0, .92, 6); k.put(cyl(.20, .17, .10, 14), 'white', (0, 0, 0))
def board(k):
    """물에 뜬 낱말 표지판(앞면 글씨는 화면에서 붙인다). 판 너비 1.30, 높이 .60"""
    w, h, r = .65, .30, .10; a = np.linspace(0, np.pi / 2, 5); P = np.concatenate([np.c_[(w - r) * sx + r * np.cos(a + o), (h - r) * sy + r * np.sin(a + o)] for sx, sy, o in ((1, 1, 0), (-1, 1, np.pi / 2), (-1, -1, np.pi), (1, -1, 3 * np.pi / 2))]); v, t, n = plate(P, .10, .03); k.put((v, t, n), 'foamy', (0, .72, 0), color=lin('#ffffff'))
    for g in (1, -1): k.put(cyl(.045, .045, .44, 8), 'white', (.40 * g, .02, 0))
    v, t, n = tube([(-.60, .03, 0), (.60, .03, 0)], .13, 10); k.put((v, t, n), 'foamy', color=np.where((np.abs(v[:, 0]) < .30)[:, None], lin('#ffffff'), lin('#ffc21f')))
def rule(k):
    """심판의 규칙 표지판: 기둥 + 둥근 판"""
    k.put(cyl(.05, .045, 1.5, 9), 'steel', (0, 0, 0)); a = np.arange(28) / 28 * TAU; k.put(plate(np.c_[.44 * np.cos(a), .44 * np.sin(a)], .07, .02), 'red', (0, 1.72, 0)); k.put(plate(np.c_[.36 * np.cos(a), .36 * np.sin(a)], .09, .01), 'white', (0, 1.72, 0))
def rcard(k, c): P = [(-.13, -.19), (.13, -.19), (.13, .19), (-.13, .19)]; k.put(plate(P, .022, .006), c, (0, 0, 0), gloss=.4)
def whistle(k): k.put(cyl(.10, .10, .09, 16), 'yellow', (0, 0, .045), (90, 0, 0)); k.put(rbox((.17, .07, .085), .02), 'yellow', (.12, .065, 0)); k.put(ball(.03, 8, 6), 'red', (-.01, .0, .05)); k.put(torus(.035, .010, 12, 5), 'steel', (-.11, .03, 0), (90, 0, 0))
def medal(k): k.put(cyl(.20, .20, .05, 26), 'gold', (0, 0, .025), (90, 0, 0)); a = np.arange(10) / 10 * TAU + np.pi / 2; r = np.where(np.arange(10) % 2, .05, .12); k.put(plate(np.c_[r * np.cos(a), r * np.sin(a)], .03, .008), 'gold2', (0, 0, .03)); [k.put(plate([(-.05, .0), (.05, .0), (.05 + .11 * g, .34), (-.05 + .11 * g, .34)], .012, .003), c, (0, .16, -.005 * g)) for g, c in ((1, 'red'), (-1, 'sky'))]
def boat(k):
    """맥스의 반칙용 모터보트"""
    f = lambda s: (lambda u, v: (s * (.46 * (1 - max(0, u - .45) ** 2 * 3.1)) * (.62 + .38 * v), .02 + .40 * v + .12 * u ** 2, 1.0 - 2.1 * u))
    for s in (1, -1): a = sheet(f(s), 12, 6, True); k.put(a, 'foamy', color=np.where((np.abs(a[0][:, 1] - .30 - .12 * ((1.0 - a[0][:, 2]) / 2.1) ** 2) < .06)[:, None], lin('#7ee04a'), lin('#2b3550')))
    k.put(rbox((.80, .36, .06), .03), 'navy2', (0, .22, .98)); k.put(rbox((.70, .06, 1.5), .02), 'wd2', (0, .16, .20)); k.put(rbox((.60, .14, .34), .05), 'red', (0, .30, .45)); k.put(rbox((.60, .34, .10), .04), 'red', (0, .46, .62)); k.put(rbox((.30, .42, .26), .06), 'steel', (0, .42, 1.12)); k.put(cyl(.05, .05, .5, 8), 'navy2', (0, -.16, 1.16)); k.put(torus(.15, .025, 16, 6), 'navy2', (0, .52, -.10), (60, 0, 0)); k.put(sheet(lambda u, v: ((u - .5) * .74, .46 + .24 * v, -.36 + .16 * v), 5, 3, True), 'foamy', color='#a9e6ff')
def bucket(k): v, t, n = lathe([(0, 0), (.17, 0), (.24, .36), (.26, .37), (.26, .40), (.22, .40), (.16, .04), (0, .04)], 18, 50); k.put((v, t, n), 'red'); k.put(tube(smooth([(-.25, .38, 0), (-.18, .58, 0), (0, .66, 0), (.18, .58, 0), (.25, .38, 0)], 13), .014, 5), 'steel')
def cooler(k): k.put(rbox((.74, .44, .48), .06), 'red', (0, .24, 0)); k.put(rbox((.80, .14, .54), .05), 'white', (0, .53, 0)); k.put(tube([(-.30, .50, .28), (-.30, .62, .32), (.30, .62, .32), (.30, .50, .28)], .022, 6), 'steel')
T_ = dict(dock=dock, raft=raft, crate=crate, box=openbox, basket=basket, shade=sunshade, chair=lambda k: lounger(k, 'orange', None), board=board, rule=rule, cardy=lambda k: rcard(k, 'yellow'), cardr=lambda k: rcard(k, 'red'), whistle=whistle, medal=medal, boat=boat, bucket=bucket, cooler=cooler)
if __name__ == '__main__':
    out, ix = [], []
    for n, f in T_.items():
        k = Kit(); f(k); V, T, N, C, G, L, S = D = k.done(); L = L * 0; sun, sky = W.bake(V, T, N, C, int(os.environ.get('SPP', 16))); p = tempfile.mktemp(); r = W.pack(p, V, T, N, C, G, L, S, np.ones_like(sky), np.clip(sky * 1.0 + .06, 0, 1.2)); b = open(p, 'rb').read(); os.remove(p); out.append(b); ix.append([n, len(b)]); print(n, r, end=' ', flush=True)
    h = json.dumps(ix).encode(); open(W.OUT + 'more.bin', 'wb').write(struct.pack('<I', len(h)) + h + b''.join(out)); print('\n모두', (len(h) + sum(map(len, out))) // 1024, 'KB')
