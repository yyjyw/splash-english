# 단계마다 다른 하늘: 뭉게구름(clouds.py) → 그 하늘빛을 받는 섬·산·바다(Cycles) → 한 장의 띠 그림 assets/tex/sky_이름.webp
# 가로 120도(거울처럼 이어 붙인다), 세로는 방향의 y 로 Y0~Y1. 게임의 하늘 셰이더(src/world/pool.js)와 같은 값을 쓴다
import numpy as np, bpy, math, sys, os, time
import studio, clouds as CL
from kit import *
from props import *
from props2 import *
from PIL import Image
Y0, Y1, LON, SC = -.10, .56, 60., 1.6
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/tex/')
for a in [('hill', '#5cc24e', 0.), ('hill2', '#35a052', 0.), ('hill3', '#8fd64f', 0.), ('jung', '#1f8f4a', 0.), ('jung2', '#3fae45', 0.), ('beachs', '#ffe2a0', 0.), ('foamw', '#f6fffd', 0.), ('lagoon', '#45dccb', 0.), ('win', '#58b8e8', .9), ('wall1', '#fff3df', 0.), ('wall2', '#ffd9c0', 0.), ('wall3', '#cfeaf7', 0.), ('steel', '#f3f6fb', .3), ('rockd', '#8a7f8f', 0.), ('peach', '#ffc4a0', 0.), ('mintw', '#c9f0d8', 0.), ('lemonw', '#ffeaa0', 0.), ('pinkw', '#ffc9d6', 0.), ('roofb', '#3f8fd0', 0.), ('lila', '#c9b0ff', 0.)]: M(*a)
MATS['lit'] = (lin('#ffd98a'), 0., 11, 0.); MATS['litw'] = (lin('#ffffff'), 0., 11, 0.); MATS['litp'] = (lin('#ff7ab8'), 0., 11, 0.); MATS['litb'] = (lin('#6fd4ff'), 0., 11, 0.)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def fbm2(x, y, seed, oct=5, ridge=False):
    """되풀이 없는 2차원 무늬"""
    g = np.random.default_rng(seed); o = 0 * x; a = 1.; s = 0.
    for i in range(oct):
        T_ = g.random((64, 64)); c, d = np.cos(i * 1.3 + seed), np.sin(i * 1.3 + seed); u, v = (x * c - y * d) * 2 ** i + g.uniform(0, 64), (x * d + y * c) * 2 ** i + g.uniform(0, 64); iu, iv = np.floor(u).astype(int), np.floor(v).astype(int); fu, fv = u - iu, v - iv; fu, fv = fu * fu * (3 - 2 * fu), fv * fv * (3 - 2 * fv); q = lambda p, r: T_[(iu + p) % 64, (iv + r) % 64]; n = (q(0, 0) * (1 - fu) + q(1, 0) * fu) * (1 - fv) + (q(0, 1) * (1 - fu) + q(1, 1) * fu) * fv
        o = o + a * (1 - np.abs(n * 2 - 1) if ridge else n); s += a; a *= .5
    return o / s
def at(k, deg, dist, y=0.): a = math.radians(deg); k.push((dist * math.sin(a), y, -dist * math.cos(a)), -deg); return k
def terrain(k, w, d, f, colr, nx=260, nz=130):
    """높이 함수 f(x,z) 로 만든 땅. colr(높이, 비탈, x, z) → 색"""
    x, z = np.meshgrid(np.linspace(-w, w, nx), np.linspace(d, -d, nz)); y = f(x, z); v = np.stack([x, y, z], -1).reshape(-1, 3); t = grid(nx, nz); n = norms(v, t); s = n[:, 1].mean() > 0; t, n = (t, n) if s else (t[:, ::-1], -n); keep = (v[t][:, :, 1].max(1) > -.4); k.put((v, t[keep], n), 'hill', color=colr(v[:, 1], n[:, 1], v[:, 0], v[:, 2]))
def mountain(k, R, H, seed, snow=.62, crater=True, pal=('#2f9a48', '#79bf45', '#6d5f96', '#a493c8', '#ffffff'), sharp=1.25, trees=260, wf=()):
    """골짜기가 패이고 봉우리가 여럿인 산. wf: 폭포 [(방향의 x, 위 높이 비율, 너비)]"""
    G_, G2, R1, R2, SN = [lin(c) for c in pal]; g = np.random.default_rng(seed); sub = [(g.uniform(-.55, .55), g.uniform(-.1, .35), g.uniform(.42, .66), g.uniform(.34, .5)) for _ in range(3)]
    def f(x, z):
        wx, wz = x + R * .16 * (fbm2(x / R * 2.2, z / R * 2.2, seed + 3, 3) - .5) * 2, z + R * .16 * (fbm2(x / R * 2.2 + 7, z / R * 2.2, seed + 4, 3) - .5) * 2; r = np.hypot(wx, wz) / R; e = np.clip(1 - r, 0, 1) ** sharp
        for a, b, hh, w in sub: e = np.maximum(e, hh * np.clip(1 - np.hypot(wx / R - a, wz / R - b) / w, 0, 1) ** 1.05)
        a = np.arctan2(wz, wx); gul = fbm2(np.cos(a) * 4.5 + 9, np.sin(a) * 4.5 + r * .8, seed, 4, True); rough = fbm2(x / R * 9, z / R * 9, seed + 1, 5, True); h = H * e * (.74 + .30 * gul * np.clip(1.2 - e, .3, 1) + .16 * (rough - .5))
        c = H * .84; h = np.where(crater & (h > c), c - (h - c) * .9, h); return h + .5 * (e > 0) - .8 * (e <= 0)
    def colr(y, ny, x, z): q = y / H + .12 * (fbm2(x * .10, z * .10, seed + 2) - .5); n = fbm2(x * .30, z * .30, seed + 5, 3); gg = G_ * (1 - n[:, None]) + G2 * n[:, None]; st = ss(.80, .45, ny); r = (R1 * (1 - n[:, None]) + R2 * n[:, None]) * (.72 + .5 * ny[:, None]); a = ss(.26, .44, q + .34 * (st - .35))[:, None]; b = ss(snow - .02, snow + .03, q + .16 * (ny - .55))[:, None]; s = ss(.010, .004, y / H)[:, None]; return (gg * (1 - a) + r * a) * (1 - b) * (1 - s) + SN * b + lin('#ffe2a0') * s
    shore(k, R * 1.02, R * 1.0); terrain(k, R * 1.12, R * 1.12, f, colr, 340, 200); F = lambda x, z: float(f(np.array([x]), np.array([z]))[0])
    for i in range(trees):
        a, r = g.uniform(-.1, np.pi + .1), g.uniform(.45, .97); x, z = r * np.cos(a) * R, r * np.sin(a) * R; y = F(x, z)
        if y < .8 or y > H * .36: continue
        q = g.uniform(.9, 1.9) * R / 62; k.put(blob((q, q * .95, q), .10, i, 8, 5), ['jung', 'hill2', 'jung2', 'hill'][i % 4], (x, y + q * .35, z))
    for cx, top, w in wf:                                          # 산비탈을 타고 떨어지는 물줄기
        zs = np.linspace(R * .1, R * 1.0, 160); hs = np.array([F(cx * R, z) for z in zs]); j = int(np.argmax(hs < H * top)); P = [(cx * R + .4 * np.sin(i * .5), hs[i] + .5, zs[i] + .8) for i in range(j, 160) if hs[i] > 1.]; P = np.array(P); m = len(P); wd = w * (1 + .5 * np.linspace(0, 1, m)); v = np.array([(p[0] + q * wd[i], p[1] + .35 * (1 - q * q), p[2] + .5) for i, p in enumerate(P) for q in np.linspace(-1, 1, 7)]); t = grid(7, m); n = norms(v, t); t, n = (t, n) if n[:, 1].mean() > 0 else (t[:, ::-1], -n); k.put((v, t, n), 'foamw'); [k.put(blob((w * 1.2, w * .5, w), .12, i, 10, 6), 'foamw', (cx * R + w * (i - 1) * 1.3, 1., P[-1][2] + 1.5)) for i in range(3)]
def shore(k, w, d, foam=.6): k.put(ball((w + foam * 7, .03, d + foam * 7), 56, 5), 'lagoon', (0, -.01, 0)); k.put(ball((w + foam, .06, d + foam), 56, 5), 'foamw', (0, -.01, 0))
def isle(k, w, h, seed, trees=130, palms=5, town=0, pal=('hill', 'hill2', 'hill3', 'jung', 'jung2'), lit=False, dep=.6):
    """숲으로 덮인 둥근 섬과 바닷가 마을"""
    g = np.random.default_rng(seed); shore(k, w * 1.07, w * dep * 1.05); lumps = [(0., 0., 1., 1.)] + [(g.uniform(-.62, .62), g.uniform(-.2, .15), g.uniform(.35, .72), g.uniform(.35, .6)) for _ in range(4)]
    def f(x, z):
        u, v = x / w, z / (w * dep); r = np.hypot(u, v); q = 0 * x
        for a, b, hh, s in lumps: q = np.maximum(q, hh * np.clip(1 - np.hypot((u - a) / (.75 * s + .1), (v - b) / (.85 * s + .1)) ** 2, 0, 1) ** .8)
        return h * q * (.86 + .28 * fbm2(x * .35, z * .35, seed)) + .75 * ss(1.0, .86, r) - .5 * (r > 1.02)
    def colr(y, ny, x, z): n = fbm2(x * .5, z * .5, seed + 3, 3)[:, None]; s = ss(1.05, .72, y)[:, None]; return (lin('#4db84c') * (1 - n) + lin('#8fd64f') * n) * (1 - s) + lin('#ffe2a0') * s
    terrain(k, w * 1.06, w * dep * 1.06, f, colr, 120, 70)
    for i in range(trees):
        a, r = g.uniform(0, TAU), np.sqrt(g.uniform(0, .72)); x, z = r * np.cos(a) * w, r * np.sin(a) * w * dep; y = float(f(np.array([x]), np.array([z]))[0])
        if y < 1.1: continue
        q = g.uniform(.55, 1.15) * (.6 + h * .05); k.put(blob((q, q * .9, q), .10, seed + i, 9, 6), pal[i % len(pal)], (x, y + q * .4, z))
    for i in range(palms): x = g.uniform(-.92, .92) * w; z = w * dep * math.sqrt(max(0, 1 - (x / w) ** 2)) * .84; k.push((x, .5, z)); palm(k, g.uniform(3.4, 5.4), g.uniform(-1.2, 1.2), i + seed); k.pop()
    for i in range(town):
        x = (-.66 + 1.32 * (i + .5) / town) * w + g.uniform(-.3, .3); z = w * dep * math.sqrt(max(0, 1 - (x / w) ** 2)) * (.80 if i % 2 else .52); y = max(.5, float(f(np.array([x]), np.array([z]))[0]) - .3); k.push((x, y, z), g.uniform(-14, 14)); (hotel if i % 4 == 2 else villa)(k, seed * 7 + i, lit); k.pop()
