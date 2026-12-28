# 큰 소품: 건물, 가게, 관중석, 미끄럼틀, 구름다리, 아치
import numpy as np
from kit import *
from props import *
M('crowd', '#ffffff', .05, 'none'); LAYER['crowd'] = 10; LAYER['glowwin'] = 11
MATS['crowd'] = (np.ones(3), .05, 10, 0.); MATS['glow'] = (*MATS['glow'][:2], 11, 0.); MATS['screen'] = (lin('#1b2a5c'), .6, 11, 0.)
FURS = ['#f59b2d', '#b98350', '#fff4e6', '#8f9bb0', '#ffd23e', '#ff9ec4', '#7bd05a', '#6b4a36', '#5cc8f2', '#ffb27a']
def critter(k, seed=0, loc=(0, 0, 0), ry=0, s=.8, up=None, mini=False, sit=False):
    """관중: 토끼·곰·개구리·오리·고양이·코끼리. mini 는 멀리 앉은 관중용"""
    g = R_(seed + 11); kind = seed % 6; fur = {2: '#7bd05a', 3: '#ffd23e', 5: '#a9b8d6'}.get(kind, FURS[g.integers(len(FURS))]); shirt = MATS[GAY[g.integers(8)]][0]; ph = float(g.uniform(.05, 1)); up = g.uniform() < .6 if up is None else up; o = dict(sway=ph); f = lin(fur); W = lin('#fff8ea'); q = lambda a, b: (6, 4) if mini else (a, b)
    with k.push(loc, ry, s):
        k.put(lathe([(0, .10), (.20, .11), (.265, .22), (.25, .40), (.17, .58), (.12, .66)], 6 if mini else 10, 80), 'crowd', color=shirt, **o)
        if not mini: [k.put(ball((.10, .075, .15), 7, 5), 'crowd', (.125 * a, .075 if not sit else -.20, .07 if not sit else .50), color=f, **o) for a in (1, -1)]
        if sit: [k.put(tube([(.12 * a, .16, .05), (.13 * a, .17, .34), (.135 * a, .02, .44), (.135 * a, -.16, .46)], [.085, .08, .07, .075], 6), 'crowd', color=f, **o) for a in (1, -1)]
        k.put(ball((.30, .27, .27), *((8, 5) if mini else (11, 8))), 'crowd', (0, .82, 0), color=f, **o)
        for a in (1, -1):
            if kind == 0: k.put(ball((.075, .26, .05), *((4, 4) if mini else (7, 6))), 'crowd', (.12 * a, 1.22, -.02), (0, 0, -9 * a), color=f, **o)
            elif kind == 1: k.put(ball((.10, .10, .06), *((5, 4) if mini else (7, 5))), 'crowd', (.20 * a, 1.03, 0), color=f, **o)
            elif kind == 4: k.put(lathe([(.10, 0), (0, .19)], 4 if mini else 5), 'crowd', (.20 * a, 1.0, 0), (0, 0, -20 * a), color=f, **o)
            elif kind == 2: k.put(ball(.10, *((5, 4) if mini else (8, 6))), 'crowd', (.14 * a, 1.06, .06), color=W, **o)
            elif kind == 5: k.put(ball((.19, .21, .05), *((6, 4) if mini else (9, 6))), 'crowd', (.35 * a, .86, -.03), (0, 22 * a, 0), color=f, **o)
        if kind == 3: k.put(ball((.13, .045, .13), *q(8, 5)), 'crowd', (0, .78, .25), color=MATS['orange'][0], **o)
        elif kind == 5 and not mini: k.put(tube(smooth([(0, .80, .22), (0, .66, .36), (0, .56, .34)], 5), np.linspace(.075, .05, 5), 6), 'crowd', color=f, **o)
        elif not mini: k.put(ball((.15, .10, .09), 8, 6), 'crowd', (0, .76, .20), color=W, **o); k.put(ball((.045, .035, .03), 6, 4), 'crowd', (0, .81, .285), color=lin('#33201c'), **o)
        for a in (1, -1): k.put(ball((.036, .050, .025), *((4, 3) if mini else (6, 5))), 'crowd', (.115 * a, .90 if kind != 2 else 1.07, .235 if kind != 2 else .15), color=lin('#2a1c18'), **o); k.put(tube([(.20 * a, .46, .02), (.33 * a, .62 if up else .32, .06), (.36 * a, .92 if up else .20, .08)][::2 if mini else 1], [.07, .06, .065][::2 if mini else 1], 3 if mini else 6, not mini), 'crowd', color=f, **o)
