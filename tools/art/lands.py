# 물가 풍경: 단계마다 자기 마을이 있다. 한쪽 40 m 토막, x 는 물길 가운데에서 바깥쪽, z 는 0 → -40(앞으로). g: 오른쪽 1, 왼쪽 -1(거울)
# 왼쪽 토막은 게임에서 14 m 앞에 놓인다. 그래서 물길을 가로지르는 줄은 오른쪽 z = -10·-30, 왼쪽 z = -24·-4 의 기둥에 건다
import numpy as np
from props3 import *
from props6 import *
from crowd import animal
from crosses import CROSS, archband, star
HALF = 2.65; SLOT = {1: (-10., -30.), -1: (-24., -4.)}
SUN = dict(morning=(-.62, .52, .34), noon=(-.42, .80, .30), golden=(-.74, .42, .24), windy=(-.45, .76, .34), candy=(-.42, .78, .34), sunset=(.62, .42, -.44), forest=(-.50, .74, .36), aqua=(-.30, .90, .30), night=(-.34, .72, -.40), arena=(-.24, .92, .30))
# ── 바닥과 물가 ──
def ground(k, x0, x1, mat, y=.10, y1=None, dx=1.3, dz=2.0, lm=True, z0=0., z1=-40., **o):
    y1 = y if y1 is None else y1; f = lambda u, v: (x0 + (x1 - x0) * u, y + (y1 - y) * u ** 1.4, z0 + (z1 - z0) * v); q = sheet(f, max(2, int((x1 - x0) / dx) + 1), int(abs(z0 - z1) / dz) + 1); s = q[2][:, 1].mean() > 0; k.put(Prim(q[0], q[1] if s else q[1][:, ::-1], q[2] if s else -q[2]), mat, emit=1. if lm else 0., **o)
def flat(k, n, w, x, y, z, ry=0):
    """바닥에 붙은 글(카메라 쪽에서 똑바로 읽힌다)"""
    q = SIG[n]; h = w / q[4]; c, s = np.cos(np.radians(ry)), np.sin(np.radians(ry)); p = lambda a, b: (x + a * c - b * s, y, z - a * s - b * c); k.put(quad(p(-w / 2, -h / 2), p(w / 2, -h / 2), p(w / 2, h / 2), p(-w / 2, h / 2)), 'any', uv=None, gloss=.2, rect=None if False else (0, 0, 1, 1)) if False else None
    with k.push((x, y, z), R=rot(-90, 0, 0) @ rot(0, 0, ry)): k.put(quad((-w / 2, -h / 2, 0), (w / 2, -h / 2, 0), (w / 2, h / 2, 0), (-w / 2, h / 2, 0)), 'any', rect=q[:4], gloss=.25)
def coping(k, a='#fffaf0', c2='#dcd3c2', pat='tile', rep=(2, 2), strip=('#19b8ae', '#5fd8cc'), r=.09, gloss=.35, depth=True, w=.46):
    """물가 턱: 둥근 타일 + 미끄럼 방지 띠 + 물 깊이 표시"""
    k.put(rbox((w, .30, 40), r, 3, (1, 1, 40)), 'any', (HALF + w / 2 - .02, .03, -20), color=a, c2=c2, pat=pat, map='box', rep=rep, gloss=gloss)
    if strip: ground(k, HALF + w - .04, HALF + w + .42, 'any', .10, dx=.5, color=strip[0], c2=strip[1], pat='tile', map='top', rep=(4.76, 4.76), gloss=.25)
    for i, z in enumerate((-5.5, -18.5, -31.5) if depth else ()): flat(k, ['d1', 'd2', 'd3'][i], .50, HALF + w / 2 - .01, .187, z)
def floats(k, cols=('#ff4d42', '#fffaf0', '#2f6fe0', '#fffaf0'), x=2.36, step=.25, r=.062):
    """물에 뜬 레인 줄(가까이서만)"""
    s = k.small; k.small = 1; prof = lathe([(0, -.10), (r * .8, -.10), (r, -.06), (r, .06), (r * .8, .10), (0, .10)], 7, 50)
    for i in range(int(40 / step)): z = -(i + .5) * step; k.put(prof, 'buoy', (x, .015, z), (90, 0, 0), color=cols[(i // 6) % len(cols)], sway=(i % 40) / 40 * .157 + .004)
    k.small = s; z = np.linspace(0, -40, 21); k.put(tube(np.c_[np.full(21, x), np.full(21, .015), z], .016, 4, False), 'buoy', color='#ffffff', sway=.02)
def at(k, x, z, ry=-90, y=.10, sc=1.): return k.push((x, y, z), ry, sc)
def sit(k, x, z, seed, ry=-90, y=.185, **o): animal(k, seed, (x, y, z), ry, .94, 'sit', **o)
def stand_(k, x, z, seed, ry=-60, y=.10, s=.98, **o): animal(k, seed, (x, y, z), ry, s, 'stand', **o)
def across(k, g, kind, h=4.9, sag=.75, x=3.62, **o):
    """물길 위로 건너편 기둥까지 이어지는 줄(오른쪽 토막에만)"""
    for z in SLOT[g]:
        if g > 0: kind(k, (x, h, z), (-x, h, z), sag, **o)
def bg(k, L, y=.05):
    """먼 곳의 나무: (x, z, 종류, 키, 너비)"""
    for i, (x, z, kd, h, r) in enumerate(L):
        c = dict(round=('#2f9a3f', '#93dd4e'), blossom=('#ff7fb6', '#ffd0e2'), lime=('#7cc63c', '#cdea5c'), cone=('#1f8a4c', '#58c65a'), tall=('#258a45', '#6fcf55'), teal=('#1c9a7c', '#74dca0'), gold=('#f0992a', '#ffd45a'))[kd]
        with k.push((x, y, z), i * 47): tree(k, h, i * 3 + 1, r, *c, kind=kd if kd in ('cone', 'tall') else 'round')
def hills(k, L, c='#3ca84a', c2='#9adf55'):
    for x, z, rx, h in L: v, t, n = ball((rx, h, rx * 1.1), 20, 10); m = v[:, 1] > -.2 * h; k.put((v, t, n), 'grass', (x, -.1, z), color=c, c2=c2)
# ── 1. 물보라 수영학교 ──
def school1(k, g):
    coping(k); floats(k); ground(k, 3.51, 9.4, 'fl_tile'); ground(k, 9.4, 30, 'grass', .06, dx=3, dz=4, lm=False)
    with at(k, 6.15, -13.8): schoolhouse(k)
    for i, (z, w) in enumerate(((-7.9, 2.0), (-10.6, 1.8), (-17.6, 2.3), (-20.2, 1.8))):
        with at(k, 5.55, z): flowerbed(k, w, .62, .32, '#ff6f9f', '#ffd24a', 'white', i, 6)
    with at(k, 5.6, -28.8): lockers(k, 4.4, 1)
    with at(k, 4.6, -34.2, -52): shower(k)
    with at(k, 5.2, -35.6, -40): standsign(k, 'shower', .95, 1.55, 'sky')
    with at(k, 5.6, -2.6, -30): bikerack(k, 3)
    with at(k, 4.25, -5.6, -28): easel(k, 'swim10', .95)
    with at(k, 5.0, -24.0, -62): bench(k, 'orange')
    with at(k, 4.3, -25.2): bin_(k)
    for i, (x, z, c, kd) in enumerate(((4.9, -6.9, '#12b8ae', 'ball'), (4.6, -22.0, '#ff8f22', 'flower'), (4.55, -31.9, '#4cc3f5', 'fern'), (4.7, -38.6, '#ff7cb0', 'flower'))):
        with at(k, x, z): pot(k, c, .36, i, kd, '#ffffff', ['chevron', 'dots', 'stripe', 'dots'][i], ('red', 'white') if i % 2 else ('pink', 'yellow'))
    for z in SLOT[g]:
        with at(k, 3.62, z): post(k, 5.0, .06, 'white', 'gold'); ringb(k, '#ff4d42', '#fff8ec', .27, .08, (0, 1.35, .10), (90, 0, 0))
    across(k, g, flags, 4.95, .8, n=17); s = SLOT[g]; flags(k, (3.62, 4.9, s[0]), (6.4, 5.3, s[0] - 6), .5, 10, seed=2)
    for x, z in ((7.8, -36.4), (8.2, -4.0)):
        with at(k, x, z): flagpole(k, 6.2, '#12b8ae' if z < -9 else '#ff4d42', '#ffffff', 1)
    bg(k, [(12.6, -2, 'round', 5.0, 1.7), (15.5, -9, 'cone', 6.2, 1.6), (13.2, -23.4, 'blossom', 4.8, 1.7), (12.0, -31, 'round', 5.4, 1.9), (16.4, -27, 'tall', 6.6, 1.7), (12.8, -38.4, 'cone', 5.6, 1.5), (17.5, -17, 'lime', 5.2, 1.9), (18, -36, 'round', 5.6, 2.0)]); hills(k, [(27, -10, 9, 5), (29, -32, 10, 6.5)])
    for i, (x, z, a) in enumerate(((4.15, -8.8, -40), (4.9, -14.6, -30), (4.35, -16.4, -75), (4.5, -26.6, -50), (4.3, -30.2, -95), (4.9, -19.2, -20))): stand_(k, x, z, 20 + i * 5 + (g > 0) * 3, a)
    for i, z in enumerate((-2.9, -7.2, -8.1, -14.9, -21.4, -27.6, -28.5, -36.6)): sit(k, 2.98, z, 40 + i * 3 + (g > 0))
    return SUN['morning']
def school2(k, g):
    coping(k); floats(k); ground(k, 3.51, 9.4, 'fl_tile'); ground(k, 9.4, 30, 'grass', .06, dx=3, dz=4, lm=False)
    for i, z in enumerate((-3.4, -5.0, -6.6, -8.2)):
        with at(k, 5.7, z, -78): cabin(k, ['#ff5a4a', '#2f86e0', '#ffb81f', '#12b8ae'][i], seed=i)
    with at(k, 4.75, -12.2, -80): clothesline(k, 4.6, 2.3, 0)
    with at(k, 4.3, -16.2, -46): boardrack(k, 1)
    with at(k, 5.0, -18.6, -38): easel(k, 'lesson', 1.05)
    with at(k, 4.75, -22.2, -58): guardtower(k)
    with at(k, 5.7, -29.8): stand(k, 7.6, 3, 3 + (g > 0), mini=False); signb(k, 'cando', 4.6, (0, 3.35, -2.92), 0, 'navy', .10)
    with at(k, 4.4, -35.7, -50): lostbox(k)
    with at(k, 5.3, -38.2, -60): ballcage(k)
    with at(k, 4.35, -.9, -40): rings(k, 4, 1)
    for i, (x, z, c, kd) in enumerate(((4.45, -9.9, '#ff7cb0', 'flower'), (6.4, -16.4, '#12b8ae', 'cone'), (6.3, -24.8, '#ffc928', 'ball'), (6.6, -34.9, '#ff8f22', 'fern'))):
        with at(k, x, z): pot(k, c, .38, i + 4, kd, '#ffffff', ['dots', 'chevron', 'stripe', 'wave'][i])
    for z in SLOT[g]:
        with at(k, 3.62, z): post(k, 5.0, .06, 'white', 'gold'); ringb(k, '#2f86e0', '#fff8ec', .27, .08, (0, 1.35, .10), (90, 0, 0))
    across(k, g, flags, 4.95, .8, n=17, seed=3); s = SLOT[g]; flags(k, (3.62, 4.9, s[0]), (7.6, 4.2, s[0] - 5), .5, 11, seed=1)
    with at(k, 8.6, -13.8, -70): house(k, 4.6, 3.6, 3.0, 'woodwh', '#fff6e4', '#efe2c8', 'white', ('#1fb6c9', '#1598b4', 'scale'), 1.5, '#ff8f22', ('red', 'white'), '#2f86e0', 3)
    with at(k, 8.4, -20.6, -70): palm(k, 6.0, 1.2, 4)
    bg(k, [(12.4, -4, 'blossom', 5.0, 1.8), (14.6, -10, 'round', 5.6, 1.9), (12.6, -21, 'cone', 6.0, 1.6), (15.8, -18, 'round', 5.2, 1.8), (12.2, -34.4, 'round', 5.2, 1.8), (15, -27, 'cone', 6.6, 1.7), (13.6, -39, 'blossom', 4.8, 1.6), (18, -33, 'lime', 5.6, 2.0)]); hills(k, [(28, -6, 10, 6), (28, -28, 9, 5)])
    for i, (x, z, a) in enumerate(((4.4, -4.4, -70), (4.35, -7.6, -40), (4.1, -14.6, -60), (4.6, -19.9, -25), (4.2, -25.0, -50), (4.4, -33.9, -80))): stand_(k, x, z, 71 + i * 7 + (g > 0) * 3, a)
    for i, z in enumerate((-1.8, -6.4, -12.8, -13.7, -20.4, -26.8, -33.0, -39.0)): sit(k, 2.98, z, 90 + i * 3 + (g > 0))
    return SUN['morning']
# ── 2. 바닷가 광장: 흰 벽·파란 둥근 지붕·분홍 꽃 덩굴 ──
WH, BL, BL2 = '#fffaf0', '#2f86e0', '#4aa4f2'
def whitehouse(k, w=4., d=3.4, h=3.2, floors=1, dome_=0, seed=0, shop=None, awn_=BL, sg=None, bg_='pink', door=BL):
    """흰 회벽 집. dome_: 파란 둥근 지붕의 반지름"""
    house(k, w, d, h, 'plaster', WH, '#f2e6d2', '#f4ead8', shut=BL, fl=('pink', 'red'), door=door, seed=seed, floors=floors, kind='flat', shop=shop, awn_=awn_, sg=sg, balcony=floors > 1); H = h if floors == 1 else h * floors * .92
    if dome_: k.put(cyl(dome_ * 1.0, dome_ * 1.0, .7, 22, .04), 'plaster', (0, H + .05, -d / 2), color=WH, c2='#f2e6d2'); dome(k, dome_, (0, H + .80, -d / 2)); [windowb(k, .30, .42, (dome_ * np.sin(a), H + .22, -d / 2 + dome_ * np.cos(a)), 'white', kind='round', bars=False) for a in (0,)]
    b = seed % 3; bougain(k, (-w / 2 + .1, .3, .14), (-w / 2 + .25, H * .62, .12), .30, seed, n=7); bougain(k, (-w / 2 + .25, H * .62, .14), (w * (.02 + .10 * b), H * .70, .16), .28, seed + 9, n=6)
def plazafloor(k, a='#fff1da', b='#e9d3ae'): ground(k, 3.51, 9.8, 'any', color=a, c2=b, pat='hexa', map='top', rep=(1.7, 1.7), gloss=.12); ground(k, 9.8, 30, 'any', .06, dx=3, dz=4, lm=False, color='#f4e0bd', c2='#d9bf94', pat='hexa', map='top', rep=(1.2, 1.2))
def plaza1(k, g):
    coping(k, WH, '#2f86d8', strip=(BL, '#7cc4ff')); plazafloor(k)
    with at(k, 6.9, -13.0): 
        for r, c, c2 in ((3.0, '#2f86d8', '#fff6e4'), (2.6, '#fff6e4', '#ffc46a')): k.put(cyl(r, r, .06 + .02 * (r < 2.8), 36, .01), 'any', (0, -.03, 0), color=c, c2=c2, pat='tile', map='top', rep=(3, 3))
        fountain(k, 1.75)
    for z, ry, i in ((-9.3, 30, 0), (-16.6, 150, 1)):
        with at(k, 6.0, z, -90 + (ry - 90) * .4): bench(k, 'white')
    with at(k, 10.9, -8.2, -72): whitehouse(k, 4.4, 3.6, 3.1, 2, 1.45, 1)
    with at(k, 11.4, -14.6, -84): whitehouse(k, 4.2, 3.4, 3.1, 1, 1.3, 5)
    with at(k, 7.6, -22.6, -78): whitehouse(k, 5.4, 3.6, 3.1, 2, 0, 2, 'cafe', BL, 3.4)
    for i, (x, z) in enumerate(((5.25, -19.8), (5.1, -23.4))):
        with at(k, x, z, 20 * i): cafeset(k, i + (g > 0) * 2, BL, '#fff6e4', (BL, '#fff6e4') if i == 0 else ('#ff7cb0', '#fff6e4'), 2)
    with at(k, 5.0, -5.2, -40): ballooncart(k, 2)
    with at(k, 6.0, -28.6, -90): archway(k, 2.3, 3.6); bougain(k, (-1.7, .4, .3), (-1.5, 3.4, .3), .34, 3); bougain(k, (-1.5, 3.4, .3), (1.6, 3.9, .25), .40, 4); bougain(k, (1.6, 3.6, .3), (1.75, 1.6, .3), .30, 8)
    with at(k, 8.8, -32.4, -76): whitehouse(k, 4.6, 3.6, 3.1, 2, 1.5, 4)
    with at(k, 5.2, -35.6, -48): easel(k, 'photo', .95)
    with at(k, 6.8, -37.4, -66): house(k, 3.2, 3.0, 3.0, 'plaster', '#ffd9c2', '#ffc4a8', 'white', (BL, '#2572c8', 'scale'), 1.2, '#ffffff', ('red', 'white'), '#ff7cb0', 6)
    with at(k, 7.4, -2.4, -70): whitehouse(k, 3.8, 3.2, 3.1, 1, 1.25, 7)
    for i, (x, z, c, kd) in enumerate(((4.35, -9.4, BL, 'flower'), (4.4, -17.4, '#ff7cb0', 'ball'), (4.35, -26.6, BL, 'fern'), (4.3, -31.0, '#ffc928', 'flower'), (5.0, -39.0, BL, 'cone'), (4.4, -1.2, '#ff7cb0', 'flower'))):
        with at(k, x, z): pot(k, c, .36, i + 2, kd, '#ffffff', ['wave', 'dots', 'chevron', 'stripe', 'tile', 'dots'][i], ('pink', 'white') if i % 2 else ('red', 'yellow'))
    for z in SLOT[g]:
        with at(k, 3.62, z): streetlamp(k, 4.95, 'navy', glow=False)
    across(k, g, bulbs, 5.15, .55, n=20, cols=('#ffe08a', '#ff9ec4', '#a5e3ff'), lit=False, r=.095); s = SLOT[g]; bulbs(k, (3.62, 5.0, s[0]), (7.0, 5.2, s[0] - 5), .5, 12, ('#ffe08a', '#ff9ec4', '#a5e3ff'), False)
    for x, z, h in ((9.0, -18.0, 6.4), (8.3, -5.6, 5.6), (9.3, -27.2, 6.8)):
        with at(k, x, z, x * 40): palm(k, h, 1.0, int(z))
    bg(k, [(14.5, -3, 'lime', 4.6, 1.6), (15.5, -20, 'round', 5.2, 1.8), (15, -29, 'tall', 6.6, 1.5), (14.2, -37, 'lime', 4.8, 1.8)]); hills(k, [(28, -12, 9, 6), (29, -34, 10, 7)], '#6fb04a', '#d5dc74')
    for i, (x, z, a) in enumerate(((4.2, -6.6, -120), (4.75, -11.4, -50), (4.6, -15.4, -60), (4.35, -27.9, -40), (4.5, -33.6, -70), (4.4, -36.8, -30))): stand_(k, x, z, 130 + i * 7 + (g > 0) * 3, a)
    for i, z in enumerate((-3.4, -7.9, -12.3, -13.2, -20.6, -25.2, -30.1, -38.0)): sit(k, 2.98, z, 160 + i * 3 + (g > 0))
    return SUN['noon']
def flowerstall(k, seed=0):
    """꽃 가게 앞 계단 꽃 진열대"""
    for r in range(3): box(k, (2.6, .30 + .30 * r, .42), (0, .15 + .15 * r, -.42 * r), 'woodh', .03)
    cs = ['#ff5a8a', '#ffd24a', '#ffffff', '#ff8f22', '#b48cff', '#ff4d42']
    for r in range(3):
        for i in range(5): x = -1.04 + i * .52; y = .30 + .30 * r; z = -.42 * r; c = cs[(i * 2 + r + seed) % 6]; k.put(cyl(.13, .17, .24, 10, .02), 'any', (x, y, z), color=['#8fd0ef', '#ffffff', '#12b8ae'][(i + r) % 3], gloss=.4); k.put(blob((.21, .17, .21), .10, i + r * 5, 9, 6), 'petals', (x, y + .33, z), color=c, c2=lin(c) * .7 + .3)
def plaza2(k, g):
    coping(k, WH, '#2f86d8', strip=(BL, '#7cc4ff')); plazafloor(k); L = [('bakery', '#ffd28f', '#ffc06a', '#ff8f22', ('#e2674a', '#c9503a', 'barrel')), ('flowers', '#ffc4d8', '#ffaac8', '#ff5a8a', ('#8f62f2', '#7a4fe0', 'scale')), ('toys', '#ffe88f', '#ffdc62', '#ff4d42', (BL, '#2572c8', 'scale')), ('books', '#bfe9d6', '#a2dfc4', '#12b8ae', ('#e2674a', '#c9503a', 'barrel'))]
    for i, (n, a, b, c, r) in enumerate(L):
        with at(k, 6.7, -3.9 - i * 5.25, -84 + (i % 2) * 4): house(k, 4.6, 3.6, 3.15, 'plaster', a, b, 'white', r, 1.4, ['#ffffff', '#12b8ae', BL, '#ff8f22'][i], ('pink', 'white') if i % 2 else ('red', 'yellow'), [BL, '#12b8ae', '#ff8f22', '#ff5a4a'][i], i + (g > 0) * 4, 2, 'gable' if i % 2 == 0 else 'hip', n, c, sg=3.1)
    with at(k, 5.15, -9.4): flowerstall(k)
    with at(k, 4.9, -2.2, -40): easel(k, 'open', .72)
    with at(k, 5.15, -5.6): crate(k, .62, fill=('#e8a24e', '#c97a32')); crate(k, .62, (.72, 0, .05), 12, fill=('#f0c070', '#e8a24e'))
    with at(k, 5.3, -13.4, -60): ballb(k, .34, (0, 0, 0)); ballb(k, .24, (.62, 0, .2), '#ffc928', BL); crate(k, .7, (-.75, 0, -.1), 8, fill=('#ff4d42', '#ffc928', '#4cc3f5', '#52c648'))
    with at(k, 5.05, -18.4, -70): bench(k, 'white')
    with at(k, 4.9, -16.8, -60): bike(k, '#ff7cb0'); bush(k, .16, 3, fl=('pink', 'yellow'), n=5) if False else None
    with at(k, 6.3, -27.2, -80): whitehouse(k, 4.4, 3.4, 3.1, 2, 1.45, 3)
    with at(k, 7.4, -33.0, -76): whitehouse(k, 4.6, 3.6, 3.1, 1, 1.35, 6)
    with at(k, 5.1, -30.2, 15): cafeset(k, 5 + (g > 0), '#ff7cb0', '#fff6e4', ('#ff7cb0', '#fff6e4'), 2)
    with at(k, 5.3, -34.0, -20): cafeset(k, 6 + (g > 0), BL, '#fff6e4', (BL, '#fff6e4'), 2)
    with at(k, 6.6, -38.4, -70): archway(k, 2.2, 3.4); bougain(k, (-1.6, .4, .3), (-1.4, 3.2, .3), .34, 13); bougain(k, (-1.4, 3.2, .3), (1.5, 3.7, .25), .38, 14)
    for i, (x, z, c, kd) in enumerate(((4.4, -7.6, BL, 'cone'), (4.35, -12.0, '#ff7cb0', 'flower'), (4.4, -20.6, '#ffc928', 'ball'), (4.35, -25.2, BL, 'flower'), (4.4, -36.4, '#ff7cb0', 'fern'))):
        with at(k, x, z): pot(k, c, .34, i + 12, kd, '#ffffff', ['chevron', 'dots', 'stripe', 'wave', 'dots'][i], ('pink', 'white') if i % 2 else ('red', 'yellow'))
    for z in SLOT[g]:
        with at(k, 3.62, z): streetlamp(k, 4.95, 'navy', glow=False)
    across(k, g, bulbs, 5.15, .55, n=20, cols=('#ffe08a', '#ff9ec4', '#a5e3ff'), lit=False, r=.095); s = SLOT[g]; flags(k, (3.62, 5.0, s[1]), (6.6, 5.4, s[1] - 5), .5, 11, seed=2)
    for x, z, h in ((9.6, -24.4, 6.4), (9.8, -36.6, 6.6)):
        with at(k, x, z, x * 40): palm(k, h, 1.0, int(z))
    bg(k, [(13.4, -6, 'round', 6.4, 2.0), (13.8, -16, 'lime', 6.2, 1.9), (14.6, -26, 'tall', 7.0, 1.5), (14, -34, 'round', 5.2, 1.8)]); hills(k, [(28, -8, 9, 7), (29, -28, 10, 6)], '#6fb04a', '#d5dc74')
    for i, (x, z, a) in enumerate(((4.6, -4.0, -110), (4.3, -10.6, -130), (4.4, -14.8, -60), (4.2, -19.6, -40), (4.6, -23.4, -70), (4.4, -32.2, -100))): stand_(k, x, z, 190 + i * 7 + (g > 0) * 3, a)
    for i, z in enumerate((-1.6, -6.4, -8.6, -17.0, -22.2, -28.4, -29.3, -37.4)): sit(k, 2.98, z, 220 + i * 3 + (g > 0))
    return SUN['noon']
# ── 3. 먹거리 거리: 노을빛, 커다란 음식 모형 ──
LT = '#ffd48a'
def snackbase(k, g, n=22):
    coping(k, '#fff3dc', '#e2674a', strip=('#e2674a', '#ffb27a')); ground(k, 3.51, 9.6, 'any', color='#f0a978', c2='#ffe0bd', pat='brick', map='top', rep=(3.2, 3.2), gloss=.08); ground(k, 9.6, 30, 'grass', .06, dx=3, dz=4, lm=False)
    for z in SLOT[g]:
        with at(k, 3.62, z): post(k, 5.2, .06, 'woodd', 'gold')
    across(k, g, bulbs, 5.15, .6, n=n, cols=('#ffe08a', '#ffb56a', '#ff9a8a', '#ffe9b8'), r=.09); s = SLOT[g]
    for z in s: bulbs(k, (3.62, 5.1, z), (6.4, 4.4, z - 5), .55, 12, ('#ffe08a', '#ffb56a', '#ffe9b8'), True, .085)
def snack1(k, g):
    snackbase(k, g)
    with at(k, 6.2, -4.6, -72): kiosk(k, 'ice', lambda k: icecream(k, .92), '#ff7cb0', '#fff6e4', '#ffd9e6', 3.5, LT, seed=1)
    with at(k, 6.3, -12.6, -70): kiosk(k, 'donuts', lambda k: donut(k, 1.15, '#ff8fc0', (0, 1.75, 0), (90, 0, 0)), '#8f62f2', '#fff6e4', '#e8dcff', 3.7, LT, seed=2)
    with at(k, 6.2, -20.8, -72): kiosk(k, 'hotdog', lambda k: hotdog(k, 1.25), '#ff4d42', '#ffd24a', '#ffe9b0', 3.7, LT, seed=3)
    with at(k, 6.2, -34.4, -72): kiosk(k, 'fries', lambda k: fries(k, 1.15), '#ff8f22', '#fff6e4', '#ffe0b8', 3.5, LT, seed=4)
    for i, (x, z, c) in enumerate(((5.2, -8.7, '#ff7cb0'), (5.3, -16.9, '#8f62f2'), (5.1, -25.4, '#ff4d42'), (6.9, -27.4, '#ffc928'), (5.3, -29.6, '#ff8f22'))):
        with at(k, x, z, 25 * i): cafeset(k, i + (g > 0) * 3, c, '#fff6e4', (c, '#fff6e4'), 2 if i != 3 else 3)
    with at(k, 4.7, -38.6, -40): barrel(k); barrel(k, .3, .7) if False else None
    with at(k, 5.6, -38.4, -60): barrel(k, .36, .9); crate(k, .7, (.9, 0, .1), 10, ('#ff8f22', '#ffc928', '#ff4d42'))
    with at(k, 4.5, -1.4, -50): bin_(k, 'orange')
    for i, (x, z, c, kd) in enumerate(((4.4, -10.4, '#ff8f22', 'flower'), (4.4, -22.9, '#ffc928', 'fern'), (4.4, -32.0, '#ff7cb0', 'flower'))):
        with at(k, x, z): pot(k, c, .34, i + 22, kd, '#ffffff', ['dots', 'stripe', 'chevron'][i])
    for x, z, h in ((8.8, -8.6, 6.2), (9.2, -24.6, 6.8), (9, -39, 6.0)):
        with at(k, x, z, x * 50): palm(k, h, 1.1, int(z))
    bg(k, [(12.5, -3, 'round', 5.4, 1.9), (13.4, -14, 'gold', 5.6, 1.9), (12.8, -21, 'round', 5.2, 1.8), (13, -31, 'gold', 5.0, 1.8), (16.5, -36, 'cone', 6.6, 1.7), (17, -9, 'cone', 6.4, 1.6)]); hills(k, [(27, -10, 9, 6), (29, -32, 10, 7)], '#5fae45', '#d8cf5e')
    for i, (x, z, a, it) in enumerate(((4.4, -5.8, 100, 'ice'), (4.6, -13.6, 95, ''), (4.3, -18.6, -40, 'cup'), (4.6, -21.6, 100, 'balloon'), (4.4, -30.8, -60, 'ice'), (4.7, -35.4, 95, 'cap'))): stand_(k, x, z, 250 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-2.6, -7.0, -11.4, -15.4, -24.2, -27.0, -33.2, -37.2)): sit(k, 2.98, z, 280 + i * 3 + (g > 0), item=['ice', '', 'cup', ''][i % 4])
    return SUN['golden']
def snack2(k, g):
    snackbase(k, g)
    with at(k, 6.0, -5.4, -76): foodtruck(k, 'pizza', '#12b8ae', '#fff6e4', lambda k: (rod(k, (0, 0, 0), (0, .5, 0), .06, 'iron'), pizza(k, .82, (74, 0, 0), (0, 1.35, 0))), 1, LT)
    with at(k, 6.2, -14.2, -72): kiosk(k, 'juice', lambda k: juicecup(k, 1.25), '#52c648', '#fff6e4', '#e2f7c9', 3.5, LT, seed=5)
    with at(k, 5.55, -21.6, -90): longtable(k, 6.4, '#ff4d42', 3, 5)
    with at(k, 6.2, -30.4, -72): kiosk(k, 'noodles', lambda k: noodlebowl(k, 1.15), '#e2382c', '#ffd24a', '#ffd9a8', 3.7, LT, seed=6)
    with at(k, 6.3, -37.6, -72): kiosk(k, 'burgers', lambda k: burger(k, 1.35), '#ffb81f', '#ff4d42', '#ffe9b0', 3.5, LT, seed=7)
    with at(k, 5.3, -10.0, 20): cafeset(k, 9 + (g > 0), '#12b8ae', '#fff6e4', ('#12b8ae', '#fff6e4'), 3)
    with at(k, 5.2, -26.2, 40): cafeset(k, 11 + (g > 0), '#ffc928', '#fff6e4', ('#ffc928', '#ff7a45'), 2)
    with at(k, 7.6, -22.0, -80): popcorn(k, 1.9)
    with at(k, 4.6, -17.4, -50): easel(k, 'fruit', .8); 
    with at(k, 5.3, -17.0, -60): crate(k, .66, (0, 0, 0), 5, ('#ff8f22', '#ffb347')); crate(k, .66, (.76, 0, .05), -8, ('#ff4d42', '#e2382c')); crate(k, .66, (.36, .43, -.05), 14, ('#ffc928', '#ffe04a'))
    with at(k, 4.6, -33.8, -70): barrel(k)
    for i, (x, z, c, kd) in enumerate(((4.4, -1.4, '#ff8f22', 'fern'), (4.4, -12.0, '#ffc928', 'flower'), (4.4, -28.4, '#ff7cb0', 'flower'))):
        with at(k, x, z): pot(k, c, .34, i + 32, kd, '#ffffff', ['stripe', 'dots', 'chevron'][i])
    for x, z, h in ((8.9, -10.6, 6.4), (9.3, -26.2, 6.6)):
        with at(k, x, z, x * 50): palm(k, h, 1.1, int(z))
    bg(k, [(12.5, -5, 'gold', 5.4, 1.9), (13.4, -16, 'round', 5.6, 1.9), (12.8, -23, 'cone', 6.2, 1.6), (13, -33, 'round', 5.4, 1.9), (16.5, -38, 'gold', 5.6, 1.9), (17, -12, 'cone', 6.4, 1.6)]); hills(k, [(27, -14, 9, 7), (29, -36, 10, 6)], '#5fae45', '#d8cf5e')
    for i, (x, z, a, it) in enumerate(((4.5, -4.6, 95, ''), (4.6, -7.2, 80, 'cup'), (4.4, -14.8, 100, 'cup'), (4.4, -24.9, -60, ''), (4.6, -31.2, 100, 'flag'), (4.6, -38.2, 95, 'ice'))): stand_(k, x, z, 310 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-3.0, -8.8, -13.0, -18.6, -20.0, -27.4, -32.4, -36.0)): sit(k, 2.98, z, 340 + i * 3 + (g > 0), item=['cup', '', 'ice', ''][i % 4])
    return SUN['golden']
# ── 4. 풍차 언덕: 튤립 밭·연·바람개비 ──
def millbase(k, g):
    coping(k, '#fbf4e6', '#e3d6bd', 'plank', (3.2, 1), ('#ffffff', '#efe4cf')); ground(k, 3.51, 5.5, 'any', color='#ecd2a6', c2='#cfae7c', pat='cobble', map='top', rep=(3.1, 3.1), gloss=.05); ground(k, 5.5, 30, 'grass', .10, .5, dx=2.4, dz=2.6, color='#4fb83e', c2='#a5de52')
    for z in SLOT[g]:
        with at(k, 3.62, z): post(k, 4.9, .06, 'white', 'red'); pinwheel(k, 1.0, .01) if False else None
    across(k, g, flags, 4.85, .75, n=17, seed=4, cols=['red', 'white', 'yellow', 'sky', 'pink', 'white'])
def fencerun(k, x, z0, z1, c='white', kind='pick', h=.80):
    with at(k, x, (z0 + z1) / 2): fence(k, abs(z1 - z0), c, h, kind)
def mill1(k, g):
    millbase(k, g)
    with at(k, 8.6, -13.2, -58): windmill(k, 6.8, 1.75)
    with at(k, 6.1, -4.2): tulipfield(k, 7.4, 7.0, 8, seed=0, n=11, near=3)
    with at(k, 6.1, -22.6): tulipfield(k, 8.6, 8.0, 9, seed=2, n=12, near=3)
    fencerun(k, 5.6, -.3, -8.1); fencerun(k, 5.6, -18.1, -27.1); fencerun(k, 5.6, -31.8, -39.6, 'woodd', 'rail', .95)
    for i, (x, z, a) in enumerate(((7.6, -32.6, -40), (9.4, -35.4, -110), (7.2, -36.9, -70), (10.8, -32.2, -20))): sheep(k, (x, .16, z), a, 1.0 - .12 * (i % 2), i)
    with at(k, 6.6, -29.8, -40): hay(k, .62, 1.1); hay(k, .62, 1.1, (1.3, 0, .1)); hay(k, .62, 1.1, (.65, 1.06, 0))
    with at(k, 4.75, -10.2, -64): flowercart(k, 1)
    with at(k, 5.0, -16.4, -44): signb(k, 'windmill', 1.6, (0, 1.42, 0), 0, 'woodd', .10); [k.put(cyl(.05, .05, 1.3, 7), 'woodd', (x, 0, -.06)) for x in (-.55, .55)]; bush(k, .34, 2, fl=('yellow', 'white'), n=7)
    with at(k, 4.7, -30.4, -50): milkcan(k); milkcan(k, .85, (.46, 0, .12)); crate(k, .6, (-.62, 0, .1), 10, ('#ff4d42', '#ffc928'))
    for i, (x, z) in enumerate(((4.9, -2.6), (4.9, -20.6), (4.9, -28.2), (4.9, -37.4))): pinwheel(k, 1.5 + .2 * (i % 2), .46, (('#ff4d42', '#ffd23e', '#12b8ae', '#ff7cb0'), ('#4cc3f5', '#ffffff', '#ff8f22', '#ffffff'))[i % 2], 2.2 + .5 * i, (x, .10, z), -34)
    with at(k, 12.6, -36.6, -54): windmill(k, 6.0, 1.6, '#2f86e0', '#2572c8', '#4cc3f5', 3.0, .7)
    kite(k, (6.6, 7.4, -8.0), .95, '#ff4d42', '#ffd23e', 18, seed=1); kite(k, (8.6, 8.8, -20.4), 1.0, '#8f62f2', '#ff9ec4', -14, seed=4, pat='stripe'); kite(k, (6.0, 6.8, -31.0), .85, '#12b8ae', '#fff6e4', 24, seed=7)
    bg(k, [(15.5, -4, 'round', 5.4, 1.9), (17, -20, 'lime', 5.8, 2.0), (15.6, -27, 'tall', 7.0, 1.4), (18, -31, 'round', 5.4, 1.9), (16.4, -11, 'tall', 6.6, 1.4)]); hills(k, [(28, -10, 11, 5), (30, -34, 11, 6)], '#46b040', '#b4e45c')
    for i, (x, z, a, it) in enumerate(((4.5, -6.6, -40, 'flag'), (4.4, -12.4, -80, ''), (4.6, -18.6, -30, 'hat'), (4.5, -24.0, -60, ''), (4.4, -33.4, -40, 'balloon'), (4.6, -35.8, -120, 'hat'))): stand_(k, x, z, 370 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.4, -5.2, -8.2, -9.0, -15.0, -21.8, -26.4, -39.0)): sit(k, 2.98, z, 400 + i * 3 + (g > 0))
    return SUN['windy']