def windows(k, w, h, n, m, z, lit, g, y0=.8):
    for i in range(n):
        for j in range(m): on = lit and g.uniform() < .72; k.put(rbox((w / n * .52, h / m * .56, .10), .02), 'lit' if on else 'win', (-w / 2 + (i + .5) * w / n, y0 + (j + .5) * (h - .4) / m, z), gloss=.9)
def villa(k, seed, lit=False):
    g = np.random.default_rng(seed); w, h, d = g.uniform(2.5, 3.5), g.uniform(2.3, 5.2), 2.8; c = ['wall1', 'wall2', 'wall3', 'cream', 'peach', 'mintw', 'lemonw', 'pinkw', 'white'][int(g.integers(9))]; k.put(rbox((w, h, d), .06), c, (0, h / 2, 0)); r = ['roof', 'roof2', 'roof', 'roofb'][int(g.integers(4))]; m = max(1, int(h / 1.55))
    for i in range(2):
        for j in range(m): on = lit and g.uniform() < .75; x, y = (i - .5) * w * .48, .95 + j * (h - .5) / m; k.put(rbox((w * .27, .86, .10), .03), 'white', (x, y, d / 2 + .01)); k.put(rbox((w * .19, .64, .12), .02), 'lit' if on else 'win', (x, y, d / 2 + .03), gloss=.9)
    if g.uniform() < .5:                                              # 앞을 보는 박공 지붕
        with k.push((0, h, 0), 90): gable(k, d, w, 1.35, r, .26)
        k.put((np.array([(-w / 2, 0, d / 2), (w / 2, 0, d / 2), (0, 1.3, d / 2)]), np.array([(0, 1, 2)]), np.repeat([[0., 0, 1]], 3, 0)), c, (0, h, 0)); k.put(ball(.26, 10, 6), 'lit' if lit else 'white', (0, h + .45, d / 2 + .02), sc=(1, 1, .3))
    else:
        with k.push((0, h, 0)): gable(k, w, d, 1.2, r, .28)
        for s in (1, -1): v = np.array([(0, 0, d / 2), (0, 0, -d / 2), (0, 1.15, 0)]); k.put((v, np.array([(0, 1, 2)] if s > 0 else [(1, 0, 2)]), np.repeat([[s, 0, 0]], 3, 0).astype(float)), c, (s * w / 2, h, 0))
def hotel(k, seed, lit=False):
    """종탑이나 둥근 지붕이 있는 큰 집"""
    g = np.random.default_rng(seed); t = int(g.integers(3)); c = ['wall1', 'white', 'pinkw', 'wall3'][int(g.integers(4))]
    if t == 0:
        k.put(rbox((1.9, 8.2, 1.9), .06), c, (0, 4.1, 0)); k.put(rbox((2.3, .3, 2.3), .06), 'white', (0, 8.2, 0)); k.put(rbox((1.6, 1.7, 1.6), .06), c, (0, 9.1, 0)); k.put(lathe([(1.45, 0), (.9, .9), (0, 2.6)], 4, 80), 'roof', (0, 9.95, 0), r=(0, 45, 0)); k.put(cyl(.62, .62, .16, 20), 'lit' if lit else 'white', (0, 6.9, .96), (90, 0, 0)); k.put(rbox((.6, 1.0, .1), .05), 'lit' if lit else 'navy', (0, 9.1, .82))
        for j in range(3): k.put(rbox((.6, .9, .1), .05), 'lit' if lit else 'win', (0, 1.4 + 1.7 * j, .98), gloss=.9)
    elif t == 1:
        k.put(rbox((4.4, 4.2, 3.2), .08), c, (0, 2.1, 0)); windows(k, 4.4, 4.2, 4, 2, 1.62, lit, g); k.put(rbox((4.8, .3, 3.6), .08), 'white', (0, 4.2, 0)); k.put(cyl(1.5, 1.5, .9, 24), c, (0, 4.3, 0)); k.put(lathe([(1.7, 0), (1.62, .5), (1.2, 1.2), (.5, 1.7), (0, 1.8)], 24), 'roofb', (0, 5.2, 0)); k.put(cyl(.05, .03, .9, 6), 'yellow', (0, 7., 0))
    else:
        w, h = g.uniform(3.6, 4.4), g.uniform(5., 6.8); n = int(h / 1.6); k.put(rbox((w, h, 3.2), .10), c, (0, h / 2, 0)); windows(k, w, h, 4, n, 1.62, lit, g); [k.put(rbox((w + .24, .12, 3.6), .04), 'white', (0, .5 + i * h / n, .1)) for i in range(1, n)]; k.put(rbox((w + .4, .35, 3.6), .10), ['teal', 'orange', 'red', 'navy'][int(g.integers(4))], (0, h + .1, 0)); [k.put(cyl(.06, .02, 1.3, 6), 'white', (x, h + .2, 0)) for x in (-w * .3, w * .3)]; k.put(plate([(-w * .3, 0), (w * .3, 0), (w * .3, .55), (-w * .3, .55)], .1, .04), 'white', (0, h + .5, 1.5))
def balloon(k, a, b, s=1.):
    n = 16
    for i in range(n): v, t, m = lathe([(.0, 4.3), (.9, 4.15), (1.65, 3.5), (1.9, 2.6), (1.6, 1.7), (.95, .85), (.42, .3)], 3, 80, TAU / n); k.put((v, t, m), a if i % 2 else b, r=(0, 360 / n * i, 0), sc=s)
    k.put(rbox((.62, .46, .62), .08), 'plank2', (0, -.65 * s, 0), sc=s); [k.put(tube([(x * .28, -.45, z * .28), (x * .36, .32, z * .36)], .02, 4, False), 'brown', sc=s) for x in (1, -1) for z in (1, -1)]
def boat(k, c, s=1., lit=False):
    k.put(ball((2.0 * s, .05, .8 * s), 24, 5), 'foamw', (0, .06, 0)); k.put(plate([(-1.6, .5), (1.8, .62), (1.2, -.15), (-1.2, -.15)], .9, .12), 'white', (0, .2, 0), sc=s); k.put(cyl(.05, .04, 3.6, 6), 'plank2', (0, .5 * s, 0), sc=s); k.put(sheet(lambda u, v: (.10 + 1.7 * u * (1 - v), .9 + 2.9 * v, .25 * np.sin(u * 3) * (1 - v)), 6, 6, True), c, sc=s); k.put(sheet(lambda u, v: (-.10 - 1.1 * u * (1 - v), .9 + 2.4 * v, .2 * np.sin(u * 3) * (1 - v)), 6, 6, True), 'white', sc=s)
    if lit: k.put(ball(.14, 8, 6), 'lit', (0, 4.2 * s, 0), sc=s)
def lighthouse(k, lit=False):
    [k.put(cyl(1.0 - .11 * i, .89 - .11 * i, 1.7, 22, .02), 'red' if i % 2 else 'white', (0, 1.7 * i, 0)) for i in range(5)]; k.put(cyl(.85, .85, .25, 20), 'white', (0, 8.5, 0)); k.put(cyl(.42, .42, 1.0, 14), 'lit' if lit else 'yellow', (0, 8.7, 0)); k.put(lathe([(.72, 0), (.4, .5), (0, .75)], 16), 'red', (0, 9.7, 0))
def wheel(k, R=9., lit=False, n=16):
    """대관람차"""
    H = R + 2.2; c = 'litw' if lit else 'white'
    for z in (.7, -.7):
        k.put(torus(R, .16, 64, 6), c, (0, H, z), (90, 0, 0)); k.put(torus(R * .62, .09, 48, 5), c, (0, H, z), (90, 0, 0))
        for i in range(n): a = i / n * TAU; k.put(tube([(0, H, z), (R * np.cos(a), H + R * np.sin(a), z)], .05, 5, False), 'litb' if lit else 'steel')
        for s in (1, -1): k.put(tube([(0, H, z * 1.7), (s * R * .55, 0, z * 2.6)], .26, 8, False), 'red')
    k.put(cyl(.9, .9, 3.0, 20, .1), 'yellow', (0, H, -1.5), (90, 0, 0))
    for i in range(n): a = (i + .5) / n * TAU; x, y = R * np.cos(a), H + R * np.sin(a); k.put(lathe([(0, -1.5), (.55, -1.42), (.72, -1.0), (.70, -.45), (.45, 0), (0, .06)], 12), GAY[i % 8], (x, y, 0)); lit and k.put(ball(.22, 8, 5), ['lit', 'litp', 'litb'][i % 3], (x, y, .9))
def slidefar(k, seed):
    """멀리 보이는 물 미끄럼틀 탑"""
    g = np.random.default_rng(seed); H = 9 + 2 * seed; c = [('yellow', 'pink', 'teal'), ('red', 'teal', 'yellow'), ('purple', 'orange', 'pink')][seed % 3]
    for x in (1, -1):
        for z in (1, -1): k.put(cyl(.16, .16, H, 8), 'white', (x * 1.3, 0, z * 1.3))
    for j in range(3): k.put(rbox((3.2, .22, 3.2), .05), 'plank', (0, H * (j + 1) / 3, 0))
    k.put(lathe([(2.5, 0), (1.3, 1.1), (0, 2.4)], 16), c[0], (0, H + 1.6, 0)); [k.put(cyl(.10, .10, 1.8, 6), 'white', (x * 1.3, H, z * 1.3)) for x in (1, -1) for z in (1, -1)]
    for j, s in enumerate((1, -1)): P = [(s * (1.2 + 4.2 * t + 2.6 * np.sin(t * 11 + j)), H * (.98 - j * .3) * (1 - t) ** 1.1 + .6, 1.2 + 2.2 * np.cos(t * 11 + j) + 2. * t) for t in np.linspace(0, 1, 40)]; k.put(tube(P, .62, 9, False), c[1 + j])