def sign(k, s, size=.6, c='white', y=0, z=0, x=0, flip=False, depth=.10, font='LilitaOne-Regular'): v, t, n = word(s, font, depth); k.put((v, t, n), c, (x, y, z), (0, 0, 0), (-size if flip else size, size, size))
def window(k, w=.9, h=1.3, c='white', x=0, y=0, z=0):
    a = np.linspace(0, np.pi, 11); P = np.r_[[(-w / 2, 0), (w / 2, 0)], np.c_[w / 2 * np.cos(a), h - w / 2 + w / 2 * np.sin(a)]]; q = lambda e: (P - [0, h / 2]) * (1 + e) + [0, h / 2]; k.put(plate(q(.20), .10, .03, False), c, (x, y, z + .03)); k.put(plate(q(0), .06, .01, False), 'glass', (x, y, z + .075)); k.put(rbox((.045, h * .96, .03), .01), c, (x, y + h * .49, z + .115)); k.put(rbox((w * .98, .045, .03), .01), c, (x, y + h * .50, z + .115)); k.put(rbox((w * 1.45, .10, .24), .035), c, (x, y - .05, z + .10))
def awning(k, w=3., d=1.1, a='red', b='white', y=2.5, z=0, drop=.42, n=None):
    n = n or max(4, int(w / .36))
    for i in range(n): x0 = -w / 2 + w * i / n; f = lambda u, v, x0=x0: (x0 + w / n * u, y - drop * min(1, v / .82) - (.14 + .08 * np.sin(np.pi * u)) * max(0, (v - .82) / .18), z + d * min(1, v / .82) + .01 * (v > .82)); s = sheet(f, 4, 6, True); k.put(s, 'cloth', color=np.repeat((MATS[a][0] if i % 2 else MATS[b][0])[None], len(s[0]), 0), sway=0)
def gable(k, w, d, h, c='roof', o=.35):
    """맞배지붕: 앞(+Z)과 뒤로 흘러내린다"""
    for s in (1, -1): a = np.degrees(np.arctan2(h, d / 2 + o)); L = np.hypot(h, d / 2 + o); k.put(rbox((w + 2 * o, .14, L), .05, 2, (int(w / 1.2) + 1, 1, 3)), c, (0, h / 2, s * (d / 4 + o / 2)), (s * a, 0, 0))
def school(k, w=13., seed=0, flip=False):
    """본관: 시계탑과 둥근 창이 있는 밝은 건물"""
    d = 4.; h = 4.6; k.put(rbox((w, h, d), .10, 2, (14, 6, 3)), 'cream', (0, h / 2, -d / 2)); k.put(rbox((w + .16, .7, d + .16), .06, 2, (14, 1, 3)), 'teal', (0, .35, -d / 2)); k.put(rbox((w + .5, .30, d + .5), .10, 2, (14, 1, 3)), 'white', (0, h + .06, -d / 2)); k.put(rbox((w + .14, .16, d + .14), .05, 2, (14, 1, 3)), 'orange', (0, 2.45, -d / 2))
    with k.push((0, h + .2, -d / 2)): gable(k, w, d, 1.5, 'roof')
    for s in (1, -1): v = np.array([(-.0, 0, d / 2), (0, 0, -d / 2), (0, 1.42, 0)]); k.put((v, np.array([(0, 1, 2)] if s > 0 else [(1, 0, 2)]), np.repeat([[s, 0, 0]], 3, 0).astype(float)), 'cream', (s * w / 2, h + .2, -d / 2))
    xs = np.linspace(-w / 2 + 1.1, w / 2 - 1.1, 6)
    for i, x in enumerate(xs):
        window(k, .95, 1.25, 'white', x, 2.85, 0)
        if i in (0, 1, 4, 5): window(k, 1.0, 1.35, 'white', x, .92, 0); k.put(rbox((1.35, .22, .30), .06), 'plank2', (x, .80, .24)); [bush_(k, x + q, .98, .26, .17, i * 5 + j) for j, q in enumerate((-.42, 0, .42))]
    # 시계탑
    k.put(rbox((2.9, 7.0, 2.6), .10, 2, (4, 8, 3)), 'white', (0, 3.5, -1.0)); k.put(rbox((3.2, .28, 2.9), .10), 'teal', (0, 7.05, -1.0)); k.put(lathe([(1.65, 0), (1.62, .12), (1.30, .75), (.80, 1.35), (.28, 1.75), (.0, 1.85)], 20), 'roof', (0, 7.15, -1.0)); k.put(cyl(.05, .03, 1.1, 8), 'yellow', (0, 8.9, -1.0)); k.put(ball(.13, 10, 7), 'yellow', (0, 10.0, -1.0))
    k.put(cyl(.78, .78, .14, 28, .04), 'teal', (0, 5.55, .30), (90, 0, 0)); k.put(cyl(.64, .64, .16, 28, .03), 'white', (0, 5.55, .31), (90, 0, 0)); k.put(rbox((.07, .42, .03), .01), 'dark', (0, 5.72, .50)); k.put(rbox((.32, .07, .03), .01), 'dark', (.14, 5.55, .50))
    for i in range(12): a = i / 12 * TAU; k.put(ball(.035, 6, 4), 'red', (.52 * np.sin(a), 5.55 + .52 * np.cos(a), .48))
    a = np.linspace(0, np.pi, 13); P = np.r_[[(-.85, 0), (.85, 0)], np.c_[.85 * np.cos(a), 1.55 + .85 * np.sin(a)]]; k.put(plate(P * 1.14, .12, .03), 'orange', (0, .0, .34)); k.put(plate(P, .10, .01), 'glass', (0, .0, .40)); k.put(rbox((.07, 2.3, .06), .02), 'orange', (0, 1.15, .46)); sign(k, 'SPLASH', .72, 'orange', 3.95, .36, 0, flip); sign(k, 'SCHOOL', .72, 'teal', 3.30, .36, 0, flip)
