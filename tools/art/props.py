# 1번 세계(햇살 수영학교)의 소품. 모두 앞이 +Z, 바닥이 y=0
import numpy as np
from kit import *
R_ = np.random.default_rng
for a in [('white', '#fffaf0', .25), ('cream', '#ffe7bd', .05), ('teal', '#10b5ae', .4), ('navy', '#2150b8', .35), ('sky', '#4cc3f5', .4), ('red', '#ff4a40', .45), ('orange', '#ff8a1a', .45), ('yellow', '#ffc61f', .45), ('green', '#4fc646', .3), ('pink', '#ff72a8', .45), ('purple', '#8a57f0', .45), ('mint', '#a5f0d5', .3), ('coral', '#ff8c78', .3), ('lilac', '#cdb6ff', .3),
          ('deck', '#f6dfb9', .10, 'tile'), ('deck2', '#ffd9a0', .10, 'tile'), ('coping', '#ffffff', .35), ('teal2', '#35c9bf', .3, 'tile'), ('plank', '#edb67a', .12, 'plank'), ('plank2', '#c07a40', .12, 'plank'), ('sand', '#ffdf9a', 0, 'sand'), ('grass', '#74d148', 0, 'grass'), ('hedge', '#46b84a', 0, 'leaf', .25), ('hedge2', '#7ed04a', 0, 'leaf', .25), ('leaf', '#4fbf55', 0, 'leaf', .5), ('leaf2', '#8ed64d', 0, 'leaf', .5), ('blossom', '#ff9ec4', 0, 'leaf', .5), ('palm', '#3fbf58', .25, 'none', 1.), ('palm2', '#7bd05a', .25, 'none', 1.), ('trunk', '#b98350', 0, 'none'), ('bark', '#8f5f3a', 0, 'plank'),
          ('roof', '#ff7a45', .2, 'roof'), ('roof2', '#1fb6c9', .2, 'roof'), ('brick', '#ffc48c', 0, 'brick'), ('stone', '#d9dfe6', .1), ('stone2', '#b9c4d2', .1), ('glass', '#7fd8ff', 1.), ('metal', '#e6eef3', .8), ('dark', '#33435f', .3), ('brown', '#7a4a2b', .2), ('bun', '#e8a24e', .25), ('sausage', '#e2553d', .6), ('choco', '#6a3a22', .5), ('cone', '#f0b35c', .15, 'brick'), ('cloth', '#ffffff', .05, 'cloth', .3), ('glow', '#fff2b0', .2), ('sea', '#1fb3d6', .9, 'sea')]: M(*a)
GAY = ['red', 'yellow', 'teal', 'orange', 'sky', 'pink', 'purple', 'green']
def palm(k, h=6., lean=1.2, seed=0, ry=0):
    g = R_(seed); top = np.array([lean, h, 0.]); P = smooth([(0, -.1, 0), (lean * .10, h * .35, 0), (lean * .42, h * .72, 0), top], 15)
    with k.push(ry=ry):
        r = np.linspace(.23, .13, 15) * (1 + .10 * (np.arange(15) % 2)); r[0] *= 1.5; r[1] *= 1.2; k.put(tube(P, r, 9), 'trunk')
        k.put(ball(.24, 8, 5), 'palm', top)
        for i in range(9):
            a = i / 9 * TAU + g.uniform(-.2, .2); L = g.uniform(2.1, 2.7) * (h / 6) ** .4; dr = g.uniform(.75, 1.35); up = g.uniform(.35, .75)
            def f(u, v): x = L * v * (1 - .18 * v); y = up * np.sin(v * 1.9) * 1.1 - dr * v ** 2.2 * 1.55; w = .40 * np.sin(np.pi * min(1, v * .93 + .05)) ** .62 * (1 - .15 * v); s = (u - .5) * 2; return (x * np.cos(a) - s * w * np.sin(a), y - abs(s) * w * .55, x * np.sin(a) + s * w * np.cos(a))
            k.put(sheet(f, 5, 8, True), 'palm' if i % 3 else 'palm2', top, sway=lambda v, c=top, q=k: np.clip(np.linalg.norm(v - (q.X[-1][0] @ c + q.X[-1][1]), axis=1) / 2.4, 0, 1))
        for i in range(3): a = i * 2.1 + seed; k.put(ball(.17, 8, 6), 'brown', top + (.24 * np.cos(a), -.16, .24 * np.sin(a)))
