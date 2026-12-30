# 물길을 가로지르는 큰 볼거리. z=0 에 서고 카메라(+Z)를 본다. 가운데(|x|<2)는 4.4 m 위로 비워 둔다(카메라가 밑으로 지나간다)
import numpy as np
from props6 import *
from crowd import animal
from sdf import Clay, mesh, rot
def star(k, r, mat='gold', loc=(0, 0, 0), d=.22, ry=0):
    a = np.arange(10) * TAU / 10 + np.pi / 2; q = np.where(np.arange(10) % 2 == 0, r, r * .52); P_ = np.c_[q * np.cos(a), q * np.sin(a)]
    with k.push(loc, ry):
        v = np.r_[np.c_[P_ * .82, np.full(10, d / 2)], np.c_[P_, np.zeros(10)], np.c_[P_ * .82, np.full(10, -d / 2)], [[0, 0, d * .8], [0, 0, -d * .8]]]; t = []
        for i in range(10): j = (i + 1) % 10; t += [(30, i, j), (i, 10 + i, 10 + j), (i, 10 + j, j), (10 + i, 20 + i, 20 + j), (10 + i, 20 + j, 10 + j), (31, 20 + j, 20 + i)]
        t = np.array(t); f = v[t].reshape(-1, 3); n = np.cross(f[1::3] - f[0::3], f[2::3] - f[0::3]); n = np.repeat(n / np.linalg.norm(n, axis=1, keepdims=True), 3, 0) * .6 + f / np.linalg.norm(f, axis=1, keepdims=True) * .4; k.put(Prim(f, np.arange(len(f)).reshape(-1, 3), n / np.linalg.norm(n, axis=1, keepdims=True)), mat)
def archband(k, R0, R1, d, y0, mat='any', a0=0, a1=180, n=29, sx=1., **o):
    """세워진 반원 띠(안 R0, 밖 R1, 두께 d)"""
    a = np.radians(np.linspace(a0, a1, n)); c = np.c_[np.cos(a) * sx, np.sin(a)]; uv = o.pop('uv', (12, 1)); L = np.linspace(0, 1, n)
    def strip(p, q, flip, w=1.): v = np.r_[p, q]; t = np.array([x for i in range(n - 1) for x in ((i, i + 1, n + i), (i + 1, n + i + 1, n + i))]); t = t[:, ::-1] if flip else t; return Prim(v, t, norms(v, t), np.r_[np.c_[L, 0 * L], np.c_[L, 0 * L + w]] * uv)
    P_ = lambda R, z: np.c_[c * R + (0, y0), np.full(n, z)]; k.put(strip(P_(R0, d / 2), P_(R1, d / 2), True), mat, **o); k.put(strip(P_(R0, -d / 2), P_(R1, -d / 2), False), mat, **o); k.put(strip(P_(R1, d / 2), P_(R1, -d / 2), True), mat, **o); k.put(strip(P_(R0, d / 2), P_(R0, -d / 2), False), mat, **o)
def gate(k):
    """SPLASH SCHOOL 정문"""
    for s in (-1, 1):
        with k.push((s * 3.85, .1, 0)):
            box(k, (1.1, .5, 1.1), (0, .25, 0), 'stoneb', .06); box(k, (.92, .14, .92), (0, .56, 0), 'white', .04); q = cyl(.30, .27, 4.5, 18, .02); k.put(q, 'any', (0, .6, 0), color='#12b8ae', c2='#fffaf0', pat='stripe', uv=np.c_[q.uv[:, 1] * .72 + q.uv[:, 0] * 1., q.uv[:, 1]], gloss=.45); k.put(lathe([(0, 0), (.36, 0), (.40, .06), (.40, .16), (.30, .22), (0, .22)], 18), 'white', (0, 5.1, 0)); shiny(k, .30, 'gold', (0, 5.56, 0), seg=16); ringb(k, '#ff4d42', '#fff8ec', .46, .14, (0, 2.7, .34), (90, 0, 0)); [k.put(rbox((.10, .30, .06), .02), 'white', (q_, 2.1, .30)) for q_ in ()]
            for i, c in enumerate(('pink', 'yellow', 'white', 'red')): bush(k, .40, i + (s > 0) * 5, fl=(c, 'white'), n=9) if i == 0 else None
    archband(k, 3.62, 3.92, .34, 1.98 + .35, 'any', 40, 140, 25, 1.36, color='#ff8f22', c2='#ffc928', pat='stripe', uv=(9, 1), gloss=.4); archband(k, 3.30, 3.62, .24, 1.98 + .35, 'any', 40, 140, 25, 1.40, color='#fffaf0', gloss=.3)
    signb(k, 'school', 4.7, (0, 5.62, .42), 0, 'navy', .22, rx=0); [rod(k, (x, 5.0, .2), (x, 6.2, .2), .05, 'white') for x in (-1.6, 1.6)]
    star(k, .46, 'gold', (0, 6.95, .35)); [star(k, .26, 'yellow', (x, 6.72, .35), .16) for x in (-.95, .95)]; [dolphin(k, .92, '#8fd0ef', (x * 2.95, 5.55, .05), 90 * -x) for x in (-1, 1)]
    [bulbs(k, (s * 3.6, 5.05, .30), (s * 2.35, 5.42, .42), .22, 5, ('#ffe08a',), False) for s in (-1, 1)]; return (-.62, .52, .34)