def bush_(k, x, y, z, r, seed): k.put(blob((r, r * .85, r), .10, seed, 8, 5), 'hedge2' if seed % 2 else 'hedge', (x, y, z)); g = R_(seed); c = ['pink', 'red', 'yellow', 'white'][seed % 4]; [k.put(ball(.055, 6, 4), c, (x + r * .7 * np.cos(a), y + r * .55, z + r * .7 * np.sin(a) + .03)) for a in g.uniform(0, 6, 3)]
def house(k, w=6., h=3.4, d=3.6, c='sky', roofc='roof', seed=0):
    k.put(rbox((w, h, d), .08, 2, (7, 5, 3)), c, (0, h / 2, -d / 2)); k.put(rbox((w + .12, .45, d + .12), .05), 'white', (0, .22, -d / 2)); k.put(rbox((w + .3, .2, d + .3), .06), 'white', (0, h, -d / 2))
    with k.push((0, h + .1, -d / 2)): gable(k, w, d, 1.25, roofc)
    for s in (1, -1): v = np.array([(0, 0, d / 2), (0, 0, -d / 2), (0, 1.18, 0)]); k.put((v, np.array([(0, 1, 2)] if s > 0 else [(1, 0, 2)]), np.repeat([[s, 0, 0]], 3, 0).astype(float)), c, (s * w / 2, h + .1, -d / 2))
    for x in (-w * .32, w * .32): window(k, .9, 1.25, 'white', x, 1.35, 0); awning(k, 1.5, .55, GAY[seed % 6], 'white', 2.95, .02, .28, 5) if False else None
    k.put(rbox((1.1, 2.1, .12), .05), GAY[(seed + 2) % 6], (0, 1.05, .04)); k.put(ball(.06, 8, 6), 'yellow', (.36, 1.05, .14)); 
    with k.push((-w * .42, 0, .5)): pot(k, 'white', seed, .28)
def icecream(k, s=1., flavors=('pink', 'mint', 'cream')):
    k.put(lathe([(.02, 0), (.62, 1.75), (.70, 1.80), (.70, 1.95), (.55, 1.95)], 18), 'cone', (0, 0, 0), sc=s)
    for (x, y, z), c in zip(((-.30, 2.15, .10), (.30, 2.18, .05), (0, 2.68, .0)), flavors): k.put(blob((.50, .47, .50), .05, len(c), 14, 9), c, np.array((x, y, z)) * s, sc=s)
    k.put(ball(.15, 10, 7), 'red', np.array((.02, 3.22, .02)) * s, sc=s); k.put(tube([(0, 3.3, 0), (.10, 3.52, .02)], .018, 5), 'green', sc=s)
