# 새 소품 ①: 바탕(나무·꽃·기둥·간판·천막·전구)과 집. 모두 앞이 +Z, 바닥이 y=0. 무늬는 게임이 그린다(kit.PAT)
import numpy as np, json, os
from kit import *
from sdf import Clay, mesh, rot
R_ = lambda s: np.random.default_rng(abs(int(s))); SIG = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'signs.json')))
def P(n, a, b=None, pat=None, rep=(1, 1), map=None, gloss=.1, layer='none', sway=0.): return M(n, a, gloss, layer, sway, pat, b, rep, map)
for a in [('white', '#f8f1e3', .2), ('cream', '#ffeccb', .06), ('teal', '#12b8ae', .35), ('navy', '#2450b4', .35), ('sky', '#4cc3f5', .35), ('red', '#ff4d42', .4), ('orange', '#ff8f22', .4), ('yellow', '#ffc928', .4), ('green', '#52c648', .3), ('pink', '#ff7cb0', .4), ('purple', '#8f62f2', .4), ('mint', '#a5f0d5', .25), ('coral', '#ff8c78', .25), ('lilac', '#cdb6ff', .25), ('dark', '#33435f', .35), ('iron', '#2c3550', .5), ('metal', '#dfe9f0', .8), ('brown', '#7a4a2b', .2), ('gold', '#ffc23a', .8), ('stone', '#dfe3e8', .08), ('stone2', '#b9c4d2', .08), ('bun', '#eaa851', .3), ('choco', '#6a3a22', .5), ('black', '#23283c', .4), ('any', '#ffffff', .3)]: M(*a)
M('lit', '#ffe9a8', .1, 'glow'); LAYER['float'] = 12; M('buoy', '#ffffff', .5, 12); M('cloth', '#ffffff', .05, 'none', .3); M('sea', '#1fb3d6', .9, 'sea')
P('glass', '#bfeaff', '#62b8ea', 'glass', (1, 1), 'front', 1.); P('wood', '#e6ac6c', '#cf8c4e', 'plank', (4, 1), 'box'); P('woodh', '#e6ac6c', '#cf8c4e', 'plank', (4, 1), 'boxh'); P('woodd', '#a9683a', '#8d5230', 'plank', (4, 1), 'box'); P('wooddh', '#a9683a', '#8d5230', 'plank', (4, 1), 'boxh'); P('woodw', '#fbf4e6', '#e9ddc8', 'plank', (4, 1), 'box'); P('woodwh', '#fbf4e6', '#e9ddc8', 'plank', (3.4, 1), 'boxh')
P('brick', '#f3a273', '#ffe3c2', 'brick', (4, 4), 'box'); P('stoneb', '#e8dcc6', '#c3b299', 'brick', (2.6, 2.6), 'box'); P('plaster', '#fff3dc', '#ffe6bf', 'plaster', (1, 1), 'box'); P('weave', '#e9bd77', '#c98f48', 'weave', (9, 9), 'box'); P('bark', '#a8744a', '#7d5031', 'bark', (1, 1), None); P('leafy', '#3fae45', '#8fdc4c', 'leafy', layer='none', sway=.5); P('hedge', '#2f9a44', '#74cf46', 'leafy', sway=.12); P('grass', '#5cc244', '#93dc52', 'grass', gloss=0.); P('sand', '#ffe2a6', '#f3c57c', 'sand', gloss=0.); P('rockm', '#a8a7b4', '#84869c', 'rock', gloss=.05); P('petals', '#ff6f9f', '#ffd24a', 'petals', sway=.10); P('fl_tile', '#fbe6c2', '#e6c592', 'tile', (2, 2), 'top', .12); P('deck', '#eebc80', '#d99c5c', 'plank', (3.4, 1), 'toph', .08); P('flow', '#7fd6ff', '#f4fdff', 'flow', (1, 1), None, .5)
GAY = ['red', 'yellow', 'teal', 'orange', 'sky', 'pink', 'purple', 'green']
arch = lambda w, h, n=13: np.r_[[(-w / 2, 0), (w / 2, 0)], np.c_[w / 2 * np.cos(np.linspace(0, np.pi, n)), h - w / 2 + w / 2 * np.sin(np.linspace(0, np.pi, n))]]
disc = lambda r, n=16: np.c_[r * np.cos(np.arange(n) / n * TAU), r * np.sin(np.arange(n) / n * TAU)]
def box(k, s, c, mat, r=.04, rot_=(0, 0, 0), cut=(1, 1, 1), **o): k.put(rbox(s, r if min(s) > .068 else 1e-6, 1, cut), mat, c, rot_, **o)   # 얇은 것은 모서리를 깎지 않는다
def rod(k, a, b, r=.04, mat='white', sec=7, **o): k.put(tube([a, b], r, sec), mat, **o)
def post(k, h=3., r=.05, mat='white', top='yellow', loc=(0, 0, 0)): k.put(cyl(r * 2.1, r * 1.3, h * .06 + .08, 10, .01), mat, loc); k.put(cyl(r, r * .85, h, 9), mat, loc); top and k.put(ball(r * 1.75, 10, 7), top, np.add(loc, (0, h + r * .8, 0)))
def shiny(k, r, mat, loc, rot_=(0, 0, 0), seg=14, **o): k.put(ball(r, seg, max(5, int(seg * .62))), mat, loc, rot_, **o)
def signb(k, n, w, loc=(0, 0, 0), ry=0, frame='navy', d=.10, two=False, rx=0, lamp=None):
    """그림판 간판 n 을 너비 w 로. two: 뒤에서도 읽힌다"""
    q = SIG[n]; h = w / q[4]
    with k.push(loc, ry, R=rot(rx, ry, 0)):
        box(k, (w + .14, h + .14, d), (0, 0, 0), frame, .05); f = quad((-w / 2, -h / 2, 0), (w / 2, -h / 2, 0), (w / 2, h / 2, 0), (-w / 2, h / 2, 0)); k.put(f, 'any', (0, 0, d / 2 + .012), rect=q[:4], gloss=.25); two and k.put(f, 'any', (0, 0, -d / 2 - .012), (0, 180, 0), rect=q[:4], gloss=.25)
        if lamp: [(rod(k, (x, h / 2 + .05, 0), (x, h / 2 + .22, .38), .018, 'iron', 5), k.put(lathe([(0, .10), (.09, .02), (.12, 0), (0, 0)], 10), 'iron', (x, h / 2 + .14, .40)), k.put(ball(.055, 8, 5), 'lit', (x, h / 2 + .12, .40)), k.lamp((x, h / 2 + .02, .46), lamp, .9, .5)) for x in np.linspace(-w / 2 + .3, w / 2 - .3, max(2, int(w / 1.3)))]