def rings_(k):
    """물에 반쯤 잠긴 커다란 튜브 문"""
    j = len(k.T); q = torus(4.35, .62, 60, 18); k.put(q, 'any', (0, 1.25, 0), (90, 0, 0), color='#ff4d42', c2='#fff8ec', pat='stripe', uv=q.uv * (8, 1), gloss=.7); clip(k, j, -.12)
    for i in range(8): a = i / 8 * TAU + TAU / 16; q = torus(.655, .035, 16, 5); (lambda p: p[1] > -.2 and k.put(q, 'white', p, (0, 0, np.degrees(a)), gloss=.4))((4.35 * np.cos(a), 1.25 + 4.35 * np.sin(a), 0))
    # 튜브 위에 앉은 노란 오리
    with k.push((0, 6.15, .05), 0, 1.0):
        k.put(ball((.80, .62, 1.0), 20, 12), 'yellow', (0, .42, 0), gloss=.6); shiny(k, .56, 'yellow', (0, 1.28, .42), seg=20, gloss=.6); k.put(ball((.26, .10, .22), 12, 7), 'orange', (0, 1.18, .98), gloss=.5); [(shiny(k, (.075, .10, .05), 'black', (x * .22, 1.42, .90), seg=9), shiny(k, .028, 'white', (x * .22 + .02, 1.46, .945), seg=6), k.put(ball((.34, .26, .60), 12, 8), 'any', (x * .74, .50, -.10), (0, 0, -14 * x), color='#ffb81f', gloss=.5), k.put(ball((.10, .06, .02), 8, 5), 'pink', (x * .36, 1.22, .86), (0, x * 24, 0))) for x in (-1, 1)]; k.put(ball((.20, .20, .32), 10, 6), 'yellow', (0, .78, -.92), (40, 0, 0), gloss=.6); k.put(lathe([(.40, 0), (.39, .16), (.30, .34), (.12, .44), (0, .45)], 18), 'any', (0, 1.58, .36), (-10, 0, 0), color='#2f6fe0', c2='#fffaf0', pat='stripe', rep=(6, 1), gloss=.4)
    return (-.62, .52, .34)
def clip(k, j, y):
    """j 번째 뒤로 넣은 것에서 물 밑에 잠기는 면을 뺀다"""
    V = np.concatenate(k.V); n = 0
    for i in range(j, len(k.T)): m = V[k.T[i]][:, :, 1].max(1) > y; k.T[i] = k.T[i][m]; k.Q[i] = k.Q[i][m]
def arc(R, y0, a0=0, a1=180, n=25, sx=1., z=0.): a = np.radians(np.linspace(a0, a1, n)); return np.c_[R * np.cos(a) * sx, y0 + R * np.sin(a), np.full(n, z)]
def bridge(k):
    """꽃이 흐르는 하얀 돌다리"""
    for s in (-1, 1):
        with k.push((s * 4.35, 0, 0)): box(k, (1.5, 3.2, 2.0), (0, 1.6, 0), 'stoneb', .06); box(k, (1.72, .34, 2.2), (0, .17, 0), 'stone', .05); box(k, (1.72, .22, 2.2), (0, 3.18, 0), 'white', .05); [box(k, (.62, .80, .08), (0, 1.9, 1.02 * q), 'any', .02, color='#12b8ae') for q in (1,)]; ringb(k, '#ff4d42', '#fff8ec', .34, .10, (0, 1.9, 1.10), (90, 0, 0))
    archband(k, 3.55, 4.35, 1.9, 1.02, 'stoneb', 12, 168, 27, 1.02, uv=(16, 1.6)); archband(k, 3.50, 3.72, 2.06, 1.02, 'white', 12, 168, 27, 1.02, uv=(1, 1))
    y = lambda x: 4.55 + .85 * np.cos(np.clip(x / 6.6, -1, 1) * np.pi / 2) ** 1.2 * 1.05; X = np.linspace(-6.6, 6.6, 23); D = np.c_[X, y(X) - .1, 0 * X]
    for a, b in zip(D[:-1], D[1:]): m = (a + b) / 2; box(k, (np.linalg.norm(b - a) + .03, .30, 2.1), m, 'white', .03, (0, 0, np.degrees(np.arctan2(b[1] - a[1], b[0] - a[0]))))
    for z in (-.95, .95):
        k.put(tube(np.c_[X, y(X) + .86, 0 * X + z], .085, 8), 'white')
        for x in np.linspace(-6.4, 6.4, 27): k.put(lathe([(.05, 0), (.075, .10), (.04, .34), (.075, .58), (.05, .74)], 7, 60), 'white', (x, y(x) + .06, z))
    for x in (-5.2, -2.6, 2.6, 5.2): q = k.push((x, y(x) + .02, 1.14), R=rot(0, 0, np.degrees(np.arctan2(y(x + .1) - y(x - .1), .2)))); box(k, (1.7, .34, .34), (0, .06, .05), 'woodd', .03); [k.put(blob((.32, .24, .26), .12, i + int(x * 3), 10, 7), 'leafy', (-.62 + i * .42, .28, .08), color=['#ff5c9a', '#3fae45', '#ffd23e', '#ff5c9a'][i], c2=['#ffb0d0', '#8fdc4c', '#fff0a0', '#ffb0d0'][i], sway=.1) for i in range(4)]; [k.put(tube(smooth([(-.6 + i * .4, .15, .20), (-.56 + i * .4, -.25, .26), (-.62 + i * .4, -.55 - .18 * (i % 2), .22)], 5), .045, 5), 'leafy', sway=.3) for i in range(4)]; k.pop()
    for x in (-3.9, 3.9): streetlamp(k.push((x, y(x) + .05, .95)), 1.7, 'iron', '#ffe6b0', 1, False); k.pop()
    for i, (x, it) in enumerate(((-1.7, 'flag'), (-.1, ''), (1.55, 'ice'))): animal(k, 1300 + i * 9, (x, y(x) + .05, .55), 0, 1.15, 'stand', item=it)
    return (-.42, .80, .30)