def hotdog(k, s=1.):
    k.put(ball((1.15, .34, .46), 20, 10), 'bun', (0, .34, 0), sc=s); k.put(tube(smooth([(-1.28, .58, .05), (-.6, .54, .05), (0, .53, .05), (.6, .54, .05), (1.28, .58, .05)], 12), np.r_[.12, np.full(10, .22), .12], 10), 'sausage', sc=s); x = np.linspace(-1.0, 1.0, 40); k.put(tube(np.c_[x, np.full(40, .78), .05 + .11 * np.sin(x * 14)], .045, 6), 'yellow', sc=s)
def juice(k, s=1., c='orange'): k.put(lathe([(0, 0), (.42, 0), (.46, .05), (.60, 1.35), (.63, 1.38), (.63, 1.46), (.50, 1.46), (.48, 1.36), (0, 1.36)], 18), c, sc=s, gloss=.7); k.put(tube([(.12, .9, 0), (.22, 2.0, 0), (.62, 2.22, 0)], .05, 7), 'red', sc=s); k.put(cyl(.36, .36, .10, 18, .02), 'yellow', (-.42 * s, 1.50 * s, 0), (0, 0, 74), sc=s)
def melon(k, s=1.):
    a = np.linspace(0, np.pi, 17); P = np.c_[1.0 * np.cos(a), -1.0 * np.sin(a)]; k.put(plate(np.r_[P, [[-.98, .02]]][:-1] * 1.0, .30, .04), 'green', (0, 1.05 * s, 0), sc=s); k.put(plate(P * .90, .33, .04), 'white', (0, 1.05 * s, 0), sc=s); k.put(plate(P * .83, .36, .04), 'red', (0, 1.05 * s, 0), sc=s)
    for x, y in ((-.45, -.18), (0, -.22), (.45, -.18), (-.22, -.48), (.24, -.50)):
        for z in (.18, -.18): k.put(ball((.04, .065, .02), 6, 4), 'dark', (x * s, (1.05 + y) * s, z * s), sc=s)
def stall(k, kind=0, a='red', b='white', flip=False):
    """먹거리 가게. 지붕 위에 커다란 모형"""
    w = 3.4; k.put(rbox((w, 1.05, 1.0), .07, 2, (5, 2, 1)), b, (0, .52, -.5)); k.put(rbox((w + .25, .12, 1.3), .05), a, (0, 1.10, -.45)); k.put(rbox((w, 2.9, .14), .05, 2, (5, 4, 1)), a, (0, 1.45, -2.3)); k.put(rbox((w + .1, .16, 2.6), .06), b, (0, 2.95, -1.2)); awning(k, w + .3, 1.2, a, b, 2.98, .06, .45, 10)
    for x in (-w / 2 + .07, w / 2 - .07): k.put(cyl(.06, .06, 2.9, 8), 'white', (x, 0, -.06)); k.put(rbox((.10, 2.9, 2.2), .04, 1, (1, 4, 3)), a, (x, 1.45, -1.2))
    for i in range(6): x = -w / 2 + .35 + i * (w - .7) / 5; k.put(rbox((.36, .60, .05), .02), GAY[i], (x, .55, .02))
    y = 3.02
    with k.push((0, y, -1.1)): [icecream(k, .95), None] if kind == 0 else hotdog(k, 1.25) if kind == 1 else juice(k, 1.15) if kind == 2 else melon(k, 1.25)
    sign(k, ['ICE CREAM', 'HOT DOGS', 'JUICE BAR', 'FRUIT'][kind], .50 if kind < 2 else .56, b, 1.86, -2.18, 0, flip)
def bleachers(k, w=13., rows=5, seed=0, c='sky', c2='white', crowd=1.):
    g = R_(seed)
    for r in range(rows): y = .55 + r * .62; z = -r * .95; k.put(rbox((w, y, .97), .04, 1, (13, 1, 1)), c2 if r % 2 else c, (0, y / 2, z - .5)); k.put(rbox((w - .3, .09, .46), .04, 1, (13, 1, 1)), ['orange', 'yellow', 'orange', 'yellow', 'orange', 'yellow'][r], (0, y + .05, z - .55))
    n = int(w / 1.0)
    for r in range(rows):
        for i in range(n):
            if g.uniform() < crowd: critter(k, int(g.integers(1000)), (-w / 2 + .5 + i * (w - 1) / (n - 1) + g.uniform(-.08, .08), .60 + r * .62, -r * .95 - .52), g.uniform(-14, 14), g.uniform(.74, .90), None, True)
    y = .55 + rows * .62; k.put(rbox((w + .3, y + .9, .16), .05, 1, (13, 5, 1)), 'navy', (0, (y + .9) / 2, -rows * .95 - .12))