def tree(k, h=3.4, c='leaf', seed=0, r=1.25):
    g = R_(seed); k.put(tube(smooth([(0, -.1, 0), (.05, h * .3, .03), (0, h * .62, 0)], 6), np.linspace(.21, .13, 6), 8), 'bark')
    for i in range(4): a = i * 1.7 + seed; q = r * (1. if i == 0 else g.uniform(.55, .72)); o = np.array([0, h * .80, 0]) if i == 0 else np.array([np.cos(a) * r * .72, h * .80 + g.uniform(-.25, .55), np.sin(a) * r * .72]); k.put(blob((q, q * .86, q), .10, seed * 7 + i, 14 if i == 0 else 10, 9 if i == 0 else 7), c, o)
def bush(k, r=.5, c='hedge', seed=0): k.put(blob((r, r * .8, r), .10, seed, 11, 7), c, (0, r * .52, 0))
def flower(k, c='pink', h=.34, s=1.):
    k.put(tube([(0, 0, 0), (.01, h, 0)], .012, 3, False), 'green'); n = 10; a = np.arange(n) / n * TAU; r = np.where(np.arange(n) % 2, .062, .115) * s; v = np.r_[[(0, h, 0)], np.c_[r * np.cos(a), np.full(n, h + .02), r * np.sin(a)]]; t = np.array([(0, 1 + (i + 1) % n, 1 + i) for i in range(n)]); nn = np.r_[[(0, 1., 0)], np.c_[.35 * np.cos(a), np.ones(n), .35 * np.sin(a)]]; k.put((v, t, nn), c); k.put(ball(.040 * s, 5, 3), 'yellow', (0, h + .015, 0))
def pot(k, c='orange', seed=0, r=.34):
    k.put(lathe([(0, 0), (r * .66, 0), (r * .70, .03), (r * .96, r * 1.25), (r * 1.06, r * 1.27), (r * 1.06, r * 1.52), (r * .92, r * 1.52), (r * .88, r * 1.36), (0, r * 1.36)], 14), c); g = R_(seed)
    k.put(blob((r * .95, r * .62, r * .95), .10, seed, 10, 6), 'hedge2', (0, r * 1.62, 0)); cs = g.choice(['pink', 'red', 'yellow', 'white', 'purple'], 2, replace=False)
    for i in range(7): a = i * 2.4; q = r * .30 * np.sqrt(i + .4); k.put(ball((.075, .05, .075), 7, 4), cs[i % 2], (q * np.cos(a), r * (2.18 - .16 * i / 3), q * np.sin(a)))
def parasol(k, a='red', b='white', h=2.5, r=1.35, tilt=8):
    k.put(cyl(.035, .035, h, 8), 'white'); n = 10
    with k.push((0, h, 0), R=rot(tilt, 0, tilt * .6)):
        for i in range(n):
            f = lambda u, v, i=i: (lambda A, q: (q * np.sin(A), .46 * (1 - v ** 1.8) - .05 * (abs(u - .5) * 2) ** 2 * v - .02, q * np.cos(A)))((i + u) / n * TAU, r * v * (1 - .035 * (1 - (abs(u - .5) * 2) ** 2) * v)); k.put(sheet(f, 4, 6, True), 'cloth', color=np.repeat((MATS[a][0] if i % 2 else MATS[b][0])[None], 48, 0), sway=.15)
        k.put(ball(.07, 8, 6), a, (0, .47, 0))