def windmill(k, s=1., c='wall1', a=20, cap='red'):
    k.put(lathe([(0, 0), (1.55, 0), (1.45, .4), (1.05, 5.2), (1.12, 5.4), (0, 5.4)], 20), c, sc=s); k.put(lathe([(1.2, 0), (1.12, .5), (.62, 1.15), (0, 1.4)], 18), cap, (0, 5.4 * s, 0), sc=s); k.put(cyl(.24, .20, .9, 12), 'plank2', (0, 5.9 * s, .8 * s), (90, 0, 0), sc=s); k.put(rbox((.7, 1.5, .1), .05), 'plank2', (0, .75 * s, 1.5 * s), sc=s)
    for i in range(4):
        with k.push((0, 5.9 * s, 1.72 * s), R=rot(0, 0, a + 90 * i), sc=s): k.put(rbox((.13, 4.3, .10), .03), 'plank2', (0, 2.1, 0)); k.put(rbox((.95, 3.0, .05), .02), 'white', (.42, 2.7, 0)); [k.put(rbox((1.0, .06, .08), .02), 'plank2', (.42, 1.3 + j * .56, .02)) for j in range(6)]
def meadow(k, w, h, seed, d=.7):
    """부드러운 풀 언덕"""
    f = lambda x, z: h * np.clip(1 - np.hypot(x / w, z / (w * d)) ** 2, 0, 1) ** .7 * (.80 + .34 * fbm2(x * .06, z * .06, seed, 3)) - .3
    def colr(y, ny, x, z): n = fbm2(x * .16, z * .16, seed + 3, 4)[:, None]; b = (np.sin(z * 1.1 + 6 * fbm2(x * .05, z * .05, seed + 8, 2)) > .55)[:, None] * .22; return (lin('#54bd46') * (1 - n) + lin('#a8dc52') * n) * (1 - b) + lin('#c9ea6a') * b
    terrain(k, w * 1.02, w * d * 1.02, f, colr, 160, 80); return f
def falls(k, x, y, z, w, h):
    """산에서 떨어지는 폭포"""
    k.put(sheet(lambda u, v: (x + w * (u - .5) * (1 + .7 * v) + .12 * np.sin(v * 9 + u * 7), y - h * v, z + 1.6 * v ** .6 * h * .12 + .15 * np.sin(u * 11)), 9, 14), 'foamw'); [k.put(blob((w * .5, w * .22, w * .4), .12, i, 10, 6), 'foamw', (x + w * (i - 1) * .55, y - h, z + h * .22)) for i in range(3)]
# ── 하늘마다의 값 ── sun: 구름·섬을 비추는 해 방향, sc: 해 색, up/dn: 구름의 하늘빛·바닥빛, zen/mid/hor: 하늘 색(위→아래), sea: 바다 밑색
D = dict(
  morning=dict(sun=(-.62, .50, .30), sc=(1.75, 1.42, 1.08), up=(.26, .40, .66), dn=(.62, .48, .44), zen=(.035, .30, .86), mid=(.30, .74, 1.10), hor=(1.30, 1.08, .84), e=4.2, sea=(.02, .34, .42), glow=(.03, .42, .50)),
  noon=dict(sun=(-.42, .80, .30), sc=(1.62, 1.48, 1.28), up=(.20, .36, .68), dn=(.34, .50, .66), zen=(.010, .150, .74), mid=(.07, .46, 1.08), hor=(.62, .98, 1.18), e=4.4, sea=(.01, .32, .46), glow=(.02, .42, .56)),
  golden=dict(sun=(-.80, .34, -.12), sc=(2.5, 1.62, .78), up=(.26, .32, .60), dn=(.80, .46, .30), zen=(.020, .22, .78), mid=(.26, .60, .98), hor=(1.85, 1.12, .44), e=4.6, sea=(.04, .30, .36), glow=(.10, .34, .36)),
  windy=dict(sun=(-.45, .72, .40), sc=(1.60, 1.49, 1.32), up=(.22, .38, .66), dn=(.36, .52, .62), zen=(.018, .21, .80), mid=(.14, .58, 1.08), hor=(.78, 1.05, 1.14), e=4.4, sea=(.01, .34, .44), glow=(.02, .44, .54)),
  candy=dict(sun=(-.42, .74, .36), sc=(1.62, 1.26, 1.30), up=(.40, .34, .80), dn=(.92, .50, .74), zen=(.045, .20, .92), mid=(.26, .56, 1.24), hor=(1.42, .92, 1.20), e=4.3, sea=(.03, .36, .52), glow=(.06, .44, .62)),
  sunset=dict(sun=(.055, .115, -1.), sc=(2.6, 1.08, .40), up=(.34, .20, .50), dn=(.66, .25, .24), zen=(.055, .075, .36), mid=(.62, .26, .46), hor=(1.95, .80, .28), e=5.0, sea=(.10, .10, .22), glow=(.20, .10, .16), film=1.15),
  forest=dict(sun=(-.50, .66, .34), sc=(1.46, 1.40, 1.12), up=(.24, .42, .50), dn=(.44, .58, .50), zen=(.030, .30, .60), mid=(.22, .66, .82), hor=(.98, 1.18, .88), e=3.9, sea=(.02, .32, .32), glow=(.05, .42, .38)),
  night=dict(sun=(-.155, .19, -.97), sc=(.58, .66, 1.10), up=(.050, .050, .17), dn=(.15, .07, .22), zen=(.004, .010, .075), mid=(.018, .040, .215), hor=(.17, .15, .46), e=1.1, sea=(.010, .016, .06), glow=(.012, .02, .07)),
  arena=dict(sun=(.62, .22, -.76), sc=(.95, .42, .55), up=(.05, .08, .24), dn=(.18, .10, .24), zen=(.004, .016, .12), mid=(.012, .085, .33), hor=(.50, .20, .46), e=1.3, sea=(.010, .03, .08), glow=(.012, .04, .10)))
def base(W, H, o):
    """하늘 바탕색 + 얇은 새털구름"""
    y = Y1 - (np.arange(H) + .5) / H * (Y1 - Y0); lon = np.radians(-LON + (np.arange(W) + .5) / W * 2 * LON); z, m, h = [np.array(o[k], float) for k in ('zen', 'mid', 'hor')]; a = ss(-.04, .24, y)[:, None]; b = ss(.10, .85, y)[:, None]; c = h * (1 - a) + m * a; c = c * (1 - b) + z * b; img = np.repeat(c[:, None], W, 1); X, Y = np.meshgrid(lon, y); return img, X, Y
def stars(img, X, Y, seed=2, n=900, pw=1.):
    H, W = Y.shape; g = np.random.default_rng(seed); band = np.exp(-((Y - .16 - .55 * (X + .35)) / .13) ** 2) * (.35 + .9 * fbm2(X * 7, Y * 7, 5, 5)) ; img += (band * ss(.02, .16, Y))[..., None] * np.array([.055, .050, .125]) * pw
    for _ in range(n):
        x, y = g.uniform(0, W), g.uniform(0, H * .82); b = g.uniform() ** 5; r = (.55 + 1.5 * b) * W / 3072 * 1.35; c = np.array([[1, .95, .8], [.8, .9, 1.], [1, 1, 1]][int(g.integers(3))]) * (.30 + 2.6 * b) * pw * ss(.02, .14, Y1 - y / H * (Y1 - Y0)); i0, j0 = int(y), int(x); q = int(r * 4 + 2); s = np.s_[max(0, i0 - q):min(H, i0 + q + 1), max(0, j0 - q):min(W, j0 + q + 1)]; yy, xx = np.mgrid[s]; d2 = (yy + .5 - y) ** 2 + (xx + .5 - x) ** 2; img[s] += np.exp(-d2 / (2 * r * r))[..., None] * c
def cirrus(img, X, Y, amt, col, seed=4, st=(1.1, 5.5), ang=.35):
    """바람에 쓸린 얇은 구름: 높은 평면에 그린 무늬를 멀리서 본 모습"""
    q = np.maximum(Y + .03, .012); u, v = np.sin(X) / q, np.cos(X) / q; c, s = np.cos(ang), np.sin(ang); a, b = u * c - v * s, u * s + v * c; w = fbm2(a * .20, b * .20, seed + 9, 3); f = fbm2(a * st[0] * .32 + w * 2.4, b * st[1] * .20 + w * 1.4, seed, 5); g = fbm2(a * .12, b * .10, seed + 4, 3); k = ss(.50, .82, f + .55 * (g - .45)) * amt * ss(.03, .16, Y); img[:] = img * (1 - k[..., None]) + np.array(col) * k[..., None]
def disc(img, X, Y, az, y, r, col, halo, hp=6.): d = np.sqrt((X - np.radians(az)) ** 2 + (np.arcsin(np.clip(Y, -1, 1)) - np.arcsin(y)) ** 2); px = (2 * np.radians(LON)) / X.shape[1]; img += np.exp(-d * hp)[..., None] * np.array(halo); k = ss(r + px, r - px, d)[..., None]; img[:] = img * (1 - k) + np.array(col) * k; return d
def rainbow(img, X, Y, az, y0, r, amt):
    d = np.sqrt((X - np.radians(az)) ** 2 + (Y - y0) ** 2); w = .046; t = (d - r) / w; cs = np.array([[.55, .10, .95], [.15, .30, 1.0], [.05, .80, .95], [.15, .95, .30], [1., .95, .15], [1., .50, .08], [1., .12, .12]]); i = np.clip(t * 6, 0, 5.999); j = i.astype(int); f = (i - j)[..., None]; c = cs[j] * (1 - f) + cs[j + 1] * f; k = (ss(-.10, .10, t) * ss(1.10, .90, t) * amt * ss(-.02, .05, Y))[..., None]; img[:] = img * (1 - k * .55) + c * k; img += (ss(.0, -.9, t) * (d < r) * .07 * amt)[..., None]