def slidetower(k, a='yellow', b='red', h=5.2, seed=0):
    """돌돌 감긴 물 미끄럼틀"""
    for x in (-1.1, 1.1):
        for z in (-1.1, 1.1): k.put(cyl(.13, .13, h + 2.3, 10), 'white', (x, 0, z))
    k.put(rbox((2.7, .20, 2.7), .07, 2, (2, 1, 2)), b, (0, h, 0)); k.put(lathe([(2.05, 0), (2.02, .10), (1.1, .95), (.30, 1.75), (0, 1.9)], 8), a, (0, h + 2.2, 0), (0, 22.5, 0)); flagtop(k, h + 4.0, b)
    for z in (1.25, -1.25): k.put(rbox((2.5, .10, .08), .03), a, (0, h + .85, z)); k.put(rbox((2.5, .10, .08), .03), a, (0, h + .50, z))
    for i in range(9): k.put(rbox((1.0, .07, .26), .03), 'plank2', (0, .30 + i * (h - .3) / 9, -1.35 - (9 - i) * .16))
    n = 46; t = np.linspace(0, 1, n); an = .3 + t * TAU * 1.45; R = 2.35 + .25 * np.sin(t * 5); P = np.c_[1.2 * (1 - np.minimum(1, t * 9)) + R * np.sin(an) * np.minimum(1, .45 + t * 5), h + .15 - (h - .45) * (t ** .96), R * np.cos(an) * np.minimum(1, .45 + t * 5)]; q = np.linspace(np.pi * 1.0, TAU, 9); o = np.c_[np.cos(q), np.sin(q)]; sh = np.r_[o, o[::-1] * .84]; k.put(tube(P, .62, shape=sh, cap=False), a)
def flagtop(k, y, c): k.put(cyl(.04, .03, .9, 6), 'white', (0, y, 0)); f = lambda u, v: (.03 + .75 * u, y + .86 - .46 * v * (1 - u * .9) - .23 * u, .05 * np.sin(u * 5)); s = sheet(f, 6, 3, True); k.put(s, c, sway=np.clip(s[0][:, 0], 0, 1) * .8)
def guardchair(k, c='red'):
    for x in (-.55, .55):
        for z in (-.5, .5): k.put(tube([(x * 1.35, 0, z * 1.35), (x * .8, 2.0, z * .8)], .055, 7), 'white')
    for y in (.5, 1.0, 1.5): k.put(rbox((1.3 - y * .22, .07, .09), .025), 'white', (0, y, .62 - y * .12))
    k.put(rbox((1.15, .12, 1.05), .05), c, (0, 2.05, 0)); k.put(rbox((1.15, .95, .12), .05), c, (0, 2.55, -.50), (-8, 0, 0)); [k.put(rbox((.10, .10, .9), .04), 'white', (x, 2.42, 0)) for x in (-.55, .55)]
    with k.push((0, 2.1, -.45), sc=.85): parasol(k, c, 'white', 2.1, 1.25, 0)
def locker(k, w=4., seed=0):
    n = int(w / .55); k.put(rbox((w, 2.0, .55), .05, 1, (6, 3, 1)), 'white', (0, 1.0, -.28))
    for i in range(n):
        for j in range(3): k.put(rbox((w / n - .07, .58, .06), .02), GAY[(i * 2 + j + seed) % 6], (-w / 2 + (i + .5) * w / n, .36 + j * .64, .01)); k.put(ball(.03, 5, 4), 'white', (-w / 2 + (i + .5) * w / n + .15, .36 + j * .64, .06))
def boards(k, seed=0):
    """킥보드 꽂이"""
    k.put(rbox((2.3, .16, .6), .05), 'white', (0, .10, 0))
    for i in range(7): a = np.linspace(0, np.pi, 9); P = np.r_[[(-.22, 0), (.22, 0)], np.c_[.22 * np.cos(a), .52 + .20 * np.sin(a)]]; k.put(plate(P, .09, .03), GAY[(i + seed) % 7], (-.95 + i * .32, .14, 0), (0, 62, 0))
