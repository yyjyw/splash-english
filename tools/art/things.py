# 놀이에 쓰는 물건들. 움직이므로 햇빛은 화면에서 계산하고, 여기서는 그늘(AO)만 굽는다 → assets/world/things.bin
import sys, os, json, zlib, struct, numpy as np
from kit import *
from props import *
from props2 import *
import make_world as W
M('gold', '#ffc01e', .9); M('gold2', '#ffdf6b', .8); M('ink', '#20304f', .3); M('gull', '#ffffff', .15); M('gullw', '#c3d2e6', .15); M('beak', '#ffa21f', .4); M('rub', '#ffffff', .55)
def shell(k):
    """금빛 가리비: 동전 역할"""
    n = 9; a = np.linspace(-1.18, 1.18, n * 4 + 1); r = .30 * (1 - .10 * np.abs(a) ** 2.2); rib = np.cos((a + 1.18) / 2.36 * n * TAU) * -1
    for s in (1, -1):
        f = lambda u, v, s=s: (lambda i: (lambda A, R, h: (R * v * np.sin(A), -.20 + R * v * np.cos(A) * 1.42, s * (.012 + .075 * np.sin(np.pi * min(1, v * .80 + .10)) * (1 - .25 * abs(A)) + .016 * h * v)))(a[i], r[i] * (1 + .035 * rib[i] * v), rib[i]))(min(len(a) - 1, int(round(u * (len(a) - 1))))); v, t, m = sheet(f, len(a), 6); fl = (m[:, 2] * s).mean() < 0; k.put((v, t[:, ::-1] if fl else t, -m if fl else m), 'gold')
    k.put(rbox((.24, .08, .10), .03), 'gold2', (0, -.205, 0)); k.put(ball(.05, 8, 6), 'gold2', (0, -.20, .05))
def pearl(k): k.put(ball(.24, 18, 12), 'rub', color='#ffd9f0', gloss=1.); k.put(torus(.31, .035, 24, 7), 'gold', (0, 0, 0), (90, 0, 0))
def gullbody(k):
    k.put(ball((.23, .21, .34), 14, 9), 'gull', (0, 0, 0)); k.put(ball(.185, 14, 10), 'gull', (0, .20, .27)); k.put(lathe([(.075, 0), (.055, .09), (0, .21)], 8), 'beak', (0, .175, .42), (90, 0, 0)); k.put(blob((.10, .035, .20), .02, 1, 8, 5), 'gullw', (0, .03, -.38), (-10, 0, 0))
    for g in (1, -1): k.put(ball((.040, .055, .03), 8, 6), 'ink', (.085 * g, .255, .42)); k.put(ball(.014, 5, 4), 'gull', (.080 * g, .280, .447)); k.put(tube([(.08 * g, -.17, -.02), (.085 * g, -.31, .02)], .018, 5), 'beak'); k.put(ball((.05, .018, .07), 7, 4), 'beak', (.085 * g, -.32, .05))
    k.put(lathe([(.205, 0), (.20, .05), (.14, .12), (.0, .155)], 14), 'teal', (0, .285, .24), (-14, 0, 0)); k.put(ball((.10, .015, .11), 9, 4), 'teal', (0, .30, .41), (10, 0, 0))    # 우편 모자
def gullwing(k):
    f = lambda s: (lambda u, v: (.10 + .78 * u, .02 + s * .035 * np.sin(np.pi * min(1, v + .05)) * (1 - u * .7) + .10 * np.sin(u * 2.2), (-.20 + .40 * v) * (1 - .62 * u ** 2) - .16 * u ** 2)); C = lambda v: np.where((v[:, 0] > .66)[:, None], lin('#5b6b86'), np.where((v[:, 0] > .30)[:, None], lin('#c3d2e6'), lin('#ffffff')))
    for s in (1, -1): v, t, n = sheet(f(s), 9, 6); fl = n[:, 1].mean() * s < 0; k.put((v, t[:, ::-1] if fl else t, -n if fl else n), 'gull', color=C(v))