def awn(k, w=3., d=1.1, a='#ff4d42', b='#fff6e4', y=2.5, z=0, drop=.42, n=None, bars=True):
    n = n or max(3, int(w / .62)); m = n * 4 + 1
    def f(u, v): t = min(1., v / .8); e = max(0., (v - .8) / .2); return (-w / 2 + w * u, y - drop * t ** 1.15 - e * (.13 + .09 * abs(np.sin(u * n * 2 * np.pi * .5 * 2))), z + d * t + .012 * e)
    q = sheet(f, m, 6, True); k.put(q, 'cloth', color=a, c2=b, pat='stripe', uv=q.uv * (n, 1), sway=0); s = k.small; k.small = 1; [rod(k, (x, y - .55, z), (x, y - drop, z + d - .02), .018, 'iron', 5) for x in ((-w / 2 + .05, w / 2 - .05) if bars else ())]; k.small = s
def canopy(k, r=1.35, a='#ff4d42', b='#fff6e4', h=.46, n=6, seg=24, pat='stripe'):
    """파라솔 갓: 가장자리가 물결친다"""
    f = lambda u, v: (lambda A, q: (q * np.sin(A), h * (1 - v ** 1.7) - .055 * abs(np.sin(u * n * TAU)) * v ** 3 - (.12 if v > .93 else 0), q * np.cos(A)))(u * TAU, r * min(1, v / .93)); q = sheet(f, seg + 1, 6, True); k.put(q, 'cloth', color=a, c2=b, pat=pat, uv=q.uv * (n, 1), sway=.08)
def parasol(k, a='#ff4d42', b='#fff6e4', h=2.5, r=1.35, tilt=8, n=6):
    k.put(cyl(.035, .03, h + .3, 8), 'white')
    with k.push((0, h, 0), R=rot(tilt, 0, tilt * .6)): canopy(k, r, a, b, .46, n); shiny(k, .075, 'gold', (0, .50, 0), seg=8)
def bulbs(k, a, b, sag=.6, n=14, cols=('#ffe08a',), lit=True, r=.075, step=4, wire='iron', e=.45):
    """전구 줄. lit 이면 켜진 전구(빛무리와 비추는 빛)"""
    a, b = np.array(a, float), np.array(b, float); f = lambda t: a + (b - a) * t - np.array([0, 4 * sag * t * (1 - t), 0]); k.put(tube([f(t) for t in np.linspace(0, 1, 13)], .014, 4, False), wire)
    for i in range(n): p = f((i + .5) / n); c = cols[i % len(cols)]; k.put(cyl(.022, .022, .06, 5, .005), wire, p - [0, .06, 0]); k.put(ball((r, r * 1.15, r), *((13, 9) if r > .09 else (9, 6))), 'lit', p - [0, .06 + r, 0], color=c); lit and i % step == step // 2 and k.lamp(p - [0, .06 + r, 0], c, .85, e)
def flags(k, a, b, sag=.6, n=14, cols=GAY, size=.36, c2='#fff6e4', seed=0):
    """세모 깃발 줄: 민무늬·물방울·줄무늬가 번갈아"""
    a, b = np.array(a, float), np.array(b, float); f = lambda t: a + (b - a) * t - np.array([0, 4 * sag * t * (1 - t), 0]); k.put(tube([f(t) for t in np.linspace(0, 1, 13)], .013, 4, False), 'white', sway=.3); d = (b - a) / np.linalg.norm(b - a); nn = np.cross(d, [0, 1, 0]); nn /= np.linalg.norm(nn)
    for i in range(n): p = f((i + .5) / n); w = size * .44; e = f((i + .5) / n + .01) - p; e /= np.linalg.norm(e); q = quad(p - e * w * .12 - [0, size * 1.12, 0] + nn * .05, p + e * w * .12 - [0, size * 1.12, 0] + nn * .05, p + e * w, p - e * w, 2, 2, (2, 2)); v = np.r_[q[0], q[0]]; m = lambda x: (lambda y: y / np.linalg.norm(y, axis=1, keepdims=True))(x * .55 + np.array([0, .85, 0])); k.put((v, np.r_[q[1], q[1][:, ::-1] + 4], np.r_[m(q[2]), m(-q[2])]), 'cloth', color=cols[(i + seed) % len(cols)], c2=c2, pat=['none', 'dots', 'none', 'stripe'][(i + seed) % 4], uv=np.r_[q.uv, q.uv] * (2.2, 2.2), sway=np.tile([1., 1., .3, .3], 2))