def screen(k, w=5.2, h=2.9, y=3.2):
    for x in (-w * .36, w * .36): k.put(cyl(.13, .11, y + .3, 10), 'white', (x, 0, -.2))
    k.put(rbox((w + .4, h + .4, .34), .12, 2, (5, 3, 1)), 'orange', (0, y + h / 2, -.1)); k.put(rbox((w, h, .30), .06), 'screen', (0, y + h / 2, -.02))
def topiary(k, kind=0, seed=0):
    k.put(rbox((1.9, .55, 1.3), .10, 2), 'white', (0, .27, 0)); g = 'hedge'
    if kind == 0: k.put(blob((.80, .55, .56), .05, 1, 16, 10), g, (0, 1.05, 0)); k.put(blob(.42, .05, 2, 13, 8), g, (.52, 1.75, 0)); k.put(ball((.22, .08, .16), 8, 5), 'orange', (.95, 1.70, 0)); k.put(ball(.05, 6, 4), 'dark', (.75, 1.86, .30)); k.put(ball(.05, 6, 4), 'dark', (.75, 1.86, -.30))
    else: k.put(blob((.95, .62, .42), .05, 3, 16, 10), g, (.1, 1.25, 0)); k.put(blob((.30, .55, .14), .04, 4, 9, 7), g, (-1.0, 1.35, 0), (0, 0, 18)); k.put(ball(.07, 7, 5), 'white', (.62, 1.42, .33)); k.put(ball(.07, 7, 5), 'white', (.62, 1.42, -.33))
def fountain(k):
    k.put(lathe([(0, 0), (1.45, 0), (1.5, .06), (1.5, .52), (1.44, .58), (1.30, .58), (1.26, .40), (0, .40)], 26), 'white'); k.put(cyl(.20, .14, 1.2, 12), 'white', (0, .3, 0)); k.put(lathe([(0, 0), (.10, 0), (.62, .22), (.68, .32), (.60, .32), (.05, .16), (0, .16)], 20), 'teal', (0, 1.35, 0)); k.put(ball(.17, 10, 7), 'yellow', (0, 1.72, 0)); k.put(cyl(1.27, 1.27, .02, 24, .005), 'glass', (0, .47, 0))
def fence(k, w, c='white', h=.85): n = int(w / .42); [k.put(plate([(-.10, 0), (.10, 0), (.10, h - .1), (0, h), (-.10, h - .1)], .05, .015), c, (-w / 2 + (i + .5) * w / n, 0, 0)) for i in range(n)]; [k.put(rbox((w, .08, .04), .015, 1, (int(w), 1, 1)), c, (0, y, -.04)) for y in (h * .28, h * .66)]
# ── 물길을 가로지르는 것(문 역할) ──
def archsign(k, s='SPLASH SCHOOL', c='orange', half=2.65):
    X = half + .75; H = 5.0
    for g in (1, -1): k.put(cyl(.30, .24, .5, 14), 'white', (X * g, .1, 0)); k.put(cyl(.17, .17, H, 12), c, (X * g, .3, 0)); k.put(ball(.27, 12, 8), 'yellow', (X * g, H + 1.72, 0)); k.put(cyl(.12, .12, 1.4, 10), 'white', (X * g, H + .2, 0)); [ring(k, 'red', 'white', .30, .11, loc=(X * g, y, 0)) for y in (1.5,)]
    P = smooth([(-X, H - .1, 0), (-X * .5, H + .62, 0), (0, H + .85, 0), (X * .5, H + .62, 0), (X, H - .1, 0)], 22); k.put(tube(P + [0, .55, 0], .12, 9), 'white'); k.put(tube(P - [0, .62, 0], .12, 9), 'white'); q = P; m = len(q)
    f = lambda sg: (lambda u, v: (lambda p: (p[0], p[1] - .55 + 1.08 * v, sg * .05))(q[min(m - 1, int(round(u * (m - 1))))])); a = sheet(f(1), m, 4); b = sheet(f(-1), m, 4); k.put(a, 'teal'); k.put((b[0], b[1][:, ::-1], -b[2]), 'teal')
    for ch, x, w in letters(s, .82): y = np.interp(x, q[:, 0], q[:, 1]); sl = np.degrees(np.arctan(np.interp(x + .1, q[:, 0], q[:, 1]) - np.interp(x - .1, q[:, 0], q[:, 1])) * 5) * .9; k.put(word(ch, 'LilitaOne-Regular', .10), 'white', (x, y - .02, .12), (0, 0, sl), (.82, .82, .82))
    bunting(k, (-X, H + 1.4, 0), (-X - 5, 4.0, -1), .5, 8); bunting(k, (X, H + 1.4, 0), (X + 5, 4.0, -1), .5, 8, 2)