def lounger(k, c='sky', towel=None):
    k.put(rbox((.70, .07, 1.25), .03), 'white', (0, .34, .22)); k.put(rbox((.70, .07, .78), .03), 'white', (0, .55, -.66), (38, 0, 0)); k.put(rbox((.60, .09, 1.18), .045, 3), c, (0, .395, .22)); k.put(rbox((.60, .09, .72), .045, 3), c, (0, .60, -.65), (38, 0, 0)); k.put(rbox((.46, .11, .20), .05, 3), 'white', (0, .86, -.86), (38, 0, 0))
    for x in (-.28, .28):
        for z in (-.35, .72): k.put(cyl(.028, .028, .32, 6), 'white', (x, 0, z))
    if towel: k.put(sheet(lambda u, v: (.22 + .32 * (u - .5) * 1.5, .455 - .42 * max(0, v - .55) ** .8 * 1.2, .55 - .5 * v), 4, 7, True), 'cloth', color=np.repeat(MATS[towel][0][None], 56, 0), sway=0)
def bunting(k, a, b, sag=.7, n=14, seed=0, size=.34):
    a, b = np.array(a, float), np.array(b, float); f = lambda t: a + (b - a) * t - np.array([0, 4 * sag * t * (1 - t), 0]); k.put(tube([f(t) for t in np.linspace(0, 1, 12)], .012, 4, False), 'white', sway=.35); d = (b - a) / np.linalg.norm(b - a); nn = np.cross(d, [0, 1, 0])
    for i in range(n):
        t = (i + .5) / n; p = f(t); w = size * .46; v = np.array([p - d * w, p + d * w, p - [0, size * 1.15, 0] + nn * .05]); m = np.cross(v[1] - v[0], v[2] - v[0]); m /= np.linalg.norm(m); q = np.r_[v, v]; k.put((q, np.array([(0, 1, 2), (3, 5, 4)]), np.r_[np.repeat(m[None], 3, 0), np.repeat(-m[None], 3, 0)]), GAY[(i + seed) % 6], sway=np.array([.35, .35, 1.] * 2))
def pole(k, h=3., c='white', top='yellow'): k.put(cyl(.05, .04, h, 8), c); k.put(ball(.085, 8, 6), top, (0, h + .05, 0))
def flag(k, h=4.2, c='teal', c2='white', seed=0):
    pole(k, h); f = lambda u, v: (.05 + 1.15 * u, h - .12 - .72 * v + .05 * np.sin(u * 5 + seed), .12 * np.sin(u * 6 + seed) * u); s = sheet(f, 9, 4, True); q = s[0]; y = (h - .12 - q[:, 1]) / .72; col = np.where(((y > .30) & (y < .70))[:, None], MATS[c2][0], MATS[c][0]); k.put(s, 'cloth', color=col, sway=np.clip(q[:, 0], 0, 1))
def bench(k, c='teal'):
    for y, z, r in ((.44, 0, 0), (.44, .17, 0), (.44, -.17, 0), (.66, -.30, 75), (.86, -.35, 75)): k.put(rbox((1.6, .05, .145), .02), c, (0, y, z), (r, 0, 0))
    for x in (-.62, .62): k.put(rbox((.07, .44, .46), .02), 'white', (x, .22, 0)); k.put(rbox((.06, .56, .06), .02), 'white', (x, .68, -.35), (-12, 0, 0))