# ── 섬과 마을 ──
# 월드 2 의 하늘: 빛과 구름은 바탕 하늘 그대로, 먼 풍경만 정글 산과 폭포로 바꾼다
JUNGLE = dict(jgold=('golden', 12, 21), jnoon=('noon', -14, 23), jsunset=('sunset', -7, 25), jnight=('night', 9, 27), jmorn=('morning', 8, 29), jcandy=('candy', -10, 31))
# 월드 4 의 하늘: 먼 풍경은 눈 덮인 뾰족한 산과 빙산, 밤과 노을에는 오로라가 뜬다
FROST = dict(fmorn=('morning', 6, 41), fnoon=('noon', -12, 43), fgold=('golden', 10, 45), fcandy=('candy', -8, 47), fsunset=('sunset', -6, 49), fnight=('night', 8, 51))
SNOWP = ('#e6f0fb', '#ffffff', '#6f8fb8', '#a9c4e4', '#ffffff')
THEME = {}                                                     # 월드 3·5·6 의 하늘: 이름 → (바탕, 주제, 방위, 씨앗)
for _p, _k, _s in (('c', 'coral', 60), ('s', 'city', 80), ('w', 'world', 100)):
    for _i, (_n, _b, _a) in enumerate((('morn', 'morning', 7), ('noon', 'noon', -11), ('gold', 'golden', 9), ('candy', 'candy', -8), ('sunset', 'sunset', -6), ('night', 'night', 8))): THEME[_p + _n] = (_b, _k, _a, _s + _i * 2)
def fireworks(img, X, Y, seed=5, amt=1.):
    """밤하늘에 터진 불꽃놀이"""
    g = np.random.default_rng(seed); A = np.arcsin(np.clip(Y, -1, 1))
    for i in range(9):
        az, el, R = np.radians(g.uniform(-52, 52)), g.uniform(.16, .46), g.uniform(.05, .095); c = np.array([[2.6, .7, .9], [2.4, 1.9, .5], [.6, 2.2, 1.5], [.8, 1.3, 2.8], [2.4, .9, 2.4], [2.6, 1.3, .5]][i % 6]) * amt; dx, dy = X - az, A - el; d = np.sqrt(dx * dx + dy * dy); an = np.arctan2(dy, dx); n = int(g.integers(14, 22)); sp = (.5 + .5 * np.cos(an * n + g.uniform(0, 6))) ** 10; r = d / R
        img += ((sp * ss(1.05, .95, r) * r ** 1.5 * .9 + np.exp(-((r - 1) / .07) ** 2) * (.5 + .5 * np.cos(an * n * 2)) ** 6 * 1.2 + np.exp(-r * 9) * .5)[..., None] * c); img += (np.exp(-d * 26) * .10)[..., None] * c
def aurora(img, X, Y, amt=1., seed=3):
    """하늘에 걸린 빛의 장막: 굽이치는 띠 몇 줄, 아래는 또렷하고 위로 길게 풀린다"""
    for i, (y0, amp, f, c, w) in enumerate(((.30, .060, 2.3, (.10, 1.00, .50), 1.), (.42, .075, 1.7, (.08, .85, .70), .8), (.55, .050, 2.9, (.55, .30, .95), .55))):
        base_ = y0 + amp * np.sin(X * f + i * 1.9 + seed) + amp * .5 * np.sin(X * f * 2.3 + i + seed * .7); d = Y - base_; ray = .22 + .78 * fbm2(X * 30 + i * 7, Y * .5, seed + i, 4) ** 1.3; k = ss(-.03, .02, d) * np.exp(-np.maximum(d, 0) / (.11 + .05 * i)) * ray * (.6 + .4 * fbm2(X * 2.2, Y * 2 + i, seed + 9, 3)) * ss(.03, .14, Y)
        img += (k * amt * w * 1.15)[..., None] * np.array(c)