def mill2(k, g):
    millbase(k, g)
    with at(k, 7.2, -5.4, -72): house(k, 4.8, 3.6, 3.1, 'woodw', '#ff7a6a', '#f0604f', 'white', ('#5a6f8f', '#4a5d7c', 'scale'), 1.7, '#ffffff', ('yellow', 'white'), '#2f86e0', 2 + (g > 0), 1, 'gable', 'kites', '#2f86e0', sg=3.0)
    kite(k, (5.4, 2.3, -3.4), .5, '#ffd23e', '#ff4d42', 10, .6, 3); kite(k, (5.35, 2.5, -7.6), .5, '#4cc3f5', '#ffffff', -12, .6, 5, pat='stripe')
    with at(k, 5.0, -13.2, -76): clothesline(k, 4.8, 2.3, 2)
    with at(k, 5.0, -17.6): windsock(k, 4.6)
    with at(k, 6.4, -21.6, -78): picnic(k, '#ff4d42', 3, 5 + (g > 0))
    with at(k, 7.6, -20.6): tree(k, 4.6, 5, 1.75)
    with at(k, 5.05, -24.6, -46): easel(k, 'picnic', .9)
    with at(k, 6.2, -31.6): tulipfield(k, 9.4, 8.0, 9, ('#ffd23e', '#ff4d5e', '#ffffff', '#9a6bf0', '#ff8f22', '#ff8fc0'), 13, 3, 3)
    with at(k, 9.8, -26.0, -56): windmill(k, 6.6, 1.7, '#e8a02e', '#d18c1e', '#ffc928', 3.2, .5)
    fencerun(k, 5.6, -10.0, -16.8, 'woodd', 'rail', .95); fencerun(k, 5.6, -26.6, -36.6)
    with at(k, 7.6, -14.6, -30): sheep(k, seed=3); sheep(k, (1.6, 0, .6), 60, .86, 5)
    with at(k, 6.4, -38.2, -60): hay(k, .62, 1.1); hay(k, .62, 1.1, (1.3, 0, .1))
    for i, (x, z) in enumerate(((4.9, -1.2), (4.9, -10.6), (4.9, -27.4), (4.9, -37.6))): pinwheel(k, 1.5 + .2 * (i % 2), .46, (('#4cc3f5', '#ffffff', '#ff8f22', '#ffffff'), ('#ff4d42', '#ffd23e', '#12b8ae', '#ff7cb0'))[i % 2], 2.0 + .5 * i, (x, .10, z), -34)
    kite(k, (7.0, 8.2, -12.0), 1.0, '#ff7cb0', '#fff6e4', 16, seed=2, pat='dots'); kite(k, (6.4, 7.2, -28.0), .9, '#2f86e0', '#ffd23e', -18, seed=5)
    bg(k, [(14.5, -3, 'lime', 5.4, 1.9), (13.6, -13, 'round', 5.6, 2.0), (16.5, -20, 'tall', 7.0, 1.4), (16, -34, 'round', 5.6, 2.0), (18, -28, 'lime', 5.4, 1.9)]); hills(k, [(28, -8, 11, 6), (30, -30, 11, 5)], '#46b040', '#b4e45c')
    for i, (x, z, a, it) in enumerate(((4.5, -3.2, 80, ''), (4.5, -8.6, -50, 'flag'), (4.4, -15.6, -70, ''), (4.5, -19.2, -30, 'cap'), (4.4, -29.4, -50, 'hat'), (4.5, -34.8, -90, 'camera'))): stand_(k, x, z, 430 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-2.2, -6.0, -11.8, -14.2, -20.6, -26.0, -32.8, -38.6)): sit(k, 2.98, z, 460 + i * 3 + (g > 0))
    return SUN['windy']
# ── 5. 물놀이 공원: 파스텔 물놀이 기구 ──
def parkbase(k, g):
    coping(k, '#ffffff', '#ff9ec4', strip=('#ff9ec4', '#ffd0e2')); ground(k, 3.51, 9.8, 'any', color='#fff1e6', c2='#8fe6d8', pat='chips', map='top', gloss=.25); ground(k, 9.8, 30, 'grass', .06, dx=3, dz=4, lm=False)
    for z in SLOT[g]:
        with at(k, 3.62, z): q = cyl(.09, .09, 5.0, 10); k.put(q, 'any', color='#ff7cb0', c2='#ffffff', pat='stripe', uv=np.c_[q.uv[:, 1] * 1.2 + q.uv[:, 0], q.uv[:, 1]], gloss=.5); shiny(k, .20, 'yellow', (0, 5.1, 0), seg=10)
    across(k, g, flags, 5.0, .8, n=17, seed=1, cols=['pink', 'mint', 'yellow', 'lilac', 'sky', 'coral'])
def park1(k, g):
    parkbase(k, g)
    with at(k, 7.2, -11.6, -90): slidetower(k, 0 if g > 0 else 2, 5.6)
    with at(k, 5.6, -4.4, -60): mushroom(k, 2.5, 1.35, '#ff5a8a')
    with at(k, 7.0, -2.2, -60): mushroom(k, 1.9, .95, '#12b8ae')
    with at(k, 5.3, -20.6, -76): bucket(k)
    with at(k, 6.6, -28.2, -58): bigduck(k, 1.45)
    with at(k, 5.3, -25.2, -80): sprayarch(k)
    with at(k, 5.6, -34.0, -70): flamingo(k, 1.2)
    with at(k, 4.9, -15.8, -50): standsign(k, 'bigslide', 1.7, 1.75, 'purple')
    with at(k, 4.9, -31.4, -50): standsign(k, 'zone', 1.6, 1.7, 'teal')
    with at(k, 6.9, -37.8, -80): cabin(k, '#ff9ec4', '#fff6e4', seed=1); k.push((1.65, 0, 0)); cabin(k, '#8fe6d8', '#fff6e4', seed=2); k.pop(); k.push((-1.65, 0, 0)); cabin(k, '#cdb6ff', '#fff6e4', seed=3); k.pop()
    with at(k, 4.5, -7.4, -40): rings(k, 4, 2)
    with at(k, 4.6, -36.0, 20): rings(k, 3, 4)
    for x, z, h in ((8.9, -7.0, 6.2), (9.4, -22.6, 6.6), (9.0, -33.2, 6.0)):
        with at(k, x, z, x * 50): palm(k, h, 1.0, int(z), c='#1fae7c', c2='#6fe0a8')
    bg(k, [(13.6, -3, 'blossom', 5.0, 1.8), (13.6, -17, 'teal', 5.4, 1.9), (14.4, -27, 'blossom', 5.4, 1.9), (13.4, -36, 'teal', 5.0, 1.8), (17, -10, 'blossom', 5.6, 2.0)]); hills(k, [(27, -12, 9, 6), (29, -34, 10, 7)], '#4fbf6a', '#b9ec7c')
    for i, (x, z, a, it) in enumerate(((4.4, -5.6, 60, 'ring'), (4.5, -10.0, -60, ''), (4.4, -18.6, -40, 'ring'), (4.6, -23.2, -70, ''), (4.5, -29.6, 60, 'camera'), (4.6, -37.6, -60, 'ring'))): stand_(k, x, z, 490 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.6, -3.0, -8.6, -13.6, -16.8, -22.0, -27.0, -34.6)): sit(k, 2.98, z, 520 + i * 3 + (g > 0), item='ring' if i % 3 == 0 else '')
    return SUN['candy']
def park2(k, g):
    parkbase(k, g)
    with at(k, 8.2, -10.6, -84): castle(k, *(('#ffb3d1', '#ffffff', '#8f62f2') if g > 0 else ('#bfe3ff', '#ffffff', '#ff5a8a')))
    with at(k, 5.6, -19.4, -64): bigduck(k, 1.15, '#2f86e0')
    with at(k, 7.6, -17.8, -64): bigduck(k, .75, None)
    with at(k, 5.4, -24.2, -80): sprayarch(k, 1.3, ('#8f62f2', '#ff7cb0', '#ffc928'))
    with at(k, 7.6, -30.6, -90): slidetower(k, 1 if g > 0 else 3, 4.9)
    with at(k, 5.0, -2.6, -56): flamingo(k, 1.15)
    with at(k, 6.6, -2.0, -40): lounger(k, '#ff9ec4', '#fff6e4', '#4cc3f5'); parasol(k.push((.9, 0, -.4)), '#ff9ec4', '#fff6e4', 2.5, 1.4); k.pop(); lounger(k.push((1.8, 0, 0)), '#8fe6d8', '#fff6e4'); k.pop()
    with at(k, 4.9, -14.4, -50): standsign(k, 'lazy', 1.6, 1.7, 'sky')
    with at(k, 4.85, -27.0, -44): easel(k, 'onetime', .85)
    with at(k, 5.5, -37.6, -60): mushroom(k, 2.4, 1.3, '#8f62f2')
    with at(k, 4.6, -21.8, -30): rings(k, 4, 1)
    with at(k, 4.6, -34.6, 10): ballb(k, .42); ballb(k, .30, (.75, 0, .1), '#12b8ae', '#ffe04a')
    for x, z, h in ((9.2, -5.4, 6.2), (9.4, -22.0, 6.6), (9.2, -36.0, 6.2)):
        with at(k, x, z, x * 50): palm(k, h, 1.0, int(z), c='#1fae7c', c2='#6fe0a8')
    bg(k, [(13.8, -3, 'teal', 5.2, 1.8), (14.4, -14, 'blossom', 5.8, 2.0), (13.8, -25, 'teal', 5.4, 1.9), (13.8, -34, 'blossom', 5.4, 1.9), (17, -20, 'lime', 5.6, 2.0)]); hills(k, [(27, -8, 9, 7), (29, -28, 10, 6)], '#4fbf6a', '#b9ec7c')
    for i, (x, z, a, it) in enumerate(((4.4, -4.6, -60, 'ring'), (4.6, -7.2, 95, ''), (4.5, -12.6, 80, 'camera'), (4.4, -17.0, -40, ''), (4.5, -28.6, -60, 'ring'), (4.6, -35.8, -100, ''))): stand_(k, x, z, 550 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.2, -5.8, -9.6, -10.4, -16.0, -22.8, -31.0, -39.0)): sit(k, 2.98, z, 580 + i * 3 + (g > 0), item='ring' if i % 3 == 1 else '')
    return SUN['candy']