def rope(k): [k.put(tube([(-.5, 0, 0), (.5, 0, 0)], .03, 6, False), 'ink')]; [k.put(lathe([(.0, 0), (.10, .015), (.15, .06), (.15, .18), (.10, .225), (0, .24)], 14), c, (x, 0, 0), (0, 0, -90)) for x, c in ((-.47, 'red'), (-.22, 'white'), (.03, 'red'), (.28, 'white'))]     # 한 칸(1 m)
def hurdle(k):
    """아래로 잠수해서 지나는 공기 막대(세 칸)"""
    P = smooth([(-2.35, -.1, 0), (-2.35, .55, 0), (-1.9, .86, 0), (0, .92, 0), (1.9, .86, 0), (2.35, .55, 0), (2.35, -.1, 0)], 53); q, C = candy(P, .24, 4, ('#8a57f0', '#ffffff')); k.put(q, 'rub', color=C)
    for x in (-1.5, 0, 1.5): k.put(plate([(-.26, 0), (.26, 0), (0, -.30)], .08, .02), 'yellow', (x, .60, .0)); k.put(tube([(x, .60, 0), (x, .74, 0)], .05, 8), 'yellow')
def buoy(k, a, b, R=.52, r=.17, y=.06):
    """줄무늬 튜브: 띠 네 개로 밧줄을 두른 구명 튜브"""
    q, C = bands(torus(R, r, 48, 14), lambda c: np.floor((np.arctan2(c[:, 0], c[:, 2]) / TAU + 1 + 1 / 16) * 8), (a, b)); k.put(q, 'rub', (0, y, 0), color=C)
    for i in range(4):
        with k.push(ry=45 + 90 * i): k.put(torus(r + .006, .017, 16, 6), 'white', (0, y, R), (0, 0, 90)); k.put(tube([((R + r + .045 - .05 * np.sin(np.pi * t) ** .6) * np.sin(A), y + .02 - .035 * np.sin(np.pi * t), (R + r + .045 - .05 * np.sin(np.pi * t) ** .6) * np.cos(A)) for t in np.linspace(0, 1, 11) for A in (t * np.pi / 2,)], .013, 6), 'rub', color='#f3dfae')
def beach(k, r=.36):
    """비치볼"""
    with k.push(R=rot(18, 0, 24)): q, C = bands(ball(r, 36, 18), lambda c: np.where(np.abs(c[:, 1]) > r * .955, 1, np.floor((np.arctan2(c[:, 0], c[:, 2]) / TAU + 1) * 6 + 1e-6) % 6), ('#ff4a3e', '#ffffff', '#ffc21f', '#ffffff', '#2f9cf4', '#ffffff')); k.put(q, 'rub', color=C)
def log(k):
    """뛰어넘는 통나무(한 칸)"""
    k.put(tube([(-.72, .06, 0), (.72, .06, 0)], .24, 12, False), 'trunk'); [k.put(cyl(.24, .24, .02, 12, .005), 'bun', (x, .06, 0), (0, 0, -90 * s)) for x, s in ((.72, 1), (-.72, -1))]; [k.put(torus(.14, .012, 14, 5), 'bark', ((.735) * s, .06, 0), (0, 0, 90)) for s in (1, -1)]; k.put(tube([(.1, .22, 0), (.16, .50, .02), (.10, .60, .03)], [.06, .05, .03], 6), 'trunk'); k.put(ball((.16, .05, .10), 8, 5), 'leaf', (.20, .62, .03), (0, 20, 14)); k.put(ball((.16, .05, .10), 8, 5), 'leaf2', (.0, .60, .04), (0, -30, -14))
def arch(k, c, c2):
    """답 하나가 걸리는 문"""
    a = np.linspace(-.10, np.pi + .10, 37); P = np.c_[.66 * np.cos(a), np.where(np.sin(a) > 0, 1.55 * np.abs(np.sin(a)) ** .72, -.10), 0 * a]; q, C = candy(P, .118, 4, (c, c2), 14); k.put(q, 'rub', color=C)
    for g in (1, -1): q, C = bands(torus(.17, .075, 24, 10), lambda t: np.floor((np.arctan2(t[:, 0], t[:, 2]) / TAU + 1) * 8 + 1e-6), (c, c2)); k.put(q, 'rub', (.66 * g, .02, 0), color=C); k.put(cyl(.13, .13, .10, 14), 'white', (.66 * g, -.02, 0))