def place_set(name, jungle=None, frost=None, theme=None):
    k = Kit(); night = name in ('night', 'arena')
    def isl(d, r, w, h, sd, **o): at(k, d, r); isle(k, w, h, sd, **o); k.pop()
    def sail(L):
        for d, r, c in L: at(k, d, r, -.05); boat(k, c, 1., night); k.pop()
    def fly(L):
        for d, r, y, a, b, s in L: at(k, d, r, y); balloon(k, a, b, s); k.pop()
    if theme:
        kind, az, sd = theme; g = np.random.default_rng(sd)
        if kind == 'coral':                                            # 산호 바다: 야자 모래섬, 바위 문, 등대, 돛단배
            at(k, az + 26, 320); mountain(k, 56, 34, sd, .95, False); k.pop()
            for i, (d, r, w) in enumerate(((az - 30, 120, 20), (az + 34, 112, 18), (az - 58, 100, 13), (az + 60, 104, 14), (az - 8, 160, 16), (az + 12, 96, 9), (az - 44, 150, 12))): isl(d, r, w, 3.4 + (i % 3), sd + i, trees=26, palms=14, town=3 if i < 2 else 0, lit=night, dep=.45)
            at(k, az + 12, 96); k.push((0, 2.6, 1.)); lighthouse(k, night); k.pop(); k.pop()
            for i in range(9):                                         # 바다에 솟은 바위와 바위 문
                d, r = g.uniform(-60, 60), g.uniform(70, 170); q = g.uniform(3., 6.5); at(k, d, r, -.4); k.put(blob((q * .55, q * 1.5, q * .55), .22, sd + i, 12, 9, 2.2), 'pinkw', (0, q * .9, 0)); k.put(blob((q * .7, q * .4, q * .7), .2, sd + i + 30, 10, 6), 'jung', (0, q * 2.25, 0))
                if i % 3 == 0: k.put(blob((q * .5, q * 1.3, q * .5), .22, sd + i + 60, 12, 9, 2.2), 'pinkw', (q * 1.7, q * .8, 0)); k.put(blob((q * 1.5, q * .34, q * .6), .18, sd + i + 90, 12, 6), 'pinkw', (q * .85, q * 2.0, 0)); k.put(blob((q * 1.3, q * .3, q * .6), .2, sd + i + 95, 10, 6), 'jung2', (q * .85, q * 2.35, 0))
                k.pop()
            sail([(az - 22, 62, 'red'), (az + 5, 74, 'yellow'), (az + 24, 60, 'teal'), (az - 46, 68, 'pink'), (az + 44, 72, 'orange'), (az - 4, 110, 'white')])
        elif kind == 'city':                                           # 가라앉은 도시: 물 위로 솟은 옛 기둥·문·둥근 지붕
            at(k, az - 30, 330); mountain(k, 60, 40, sd, .9, False); k.pop(); isl(az + 50, 125, 20, 7, sd + 1, trees=160, palms=4, lit=night); isl(az - 56, 118, 17, 6, sd + 2, trees=140, palms=4, lit=night)
            def col(x, h, r=.8, m='white'): k.put(cyl(r, r * .9, h, 14, .03), m, (x, -1, 0)); k.put(rbox((r * 2.7, r * .5, r * 2.7), .05), m, (x, h - 1 + r * .25, 0)); k.put(rbox((r * 2.5, r * .4, r * 2.5), .05), m, (x, .1, 0))
            for i in range(15):
                d, r = az + g.uniform(-62, 62), g.uniform(64, 175); t = i % 5; q = g.uniform(1., 1.6) * (1 + (r > 120) * .5); m = ['white', 'wall1', 'wall3'][i % 3]; at(k, d, r, 0)
                if t == 0: [col(x * q, (9 + 2 * j) * q, .8 * q, m) for j, x in enumerate((-3.2, 3.2))]; k.put(rbox((9.4 * q, 1.3 * q, 2.4 * q), .08), m, (0, 10.2 * q, 0)); k.put(blob((3 * q, .7 * q, 1.4 * q), .25, sd + i, 10, 6), 'jung', (-1.5 * q, 11 * q, 0))
                elif t == 1: [col(x * q, h * q, .7 * q, m) for x, h in ((-4, 8), (-1.3, 11), (1.4, 5.5), (4.1, 9.5))]
                elif t == 2: k.put(cyl(3.2 * q, 3.0 * q, 6 * q, 22, .03), m, (0, -1, 0)); k.put(ball((3.3 * q, 2.7 * q, 3.3 * q), 22, 10), 'teal', (0, 5 * q, 0)); k.put(cyl(.25 * q, .05 * q, 2.6 * q, 8), 'yellow', (0, 7.5 * q, 0)); [k.put(rbox((.9 * q, 1.5 * q, .12), .05), 'lit' if night else 'win', (x * q, 2.6 * q, 3.1 * q), gloss=.9) for x in (-1.5, 0, 1.5)]
                elif t == 3: k.put(rbox((3.4 * q, 13 * q, 3.4 * q), .08), m, (0, 5.5 * q, 0)); k.put(rbox((4.0 * q, .5 * q, 4.0 * q), .06), 'white', (0, 12 * q, 0)); k.put(lathe([(2.1 * q, 0), (1.5 * q, 1.6 * q), (.1, 3.4 * q)], 16, 60), 'teal', (0, 12.2 * q, 0)); [k.put(rbox((.8 * q, 1.3 * q, .12), .05), 'lit' if night else 'win', (0, (2.5 + 3 * j) * q, 1.72 * q), gloss=.9) for j in range(3)]; k.put(blob((2.2 * q, 1.2 * q, 1.2 * q), .3, sd + i, 10, 6), 'jung2', (1.6 * q, 3 * q, 1.2 * q))
                else: [col(x * q, 4.5 * q, .6 * q, m) for x in (-3, 0, 3)]; k.put(blob((2. * q, 1.1 * q, 1.5 * q), .3, sd + i, 10, 6), 'hill3', (5.5 * q, .3, 0))
                k.pop()
            sail([(az - 18, 60, 'white'), (az + 20, 66, 'orange'), (az + 42, 70, 'teal')])
        else:                                                          # 세계 대회: 큰 도시, 대관람차, 열기구
            for d, r, w, s_, n in ((az - 30, 140, 36, 1, 16), (az + 30, 140, 36, 2, 16), (az, 185, 46, 3, 18), (az + 57, 120, 22, 4, 9), (az - 58, 120, 22, 5, 9)): isl(d, r, w, 4, sd + s_, trees=70, palms=5, town=n, lit=night, dep=.4)
            for i, (d, r) in enumerate(((az - 24, 132), (az - 14, 176), (az + 6, 178), (az + 22, 132), (az + 36, 134), (az - 38, 134))): at(k, d, r, 3.2); k.push((0, 0, 0), 0, 1.5 + .3 * (i % 3)); hotel(k, sd + 20 + i, night); k.pop(); k.pop()
            at(k, az - 6, 150); wheel(k, 15, night); k.pop(); at(k, az + 46, 320); mountain(k, 60, 42, sd, .8, False); k.pop()
            fly([(az + d, r, y, a, b, 1.6) for d, r, y, a, b in ((-20, 84, 22, 'red', 'yellow'), (-38, 96, 34, 'teal', 'white'), (-5, 100, 40, 'purple', 'pink'), (14, 86, 26, 'orange', 'cream'), (30, 100, 36, 'pink', 'white'), (46, 92, 24, 'teal', 'yellow'), (-52, 90, 26, 'orange', 'white'), (6, 120, 54, 'red', 'white'))]); sail([(az - 12, 62, 'red'), (az + 18, 66, 'yellow'), (az + 40, 70, 'pink'), (az - 40, 66, 'teal')])
    elif frost:
        az, sd = frost
        for d, r, R_, H_, s_, sh in ((az, 230, 70, 74, 0, 1.0), (az - 44, 300, 64, 52, 1, .95), (az + 40, 280, 60, 58, 2, .95), (az - 78, 330, 60, 44, 3, .9), (az + 76, 340, 60, 40, 4, .9)): at(k, d, r); mountain(k, R_, H_, sd + s_, .16, False, SNOWP, sh, 0); k.pop()
        g = np.random.default_rng(sd)
        for i in range(16):                                            # 떠다니는 빙산
            d, r = g.uniform(-58, 58), g.uniform(60, 150); q = g.uniform(2.2, 5.5) * (1 + (r > 110)); at(k, d, r, -.3); k.put(blob((q * 1.3, q, q), .30, sd + i, 12, 8, 2.6), ['foamw', 'white'][i % 2], (0, q * .30, 0)); k.put(blob((q * .7, q * 1.5, q * .7), .34, sd + i + 50, 10, 8, 2.4), 'foamw', (q * .3, q * .7, 0)); k.pop()
        sail([(az - 20, 66, 'red'), (az + 16, 74, 'yellow')])
    elif jungle:
        az, sd = jungle; at(k, az, 215); mountain(k, 68, 62, sd, 1.4, False, ('#1c8a45', '#5cb83e', '#5d7f58', '#93a877', '#ffffff'), .92, 700, ((.10, .62, 2.6), (-.24, .40, 1.7), (.36, .34, 1.4))); k.pop(); at(k, az - 46, 330); mountain(k, 60, 40, sd + 1, 1.4, False, ('#1c8a45', '#5cb83e', '#5d7f58', '#93a877', '#ffffff'), .9, 300); k.pop()
        for d, r, w, h, s_ in ((-34, 120, 27, 15, 61), (33, 125, 29, 17, 62), (-56, 100, 18, 12, 63), (55, 105, 20, 13, 64), (az - 17, 150, 17, 8, 65), (az + 18, 150, 16, 7, 66)): isl(d, r, w, h, s_ + sd, trees=330, palms=6, town=2 if night and d in (-34, 33) else 0, lit=night, pal=('jung', 'jung2', 'hill2', 'hill', 'hill3'))
    elif name == 'morning':
        at(k, 3, 250); mountain(k, 62, 56, 4, .66); k.pop(); isl(-34, 120, 21, 8, 2, town=6); isl(30, 105, 15, 6, 4, palms=7); isl(-54, 95, 11, 5, 7); isl(54, 120, 20, 8, 5, town=4); isl(-9, 150, 13, 4, 12, town=4, trees=60); fly([(-15, 80, 25, 'red', 'yellow', 1.5), (20, 90, 34, 'teal', 'white', 1.6)]); sail([(-22, 70, 'orange'), (14, 62, 'yellow'), (44, 70, 'teal'), (-46, 64, 'pink')])
    elif name == 'noon':
        at(k, -8, 120); isle(k, 12, 5, 21, trees=70, palms=5); k.push((1.5, 4.0, 2.)); lighthouse(k); k.pop(); k.pop(); isl(15, 135, 24, 11, 22, trees=220, town=7); isl(-38, 125, 25, 10, 23, town=6); isl(46, 105, 16, 7, 24, palms=8); at(k, 30, 320); mountain(k, 50, 40, 9, .80, False); k.pop(); at(k, -24, 330); mountain(k, 44, 30, 14, .9, False); k.pop(); sail([(-20, 60, 'red'), (3, 78, 'orange'), (24, 58, 'teal'), (-44, 66, 'yellow'), (38, 74, 'pink')])
    elif name == 'golden':
        isl(-2, 150, 34, 6, 31, trees=120, town=11, dep=.4); at(k, 7, 142); wheel(k, 13); k.pop(); isl(-36, 120, 22, 8, 32, town=7); isl(38, 118, 23, 9, 33, town=7); at(k, -22, 300); mountain(k, 58, 40, 6, .84, False); k.pop(); fly([(-11, 80, 24, 'orange', 'cream', 1.6), (-26, 95, 36, 'red', 'yellow', 1.6), (22, 85, 28, 'purple', 'pink', 1.6), (33, 110, 42, 'teal', 'yellow', 1.7), (-44, 90, 26, 'pink', 'white', 1.5)]); sail([(20, 60, 'red'), (-18, 66, 'purple'), (48, 66, 'orange')])
    elif name == 'windy':
        for d, r, w, h, sd, n in ((-2, 170, 44, 13, 41, 4), (-40, 130, 34, 12, 42, 3), (36, 140, 38, 13, 43, 3), (12, 260, 70, 26, 44, 0), (-22, 280, 66, 24, 45, 0)):
            at(k, d, r); f = meadow(k, w, h, sd); g = np.random.default_rng(sd)
            for i in range(n): x = (-.62 + 1.24 * (i + .5) / max(n, 1)) * w; z = w * .16; k.push((x, float(f(np.array([x]), np.array([z]))[0]) - .2, z), g.uniform(-22, 22)); windmill(k, 1.35 + .35 * (i % 2), ['wall1', 'white', 'wall3'][i % 3], 12 + 26 * i, ['red', 'navy', 'orange', 'teal'][(i + sd) % 4]); k.pop()
            for i in range(46): a, q = g.uniform(0, TAU), np.sqrt(g.uniform(0, .8)); x, z = q * np.cos(a) * w, abs(q * np.sin(a)) * w * .6; s = g.uniform(.8, 1.7); k.put(blob((s, s * .85, s), .08, i, 9, 6), ['hill2', 'jung2', 'hill'][i % 3], (x, float(f(np.array([x]), np.array([z]))[0]) + s * .3, z))
            k.pop()
    elif name == 'candy':
        isl(-3, 150, 34, 5, 91, trees=90, town=5, dep=.4); at(k, 8, 142); wheel(k, 13); k.pop()
        for d, r, sd in ((-11, 142, 1), (1, 146, 2)): at(k, d, r, 1.); slidefar(k, sd); k.pop()
        isl(-38, 122, 23, 8, 92, town=7); isl(38, 120, 24, 9, 93, town=6); at(k, 40, 112, 3.); slidefar(k, 3); k.pop(); at(k, -22, 320); mountain(k, 60, 44, 11, .72, True, ('#4fb36a', '#9ad85c', '#9a7fd0', '#d0b4f2', '#fff4fb')); k.pop(); fly([(-19, 92, 17, 'pink', 'white', 1.5), (17, 100, 25, 'teal', 'yellow', 1.5), (-32, 90, 30, 'purple', 'cream', 1.6), (34, 95, 33, 'orange', 'white', 1.6)]); sail([(-7, 70, 'pink'), (15, 62, 'yellow'), (-28, 66, 'teal'), (46, 68, 'orange')])
    elif name == 'sunset':
        isl(-14, 135, 22, 8, 51, trees=150, palms=9); isl(-42, 110, 18, 7, 52, palms=9, town=4, lit=True); at(k, 27, 120); isle(k, 15, 5, 53, trees=80, palms=6); k.push((-3., 4.2, 2.)); lighthouse(k, True); k.pop(); k.pop(); isl(48, 115, 19, 8, 54, palms=8); at(k, -27, 330); mountain(k, 62, 36, 3, .95, False); k.pop(); at(k, 38, 340); mountain(k, 56, 28, 8, .95, False); k.pop(); sail([(4, 74, 'white'), (17, 92, 'orange'), (-28, 70, 'red')])
    elif name == 'forest':
        at(k, 1, 215); mountain(k, 68, 64, 17, 1.4, False, ('#1c8a45', '#5cb83e', '#5d7f58', '#93a877', '#ffffff'), .92, 700, ((.10, .62, 2.6), (-.24, .40, 1.7), (.36, .34, 1.4))); k.pop()
        for d, r, w, h, sd in ((-34, 120, 27, 15, 61), (33, 125, 29, 17, 62), (-56, 100, 18, 12, 63), (55, 105, 20, 13, 64), (-15, 150, 17, 8, 65), (17, 150, 16, 7, 66)): isl(d, r, w, h, sd, trees=330, palms=6, pal=('jung', 'jung2', 'hill2', 'hill', 'hill3'))
    elif name == 'night':
        isl(-3, 150, 36, 6, 71, trees=120, town=13, lit=True, dep=.4); at(k, 9, 140); wheel(k, 13, True); k.pop(); isl(-36, 125, 25, 9, 72, town=9, lit=True); isl(38, 122, 25, 10, 73, town=9, lit=True); at(k, -23, 310); mountain(k, 62, 46, 4, .74); k.pop(); at(k, -52, 105); isle(k, 12, 5, 74); k.push((1.5, 4.2, 2.)); lighthouse(k, True); k.pop(); k.pop(); sail([(18, 66, 'orange'), (-16, 70, 'yellow'), (44, 70, 'pink'), (-44, 72, 'white')])
    elif name == 'arena':
        for d, r, w, sd, n in ((-30, 140, 34, 81, 14), (28, 140, 34, 82, 14), (-2, 190, 44, 83, 16), (55, 120, 22, 84, 8), (-56, 120, 22, 85, 8)): isl(d, r, w, 4, sd, trees=60, palms=4, town=n, lit=True, dep=.4)
        at(k, -14, 180); wheel(k, 15, True); k.pop(); at(k, 18, 340); mountain(k, 66, 44, 6, .8, False); k.pop()
    return k.done()