# ── 6. 노을 바닷가 ──
def beachbase(k, g):
    coping(k, '#d9a060', '#b97f44', 'plank', (3.2, 1), None, gloss=.12); ground(k, 3.07, 5.0, 'any', color='#dca568', c2='#c08848', pat='plank', map='toph', rep=(3.2, 1), gloss=.10); ground(k, 5.0, 13.5, 'sand', .10, .02, dx=1.7, dz=2.2); ground(k, 13.5, 34, 'sea', -.02, dx=3.4, dz=4, lm=False, gloss=.9)
    q = sheet(lambda u, v: (13.2 + .55 * u + .35 * np.sin(v * 34), .035, -40 * v), 3, 41); k.put(Prim(q[0], q[1] if q[2][:, 1].mean() > 0 else q[1][:, ::-1], np.abs(q[2]) * (0, 1, 0) + (0, 1e-3, 0)), 'any', color='#fff6e8', gloss=.3)
    for z in SLOT[g]:
        with at(k, 3.55, z): q = cyl(.075, .065, 5.2, 9); k.put(q, 'any', color='#c98a4a', c2='#a86c34', pat='rail', uv=q.uv * (1, 2.6)); shiny(k, .12, 'gold', (0, 5.28, 0), seg=8)
    across(k, g, bulbs, 5.15, .7, n=18, cols=('#ffd890', '#ffb070', '#ff9a7a'), r=.09)
    for z in (-2.0, -15.0, -28.0): torch(k, 1.7, True, (4.8, .1, z - (3 if g < 0 else 0)))
def beach1(k, g):
    beachbase(k, g)
    with at(k, 6.4, -8.6, -66): surfhut(k)
    with at(k, 7.2, -18.0, -64): campfire(k); [logseat(k.push((1.55 * np.cos(a), 0, 1.55 * np.sin(a)), 90 - np.degrees(a) + 0)) or animal(k, 610 + i * 5, (0, .38, 0), 180, .9, 'sit', item=['ice', '', 'cup'][i]) or k.pop() for i, a in enumerate((.4, 2.4, 4.4))]
    for x, z, h, l in ((5.9, -22.4, 5.8, -.9), (6.2, -25.9, 6.2, .8), (8.8, -4.0, 6.4, 1.2), (9.0, -31.0, 6.6, 1.3), (8.2, -38.4, 6.0, .9)):
        with at(k, x, z, 90 if x < 6.5 else 20): palm(k, h, l, int(z * 3))
    with at(k, 6.05, -24.15, -90): hammock(k, 3.4)
    with at(k, 6.0, -30.6, -40): sandcastle(k, 1.15)
    with at(k, 6.3, -34.6, -70): lounger(k, '#ff7a45', '#fff6e4', '#ffd23e'); parasol(k.push((.95, 0, -.3)), '#ff7a45', '#fff6e4', 2.6, 1.5); k.pop(); lounger(k.push((1.9, 0, 0)), '#ffc928', '#fff6e4'); k.pop()
    with at(k, 5.2, -13.6, -50): signb(k, 'beachway', 1.4, (0, 1.5, 0), 0, 'woodd', .10); k.put(cyl(.06, .06, 1.6, 7), 'woodd', (0, 0, -.06))
    with at(k, 10.6, -13.0, -40): rowboat(k, '#4cc3f5', '#fff6e4', 3.2, ('#ff7a45', '#fff6e4'))
    with at(k, 11.4, -28.0, -20): rowboat(k, '#ff7a45', '#fff6e4', 3.0)
    for i, (x, z, r) in enumerate(((12.4, -20, .9), (13.6, -21.5, 1.3), (12.8, -36, 1.1), (11.8, -2.0, .8), (13.9, -6, 1.4))):
        with at(k, x, z, 0, 0): rock(k, r, i)
    for i, (x, z) in enumerate(((5.5, -3.2), (6.2, -12.0), (5.6, -20.6), (5.7, -28.2), (6.6, -32.4), (5.6, -37.0))): (starfish(k, .20, ['#ff8f4a', '#ff7cb0'][i % 2], (x, .10, z)) if i % 2 else shell(k, .22, loc=(x, .10, z), ry=i * 50))
    for i, (x, z, a, it) in enumerate(((4.4, -5.0, 60, 'cup'), (4.5, -10.6, 80, ''), (4.4, -16.2, -60, ''), (4.5, -21.0, -40, 'flag'), (4.4, -29.4, -70, 'ice'), (4.6, -36.2, -50, ''))): stand_(k, x, z, 640 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.6, -3.4, -7.4, -12.6, -13.4, -19.4, -26.8, -33.4)): sit(k, 2.98, z, 670 + i * 3 + (g > 0), y=.17)
    return SUN['sunset']
def beach2(k, g):
    beachbase(k, g)
    for i, z in enumerate((-4.0, -7.2, -10.4)):
        with at(k, 6.6, z, -72): beachhut(k, ['#ff7a45', '#12a8b8', '#ffc02e'][i], '#fff6e4', seed=i)
    with at(k, 5.9, -15.8, -60): guardtower(k, '#ff8f22')
    with at(k, 6.0, -21.0, -64): lounger(k, '#12b8ae', '#fff6e4', '#ff7cb0'); parasol(k.push((.95, 0, -.3)), '#12b8ae', '#fff6e4', 2.6, 1.5); k.pop(); lounger(k.push((1.9, 0, 0)), '#ff7cb0', '#fff6e4'); k.pop()
    with at(k, 5.9, -26.4, -50): surfboard(k, '#ffc928', '#ff5a42', 2.3); surfboard(k.push((.7, 0, -.1)), '#4cc3f5', '#fff6e4', 2.2, 'stripe'); k.pop(); surfboard(k.push((1.4, 0, 0)), '#ff7cb0', '#8f62f2', 2.35); k.pop(); rod(k, (-.4, 1.15, -.16), (1.8, 1.15, -.16), .05, 'woodd'); [k.put(cyl(.06, .06, 1.4, 7), 'woodd', (x, 0, -.2)) for x in (-.4, 1.8)]
    with at(k, 7.6, -31.6, -64): 
        for i in range(9): box(k, (.52, .09, 2.0), (-2.2 + i * .55, .62, 0), 'wood', .02)
        for x in (-2.2, 0, 2.2): [k.put(cyl(.09, .09, 1.5, 8), 'woodd', (x, -.3, z)) for z in (-.95, .95)]; rope(k, (x, 1.1, .95), (x + 2.2, 1.1, .95), .10, .025) if x < 2 else None
        rowboat(k.push((.4, .05, -2.0), 6), '#ff4d42', '#fff6e4', 3.2, ('#4cc3f5', '#fff6e4')); k.pop()
    with at(k, 5.3, -35.0, -50): easel(k, 'sunset', .95)
    with at(k, 5.25, -19.0, -50): signb(k, 'boats', 1.4, (0, 1.5, 0), 0, 'woodd', .10); k.put(cyl(.06, .06, 1.6, 7), 'woodd', (0, 0, -.06))
    with at(k, 6.4, -38.2, -40): sandcastle(k, .95)
    for x, z, h, l in ((9.4, -13.2, 6.4, 1.2), (8.8, -23.6, 6.2, 1.0), (7.0, -36.2, 6.0, -.9), (9.6, -1.4, 6.0, 1.0)):
        with at(k, x, z, 30): palm(k, h, l, int(z * 3))
    for i, (x, z, r) in enumerate(((12.6, -9, 1.0), (13.8, -11, 1.4), (12.2, -26, .9), (13.6, -38, 1.3), (13.9, -18, 1.2))):
        with at(k, x, z, 0, 0): rock(k, r, i + 5)
    for i, (x, z) in enumerate(((5.4, -2.0), (5.7, -13.0), (5.6, -23.8), (6.0, -29.0), (5.6, -33.0))): (starfish(k, .20, ['#ff8f4a', '#ff7cb0'][i % 2], (x, .10, z)) if i % 2 == 0 else shell(k, .22, loc=(x, .10, z), ry=i * 50))
    for i, (x, z, a, it) in enumerate(((4.4, -5.6, -60, 'ring'), (4.5, -9.0, -40, ''), (4.4, -13.4, -70, 'glass'), (4.5, -23.6, -60, 'ice'), (4.4, -30.2, -50, 'camera'), (4.5, -34.2, 70, ''))): stand_(k, x, z, 700 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.0, -7.4, -11.4, -17.0, -19.6, -20.4, -28.4, -37.6)): sit(k, 2.98, z, 730 + i * 3 + (g > 0), y=.17)
    return SUN['sunset']
# ── 7. 비밀의 숲: 나무 위의 집·버섯·폭포·미로 ──
def forestbase(k, g):
    coping(k, '#c9c2ae', '#9aa08c', 'cobble', (4.2, 4.2), None, r=.12, gloss=.1); ground(k, 3.07, 5.2, 'any', color='#d8b98a', c2='#b08c5e', pat='cobble', map='top', rep=(2.4, 2.4), gloss=.03); ground(k, 5.2, 30, 'grass', .10, .4, dx=2.4, dz=2.6, color='#2f9a44', c2='#7cc84c')
    for i in range(9): z = -2.2 - i * 4.4; rock(k.push((3.45, .02, z)), .20 + .10 * (i % 3), i); k.pop(); fern(k.push((3.62, .08, z - 1.3)), .42, i, n=6); k.pop()
    for i in range(7): z = -3.4 - i * 5.6; s = k.small; lotus(k, (2.36, .035, z), .27, i % 2 == 0, i, i * 50); lotus(k, (2.28, .03, z - .62), .20, False, i, i * 80)
    for z in SLOT[g]:
        with at(k, 3.75, z): k.put(tube(smooth([(0, -.1, 0), (.10, 1.6, .05), (-.08, 3.2, 0), (0, 4.9, 0)], 9), np.linspace(.15, .09, 9), 8), 'any', color='#a8744a', c2='#7d5031', pat='bark', gloss=0.)
    for z in SLOT[g]:
        if g > 0:
            rope(k, (3.75, 4.8, z), (-3.75, 4.8, z), .55, .035, '#5f9a4a', '#3f7a3a', 17); [jar(k, (x, 4.8 - 2.2 * (1 - (x / 3.75) ** 2) - .62 + .22 * 0, z)) for x in ()]
            for i, x in enumerate(np.linspace(-3.0, 3.0, 9)): y = 4.8 - 2.2 * .25 * (1 - (x / 3.75) ** 2) * 1.0; f = lambda u, v, x=x, y=y: (x + (u - .5) * .16 * np.sin(np.pi * min(1, v + .08)), y - (.45 + .22 * (i % 3)) * v, z + .05 * np.sin(v * 5 + x)); q = sheet(f, 3, 5, True); k.put(q, 'leafy', sway=q.uv[:, 1] * .6); daisy(k, ['white', 'pink', 'yellow'][i % 3], 0, 1.3, (x, y - .02, z + .06), False, 80)
def forest1(k, g):
    forestbase(k, g)
    with at(k, 7.6, -11.6, -66): treehouse(k, 1)
    ropebridge(k, (7.4, 3.15, -14.0), (8.8, 3.3, -22.6), .8, .30)
    with at(k, 8.9, -24.2): bigtree(k, 8.2, .85, 5, 3.0)
    with at(k, 6.9, -3.4, -40): bigtree(k, 7.4, .8, 3, 2.7, '#3aa84a', '#b4e45c', True)
    for x, z, h, r, c, s in ((5.6, -6.6, 1.1, .75, '#ff4d42', 1), (6.4, -7.5, 1.7, 1.05, '#ff8f22', 2), (5.3, -7.7, .55, .40, '#ffc928', 3), (5.7, -17.2, .9, .62, '#ff7cb0', 4), (6.5, -17.9, 1.5, .95, '#8f62f2', 5), (5.4, -30.4, 1.2, .8, '#ff4d42', 6), (6.2, -31.3, .7, .5, '#ff8f22', 7), (5.4, -38.4, .9, .65, '#ff7cb0', 8)): shroom(k, h, r, c, (x, .12, z), s)
    with at(k, 6.1, -20.6, -70): hollowlog(k)
    with at(k, 9.4, -33.6, -64): cliff(k, 7.0, 5.6, 3)
    with at(k, 5.0, -14.6, -44): easel(k, 'shh', .9)
    with at(k, 5.0, -27.4, -46): signb(k, 'ways', 1.35, (0, 1.5, 0), 0, 'woodd', .09); k.put(cyl(.06, .05, 1.7, 7), 'woodd', (0, 0, -.06)); fern(k, .6, 3)
    for i, z in enumerate((-4.9, -9.6, -19.0, -25.6, -35.6)): lanternpost(k, 2.0, loc=(4.9, .1, z))
    for i, (x, z, r) in enumerate(((5.7, -9.4, .8), (6.0, -13.2, .7), (5.9, -22.6, .8), (6.1, -26.2, .9), (5.6, -33.6, .7), (6.6, -36.2, .9), (5.5, -1.6, .8))):
        with at(k, x, z): fern(k, r, i)
    for i, (x, z, r) in enumerate(((6.0, -15.6, .55), (6.6, -28.6, .7), (6.0, -39.4, .6), (7.8, -37.6, .8))):
        with at(k, x, z): bush(k, r, i, fl=('white', 'pink') if i % 2 else ('yellow', 'white'))
    bg(k, [(12.5, -5, 'teal', 8.0, 2.6), (13.4, -14, 'round', 9.0, 2.8), (14.5, -21, 'teal', 8.4, 2.7), (12.8, -28.5, 'cone', 9.0, 2.1), (15, -37, 'round', 8.6, 2.8), (17.5, -9, 'cone', 10, 2.3), (18, -30, 'teal', 9, 2.9)])
    for i, (x, z, a, it) in enumerate(((4.4, -3.2, -40, ''), (4.5, -8.4, -70, 'camera'), (4.3, -16.2, -50, ''), (4.5, -21.6, -90, 'hat'), (4.4, -28.8, -40, ''), (4.5, -36.6, -70, 'hat'))): stand_(k, x, z, 760 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.2, -6.4, -10.8, -13.4, -18.4, -23.8, -31.6, -38.8)): sit(k, 2.98, z, 790 + i * 3 + (g > 0), y=.19)
    return SUN['forest']
def forest2(k, g):
    forestbase(k, g)
    for z, w in ((-3.2, 5.2), (-15.6, 5.0)):
        with at(k, 5.9, z): hedgewall(k, w, 1.75, .85, ('white', 'pink', 'yellow'), seed=int(-z))
    with at(k, 7.9, -9.4): hedgewall(k, 9.5, 2.1, .9, seed=4)
    with at(k, 6.0, -9.4, -90): 
        for x in (-1.15, 1.15): box(k, (.5, 2.5, .5), (x, 1.25, 0), 'stoneb', .06); k.put(blob((.42, .38, .42), .08, 3, 12, 8), 'hedge', (x, 2.75, 0))
        archband(k, 1.0, 1.42, .55, 1.9, 'hedge', 0, 180, 17); signb(k, 'maze', 2.0, (0, 3.55, .20), 0, 'woodd', .10); [daisy(k, ['pink', 'white', 'yellow'][i % 3], 0, 1.3, (1.24 * np.cos(a), 1.9 + 1.24 * np.sin(a), .30), False, 88) for i, a in enumerate(np.linspace(.2, 2.94, 9))]
    with at(k, 8.6, -24.8, -66): cliff(k, 7.4, 6.0, 8, 1.9)
    with at(k, 8.2, -34.6, -70): treehouse(k, 4)
    with at(k, 7.4, -19.0): bigtree(k, 7.8, .8, 9, 2.8, '#3aa84a', '#b4e45c', True)
    with at(k, 5.9, -30.0, -50): hollowlog(k, 1.7, .40)
    for x, z, h, r, c, s in ((5.4, -20.8, 1.3, .85, '#8f62f2', 11), (6.2, -21.7, .7, .5, '#ff7cb0', 12), (5.3, -28.2, .8, .55, '#ff4d42', 13), (5.5, -38.0, 1.4, .9, '#ff8f22', 14), (6.4, -38.8, .8, .55, '#ff4d42', 15)): shroom(k, h, r, c, (x, .12, z), s)
    with at(k, 5.0, -32.4, -46): signb(k, 'treehouse', 1.5, (0, 1.5, 0), 0, 'woodd', .09); k.put(cyl(.06, .05, 1.7, 7), 'woodd', (0, 0, -.06))
    for i, z in enumerate((-1.0, -6.4, -12.6, -22.6, -36.4)): lanternpost(k, 2.0, loc=(4.9, .1, z))
    for i, (x, z, r) in enumerate(((5.3, -18.8, .8), (5.6, -23.4, .8), (5.9, -26.6, .9), (6.3, -31.6, .7), (5.6, -36.0, .8), (5.2, -12.8, .55))):
        with at(k, x, z): fern(k, r, i + 9)
    bg(k, [(12.5, -4, 'teal', 8.4, 2.6), (12.4, -13, 'round', 8.6, 2.7), (14.5, -19, 'cone', 9.4, 2.2), (14.5, -29, 'teal', 8.8, 2.8), (13.6, -39, 'round', 8.4, 2.7), (17.5, -9, 'round', 9.6, 2.9), (18, -34, 'cone', 10, 2.3)])
    for i, (x, z, a, it) in enumerate(((4.4, -4.4, -60, ''), (4.5, -8.2, 95, 'flag'), (4.3, -13.8, -50, ''), (4.5, -18.0, -90, ''), (4.4, -25.0, 80, 'camera'), (4.5, -34.0, -40, ''))): stand_(k, x, z, 820 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-2.0, -7.4, -11.6, -16.4, -21.6, -27.4, -31.0, -39.0)): sit(k, 2.98, z, 850 + i * 3 + (g > 0), y=.19)
    return SUN['forest']
# ── 8. 바닷속 유리 터널 ──
def aquabase(k, g):
    coping(k, '#3f8fd8', '#bfeaff', 'tile', (2, 2), ('#1f5fa8', '#7fd0ff'), gloss=.7); ground(k, 3.51, 5.0, 'any', color='#2f78c0', c2='#8fd8ff', pat='hexa', map='top', rep=(1.8, 1.8), gloss=.5); ground(k, 5.0, 30, 'any', -.05, .5, dx=2.2, dz=2.4, color='#7fc4c8', c2='#4a9ab4', pat='sand'); q = tube([(3.60, .13, z) for z in np.linspace(0, -40, 15)], .035, 5, False); k.put(q, 'lit', color='#8ff0ff')
    for z in ((-4, -12, -20, -28, -36) if g > 0 else (-2, -10, -18, -26, -34)):
        with k.push((0, 0, z)): rib(k, g)
    for y, x in ((3.6, 4.0), (1.9, 4.86)): k.put(tube([(x, y, z) for z in np.linspace(0, -40, 15)], .055, 6, False), 'any', color='#2f7fc0', gloss=.9)
def fishes(k, L):
    P_ = [('#ff8f22', '#fff6e4', 'stripe'), ('#ffd23e', '#4cc3f5', 'stripe'), ('#ff7cb0', '#fff0b8', 'dots'), ('#8f62f2', '#ffd23e', 'stripe'), ('#2fd0b8', '#fff6e4', 'chevron')]
    for i, (x, y, z, s, a) in enumerate(L): fish(k, s, *P_[i % 5], (x, y, z), a, i)
def aqua1(k, g):
    aquabase(k, g)
    for i, (x, z, w, n) in enumerate(((6.4, -3.4, 2.6, 8), (7.2, -9.8, 3.0, 10), (6.6, -16.4, 2.6, 9), (7.6, -23.8, 3.2, 10), (6.4, -31.4, 2.6, 9), (7.4, -38.0, 3.0, 9))):
        with at(k, x, z, -70, .02): corals(k, i * 3 + (g > 0), w, n)
    turtle(k, 1.25, (6.6, 3.6, -8.4), -150, 14); turtle(k, .8, (8.6, 5.4, -12.6), -140, 10); turtle(k, 1.0, (7.4, 4.6, -29.6), 30, -12)
    school_(k, 9, 1.7, 0, .30, '#ffc928', '#4cc3f5', .40, (7.6, 3.6, -18.6)); school_(k, 8, 1.4, 0, .26, '#ff7cb0', '#fff0b8', -.5, (7.2, 5.6, -24.2), 'dots'); school_(k, 8, 1.6, 0, .28, '#ff8f22', '#fff6e4', .45, (7.8, 3.2, -35.0))
    for i, (x, z, h) in enumerate(((9.4, -5.4, 5.6), (10.4, -14.6, 6.4), (9.8, -20.4, 5.8), (10.6, -28.4, 6.6), (9.6, -34.0, 5.6), (8.8, -1.0, 5.0))):
        with at(k, x, z, 0, .1): kelp(k, h, i, 4)
    whale(k, 1.9, (17.5, 8.2, -20.0), -128, '#4a8fe0', False, 6)
    for i, (n, z) in enumerate((('aquarium', -1.6), ('turtle', -13.4), ('octopus', -25.4), ('whale', -37.4))):
        with at(k, 4.55, z, -52): standsign(k, n, 1.15 if i else 1.5, 1.62, 'navy')
    fishes(k, [(5.9, 2.4, -5.8, .34, 200), (6.3, 1.7, -12.8, .30, 160), (5.8, 3.0, -21.6, .36, 190), (6.4, 2.2, -27.2, .30, 20), (5.9, 2.7, -33.2, .34, 170)])
    for i, (x, z, r) in enumerate(((8.4, -6.8, 1.0), (9.0, -17.6, 1.4), (8.6, -26.6, 1.1), (9.2, -36.4, 1.3), (12.6, -11, 2.0), (13, -31, 2.2))):
        with at(k, x, z, 0, 0): rock(k, r, i, .8, '#6f92b0', '#4f6f94')
    for i, (x, z, a, it) in enumerate(((4.45, -3.8, 60, 'camera'), (4.5, -7.6, 80, ''), (4.4, -15.6, 95, ''), (4.5, -19.0, 70, 'glass'), (4.4, -27.6, 100, ''), (4.5, -33.0, 80, 'cap'))): stand_(k, x, z, 880 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-5.8, -9.0, -11.2, -17.4, -21.2, -23.4, -30.0, -35.0)): sit(k, 2.98, z, 910 + i * 3 + (g > 0))
    return SUN['aqua']
def aqua2(k, g):
    aquabase(k, g)
    with at(k, 10.2, -12.6, -40, -.3): shipwreck(k, 1.05)
    with at(k, 6.3, -9.0, -66, .05): chest(k, 1.25)
    for i, (x, z, w, n) in enumerate(((6.2, -2.6, 2.4, 8), (6.3, -18.6, 2.8, 9), (6.8, -26.6, 3.0, 10), (6.3, -34.0, 2.6, 9), (8.6, -38.4, 3.0, 9))):
        with at(k, x, z, -70, .02): corals(k, i * 3 + 7 + (g > 0), w, n)
    for i, (x, y, z, s) in enumerate(((6.4, 3.9, -22.0, 1.0), (7.6, 5.4, -24.6, 1.25), (6.8, 2.9, -26.2, .75), (8.6, 4.4, -28.4, 1.05), (6.2, 5.2, -30.4, .8), (9.2, 6.4, -21.0, .95))): jelly(k, s, ['#ff8fe0', '#8fd8ff', '#c8a0ff', '#ffc27a'][i % 4], (x, y, z), i)
    turtle(k, 1.05, (6.5, 3.3, -36.2), -150, 12); school_(k, 9, 1.6, 0, .30, '#ff8f22', '#fff6e4', .42, (7.4, 4.2, -4.6)); school_(k, 8, 1.5, 0, .26, '#ffc928', '#4cc3f5', -.5, (7.2, 5.4, -16.4))
    for i, (x, z, h) in enumerate(((9.4, -3.0, 5.6), (9.8, -20.4, 6.0), (10.6, -25.4, 6.6), (9.6, -32.0, 6.2), (10.4, -36.4, 5.6))):
        with at(k, x, z, 0, .1): kelp(k, h, i + 6, 4)
    for i, (n, z) in enumerate((('jelly', -21.0), ('turtle', -34.8), ('aquarium', -11.4))):
        with at(k, 4.55, z, -52): standsign(k, n, 1.15 if i < 2 else 1.5, 1.62, 'navy')
    fishes(k, [(5.9, 2.6, -6.8, .34, 170), (6.1, 1.9, -14.6, .30, 200), (5.8, 2.2, -29.0, .32, 20), (5.9, 3.1, -39.0, .36, 190)])
    for i, (x, z, r) in enumerate(((8.6, -6.4, 1.0), (8.2, -17.0, 1.1), (9.0, -30.0, 1.3), (12.8, -5, 2.0), (13.4, -24, 2.2), (12.6, -35, 1.8))):
        with at(k, x, z, 0, 0): rock(k, r, i + 5, .8, '#6f92b0', '#4f6f94')
    for i, (x, z, a, it) in enumerate(((4.45, -4.6, 80, ''), (4.5, -8.2, 95, 'camera'), (4.4, -14.0, 70, ''), (4.5, -23.6, 90, 'glass'), (4.4, -28.8, 80, ''), (4.5, -37.0, 100, ''))): stand_(k, x, z, 940 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.4, -6.4, -12.4, -16.2, -17.0, -25.4, -30.8, -32.4)): sit(k, 2.98, z, 970 + i * 3 + (g > 0))
    return SUN['aqua']