def cardback(k, c):
    """답 카드의 틀(앞면 그림은 화면에서 붙인다). 너비 1, 높이 .74"""
    w, h, r = .5, .37, .09; a = np.linspace(0, np.pi / 2, 6); P = np.concatenate([np.c_[(w - r) * sx + r * np.cos(a + o), (h - r) * sy + r * np.sin(a + o)] for sx, sy, o in ((1, 1, 0), (-1, 1, np.pi / 2), (-1, -1, np.pi), (1, -1, 3 * np.pi / 2))]); k.put(plate(P * 1.0, .07, .018), 'rub', color=c); [k.put(ball(.030, 8, 6), 'gold', (.40 * g, h + .012, 0)) for g in (1, -1)]
def bubble(k): k.put(ball(.5, 22, 14), 'rub')
def boxmark(k):
    """아이템 방울 속 물음표"""
    k.put(word('?', 'LilitaOne-Regular', .20), 'gold', sc=.85)
def arrow(k): [k.put(plate([(-.42, -.10), (0, .20), (.42, -.10), (.42, .10), (0, .40), (-.42, .10)][::1], .06, .02) if False else rbox((.50, .06, .16), .025), 'yellow', (.17 * g, .03, -.42 * i), (0, 38 * g, 0)) for i in range(3) for g in (1, -1)]
def ramp(k): v = lambda u, w: (-.7 + 1.4 * u, .02 + .62 * w ** 1.6, .9 - 1.7 * w); a = sheet(v, 8, 11); fl = a[2][:, 1].mean() < 0; q, C = bands((a[0], a[1][:, ::-1] if fl else a[1], -a[2] if fl else a[2]), lambda c: np.floor((c[:, 0] + .7) / .2), ('#ff4a40', '#ffffff')); k.put(q, 'rub', color=C); [k.put(tube([v(g, w) for w in np.linspace(0, 1, 9)], .07, 8), 'yellow') for g in (0, 1)]; k.put(rbox((1.4, .60, .06), .02), 'orange', (0, .28, -.80))
def paddle(k): a = np.linspace(0, TAU, 25)[:-1]; P = np.c_[.42 * np.sign(np.cos(a)) * np.abs(np.cos(a)) ** .8, 1.35 * np.sin(a)]; v, t, n = plate(P, .14, .05); k.put((v, t, n), 'rub', (0, .04, 0), (-90, 0, 0), color=np.where((np.abs(v[:, 0]) < .10)[:, None], lin('#ff4a40'), lin('#fffaf0')))
def kick(k): a = np.linspace(0, np.pi, 9); P = np.r_[[(-.24, -.30), (.24, -.30)], np.c_[.24 * np.cos(a), .10 + .20 * np.sin(a)]]; k.put(plate(P, .09, .03), 'rub', color='#ff8a1a')
def crab(k):
    k.put(ball((.30, .20, .24), 14, 9), 'red', (0, .20, 0)); [k.put(ball((.15, .13, .09), 9, 7), 'red', (.42 * g, .34, .16), (0, 0, 25 * g)) or k.put(ball((.06, .085, .06), 7, 5), 'coral', (.47 * g, .44, .17), (0, 0, 30 * g)) or k.put(tube([(.24 * g, .20, .10), (.40 * g, .26, .14)], .045, 6), 'red') or k.put(tube([(.09 * g, .34, .12), (.11 * g, .47, .13)], .022, 5), 'red') or k.put(ball(.07, 9, 7), 'white', (.11 * g, .50, .13)) or k.put(ball(.036, 7, 5), 'ink', (.11 * g, .505, .185)) for g in (1, -1)]; [k.put(tube([(.20 * g, .12, z), (.40 * g, .14, z * 1.4), (.44 * g, .0, z * 1.6)], .026, 5), 'red') for g in (1, -1) for z in (-.12, 0, .1)]