SHAPES = dict(   # 구름 자리: (종류, 방위, 거리, 바닥 높이, 크기, 씨앗, 너비, 키)
  morning=[('t', -31, 430, -2, 30, 3, 3.4, 2.6), ('t', 27, 430, -4, 33, 8, 3.6, 2.9), ('t', 56, 420, -2, 30, 12, 3.2, 2.2), ('t', -57, 420, -2, 29, 14, 3.2, 2.4), ('h', -6, 300, 86, 16, 21, 2.8, .8), ('h', 21, 260, 98, 13, 22, 2.2, .7), ('h', -36, 270, 96, 15, 23, 2.6, .8), ('h', 47, 280, 84, 16, 24, 2.4, .8)],
  noon=[('t', -17, 430, -3, 35, 5, 3.6, 3.5), ('t', 19, 430, -4, 37, 6, 3.7, 2.7), ('t', 50, 420, -3, 33, 11, 3.5, 3.2), ('t', -51, 420, -3, 34, 13, 3.4, 2.8), ('h', 2, 300, 82, 16, 31, 2.7, .9), ('h', 33, 260, 104, 13, 32, 2.3, .8), ('h', -35, 260, 98, 14, 33, 2.4, .8)],
  golden=[('t', -24, 430, -3, 34, 15, 3.7, 2.7), ('t', 25, 430, -3, 35, 16, 3.5, 3.1), ('t', 55, 420, -3, 31, 17, 3.4, 2.4), ('t', -55, 420, -3, 31, 18, 3.4, 2.6), ('h', 4, 300, 66, 18, 41, 3.0, .7), ('h', -9, 280, 104, 14, 42, 2.6, .6), ('h', 36, 260, 100, 14, 43, 2.4, .7), ('h', -40, 260, 94, 15, 44, 2.6, .7)],
  windy=[('h', -20, 340, 34, 24, 51, 3.2, 1.0), ('h', 14, 330, 52, 21, 52, 2.9, .9), ('h', 42, 330, 30, 25, 53, 3.1, 1.0), ('h', -50, 330, 44, 22, 54, 2.9, .9), ('h', -3, 280, 92, 15, 55, 2.6, .8), ('h', 28, 260, 104, 13, 56, 2.4, .7), ('h', -34, 260, 100, 14, 57, 2.5, .7), ('h', 3, 420, 8, 24, 58, 3.4, .8)],
  candy=[('t', -18, 430, -3, 33, 65, 3.4, 2.5), ('t', 20, 430, -4, 34, 66, 3.6, 2.9), ('t', 52, 420, -3, 32, 67, 3.5, 2.6), ('t', -53, 420, -3, 32, 68, 3.4, 2.8), ('h', 3, 300, 74, 17, 101, 2.8, .9), ('h', -30, 260, 92, 15, 102, 2.6, .8), ('h', 32, 260, 100, 14, 103, 2.4, .8)],
  sunset=[('t', -27, 430, -3, 34, 25, 3.7, 3.0), ('t', 39, 430, -3, 35, 26, 3.5, 3.1), ('h', 11, 330, 78, 19, 61, 3.2, .7), ('h', -8, 300, 104, 14, 62, 2.8, .6), ('h', 30, 280, 112, 12, 63, 2.4, .6), ('t', -56, 420, -3, 30, 27, 3.2, 2.4), ('h', -20, 420, 58, 17, 64, 3.0, .5)],
  forest=[('t', -28, 430, 0, 36, 35, 3.8, 3.0), ('t', 32, 430, 0, 36, 36, 3.8, 2.6), ('h', -4, 330, 98, 20, 71, 3.4, .8), ('h', 26, 300, 98, 16, 72, 3.0, .7), ('t', 57, 420, 0, 30, 37, 3.2, 2.4), ('t', -57, 420, 0, 30, 38, 3.2, 2.6), ('h', -30, 280, 104, 15, 73, 2.8, .7)],
  night=[('t', -30, 430, -3, 33, 45, 3.7, 2.4), ('t', 29, 430, -3, 34, 46, 3.6, 2.7), ('h', 5, 330, 66, 17, 81, 3.2, .6), ('t', 56, 420, -3, 30, 47, 3.3, 2.3), ('t', -57, 420, -3, 30, 48, 3.3, 2.2), ('h', 20, 280, 102, 12, 82, 2.6, .6)],
  arena=[('t', -34, 430, -3, 32, 55, 3.7, 2.2), ('t', 31, 430, -3, 33, 56, 3.7, 2.4), ('h', 0, 330, 72, 17, 91, 3.4, .5), ('h', -22, 300, 98, 13, 92, 2.8, .5), ('t', 57, 420, -3, 29, 57, 3.2, 2.0), ('t', -57, 420, -3, 29, 58, 3.2, 2.0)])
def air(name, W, H, only=None):
    """구름까지 그린 하늘(밝기는 선형 HDR)"""
    o = D[name]; img, X, Y = base(W, H, o); V = CL.noise(); sun = np.array(o['sun'], float); sun /= np.linalg.norm(sun); vec = lambda q: np.array(o[q], float); al = np.zeros((H, W))
    if name in ('night', 'arena'): stars(img, X, Y, 2, 1100 if name == 'night' else 420, 1. if name == 'night' else .55)
    if name == 'windy': cirrus(img, X, Y, .85, (1.35, 1.42, 1.50), 4)
    if name in ('noon', 'morning'): cirrus(img, X, Y, .30, (1.25, 1.32, 1.42), 6, (1.4, 4.), -.3)
    if name == 'sunset': cirrus(img, X, Y, .80, (1.9, .72, .50), 8, (1.0, 6.), .15); disc(img, X, Y, 3.2, .115, .040, (4., 2.7, 1.2), (1.5, .62, .18), 5.)
    if name == 'golden': cirrus(img, X, Y, .55, (1.9, 1.25, .75), 11, (1.1, 5.), .2)
    if name == 'night': disc(img, X, Y, -9., .185, .056, (1.75, 1.70, 1.42), (.20, .27, .62), 6.)
    g = lambda s: np.random.default_rng(s)
    for t, az, dist, y, s, sd, w, h in SHAPES[name]:
        B = CL.place((CL.tower(g(sd), w, h, 7) if t == 't' else CL.heap(g(sd), w, h)), az, dist, y + (s * .10 if t == 't' else 4), s); CL.march(W, H, np.radians(-LON), np.radians(LON), Y0, Y1, B, float(s), float(y), V, sun, vec('sc'), vec('up'), vec('dn'), 16., .10, .72, -.15, .55 if sun[2] < 0 else .35, img, al, 1.2)
    if name == 'forest': rainbow(img, X, Y, 1., -.05, .285, .66)
    if name == 'night':                                              # 달의 얼룩
        d = np.sqrt((X - np.radians(-9.)) ** 2 + (np.arcsin(Y) - np.arcsin(.185)) ** 2); k = ss(.056, .052, d) * (1 - al); n = fbm2(X * 46, Y * 46, 77, 4); img *= (1 - k * .34 * ss(.44, .60, n))[..., None]
    return img, X, Y
def world(img, o):
    """띠 그림을 한 바퀴로 이어 Cycles 의 하늘빛으로 쓴다"""
    w, h = 2048, 1024; u, v = np.meshgrid((np.arange(w) + .5) / w, (np.arange(h) + .5) / h); lon = np.degrees((u - .25) * TAU); q = ((lon + LON) / (2 * LON)) % 2; q = np.where(q > 1, 2 - q, q); y = np.sin((v - .5) * np.pi); H, W = img.shape[:2]; j = np.clip((q * W).astype(int), 0, W - 1); i = np.clip(((Y1 - y) / (Y1 - Y0) * H).astype(int), 0, H - 1); c = img[i, j]; top = np.array(o['zen'], float); k = ss(Y1 - .12, .9, y)[..., None]; c = c * (1 - k) + top * k; c = np.where((y < 0)[..., None], np.array(o['sea']) * 1.3, c)
    b = bpy.data.images.new('env', w, h, float_buffer=True); b.colorspace_settings.name = 'Non-Color'; b.pixels.foreach_set(np.concatenate([c, np.ones((h, w, 1))], 2).astype(np.float32).ravel()); b.update(); t = bpy.context.scene.world.node_tree; e = t.nodes.new('ShaderNodeTexEnvironment'); e.image = b; t.links.new(e.outputs[0], t.nodes['Background'].inputs[0]); return b
def misty(m, col, d0, d1, top):
    """멀수록 하늘빛에 잠기게"""
    t = m.node_tree; out = next(n for n in t.nodes if n.type == 'OUTPUT_MATERIAL'); src = out.inputs[0].links[0].from_socket; g = t.nodes.new('ShaderNodeNewGeometry'); L = t.nodes.new('ShaderNodeVectorMath'); L.operation = 'LENGTH'; r = t.nodes.new('ShaderNodeMapRange'); r.inputs[1].default_value, r.inputs[2].default_value, r.inputs[3].default_value, r.inputs[4].default_value = d0, d1, 0., top; e = t.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value = (*col, 1); x = t.nodes.new('ShaderNodeMixShader'); t.links.new(g.outputs['Position'], L.inputs[0]); t.links.new(L.outputs['Value'], r.inputs[0]); t.links.new(r.outputs[0], x.inputs[0]); t.links.new(src, x.inputs[1]); t.links.new(e.outputs[0], x.inputs[2]); t.links.new(x.outputs[0], out.inputs[0]); return m