# ── 9. 등불 야시장 ──
def nightbase(k, g):
    coping(k, '#a8643a', '#7f4a2a', 'plank', (3.2, 1), None, gloss=.25); ground(k, 3.07, 9.6, 'any', color='#8c8fb0', c2='#5f6288', pat='cobble', map='top', rep=(2.2, 2.2), gloss=.12); ground(k, 9.6, 30, 'grass', .06, dx=3, dz=4, lm=False, color='#2c7a4a', c2='#4fa85a')
    for i in range(9): paperlantern(k, .13, ['#ffc24a', '#ff8f6a'][i % 2], (3.42, .52, -2.2 - i * 4.4), True, .7, False, True); k.put(cyl(.09, .10, .14, 8, .02), 'woodd', (3.42, .10, -2.2 - i * 4.4))
    for z in SLOT[g]:
        with at(k, 3.62, z): q = cyl(.085, .075, 5.1, 9); k.put(q, 'any', color='#a83a2c', gloss=.3); shiny(k, .13, 'gold', (0, 5.2, 0), seg=9)
    across(k, g, lanternrow, 5.05, .55, n=9, r=.25, step=2)
    for i in range(6): lanternboat(k, ['#ffc24a', '#ff9a6a', '#ffd88a'][i % 3], (2.30 - .22 * (i % 2), .0, -4.6 - i * 6.4), i * 60, .95)
def litHouse(k, seed=0, w=4., floors=2, c=0): W = [('#d98a6a', '#c0745a', '#5a3f8f'), ('#7a86c8', '#6472b8', '#a83a4c'), ('#c8a06a', '#b08a58', '#2f5f9a'), ('#a87ab0', '#94669c', '#2f7a7a')][c % 4]; house(k, w, 3.2, 3.05, 'plaster', W[0], W[1], '#f0dcc0', (W[2], lin(W[2]) * .75, 'barrel'), 1.4, '#6a3f2a', ('pink', 'yellow'), '#a8432f', seed, floors, 'gable', None, None, '#ffd078', 'x', 'arch', True, floors > 1)
def night1(k, g):
    nightbase(k, g)
    with at(k, 5.9, -4.8, -72): stall(k, 'tea', '#c8362c', '#ffe0a8', 1, 3.4, 'tea')
    with at(k, 5.9, -12.2, -72): stall(k, 'lantern', '#6a4fc0', '#ffd0e8', 2, 3.6, 'lantern')
    with at(k, 6.0, -26.0, -72): stall(k, 'games', '#1f7f8f', '#ffe0a8', 3, 3.4, 'games')
    with at(k, 7.2, -19.2, -70): lanternanimal(k, 'fish', 1.45, '#ff8f4a')
    with at(k, 6.2, -33.2, -66): lanternanimal(k, 'rabbit', 1.05)
    for i, (x, z, c, f) in enumerate(((10.4, -3.6, 0, 2), (10.6, -9.4, 1, 2), (10.8, -15.4, 2, 1), (10.4, -23.6, 3, 2), (10.6, -30.2, 0, 2), (10.2, -36.8, 1, 1))):
        with at(k, x, z, -84): litHouse(k, i, 4.2, f, c)
    with at(k, 5.2, -16.0, 20): cafeset(k, 21, '#c8362c', '#ffe0a8', None, 2); paperlantern(k, .16, '#ffc24a', (0, 1.25, 0), True, .8, False)
    with at(k, 5.3, -37.4, -60): bench(k, 'red')
    with at(k, 4.9, -30.0, -46): signb(k, 'market', 1.7, (0, 1.7, 0), 0, 'gold', .10); [k.put(cyl(.05, .05, 1.5, 7), 'any', (x, 0, -.06), color='#8a3a2a') for x in (-.6, .6)]
    s = SLOT[g]; lanternrow(k, (3.62, 4.95, s[0]), (7.0, 4.6, s[0] - 6), .45, 6, r=.20); lanternrow(k, (3.62, 4.95, s[1]), (6.8, 4.6, s[1] - 6), .45, 6, r=.20)
    for i, (x, z, a, it) in enumerate(((4.5, -5.6, 100, 'cup'), (4.6, -11.4, 95, ''), (4.4, -21.6, 60, 'camera'), (4.6, -26.8, 100, 'ring'), (4.4, -32.0, 70, ''), (4.5, -35.4, -60, 'balloon'))): stand_(k, x, z, 1000 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.2, -7.6, -9.4, -14.0, -18.4, -23.2, -28.8, -38.6)): sit(k, 2.98, z, 1030 + i * 3 + (g > 0), item='cup' if i % 3 == 0 else '')
    return SUN['night']
def night2(k, g):
    nightbase(k, g)
    with at(k, 7.2, -11.6, -60): wishtree(k, 2)
    with at(k, 5.0, -7.2, -46): easel(k, 'wish', .9)
    with at(k, 7.4, -3.4, -70): lanternanimal(k, 'moon', 1.35, '#ffe07a')
    with at(k, 5.9, -19.6, -72): stall(k, 'tea', '#1f7f8f', '#ffe0a8', 4, 3.4, 'tea')
    with at(k, 5.9, -34.6, -72): stall(k, 'lantern', '#c8362c', '#ffe0a8', 5, 3.5, 'lantern')
    with at(k, 6.6, -27.0, -76):
        for i in range(8): box(k, (.62, .10, 3.2), (-2.3 + i * .66, .30, -.4), 'any', .02, color='#a8643a', c2='#7f4a2a', pat='plank', map='box', rep=(1, 3))
        for x in (-2.6, 2.6): paperlantern(k, .20, '#ff8fb8', (x, 1.9, 1.0), True, 1.1); k.put(cyl(.05, .05, 2.0, 7), 'any', (x, 0, 1.0), color='#a83a2c')
        rowboat(k.push((0, .32, -.6), 8), '#a83a2c', '#ffd23e', 3.3); paperlantern(k, .26, '#ffc24a', (.1, 1.7, 0), True, 1.4); k.put(tube([(.1, .4, 0), (.1, 1.75, 0)], .03, 5), 'woodd'); k.pop()
    for i, (x, z, c, f) in enumerate(((10.8, -5.6, 2, 2), (11.4, -12.6, 3, 1), (10.6, -19.4, 1, 2), (10.8, -25.6, 0, 2), (10.6, -31.8, 3, 2), (10.4, -38.0, 2, 1))):
        with at(k, x, z, -84): litHouse(k, i + 7, 4.2, f, c)
    with at(k, 5.3, -15.4, 10): cafeset(k, 23, '#6a4fc0', '#ffd0e8', None, 2); paperlantern(k, .16, '#ff8fb8', (0, 1.25, 0), True, .8, False)
    with at(k, 5.2, -31.0, -60): bench(k, 'red')
    s = SLOT[g]; lanternrow(k, (3.62, 4.95, s[0]), (7.0, 4.8, s[0] - 6), .45, 6, r=.20); lanternrow(k, (3.62, 4.95, s[1]), (6.8, 4.6, s[1] - 6), .45, 6, r=.20)
    for i, (x, z, a, it) in enumerate(((4.5, -4.4, 70, ''), (4.5, -9.6, 85, 'flag'), (4.4, -13.2, 60, ''), (4.6, -20.4, 100, 'cup'), (4.4, -24.2, -40, 'camera'), (4.6, -35.4, 100, ''))): stand_(k, x, z, 1060 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-2.0, -6.0, -11.4, -17.2, -18.0, -28.0, -32.4, -37.0)): sit(k, 2.98, z, 1090 + i * 3 + (g > 0), item='cup' if i % 3 == 1 else '')
    return SUN['night']
# ── 10. 결승 경기장 ──
def arenabase(k, g):
    coping(k, '#ffffff', '#2f6fe0', strip=('#2f6fe0', '#ffd23e')); floats(k, ('#ffd23e', '#2f6fe0', '#fffaf0', '#ff4d42')); ground(k, 3.51, 7.0, 'any', color='#2f5fc0', c2='#244c9e', pat='tile', map='top', rep=(1.4, 1.4), gloss=.35); ground(k, 7.0, 30, 'any', .06, dx=3, dz=4, lm=False, color='#263f7a', c2='#1f3468', pat='tile', map='top', rep=(1, 1))
    q = tube([(3.60, .13, z) for z in np.linspace(0, -40, 15)], .03, 5, False); k.put(q, 'lit', color='#ffe07a')
    for z in SLOT[g]:
        with at(k, 3.62, z): q = cyl(.08, .07, 5.6, 10); k.put(q, 'any', color='#ffc23a', gloss=.8); star(k, .22, 'gold', (0, 5.8, 0), .12, 90)
    across(k, g, flags, 5.5, .8, n=19, seed=2, cols=['red', 'white', 'sky', 'yellow', 'green', 'white', 'purple', 'orange'])
def arena1(k, g):
    arenabase(k, g)
    for i, z in enumerate((-5.2, -15.0, -24.8, -34.6)):
        with at(k, 6.1, z): stand(k, 9.0, 4, 11 + i * 3 + (g > 0), '#3f7fe8', '#eef4ff', ('#ffc928', '#ff5a42') if i % 2 else ('#ff5a42', '#ffc928'), .92)
    for i, z in enumerate((-10.1, -29.7)):
        with at(k, 7.6, z): floodlight(k, 9.0, 0, True)
    for i, (n, z) in enumerate((('ad1', -3.0), ('gogo', -7.2), ('ad2', -13.0), ('team', -17.2), ('ad3', -22.8), ('ad4', -27.0), ('gogo', -32.6), ('ad1', -36.8))):
        with at(k, 5.25, z, -90): adboard(k, n, 3.0 if n not in ('gogo', 'team') else 2.6)
    for i, z in enumerate((-10.1, -19.9, -29.7, -39.5)):
        with at(k, 9.6, z): flagpole(k, 7.4, ['#ff4d42', '#52c648', '#4cc3f5', '#ffc928'][i], '#ffffff', i, ['stripe', 'dots', 'stripe', 'check'][i], 1.6)
    with at(k, 4.4, -19.9, -50): cannon(k)
    with at(k, 4.4, -39.2, -50): cannon(k, '#4cc3f5')
    for i, (x, z, a, it) in enumerate(((4.5, -1.4, -60, 'flag'), (4.4, -10.0, -40, 'camera'), (4.5, -11.4, -70, ''), (4.5, -21.4, -50, 'flag'), (4.4, -29.6, -40, 'camera'), (4.5, -31.0, -80, 'cap'))): stand_(k, x, z, 1120 + i * 7 + (g > 0) * 3, a, item=it)
    return SUN['arena']
def arena2(k, g):
    arenabase(k, g)
    with at(k, 7.6, -5.0, -74): bigscreen(k, 6.6)
    with at(k, 5.5, -11.8, -66): podium(k, 1.15); s = [animal(k, 1150 + i * 11, (x, h, 0), 0, 1.0, 'stand', item='flag' if i == 1 else '') for i, (x, h) in enumerate(((0, 1.05), (-1.15, .72), (1.15, .50)))]
    for i, z in enumerate((-19.4, -29.2)):
        with at(k, 6.1, z): stand(k, 9.0, 4, 41 + i * 3 + (g > 0), '#3f7fe8', '#eef4ff', ('#ffc928', '#ff5a42'), .92)
    for i, (z, c) in enumerate(((-36.0, '#ff4d42'), (-39.0, '#2f86e0'))):
        with at(k, 6.0, z, -86): tent(k, c)
    with at(k, 7.8, -14.4): floodlight(k, 9.0)
    with at(k, 7.8, -34.3): floodlight(k, 9.0)
    for i, (n, z) in enumerate((('ad4', -2.4), ('ad2', -6.0), ('ad3', -17.4), ('gogo', -21.4), ('ad1', -27.2), ('team', -31.2))):
        with at(k, 5.25, z, -90): adboard(k, n, 3.0 if n not in ('gogo', 'team') else 2.6)
    for i, z in enumerate((-1.0, -9.6, -24.3)):
        with at(k, 9.6, z): flagpole(k, 7.4, ['#8f62f2', '#ff8f22', '#ff7cb0'][i], '#ffffff', i, ['stripe', 'dots', 'check'][i], 1.6)
    with at(k, 4.5, -8.6, -50): cannon(k, '#ffc928')
    with at(k, 4.5, -24.4, -50): cannon(k)
    for i, (x, z, a, it) in enumerate(((4.5, -14.2, -40, 'camera'), (4.4, -15.6, 80, ''), (4.5, -25.8, -50, 'flag'), (4.4, -34.2, -40, 'camera'), (4.5, -35.6, -70, 'cap'), (4.6, -38.6, -50, 'flag'))): stand_(k, x, z, 1180 + i * 7 + (g > 0) * 3, a, item=it)
    return SUN['arena']
# ══ 월드 2 「Jungle River」 ══
# ── 2-1. 강가 나루 마을: 기둥 위의 대나무 집, 폭포, 돌 얼굴 ──
def banana(k, h=2.6, seed=0, c='#2f9f4a', c2='#9ae05a'):
    """잎이 넓은 바나나 나무"""
    g = R_(seed); q = tube(smooth([(0, 0, 0), (.05, h * .5, .03), (0, h, 0)], 7), np.linspace(.15, .09, 7), 8); k.put(q, 'any', color='#9fcf6a', c2='#6fae4a', pat='bark', uv=q.uv * (1, 2), gloss=0.)
    for i in range(7): a = i / 7 * TAU + g.uniform(-.3, .3); L = h * g.uniform(.62, .82); dr = g.uniform(.55, .95); f = lambda u, v, a=a, L=L, dr=dr: (lambda x, y, w: (x * np.cos(a) - w * np.sin(a), h + y, x * np.sin(a) + w * np.cos(a)))(L * v, L * (.75 * v - dr * v * v), (u - .5) * L * .46 * np.sin(np.pi * min(1, v * .9 + .08)) ** .7); q = sheet(f, 3, 8, True); k.put(q, 'any', color=c, c2=c2, pat='chevron', uv=np.c_[q.uv[:, 0], -q.uv[:, 1] * 9 + np.abs(q.uv[:, 0] - .5)], sway=np.clip(q.uv[:, 1], 0, 1) * .4)
    for j in range(5): k.put(ball((.06, .15, .06), 7, 5), 'yellow', (.16 * np.cos(j * 1.3), h - .28 - .05 * j, .16 * np.sin(j * 1.3)), (0, 0, 20))
def vines(k, w=3., L=2.2, seed=0, n=7):
    """위에서 늘어진 덩굴 발"""
    g = R_(seed)
    for i in range(n): x = (i / (n - 1) - .5) * w; l = L * g.uniform(.5, 1.); f = lambda u, v, x=x, l=l: (x + (u - .5) * .20 * np.sin(np.pi * min(1, v + .1)) + .06 * np.sin(v * 6 + x), -l * v, .06 * np.sin(v * 5 + x * 3)); q = sheet(f, 3, 6, True); k.put(q, 'leafy', sway=q.uv[:, 1] * .7); i % 2 == 0 and daisy(k, ['pink', 'yellow', 'white'][i % 3], 0, 1.3, (x, -l * .6, .08), False, 80)
def idol(k, h=2.6, seed=0):
    """웃는 돌 얼굴(이끼 낀)"""
    k.put(rbox((1.5, h, 1.2), .22, 2), 'rockm', (0, h / 2, 0), color='#b7b2a2', c2='#8c9088'); k.put(rbox((1.75, .34, 1.4), .12), 'rockm', (0, h + .10, 0), color='#a9a49a', c2='#7f8590'); k.put(blob((.9, .22, .7), .2, seed, 10, 6), 'hedge', (0, h + .32, 0))
    for s in (-1, 1): k.put(ball((.20, .24, .08), 10, 7), 'navy', (s * .36, h * .66, .60)); k.put(ball((.06, .07, .04), 6, 5), 'white', (s * .40, h * .70, .66)); k.put(rbox((.44, .09, .08), .03), 'rockm', (s * .36, h * .82, .62), (0, 0, -8 * s), color='#8c9088', c2='#70766e')
    k.put(rbox((.30, .52, .26), .10), 'rockm', (0, h * .50, .64), color='#c4bfae', c2='#9a9c92'); q = tube(smooth([(-.42, h * .30, .62), (-.2, h * .22, .66), (.2, h * .22, .66), (.42, h * .30, .62)], 9), .05, 6); k.put(q, 'navy'); fern(k.push((.6, 0, .7)), .5, seed); k.pop()
def stilthut(k, seed=0, lit='#ffc46a', c='#ff8f22'):
    """기둥 위의 대나무 집과 사다리"""
    w, d, y = 3.2, 2.6, 1.5
    for x in (-w / 2, w / 2):
        for z in (-d / 2, d / 2): q = cyl(.10, .09, y + 2.2, 8); k.put(q, 'any', (x, 0, z), color='#c9a24a', c2='#a8842f', pat='rail', uv=q.uv * (1, 4))
    box(k, (w + .7, .16, d + .7), (0, y, 0), 'wood', .04); box(k, (w, 2.0, .10), (0, y + 1.05, -d / 2), 'any', .02, color='#e0c070', c2='#c09a48', pat='rail', map='box', rep=(5, 5))
    for s in (-1, 1): box(k, (.10, 2.0, d), (s * w / 2, y + 1.05, 0), 'any', .02, color='#e0c070', c2='#c09a48', pat='rail', map='box', rep=(5, 5))
    box(k, (w, .8, .10), (0, y + .46, d / 2), 'any', .02, color='#d8b660', c2='#b89040', pat='rail', map='box', rep=(5, 5)); thatch(k, 2.75, 1.7, y + 2.1, (0, 0, 0), 3, .86); k.lamp((0, y + 1.5, 0), lit, .5, 1.2); k.put(ball(.12, 9, 6), 'lit', (0, y + 1.75, 0), color=lit)
    for s in (-1, 1): rod(k, (s * .3, 0, d / 2 + 1.0), (s * .3, y + .1, d / 2 + .36), .045, 'any', color='#c9a24a')
    for i in range(5): t = (i + .5) / 5; rod(k, (-.3, y * t, d / 2 + 1.0 - .64 * t), (.3, y * t, d / 2 + 1.0 - .64 * t), .035, 'any', color='#b98a3a')
    for i, x in enumerate(np.linspace(-w / 2 + .3, w / 2 - .3, 6)): q = sheet(lambda u, v, x=x: (x + (u - .5) * .30, y + 2.02 - .34 * v, d / 2 + .06 + .03 * np.sin(v * 3)), 2, 3, True); k.put(q, 'cloth', color=[c, '#ffd23f', '#12b8ae'][i % 3], sway=q.uv[:, 1] * .3)
    animal(k, 1300 + seed, (.2, y + .09, .5), 0, .95, 'stand', item='flag' if seed % 2 else '')
def bamboo(k, n=5, h=5., seed=0):
    g = R_(seed)
    for i in range(n): x, z = g.uniform(-.5, .5), g.uniform(-.4, .4); hh = h * g.uniform(.7, 1.1); q = tube(smooth([(x, 0, z), (x + g.uniform(-.1, .1), hh * .5, z), (x + g.uniform(-.5, .5), hh, z + g.uniform(-.3, .3))], 7), .06, 7); k.put(q, 'any', color='#8fd44a', c2='#5fae38', pat='rail', uv=q.uv * (1, hh * 1.6), sway=np.clip(q.uv[:, 1], 0, 1) * .25); fern(k.push((q[0][-1][0], hh - .2, q[0][-1][2])), .55, seed + i, '#5fbf4a', '#b4e860', 5); k.pop()
def junglebase(k, g):
    """강기슭: 돌과 진흙 턱, 갈대, 물가의 연잎"""
    coping(k, '#b9b3a2', '#8e9486', 'cobble', (4.0, 4.0), None, r=.14, gloss=.08, w=.52); ground(k, 3.12, 5.0, 'any', color='#c9a878', c2='#a07e52', pat='cobble', map='top', rep=(2.2, 2.2), gloss=.03); ground(k, 5.0, 30, 'grass', .10, .7, dx=2.4, dz=2.6, color='#259444', c2='#74c648')
    for i in range(10): z = -1.6 - i * 4.0; rock(k.push((3.42, .02, z)), .22 + .12 * (i % 3), i + 40, c='#a9a49a', c2='#7f8590'); k.pop(); fern(k.push((3.66, .08, z - 1.6)), .46, i + 30, n=6); k.pop()
    for i in range(8): z = -2.6 - i * 5.0; lotus(k, (2.38, .035, z), .26, i % 2 == 1, i + 9, i * 40); lotus(k, (2.26, .03, z - .7), .19, False, i + 3, i * 70)
    for i in range(13): z = -.8 - i * 3.1; q = tube(smooth([(3.3, .05, z), (3.28, .9, z + .04), (3.2 - .1 * (i % 3), 1.5 + .2 * (i % 2), z + .1)], 6), .022, 4); k.put(q, 'any', color='#6fbf4a', c2='#3f8f3a', sway=np.clip(q.uv[:, 1], 0, 1) * .5); k.put(ball((.045, .16, .045), 6, 5), 'brown', (3.2 - .1 * (i % 3), 1.55 + .2 * (i % 2), z + .1))
    for z in SLOT[g]:
        with at(k, 3.85, z): q = tube(smooth([(0, -.1, 0), (.12, 1.8, .05), (-.10, 3.6, 0), (0, 5.3, 0)], 9), np.linspace(.17, .10, 9), 8); k.put(q, 'any', color='#a8744a', c2='#7d5031', pat='bark', gloss=0.)
        if g > 0:
            rope(k, (3.85, 5.2, z), (-3.85, 5.2, z), .7, .04, '#5f9a4a', '#3f7a3a', 17)
            for i, x in enumerate(np.linspace(-3.2, 3.2, 11)): y = 5.2 - 2.8 * .25 * (1 - (x / 3.85) ** 2); f = lambda u, v, x=x, y=y, i=i: (x + (u - .5) * .18 * np.sin(np.pi * min(1, v + .08)), y - (.5 + .3 * (i % 3)) * v, z + .05 * np.sin(v * 5 + x)); q = sheet(f, 3, 5, True); k.put(q, 'leafy', sway=q.uv[:, 1] * .6); daisy(k, ['pink', 'yellow', 'white', 'orange' if False else 'pink'][i % 4], 0, 1.4, (x, y - .02, z + .06), False, 80)