def donutarch(k):
    """한 입 베어 물고 싶은 도넛 문"""
    j = len(k.T); donut(k, 1., '#ff7fb8', (0, .85, 0), (90, 0, 0), 120, '#eaa54e', 4.35, .92); clip(k, j, -.12)
    for s in (-1, 1):
        q = tube(smooth([(s * 5.9, 0, .4), (s * 5.9, 3.4, .4), (s * 5.75, 4.6, .4), (s * 5.15, 5.1, .4), (s * 4.7, 4.55, .4)], 18), .20, 10); k.put(q, 'any', color='#ff4d42', c2='#fff8ec', pat='twist', uv=np.c_[q.uv[:, 0], q.uv[:, 1] * .8], gloss=.7)
        with k.push((s * 6.5, .1, 1.0), -s * 24): juicecup(k, 1.15, *(('#ff9a2a', '#ffc14a') if s > 0 else ('#ff5a7a', '#ff9ab0')))
    signb(k, 'donuts', 3.1, (0, 6.55, .55), 0, 'pink', .22, rx=-4); [rod(k, (x, 5.7, .3), (x, 6.3, .45), .05, 'white') for x in (-1.1, 1.1)]
    for x, y, c, r in ((-1.95, 6.55, '#8f62f2', 14), (1.95, 6.55, '#4cc3f5', -14)): donut(k, .42, c, (x, y, .55), (90, r, 0), 14)
    shiny(k, .34, 'red', (0, 7.40, .5), seg=14, gloss=.9); k.put(tube(smooth([(0, 7.7, .5), (.10, 7.95, .5), (.34, 8.1, .5)], 6), .035, 5), 'green')
    return (-.74, .42, .24)
def pergola(k):
    """장미 덩굴과 바람개비 문"""
    for s in (-1, 1):
        for z in (-.7, .7): box(k, (.26, 4.5, .26), (s * 3.7, 2.25, z), 'woodw', .03); box(k, (.42, .34, .42), (s * 3.7, .17, z), 'stoneb', .04)
        for y in np.arange(.8, 4.2, .42): box(k, (.06, .07, 1.3), (s * 3.7, y, 0), 'white', .01)
        for i in range(10): y = .55 + i * .42; k.put(blob((.40, .34, .52), .14, i + s * 20, 11, 7), 'leafy', (s * (3.72 + .10 * np.sin(i * 2.1)), y, .18 * np.sin(i * 1.7)), color=['#2f9a44', '#ff5c8a', '#2f9a44', '#ff8fb8'][i % 4], c2=['#86d84a', '#ffb4cc', '#86d84a', '#ffd8e6'][i % 4], sway=.08)
    for z in (-.7, .7): q = tube(arc(3.70, 4.15, 0, 180, 21, 1., z) * (1, 1, 1) + (0, -.0, 0), .11, 8); k.put(Prim(np.c_[q[0][:, 0], 4.15 + (q[0][:, 1] - 4.15) * .52, q[0][:, 2]], q[1], q[2], q.uv), 'white')
    g = R_(7)
    for i, a in enumerate(np.radians(np.linspace(6, 174, 19))): x, y = 3.70 * np.cos(a), 4.15 + 3.70 * .52 * np.sin(a); i % 2 == 0 and box(k, (.09, .09, 1.9), (x, y + .10, 0), 'woodw', .02); k.put(blob((.42, .34, .62), .15, i + 60, 11, 7), 'leafy', (x, y + .16, g.uniform(-.2, .2)), color=['#2f9a44', '#ff5c8a', '#3fae45', '#ffd23e', '#2f9a44', '#ff8fb8'][i % 6], c2=['#86d84a', '#ffb4cc', '#9be05a', '#fff0a0', '#86d84a', '#ffd8e6'][i % 6], sway=.1); i % 3 == 1 and [daisy(k, c, 0, 1.6, (x + dx, y + .10 + dy, .72), False, 86) for c, dx, dy in (('white', -.2, .1), ('pink', .16, -.05))]
    signb(k, 'windmill', 3.4, (0, 5.05, .98), 0, 'woodd', .14)
    for x, y, r in ((-2.5, 6.0, .62), (0, 6.75, .80), (2.5, 6.0, .62)): k.put(cyl(.05, .04, 1.4, 7), 'white', (x, y - 1.3, .35)); pinwheel(k, .01, r, speed=2.2 + .4 * abs(x), loc=(x, y, .42))
    for s in (-1, 1): sheep(k, (s * 4.8, .1, 1.1), -s * 40, 1.15, 5 + s)
    return (-.45, .76, .34)