def flagpole(k, h=5., c='red', c2='white', seed=0, pat='stripe', w=1.3):
    post(k, h, .05, 'white', 'gold'); f = lambda u, v: (.05 + w * u, h - .10 - .78 * v + .06 * np.sin(u * 5 + seed) - .10 * u, .14 * np.sin(u * 6 + seed) * u); q = sheet(f, 10, 5, True); k.put(q, 'cloth', color=c, c2=c2, pat=pat, uv=(q.uv[:, ::-1] * (1.5, 0) + (.25, 0)) if pat == 'stripe' else q.uv * (5, 3), sway=np.clip(q[0][:, 0], 0, 1))
def streetlamp(k, h=3.2, c='iron', lit='#ffd890', arms=1, glow=True):
    k.put(lathe([(0, 0), (.17, 0), (.17, .08), (.11, .14), (.09, .42), (.055, .50), (.045, h * .55), (.07, h * .56), (.07, h * .58), (.04, h * .60), (.036, h), (0, h)], 10, 40), c)
    for i in range(arms):
        x = 0 if arms == 1 else (.42 if i else -.42)
        if x: k.put(tube(smooth([(0, h - .35, 0), (x * .6, h - .02, 0), (x, h + .02, 0)], 6), .024, 6), c)
        k.put(lathe([(0, 0), (.09, 0), (.12, .03), (.15, .10), (.19, .34), (.16, .40), (0, .40)], 10, 60), 'lit', (x, h, 0), color=lit); k.put(lathe([(.23, 0), (.19, .06), (.06, .20), (.05, .26), (0, .27)], 10), c, (x, h + .39, 0)); glow and k.lamp((x, h + .20, 0), lit, 1.5, 1.)
# ── 초록 것 ──
def tree(k, h=3.6, seed=0, r=1.2, c='#2f9a3f', c2='#93dd4e', kind='round', trunk='bark'):
    g = R_(seed); o = dict(color=c, c2=c2)
    if kind == 'cone':
        k.put(cyl(.13, .10, h * .3, 8), trunk); n = 4
        for i in range(n): y = h * (.16 + .19 * i); q = r * (1 - i * .20); k.put(lathe([(0, .02), (q * .55, .0), (q, .10), (q * .92, .22), (q * .30, h * .30), (0, h * .34)], 13, 70), 'leafy', (0, y, 0), (0, i * 17, 0), **o)
        return
    if kind == 'tall': k.put(cyl(.11, .09, h * .2, 7), trunk); k.put(blob((r * .52, h * .46, r * .52), .06, seed, 13, 12), 'leafy', (0, h * .56, 0), **o); return
    k.put(tube(smooth([(0, -.1, 0), (.06, h * .3, .03), (-.02, h * .66, 0)], 7), np.linspace(.20, .11, 7) * (r / 1.2) ** .5, 9), trunk)
    for i in range(3): a = i * 2.1 + seed; k.put(tube([(0, h * .40, 0), (np.cos(a) * r * .45, h * .66, np.sin(a) * r * .45)], [.07, .04], 5), trunk)
    for i in range(6): a = i * 1.257 + seed; q = r * (.80 if i == 5 else g.uniform(.50, .66)); p = np.array([0, h * .86, 0]) if i == 5 else np.array([np.cos(a) * r * .62, h * .72 + g.uniform(-.18, .28) * r, np.sin(a) * r * .62]); k.put(blob((q, q * .84, q), .10, seed * 7 + i, 12, 8), 'leafy', p, **o)
def bush(k, r=.5, seed=0, c='#2f9a44', c2='#86d84a', fl=None, n=8):
    g = R_(seed); k.put(blob((r, r * .82, r), .10, seed, 12, 8), 'hedge', (0, r * .5, 0), color=c, c2=c2); k.put(blob((r * .62, r * .55, r * .62), .10, seed + 5, 10, 6), 'hedge', (r * .62 * np.cos(seed), r * .34, r * .62 * np.sin(seed)), color=c, c2=c2)
    for i in range(n if fl else 0): a, b = g.uniform(0, TAU), g.uniform(.15, 1.15); k.put(ball((.062, .05, .062), 7, 4), fl[i % len(fl)], (r * 1.0 * np.sin(b) * np.cos(a), r * .5 + r * .84 * np.cos(b), r * 1.0 * np.sin(b) * np.sin(a)), gloss=.1)
FL5 = None
def daisy(k, c='pink', h=.34, s=1., loc=(0, 0, 0), stem=True, tilt=0, ry=0):
    """꽃잎 다섯 장이 살짝 오목한 꽃"""
    q = np.array([-.52, -.36, 0, .36, .52]); a = np.concatenate([i / 5 * TAU + q for i in range(5)]); r = np.tile([.052, .108, .132, .108, .052], 5) * s; y = np.tile([.006, .022, .030, .022, .006], 5) * s; n = 25; v = np.r_[[(0, 0, 0)], np.c_[r * np.cos(a), y, r * np.sin(a)]]; t = np.array([(0, 1 + (i + 1) % n, 1 + i) for i in range(n)]); m = np.r_[[(0, 1., 0)], np.c_[-.18 * np.cos(a), np.ones(n), -.18 * np.sin(a)]]
    with k.push(loc, R=rot(tilt, ry, 0)): stem and k.put(tube([(0, 0, 0), (.012, h, 0)], .011, 3, False), 'green'); k.put((np.r_[v, v], np.r_[t, t[:, ::-1] + len(v)], np.r_[m, -m]), c, (.012 if stem else 0, h if stem else 0, 0), gloss=.05); k.put(lathe([(.042 * s, 0), (.030 * s, .020 * s), (0, .026 * s)], 6, 80), 'yellow' if c != 'yellow' else 'orange', (.012 if stem else 0, (h if stem else 0) + .014, 0))