def jungle1(k, g):
    junglebase(k, g)
    with at(k, 6.3, -6.2, -70): stilthut(k, 1)
    with at(k, 6.6, -29.4, -64): stilthut(k, 2, c='#ff7cb0')
    with at(k, 9.2, -17.6, -66): cliff(k, 8.0, 7.4, 21, 2.2)
    with at(k, 5.6, -14.0, -58): idol(k, 2.7, 1)
    with at(k, 8.8, -1.4): bigtree(k, 9.4, .95, 31, 3.4, '#238c3e', '#86d84a')
    with at(k, 9.6, -36.6): bigtree(k, 9.8, 1.0, 33, 3.6, '#2a9a48', '#a4e050', True)
    with at(k, 7.0, -11.4): vines(k, 2.6, 2.4, 1); 
    for i, (x, z, h) in enumerate(((5.3, -2.4, 2.5), (5.6, -10.4, 2.9), (5.2, -21.8, 2.6), (6.0, -24.6, 3.1), (5.3, -34.2, 2.7), (6.4, -38.6, 3.0))):
        with at(k, x, z, -30 * i): banana(k, h, i)
    for i, (x, z) in enumerate(((7.9, -9.6), (7.6, -25.4), (8.4, -33.0))):
        with at(k, x, z): bamboo(k, 5, 5.6, i)
    with at(k, 4.9, -18.6, -90): rowboat(k, '#ff8f22', '#fff6e4', 2.8)
    with at(k, 4.9, -26.0, -46): signb(k, 'ways', 1.35, (0, 1.5, 0), 0, 'woodd', .09); k.put(cyl(.06, .05, 1.7, 7), 'woodd', (0, 0, -.06))
    for i, z in enumerate((-3.8, -12.2, -20.8, -31.4, -37.4)): torch(k, 1.9, True, (4.6, .1, z))
    for i, (x, z, r) in enumerate(((5.0, -8.0, .8), (5.4, -16.4, .7), (4.9, -23.2, .8), (5.6, -27.4, .7), (5.0, -36.0, .8), (6.8, -20.6, .9))):
        with at(k, x, z): fern(k, r, i + 50)
    for i, (x, z, r) in enumerate(((6.2, -1.2, .6), (6.4, -33.0, .7), (7.4, -14.6, .7))):
        with at(k, x, z): bush(k, r, i + 20, fl=('pink', 'yellow') if i % 2 else ('white', 'pink'))
    bg(k, [(12.5, -5, 'round', 9.4, 3.0), (13.4, -12, 'teal', 10.0, 2.9), (14.8, -24, 'round', 10.4, 3.2), (12.8, -30, 'tall', 10.0, 2.4), (15, -38, 'teal', 9.6, 3.0), (17.5, -8, 'tall', 11.5, 2.6), (18, -31, 'round', 11, 3.3)])
    for i, (x, z, a, it) in enumerate(((4.3, -4.6, -40, ''), (4.4, -9.4, -70, 'camera'), (4.3, -15.8, -50, 'flag'), (4.4, -22.6, -90, 'hat'), (4.3, -28.2, -40, ''), (4.4, -35.2, -70, 'flag'))): stand_(k, x, z, 1400 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.0, -6.0, -11.2, -13.2, -19.6, -24.2, -30.6, -38.4)): sit(k, 3.04, z, 1440 + i * 3 + (g > 0), y=.19)
    return SUN['forest']
def jungle2(k, g):
    junglebase(k, g)
    with at(k, 6.4, -19.4, -68): stilthut(k, 3, c='#12b8ae')
    with at(k, 9.0, -5.0, -64): cliff(k, 7.0, 6.2, 23, 1.6)
    with at(k, 5.7, -31.0, -60): idol(k, 2.4, 2)
    with at(k, 8.9, -27.2): bigtree(k, 9.6, .95, 35, 3.5, '#238c3e', '#86d84a', True)
    with at(k, 8.4, -12.4): bigtree(k, 8.8, .9, 37, 3.2, '#2a9a48', '#a4e050')
    ropebridge(k, (8.2, 4.0, -13.6), (8.7, 4.3, -25.8), .8, .45)
    with at(k, 5.6, -9.6, -90): hammock(k, 2.6, '#ff7cb0', '#ffe04a', 1.5)
    for x in (4.3, 6.9): 
        with at(k, x, -9.6): q = cyl(.09, .08, 2.0, 8); k.put(q, 'any', color='#a8744a', c2='#7d5031', pat='bark', gloss=0.)
    with at(k, 5.4, -36.0, -50): campfire(k, True)
    for i, a in enumerate((-60, 30, 120)):
        with at(k, 5.4 + 1.2 * np.cos(np.radians(a)), -36.0 + 1.2 * np.sin(np.radians(a)), 90 - a): logseat(k, 1.1)
    for i, (x, z, h) in enumerate(((5.2, -1.6, 2.7), (5.8, -4.2, 3.0), (5.3, -14.6, 2.6), (5.2, -24.8, 2.8), (6.6, -33.6, 3.1), (5.4, -39.2, 2.6))):
        with at(k, x, z, -40 * i): banana(k, h, i + 7)
    for i, (x, z) in enumerate(((7.6, -1.8), (7.9, -17.0), (7.8, -37.4))):
        with at(k, x, z): bamboo(k, 5, 5.8, i + 5)
    with at(k, 4.9, -27.6, -90): rowboat(k, '#4cc3f5', '#fff6e4', 2.8)
    with at(k, 5.0, -15.8, -44): easel(k, 'shh', .9)
    for i, z in enumerate((-2.6, -11.8, -22.4, -29.4, -38.2)): torch(k, 1.9, True, (4.6, .1, z))
    for i, (x, z, r) in enumerate(((5.0, -6.6, .8), (5.2, -12.6, .7), (4.9, -20.6, .8), (5.7, -23.0, .7), (5.0, -33.4, .8), (6.4, -28.6, .9))):
        with at(k, x, z): fern(k, r, i + 70)
    for i, (x, z, r) in enumerate(((6.3, -15.4, .6), (6.0, -26.4, .7), (7.2, -8.0, .7))):
        with at(k, x, z): bush(k, r, i + 30, fl=('yellow', 'white') if i % 2 else ('pink', 'white'))
    bg(k, [(12.5, -3, 'teal', 9.6, 3.0), (12.6, -14, 'round', 10.0, 3.1), (14.5, -20, 'tall', 10.6, 2.5), (14.5, -30, 'round', 10.2, 3.2), (13.6, -39, 'teal', 9.6, 2.9), (17.5, -10, 'round', 11.4, 3.3), (18, -35, 'tall', 11.6, 2.6)])
    for i, (x, z, a, it) in enumerate(((4.3, -3.6, -60, 'flag'), (4.4, -8.0, 95, ''), (4.3, -13.6, -50, 'camera'), (4.4, -18.2, -90, ''), (4.3, -25.2, 80, 'hat'), (4.4, -33.0, -40, ''))): stand_(k, x, z, 1470 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-2.2, -7.2, -11.0, -16.6, -21.8, -26.6, -31.2, -39.2)): sit(k, 3.04, z, 1500 + i * 3 + (g > 0), y=.19)
    return SUN['forest']
# ── 2-3. 돌 유적: 계단 신전, 부서진 기둥, 돌 문 ──
ST = dict(color='#bdb6a2', c2='#8f958a')
def pillar(k, h=3.2, r=.30, broken=False, seed=0):
    k.put(rbox((r * 2.9, .26, r * 2.9), .06), 'rockm', (0, .13, 0), **ST); q = cyl(r, r * .9, h, 12); k.put(q, 'rockm', (0, .22, 0), **ST)
    for i in range(int(h / .8)): k.put(cyl(r * 1.07, r * 1.07, .07, 12, .02), 'rockm', (0, .5 + i * .8, 0), color='#a9a391', c2='#80877c')
    if broken: k.put(blob((r * 1.1, .22, r * 1.1), .25, seed, 9, 6), 'rockm', (0, h + .22, 0), **ST); k.put(blob((r * .9, .16, r * .8), .2, seed + 1, 9, 6), 'hedge', (r * .2, h + .34, 0))
    else: k.put(rbox((r * 3.1, .30, r * 3.1), .07), 'rockm', (0, h + .34, 0), **ST)
def stonearch(k, w=3.2, h=3.4, seed=0):
    for s in (-1, 1):
        with k.push((s * w / 2, 0, 0)): pillar(k, h, .34, False, seed)
    k.put(rbox((w + 1.5, .55, .95), .10, 2), 'rockm', (0, h + .76, 0), **ST); k.put(rbox((w + .5, .34, .8), .08), 'rockm', (0, h + 1.2, 0), color='#a9a391', c2='#80877c'); k.put(blob((w * .34, .22, .5), .25, seed, 12, 6), 'hedge', (-w * .2, h + 1.42, 0))
    k.put(ball((.26, .26, .10), 12, 8), 'yellow', (0, h + .78, .50), gloss=.8)
    with k.push((0, h + .5, .1)): vines(k, w * .8, 1.7, seed, 6)
def temple(k, w=7., n=4, seed=0, lit='#ffd060'):
    """계단 신전: 켜켜이 쌓은 돌, 가운데 계단, 꼭대기의 작은 집과 빛나는 구슬"""
    g = R_(seed); hh = 1.05
    for i in range(n): ww = w * (1 - i * .19); k.put(rbox((ww, hh, ww * .82), .10, 2), 'rockm', (0, hh * (i + .5), 0), color=['#bdb6a2', '#b3ad98'][i % 2], c2=['#8f958a', '#868c80'][i % 2]); k.put(rbox((ww + .16, .12, ww * .82 + .16), .04), 'rockm', (0, hh * (i + 1) - .02, 0), color='#cfc8b4', c2='#a5a493')
    for i in range(n * 4): t = i / (n * 4); k.put(rbox((1.5, .28, .34), .03), 'rockm', (0, hh * n * t + .14, w * .41 + .55 - (w * .41 * .19 * n / (n * 4)) * i * 1.0 - .30 * 0), color='#d6cfba', c2='#aaa996')
    y = hh * n; tw = w * (1 - n * .19) + .4
    for sx in (-1, 1):
        for sz in (-1, 1):
            with k.push((sx * tw * .36, y, sz * tw * .26)): pillar(k, 1.5, .16, False, seed)
    k.put(rbox((tw * 1.02, .34, tw * .82), .08, 2), 'rockm', (0, y + 2.1, 0), **ST); k.put(rbox((tw * .7, .30, tw * .55), .08), 'rockm', (0, y + 2.42, 0), color='#a9a391', c2='#80877c'); k.put(ball(.34, 14, 9), 'lit', (0, y + .95, 0), color=lit); k.lamp((0, y + 1.0, 0), lit, 1.0, 1.6)
    for i in range(7): a = g.uniform(0, TAU); j = g.integers(0, n); ww = w * (1 - j * .19) * .5; k.put(blob((.55, .2, .45), .3, seed + i, 10, 6), 'hedge', (np.clip(ww * np.cos(a) * 1.3, -ww, ww), hh * (j + 1) + .06, np.clip(ww * .82 * np.sin(a) * 1.3, -ww * .82, ww * .82)))
    for s in (-1, 1):
        with k.push((s * 1.25, 0, w * .41 + .9)): idol(k, 1.5, seed + s)
def ruinsbase(k, g):
    coping(k, '#c4bda8', '#989c8c', 'cobble', (3.6, 3.6), None, r=.12, gloss=.08, w=.52); ground(k, 3.12, 6.4, 'any', color='#d2c9ae', c2='#aaa890', pat='tile', map='top', rep=(1.5, 1.5), gloss=.05); ground(k, 6.4, 30, 'grass', .10, .7, dx=2.4, dz=2.6, color='#2b9a46', c2='#7ccc4c')
    for i in range(10): z = -1.0 - i * 4.0; rock(k.push((3.42, .02, z)), .20 + .10 * (i % 3), i + 60, c='#b4ae9c', c2='#8a9086'); k.pop(); fern(k.push((3.7, .08, z - 2.0)), .44, i + 80, n=6); k.pop()
    for i in range(8): z = -1.6 - i * 5.0; lotus(k, (2.38, .035, z), .26, i % 2 == 0, i + 19, i * 40); lotus(k, (2.26, .03, z - .7), .19, False, i + 13, i * 70)
    for z in SLOT[g]:
        with at(k, 3.9, z): pillar(k, 4.6, .30, False, int(-z))
        if g > 0:
            rope(k, (3.9, 5.2, z), (-3.9, 5.2, z), .7, .04, '#5f9a4a', '#3f7a3a', 17)
            for i, x in enumerate(np.linspace(-3.2, 3.2, 11)): y = 5.2 - 2.8 * .25 * (1 - (x / 3.9) ** 2); f = lambda u, v, x=x, y=y, i=i: (x + (u - .5) * .18 * np.sin(np.pi * min(1, v + .08)), y - (.5 + .3 * (i % 3)) * v, z + .05 * np.sin(v * 5 + x)); q = sheet(f, 3, 5, True); k.put(q, 'leafy', sway=q.uv[:, 1] * .6); daisy(k, ['yellow', 'white', 'pink'][i % 3], 0, 1.4, (x, y - .02, z + .06), False, 80)
def ruins1(k, g):
    ruinsbase(k, g)
    with at(k, 10.4, -19.0): temple(k, 8.4, 4, 1)
    with at(k, 6.0, -5.0): stonearch(k, 3.0, 3.3, 1)
    for i, (x, z, h, b) in enumerate(((5.4, -9.6, 2.4, True), (5.4, -12.0, 3.4, False), (5.4, -26.4, 3.4, False), (5.4, -28.8, 1.6, True), (6.6, -34.4, 2.8, True))):
        with at(k, x, z): pillar(k, h, .30, b, i)
    with at(k, 6.3, -37.6, -60): idol(k, 3.2, 5)
    with at(k, 8.6, -2.0): bigtree(k, 9.2, .95, 41, 3.4, '#238c3e', '#86d84a')
    with at(k, 9.4, -33.6): bigtree(k, 9.6, 1.0, 43, 3.5, '#2a9a48', '#a4e050', True)
    for i, (x, z, h) in enumerate(((7.0, -9.0, 2.8), (7.4, -28.4, 3.0), (5.6, -31.6, 2.5), (7.6, -39.0, 2.9))):
        with at(k, x, z, -30 * i): banana(k, h, i + 20)
    for i, (x, z) in enumerate(((7.6, -12.6), (7.9, -25.6))):
        with at(k, x, z): bamboo(k, 5, 5.6, i + 11)
    for i, (x, z, r, sd) in enumerate(((4.9, -15.2, .34, 3), (5.3, -16.0, .22, 4), (4.8, -22.6, .30, 5), (6.0, -31.0, .4, 6), (4.9, -36.0, .26, 7))): rock(k.push((x, .1, z)), r, sd + 90, c='#bdb6a2', c2='#8f958a'); k.pop()
    with at(k, 4.9, -30.2, -46): easel(k, 'shh', .9)
    for i, z in enumerate((-2.6, -8.0, -14.6, -23.4, -32.6, -38.6)): torch(k, 1.9, True, (4.6, .1, z))
    for i, (x, z, r) in enumerate(((5.0, -3.0, .7), (6.6, -7.4, .8), (5.9, -14.0, .7), (6.0, -24.2, .8), (5.2, -33.6, .7), (7.2, -36.2, .9))):
        with at(k, x, z): fern(k, r, i + 90)
    bg(k, [(13.5, -4, 'round', 9.4, 3.0), (15.6, -11, 'teal', 10.0, 2.9), (15.8, -27, 'round', 10.4, 3.2), (13.2, -31, 'tall', 10.0, 2.4), (15, -38, 'teal', 9.6, 3.0), (18.5, -8, 'tall', 11.5, 2.6), (19, -34, 'round', 11, 3.3)])
    for i, (x, z, a, it) in enumerate(((4.3, -4.2, -40, 'camera'), (4.4, -10.8, -70, ''), (4.3, -17.2, -50, 'hat'), (4.4, -20.8, -90, 'flag'), (4.3, -27.6, -40, ''), (4.4, -35.0, -70, 'camera'))): stand_(k, x, z, 1540 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.4, -6.2, -11.6, -13.6, -19.2, -24.6, -31.2, -38.0)): sit(k, 3.04, z, 1580 + i * 3 + (g > 0), y=.19)
    return SUN['noon']
def ruins2(k, g):
    ruinsbase(k, g)
    with at(k, 9.6, -31.0): temple(k, 6.6, 3, 7, '#7fe8ff')
    with at(k, 6.4, -12.4, -64): idol(k, 4.4, 9)
    with at(k, 6.0, -21.4): stonearch(k, 3.0, 3.3, 5)
    with at(k, 9.4, -4.6, -64): cliff(k, 7.0, 6.4, 27, 1.8)
    for i, (x, z, h, b) in enumerate(((5.4, -2.2, 3.2, False), (5.4, -6.2, 1.8, True), (5.3, -16.8, 2.6, True), (5.4, -25.6, 3.4, False), (5.3, -37.6, 2.2, True))):
        with at(k, x, z): pillar(k, h, .30, b, i + 9)
    with at(k, 9.0, -17.6): bigtree(k, 9.4, .95, 45, 3.4, '#238c3e', '#86d84a', True)
    with at(k, 8.8, -39.4): bigtree(k, 9.0, .9, 47, 3.2, '#2a9a48', '#a4e050')
    for i, (x, z, h) in enumerate(((7.2, -8.6, 2.9), (7.6, -22.6, 2.7), (5.9, -28.6, 2.6), (6.9, -36.6, 3.0))):
        with at(k, x, z, -40 * i): banana(k, h, i + 27)
    for i, (x, z) in enumerate(((7.9, -14.6), (7.4, -26.4))):
        with at(k, x, z): bamboo(k, 5, 5.8, i + 15)
    for i, (x, z, r, sd) in enumerate(((4.9, -9.2, .32, 3), (5.2, -18.6, .24, 4), (4.8, -29.6, .30, 5), (5.0, -33.8, .26, 7))): rock(k.push((x, .1, z)), r, sd + 110, c='#bdb6a2', c2='#8f958a'); k.pop()
    with at(k, 4.9, -14.6, -46): signb(k, 'ways', 1.35, (0, 1.5, 0), 0, 'woodd', .09); k.put(cyl(.06, .05, 1.7, 7), 'woodd', (0, 0, -.06))
    for i, z in enumerate((-1.2, -7.6, -15.8, -23.0, -30.2, -36.4)): torch(k, 1.9, True, (4.6, .1, z))
    for i, (x, z, r) in enumerate(((5.0, -4.4, .7), (6.2, -9.6, .8), (5.6, -19.6, .7), (6.6, -24.2, .8), (5.4, -32.0, .7), (6.6, -39.0, .9))):
        with at(k, x, z): fern(k, r, i + 110)
    bg(k, [(13.5, -12, 'teal', 9.6, 3.0), (14.6, -20, 'round', 10.0, 3.1), (15.5, -25, 'tall', 10.6, 2.5), (14.8, -38, 'round', 10.2, 3.2), (17.5, -10, 'round', 11.4, 3.3), (18, -33, 'tall', 11.6, 2.6)])
    for i, (x, z, a, it) in enumerate(((4.3, -3.0, -60, ''), (4.4, -8.6, 95, 'flag'), (4.3, -13.0, -50, ''), (4.4, -19.4, -90, 'camera'), (4.3, -26.8, 80, ''), (4.4, -34.6, -40, 'hat'))): stand_(k, x, z, 1610 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-2.0, -7.0, -10.6, -16.0, -22.4, -27.8, -31.6, -39.0)): sit(k, 3.04, z, 1650 + i * 3 + (g > 0), y=.19)
    return SUN['noon']
# ── 2-6. 물 위 시장: 초가 과일 좌판, 과일 실은 배, 등불 줄 ──
FRUIT = (('#ffb02e', '#ff7a3a'), ('#ffe04a', '#ffd23f'), ('#3fb54a', '#8fe05a'), ('#ff4d6a', '#c8324a'), ('#ff8f22', '#ffb347'), ('#b06ad8', '#8a4df0'))
def fruitstall(k, seed=0, c='#ff7cb0', w=3.0):
    """기둥 위의 초가 과일 좌판"""
    d, y = 2.3, .55
    for x in (-w / 2, w / 2):
        for z in (-d / 2, d / 2): q = cyl(.09, .08, y + 2.3, 8); k.put(q, 'any', (x, 0, z), color='#c9a24a', c2='#a8842f', pat='rail', uv=q.uv * (1, 4))
    box(k, (w + .6, .14, d + .6), (0, y, 0), 'wood', .04); box(k, (w, 1.5, .10), (0, y + .8, -d / 2), 'any', .02, color='#e0c070', c2='#c09a48', pat='rail', map='box', rep=(5, 5)); thatch(k, 2.6, 1.5, y + 2.25, (0, 0, 0), 3, .84)
    for i, x in enumerate(np.linspace(-w / 2 + .55, w / 2 - .55, 3)): crate(k, .80, (x, y + .07, d / 2 - .42), 8 * (i - 1), fill=FRUIT[(seed + i) % 6], h=.46)
    crate(k, .72, (-w / 2 + .62, y + .07, -.35), 24, fill=FRUIT[(seed + 3) % 6]); crate(k, .72, (-w / 2 + .62, y + .50, -.35), -10, fill=FRUIT[(seed + 4) % 6]); barrel(k.push((w / 2 - .5, y + .07, -.5)), .30, .72); k.pop()
    for j in range(5): k.put(ball((.055, .15, .055), 7, 5), 'yellow', (-.5 + .25 * j, y + 1.86 - .03 * (j % 2), d / 2 - .05), (0, 0, 14 - 7 * j))
    for i, x in enumerate(np.linspace(-w / 2 + .3, w / 2 - .3, 6)): q = sheet(lambda u, v, x=x: (x + (u - .5) * .30, y + 2.10 - .36 * v, d / 2 + .10 + .03 * np.sin(v * 3)), 2, 3, True); k.put(q, 'cloth', color=[c, '#ffd23f', '#12b8ae'][i % 3], sway=q.uv[:, 1] * .3)
    k.lamp((0, y + 1.5, .2), '#ffc46a', .5, 1.2); k.put(ball(.11, 9, 6), 'lit', (0, y + 1.72, -.3), color='#ffc46a'); animal(k, 1600 + seed, (.25, y + .08, -.25), 0, .95, 'stand', item='hat' if seed % 2 else '')
def fruitboat(k, c='#ff8f22', seed=0):
    rowboat(k, c, '#fff6e4', 2.9); crate(k, .56, (-.45, .30, 0), 10, fill=FRUIT[seed % 6], h=.34); crate(k, .56, (.35, .30, 0), -8, fill=FRUIT[(seed + 2) % 6], h=.34)
def marketbase(k, g): junglebase(k, g)
def market1(k, g):
    marketbase(k, g)
    with at(k, 6.2, -5.6, -72): fruitstall(k, 1)
    with at(k, 6.3, -17.0, -66): fruitstall(k, 2, '#4cc3f5')
    with at(k, 6.2, -30.6, -70): fruitstall(k, 3, '#ff8f22')
    lanternrow(k, (6.0, 4.4, -7.6), (6.0, 4.2, -15.2), .7, 6); lanternrow(k, (6.0, 4.2, -19.0), (6.0, 4.4, -28.6), .8, 7)
    with at(k, 4.9, -11.4, -90): fruitboat(k, '#ff7cb0', 1)
    with at(k, 4.9, -24.0, -90): fruitboat(k, '#4cc3f5', 4)
    with at(k, 9.4, -23.8): bigtree(k, 9.6, 1.0, 41, 3.6, '#238c3e', '#86d84a', True)
    with at(k, 9.6, -11.0, -66): cliff(k, 6.4, 5.6, 27, 1.4)
    for i, (x, z, h) in enumerate(((5.3, -1.6, 2.6), (5.4, -13.4, 2.9), (5.3, -21.4, 2.6), (5.4, -26.6, 3.0), (5.3, -36.0, 2.7), (7.4, -38.4, 3.1))):
        with at(k, x, z, -30 * i): banana(k, h, i + 20)
    for i, (x, z) in enumerate(((8.0, -2.0), (8.2, -35.6))):
        with at(k, x, z): palm(k, 6.4 + i * .6, 1.1, 60 + i)
    for i, z in enumerate((-3.0, -9.2, -14.4, -21.0, -27.4, -34.0, -39.0)): torch(k, 1.9, True, (4.6, .1, z))
    for i, (x, z) in enumerate(((5.0, -8.6), (5.1, -19.6), (5.0, -33.4), (5.2, -37.6))): crate(k, .62, (x, .10, z), 20 * i, fill=FRUIT[(i * 2 + 1) % 6])
    bg(k, [(12.5, -4, 'round', 9.4, 3.0), (13.0, -17, 'teal', 10.0, 2.9), (14.4, -30, 'round', 10.4, 3.2), (13.4, -38, 'tall', 10.0, 2.4), (17.5, -10, 'tall', 11.5, 2.6), (18, -27, 'round', 11, 3.3)])
    for i, (x, z, a, it) in enumerate(((4.3, -4.2, -40, 'hat'), (4.4, -7.6, -80, ''), (4.3, -15.2, -50, 'flag'), (4.4, -19.4, 80, ''), (4.3, -27.0, -60, 'camera'), (4.4, -32.4, -90, 'hat'), (4.3, -38.0, -40, 'flag'))): stand_(k, x, z, 1620 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.2, -6.4, -12.6, -16.2, -22.4, -25.8, -31.4, -36.2)): sit(k, 3.04, z, 1660 + i * 3 + (g > 0), y=.19)
    return SUN['forest']