def octopus(k):
    """물길에 걸터앉은 커다란 보라 문어"""
    c = Clay(); c.ell((0, 7.05, 0), (1.95, 1.90, 1.75), k=.5); c.ell((0, 5.85, .05), (1.75, .85, 1.5), k=.6); v, t, n = mesh(c, (-2.6, 4.6, -2.3), (2.6, 9.3, 2.3), .11, 2400, 3); b = np.clip((v[:, 1] - 6.2) / 2.6, 0, 1)[:, None]; k.put((v, t, n), 'any', color=lin('#7a4fe0') * (1 - b) + lin('#a981ff') * b, gloss=.6)
    for s in (-1, 1):
        for j, (z, x1, y1, x2, end) in enumerate(((.75, 4.2, 4.95, 4.35, (3.9, .22, 2.1)), (-.55, 5.1, 5.15, 5.5, (5.1, .30, -.5)), (.15, 4.9, 6.1, 6.6, (6.7, 3.4, .7)))):
            P_ = smooth([(s * .9, 5.75, z * .8), (s * 2.5, 5.55 + .25 * (j == 2), z), (s * x1, y1, z), (s * x2, 2.9 if j < 2 else 5.6, z + .2), (s * end[0], end[1] if j < 2 else 4.6, end[2]), (s * (end[0] - (.62 if j < 2 else -.5)), end[1] + .10 if j < 2 else 4.1, end[2] + .35)], 26); r = np.linspace(.60, .13, 26); q = tube(P_, r, 11); k.put(q, 'any', color='#7a4fe0', c2='#8f66f0', gloss=.6)
            for i in range(4, 25, 2): d = P_[min(i + 1, 25)] - P_[i - 1]; d /= np.linalg.norm(d); o = np.array([-s * .75 if j < 2 else 0, -.45 if j == 2 else -.1, .66]); o -= d * (o @ d); o /= np.linalg.norm(o); k.put(ball((r[i] * .36,) * 3, 8, 5), 'any', P_[i] + o * r[i] * .86, color='#ffb0dc', gloss=.5)
        with k.push((s * .68, 6.75, 1.52), R=rot(-4, s * 16, 0)): q = torus(.56, .13, 24, 8); k.put(q, 'yellow', (0, 0, .10), (90, 0, 0), gloss=.6); shiny(k, (.52, .52, .20), 'white', (0, 0, .06), seg=16, gloss=.9); shiny(k, (.26, .30, .10), 'black', (-s * .08, -.04, .24), seg=13, gloss=.9); shiny(k, .085, 'white', (-s * .08 + .10, .10, .335), seg=7); k.put(ball((.30, .17, .10), 10, 6), 'any', (s * .30, -.86, .00), color='#ff9ad0')
    k.put(torus(1.78, .12, 40, 6), 'any', (0, 6.86, -.05), (4, 0, 0), sc=(1.05, 1, 1.0), color='#ffc928', gloss=.4)
    q = sheet(lambda u, w: ((u - .5) * 1.1, 5.98 - .34 * np.sin(np.pi * u) * w - .02, 1.60 + .10 * np.sin(np.pi * u) + .02 * w), 11, 4); s_ = q[2][:, 2].mean() < 0; k.put(Prim(q[0], q[1][:, ::-1] if s_ else q[1], -q[2] if s_ else q[2], q.uv), 'any', color='#8a1f4a', gloss=.3); k.put(ball((.26, .09, .05), 9, 5), 'any', (0, 5.72, 1.66), color='#ff7c9a')
    with k.push((.25, 8.75, .1), R=rot(-6, 0, -10)): k.put(lathe([(1.12, 0), (1.16, .16), (1.02, .22), (1.18, .52), (1.0, .82), (.5, .98), (0, 1.0)], 26, 60), 'white', gloss=.2); k.put(lathe([(1.135, .02), (1.18, .10), (1.10, .20)], 26, 80), 'navy'); shiny(k, .22, 'red', (0, 1.04, 0), seg=10); star(k, .24, 'gold', (0, .46, 1.12), .08)
    ringb(k, '#ff4d42', '#fff8ec', .55, .17, (6.75, 4.35, 1.05), (70, 0, 20)); ballb(k, .52, (-7.15, 4.0, 1.0)); return (-.42, .78, .34)