def pot(k, c='#f07a4a', r=.32, seed=0, kind='flower', c2='#ffe9c9', pat='none', cols=('pink', 'white')):
    q = lathe([(0, 0), (r * .66, 0), (r * .70, .03), (r * .96, r * 1.25), (r * 1.10, r * 1.27), (r * 1.10, r * 1.52), (r * .92, r * 1.52), (r * .88, r * 1.36), (0, r * 1.36)], 16); k.put(q, 'any', color=c, c2=c2, pat=pat, uv=q.uv * (8, 5 / r * .32), gloss=.2); g = R_(seed); y = r * 1.45
    if kind == 'flower': k.put(blob((r * .98, r * .66, r * .98), .10, seed, 11, 7), 'hedge', (0, y + r * .2, 0)); [daisy(k, cols[i % len(cols)], 0, 1.05, (r * .86 * np.sqrt((i + .4) / 8) * np.cos(i * 2.4), y + r * (.86 - .55 * (i + .4) / 8), r * .86 * np.sqrt((i + .4) / 8) * np.sin(i * 2.4)), False, 25 * np.sqrt(i / 8), -i * 137.5 + 90) for i in range(8)]
    elif kind == 'ball': k.put(cyl(.03, .03, r * 2.2, 6), 'bark', (0, y, 0)); k.put(blob(r * 1.02, .06, seed, 13, 9), 'hedge', (0, y + r * 2.6, 0)); k.put(blob((r * .7, r * .3, r * .7), .08, seed + 1, 9, 5), 'hedge', (0, y, 0))
    elif kind == 'cone': k.put(lathe([(0, 0), (r * .85, .02), (r * .86, .10), (r * .1, r * 4.6), (0, r * 4.7)], 12, 60), 'hedge', (0, y - .02, 0))
    else:
        for i in range(8): a = i / 8 * TAU + g.uniform(-.2, .2); L = r * g.uniform(1.8, 2.5); f = lambda u, v, a=a, L=L: (lambda x, z, w: (x * np.cos(a) - w * np.sin(a), z, x * np.sin(a) + w * np.cos(a)))(L * .62 * v ** 1.2, L * (1.15 * v - .62 * v * v), (u - .5) * r * .50 * np.sin(np.pi * min(1, v * .9 + .08)) ** .7); q = sheet(f, 3, 6, True); k.put(q, 'leafy', (0, y - .06, 0), color='#2fa350', c2='#5fcf62', pat='stripe', uv=np.c_[np.abs(q.uv[:, 0] - .5) * 2 + q.uv[:, 1] * 3, q.uv[:, 1]] * (1, 1), sway=np.clip(q.uv[:, 1], 0, 1) * .4)
def palm(k, h=6., lean=1.2, seed=0, ry=0, c='#2fa84c', c2='#6fd158', coco=True, n=10, L=2.3):
    g = R_(seed); top = np.array([lean, h, 0.]); P_ = smooth([(0, -.1, 0), (lean * .10, h * .35, 0), (lean * .42, h * .72, 0), top], 17)
    with k.push(ry=ry):
        r = np.linspace(.21, .12, 17); r[0] *= 1.55; r[1] *= 1.25; q = tube(P_, r, 9); k.put(q, 'any', color='#c99a63', c2='#a87443', pat='rail', uv=q.uv * (1, 4.2), gloss=.02); k.put(ball((.20, .16, .20), 8, 5), 'green', top)
        for i in range(n):
            a = i / n * TAU + g.uniform(-.16, .16); l = g.uniform(.92, 1.12) * L; dr = g.uniform(.72, 1.30); up = g.uniform(.40, .80)
            def f(u, v): x = l * v * (1 - .17 * v); y = up * np.sin(v * 1.9) * 1.1 - dr * v ** 2.2 * 1.45; s = (u - .5) * 2; w = .47 * np.sin(np.pi * min(1, v * .93 + .05)) ** .62 * (1 - .12 * v) * (1 if abs(s) < .9 else 1 - .16 * (int(v * 11 + .5) % 2)); return (x * np.cos(a) - s * w * np.sin(a), y - abs(s) ** 1.3 * w * .62, x * np.sin(a) + s * w * np.cos(a))
            q = sheet(f, 5, 12, True); k.put(q, 'any', top, color=c, c2=c2, pat='chevron', uv=np.c_[q.uv[:, 0], -q.uv[:, 1] * 11 + np.abs(q.uv[:, 0] - .5)], gloss=.18, sway=np.clip(q.uv[:, 1], 0, 1) ** 1.5)
        for i in range(3 if coco else 0): a = i * 2.1 + seed; shiny(k, .16, 'brown', top + (.23 * np.cos(a), -.18, .23 * np.sin(a)), seg=9)
def flowerbed(k, w=3., d=.9, h=.34, a='#ff6f9f', b='#ffd24a', box_='white', seed=0, n=7, cols=('pink', 'yellow', 'white')):
    """화단: 멀리서는 꽃밭 무늬, 앞줄은 진짜 꽃"""
    box(k, (w, h, d), (0, h / 2, 0), box_, .06); f = lambda u, v: ((u - .5) * (w - .16), h + .02 + .13 * np.sin(u * np.pi) ** .5 * np.sin(v * np.pi) ** .5, (.5 - v) * (d - .16)); k.put(sheet(f, max(4, int(w * 2)), 5), 'petals', color=a, c2=b); g = R_(seed); s = k.small; k.small = 1; [daisy(k, cols[i % len(cols)], g.uniform(.16, .28), 1.25, (-w / 2 + .2 + (w - .4) * (i + .5) / n, h, d * .28 + g.uniform(-.06, .08)), tilt=18, ry=g.uniform(-30, 30)) for i in range(n)]; k.small = s