def market2(k, g):
    marketbase(k, g)
    with at(k, 6.3, -10.2, -68): fruitstall(k, 4, '#12b8ae')
    with at(k, 6.2, -23.4, -72): fruitstall(k, 5, '#ff7cb0')
    with at(k, 6.6, -36.0, -64): stilthut(k, 5, c='#ffd23f')
    lanternrow(k, (6.0, 4.4, -12.0), (6.0, 4.3, -21.6), .8, 7); lanternrow(k, (6.0, 4.3, -25.2), (6.2, 4.8, -34.2), .7, 6)
    with at(k, 4.9, -4.6, -90): fruitboat(k, '#ffd23f', 2)
    with at(k, 4.9, -17.0, -90): fruitboat(k, '#ff8f22', 5)
    with at(k, 4.9, -30.2, -90): fruitboat(k, '#12b8ae', 3)
    with at(k, 9.2, -3.4): bigtree(k, 9.4, .95, 43, 3.4, '#2a9a48', '#a4e050')
    with at(k, 9.4, -29.6, -64): cliff(k, 6.8, 6.0, 29, 1.5)
    with at(k, 5.6, -1.4, -60): idol(k, 2.3, 7)
    for i, (x, z, h) in enumerate(((5.3, -7.0, 2.7), (5.4, -14.2, 2.8), (5.3, -19.8, 2.6), (5.4, -27.2, 3.0), (5.3, -33.0, 2.7), (5.4, -39.4, 2.9))):
        with at(k, x, z, -40 * i): banana(k, h, i + 27)
    for i, (x, z) in enumerate(((8.0, -16.4), (8.3, -39.0))):
        with at(k, x, z): palm(k, 6.6 + i * .5, 1.2, 64 + i)
    for i, z in enumerate((-2.2, -8.0, -13.6, -20.4, -26.2, -32.0, -38.2)): torch(k, 1.9, True, (4.6, .1, z))
    for i, (x, z) in enumerate(((5.0, -12.6), (5.1, -21.2), (5.0, -26.4), (5.1, -35.0))): crate(k, .62, (x, .10, z), 25 * i, fill=FRUIT[(i * 2) % 6])
    bg(k, [(12.5, -8, 'teal', 9.6, 3.0), (12.8, -19, 'round', 10.0, 3.1), (14.6, -24, 'tall', 10.6, 2.5), (13.6, -39, 'teal', 9.6, 2.9), (17.5, -12, 'round', 11.4, 3.3), (18, -34, 'tall', 11.6, 2.6)])
    for i, (x, z, a, it) in enumerate(((4.3, -2.8, -60, 'flag'), (4.4, -9.4, 95, ''), (4.3, -15.4, -50, 'camera'), (4.4, -19.0, -90, 'hat'), (4.3, -24.6, 80, ''), (4.4, -28.6, -40, 'flag'), (4.3, -37.0, -70, ''))): stand_(k, x, z, 1700 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.8, -6.8, -11.4, -15.8, -22.2, -27.0, -31.6, -38.8)): sit(k, 3.04, z, 1740 + i * 3 + (g > 0), y=.19)
    return SUN['forest']
# ── 2-7. 폭포 협곡: 양쪽에 높은 벼랑과 폭포, 벼랑 사이의 줄다리 ──
def spire(k, h=6., r=1.1, seed=0):
    """이끼 낀 바위 기둥"""
    g = R_(seed)
    for i in range(4): t = i / 3; k.put(blob((r * (1.15 - .5 * t), h * .2, r * (1.05 - .45 * t)), .22, seed + i, 12, 9), 'rockm', (g.uniform(-.12, .12), h * (.12 + .26 * i), g.uniform(-.12, .12)), color='#a9a49a', c2='#7f8590')
    k.put(blob((r * .7, .30, r * .65), .25, seed + 9, 10, 6), 'hedge', (0, h * 1.02, 0)); fern(k.push((r * .4, h * 1.08, 0)), .6, seed); k.pop(); fern(k.push((-r * .9, h * .42, .3)), .5, seed + 1); k.pop()
def canyon1(k, g):
    junglebase(k, g)
    with at(k, 9.4, -7.0, -74): cliff(k, 10.0, 10.5, 51, 2.6)
    with at(k, 9.8, -21.0, -70): cliff(k, 9.0, 8.4, 53, 0.)
    with at(k, 9.2, -33.6, -66): cliff(k, 10.0, 11.5, 55, 2.2)
    with at(k, 6.2, -15.0): spire(k, 5.6, 1.0, 3)
    with at(k, 6.4, -27.4): spire(k, 7.2, 1.15, 5)
    ropebridge(k, (6.2, 5.9, -15.0), (6.4, 7.5, -27.4), .8, .6)
    with at(k, 5.7, -38.0, -60): idol(k, 2.6, 9)
    with at(k, 5.6, -2.6, -70): campfire(k, True)
    with at(k, 6.9, -2.2, 160): logseat(k, 1.2)
    for i, (x, z, h) in enumerate(((5.2, -6.4, 2.5), (5.3, -11.0, 2.8), (5.2, -19.8, 2.6), (5.3, -23.4, 2.9), (5.2, -31.2, 2.6), (5.3, -35.4, 2.8))):
        with at(k, x, z, -30 * i): banana(k, h, i + 40)
    for i, (x, z) in enumerate(((7.6, -19.0), (7.4, -37.0))):
        with at(k, x, z): bamboo(k, 5, 5.6, i + 11)
    with at(k, 6.6, -9.6): vines(k, 2.8, 2.6, 4)
    for i, z in enumerate((-4.4, -12.6, -18.2, -25.0, -30.6, -37.4)): torch(k, 1.9, True, (4.6, .1, z))
    for i, (x, z, r) in enumerate(((5.0, -8.6, .8), (5.4, -13.4, .7), (4.9, -22.0, .8), (5.5, -29.2, .7), (5.0, -33.6, .8), (5.6, -39.4, .8))):
        with at(k, x, z): fern(k, r, i + 90)
    bg(k, [(14.5, -3, 'tall', 11.4, 2.6), (15.5, -15, 'teal', 12.0, 3.0), (15.0, -27, 'tall', 12.4, 2.6), (15.5, -39, 'round', 12.0, 3.2), (19, -9, 'round', 13.5, 3.3), (19, -33, 'tall', 13.5, 2.6)])
    for i, (x, z, a, it) in enumerate(((4.3, -5.4, -40, 'camera'), (4.4, -10.2, -70, ''), (4.3, -16.8, -50, 'flag'), (4.4, -24.0, -90, 'hat'), (4.3, -28.8, -40, ''), (4.4, -36.2, -70, 'flag'))): stand_(k, x, z, 1780 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.4, -7.2, -11.8, -14.2, -20.6, -26.2, -32.6, -38.6)): sit(k, 3.04, z, 1820 + i * 3 + (g > 0), y=.19)
    return SUN['forest']
def canyon2(k, g):
    junglebase(k, g)
    with at(k, 9.6, -4.4, -68): cliff(k, 9.0, 8.8, 57, 0.)
    with at(k, 9.3, -18.6, -72): cliff(k, 10.4, 11.8, 59, 2.8)
    with at(k, 9.7, -33.0, -68): cliff(k, 9.4, 9.2, 61, 1.8)
    with at(k, 6.3, -9.6): spire(k, 6.4, 1.1, 7)
    with at(k, 6.2, -26.4): spire(k, 5.2, 1.0, 9)
    with at(k, 6.8, -37.6): spire(k, 7.6, 1.2, 11)
    with at(k, 8.4, -12.8): bigtree(k, 9.0, .9, 47, 3.2, '#2a9a48', '#a4e050', True)
    with at(k, 6.5, -31.4, -66): stilthut(k, 6, c='#ff7cb0')
    with at(k, 4.9, -15.6, -90): rowboat(k, '#ffd23f', '#fff6e4', 2.8)
    for i, (x, z, h) in enumerate(((5.2, -2.0, 2.6), (5.3, -6.2, 2.9), (5.2, -13.0, 2.5), (5.3, -21.6, 2.8), (5.2, -24.2, 2.6), (5.3, -39.0, 2.9))):
        with at(k, x, z, -40 * i): banana(k, h, i + 47)
    with at(k, 7.6, -22.6): bamboo(k, 5, 5.8, 15)
    with at(k, 6.6, -19.0): vines(k, 2.6, 2.4, 6)
    for i, z in enumerate((-3.2, -11.4, -17.6, -23.4, -28.8, -35.0)): torch(k, 1.9, True, (4.6, .1, z))
    for i, (x, z, r) in enumerate(((5.0, -4.6, .8), (5.4, -8.0, .7), (4.9, -18.4, .8), (5.5, -27.6, .7), (5.0, -34.0, .8), (5.6, -20.2, .8))):
        with at(k, x, z): fern(k, r, i + 110)
    bg(k, [(15.0, -9, 'teal', 12.0, 3.0), (15.5, -24, 'tall', 12.4, 2.6), (15.0, -38, 'round', 12.0, 3.2), (19, -3, 'tall', 13.5, 2.6), (19, -17, 'round', 13.5, 3.3), (19.5, -31, 'tall', 14, 2.6)])
    for i, (x, z, a, it) in enumerate(((4.3, -3.8, -60, 'flag'), (4.4, -7.4, 95, ''), (4.3, -13.8, -50, 'camera'), (4.4, -20.0, -90, ''), (4.3, -25.6, 80, 'hat'), (4.4, -33.6, -40, ''))): stand_(k, x, z, 1850 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-2.4, -8.2, -12.0, -16.8, -22.0, -27.2, -31.0, -39.4)): sit(k, 3.04, z, 1890 + i * 3 + (g > 0), y=.19)
    return SUN['forest']
# ── 월드 3 「Coral Bay」: 산호 만(reef)과 난파선 해변(wreck) ──
def beacon(k, h=9., c='#ff4d42'):
    """빨강·하양 줄무늬 등대"""
    q = lathe([(0, 0), (1.55, 0), (1.55, .45), (1.32, .6), (0, .6)], 22); k.put(q, 'stone')
    q = lathe([(1.18, .6), (1.02, h * .5), (.74, h)], 24); k.put(q, 'any', color=c, c2='#fff6e4', pat='stripe', uv=np.c_[q.uv[:, 1] * 4, q.uv[:, 0]], gloss=.25)
    q = lathe([(0, 0), (1.08, 0), (1.08, .14), (0, .14)], 22); k.put(q, 'white', (0, h, 0)); k.put(torus(1.0, .035, 22, 6), 'white', (0, h + .62, 0)); [rod(k, (np.cos(a), h + .1, np.sin(a)), (np.cos(a), h + .62, np.sin(a)), .028, 'white') for a in np.arange(10) / 10 * TAU]
    k.put(cyl(.56, .56, .95, 12), 'any', (0, h + .14, 0), color='#fff2a0', gloss=.6, emit=1.2); [rod(k, (.58 * np.cos(a), h + .14, .58 * np.sin(a)), (.58 * np.cos(a), h + 1.09, .58 * np.sin(a)), .03, 'white') for a in np.arange(6) / 6 * TAU]
    q = lathe([(.82, 0), (.78, .08), (0, .78)], 18); k.put(q, 'any', (0, h + 1.09, 0), color=c, gloss=.3); shiny(k, .11, 'gold', (0, h + 1.95, 0), seg=8); k.lamp((0, h + .6, 0), '#ffe680', 2.6, 2.2)
    doorb(k, .8, 1.7, (0, .6, 1.16), '#2f86d8'); [windowb(k.push((0, y, 1.02 - (y - .6) / h * .3)), .42, .6, (0, 0, 0)) or k.pop() for y in (h * .42, h * .70)]
def clam(k, s=1., c='#ff9ec6', open_=58):
    """진주를 문 큰 조개"""
    with k.push(sc=s):
        f = lambda u, v: (lambda a, r: (r * np.sin(a) * .95, .26 * np.sin(np.pi * v * .5) ** .8 - .02 + .05 * abs(np.sin(u * 7 * np.pi)) * v, r * np.cos(a) - .15))((u - .5) * 2.6, .08 + .92 * v)
        q = sheet(f, 22, 6, True); k.put(q, 'any', color=c, c2='#fff6ea', pat='stripe', uv=q.uv * (7, 1), gloss=.5)
        k.put(q, 'any', (0, .10, -.20), (-open_, 0, 0), sc=(1, -1, 1), color=c, c2='#fff6ea', pat='stripe', uv=q.uv * (7, 1), gloss=.5)
        shiny(k, .19, 'any', (0, .30, .22), seg=14, color='#fffaf4', gloss=.95); k.put(ball((.5, .10, .42), 12, 6), 'any', (0, .12, .25), color='#ffd0e0', gloss=.4)
def anchor(k, s=1.):
    with k.push(sc=s, R=rot(0, 0, 14)):
        rod(k, (0, .05, 0), (0, 1.62, 0), .07, 'navy'); rod(k, (-.42, 1.36, 0), (.42, 1.36, 0), .055, 'navy'); k.put(torus(.17, .045, 14, 6), 'navy', (0, 1.80, 0), (90, 0, 0))
        k.put(tube(smooth([(-.68, .56, 0), (-.50, .16, 0), (0, 0, 0), (.50, .16, 0), (.68, .56, 0)], 11), .075, 7), 'navy'); [k.put(lathe([(.16, 0), (0, .30)], 8), 'navy', (x, .52, 0), (0, 0, -x * 30)) for x in (-.68, .68)]
def tidepool(k, r=1.0, seed=0):
    k.put(cyl(r, r, .03, 20, .004), 'sea', (0, .0, 0), color='#35c4e8', gloss=.9); g = R_(seed)
    for i in range(7): a = i / 7 * TAU + g.uniform(-.2, .2); rock(k.push((r * 1.02 * np.cos(a), -.05, r * 1.02 * np.sin(a))), g.uniform(.22, .38), seed + i); k.pop()
    starfish(k, .16, '#ff8f4a', (r * .3, .03, -r * .2)); starfish(k, .13, '#ff7cb0', (-r * .4, .03, r * .25))
def reefbase(k, g, deck=('#fff1e0', '#f4d0bc'), strip=('#ff7c8a', '#ffb4a4')):
    coping(k, '#fff6ee', '#ffd6c6', 'tile', (2, 2), strip, gloss=.3); ground(k, 3.51, 5.0, 'any', color=deck[0], c2=deck[1], pat='hexa', map='top', rep=(1.7, 1.7), gloss=.12); ground(k, 5.0, 12.5, 'sand', .10, .02, dx=1.7, dz=2.2); ground(k, 12.5, 34, 'sea', -.02, dx=3.4, dz=4, lm=False, gloss=.9)
    q = sheet(lambda u, v: (12.2 + .55 * u + .35 * np.sin(v * 34), .035, -40 * v), 3, 41); k.put(Prim(q[0], q[1] if q[2][:, 1].mean() > 0 else q[1][:, ::-1], np.abs(q[2]) * (0, 1, 0) + (0, 1e-3, 0)), 'any', color='#fff6e8', gloss=.3)
    for z in SLOT[g]:
        with at(k, 3.62, z): q = cyl(.075, .065, 5.2, 9); k.put(q, 'any', color='#fff6ee', c2='#ff8fa4', pat='rail', uv=q.uv * (1, 2.6)); shiny(k, .12, 'gold', (0, 5.28, 0), seg=8)
    across(k, g, flags, 5.15, .7, n=16, cols=('#ff7c8a', '#ffd23e', '#2fd0b8', '#b46af2', '#ff9a3c'))
def reef1(k, g):
    reefbase(k, g)
    with at(k, 9.2, -8.0, -60): beacon(k, 9.5)
    for i, (x, z, w, n) in enumerate(((5.9, -3.0, 2.4, 8), (6.4, -14.6, 2.8, 10), (5.8, -22.0, 2.2, 8), (6.6, -29.4, 3.0, 10), (5.9, -37.0, 2.4, 8))):
        with at(k, x, z, -76, .08, 1.25): corals(k, i * 3 + 20 + (g > 0), w, n)
    with at(k, 7.0, -19.0, -50, .10): clam(k, 1.5, '#ff9ec6')
    with at(k, 7.6, -33.6, -110, .10): clam(k, 1.2, '#b9a0ff', 44)
    with at(k, 8.6, -25.0, 0, .06): tidepool(k, 1.3, 3)
    for x, z, h, l in ((8.8, -15.0, 6.2, 1.1), (9.4, -21.6, 6.6, -1.0), (8.4, -38.4, 6.0, 1.0), (10.6, -1.6, 6.4, 1.2)):
        with at(k, x, z, 30): palm(k, h, l, int(z * 3))
    with at(k, 10.4, -29.6, -40): rowboat(k, '#ff7c8a', '#fff6e4', 3.2, ('#2fd0b8', '#fff6e4'))
    dolphin(k, 1.5, '#8fd0ef', (15.0, 1.5, -18.0), 200); dolphin(k, 1.2, '#9fd8f4', (16.8, .9, -21.5), 215); whale(k, 1.5, (20.0, -.3, -34.0), -120, '#4a8fe0', True, 0)
    for i, (x, z, r) in enumerate(((13.4, -6, 1.1), (14.6, -9, 1.5), (13.2, -27, .9), (14.0, -38, 1.3))):
        with at(k, x, z, 0, 0): rock(k, r, i + 30, c='#ffb4a0', c2='#e07c7c')
    for i, (x, z) in enumerate(((5.4, -7.0), (5.6, -11.0), (5.5, -18.2), (5.4, -25.6), (5.6, -33.0))): (starfish(k, .22, ['#ff8f4a', '#ff7cb0'][i % 2], (x, .10, z)) if i % 2 else shell(k, .24, loc=(x, .10, z), ry=i * 50))
    for i, (x, z, a, it) in enumerate(((4.4, -5.0, 60, 'cup'), (4.5, -10.6, 80, ''), (4.4, -16.2, -60, 'camera'), (4.5, -21.0, -40, 'flag'), (4.4, -29.4, -70, 'ice'), (4.6, -36.2, -50, ''))): stand_(k, x, z, 2000 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.6, -3.4, -7.4, -12.6, -13.4, -19.4, -26.8, -33.4)): sit(k, 3.04, z, 2050 + i * 3 + (g > 0), y=.19)
    return SUN['noon']
def reef2(k, g):
    reefbase(k, g)
    for i, z in enumerate((-5.0, -8.4, -11.8)):
        with at(k, 6.9, z, -72): beachhut(k, ['#ff7c8a', '#2fd0b8', '#b46af2'][i], '#fff6e4', seed=i + 3)
    with at(k, 9.6, -24.0, -70): cliff(k, 7.0, 6.2, 71, 0.)
    with at(k, 7.2, -24.4, -76, .08, 1.5): corals(k, 31, 3.4, 12)
    with at(k, 6.3, -17.0, -40, .10): clam(k, 1.3, '#ffd23e', 50)
    with at(k, 6.6, -31.0, 0, .06): tidepool(k, 1.2, 9)
    with at(k, 6.0, -35.6, -64): lounger(k, '#2fd0b8', '#fff6e4', '#ff7cb0'); parasol(k.push((.95, 0, -.3)), '#ff7c8a', '#fff6e4', 2.6, 1.5); k.pop()
    for i, (x, z, w, n) in enumerate(((5.8, -1.6, 2.2, 8), (5.9, -14.2, 2.2, 7), (6.0, -38.8, 2.6, 9))):
        with at(k, x, z, -76, .08, 1.2): corals(k, i * 5 + 40 + (g > 0), w, n)
    for x, z, h, l in ((9.0, -2.0, 6.4, 1.1), (9.6, -15.0, 6.2, 1.0), (8.8, -33.0, 6.6, -1.0), (10.2, -38.6, 6.0, 1.2)):
        with at(k, x, z, 30): palm(k, h, l, int(z * 3) + 5)
    turtle(k, 1.3, (10.4, .34, -19.0), -150, 0); turtle(k, .8, (11.2, .26, -17.2), -120, 0)
    with at(k, 11.0, -8.0, -30): rowboat(k, '#ffd23e', '#fff6e4', 3.0)
    dolphin(k, 1.4, '#8fd0ef', (15.5, 1.3, -30.0), 160)
    for i, (x, z, r) in enumerate(((13.6, -3, 1.0), (14.2, -13, 1.4), (13.2, -21, .9), (14.4, -36, 1.3))):
        with at(k, x, z, 0, 0): rock(k, r, i + 36, c='#ffb4a0', c2='#e07c7c')
    for i, (x, z) in enumerate(((5.4, -4.0), (5.7, -13.0), (5.6, -20.8), (5.5, -27.0), (5.6, -33.0))): (starfish(k, .22, ['#ff8f4a', '#ff7cb0'][i % 2], (x, .10, z)) if i % 2 == 0 else shell(k, .24, loc=(x, .10, z), ry=i * 50))
    for i, (x, z, a, it) in enumerate(((4.4, -5.6, -60, 'ring'), (4.5, -9.0, -40, ''), (4.4, -13.4, -70, 'glass'), (4.5, -23.6, -60, 'ice'), (4.4, -30.2, -50, 'camera'), (4.5, -34.2, 70, ''))): stand_(k, x, z, 2100 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.0, -7.4, -11.4, -17.0, -19.6, -20.4, -28.4, -37.6)): sit(k, 3.04, z, 2150 + i * 3 + (g > 0), y=.19)
    return SUN['noon']
def wreckbase(k, g):
    reefbase(k, g, ('#e9c890', '#c9a060'), ('#12a8b8', '#5fd8cc'))
    for z in (-2.0, -15.0, -28.0): torch(k, 1.7, True, (4.8, .1, z - (3 if g < 0 else 0)))
def wreck1(k, g):
    wreckbase(k, g)
    with at(k, 9.6, -13.0, -52, -.25): shipwreck(k, 1.1)
    with at(k, 6.0, -22.4, -66, .05): chest(k, 1.35)
    with at(k, 6.2, -5.4, -30, .08): anchor(k, 1.5)
    for i, (x, z) in enumerate(((5.6, -26.4), (6.3, -27.2), (5.7, -28.0))):
        with at(k, x, z, i * 30): (barrel(k) if i != 1 else crate(k, .7))
    with at(k, 6.6, -33.4, -70): surfhut(k)
    for i, (x, z, h) in enumerate(((7.4, -2.0, 3.4), (8.2, -24.6, 4.0), (7.6, -38.6, 3.6))):
        with at(k, x, z, 0, .05): kelp(k, h, i + 3, 3)
    for x, z, h, l in ((8.8, -28.6, 6.4, 1.1), (9.6, -36.4, 6.2, -1.0), (10.6, -3.0, 6.6, 1.2), (5.9, -16.0, 5.6, .9)):
        with at(k, x, z, 30): palm(k, h, l, int(z * 3) + 9)
    with at(k, 5.3, -10.0, -50): easel(k, 'sunset', .95)
    for i, (x, z, w, n) in enumerate(((5.8, -12.4, 2.0, 6), (6.0, -30.6, 2.0, 6))):
        with at(k, x, z, -76, .08, 1.1): corals(k, i * 5 + 60 + (g > 0), w, n)
    for i, (x, z, r) in enumerate(((13.2, -24, 1.0), (14.4, -27, 1.5), (13.4, -36, 1.1), (13.8, -2.0, 1.2))):
        with at(k, x, z, 0, 0): rock(k, r, i + 40)
    for i, (x, z) in enumerate(((5.5, -3.2), (6.2, -18.6), (5.6, -24.4), (5.7, -36.0))): (starfish(k, .20, ['#ff8f4a', '#ff7cb0'][i % 2], (x, .10, z)) if i % 2 else shell(k, .22, loc=(x, .10, z), ry=i * 50))
    for i, (x, z, a, it) in enumerate(((4.4, -5.0, 60, 'camera'), (4.5, -10.6, 80, ''), (4.4, -16.2, -60, 'flag'), (4.5, -21.0, -40, 'hat'), (4.4, -29.4, -70, ''), (4.6, -36.2, -50, 'flag'))): stand_(k, x, z, 2200 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.6, -3.4, -7.4, -12.6, -13.4, -19.4, -26.8, -33.4)): sit(k, 3.04, z, 2250 + i * 3 + (g > 0), y=.19)
    return SUN['golden']