def slidecross(k):
    """머리 위를 지나는 무지개 미끄럼틀"""
    P_ = [(-7.4, 8.1, -1.4), (-5.8, 7.7, -.4), (-3.4, 6.9, .7), (0, 6.15, .9), (3.2, 5.7, .2), (5.2, 5.2, -1.2), (6.6, 4.4, -.2), (5.9, 3.4, 1.3), (4.4, 2.5, 1.2), (4.1, 1.5, -.1), (3.6, .55, -1.3)]; tubeslide(k, P_, .72, '#ff5a8a', '#ffc928', 56)
    for x, y, z in ((-5.7, 7.0, -.35), (-3.6, 6.2, .65), (3.75, 4.85, 0.), (6.3, 3.7, -.2)): q = cyl(.13, .13, y, 10); k.put(q, 'any', (x, 0, z), color='#ffffff', c2='#4cc3f5', pat='stripe', uv=np.c_[q.uv[:, 1] * .8 + q.uv[:, 0], q.uv[:, 1]], gloss=.5); k.put(torus(.80, .08, 18, 6), 'yellow', (x, y + .70, z), (90, 90 if abs(x) > 6 else 78, 0))
    with k.push((-7.3, 0, -1.6)): box(k, (2.4, .18, 2.4), (0, 7.1, 0), 'any', .05, color='#4cc3f5'); [(k.put(cyl(.12, .12, 9.2, 10), 'any', (x, 0, z), color='#ffc928', gloss=.5)) for x in (-1, 1) for z in (-1, 1)]; hip(k, 2.4, 2.4, 1.4, 9.2, '#8f62f2', '#7a4fe0', 'scale', .3, z0=1.2); shiny(k, .18, 'gold', (0, 10.75, 0)); animal(k, 1331, (.5, 7.2, .7), 40, 1.1, 'stand', item='ring')
    signb(k, 'bigslide', 3.6, (0, 7.55, 1.0), 0, 'white', .2); [rod(k, (x, 6.6, .9), (x, 7.3, .95), .05, 'white') for x in (-1.2, 1.2)]; [balloons(k, 6, loc=(s * 1.95, 7.7, 1.0), seed=3 + s, h=1.0, r=.26) for s in (-1, 1)]
    ringb(k, '#ffd23e', '#ff7cb0', .72, .22, (3.35, .12, -2.0), (0, 0, 0)); animal(k, 1337, (3.35, -.02, -2.0), -70, 1.0, 'sit', item=''); return (-.42, .78, .34)
def whalearch(k):
    """공기를 채운 커다란 고래와 야자나무 기둥"""
    whale(k, 1.75, (0, 6.95, -.4), -26, '#2f7fd0', True, -4)
    for s in (-1, 1):
        q = tube(smooth([(s * 4.3, 0, .2), (s * 4.15, 2.4, .1), (s * 3.75, 4.9, 0)], 9), np.linspace(.22, .15, 9), 9); k.put(q, 'any', color='#d9a566', c2='#b98146', pat='rail', uv=q.uv * (1, 3.4), gloss=.1)
        for i in range(7): a = i / 7 * TAU + .3; L = 1.7; f = lambda u, v, a=a: (s * 3.75 + np.cos(a) * L * v, 4.95 + .75 * v - 1.25 * v * v - abs(u - .5) * .5 * v * (1 - v) * 2, np.sin(a) * L * v) if False else (s * 3.75 + np.cos(a) * L * v - np.sin(a) * (u - .5) * .55 * np.sin(np.pi * min(1, v + .12)), 4.95 + .75 * v - 1.25 * v * v - abs(u - .5) * .35, np.sin(a) * L * v + np.cos(a) * (u - .5) * .55 * np.sin(np.pi * min(1, v + .12))); q = sheet(f, 3, 6, True); k.put(q, 'any', color='#2fa84c', c2='#7fd84f', pat='chevron', uv=np.c_[q.uv[:, 0], -q.uv[:, 1] * 9 + np.abs(q.uv[:, 0] - .5)], sway=q.uv[:, 1] * .5)
        rope(k, (s * 3.75, 4.9, 0), (s * 2.0, 6.1, 0), .05, .035); torch(k, 1.5, True, (s * 5.0, .1, 1.0)); [shiny(k, .13, 'any', (s * (3.62 + .16 * i), 4.62 - .08 * (i % 2), .22), seg=9, color='#7a4a2b') for i in range(3)]
    q = tube(smooth([(-3.75, 4.85, 0), (-1.8, 5.05, .1), (0, 5.10, .1), (1.8, 5.05, .1), (3.75, 4.85, 0)], 17), .13, 8); k.put(q, 'any', color='#d9a566', c2='#b98146', pat='rail', uv=q.uv * (1, 3.4)); [rope(k, (x, 5.0, .1), (x * 1.3, 6.0, -.2), .02, .03, n=4) for x in (-1.2, 1.2)]
    signb(k, 'surf', 3.0, (0, 4.98, .34), 0, 'woodd', .14); [flowerlei(k, (s * 1.95, 5.0, .30), s) for s in (-1, 1)]; return (.62, .42, -.44)