def block(k): k.put(rbox((1.15, .62, .95), .06), 'white', (0, .31, 0)); k.put(rbox((1.0, .08, .90), .03), 'sky', (0, .66, -.04), (-7, 0, 0)); k.put(rbox((1.17, .22, .97), .05), 'orange', (0, .18, 0)); k.put(tube([(-.40, .40, -.48), (-.40, .52, -.62), (.40, .52, -.62), (.40, .40, -.48)], .035, 7), 'metal')
def podium(k): [(k.put(rbox((1.35, h, 1.3), .08), c, (x, h / 2, 0)), k.put(word(n, 'LilitaOne-Regular', .06), 'white', (x, h - .32, .66), sc=.46)) for x, h, c, n in ((0, 1.0, 'yellow', '1'), (-1.38, .70, 'sky', '2'), (1.38, .50, 'orange', '3'))]
def trophy(k): k.put(lathe([(0, 0), (.24, 0), (.24, .10), (.10, .14), (.055, .24), (.055, .34), (.16, .42), (.27, .60), (.30, .84), (.27, .84), (.24, .66), (0, .50)], 22), 'gold'); [k.put(tube(smooth([(.27 * g, .78, 0), (.44 * g, .74, 0), (.42 * g, .56, 0), (.22 * g, .50, 0)], 10), .028, 7), 'gold') for g in (1, -1)]; k.put(rbox((.52, .18, .52), .04), 'brown', (0, -.09, 0)); a = np.arange(10) / 10 * TAU + np.pi / 2; r = np.where(np.arange(10) % 2, .05, .11); k.put(plate(np.c_[r * np.cos(a), r * np.sin(a)], .03, .008), 'white', (0, .68, .285))
def star(k): a = np.arange(10) / 10 * TAU + np.pi / 2; r = np.where(np.arange(10) % 2, .20, .42); P = np.c_[r * np.cos(a), r * np.sin(a)]; n = 10; [k.put((np.r_[np.c_[P, np.zeros(n)], [[0, 0, .15 * s]]][np.array([(i, (i + 1) % n, n) if s > 0 else ((i + 1) % n, i, n) for i in range(n)])].reshape(-1, 3), np.arange(30).reshape(-1, 3), np.repeat([np.cross(*(lambda a_, b_, c_: (b_ - a_, c_ - a_))(*np.r_[np.c_[P, np.zeros(n)], [[0, 0, .15 * s]]][list((i, (i + 1) % n, n) if s > 0 else ((i + 1) % n, i, n))])) for i in range(n)], 3, 0)), 'gold') for s in (1, -1)]
def banana(k): k.put(tube(smooth([(-.36, .16, 0), (-.20, .0, 0), (.05, -.03, 0), (.28, .08, 0), (.38, .24, 0)], 16), np.r_[.03, np.linspace(.07, .115, 6), np.linspace(.115, .07, 7), .04, .02], 9), 'yellow'); k.put(ball(.04, 6, 4), 'brown', (.39, .26, 0)); k.put(ball(.035, 6, 4), 'brown', (-.37, .17, 0))
def finish(k):
    """결승 아치: 바둑판 무늬"""
    X = 3.3
    for g in (1, -1): k.put(cyl(.26, .22, 5.0, 14), 'red', (X * g, .1, 0)); k.put(ball(.34, 12, 8), 'gold', (X * g, 5.35, 0)); k.put(torus(.34, .13, 18, 8), 'white', (X * g, .4, 0))
    for i in range(16):
        for j in range(3): k.put(rbox((.405, .40, .16), .02), 'white' if (i + j) % 2 else 'ink', (-3.04 + i * .405, 4.0 + j * .40, 0))
    s = 'FINISH'; [k.put(word(ch, 'LilitaOne-Regular', .14), 'red', (x, 5.62, .0), sc=.98) for ch, x, w in letters(s, .98)]; k.put(rbox((4.0, .12, .30), .05), 'gold', (0, 5.18, 0))