def wreck2(k, g):
    wreckbase(k, g)
    with at(k, 9.8, -8.0, -70): cliff(k, 8.0, 7.4, 73, 0.)
    with at(k, 8.2, -8.0, -70, .1): k.put(ball((1.25, 1.7, .5), 14, 9), 'any', (0, 1.0, .9), color='#141a2a'); [torch(k, 1.9, True, (x, 0, 1.5)) for x in (-1.7, 1.7)]
    with at(k, 6.1, -9.4, -60, .05): chest(k, 1.1)
    with at(k, 6.2, -19.0, -64): guardtower(k, '#12a8b8')
    with at(k, 8.0, -29.0, -60):
        for i in range(9): box(k, (.52, .09, 2.0), (-2.2 + i * .55, .62, 0), 'wood', .02)
        for x in (-2.2, 0, 2.2): [k.put(cyl(.09, .09, 1.5, 8), 'woodd', (x, -.3, z)) for z in (-.95, .95)]
        rowboat(k.push((.4, .05, -2.0), 6), '#ff4d42', '#fff6e4', 3.2, ('#141a2a', '#fff6e4')); k.pop()
    with at(k, 5.8, -24.0, 20, .08): anchor(k, 1.2)
    with at(k, 5.9, -14.2, -60): cannon(k, '#12a8b8', 0)
    for i, (x, z) in enumerate(((5.6, -33.4), (6.3, -34.2), (5.7, -35.0), (6.4, -35.4))):
        with at(k, x, z, i * 30): (barrel(k) if i % 2 == 0 else crate(k, .7))
    for i, (x, z, h) in enumerate(((7.6, -15.6, 3.6), (7.2, -37.6, 3.8))):
        with at(k, x, z, 0, .05): kelp(k, h, i + 7, 3)
    for x, z, h, l in ((9.2, -17.0, 6.4, 1.1), (9.0, -23.4, 6.2, 1.0), (10.2, -36.2, 6.0, -.9), (7.4, -1.6, 6.0, 1.0)):
        with at(k, x, z, 30): palm(k, h, l, int(z * 3) + 13)
    whale(k, 1.4, (19.0, -.3, -16.0), -130, '#4a8fe0', True, 0)
    for i, (x, z, r) in enumerate(((13.6, -5, 1.0), (14.8, -11, 1.4), (13.2, -22, .9), (13.6, -38, 1.3))):
        with at(k, x, z, 0, 0): rock(k, r, i + 45)
    for i, (x, z) in enumerate(((5.4, -2.0), (5.7, -12.0), (5.6, -21.8), (6.0, -27.0), (5.6, -31.0))): (starfish(k, .20, ['#ff8f4a', '#ff7cb0'][i % 2], (x, .10, z)) if i % 2 == 0 else shell(k, .22, loc=(x, .10, z), ry=i * 50))
    for i, (x, z, a, it) in enumerate(((4.4, -5.6, -60, 'flag'), (4.5, -9.0, -40, ''), (4.4, -13.4, -70, 'camera'), (4.5, -23.6, -60, ''), (4.4, -30.2, -50, 'hat'), (4.5, -34.2, 70, ''))): stand_(k, x, z, 2300 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.0, -7.4, -11.4, -17.0, -19.6, -20.4, -28.4, -37.6)): sit(k, 3.04, z, 2350 + i * 3 + (g > 0), y=.19)
    return SUN['golden']
LAND = {f.__name__: f for f in (school1, school2, plaza1, plaza2, snack1, snack2, mill1, mill2, park1, park2, beach1, beach2, forest1, forest2, aqua1, aqua2, night1, night2, arena1, arena2, jungle1, jungle2, ruins1, ruins2, market1, market2, canyon1, canyon2, reef1, reef2, wreck1, wreck2)}
def side(name, g): k = Kit(); k.push(sc=(g, 1, 1)); s = LAND[name](k, g); return k, s
def cross(name): k = Kit(); s = CROSS[name](k); return k, s or SUN['noon']
# ── 월드 4 「Frosty Fjord」: 눈 마을(frost)과 빙하 물길(ice) ──
SNOW = dict(color='#ffffff', c2='#dcebff', gloss=.25)
def pine_(k, h=4., seed=0, r=1.25): tree(k, h, seed, r, '#2f8f7c', '#f4fbff', 'cone')
def mound(k, r=1., seed=0, sy=.45): k.put(blob((r, r * sy, r * .9), .08, seed, 14, 7), 'any', (0, r * sy * .25, 0), (0, seed * 40, 0), **SNOW)
def snowman_(k, s=1., c='#ff4d42', hat='#2f5fc0'):
    with k.push(sc=s):
        for y, r in ((.55, .58), (1.35, .44), (1.98, .33)): k.put(ball(r, 20, 12), 'any', (0, y, 0), color='#ffffff', gloss=.3)
        [k.put(ball(.05, 8, 6), 'any', (x, 2.06, .30), color='#1b2a44') for x in (-.12, .12)]; [k.put(ball(.045, 8, 6), 'any', (0, y, .43), color='#1b2a44') for y in (1.22, 1.42)]
        k.put(cyl(.06, .01, .34, 8), 'any', (0, 1.96, .46), (90, 0, 0), color='#ff8a1f'); k.put(torus(.33, .09, 20, 8), 'any', (0, 1.70, 0), color=c); box(k, (.16, .55, .08), (.16, 1.42, .40), 'any', .03, (12, 0, 8), color=c)
        k.put(cyl(.24, .22, .34, 16, .03), 'any', (0, 2.42, 0), color=hat); k.put(cyl(.38, .38, .06, 18, .02), 'any', (0, 2.27, 0), color=hat)
        for g in (-1, 1): rod(k, (g * .38, 1.42, 0), (g * .95, 1.80, .05), .028, 'woodd'); rod(k, (g * .80, 1.70, .04), (g * .92, 1.98, .04), .02, 'woodd')
def igloo_(k, s=1.):
    with k.push(sc=s):
        n = 6; A = np.linspace(0, np.pi / 2, n + 1)
        for i, (a0, a1) in enumerate(zip(A[:-1], A[1:])): am = (a0 + a1) / 2; k.put(lathe([(np.cos(a0) * .98, np.sin(a0) * .92 + .01), (np.cos(am) * 1.01, np.sin(am) * .95), (np.cos(a1) * .98, np.sin(a1) * .92 - .01)], 36, 60), 'any', color='#f7fcff' if i % 2 else '#d4eaff', gloss=.4)
        b = np.radians(np.linspace(0, 180, 15)); k.put(tube(np.c_[.44 * np.cos(b), .56 * np.sin(b), 0 * b + 1.16], .10, 10), 'any', color='#ffffff', gloss=.4); k.put(cyl(.42, .42, .5, 20), 'any', (0, .06, .92), (90, 0, 0), color='#2b5f9c'); k.lamp((0, .5, 1.5), '#ffd890', 1.2, 1.6)
def berg(k, s=1., seed=0, c='#bfe6ff', c2='#7fc4f2'):
    """뾰족한 빙산"""
    g = R_(seed)
    with k.push(sc=s):
        for i in range(4): r = g.uniform(.7, 1.2) * (1.25 if i == 0 else .8); h = g.uniform(1.8, 3.2) * (1.3 if i == 0 else .8); x, z = (0, 0) if i == 0 else (g.uniform(-1.3, 1.3), g.uniform(-1.0, 1.0)); q = lathe([(r, -.3), (r * .92, h * .25), (r * .5, h * .72), (0, h)], 6, 20); k.put(q, 'any', (x, 0, z), (g.uniform(-7, 7), g.uniform(0, 60), g.uniform(-7, 7)), color=c, c2=c2, gloss=.75)
        k.put(blob((2.0, .22, 1.6), .06, seed, 14, 6), 'any', (0, .0, 0), **SNOW)
def icewall(k, w=8., h=7., seed=0):
    """얼음 벼랑과 고드름"""
    g = R_(seed)
    for i in range(8): x = -w / 2 + (i + .5) * w / 8; hh = h * g.uniform(.75, 1.05); k.put(blob((w / 8 * 1.1, hh * .56, 1.2), .16, seed + i, 12, 10), 'any', (x, hh * .46, -1.0 + g.uniform(-.2, .2)), color='#cfeaff', c2='#8cc8f4', gloss=.6); k.put(blob((w / 8 * 1.0, .5, 1.1), .10, seed + i + 30, 10, 6), 'any', (x, hh * 1.0, -1.0), **SNOW)
    for i in range(12): x = g.uniform(-w / 2, w / 2); y = g.uniform(h * .35, h * .7); l = g.uniform(.5, 1.2); k.put(lathe([(.09, 0), (0, -l)], 7), 'any', (x, y, .15), color='#e4f5ff', gloss=.9)
def logcabin(k, c='#b5713f', c2='#8c5228', door='#ff4d42', seed=0):
    """눈 덮인 통나무집"""
    w, d, h = 3.4, 3.0, 2.3
    for i in range(7): y = .18 + i * .32; [k.put(q, 'any', color=c, c2=c2, pat='bark', uv=q.uv * (1, 3)) for q in (tube([(-w / 2 - .2, y, 0), (w / 2 + .2, y, 0)], .17, 9), tube([(-w / 2 - .2, y, -d), (w / 2 + .2, y, -d)], .17, 9))]; [k.put(q, 'any', color=c, c2=c2, pat='bark', uv=q.uv * (1, 3)) for q in (tube([(s * w / 2, y + .16, .2), (s * w / 2, y + .16, -d - .2)], .17, 9) for s in (-1, 1))]
    box(k, (w - .1, h, d - .1), (0, h / 2, -d / 2), 'any', .02, color=c2)
    for s in (-1, 1): q = sheet(lambda u, v: (s * (w / 2 + .45) * (1 - v), h + .05 + 1.5 * v, .45 - (d + .9) * u), 2, 2, True); k.put(q, 'any', **SNOW); k.put(tube([(s * (w / 2 + .45), h + .05, .45), (s * (w / 2 + .45), h + .05, -d - .45)], .16, 9), 'any', **SNOW)
    k.put(tube([(0, h + 1.55, .5), (0, h + 1.55, -d - .5)], .20, 9), 'any', **SNOW)
    for z in (.02, -d - .02): q = sheet(lambda u, v: ((w / 2) * (2 * u - 1) * (1 - v), h + 1.5 * v, z), 2, 2, True); k.put(q, 'any', color=c, c2=c2, pat='plank', uv=q.uv * (4, 2))
    box(k, (.85, 1.6, .08), (-.7, .8, .20), 'any', .03, color=door, gloss=.3); shiny(k, .05, 'gold', (-.42, .8, .27), seg=8)
    box(k, (.9, .8, .08), (.75, 1.35, .20), 'any', .03, color='#ffe28a', emit=1.1); box(k, (1.0, .07, .12), (.75, 1.35, .22), 'white', .01); box(k, (.07, .9, .12), (.75, 1.35, .22), 'white', .01); k.put(blob((.55, .12, .14), .05, seed, 8, 5), 'any', (.75, .92, .26), **SNOW)
    box(k, (.55, 1.5, .55), (.9, h + 1.25, -d * .6), 'brick', .03); box(k, (.7, .14, .7), (.9, h + 2.0, -d * .6), 'any', .03, **SNOW)
    for i in range(3): k.put(ball(.24 + i * .09, 10, 7), 'any', (.9 + i * .22, h + 2.5 + i * .55, -d * .6), color='#f2f6ff')
    k.lamp((.75, 1.3, .8), '#ffd890', 1.4, 1.8)
def sled(k, c='#ff4d42'):
    for s in (-1, 1): k.put(tube(smooth([(s * .28, .30, .85), (s * .28, .06, .62), (s * .28, .04, -.7)], 9), .03, 6), 'gold'); [rod(k, (s * .28, .05, z), (s * .28, .30, z), .025, 'woodd') for z in (.3, -.5)]
    for i in range(4): box(k, (.13, .04, 1.15), (-.21 + i * .14, .32, -.1), 'any', .01, color=c if i % 2 else '#fff6e4')
def frostbase(k, g, deck=('#eaf4ff', '#c4dcf6'), strip=('#3f8fe0', '#9fd0ff')):
    coping(k, '#ffffff', '#d4e6fa', 'tile', (2, 2), strip, gloss=.45); ground(k, 3.51, 5.0, 'any', color=deck[0], c2=deck[1], pat='hexa', map='top', rep=(1.7, 1.7), gloss=.35); ground(k, 5.0, 13.5, 'any', .10, .55, dx=1.7, dz=2.2, **SNOW); ground(k, 13.5, 34, 'any', .55, 1.6, dx=3.4, dz=4, **SNOW)
    for z in SLOT[g]:
        with at(k, 3.62, z): q = cyl(.075, .065, 5.2, 9); k.put(q, 'any', color='#ffffff', c2='#3f8fe0', pat='rail', uv=q.uv * (1, 2.6)); shiny(k, .12, 'gold', (0, 5.28, 0), seg=8)
    across(k, g, flags, 5.15, .7, n=16, cols=('#3f8fe0', '#ffffff', '#ff4d42', '#ffd23e', '#2fd0b8'))
    for i, (x, z, r) in enumerate(((5.6, -1.0, .7), (5.9, -9.0, .9), (5.5, -17.4, .7), (5.8, -26.6, .9), (5.6, -34.0, .8), (6.0, -39.4, .7))):
        with at(k, x, z): mound(k, r, i + (g > 0) * 7)
def frost1(k, g):
    frostbase(k, g)
    with at(k, 8.4, -6.0, -64, .22): logcabin(k, seed=1)
    with at(k, 8.8, -20.4, -70, .26): logcabin(k, '#c98a4a', '#a0632c', '#2f86d8', 2)
    with at(k, 8.6, -33.6, -60, .26): logcabin(k, '#a86a3c', '#7d4a22', '#2fbf6a', 3)
    with at(k, 5.9, -13.0, -50): snowman_(k, 1.0)
    with at(k, 6.1, -27.4, -110): snowman_(k, .8, '#2fd0b8', '#b46af2')
    with at(k, 5.6, -30.4, -30): sled(k)
    for i, (x, z, h) in enumerate(((6.2, -2.0, 4.2), (10.6, -12.6, 5.6), (6.4, -16.4, 3.8), (10.8, -27.0, 6.0), (6.3, -38.4, 4.4), (11.4, -1.0, 5.4), (11.6, -38.8, 5.8))):
        with at(k, x, z, i * 40, .15 + (x > 9) * .25): pine_(k, h, i + 3)
    for i, z in enumerate((-3.6, -10.4, -17.8, -24.6, -31.2, -37.6)): torch(k, 1.9, True, (4.7, .1, z))
    bg(k, [(15.0, -4, 'cone', 9.0, 3.0), (16.0, -14, 'cone', 10.5, 3.2), (15.2, -25, 'cone', 9.5, 3.0), (16.2, -36, 'cone', 10.5, 3.2), (20, -9, 'cone', 12, 3.6), (20, -30, 'cone', 12.5, 3.6)], 1.0)
    for i, (x, z, a, it) in enumerate(((4.4, -5.0, -60, 'flag'), (4.5, -8.6, 80, 'cup'), (4.4, -15.2, -60, 'camera'), (4.5, -22.0, -40, ''), (4.4, -28.4, -70, 'flag'), (4.6, -35.2, -50, 'cup'))): stand_(k, x, z, 2400 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.6, -3.4, -7.4, -12.6, -13.4, -19.4, -26.8, -33.4)): sit(k, 3.04, z, 2450 + i * 3 + (g > 0), y=.19)
    return SUN['morning']
def frost2(k, g):
    frostbase(k, g)
    with at(k, 7.6, -5.0, -70, .22, 1.9): igloo_(k)
    with at(k, 8.4, -11.4, -55, .25, 1.4): igloo_(k)
    with at(k, 9.0, -24.0, -66, .28): logcabin(k, '#b5713f', '#8c5228', '#ffd23e', 5)
    with at(k, 6.0, -17.6, -70): snowman_(k, 1.15, '#ffd23e', '#ff4d42')
    with at(k, 5.9, -19.8, -40): snowman_(k, .6, '#ff7cb0', '#2fd0b8')
    with at(k, 6.2, -36.0, -60): campfire(k, True)
    with at(k, 7.3, -35.2, 200): logseat(k, 1.3)
    with at(k, 6.0, -37.6, 100): logseat(k, 1.2)
    with at(k, 5.6, -8.8, -120): sled(k, '#2f86d8')
    for i, (x, z, h) in enumerate(((6.3, -1.4, 4.0), (10.4, -3.0, 5.6), (10.8, -16.8, 6.0), (6.4, -29.6, 4.2), (10.6, -31.6, 5.8), (11.2, -38.6, 5.6), (6.2, -22.4, 3.6))):
        with at(k, x, z, i * 40, .15 + (x > 9) * .25): pine_(k, h, i + 13)
    for i, z in enumerate((-2.8, -9.6, -15.4, -22.6, -29.0, -34.6)): torch(k, 1.9, True, (4.7, .1, z))
    bg(k, [(15.0, -8, 'cone', 9.5, 3.0), (16.0, -19, 'cone', 10.5, 3.2), (15.2, -29, 'cone', 9.5, 3.0), (16.2, -39, 'cone', 10.5, 3.2), (20, -2, 'cone', 12, 3.6), (20, -24, 'cone', 12.5, 3.6)], 1.0)
    for i, (x, z, a, it) in enumerate(((4.4, -4.0, -60, 'cup'), (4.5, -12.6, -40, ''), (4.4, -14.4, -70, 'flag'), (4.5, -21.6, -60, 'camera'), (4.4, -27.2, -50, ''), (4.5, -32.2, 70, 'flag'))): stand_(k, x, z, 2500 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.0, -7.4, -11.4, -17.0, -19.6, -20.4, -28.4, -37.6)): sit(k, 3.04, z, 2550 + i * 3 + (g > 0), y=.19)
    return SUN['morning']
def icebase(k, g):
    frostbase(k, g, ('#d8f0ff', '#a4d4f6'), ('#12a8b8', '#8fe4ea'))
def ice1(k, g):
    icebase(k, g)
    with at(k, 10.0, -7.0, -70, .3): icewall(k, 9.0, 8.4, 81)
    with at(k, 10.4, -31.0, -66, .3): icewall(k, 10.0, 10.0, 83)
    with at(k, 7.6, -19.0, -40, .2, 1.5): berg(k, 1., 3)
    with at(k, 6.6, -12.4, 20, .15): berg(k, .6, 5)
    with at(k, 6.4, -26.6, -30, .15): berg(k, .7, 7, '#c8f0f4', '#7fd8dc')
    with at(k, 6.0, -3.4, -70, .15, 1.2): igloo_(k)
    with at(k, 5.9, -36.6, -60): snowman_(k, .9, '#2f86d8', '#ff4d42')
    for i, (x, z, h) in enumerate(((11.6, -18.0, 6.0), (11.2, -21.6, 5.2), (6.3, -31.4, 3.8))):
        with at(k, x, z, i * 40, .2 + (x > 9) * .3): pine_(k, h, i + 23)
    for i, z in enumerate((-5.6, -14.4, -22.8, -30.0, -38.2)): torch(k, 1.9, True, (4.7, .1, z))
    bg(k, [(16.0, -14, 'cone', 10.5, 3.2), (16.2, -24, 'cone', 10.5, 3.2), (20, -19, 'cone', 12, 3.6)], 1.0)
    for i, (x, z, a, it) in enumerate(((4.4, -6.6, -60, 'camera'), (4.5, -10.6, 80, 'flag'), (4.4, -16.2, -60, ''), (4.5, -21.0, -40, 'cup'), (4.4, -28.4, -70, 'flag'), (4.6, -33.6, -50, ''))): stand_(k, x, z, 2600 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.6, -3.4, -7.4, -12.6, -13.4, -19.4, -26.8, -33.4)): sit(k, 3.04, z, 2650 + i * 3 + (g > 0), y=.19)
    return SUN['aqua']
def ice2(k, g):
    icebase(k, g)
    with at(k, 10.2, -19.0, -72, .3): icewall(k, 12.0, 11.0, 87)
    with at(k, 7.4, -5.6, -40, .2, 1.4): berg(k, 1., 11)
    with at(k, 7.8, -33.4, -100, .2, 1.6): berg(k, 1., 13, '#c8f0f4', '#7fd8dc')
    with at(k, 6.3, -27.0, 30, .15): berg(k, .55, 15)
    with at(k, 6.2, -12.6, -70, .15, 1.3): igloo_(k)
    with at(k, 6.0, -20.0, -80): snowman_(k, 1.0, '#ff7cb0', '#2fd0b8')
    with at(k, 5.6, -22.4, -20): sled(k, '#ffd23e')
    for i, (x, z, h) in enumerate(((11.0, -1.6, 5.6), (10.8, -10.4, 5.2), (11.2, -38.6, 6.0), (6.2, -39.0, 3.8))):
        with at(k, x, z, i * 40, .2 + (x > 9) * .3): pine_(k, h, i + 33)
    for i, z in enumerate((-3.0, -9.4, -16.4, -24.4, -30.6, -37.0)): torch(k, 1.9, True, (4.7, .1, z))
    bg(k, [(16.0, -4, 'cone', 10.5, 3.2), (16.2, -36, 'cone', 10.5, 3.2), (20, -10, 'cone', 12, 3.6), (20, -30, 'cone', 12, 3.6)], 1.0)
    for i, (x, z, a, it) in enumerate(((4.4, -5.6, -60, 'flag'), (4.5, -9.0, -40, ''), (4.4, -14.6, -70, 'camera'), (4.5, -23.6, -60, 'cup'), (4.4, -30.2, -50, ''), (4.5, -34.2, 70, 'flag'))): stand_(k, x, z, 2700 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.0, -7.4, -11.4, -17.0, -19.6, -20.4, -28.4, -37.6)): sit(k, 3.04, z, 2750 + i * 3 + (g > 0), y=.19)
    return SUN['aqua']
LAND.update({f.__name__: f for f in (frost1, frost2, ice1, ice2)})
# ── 월드 5 「Sunken City」: 물에 잠긴 대리석 도시(city)와 황금 궁전(palace) ──
MB = dict(color='#f4f1e6', c2='#cfe0de', gloss=.35); GD = dict(color='#ffc62e', gloss=.9); TQ = dict(color='#2fc4c0', c2='#8fe6dc', gloss=.5)
def mcol(k, h=4., r=.30, broken=False, seed=0):
    """홈이 팬 대리석 기둥, 금빛 머리"""
    box(k, (r * 3., .24, r * 3.), (0, .12, 0), 'any', .05, **MB); q = lathe([(r, .24), (r * .93, h * .5), (r * .86, h)], 20, 60); v, t, n = q; f = 1 + .05 * np.cos(np.arctan2(v[:, 2], v[:, 0]) * 10); k.put(Prim(v * np.c_[f, np.ones(len(f)), f], t, n), 'any', **MB)
    if broken: k.put(blob((r * 1.0, .18, r * 1.0), .25, seed, 9, 6), 'any', (0, h + .05, 0), **MB); return
    k.put(torus(r * .95, .06, 16, 6), 'any', (0, h, 0), **GD); box(k, (r * 2.8, .20, r * 2.8), (0, h + .14, 0), 'any', .05, **MB)
def colonnade(k, n=4, gap=1.6, h=4.2, seed=0, roof=True):
    """기둥 줄과 그 위의 들보"""
    for i in range(n):
        with k.push(((i - (n - 1) / 2) * gap, 0, 0)): mcol(k, h, .28, False, seed + i)
    if roof: w = (n - 1) * gap + 1.1; box(k, (w, .42, 1.0), (0, h + .45, 0), 'any', .06, **MB); box(k, (w + .3, .16, 1.2), (0, h + .74, 0), 'any', .04, **TQ); [shiny(k, .13, 'any', (s * w / 2, h + .98, 0), seg=10, **GD) for s in (-1, 1)]