def flowerlei(k, p, s):
    for i in range(6): daisy(k, ['pink', 'yellow', 'white', 'orange'][i % 4], 0, 1.9, np.add(p, (.12 * s * np.sin(i * 1.1), -.05 - i * .12, .06)), False, 84)
def ropearch(k):
    """두 큰 나무 사이의 출렁다리와 동물 친구들"""
    for s in (-1, 1):
        with k.push((s * 6.0, 0, -.6), s * 30): bigtree(k, 9.2, 1.0, 5 + s, 3.2)
        with k.push((s * 4.65, 4.62, -.2)): k.put(cyl(1.15, 1.15, .16, 18, .04), 'any', color='#dca568', c2='#c08848', pat='plank', map='top', rep=(3.2, 1)); [k.put(cyl(.035, .035, .74, 5), 'woodd', (1.05 * np.cos(a), .1, 1.05 * np.sin(a))) for a in np.arange(8) / 8 * TAU]; k.put(torus(1.05, .035, 20, 5), 'woodd', (0, .84, 0)); [k.put(tube([(1.0 * np.cos(a), 0, 1.0 * np.sin(a)), (s * 1.0, -1.6, -.3)], .07, 6), 'woodd') for a in (0, 1.6, 3.1, 4.7)]
    ropebridge(k, (-3.7, 4.85, -.2), (3.7, 4.85, -.2), 1.15, .20)
    for i, (x, it, r) in enumerate(((-1.75, 'flag', 5), (.05, '', 0), (1.8, 'glass', -5))): animal(k, 1350 + i * 7, (x, 4.68 + .035 * x * x, -.2), r, 1.15, 'stand', item=it)
    for i, x in enumerate(np.linspace(-3.2, 3.2, 9)): f = lambda u, v, x=x, i=i: (x + (u - .5) * .20 * np.sin(np.pi * min(1, v + .08)), 4.62 - .16 * (1 - (x / 3.7) ** 2) - (.45 + .25 * (i % 3)) * v, .38 + .05 * np.sin(v * 5 + x)); q = sheet(f, 3, 5, True); k.put(q, 'leafy', sway=q.uv[:, 1] * .6)
    for s in (-1, 1): jar(k, (s * 3.3, 4.05, .45), '#ffd48a'); rope(k, (s * 3.3, 4.8, .40), (s * 3.3, 4.45, .45), 0, .012, n=3); [shroom(k, h, r, c, (s * x, .1, z), i) for i, (x, z, h, r, c) in enumerate(((4.0, 1.2, .8, .55, '#ff4d42'), (4.7, 1.6, 1.3, .8, '#ff8f22'), (4.2, 1.9, .45, .35, '#ffc928')))]
    signb(k, 'treehouse', 2.7, (0, 4.05, .55), 0, 'woodd', .12) if False else None; return (-.50, .74, .36)
def stonearch(k):
    """이끼 낀 바위 문과 두 줄기 폭포"""
    g = R_(12)
    for i, a in enumerate(np.linspace(2, 178, 17)): b = np.radians(a); R = 4.75; h = abs(np.cos(b)); q = 1.05 + .45 * h; k.put(blob((q, q * .92, 1.15 + .25 * h), .19, 100 + i, 13, 9), 'rockm', (R * np.cos(b) * 1.05, .6 + (R + .55) * np.sin(b), g.uniform(-.2, .2)), (0, 0, a - 90), color='#aaa59a', c2='#7f8590')
    for s in (-1, 1):
        [k.put(blob((1.1, .95, 1.1), .2, 130 + i + s * 9, 12, 8), 'rockm', (s * (5.6 + .5 * (i % 2)), .5 + i * 1.1, -.4 + .3 * (i % 2)), color='#a29d94', c2='#7a808c') for i in range(4)]
        f = lambda u, v, s=s: (s * (3.45 + .10 * v) + (u - .5) * 1.0, 4.35 - 4.25 * v ** 1.35, .95 + .55 * v ** .5 + .06 * np.sin(u * 9)); q = sheet(f, 6, 12); m = q[2][:, 2].mean() < 0; k.put(Prim(q[0], q[1][:, ::-1] if m else q[1], -q[2] if m else q[2], q.uv), 'flow', uv=q.uv * (.8, 1.5), gloss=.7); k.put(blob((.75, .20, .55), .34, 4, 14, 6), 'any', (s * 3.5, .06, 1.6), color='#f2fdff', gloss=.2)
        [shroom(k, h, r, c, (s * x, y, z), i) for i, (x, y, z, h, r, c) in enumerate(((4.9, 4.55, .9, .55, .42, '#8f62f2'), (5.4, 4.0, 1.0, .40, .30, '#ff7cb0')))]
    for i, a in enumerate(np.linspace(20, 160, 11)): b = np.radians(a); x, y = 5.0 * np.cos(b), .6 + 6.1 * np.sin(b); (fern(k.push((x, y, .5)), .75, i), k.pop()) if i % 2 == 0 else k.put(blob((.62, .36, .7), .14, i, 11, 7), 'leafy', (x, y + .05, .2), sway=.1)
    for i, x in enumerate(np.linspace(-2.6, 2.6, 8)): L = .7 + .55 * ((i * 7) % 3) / 2; yy = .6 + 4.35 * np.sqrt(max(0, 1 - (x / 5.0) ** 2)) + .05; f = lambda u, v, x=x, L=L, yy=yy: (x + (u - .5) * .20 * (1 + .6 * np.sin(v * 18)), yy + .25 - L * v, .85 + .06 * np.sin(v * 5 + x)); q = sheet(f, 3, 9, True); k.put(q, 'leafy', sway=q.uv[:, 1] * .7)
    signb(k, 'ways', 1.0, (0, 0, 0)) if False else None; return (-.50, .74, .36)