def dolphin(k):
    P = smooth([(0, -.02, 1.02), (0, .0, .86), (0, .10, .60), (0, .14, .15), (0, .06, -.45), (0, .0, -.95), (0, .02, -1.22)], 24); r = np.interp(np.linspace(0, 1, 24), [0, .10, .20, .42, .68, .9, 1], [.045, .085, .235, .31, .20, .08, .045]); v, t, n = tube(P, r, 14); y = v[:, 1] - np.interp(-v[:, 2], -P[:, 2], P[:, 1]); k.put((v, t, n), 'rub', color=over_(lin('#3f9ff0'), lin('#eafaff'), y, -.06))
    k.put(sheet(lambda u, w: (0 + (.03 - .03 * w) * (u - .5) * 2, .38 + .32 * w, .15 - .28 * w ** 1.4 - .22 * (abs(u - .5) * 2) * (1 - w) * np.sign(u - .5)), 5, 5, True), 'rub', color='#3f9ff0')
    for g in (1, -1): k.put(ball((.30, .035, .13), 10, 6), 'rub', (.38 * g, -.02, .32), (0, 28 * g, -24 * g), color='#3f9ff0'); k.put(ball((.26, .03, .12), 10, 6), 'rub', (.18 * g, .03, -1.27), (0, 34 * g, 0), color='#3f9ff0'); k.put(ball((.035, .05, .035), 8, 6), 'ink', (.205 * g, .17, .62)); k.put(ball(.014, 5, 4), 'white', (.232 * g, .19, .64))
def over_(a, b, y, c): m = np.clip((c - y) / .03 + .5, 0, 1)[:, None]; return a * (1 - m) + b * m
def mega(k): k.put(lathe([(.05, 0), (.07, .05), (.10, .30), (.24, .52), (.22, .52), (.08, .30)], 16), 'red', r=(90, 0, 0)); k.put(tube([(0, -.06, .08), (0, -.20, .10), (0, -.20, .18), (0, -.08, .22)], .02, 6), 'white')
def fine(f, q): return lambda k: (FINE.__setitem__(0, q), f(k), FINE.__setitem__(0, 1))   # 가까이서 크게 보이는 것은 더 곱게
T_ = dict(shell=shell, pearl=pearl, gull=gullbody, wing=gullwing, rope=rope, hurdle=hurdle, log=log, arch0=lambda k: arch(k, '#ff5a4f', '#ffffff'), arch1=lambda k: arch(k, '#ffc21f', '#ffffff'), arch2=lambda k: arch(k, '#19b9b0', '#ffffff'), card0=lambda k: cardback(k, '#ff5a4f'), card1=lambda k: cardback(k, '#ffb400'), card2=lambda k: cardback(k, '#12b0a8'), bubble=bubble, mark=boxmark, arrow=arrow, ramp=ramp, paddle=paddle, kick=kick, crab=crab, block=block, podium=podium, trophy=trophy, star=star, banana=banana, finish=finish, dolphin=dolphin, mega=mega, duck=fine(lambda k: duck(k, .62), 1.7), float=lambda k: buoy(k, '#ff4a3e', '#ffffff'), float2=lambda k: buoy(k, '#ffc21f', '#38aef5'), ball=beach, flamingo=fine(lambda k: flamingo(k, .62), 1.5))
if __name__ == '__main__':
    out, ix = [], []; import tempfile
    for n, f in T_.items():
        k = Kit(); f(k); V, T, N, C, G, L, S = D = k.done(); big = max(1., np.ptp(V, axis=0).max() / 1.); sun, sky = W.bake(V, T, N, C, int(os.environ.get('SPP', 32))); p = tempfile.mktemp(); r = W.pack(p, V, T, N, C, G, L, S, np.ones_like(sky), np.clip(sky * 1.0 + .06, 0, 1.2)); b = open(p, 'rb').read(); os.remove(p); out.append(b); ix.append([n, len(b)]); print(n, r, end=' ', flush=True)
    h = json.dumps(ix).encode(); open(W.OUT + 'things.bin', 'wb').write(struct.pack('<I', len(h)) + h + b''.join(out)); print('\n모두', (len(h) + sum(map(len, out))) // 1024, 'KB')