def sea(o, fog):
    m = studio.mat('sea', .09, color=o['sea'], emit=1.); t = m.node_tree; b = t.nodes['Principled BSDF']; b.inputs['Emission Color'].default_value = (*o['glow'], 1); b.inputs['Emission Strength'].default_value = .55; g = t.nodes.new('ShaderNodeNewGeometry'); f = None
    for sc, st in ((.40, .16), (1.7, .06)):
        mp = t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (sc, sc, sc); n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1.; n.inputs['Detail'].default_value = 2.; u = t.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = 1.; u.inputs['Distance'].default_value = st; t.links.new(g.outputs['Position'], mp.inputs['Vector']); t.links.new(mp.outputs['Vector'], n.inputs['Vector']); t.links.new(n.outputs[0], u.inputs['Height'])
        if f: t.links.new(f.outputs['Normal'], u.inputs['Normal'])
        f = u
    t.links.new(f.outputs['Normal'], b.inputs['Normal']); e = 4000.; studio.add('sea', [(-e, 0, -e), (e, 0, -e), (e, 0, e), (-e, 0, e)], [(0, 2, 1), (0, 3, 2)], None, None, misty(m, fog, 260, 1800, .85))
def beams(img, X, Y):
    """경기장에서 하늘로 쏘아 올린 조명 줄기"""
    for az, a, c in ((-24, -.34, (.35, .75, 1.)), (-9, .22, (1., .45, .75)), (13, -.20, (.45, .8, 1.)), (27, .36, (1., .75, .35)), (-46, .3, (.8, .5, 1.)), (48, -.3, (.4, .9, .9))): t = np.maximum(Y + .01, 0); d = (X - np.radians(az)) - a * t; w = .008 + .055 * t; img += (np.exp(-(d / w) ** 2) * np.exp(-t * 3.4) * ss(-.01, .03, Y))[..., None] * np.array(c) * .62