def rock(k, r=.5, seed=0, sy=.72, c='#b4b2be', c2='#8d8fa6'): k.put(blob((r, r * sy, r * .9), .17, seed, 11, 7), 'rockm', (0, r * sy * .45, 0), (0, seed * 50, 0), color=c, c2=c2)
def fence(k, w, c='white', h=.85, kind='pick'):
    n = max(2, int(w / .40))
    if kind == 'pick': [k.put(plate([(-.10, 0), (.10, 0), (.10, h - .1), (0, h), (-.10, h - .1)], .05, .015), c, (-w / 2 + (i + .5) * w / n, 0, 0)) for i in range(n)]; [box(k, (w, .08, .04), (0, y, -.04), c, .015) for y in (h * .28, h * .66)]
    else:
        m = max(1, round(w / 1.9)); [k.put(cyl(.075, .065, h, 7, .02), c, (-w / 2 + i * w / m, 0, 0)) for i in range(m + 1)]; [k.put(tube([(-w / 2 + (i + u) * w / m, y - .035 * np.sin(np.pi * u) + .02 * ((i * 7 + j) % 3 - 1), .03) for u in (0, .5, 1)], .042, 6), c) for i in range(m) for j, y in enumerate((h * .42, h * .80))]
def rope(k, a, b, sag=.2, r=.03, c='#e8c48a', c2='#c4935a', n=9): a, b = np.array(a, float), np.array(b, float); q = tube([a + (b - a) * t - np.array([0, 4 * sag * t * (1 - t), 0]) for t in np.linspace(0, 1, n)], r, 6); k.put(q, 'any', color=c, c2=c2, pat='twist', uv=q.uv * (1, 1 / (r * 5)), gloss=0.)
# ── 자질구레한 것 ──
def bench(k, c='teal', w=1.6, wood=None):
    m = wood or c
    for y, z, r in ((.44, .10, 0), (.44, -.12, 0), (.70, -.30, 78), (.90, -.34, 78)): box(k, (w, .055, .18), (0, y, z), m, .025, (r, 0, 0))
    for x in (-w * .38, w * .38): k.put(tube(smooth([(x, 0, .20), (x, .40, .14), (x, .42, -.20), (x, .95, -.40)], 9), .028, 6), 'iron'); rod(k, (x, 0, -.30), (x, .42, -.16), .028, 'iron')