def letters(s, size, gap=.05):
    out, x = [], 0.
    for ch in s:
        if ch == ' ': x += .32 * size; continue
        v = word(ch, 'LilitaOne-Regular', .10)[0]; w = np.ptp(v[:, 0]) * size; out.append([ch, x + w / 2 - v[:, 0].mean() * 0, w]); x += w + gap * size
    return [(c, p - (x - gap * size) / 2, w) for c, p, w in out]
def tubearch(k, half=2.65, cs=('red', 'yellow', 'teal', 'orange', 'sky', 'pink')):
    """공기로 부푼 무지개 아치"""
    X = half + .62; a = np.linspace(-.12, np.pi + .12, 43); P = np.c_[X * np.cos(a), .15 + 5.3 * np.maximum(np.sin(a), -.03), 0 * a]; r = .44 * (1 - .10 * np.abs(np.cos(np.linspace(0, 21 * np.pi, 43)))); v, t, n = tube(P, r, 12); i = np.r_[np.repeat(np.arange(43), 12), np.zeros(len(v) - 43 * 12, int)]; C = np.array([MATS[c][0] for c in cs]); k.put((v, t, n), 'red', color=C[(i // 3) % len(cs)], gloss=.5)
def bridge(k, half=2.65, c='plank', seed=0, crowd=True):
    """구름다리. 친구들이 손을 흔든다"""
    X = half + 1.6; n = 24; x = np.linspace(-X, X, n + 1); y = 3.55 + 1.05 * np.cos(x / X * np.pi / 2)
    for i in range(n): m = (x[i] + x[i + 1]) / 2; a = np.degrees(np.arctan2(y[i + 1] - y[i], x[i + 1] - x[i])); k.put(rbox((2 * X / n * 1.0, .12, 2.0), .03), c, (m, (y[i] + y[i + 1]) / 2, 0), (0, 0, a), gloss=.1)
    for z in (1.0, -1.0): k.put(tube(np.c_[x, y - .10, 0 * x + z], .13, 8), 'orange'); k.put(tube(np.c_[x, y + .95, 0 * x + z], .07, 8), 'white'); [k.put(cyl(.045, .045, .95, 6), 'white', (x[i], y[i], z)) for i in range(0, n + 1, 3)]
    for g in (1, -1): k.put(rbox((1.0, 3.9, 2.4), .12, 2, (1, 4, 2)), 'cream', (g * (X + .2), 1.80, 0)); k.put(rbox((1.3, .25, 2.7), .08), 'teal', (g * (X + .2), 3.80, 0))
    if crowd: [critter(k, seed + i * 7, (xx, np.interp(xx, x, y) + .05, .55), (i % 2) * 20 - 10, .86, True) for i, xx in enumerate((-1.7, -.75, .35, 1.55))]
def slidecross(k, half=2.65, c='sky'):
    """물길 위를 넘어가는 미끄럼틀 관"""
    P = smooth([(-9, 1.2, -3), (-7, 3.4, -2), (-3.6, 5.6, -.5), (0, 5.9, 0), (3.6, 6.3, .5), (7, 7.6, 1.5), (9, 8.2, 3)], 40); q = np.linspace(np.pi * .98, TAU + .06, 11); o = np.c_[np.cos(q), np.sin(q)]; k.put(tube(P, .85, shape=np.r_[o, o[::-1] * .86], cap=False), c)
    for i in (4, 12, 27, 35): p = P[i]; k.put(cyl(.14, .14, p[1] - .7, 10), 'white', (p[0], 0, p[2])); k.put(torus(.92, .09, 18, 7), 'yellow', p, (0, 0, 90 + np.degrees(np.arctan2(P[i + 1][1] - P[i][1], P[i + 1][0] - P[i][0]))))