def mdome(k, r=2.6, h=3.0, c=TQ, seed=0):
    """둥근 지붕 집: 대리석 벽, 청록 지붕, 금빛 꼭지, 빛나는 문"""
    q = cyl(r, r, h, 24, .04); k.put(q, 'any', **MB); k.put(torus(r * 1.02, .12, 24, 6), 'any', (0, h, 0), **GD)
    q = lathe([(r * 1.02, 0), (r * .96, r * .34), (r * .72, r * .68), (r * .36, r * .90), (0, r * .98)], 24, 60); k.put(q, 'any', (0, h, 0), pat='scale', uv=q.uv * (10, 4), **c)
    k.put(lathe([(.16, 0), (.06, .3), (.2, .5), (0, .9)], 10), 'any', (0, h + r * .96, 0), **GD)
    b = np.radians(np.linspace(0, 180, 13)); k.put(tube(np.c_[.72 * np.cos(b), 1.3 + .72 * np.sin(b), 0 * b + r * .99], .09, 8), 'any', **GD); box(k, (1.3, 1.9, .10), (0, .95, r * .97), 'any', .03, color='#ffe9a0', emit=1.0); k.lamp((0, 1.2, r + .6), '#ffe0a0', 1.6, 2.2)
    for a in (-52, 52): c_, s_ = np.cos(np.radians(90 - a)), np.sin(np.radians(90 - a)); k.put(ball((.34, .46, .06), 10, 7), 'any', (r * c_, h * .62, r * s_), (0, a, 0), color='#8fe8ff', emit=.8)
def tridentstatue(k, s=1.):
    with k.push(sc=s):
        box(k, (1.5, .5, 1.5), (0, .25, 0), 'any', .08, **MB); box(k, (1.1, .9, 1.1), (0, .95, 0), 'any', .06, **MB); k.put(torus(.62, .06, 16, 6), 'any', (0, 1.42, 0), **GD)
        k.put(cyl(.07, .07, 3.0, 10), 'any', (0, 1.4, 0), **GD); k.put(tube(smooth([(-.5, 4.5, 0), (-.5, 3.95, 0), (-.25, 3.75, 0), (.25, 3.75, 0), (.5, 3.95, 0), (.5, 4.5, 0)], 21), .07, 8), 'any', **GD); [k.put(lathe([(.14, 0), (0, .34)], 8), 'any', (x, y, 0), **GD) for x, y in ((-.5, 4.48), (.5, 4.48), (0, 4.6))]; k.put(cyl(.07, .07, .9, 8), 'any', (0, 3.75, 0), **GD)
def shellgate(k, w=3.4, h=4.4):
    """조개 무늬 금빛 문"""
    for s in (-1, 1):
        with k.push((s * w / 2, 0, 0)): mcol(k, h, .34)
    b = np.radians(np.linspace(0, 180, 21)); k.put(tube(np.c_[w / 2 * np.cos(b), h + .3 + 1.2 * np.sin(b), 0 * b], .26, 10), 'any', **GD)
    f = lambda u, v: (lambda a, r: (r * np.sin(a), h + 1.5 + r * np.cos(a) * .9 - .1, .12 * abs(np.sin(u * 7 * np.pi)) * v))((u - .5) * 2.4, .15 + .95 * v); q = sheet(f, 22, 5, True); k.put(q, 'any', color='#ff9ec6', c2='#fff6ea', pat='stripe', uv=q.uv * (7, 1), gloss=.5)
def citybase(k, g, deck=('#eef4f0', '#c4dcd6'), strip=('#2fc4c0', '#ffc62e')):
    coping(k, '#f7f5ec', '#cfe0de', 'tile', (2, 2), strip, gloss=.4); ground(k, 3.51, 5.2, 'any', color=deck[0], c2=deck[1], pat='check', map='top', rep=(1.3, 1.3), gloss=.3); ground(k, 5.2, 12.5, 'sand', .10, .04, dx=1.7, dz=2.2); ground(k, 12.5, 34, 'sea', -.02, dx=3.4, dz=4, lm=False, gloss=.9)
    for z in SLOT[g]:
        with at(k, 3.62, z): q = cyl(.075, .065, 5.2, 9); k.put(q, 'any', color='#f7f5ec', c2='#2fc4c0', pat='rail', uv=q.uv * (1, 2.6)); shiny(k, .12, 'gold', (0, 5.28, 0), seg=8)
    across(k, g, flags, 5.15, .7, n=16, cols=('#2fc4c0', '#ffc62e', '#b46af2', '#ffffff', '#ff7cb0'))
    for i, z in enumerate((-4.0, -12.0, -20.0, -28.0, -36.0)):
        with at(k, 4.75, z): mcol(k, 1.5, .16); k.put(ball(.2, 12, 8), 'any', (0, 1.95, 0), color='#8fe8ff', emit=1.2); k.lamp((0, 2.0, 0), '#8fe8ff', 1.1, 1.6)
def city1(k, g):
    citybase(k, g)
    with at(k, 8.6, -8.0, -72): mdome(k, 2.5, 2.9)
    with at(k, 6.3, -18.0, -90): colonnade(k, 5, 1.5, 4.0, 3)
    with at(k, 9.2, -29.0, -66): mdome(k, 3.0, 3.4, dict(color='#b46af2', c2='#e0c4ff', gloss=.5))
    with at(k, 6.2, -23.6, -70): tridentstatue(k, .8)
    for i, (x, z, h, b) in enumerate(((5.9, -2.2, 2.4, True), (6.2, -13.4, 3.4, False), (5.9, -35.0, 1.6, True), (6.6, -37.4, 3.0, False), (7.4, -1.0, 3.6, False))):
        with at(k, x, z): mcol(k, h, .26, b, i)
    for i, (x, z, h) in enumerate(((7.6, -14.4, 3.6), (8.0, -21.0, 4.2), (7.4, -34.0, 3.6), (10.8, -17.6, 4.4))):
        with at(k, x, z, 0, .05): kelp(k, h, i + 3, 3)
    for i, (x, z, w, n) in enumerate(((5.8, -5.6, 2.0, 7), (5.9, -27.2, 2.2, 8), (6.0, -39.0, 2.0, 6))):
        with at(k, x, z, -76, .08, 1.1): corals(k, i * 5 + 100 + (g > 0), w, n)
    jelly(k, .7, '#ff8fe0', (7.0, 4.6, -11.0)); jelly(k, .5, '#8fe8ff', (8.4, 5.6, -24.0)); jelly(k, .6, '#ffd23e', (6.6, 4.2, -32.0))
    turtle(k, 1.1, (11.4, .3, -36.0), -140, 0); whale(k, 1.4, (19.5, -.3, -12.0), -120, '#4a8fe0', True, 0)
    for i, (x, z, r) in enumerate(((13.4, -4, 1.0), (14.2, -20, 1.4), (13.2, -31, .9))):
        with at(k, x, z, 0, 0): rock(k, r, i + 50, c='#d6e4e0', c2='#9cc0bc')
    for i, (x, z, a, it) in enumerate(((4.4, -5.0, 60, 'camera'), (4.5, -10.6, 80, ''), (4.4, -16.2, -60, 'flag'), (4.5, -21.6, -40, 'hat'), (4.4, -29.4, -70, ''), (4.6, -34.2, -50, 'flag'))): stand_(k, x, z, 3100 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.6, -3.4, -7.4, -12.6, -13.4, -19.4, -26.8, -33.4)): sit(k, 3.04, z, 3150 + i * 3 + (g > 0), y=.19)
    return SUN['aqua']
def city2(k, g):
    citybase(k, g)
    with at(k, 6.4, -6.0, -90): colonnade(k, 4, 1.6, 4.4, 9)
    with at(k, 9.0, -17.0, -70): mdome(k, 2.8, 3.2, dict(color='#ff9ec6', c2='#ffe0ee', gloss=.5))
    with at(k, 6.2, -26.0, -84): stonearch(k, 3.0, 3.2, 3)
    with at(k, 8.8, -34.0, -66): mdome(k, 2.4, 2.8)
    with at(k, 6.0, -12.4, -60, .10): clam(k, 1.5, '#ffd23e', 52)
    for i, (x, z, h, b) in enumerate(((5.9, -1.0, 3.0, False), (6.0, -21.4, 1.8, True), (5.9, -30.4, 3.4, False), (6.4, -38.6, 2.2, True))):
        with at(k, x, z): mcol(k, h, .26, b, i + 7)
    for i, (x, z, h) in enumerate(((7.6, -10.6, 3.8), (7.8, -23.0, 4.0), (10.8, -27.6, 4.4), (7.2, -39.4, 3.6))):
        with at(k, x, z, 0, .05): kelp(k, h, i + 9, 3)
    for i, (x, z, w, n) in enumerate(((5.8, -15.6, 2.0, 7), (5.9, -32.6, 2.2, 8), (6.0, -3.4, 2.0, 6))):
        with at(k, x, z, -76, .08, 1.1): corals(k, i * 5 + 120 + (g > 0), w, n)
    jelly(k, .6, '#8fe8ff', (7.2, 4.8, -4.0)); jelly(k, .7, '#ff8fe0', (7.4, 5.2, -20.0)); jelly(k, .5, '#b9a0ff', (6.8, 4.4, -36.0))
    dolphin(k, 1.4, '#8fd0ef', (15.0, 1.4, -24.0), 190); turtle(k, .9, (11.6, .28, -8.0), -120, 0)
    for i, (x, z, r) in enumerate(((13.6, -14, 1.1), (14.4, -30, 1.3), (13.2, -38, .9))):
        with at(k, x, z, 0, 0): rock(k, r, i + 56, c='#d6e4e0', c2='#9cc0bc')
    for i, (x, z, a, it) in enumerate(((4.4, -5.6, -60, 'flag'), (4.5, -9.0, -40, ''), (4.4, -14.4, -70, 'camera'), (4.5, -23.6, -60, ''), (4.4, -30.2, -50, 'hat'), (4.5, -34.2, 70, 'cup'))): stand_(k, x, z, 3200 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.0, -7.4, -11.4, -17.0, -19.6, -20.4, -28.4, -37.6)): sit(k, 3.04, z, 3250 + i * 3 + (g > 0), y=.19)
    return SUN['aqua']
def palacebase(k, g): citybase(k, g, ('#fff4d8', '#f0d48c'), ('#ffc62e', '#b46af2'))
def palace1(k, g):
    palacebase(k, g)
    with at(k, 10.2, -20.0, -70): mdome(k, 4.2, 4.6, dict(color='#ffc62e', c2='#ffe680', gloss=.8))
    with at(k, 6.6, -20.0, -90): shellgate(k, 3.6, 4.6)
    with at(k, 6.4, -9.0, -90): colonnade(k, 4, 1.6, 4.6, 21)
    with at(k, 6.4, -31.0, -90): colonnade(k, 4, 1.6, 4.6, 25)
    with at(k, 5.9, -14.6, -60): tridentstatue(k, .7)
    with at(k, 5.9, -25.4, -120): tridentstatue(k, .7)
    with at(k, 6.0, -37.4, -60, .08): chest(k, 1.3)
    for i, (x, z, h) in enumerate(((7.6, -3.0, 3.8), (8.2, -38.4, 4.2), (11.6, -8.6, 4.4), (11.4, -32.6, 4.4))):
        with at(k, x, z, 0, .05): kelp(k, h, i + 15, 3)
    for i, (x, z, w, n) in enumerate(((5.8, -2.6, 2.0, 7), (5.9, -34.6, 2.0, 6))):
        with at(k, x, z, -76, .08, 1.1): corals(k, i * 5 + 140 + (g > 0), w, n)
    jelly(k, .7, '#ffd23e', (7.2, 5.4, -14.0)); jelly(k, .7, '#ff8fe0', (7.2, 5.4, -26.0)); jelly(k, .5, '#8fe8ff', (6.6, 4.4, -4.0))
    whale(k, 1.5, (20.0, -.3, -30.0), -120, '#4a8fe0', True, 0)
    for i, (x, z, a, it) in enumerate(((4.4, -5.0, 60, 'flag'), (4.5, -10.6, 80, 'camera'), (4.4, -16.2, -60, ''), (4.5, -23.0, -40, 'flag'), (4.4, -29.4, -70, 'cup'), (4.6, -36.2, -50, ''))): stand_(k, x, z, 3300 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.6, -3.4, -7.4, -12.6, -13.4, -19.4, -26.8, -33.4)): sit(k, 3.04, z, 3350 + i * 3 + (g > 0), y=.19)
    return SUN['golden']
def palace2(k, g):
    palacebase(k, g)
    with at(k, 9.0, -7.0, -72): mdome(k, 2.8, 3.2, dict(color='#ffc62e', c2='#ffe680', gloss=.8))
    with at(k, 9.4, -32.0, -68): mdome(k, 3.0, 3.6, dict(color='#b46af2', c2='#e0c4ff', gloss=.5))
    with at(k, 6.4, -19.6, -90): colonnade(k, 6, 1.5, 4.8, 31)
    with at(k, 8.6, -19.6, -70, .1, 1.3): tridentstatue(k, 1.)
    with at(k, 6.0, -12.8, -60, .10): clam(k, 1.4, '#b9a0ff', 50)
    with at(k, 6.0, -26.6, -110, .10): clam(k, 1.2, '#ff9ec6', 46)
    for i, (x, z, h, b) in enumerate(((5.9, -1.6, 3.2, False), (6.0, -37.0, 2.0, True), (6.6, -39.2, 3.4, False))):
        with at(k, x, z): mcol(k, h, .26, b, i + 17)
    for i, (x, z, h) in enumerate(((7.4, -14.0, 3.8), (7.6, -25.0, 4.0), (11.2, -14.6, 4.4), (11.0, -24.6, 4.4))):
        with at(k, x, z, 0, .05): kelp(k, h, i + 21, 3)
    for i, (x, z, w, n) in enumerate(((5.8, -4.6, 2.0, 7), (5.9, -30.0, 2.2, 8))):
        with at(k, x, z, -76, .08, 1.1): corals(k, i * 5 + 160 + (g > 0), w, n)
    jelly(k, .6, '#ffd23e', (7.0, 5.0, -3.0)); jelly(k, .7, '#8fe8ff', (7.4, 5.6, -22.0)); jelly(k, .6, '#ff8fe0', (6.8, 4.6, -35.0))
    dolphin(k, 1.5, '#8fd0ef', (15.0, 1.5, -10.0), 200); dolphin(k, 1.2, '#9fd8f4', (16.6, .9, -13.0), 215)
    for i, (x, z, a, it) in enumerate(((4.4, -5.6, -60, 'cup'), (4.5, -9.0, -40, 'flag'), (4.4, -14.4, -70, ''), (4.5, -23.6, -60, 'camera'), (4.4, -30.2, -50, 'flag'), (4.5, -34.2, 70, ''))): stand_(k, x, z, 3400 + i * 7 + (g > 0) * 3, a, item=it)
    for i, z in enumerate((-1.0, -7.4, -11.4, -17.0, -19.6, -20.4, -28.4, -37.6)): sit(k, 3.04, z, 3450 + i * 3 + (g > 0), y=.19)
    return SUN['golden']
LAND.update({f.__name__: f for f in (city1, city2, palace1, palace2)})
# ══ 월드 6 「World Championship」: 붉은 융단과 금빛 큰 경기장(grand), 나라 깃발이 늘어선 큰길(avenue) ══
NATION = [('#ff4d42', '#ffffff', 'stripe'), ('#2f6fe0', '#ffd23e', 'check'), ('#52c648', '#ffd23e', 'dots'), ('#ffffff', '#ff4d42', 'dots'), ('#ff8f22', '#2f9f4a', 'stripe'), ('#8f62f2', '#ffffff', 'check'), ('#4cc3f5', '#ffffff', 'stripe'), ('#ffc928', '#ff4d42', 'stripe'), ('#ff7cb0', '#ffffff', 'dots'), ('#1f3468', '#ffd23e', 'stripe')]
def grandbase(k, g):
    coping(k, '#fffaf0', '#ffc928', strip=('#c8242e', '#ffd23e')); floats(k, ('#ffd23e', '#c8242e', '#fffaf0', '#2f6fe0')); ground(k, 3.51, 7.0, 'any', color='#c8242e', c2='#a81c28', pat='tile', map='top', rep=(1.4, 1.4), gloss=.3); ground(k, 7.0, 30, 'any', .06, dx=3, dz=4, lm=False, color='#3a2a5a', c2='#2e2148', pat='tile', map='top', rep=(1, 1))
    q = tube([(3.60, .13, z) for z in np.linspace(0, -40, 15)], .03, 5, False); k.put(q, 'lit', color='#ffe07a')
    for z in SLOT[g]:
        with at(k, 3.62, z): q = cyl(.08, .07, 5.6, 10); k.put(q, 'any', color='#ffc23a', gloss=.8); star(k, .22, 'gold', (0, 5.8, 0), .12, 90)
    across(k, g, flags, 5.5, .8, n=19, seed=6, cols=['red', 'white', 'yellow', 'sky', 'green', 'white', 'purple', 'orange'])
def grand1(k, g):
    grandbase(k, g)
    for i, z in enumerate((-5.2, -15.0, -24.8, -34.6)):
        with at(k, 6.3, z): stand(k, 9.2, 5, 211 + i * 3 + (g > 0), '#c8242e', '#fff4d8', ('#ffc928', '#fffaf0') if i % 2 else ('#fffaf0', '#ffc928'), .96)
    for i, z in enumerate((-10.1, -29.7)):
        with at(k, 8.2, z): floodlight(k, 10.0, 0, True)
    for i, (n, z) in enumerate((('gogo', -3.0), ('ad3', -7.2), ('team', -13.0), ('ad1', -17.2), ('gogo', -22.8), ('ad2', -27.0), ('team', -32.6), ('ad4', -36.8))):
        with at(k, 5.25, z, -90): adboard(k, n, 3.0 if n not in ('gogo', 'team') else 2.6)
    for i, z in enumerate(np.linspace(-1.5, -38.5, 10)):
        c = NATION[(i + (g > 0) * 5) % 10]
        with at(k, 4.55, z): flagpole(k, 5.6, c[0], c[1], i, c[2], 1.3)
    with at(k, 4.4, -19.9, -50): cannon(k, '#ffc928')
    with at(k, 4.4, -39.2, -50): cannon(k, '#c8242e')
    for i, (x, z, a, it) in enumerate(((4.5, -4.4, -60, 'flag'), (4.4, -10.0, -40, 'camera'), (4.5, -12.4, -70, 'flag'), (4.5, -21.4, -50, 'flag'), (4.4, -29.6, -40, 'camera'), (4.5, -33.0, -80, 'flag'))): stand_(k, x, z, 2120 + i * 7 + (g > 0) * 3, a, item=it)
    return SUN['arena']
def grand2(k, g):
    grandbase(k, g)
    with at(k, 7.8, -5.0, -74): bigscreen(k, 7.4)
    with at(k, 5.5, -12.2, -66): podium(k, 1.25); s = [animal(k, 2150 + i * 11, (x, h, 0), 0, 1.0, 'stand', item='flag' if i != 1 else 'cup') for i, (x, h) in enumerate(((0, 1.14), (-1.25, .78), (1.25, .54)))]
    for i, z in enumerate((-19.4, -29.2, -38.6)):
        with at(k, 6.3, z): stand(k, 9.2, 5, 241 + i * 3 + (g > 0), '#c8242e', '#fff4d8', ('#ffc928', '#fffaf0'), .96)
    with at(k, 8.2, -14.4): floodlight(k, 10.0)
    with at(k, 8.2, -34.3): floodlight(k, 10.0)
    for i, (n, z) in enumerate((('team', -2.4), ('ad2', -6.0), ('gogo', -17.4), ('ad3', -21.4), ('team', -27.2), ('ad1', -31.2), ('gogo', -36.6))):
        with at(k, 5.25, z, -90): adboard(k, n, 3.0 if n not in ('gogo', 'team') else 2.6)
    for i, z in enumerate(np.linspace(-15.5, -38.5, 7)):
        c = NATION[(i + 3 + (g > 0) * 5) % 10]
        with at(k, 4.55, z): flagpole(k, 5.6, c[0], c[1], i, c[2], 1.3)
    with at(k, 4.5, -8.6, -50): cannon(k, '#ffc928')
    with at(k, 4.5, -24.4, -50): cannon(k, '#c8242e')
    for i, (x, z, a, it) in enumerate(((4.5, -15.2, -40, 'camera'), (4.4, -16.6, 80, 'flag'), (4.5, -25.8, -50, 'flag'), (4.4, -34.2, -40, 'camera'), (4.5, -36.0, -70, 'flag'))): stand_(k, x, z, 2180 + i * 7 + (g > 0) * 3, a, item=it)
    return SUN['arena']
def avenuebase(k, g):
    coping(k, '#fffaf0', '#ffc928', strip=('#2f6fe0', '#ffd23e')); floats(k, ('#ffd23e', '#2f6fe0', '#fffaf0', '#ff4d42')); plazafloor(k, '#fff4e0', '#f0d8b0')
    ground(k, 9.8, 30, 'any', .06, dx=3, dz=4, lm=False, color='#58b860', c2='#8cd870', pat='grass', map='top', rep=(1, 1))
    for i, z in enumerate(np.linspace(-2., -38., 13)):
        c = NATION[(i + (g > 0) * 4) % 10]
        with at(k, 4.2, z): flagpole(k, 5.0, c[0], c[1], i, c[2], 1.2)
    across(k, g, flags, 5.2, .8, n=19, seed=8, cols=['red', 'white', 'yellow', 'sky', 'green', 'white', 'purple', 'orange'])
def avenue1(k, g):
    avenuebase(k, g)
    for i, (z, f, w) in enumerate(((-5.0, 3, 5.0), (-14.6, 2, 4.4), (-24.0, 3, 5.2), (-34.0, 2, 4.6))):
        with at(k, 8.4, z, -90): whitehouse(k, w, 3.6, 3.0, f, 1.1 if i == 2 else 0, 60 + i + (g > 0) * 4, shop=None)
    with at(k, 6.0, -9.8, -90): ballooncart(k, 3 + (g > 0))
    with at(k, 6.2, -19.4): fountain(k, 1.5)
    with at(k, 6.0, -29.2, -86): tent(k, '#ff4d42')
    with at(k, 5.8, -38.4, -86): tent(k, '#2f86e0')
    for i, z in enumerate((-2.2, -12.2, -27.0, -36.4)):
        with at(k, 5.4, z, -90): flowerbed(k, 2.6, .8, .34, seed=i + 30)
    for i, (x, z, a, it) in enumerate(((4.9, -3.6, -60, 'flag'), (5.0, -8.4, -40, 'camera'), (4.9, -15.8, -70, 'flag'), (5.1, -22.6, -50, ''), (4.9, -30.8, -40, 'flag'), (5.0, -35.2, -80, 'cup'))): stand_(k, x, z, 2220 + i * 7 + (g > 0) * 3, a, item=it)
    return SUN['noon']
def avenue2(k, g):
    avenuebase(k, g)
    for i, (z, f, w) in enumerate(((-4.4, 2, 4.4), (-13.6, 3, 5.2), (-33.6, 3, 5.0))):
        with at(k, 8.4, z, -90): whitehouse(k, w, 3.6, 3.0, f, 1.1 if i == 1 else 0, 70 + i + (g > 0) * 4, shop=None)
    with at(k, 7.2, -23.6, -74): bigscreen(k, 5.6)
    with at(k, 6.0, -8.8, -86): tent(k, '#ffc928')
    with at(k, 6.0, -19.0, -90): ballooncart(k, 5 + (g > 0))
    with at(k, 6.0, -28.6, -90): flowerstall(k, 4 + (g > 0))
    with at(k, 6.2, -38.0): fountain(k, 1.4, False)
    for i, z in enumerate((-1.6, -16.2, -31.2)):
        with at(k, 5.4, z, -90): flowerbed(k, 2.6, .8, .34, seed=i + 40)
    for i, (x, z, a, it) in enumerate(((4.9, -6.2, -60, 'camera'), (5.0, -11.4, -40, 'flag'), (4.9, -21.0, -70, 'flag'), (5.1, -26.2, -50, 'cup'), (4.9, -33.8, -40, 'flag'), (5.0, -36.2, -80, ''))): stand_(k, x, z, 2260 + i * 7 + (g > 0) * 3, a, item=it)
    return SUN['noon']
LAND.update({f.__name__: f for f in (grand1, grand2, avenue1, avenue2)})