def lamp(k, h=3.4): k.put(cyl(.10, .06, .3, 10), 'dark'); k.put(cyl(.045, .035, h, 8), 'dark'); k.put(ball(.21, 12, 8), 'glow', (0, h + .16, 0)); k.put(lathe([(0, .16), (.10, .13), (.24, 0), (.0, 0)], 12), 'dark', (0, h + .30, 0))
def ring(k, a='red', b='white', R=.40, r=.13, **o):
    v, t, n = torus(R, r, 24, 9); an = np.arctan2(v[:, 0], v[:, 2]); col = np.where(((np.round(an / TAU * 24).astype(int) // 3) % 2 == 0)[:, None], MATS[a][0], MATS[b][0]); k.put((v, t, n), a, color=col, **o)
def ballb(k, r=.3, loc=(0, 0, 0)):
    v, t, n = ball(r, 24, 10); an = np.arctan2(v[:, 0], v[:, 2]); C = np.array([MATS[c][0] for c in ('red', 'white', 'yellow', 'white', 'sky', 'white')]); i = (np.round((an / TAU + 1) * 24).astype(int) // 4) % 6; k.put((v, t, n), 'white', np.asarray(loc) + (0, r, 0), (18, 0, 24), color=C[i])
def surfboard(k, c='yellow', c2='red', h=2.1):
    f = lambda s: (lambda u, v: (.27 * np.sin(np.pi * np.clip(v * .94 + .05, 0, 1)) ** .7 * (u * 2 - 1), h * v, s * .045 * (1 - (u * 2 - 1) ** 2) * np.sin(np.pi * min(1, v + .03)) + .08 * v * v))
    for s in (1, -1): v, t, n = sheet(f(s), 7, 12); t, n = (t, n) if s > 0 else (t[:, ::-1], -n); k.put((v, t, n), c, color=np.where((np.abs(v[:, 0]) < .055)[:, None], MATS[c2][0], MATS[c][0]))
def rock(k, r=.5, seed=0): k.put(blob((r, r * .7, r * .9), .16, seed, 9, 6), 'stone' if seed % 2 else 'stone2', (0, r * .3, 0), (0, seed * 50, 0))
def duck(k, s=1., c='yellow'):
    k.put(ball((.78 * s, .56 * s, 1.0 * s), 18, 11), c, (0, .50 * s, 0)); k.put(ball(.50 * s, 16, 11), c, (0, 1.30 * s, .55 * s)); k.put(ball((.26 * s, .09 * s, .26 * s), 12, 6), 'orange', (0, 1.22 * s, 1.03 * s)); k.put(blob((.30 * s, .26 * s, .42 * s), .02, 1, 10, 6), c, (0, .86 * s, -.88 * s), (-35, 0, 0))
    for g in (1, -1): k.put(ball((.16 * s, .30 * s, .52 * s), 12, 7), c, (.72 * s * g, .62 * s, -.08 * s), (12, 0, -14 * g)); k.put(ball(.085 * s, 9, 6), 'dark', (.22 * s * g, 1.42 * s, .97 * s)); k.put(ball(.032 * s, 6, 4), 'white', (.20 * s * g, 1.46 * s, 1.04 * s))
def flamingo(k, s=1.):
    k.put(torus(.75 * s, .30 * s, 26, 10), 'pink', (0, .30 * s, 0)); P = smooth([(0, .45 * s, .75 * s), (0, 1.15 * s, 1.0 * s), (0, 1.75 * s, .72 * s), (0, 2.05 * s, .98 * s), (0, 1.88 * s, 1.30 * s)], 16); k.put(tube(P, np.r_[np.linspace(.24, .15, 12), [.17, .19, .18, .12]] * s, 10), 'pink'); k.put(tube(smooth([(0, 1.88 * s, 1.36 * s), (0, 1.74 * s, 1.58 * s), (0, 1.56 * s, 1.58 * s)], 6), np.linspace(.13, .05, 6) * s, 8), 'yellow'); k.put(ball(.09 * s, 8, 6), 'dark', (0, 1.55 * s, 1.58 * s))
    for g in (1, -1): k.put(ball(.055 * s, 8, 6), 'dark', (.155 * s * g, 1.98 * s, 1.20 * s)); k.put(ball((.10 * s, .24 * s, .40 * s), 10, 6), 'coral', (.80 * s * g, .62 * s, -.15 * s), (20, 0, -20 * g))