def glassring(k):
    """수족관 문: 둥근 놋쇠 창틀과 가오리"""
    q = torus(4.75, .42, 60, 14); k.put(q, 'any', (0, .75, 0), (90, 0, 0), color='#ffc23a', c2='#f0a020', gloss=.9); q = torus(4.75, .30, 60, 10); k.put(q, 'any', (0, .75, .34), (90, 0, 0), color='#2f7fc0', gloss=.9); q = torus(4.42, .06, 60, 6); k.put(q, 'lit', (0, .75, .30), (90, 0, 0), color='#8ff0ff')
    for a in np.radians(np.arange(-6, 187, 12.8)): shiny(k, (.15, .15, .10), 'gold', (4.75 * np.cos(a), .75 + 4.75 * np.sin(a), .62), seg=9)
    for a in np.radians((30, 60, 90, 120, 150)): k.lamp((4.42 * np.cos(a), .75 + 4.42 * np.sin(a), .5), '#8fe8ff', 1.5, .7)
    clip(k, 0, -.12); signb(k, 'aquarium', 4.0, (0, 6.45, .30), 0, 'navy', .24); [rod(k, (x, 5.4, .1), (x, 6.2, .2), .06, 'gold') for x in (-1.3, 1.3)]
    f = lambda u, v: (lambda x, w: (x * 2.6, .25 * np.sin(abs(x) * 2.4) + .16 * (1 - abs(x)) * np.sin(np.pi * v), (.95 - 1.9 * v) * w + .35 * (1 - abs(x))))(u * 2 - 1, (1 - abs(u * 2 - 1) ** 1.5) * .95 + .02)
    with k.push((-.6, 8.0, -.6), R=rot(18, -24, 8)):
        q = sheet(f, 21, 7, True); n = len(q[0]) // 2; c = np.r_[np.repeat(lin('#3f7fd8')[None], n, 0), np.repeat(lin('#eef8ff')[None], n, 0)]; c = c if q[2][:n, 1].mean() > 0 else c[::-1]; k.put(q, 'any', color=c, gloss=.6, sway=np.abs(q[0][:, 0]) * .35); k.put(tube(smooth([(0, .1, -.55), (.1, .1, -1.6), (-.1, .16, -2.8)], 9), np.linspace(.09, .02, 9), 6), 'any', color='#3f7fd8', sway=.3); [(shiny(k, (.10, .14, .10), 'white', (x * .42, .22, 1.02), seg=9), shiny(k, (.07, .09, .06), 'black', (x * .44, .24, 1.09), seg=8)) for x in (-1, 1)]
    for s in (-1, 1):
        with k.push((s * 5.6, 0, .4), -s * 20): corals(k, 6 + s, 2.0, 8)
        fish(k, .34, '#ff8f22', '#fff6e4', 'stripe', (s * 3.2, 6.6, .4), 60 * s); starfish(k.push((s * 3.4, 4.6, .55), R=rot(70, 0, s * 30)), .34, '#ff6a8a'); k.pop()
    return (-.30, .90, .30)