def bin_(k, c='teal'): q = cyl(.24, .28, .78, 14, .03); k.put(q, 'any', color=MATS[c][0], c2='#ffffff', pat='stripe', uv=np.c_[q.uv[:, 1] * 1.3 + .1, q.uv[:, 0]]); k.put(torus(.27, .035, 16, 6), 'white', (0, .78, 0)); k.put(cyl(.24, .24, .02, 14, .005), 'dark', (0, .77, 0))
def ringb(k, a='#ff4d42', b='#fff8ec', R=.40, r=.13, loc=(0, 0, 0), rot_=(0, 0, 0), n=4, **o): q = torus(R, r, 28, 10); k.put(q, 'any', loc, rot_, color=a, c2=b, pat='stripe', uv=q.uv * (n, 1), gloss=.6, **o)
def rings(k, n=4, seed=0, R=.46): [ringb(k, *[('#ff4d42', '#fff8ec'), ('#ffc928', '#ff7cb0'), ('#12b8ae', '#fff8ec'), ('#4cc3f5', '#ffe04a'), ('#8f62f2', '#ffd6ea')][(i + seed) % 5], R, R * .32, (.05 * (i % 2) - .02, R * .32 + R * .62 * i, .03 * (i % 3)), (0, i * 40, 0)) for i in range(n)]
def ballb(k, r=.3, loc=(0, 0, 0), a='#ff4d42', b='#fff8ec', n=3): q = ball(r, 22, 12); k.put(q, 'any', np.asarray(loc, float) + (0, r, 0), (24, 0, 28), color=a, c2=b, pat='stripe', uv=q.uv * (n, 1), gloss=.5)
def crate(k, s=.6, loc=(0, 0, 0), ry=0, fill=None, h=None):
    h = h or s * .62
    with k.push(loc, ry):
        for z in (1, -1): box(k, (s, h, .05), (0, h / 2, z * s * .36), 'woodh', .015, rep=(5, 1))
        for x in (1, -1): box(k, (.05, h, s * .72), (x * s * .48, h / 2, 0), 'woodh', .015, rep=(5, 1)); [box(k, (.07, h + .02, .07), (x * s * .49, h / 2, z * s * .36), 'woodd', .015) for z in (1, -1)]
        box(k, (s * .94, .05, s * .70), (0, h * .55, 0), 'woodd', .01)
        if fill: g = R_(int(s * 100)); [k.put(ball(s * .13, 9, 6), 'any', ((i % 4 - 1.5) * s * .23 + g.uniform(-.01, .01), h * (.80 + .16 * ((i % 4 in (1, 2)) and (i // 4 == 1))), (i // 4 - 1) * s * .22), color=fill[(i * 5) % len(fill)], gloss=.5) for i in range(12)]
def barrel(k, r=.34, h=.85, c='#b9743e', c2='#955529'): q = lathe([(0, 0), (r * .82, 0), (r * .86, .03), (r, h * .5), (r * .86, h - .03), (r * .82, h), (r * .74, h), (r * .74, h - .05), (0, h - .05)], 16, 40); k.put(q, 'any', color=c, c2=c2, pat='plank', uv=q.uv * (13, 1), gloss=.1); [k.put(torus(r * f, .018, 16, 5), 'iron', (0, y * h, 0)) for y, f in ((.18, .925), (.82, .925))]
def cushion(k, s, c, loc, c2='#fff6e4', pat='none', ry=0, rx=0): k.put(ball((s[0] / 2, s[1] / 2, s[2] / 2), 12, 7), 'any', loc, (rx, ry, 0), color=c, c2=c2, pat=pat, map='box', rep=(7, 7), gloss=.05)
def lounger(k, c='#4cc3f5', c2='#fff6e4', towel=None):
    for x in (-.31, .31): k.put(tube(smooth([(x, .32, .92), (x, .34, .1), (x, .38, -.30), (x, .86, -.92)], 9), .032, 6), 'white'); [rod(k, (x, 0, z), (x, .33, z), .028) for z in (.70, -.28)]
    P_ = smooth([(0, .40, .90), (0, .41, .1), (0, .46, -.30), (0, .94, -.90)], 11); f = lambda u, v: (lambda p: ((u - .5) * .58, p[1] + .03 * np.sin(np.pi * u) + .012 * np.sin(v * 40), p[2]))(P_[int(round(v * 10))]); q = sheet(f, 5, 11, True); k.put(q, 'any', color=c, c2=c2, pat='stripe', uv=q.uv * (3, 1), gloss=.05); k.put(ball((.20, .07, .11), 11, 6), 'white', (0, .90, -.76), (48, 0, 0))
    if towel: f = lambda u, v: (.32 * (1.15 * v if v < .6 else .69) + (0 if v < .6 else .01), .455 - (0 if v < .6 else (v - .6) * 1.0), .15 + .42 * u); q = sheet(f, 4, 7, True); k.put(q, 'any', color=towel, c2='#ffffff', pat='stripe', uv=q.uv * (3, 1) + (.25, 0), gloss=0.)
def surfboard(k, c='#ffc928', c2='#ff5a42', h=2.1, pat='line'):
    for s in (1, -1): f = lambda u, v, s=s: (.27 * np.sin(np.pi * np.clip(v * .94 + .05, 0, 1)) ** .7 * (u * 2 - 1), h * v, s * .05 * (1 - (u * 2 - 1) ** 2) * np.sin(np.pi * min(1, v + .03)) + .10 * v * v); q = sheet(f, 7, 14); flip = q[2][:, 2].mean() * s < 0; uv = np.c_[(q.uv[:, 0] - .5) * 1.5 + .5, q.uv[:, 1]] if pat == 'line' else q.uv[:, ::-1] * (4, 1); k.put(Prim(q[0], q[1][:, ::-1] if flip else q[1], -q[2] if flip else q[2]), 'any', color=c2 if pat == 'line' else c, c2=c if pat == 'line' else c2, pat='stripe', uv=uv, gloss=.6)
    k.put(plate([(-.02, 0), (.10, 0), (.02, .17)], .02, .004), 'white', (0, h * .10, -.05), (0, 90, 0))
def balloons(k, n=7, cols=GAY, h=2.4, seed=0, r=.24, loc=(0, 0, 0)):
    g = R_(seed)
    for i in range(n): a = i * 2.4; q = .30 * np.sqrt(i + .3); p = np.array([q * np.cos(a), h + g.uniform(-.25, .35) - .10 * i / n, q * np.sin(a)]) + loc; k.put(tube([loc, (p + loc) / 2 + (0, .05, 0), p - (0, r, 0)], .006, 3, False), 'white', sway=.3); k.put(ball((r, r * 1.18, r), 14, 10), cols[(i + seed) % len(cols)], p, gloss=.75, sway=.8); k.put(ball((r * .16, r * .24, r * .06), 6, 4), 'white', p + (-r * .42, r * .52, r * .72), (-20, -30, 20), sway=.8, gloss=0., emit=.01)
# ── 집 ──
def windowb(k, w=.8, h=1.15, loc=(0, 0, 0), trim='white', shut=None, box_=None, kind='arch', lit=None, seed=0, awn_=None, bars=True):
    P_ = arch(w, h, 11) if kind == 'arch' else np.array([(-w / 2, 0), (w / 2, 0), (w / 2, h), (-w / 2, h)]) if kind == 'rect' else disc(w / 2, 20) + (0, w / 2); c = P_.mean(0) if kind == 'round' else np.array([0, h / 2]); q = lambda e: (P_ - c) * (1 + e / np.array([w, h]) * 2) + c
    with k.push(loc):
        k.put(plate(q(.085), .12, .03, False), trim, (0, 0, .02)); k.put(plate(q(0), .06, .01, False), 'lit' if lit else 'glass', (0, 0, .07), **(dict(color=lit) if lit else {}))
        if bars: (box(k, (.045, h * .97, .035), (0, h * .49, .115), trim, .01), box(k, (w * .98, .045, .035), (0, h * .46, .115), trim, .01))
        if kind != 'round': box(k, (w + .34, .09, .22), (0, -.05, .10), trim, .03)
        if shut: [box(k, (w * .40, h * .92, .06), (s * (w * .72 + .02), h * .47, .07), 'woodh', .02, color=shut, c2=shut, rep=(9, .2)) for s in (1, -1)]
        if box_:
            box(k, (w + .20, .22, .26), (0, -.02, .22), 'woodh', .03, color='#b9743e', c2='#955529'); k.put(blob((w * .52, .15, .15), .10, seed, 11, 6), 'hedge', (0, .15, .24)); s = k.small; k.small = 1; g = R_(seed); [daisy(k, box_[i % len(box_)], 0, .92, (-w * .46 + w * .92 * (i + .5) / 6, .235 + g.uniform(-.03, .03), .30 + g.uniform(-.03, .05)), False, 42, 0) for i in range(6)]; k.small = s
        if awn_: awn(k, w + .44, .52, awn_, '#fff6e4', h + .28, .02, .26, max(3, int(w / .28)), False)
def doorb(k, w=.95, h=2.0, loc=(0, 0, 0), c='#ff5a4a', trim='white', kind='arch', lit=None, step=True):
    P_ = arch(w, h) if kind == 'arch' else np.array([(-w / 2, 0), (w / 2, 0), (w / 2, h), (-w / 2, h)]); q = lambda e: P_ * (1 + 2 * e / w, 1 + e / h)
    with k.push(loc):
        k.put(plate(q(.12), .16, .03, False), trim, (0, 0, .02)); k.put(plate(q(0), .08, .01, False), 'woodh' if False else 'wood', (0, 0, .09), color=c, c2=c, rep=(5, .3)); r = w * .26; k.put(plate(disc(r, 14), .06, .01, False), 'lit' if lit else 'glass', (0, h * .70, .14), **(dict(color=lit) if lit else {})); k.put(torus(r, .03, 16, 5), trim, (0, h * .70, .16), (90, 0, 0)); shiny(k, .045, 'gold', (w * .34, h * .44, .19), seg=8); box(k, (w * .72, .20, .02), (0, .20, .145), 'gold', .01, color='#d9a441')
        if step: box(k, (w + .56, .12, .62), (0, .06, .34), 'stone', .04); box(k, (w * .8, .02, .34), (0, .135, .40), 'any', .005, color='#d9603a', c2='#f2a05a', pat='stripe', rep=(6, 0))
def slope(k, x0, x1, ye, ze, yr, zr, c, c2, pat='barrel', trim='white', th=.13, rep=(3.2, 2.4)):
    """지붕 한 면: 처마(ye,ze) → 용마루(yr,zr)"""
    d = np.array([0, yr - ye, zr - ze]); L = np.linalg.norm(d); d /= L; n = np.cross([1., 0, 0], d); n = n if n[1] > 0 else -n; a, b = np.array([x0, ye, ze]), np.array([x1, ye, ze]); up = n * th
    A, B, C, D = a + up, b + up, b + d * L + up, a + d * L + up; s = zr < ze; W = x1 - x0; nu = max(2, int(W / .9) + 1); f = quad(*((A, B, C, D) if s else (B, A, D, C)), nu, 4, (W, L)); k.put(f, 'any', color=c, c2=c2, pat=pat, uv=f.uv * rep, gloss=.12)
    for p, q in ((a, b), (b, b + d * L), (a + d * L, a)): u, v = (p, q) if s else (q, p); k.put(quad(u, v, v + up, u + up, max(2, int(np.linalg.norm(q - p) / 1.2)), 2), trim)
    k.put(quad(*((a + d * L, b + d * L, b, a) if s else (b + d * L, a + d * L, a, b)), nu, 3), trim)
def gable(k, w, d, h, y, c='#ff7a45', c2='#f4602c', pat='barrel', wall='plaster', wc=None, wc2=None, o=.34, trim='white', rep=(3.2, 2.4), axis='x'):
    """맞배지붕. axis='x': 용마루가 x 쪽, 'z': 앞면이 세모"""
    if axis == 'z':
        with k.push((0, 0, -d / 2), 90): gable(k, d, w, h, y, c, c2, pat, wall, wc, wc2, o, trim, rep, 'x_')
        return
    z0 = 0 if axis == 'x' else d / 2; dr = h / (d / 2) * o; [slope(k, -w / 2 - o, w / 2 + o, y - dr, z0 + (o if s > 0 else -d - o), y + h, z0 - d / 2, c, c2, pat, trim, .13, rep) for s in (1, -1)]; k.put(tube([(-w / 2 - o - .02, y + h + .13, z0 - d / 2), (w / 2 + o + .02, y + h + .13, z0 - d / 2)], .095, 8), 'any', color=c2, gloss=.1)
    for s in (1, -1): v = np.array([(0, y, z0), (0, y, z0 - d), (0, y + h, z0 - d / 2), (0, y, z0 - d / 2)]) + (s * w / 2, 0, 0); t = np.array([(0, 3, 2), (3, 1, 2)]); t = t if s > 0 else t[:, ::-1]; k.put(Prim(v, t, np.repeat([[float(s), 0, 0]], 4, 0)), wall, color=wc, c2=wc2)
def hip(k, w, d, h, y, c, c2, pat='scale', o=.30, trim='white', rep=(3.2, 3.2), z0=0):
    """모임지붕(네모뿔)"""
    a = [(-w / 2 - o, y, z0 + o), (w / 2 + o, y, z0 + o), (w / 2 + o, y, z0 - d - o), (-w / 2 - o, y, z0 - d - o)]; t = np.array([0, y + h, z0 - d / 2]); m = w > d * 1.3; r = (w - d) / 2 if m else 0
    for i in range(4): p, q = np.array(a[i]), np.array(a[(i + 1) % 4]); L = np.linalg.norm(q - p); e = 1 if i in (0, 1) else -1; T1, T0 = (t + (r * (1 if i == 0 else -1), 0, 0), t + (r * (-1 if i == 0 else 1), 0, 0)) if i % 2 == 0 else (t + (r * e, 0, 0),) * 2; f = quad(p, q, T1 + .001, T0, max(3, int(L)), 5, (L, np.linalg.norm(t - (p + q) / 2))); U = f.uv.copy(); u, v = U[:, 0] / L, U[:, 1] / U[:, 1].max(); s = 1 - v * (1 - np.linalg.norm(T1 - T0) / L); U[:, 0] = L * (.5 + (u - .5) * s); n = np.cross(q - p, T0 - p); n /= np.linalg.norm(n); k.put(Prim(f[0], f[1], np.repeat(n[None], len(f[0]), 0)), 'any', color=c, c2=c2, pat=pat, uv=U * rep, gloss=.12)
    box(k, (w + 2 * o + .04, .12, d + 2 * o + .04), (0, y - .05, z0 - d / 2), trim, .04)
def chimney(k, loc, h=1.1, c='brick'): box(k, (.42, h, .42), np.add(loc, (0, h / 2, 0)), c, .03); box(k, (.54, .12, .54), np.add(loc, (0, h, 0)), 'white', .03)
def house(k, w=3.6, d=3.2, h=3., wall='plaster', wc='#ffe2b0', wc2='#ffd08a', trim='white', roof=('#ff7a45', '#f4602c', 'barrel'), rh=1.35, shut='#19a8a0', fl=('pink', 'white'), door='#ff5a4a', seed=0, floors=1, kind='gable', shop=None, awn_=None, lit=None, axis='x', win='arch', side=True, balcony=False, sg=None):
    """집 한 채. +Z 가 앞, 카메라 쪽(+X) 벽도 꾸민다. shop: 간판 이름(가게면 큰 창)"""
    H = h if floors == 1 else h * floors * .92; box(k, (w, H, d), (0, H / 2, -d / 2), wall, .05, color=wc, c2=wc2); box(k, (w + .10, .42, d + .10), (0, .21, -d / 2), 'stoneb', .04); box(k, (w + .22, .16, d + .22), (0, H - .02, -d / 2), trim, .05)
    for f in range(1, floors): box(k, (w + .08, .10, d + .08), (0, H * f / floors, -d / 2), trim, .03)
    for x in (-1, 1): box(k, (.16, H, .16), (x * (w / 2 - .04), H / 2, -.04), trim, .04)
    if kind == 'gable': gable(k, w, d, rh, H, *roof, wall, wc, wc2, axis=axis, trim=trim)
    elif kind == 'hip': hip(k, w, d, rh, H + .06, *roof[:2], roof[2])
    elif kind == 'flat': box(k, (w + .20, .55, .16), (0, H + .26, .02), trim, .05); box(k, (.16, .55, d + .1), (w / 2 + .02, H + .26, -d / 2), trim, .05); k.put(rbox((w, .08, d), .02), 'stone', (0, H + .06, -d / 2))
    fh = H / floors; n = max(1, int(w / 1.5))
    if shop:
        W = w * .56; x = -w * .17; box(k, (W + .22, 1.55, .12), (x, 1.32, .03), trim, .04); k.put(quad((x - W / 2, .66, .10), (x + W / 2, .66, .10), (x + W / 2, 2.0, .10), (x - W / 2, 2.0, .10), 4, 2), 'lit' if lit else 'glass', **(dict(color=lit) if lit else {})); [box(k, (.05, 1.36, .05), (x + q * W / 3, 1.33, .12), trim, .015) for q in (-.5, .5)]; box(k, (W + .34, .12, .30), (x, .58, .16), trim, .03); doorb(k, .82, 1.85, (w * .33, 0, 0), door, trim, lit=lit); awn(k, w + .06, .95, awn_ or '#ff4d42', '#fff6e4', 2.78 if fh > 2.9 else fh - .1, .03, .38); signb(k, shop, min(w * .92, sg or 9), (0, (3.12 if fh > 2.9 else fh + .28), .16), 0, 'white', .10)
    else: doorb(k, .9, 1.95, (0 if n % 2 else -w * .24, 0, 0), door, trim, lit=lit); xs = [q for q in np.linspace(-w / 2 + .75, w / 2 - .75, n + (n < 2)) if abs(q - (0 if n % 2 else -w * .24)) > .8]; [windowb(k, .74, 1.05, (x, 1.12, 0), trim, shut, fl, win, lit, seed + i) for i, x in enumerate(xs)]
    for f in range(1, floors):
        y = f * fh + (.95 if not shop or f > 1 else 1.02)
        for i, x in enumerate(np.linspace(-w / 2 + .72, w / 2 - .72, max(2, n)) if w > 2.4 else (0,)): windowb(k, .70, 1.02, (x, y, 0), trim, shut, fl if (i + f) % 2 == 0 else None, win, lit if (i * 3 + f + seed) % 3 else None, seed + i * 3 + f)
        if balcony and f == floors - 1: box(k, (w * .9, .10, .75), (0, y - .30, .36), trim, .03); [k.put(cyl(.022, .022, .62, 5, .005), 'iron', (q, y - .25, .70)) for q in np.linspace(-w * .43, w * .43, int(w / .16))]; box(k, (w * .92, .06, .07), (0, y + .38, .70), 'iron', .02)
    if side:
        with k.push((w / 2, 0, -d / 2), 90): [windowb(k, .70, 1.02, (x, f * fh + 1.10, 0), trim, shut, fl if f == 0 else None, win, lit if (f + seed) % 2 == 0 else None, seed + 9 + f) for f in range(floors) for x in ((-d * .22, d * .24) if d > 2.9 else (0,))]
        if kind == 'gable' and axis == 'x':
            with k.push((w / 2, H + rh * .22, -d / 2), 90): windowb(k, .52, .52, (0, 0, 0), trim, kind='round', lit=lit)
    if kind == 'gable': chimney(k, (-w * .28, H + rh * .35, -d * .72))
    if lit: k.lamp((0, 2.2, .7), lit, .1, .8)