def make(name, W=3072, H=1024, spp=64):
    out, jg, fr = name, None, None
    if name in JUNGLE: name, *jg = JUNGLE[name]
    if name in FROST: name, *fr = FROST[name]
    th = None
    if name in THEME: name, *th = THEME[name]
    t0 = time.time(); o = D[name]; img, X, Y = air(name, W, H); fr and name in ('night', 'sunset') and aurora(img, X, Y, 1. if name == 'night' else .55, fr[1]); th and th[0] == 'world' and name in ('night', 'sunset') and fireworks(img, X, Y, th[2], 1. if name == 'night' else .6); th and th[0] == 'coral' and name == 'morning' and rainbow(img, X, Y, th[1] - 20., -.05, .30, .6); print(name, '구름', round(time.time() - t0), '초', flush=True); lat = np.degrees(np.arcsin((Y0, Y1))); RW, RH = W, int(W * (lat[1] - lat[0]) / (2 * LON)); s = studio.reset(RW, RH, spp, (1, 1, 1), 1., True); s.view_settings.view_transform = 'Raw'; s.render.image_settings.file_format = 'OPEN_EXR'; s.render.image_settings.color_depth = '16'; s.cycles.max_bounces = 4; world(img, o); hz = img[int(H * (Y1 - .02) / (Y1 - Y0))].mean(0)
    V, T, N, C, G, L, S_ = place_set(name, jg, fr, th); lit = L[T[:, 0]] == 11; m = misty(studio.mat('m', .85), hz, 100, 520, .62); studio.add('o', V, T[~lit], N, C, m)
    if lit.any(): e = studio.mat('e', .9, emit=1.); b = e.node_tree.nodes['Principled BSDF']; a = next(n for n in e.node_tree.nodes if n.type == 'VERTEX_COLOR'); e.node_tree.links.new(a.outputs['Color'], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 3.4 if name in ('night', 'arena') else 2.; studio.add('e', V, T[lit], N, C, e)
    sea(o, hz); l = studio.sun((0, 0, 0), o['e'], 2.2 if o['sun'][2] > 0 else 1.2, tuple(np.array(o['sc']) / max(o['sc']))); from mathutils import Vector; l.rotation_euler = Vector(studio.Y2Z @ np.array(o['sun'], float)).to_track_quat('Z', 'Y').to_euler(); c = studio.cam((0, 0, 1.2), (0, 10, 1.2)); q = c.data; q.type = 'PANO'; q.panorama_type = 'EQUIRECTANGULAR'; q.latitude_min, q.latitude_max, q.longitude_min, q.longitude_max = [math.radians(a) for a in (lat[0], lat[1], -LON, LON)]; q.clip_end = 6000; p = f'/tmp/sky_{name}.exr'; studio.shot(p)
    im = bpy.data.images.load(p); im.colorspace_settings.name = 'Non-Color'; a = np.zeros(im.size[0] * im.size[1] * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(im.size[1], im.size[0], 4); os.remove(p); y = (np.arange(H) + .5) / H * (Y1 - Y0) + Y0; r = np.clip((np.degrees(np.arcsin(y)) - lat[0]) / (lat[1] - lat[0]) * a.shape[0] - .5, 0, a.shape[0] - 1.001); i = r.astype(int); f = (r - i)[:, None, None]; b = (a[i] * (1 - f) + a[i + 1] * f)[::-1]
    if name == 'arena': beams(img, X, Y)
    img = img * (1 - b[..., 3:]) + b[..., :3]; e = np.clip(img * o.get('film', 1.) / SC, 0, 1) ** (1 / 2.2); e = np.clip(e + (np.random.default_rng(1).random(e.shape) - .5) / 255, 0, 1); d = os.environ.get('SKY_OUT', OUT); f = f'{d}/sky_{out}.webp'; Image.fromarray((e * 255 + .5).astype(np.uint8)).save(f, quality=86, method=6); print(out, os.path.getsize(f) // 1024, 'KB', len(T), '삼각형', round(time.time() - t0), '초', flush=True)
# ── 바닷속: 하늘 대신 깊은 바다가 보인다(불 켜진 해저 도시, 고래, 물고기 떼, 빛줄기) ──
def deep(W=3072, H=1024, spp=48):
    import props6 as Q; t0 = time.time(); g = np.random.default_rng(7); k = Kit(); lat = np.degrees(np.arcsin((Y0, Y1))); y = Y1 - (np.arange(H) + .5) / H * (Y1 - Y0); lon = np.radians(-LON + (np.arange(W) + .5) / W * 2 * LON); X, Y = np.meshgrid(lon, y)
    a, b, c = ss(-.10, .10, Y)[..., None], ss(.02, .56, Y)[..., None], ss(.30, .58, Y)[..., None]; img = np.array([.004, .10, .27]) * (1 - a) + np.array([.022, .33, .66]) * a; img = img * (1 - b) + np.array([.10, .74, 1.12]) * b; img = img * (1 - c * .5) + np.array([.55, 1.25, 1.40]) * c * .5
    img *= (.93 + .16 * fbm2(X * 3.2, Y * 6, 3, 4))[..., None]; q = np.maximum(.72 - Y, .05); u, v = np.sin(X) / q * 2.2, np.cos(X) / q * 2.2; n = fbm2(u * 2.6 + 1.4 * fbm2(u, v, 8, 3), v * 2.6, 6, 4, True); img += (ss(.72, .90, n) * ss(.26, .56, Y))[..., None] * np.array([.35, .55, .55])   # 물낯에서 어른거리는 빛
    for az, tl, w, e in ((-48, .16, .030, .30), (-33, .10, .045, .42), (-21, .05, .022, .30), (-9, -.02, .060, .48), (3, -.05, .026, .34), (15, -.10, .050, .44), (29, -.14, .028, .34), (43, -.20, .055, .42), (56, -.24, .03, .28)): T_ = .62 - Y; d = (X - np.radians(az)) - tl * T_ * 1.5; ww = w * (.5 + 1.6 * T_); f = np.exp(-(d / ww) ** 2) * (.75 + .25 * np.sin(d / ww * 9.)); img += (f * ss(-.06, .34, Y) * e)[..., None] * np.array([.28, .62, .70])
    def f(x, z): r = np.hypot(x, z); return -5.5 + 2.4 * fbm2(x * .035, z * .035, 2, 4) + np.clip((r - 60) / 90, 0, 1) * 7 * fbm2(x * .018 + 5, z * .018, 9, 3)
    def colr(y, ny, x, z): n = fbm2(x * .22, z * .22, 4, 3)[:, None]; return lin('#e9d9a4') * (1 - n) + lin('#6fb0a8') * n
    terrain(k, 190, 190, f, colr, 240, 240); F = lambda x, z: float(f(np.array([x]), np.array([z]))[0])
    def put(deg, dist, dy=0.): r = math.radians(deg); x, z = dist * math.sin(r), -dist * math.cos(r); return k.push((x, F(x, z) + dy, z), -deg)
    def reef(h, sd, loc, c): v, t, n = blob((h * .36, h * .62, h * .34), .30, sd, 30, 22, 4.2); u = np.clip(n[:, 1] * .7 + .35 + .5 * (fbm2(v[:, 0] * 2.2 / h * 4 + sd, v[:, 1] * 2.2 / h * 4 + v[:, 2], sd, 3) - .5), 0, 1)[:, None]; A, B = [('#4a5fa8', '#7fd0c8'), ('#5a4f9e', '#d08ad8'), ('#3f74a8', '#a8e0b0')][c % 3]; k.put((v, t, n), 'any', loc, color=lin(A) * (1 - u) + lin(B) * u)
    for i in range(34):                                                # 바위 봉우리와 산호 언덕
        d, r = g.uniform(-58, 58), g.uniform(38, 150)
        if abs(d) < 16 and r < 130: continue
        h = g.uniform(3, 8) * (1 + (r > 80) * 1.5 + (abs(d) > 38) * .8); put(d, r); [reef(h * q, i * 5 + j, (dx * h, h * .30 * q, dz), i + j) for j, (dx, dz, q) in enumerate(((0, 0, 1.25), (.34, .6, .85), (-.36, .3, .72), (.12, 1.4, .55), (-.62, .9, .45), (.66, 1., .42)))]
        for j in range(14): a_ = g.uniform(-1.2, 1.2); q = g.uniform(.4, 1.) * h * .10; e_ = g.uniform(.05, .85); rr = h * .44 * math.sqrt(max(.05, 1 - (e_ - .3) ** 2 * 2.2)); c_ = ['#ff7a9a', '#ffb04a', '#c07af2', '#ffd84a', '#3fd8c0'][(i + j) % 5]; o_ = np.array((np.sin(a_) * rr, e_ * h, np.cos(a_) * rr)); [k.put(tube([o_, o_ + np.array((np.sin(a_ + b_) * q * 1.3, q * 1.9, np.cos(a_) * q * 1.2))], [q * .30, q * .22], 7), 'any', color=c_) for b_ in (-.9, -.3, .3, .9)] if j % 2 else k.put(blob((q, q * .7, q), .14, i * 40 + j, 14, 9), 'any', o_, color=c_)
        k.pop()
    for i, (d, r, s_) in enumerate(((-27, 30, 1.9), (24, 32, 2.0), (-41, 26, 1.7), (39, 27, 1.8), (-13, 46, 2.2), (14, 48, 2.2), (54, 30, 1.8), (-55, 32, 1.8))): put(d, r); k.push(sc=s_); Q.corals(k, i, 5.5, 13); k.pop(); k.pop()
    for i in range(22): d = (g.uniform(30, 58)) * (1 if i % 2 else -1); put(d, g.uniform(26, 60)); Q.kelp(k, g.uniform(11, 20), i, 3); k.pop()
    # 불 켜진 해저 도시
    def tower(x, z, h, w, c): q = lathe([(0, 0), (w, 0), (w * .96, h * .1), (w * .72, h * .7), (w * .86, h * .74), (w * .80, h * .80), (0, h * .80)], 18); k.put(q, 'any', (x, 0, z), color=c); k.put(lathe([(w * .95, 0), (w * .62, h * .12), (w * .16, h * .24), (.0, h * .36)], 18), 'any', (x, h * .80, z), color='#3fb8d8'); [k.put(ball((w * .17, h * .034, w * .07), 9, 6), 'lit', (x + w * .80 * np.sin(b_) * (1 - .22 * j / 4), h * (.14 + .13 * j), z + w * .80 * np.cos(b_) * (1 - .22 * j / 4)), color='#ffe28a') for j in range(5) for b_ in (-.7, 0, .7)]; k.put(ball(w * .22, 10, 7), 'lit', (x, h * 1.17, z), color='#8ff6ff')
    put(1, 128, 1.); [tower(x, z, h, w, c) for x, z, h, w, c in ((0, 0, 34, 4.6, '#cfe6f2'), (-9, 2, 24, 3.4, '#f2d6e2'), (9.5, 1, 26, 3.6, '#d8ecd8'), (-18, 4, 16, 2.8, '#d6dcf6'), (18, 4, 18, 3.0, '#f6e6cc'), (-26, 6, 11, 2.3, '#cfe6f2'), (27, 6, 12, 2.4, '#f2d6e2'))]
    for x, r in ((-13.5, 5.2), (14, 5.6), (-4.8, 4.0), (5.2, 3.8), (-22, 3.6), (23, 3.8)): k.put(lathe([(r, 0), (r * .98, r * .25), (r * .80, r * .62), (r * .42, r * .90), (0, r)], 26, 80), 'any', (x, 0, 6), color='#7fd8f0', gloss=.9); k.put(torus(r * 1.02, r * .07, 30, 6), 'any', (x, .1, 6), color='#fff2cc'); [k.put(ball((r * .13, r * .17, r * .10), 8, 6), 'lit', (x + r * .90 * np.sin(b_), r * .24, 6 + r * .90 * np.cos(b_)), color='#ffe28a') for b_ in np.linspace(-1.2, 1.2, 6)]
    k.pop()
    def sw(deg, dist, yy): r = math.radians(deg); return (dist * math.sin(r), yy, -dist * math.cos(r))
    Q.whale(k, 4.4, sw(-21, 62, 20.5), 74, '#3f78c8', False, -8); Q.whale(k, 2.2, sw(-9.5, 66, 15.5), 70, '#5a94dc', False, -10); Q.turtle(k, 1.9, sw(26, 34, 11.5), -118, 16); Q.turtle(k, 1.2, sw(33, 38, 9.), -112, 12); Q.turtle(k, 1.4, sw(-44, 34, 13.5), 110, 14)
    def shoal(deg, dist, yy, n, R_, c, c2, sz, dr):
        for i in range(n): a_ = i * 2.39996; r = R_ * math.sqrt((i + .5) / n); o = np.array(sw(deg, dist, yy)) + (r * np.cos(a_) * 1.5, r * np.sin(a_) * .55 + g.uniform(-.4, .4), g.uniform(-2, 2)); Q.fish(k, sz * g.uniform(.8, 1.2), c, c2, 'none', o, dr + g.uniform(-12, 12) + 10 * np.sin(a_), i)
    shoal(9, 52, 17, 70, 5.2, '#ffc22e', '#ffffff', .62, 80); shoal(43, 44, 18.5, 46, 4.2, '#ff7a4a', '#ffffff', .6, -80); shoal(-36, 48, 6.5, 40, 3.8, '#ff9ad0', '#ffffff', .52, 84); shoal(19, 60, 6.5, 40, 3.6, '#8ff0ff', '#ffffff', .55, -84); shoal(-3, 70, 24, 36, 4.4, '#9adcff', '#ffffff', .7, 70)
    for i, (d, r, yy, s_) in enumerate(((50, 34, 11, 1.7), (55, 40, 16, 2.0), (46, 46, 8, 1.4), (-52, 38, 8, 1.6), (-57, 44, 14, 1.9), (36, 58, 14.5, 1.7))): Q.jelly(k, s_, ['#ff9ae0', '#9ae0ff', '#d0b0ff'][i % 3], sw(d, r, yy), i)
    RW, RH = W, int(W * (lat[1] - lat[0]) / (2 * LON)); V, T, N, C, G, L, S_ = k.done(); lit = L[T[:, 0]] == 11
    def shoot(fog):
        s = studio.reset(RW, RH, 12 if fog else spp, (1, 1, 1), 1., True); s.view_settings.view_transform = 'Raw'; s.render.image_settings.file_format = 'OPEN_EXR'; s.render.image_settings.color_depth = '16'; s.cycles.max_bounces = 1 if fog else 4
        if fog: studio.add('o', V, T[~lit], N, C, misty(studio.mat('m', 1., color=(0, 0, 0)), (1, 1, 1), 14, 175, .90)); m = studio.mat('g', 1., color=(0, 0, 0), emit=1.); m.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = (0, 1, 0, 1); m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 1.; studio.add('e', V, T[lit], N, C, misty(m, (1, 1, 1), 14, 175, .90)); s.world.node_tree.nodes['Background'].inputs[1].default_value = 0.
        else:
            world(img[:, :] * 1.0, dict(zen=(.40, 1.1, 1.3), sea=(.01, .12, .26))); m = studio.mat('m', .75); studio.add('o', V, T[~lit], N, C, m); e = studio.mat('e', .9, emit=1.); b = e.node_tree.nodes['Principled BSDF']; a = next(n for n in e.node_tree.nodes if n.type == 'VERTEX_COLOR'); e.node_tree.links.new(a.outputs['Color'], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 2.6; studio.add('e', V, T[lit], N, C, e)
            l = studio.sun((0, 0, 0), 4.2, 6., (.62, .95, 1.)); from mathutils import Vector; l.rotation_euler = Vector(studio.Y2Z @ np.array((-.25, .92, .30))).to_track_quat('Z', 'Y').to_euler()
        c = studio.cam((0, 0, 1.2), (0, 10, 1.2)); q = c.data; q.type = 'PANO'; q.panorama_type = 'EQUIRECTANGULAR'; q.latitude_min, q.latitude_max, q.longitude_min, q.longitude_max = [math.radians(a) for a in (lat[0], lat[1], -LON, LON)]; q.clip_end = 6000; p = '/tmp/sky_deep.exr'; studio.shot(p)
        im = bpy.data.images.load(p); im.colorspace_settings.name = 'Non-Color'; a = np.zeros(im.size[0] * im.size[1] * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(im.size[1], im.size[0], 4); os.remove(p); yy = (np.arange(H) + .5) / H * (Y1 - Y0) + Y0; r = np.clip((np.degrees(np.arcsin(yy)) - lat[0]) / (lat[1] - lat[0]) * a.shape[0] - .5, 0, a.shape[0] - 1.001); i = r.astype(int); f = (r - i)[:, None, None]; return (a[i] * (1 - f) + a[i + 1] * f)[::-1]
    o, fg = shoot(False), shoot(True); al = o[..., 3:]; f = np.clip(fg[..., :1] / np.maximum(fg[..., 3:], 1e-3), 0, 1); col = o[..., :3] * np.exp(-f * np.array([1.6, .35, .1])); out = img * (1 - al) + (col * (1 - f) + img * f * al)
    from scipy.ndimage import gaussian_filter; gm = np.clip(fg[..., 1] - fg[..., 0], 0, 1); q = W / 3072; out += sum(gaussian_filter(gm, sg * q)[..., None] * e_ for sg, e_ in ((4, .9), (14, 1.3), (40, 1.6))) * np.array([1., .80, .42]) * np.where(Y < .14, 1., .35)[..., None]
    for i in range(260): x, yy, r = g.uniform(0, W), g.uniform(0, H * .92), g.uniform(.8, 3.4) * W / 3072; i0, j0 = int(yy), int(x); q = int(r + 3); s_ = np.s_[max(0, i0 - q):min(H, i0 + q + 1), max(0, j0 - q):min(W, j0 + q + 1)]; ay, ax = np.mgrid[s_]; d = np.hypot(ay + .5 - yy, ax + .5 - x); out[s_] += (np.exp(-((d - r) / .8) ** 2) * .30 + (d < r) * .06)[..., None] * np.array([.6, .95, 1.])   # 떠오르는 공기 방울
    e = np.clip(out / SC, 0, 1) ** (1 / 2.2); e = np.clip(e + (np.random.default_rng(1).random(e.shape) - .5) / 255, 0, 1); d = os.environ.get('SKY_OUT', OUT); f = f'{d}/sky_aqua.webp'; Image.fromarray((e * 255 + .5).astype(np.uint8)).save(f, quality=86, method=6); print('aqua', os.path.getsize(f) // 1024, 'KB', len(T), '삼각형', round(time.time() - t0), '초', flush=True)
if __name__ == '__main__':
    for n in sys.argv[1:]: a = [int(os.environ.get(*q)) for q in (('W', '3072'), ('H', '1024'), ('SPP', '64'))]; deep(*a) if n == 'aqua' else make(n, *a)