def lanterngate(k, deep=1.35, tile=('#2f4f8f', '#243c70'), sign='market'):
    """붉은 기둥과 기와지붕의 축제 문"""
    for s in (-1, 1): q = cyl(.30, .25, 5.6, 14, .03); k.put(q, 'any', (s * 3.85, 0, 0), color='#c8362c', gloss=.4); box(k, (.86, .5, .86), (s * 3.85, .25, 0), 'stoneb', .05); [k.put(cyl(.34 - .03 * (y > 3), .34 - .03 * (y > 3), .10, 14, .02), 'gold', (s * 3.85, y, 0)) for y in (1.0, 4.35)]
    box(k, (9.0, .40, .46), (0, 4.95, 0), 'any', .05, color='#c8362c', gloss=.4); box(k, (8.4, .26, .36), (0, 5.95, 0), 'any', .04, color='#c8362c', gloss=.4); [box(k, (.22, .8, .30), (x, 5.45, 0), 'any', .03, color='#ffc23a', gloss=.7) for x in (-2.7, 2.7)]
    f = lambda u, v: (lambda x, t: (x * (5.6 - .5 * t), 6.25 + 1.05 * t + .55 * abs(x) ** 3 * (1 - .5 * t), deep * (1 - t)))(u * 2 - 1, v)
    for m in (1, -1): q = sheet(lambda u, v, m=m: np.array(f(u, v)) * (1, 1, m), 25, 6, True); k.put(q, 'any', color=tile[0], c2=tile[1], pat='barrel', uv=q.uv * (26, 5), gloss=.3)
    X = np.linspace(-1, 1, 21); k.put(tube(np.c_[X * 5.1, 7.32 + .28 * np.abs(X) ** 3, 0 * X], .15, 8), 'gold'); [shiny(k, .26, 'gold', (s * 5.2, 7.68, 0), seg=11) for s in (-1, 1)]; [k.put(tube(np.c_[X * 5.6, 6.20 + .55 * np.abs(X) ** 3, 0 * X + z], .09, 6), 'any', color='#ffc23a', gloss=.6) for z in (-deep, deep)]
    signb(k, sign, 4.1, (0, 5.45, .30), 0, 'gold', .16)
    for i, x in enumerate((-3.0, -2.0, 2.0, 3.0)): paperlantern(k, .36, LAN[[0, 1, 2, 0][i]], (x, 4.72, .15), True, 1.4)
    for s in (-1, 1):
        for j in range(4): paperlantern(k, .24, LAN[(j + (s > 0)) % 6], (s * 4.75, 5.6 - j * .82, .5), j % 2 == 0, .9, j == 3)
        rod(k, (s * 4.75, 5.8, .5), (s * 4.75, 2.6, .5), .012, 'iron', 4); lanternanimal(k, 'rabbit', .62, loc=(s * 4.7, .1, 1.5), ry=-s * 20)
    return (-.34, .72, -.40)
def cuparch(k):
    """금빛 우승컵 문"""
    for s in (-1, 1):
        box(k, (1.4, .7, 1.4), (s * 4.0, .35, 0), 'any', .08, color='#2f5fc0', gloss=.4); q = cyl(.42, .36, 4.4, 18, .03); k.put(q, 'any', (s * 4.0, .7, 0), color='#ffc23a', c2='#f0a020', pat='stripe', uv=np.c_[q.uv[:, 0] * 9, q.uv[:, 1]], gloss=.9); box(k, (1.15, .30, 1.15), (s * 4.0, 5.2, 0), 'gold', .06); star(k, .62, 'gold', (s * 4.0, 6.0, .1), .26); balloons(k, 7, ['yellow', 'sky', 'white', 'red'], 2.2, 3 + s, .27, (s * 5.2, 1.2, .4))
    archband(k, 3.55, 4.25, .55, 2.35, 'any', 28, 152, 27, 1.02, color='#2f5fc0', gloss=.5); archband(k, 4.25, 4.42, .70, 2.35, 'gold', 26, 154, 27, 1.02); archband(k, 3.42, 3.55, .70, 2.35, 'gold', 26, 154, 27, 1.02); [k.put(ball(.085, 8, 5), 'lit', (3.9 * 1.02 * np.cos(a), 2.35 + 3.9 * np.sin(a), .30), color=['#ffe07a', '#ffffff'][i % 2]) for i, a in enumerate(np.radians(np.linspace(32, 148, 21)))]
    signb(k, 'cup', 4.3, (0, 6.62, .50), 0, 'gold', .24)
    with k.push((0, 7.20, .15), 0, 1.25):
        k.put(lathe([(0, 0), (.55, 0), (.58, .10), (.42, .16), (.16, .30), (.13, .55), (.20, .66), (.62, 1.0), (.82, 1.55), (.86, 1.95), (.92, 2.0), (.84, 2.02), (.78, 1.9), (.5, 1.1), (0, .95)], 26, 50), 'gold', gloss=1.); [k.put(tube(smooth([(s * .80, 1.75, 0), (s * 1.25, 1.72, 0), (s * 1.22, 1.22, 0), (s * .66, 1.05, 0)], 12), .075, 7), 'gold') for s in (-1, 1)]; star(k, .30, 'white', (0, 1.45, .80), .10); g = R_(2); [shiny(k, .12, 'any', (g.uniform(-.6, .6), 1.98 + g.uniform(0, .18), g.uniform(-.6, .6)), seg=7, color=GCOL[i % 5], gloss=.7) for i in range(16)]
    k.lamp((0, 8.6, .9), '#ffe07a', 3.6, 2.); return (-.24, .92, .30)
GCOL = ['#ff4d42', '#4cc3f5', '#52c648', '#ff7cb0', '#ffffff']
CROSS = dict(gate=gate, rings=rings_, bridge=bridge, donut=donutarch, fence=pergola, octo=octopus, slide=slidecross, whale=whalearch, rope=ropearch, stones=stonearch, glass=glassring, lantern=lanterngate, cup=cuparch)
