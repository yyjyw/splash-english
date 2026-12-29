# 새 소품 ④: 비밀의 숲 · 바닷속 터널 · 등불 야시장 · 결승 경기장
from props5 import *
from sdf import Clay, mesh
# ── 숲 ──
def bigtree(k, h=7.5, r=.85, seed=0, crown=3.0, c='#2a9440', c2='#8fd94a', face=False):
    """아름드리나무: 뿌리가 퍼진 굵은 줄기"""
    q = lathe([(r * 1.75, -.05), (r * 1.25, .35), (r * 1.02, 1.1), (r * .92, h * .5), (r * 1.05, h * .72)], 16, 80); v = q[0].copy(); a = np.arctan2(v[:, 0], v[:, 2]); w = np.clip(1.4 - v[:, 1], 0, 1.4) / 1.4; v[:, [0, 2]] *= (1 + (.10 + .30 * w) * np.cos(a * 5 + seed))[:, None]; v[:, 0] += .10 * np.sin(v[:, 1] * 1.1 + seed); k.put(Prim(v, q[1], norms_welded(v, q[1]), q.uv), 'any', color='#a8744a', c2='#7d5031', pat='bark', uv=q.uv * (3, .8), gloss=0.); g = R_(seed)
    for i in range(4): b = i * 1.57 + seed; k.put(tube(smooth([(0, h * .55, 0), (np.cos(b) * crown * .35, h * .72, np.sin(b) * crown * .35), (np.cos(b) * crown * .7, h * .80, np.sin(b) * crown * .7)], 6), np.linspace(.30, .10, 6) * r / .85, 7), 'any', color='#a8744a', c2='#7d5031', pat='bark', uv=(3, 1) and None)
    for i in range(8): b = i * 2.4 + seed; q_ = crown * (.36 if i == 7 else g.uniform(.38, .50)); d = 0 if i == 7 else crown * .62; k.put(blob((q_, q_ * .78, q_), .10, seed * 9 + i, 13, 9), 'leafy', (np.cos(b) * d, h * (1.06 if i == 7 else .86) + g.uniform(-.25, .35), np.sin(b) * d), color=c, c2=c2)
    if face: [(k.put(ball((.17, .20, .08), 10, 7), 'white', (x * .30, 2.2, r * 1.02)), shiny(k, (.08, .10, .05), 'black', (x * .30 + .02, 2.18, r * 1.10), seg=8)) for x in (-1, 1)]; k.put(tube(smooth([(-.24, 1.72, r * 1.05), (0, 1.60, r * 1.10), (.24, 1.72, r * 1.05)], 7), .035, 6), 'any', color='#5e3a20')
def treehouse(k, seed=0, lit='#ffd48a', ry=0):
    with k.push(ry=ry):
        bigtree(k, 8.4, .95, seed, 3.2); y = 3.1; k.put(cyl(2.05, 2.05, .16, 22, .04), 'any', (0, y, 0), color='#dca568', c2='#c08848', pat='plank', map='top', rep=(3.2, 1)); [k.put(tube([(1.9 * np.cos(a), y, 1.9 * np.sin(a)), (.9 * np.cos(a), y - 1.3, .9 * np.sin(a))], .07, 6), 'woodd') for a in np.arange(6) / 6 * TAU]
        for i in range(14): a = i / 14 * TAU; abs(a - 1.57) > .35 and k.put(cyl(.035, .035, .72, 5), 'woodd', (1.95 * np.cos(a), y + .14, 1.95 * np.sin(a)))
        rope(k, *[np.array((1.95 * np.cos(a), y + .82, 1.95 * np.sin(a))) for a in (1.95, 3.3)], .06, .025); q = torus(1.95, .035, 28, 5); k.put(q, 'woodd', (0, y + .84, 0))
        with k.push((0, y + .16, .60), 0): house(k, 2.1, 1.7, 1.85, 'woodw', '#f0b878', '#dfa05c', 'white', ('#e8503a', '#cf3f2e', 'scale'), 1.15, '#12b8ae', ('pink', 'yellow'), '#4cb0e8', seed, 1, 'gable', None, None, lit, 'z', 'round', True)
        for i in range(8): box(k, (.62, .07, .10), (0, .30 + i * .38, 2.05 - i * .012), 'woodh', .02)
        [k.put(tube([(x, 0, 2.12), (x, y + .1, 2.0)], .035, 6), 'any', color='#e8c48a', c2='#c4935a', pat='twist') for x in (-.30, .30)]; signb(k, 'treehouse', 1.7, (0, y - .30, 2.12), 0, 'woodd', .08)
        rope(k, (1.6, y - .1, 1.1), (1.6, 1.0, 1.1), 0, .02, n=3); q = torus(.30, .09, 18, 8); k.put(q, 'black', (1.6, .72, 1.1), (90, 0, 0))
        lit and (k.lamp((0, y + 1.3, 2.3), lit, 1.2, 1.2), k.put(ball(.11, 8, 6), 'lit', (0, y + 1.95, 2.25), color=lit))
def shroom(k, h=1.0, r=.6, c='#ff4d42', loc=(0, 0, 0), seed=0, lean=8, face=False, lit=None):
    with k.push(loc, R=rot(lean * np.sin(seed), 0, lean * np.cos(seed))): q = lathe([(r * .42, 0), (r * .30, h * .3), (r * .26, h * .8), (r * .34, h)], 12); k.put(q, 'any', color='#fff3dc', c2='#f0dcb8', pat='stripe', uv=q.uv * (6, 1)); q = lathe([(0, 0), (r * .96, -.10 * r), (r * 1.02, .06 * r), (r * .90, .46 * r), (r * .52, .86 * r), (0, 1.02 * r)], 20, 62); k.put(q, 'any', (0, h, 0), color=c, c2='#fff8ec', pat='dots', uv=q.uv * (9, 2.6 / max(r, .3)), gloss=.4)
    if face: [shiny(k, (.05, .07, .03), 'black', (loc[0] + x * .12, loc[1] + h * .55, loc[2] + r * .30), seg=7) for x in (-1, 1)]
def fern(k, r=.8, seed=0, c='#2fa350', c2='#7fd860', n=8):
    g = R_(seed)
    for i in range(n): a = i / n * TAU + g.uniform(-.2, .2); L = r * g.uniform(.9, 1.15); f = lambda u, v, a=a, L=L: (lambda x, y, w: (x * np.cos(a) - w * np.sin(a), y, x * np.sin(a) + w * np.cos(a)))(L * v ** 1.1, L * (1.25 * v - .95 * v * v), (u - .5) * L * .42 * np.sin(np.pi * min(1, v * .92 + .06)) ** .6); q = sheet(f, 3, 7, True); k.put(q, 'any', color=c, c2=c2, pat='chevron', uv=np.c_[q.uv[:, 0], -q.uv[:, 1] * 8 + np.abs(q.uv[:, 0] - .5)], sway=np.clip(q.uv[:, 1], 0, 1) * .5)
def cliff(k, w=6., h=5.2, seed=0, fall=1.7):
    """이끼 낀 바위 벼랑과 폭포"""
    g = R_(seed)
    for i in range(9): x = -w / 2 + (i + .5) * w / 9; e = abs(x) > fall * .5 + .15; hh = h * (g.uniform(.78, 1.05) if e else .80); k.put(blob((w / 9 * 1.05, hh * .56, 1.2), .20, seed + i, 12, 10), 'rockm', (x, hh * .46, -1.0 - .25 * abs(x) / w + g.uniform(-.2, .2)), color='#a9a49a', c2='#7f8590')
    for i in range(6): x = g.uniform(-w / 2, w / 2); abs(x) > fall * .6 and rock(k.push((x, 0, g.uniform(.1, .9))), g.uniform(.35, .7), seed + 20 + i) or 0; abs(x) > fall * .6 and k.pop()
    f = lambda u, v: ((u - .5) * fall * (1 + .15 * v), h * .84 - (h * .84 - .12) * v ** 1.5 + .02, -.30 + 1.0 * v ** .55 + .10 * np.sin(u * 9)); q = sheet(f, 9, 14); s = q[2][:, 2].mean() < 0; k.put(Prim(q[0], q[1][:, ::-1] if s else q[1], -q[2] if s else q[2], q.uv), 'flow', uv=q.uv * (fall * .7, 1.6), gloss=.7); k.put(blob((fall * .8, .26, .62), .34, 4, 16, 7), 'any', (0, .10, .95), color='#f2fdff', gloss=.2); q = cyl(w * .36, w * .36, .05, 28, .01); k.put(q, 'any', (0, .0, 1.5), sc=(1, 1, .55), color='#59cfe0', c2='#8fe6ee', pat='wave', map='top', rep=(2, 2), gloss=.9)
    for i in range(5): fern(k.push((-w / 2 + .5 + i * (w - 1) / 4, h * .90 if i in (1, 3) else .15, .55 if i not in (1, 3) else -.6)), .62, i); k.pop()
def hedgewall(k, w=4., h=1.7, d=.8, fl=None, gap=None, seed=0):
    q = rbox((w, h, d), .18, 1, (max(1, int(w / .8)), 2, 1)); g = R_(seed); v = q[0] + g.normal(0, .018, q[0].shape); k.put(Prim(v, q[1], q[2]), 'hedge', (0, h / 2, 0)); [daisy(k, fl[i % len(fl)], 0, 1.15, (g.uniform(-w / 2 + .2, w / 2 - .2), g.uniform(.4, h - .2), d / 2 + .03), False, 88, 0) for i in range(int(w * 3) if fl else 0)]
    [k.put(blob((d * .52, d * .46, d * .52), .08, seed + i, 11, 7), 'hedge', (x, h + d * .32, 0)) for i, x in enumerate(np.linspace(-w / 2 + d * .5, w / 2 - d * .5, max(2, int(w / 1.6))))]
def lotus(k, loc, r=.42, fl=True, seed=0, ry=0):
    a = np.linspace(.22, TAU - .22, 13); v = np.r_[[(0, .0, 0)], np.c_[r * np.cos(a), .02 + .015 * np.cos(a * 4), r * np.sin(a)]]; t = np.array([(0, i + 2, i + 1) for i in range(12)])
    with k.push(loc, ry):
        k.put(Prim(v, t, np.repeat([[0, 1., 0]], len(v), 0)), 'any', color='#3aa850', c2='#6fd060', pat='chevron', map='top', rep=(3, 3), gloss=.6, sway=None)
        if fl:
            for j, (n, R, y, tl, c) in enumerate(((8, .23, .05, 38, '#ff8fc0'), (6, .15, .09, 62, '#ffc0dc'))):
                for i in range(n): b = i / n * TAU + j * .4; k.put(ball((.055, .13, .025), 6, 5), 'any', (R * .62 * np.sin(b), y + .06, R * .62 * np.cos(b)), (tl, np.degrees(b), 0) if False else (90 - tl, np.degrees(b), 0), color=c, gloss=.3)
            k.put(ball((.06, .05, .06), 7, 5), 'yellow', (0, .11, 0))
def hollowlog(k, L=1.9, r=.42):
    q = tube([(-L / 2, r, 0), (L / 2, r, 0)], r, 14, False); k.put(q, 'any', color='#a8744a', c2='#7d5031', pat='bark', uv=q.uv * (2.4, .8)); q2 = tube([(-L / 2, r, 0), (L / 2, r, 0)], r * .80, 14, False); k.put(Prim(q2[0], q2[1][:, ::-1], -q2[2]), 'any', color='#5e3a20'); [k.put(torus(r * .90, r * .10, 16, 5), 'any', (s * L / 2, r, 0), (0, 0, 90), color='#e8c48a') for s in (-1, 1)]; shroom(k, .22, .15, '#ff8f22', (-.4, r * 1.92, .08), 1); shroom(k, .30, .19, '#ff4d42', (-.12, r * 1.94, -.05), 2)
def ropebridge(k, a, b, w=.7, sag=.35):
    a, b = np.array(a, float), np.array(b, float); L = np.linalg.norm(b - a); n = int(L / .30); d = (b - a) / L; s = np.cross([0, 1, 0], d); s /= np.linalg.norm(s); f = lambda t: a + (b - a) * t - np.array([0, 4 * sag * t * (1 - t), 0]); ry = np.degrees(np.arctan2(-d[2], d[0]))
    for i in range(n): box(k, (.22, .06, w), f((i + .5) / n), 'woodh', 0, (0, ry, 0))
    for z in (-1, 1): e = s * z * w * .5; rope(k, a + e + (0, .75, 0), b + e + (0, .75, 0), sag * .9, .03); [rod(k, f(t) + e, f(t) + e + (0, .72, 0), .012, 'any', 4, color='#e8c48a') for t in np.linspace(.08, .92, max(3, int(L / .8)))]
def lanternpost(k, h=2.2, lit='#ffd48a', loc=(0, 0, 0)):
    with k.push(loc): k.put(tube(smooth([(0, 0, 0), (0, h * .8, 0), (.10, h, 0), (.38, h + .04, 0)], 9), .05, 7), 'woodd'); jar(k, (.38, h - .42, 0), lit)
def jar(k, loc, lit='#ffd48a', r=.13):
    with k.push(loc): k.put(lathe([(0, 0), (r * .9, 0), (r, .04), (r, .22), (r * .7, .28), (r * .7, .31), (0, .31)], 10, 60), 'lit', color=lit); k.put(cyl(r * .78, r * .78, .05, 10, .01), 'iron', (0, .30, 0)); k.put(torus(r * .55, .010, 10, 4), 'iron', (0, .40, 0), (90, 0, 0)); k.lamp((0, .15, 0), lit, 1.1, .7)
# ── 바닷속 ──
def rib(k, g, r=4.9, y0=.1, c='#e8f6ff', lamp_='#8fe8ff'):
    """유리 터널의 갈비뼈(한쪽 반): 오른쪽·왼쪽 토막이 가운데에서 만난다"""
    a = np.linspace(-.06, np.pi / 2 + .012, 17); P_ = np.c_[5.1 * np.cos(a), y0 + 5.6 * np.sin(a), 0 * a]; q = tube(P_, .17, 8); k.put(q, 'any', color='#2f7fc0', c2='#8fd8ff', pat='stripe', uv=np.c_[q.uv[:, 1] * .5, q.uv[:, 0]], gloss=.9); q = tube(P_ + (0, 0, .19), .045, 5); k.put(q, 'lit', color=lamp_); [k.lamp(P_[i] + (-.1, -.1, .25), lamp_, .9, .5) for i in (3, 9)]; box(k, (.9, .6, .7), (5.05, .3, 0), 'any', .06, color='#2f7fc0', gloss=.8); [shiny(k, .07, 'metal', (P_[i][0] - .02, P_[i][1], .21), seg=7) for i in (6, 12)]
def corals(k, seed=0, w=2.2, n=9):
    g = R_(seed); cs = [('#ff6a8a', '#ffb0c4'), ('#ff9a3c', '#ffd28a'), ('#b46af2', '#e0b8ff'), ('#ffd23e', '#fff0a0'), ('#2fd0b8', '#a8fff0'), ('#ff5a5a', '#ffa89a')]
    for i in range(n):
        x, z = g.uniform(-w / 2, w / 2), g.uniform(-.7, .5); c = cs[(i + seed) % 6]; t = (i + seed) % 5; o = dict(color=c[0], c2=c[1], pat='coral', gloss=.3); s = g.uniform(.8, 1.3)
        if t == 0:
            for j in range(6): a = g.uniform(-.7, .7); b = g.uniform(-.5, .5); p = [(x, 0, z), (x + a * .3 * s, .45 * s, z + b * .25), (x + a * .7 * s, (.8 + .3 * abs(np.cos(j))) * s, z + b * .5)]; q = tube(smooth(p, 5), np.linspace(.085, .06, 5) * s, 6); k.put(q, 'any', **o); shiny(k, .075 * s, 'any', p[-1], seg=7, color=c[1])
        elif t == 1: v, tt, nn = blob((.42 * s, .34 * s, .40 * s), .10, i, 12, 8); k.put((v, tt, nn), 'any', (x, .18 * s, z), **o)
        elif t == 2:
            for j in range(5): a = j * 1.26; h = g.uniform(.35, .75) * s; q = lathe([(.10 * s, 0), (.13 * s, h * .8), (.14 * s, h), (.09 * s, h), (.07 * s, h * .7)], 9, 50); k.put(q, 'any', (x + .17 * s * np.cos(a), 0, z + .17 * s * np.sin(a)), (g.uniform(-9, 9), 0, g.uniform(-9, 9)), **o)
        elif t == 3: f = lambda u, v, x=x, z=z, s=s: (x + (u - .5) * 1.1 * s * (.3 + .7 * v ** .6), .85 * s * v ** .9 * (1 - .25 * ((u - .5) * 2) ** 2), z + .10 * np.sin(u * 14) * v); q = sheet(f, 11, 6, True); k.put(q, 'any', color=c[0], c2=c[1], pat='lattice', uv=q.uv * (7, 5), sway=.15, gloss=.2)
        else:
            for j in range(9): a = g.uniform(0, TAU); r = g.uniform(.03, .20) * s; h = g.uniform(.25, .42) * s; k.put(tube(smooth([(x + r * np.cos(a), 0, z + r * np.sin(a)), (x + r * 1.3 * np.cos(a), h * .6, z + r * 1.3 * np.sin(a)), (x + r * 1.9 * np.cos(a), h, z + r * 1.9 * np.sin(a))], 4), [.045, .04, .04, .055], 5), 'any', color=c[0], c2=c[1], pat='none', sway=.3, gloss=.3)
def fish(k, s=.4, c='#ff8f22', c2='#fff6e4', pat='stripe', loc=(0, 0, 0), ry=0, seed=0):
    with k.push(loc, ry, s):
        q = ball((.32, .52, .80), 14, 10); v = q[0]; k.put(q, 'any', color=c, c2=c2, pat=pat, uv=np.c_[v[:, 2] * (1.9 if pat == 'stripe' else 4), v[:, 1] * 4] + .3, gloss=.7); f = lambda u, v: (0, (u - .5) * (.25 + .95 * v), -.72 - .50 * v + .14 * np.cos((u - .5) * 6) * v); q = sheet(f, 5, 3, True); k.put(q, 'any', color=c, c2=c2, pat='rail', uv=q.uv * (6, 1), gloss=.4, sway=.3); f = lambda u, v: (0, .42 + .34 * v * np.sin(np.pi * u), .30 - .80 * u - .15 * v); q = sheet(f, 5, 2, True); k.put(q, 'any', color=c); [(k.put(sheet(lambda u, v, x=x: (x * (.28 + .30 * v), -.10 - .16 * v + .22 * (u - .5) * v, .20 - .34 * v), 3, 2, True), 'any', color=c), shiny(k, (.05, .11, .11), 'white', (x * .235, .14, .50), seg=8), shiny(k, (.04, .065, .065), 'black', (x * .27, .14, .53), seg=7)) for x in (-1, 1)]
def school_(k, n=9, r=1.6, y=3.2, s=.26, c='#ffc928', c2='#4cc3f5', speed=.35, loc=(0, 0, 0), pat='stripe'):
    """빙글빙글 도는 물고기 떼"""
    with k.push(loc):
        len(k.spins) < 8 and k.spin((0, 0, 0), (0, 1, 0), speed)
        for i in range(n): a = i / n * TAU; fish(k, s * (1 + .2 * np.sin(i * 2.3)), c, c2, pat, (r * (1 + .12 * np.sin(i * 1.7)) * np.cos(a), y + .5 * np.sin(i * 1.9), r * np.sin(a)), -np.degrees(a) + 180 if speed < 0 else -np.degrees(a), i)
        k.unspin()
def turtle(k, s=1., loc=(0, 0, 0), ry=0, rx=0):
    with k.push(loc, R=rot(rx, ry, 0), sc=s):
        q = ball((.80, .36, 1.0), 20, 10); k.put(q, 'any', (0, .06, 0), color='#3f9a5a', c2='#9adf6a', pat='hexa', map='top', rep=(2.4, 2.4), gloss=.5); k.put(ball((.78, .20, .98), 18, 8), 'any', (0, -.06, 0), color='#ffe7b0', gloss=.3); shiny(k, (.27, .25, .32), 'any', (0, .10, 1.20), seg=13, color='#7fcf6a', gloss=.5); [(shiny(k, (.04, .075, .075), 'white', (x * .22, .18, 1.32), seg=8), shiny(k, (.035, .045, .05), 'black', (x * .245, .18, 1.345), seg=7), k.put(ball((.07, .04, .02), 6, 4), 'pink', (x * .20, .04, 1.42), (0, x * 40, 0))) for x in (-1, 1)]
        for x in (-1, 1): f = lambda u, v, x=x: (x * (.55 + 1.05 * v), .02 + .22 * np.sin(v * 2.6), .62 - .75 * v + (u - .5) * .52 * (1 - .55 * v)); q = sheet(f, 4, 6, True); k.put(q, 'any', color='#7fcf6a', c2='#4aa85a', pat='dots', uv=q.uv * (4, 7), sway=np.clip(q.uv[:, 1], 0, 1) * .8, gloss=.4); f = lambda u, v, x=x: (x * (.45 + .45 * v), .0, -.80 - .42 * v + (u - .5) * .34); q = sheet(f, 3, 4, True); k.put(q, 'any', color='#7fcf6a', c2='#4aa85a', pat='dots', uv=q.uv * (3, 4), sway=np.clip(q.uv[:, 1], 0, 1) * .5)
def jelly(k, s=1., c='#ff8fe0', loc=(0, 0, 0), seed=0):
    with k.push(loc, 0, s):
        q = lathe([(0, .02), (.44, -.04), (.56, .02), (.55, .18), (.40, .42), (.18, .54), (0, .56)], 16, 70); k.put(q, 'lit', color=c, sway=.6); s_ = [k.put(tube(smooth([(.32 * np.cos(a), 0, .32 * np.sin(a)), (.38 * np.cos(a + .4), -.45, .38 * np.sin(a + .4)), (.26 * np.cos(a - .1), -.95, .26 * np.sin(a - .1)), (.34 * np.cos(a + .3), -1.4, .34 * np.sin(a + .3))], 7), np.linspace(.04, .012, 7), 4, False), 'lit', color=lin(c) * .9 + .08, sway=np.repeat(np.linspace(.6, 1.6, 7), 5)) for a in np.arange(6) / 6 * TAU]; k.lamp((0, .1, 0), c, 1.5 * s, .7)
def kelp(k, h=4., seed=0, n=3, c='#2f9a5a', c2='#8fd84a'):
    g = R_(seed)
    for j in range(n): x, z, p = g.uniform(-.4, .4), g.uniform(-.4, .4), g.uniform(0, 6); H = h * g.uniform(.7, 1.); f = lambda u, v, x=x, z=z, p=p, H=H: (x + .30 * np.sin(v * 4 + p) + (u - .5) * (.42 + .10 * np.sin(v * 22)) * (1 - .6 * v), H * v, z + .22 * np.cos(v * 3.4 + p) + .06 * np.sin(v * 22 + u * 3)); q = sheet(f, 3, 15, True); k.put(q, 'any', color=c, c2=c2, pat='chevron', uv=np.c_[q.uv[:, 0], -q.uv[:, 1] * 14 + np.abs(q.uv[:, 0] - .5)], sway=q.uv[:, 1] * 2.0, gloss=.3)
def seabed(k, x0=5.6, x1=30.): pass
def shipwreck(k, s=1.):
    """기울어진 옛 배와 보물"""
    with k.push(sc=s, R=rot(8, 0, -16) ):
        def f(u, v): a = u * 2 - 1; w = 1.35 * (1 - max(0, a) ** 3 * .92) * (1 - max(0, -a) ** 6 * .25); return (a * 4.0, .2 + 2.0 * v + .75 * a * a * v, w * (.30 + .70 * v ** .6))
        for z in (1, -1): q = sheet(lambda u, v, z=z: (f(u, v)[0], f(u, v)[1], z * f(u, v)[2]), 15, 7, True); k.put(q, 'any', color='#a8744a', c2='#7a4c2c', pat='plank', uv=np.c_[q.uv[:, 1] * 7, q.uv[:, 0] * 9], gloss=.05)
        q = sheet(lambda u, v: ((u * 2 - 1) * 3.9, 1.75 + .55 * (u * 2 - 1) ** 2, (v - .5) * 2 * f(u, .85)[2]), 13, 3); k.put(Prim(q[0], q[1] if q[2][:, 1].mean() > 0 else q[1][:, ::-1], np.abs(q[2])), 'any', color='#b98a5a', c2='#94683e', pat='plank', uv=np.c_[q.uv[:, 1] * 7, q.uv[:, 0] * 8]); box(k, (1.9, 1.5, 2.3), (-2.9, 3.1, 0), 'any', .06, color='#a8744a', c2='#7a4c2c', pat='plank', map='boxh', rep=(4, 1)); [windowb(k.push((-2.9 + .55 * x, 2.7, 1.17)), .5, .6, (0, 0, 0), '#ffc23a', kind='round', lit='#ffd48a') or k.pop() for x in (-1, 1)]
        for x, h in ((-.6, 5.2), (1.7, 4.4)): k.put(cyl(.13, .09, h, 9), 'any', (x, 1.6, 0), color='#94683e', c2='#6d4826', pat='bark', gloss=0.); box(k, (.12, .12, 2.6), (x, 1.6 + h * .74, 0), 'woodd', .03); fq = lambda u, v, x=x, h=h: (x + .10 + .28 * np.sin(np.pi * v) * np.sin(np.pi * u), 1.6 + h * .72 - 1.7 * v * (1 - .22 * abs(np.sin(u * 7))), (u - .5) * 2.2); q = sheet(fq, 9, 6, True); k.put(q, 'cloth', color='#f3e6cc', c2='#e0705a', pat='stripe', uv=q.uv[:, ::-1] * (3, 1), sway=.5)
        k.put(tube([(3.7, 2.7, 0), (5.2, 3.5, 0)], [.10, .05], 7), 'woodd')
def chest(k, s=1.):
    with k.push(sc=s): box(k, (1.0, .52, .66), (0, .26, 0), 'any', .04, color='#a8643a', c2='#84482a', pat='plank', map='boxh', rep=(6, 1)); [box(k, (.09, .56, .70), (x, .27, 0), 'gold', .02) for x in (-.36, .36)]; f = lambda u, v: ((u - .5) * 1.0, .33 * np.sin(np.pi * v), .33 * np.cos(np.pi * v)); q = sheet(f, 2, 9, True); k.put(q, 'any', (0, .56, -.30), (-62, 0, 0), color='#a8643a', c2='#84482a', pat='plank', uv=q.uv[:, ::-1] * (5, 1)); g = R_(3); k.put(blob((.42, .16, .26), .2, 3, 12, 6), 'gold', (0, .50, 0)); [k.put(cyl(.075, .075, .02, 9, .004), 'gold', (g.uniform(-.38, .38), .60 + g.uniform(0, .06), g.uniform(-.2, .22)), (g.uniform(-40, 40), 0, g.uniform(-40, 40))) for _ in range(12)]; [shiny(k, .055, c, p, seg=7, gloss=.9) for c, p in (('red', (-.2, .68, .1)), ('sky', (.12, .69, .05)), ('green', (.28, .66, -.06)), ('purple', (0, .68, -.12)))]; k.lamp((0, .7, .1), '#ffd860', 1.4, .6)
def whale(k, s=1., loc=(0, 0, 0), ry=0, c='#3f7fd8', spout=False, rx=0):
    c0 = Clay(); c0.ell((0, 0, .5), (1.15, .95, 1.5), k=.3); c0.cone((0, .05, -.2), (0, .25, -2.3), .92, .20, k=.4); [(c0.cone((0, .28, -2.25), (g * .75, .55, -2.75), .17, .07, k=.10, flat=((0, 1, .3), .45)), c0.cone((g * .95, -.35, .7), (g * 1.75, -.70, .05), .22, .08, k=.12, flat=((0, 1, 0), .4))) for g in (1, -1)]
    v, t, n = mesh(c0, (-2.0, -1.2, -3.1), (2.0, 1.4, 2.3), .085, 2600, 3); b = np.clip((-n[:, 1] - .05) * 3 + np.clip(v[:, 2] - .2, 0, 1) * .4 * (v[:, 1] < -.05), 0, 1)[:, None]
    with k.push(loc, R=rot(rx, ry, 0), sc=s):
        k.put((v, t, n), 'any', color=lin(c) * (1 - b) + lin('#eef8ff') * b, gloss=.6); [(shiny(k, (.05, .13, .13), 'white', (g * 1.05, .10, 1.32), (0, g * -24, 0), seg=9), shiny(k, (.045, .085, .085), 'black', (g * 1.09, .10, 1.35), (0, g * -24, 0), seg=8), k.put(ball((.12, .07, .03), 7, 4), 'pink', (g * .96, -.16, 1.52), (0, g * 48, 0))) for g in (1, -1)]; k.put(tube(smooth([(-.86, -.30, 1.62), (-.4, -.46, 1.90), (0, -.50, 1.98), (.4, -.46, 1.90), (.86, -.30, 1.62)], 11), .03, 5), 'any', color='#24508f')
        if spout: [k.put(tube([(0, .85 + 1.1 * t - .55 * t * t * 1.6, .6 + 0) if False else (.62 * t * np.cos(a), .90 + 1.5 * t - 1.1 * t * t, .5 + .62 * t * np.sin(a)) for t in np.linspace(0, 1.15, 8)], np.linspace(.05, .11, 8), 5, False), 'flow', gloss=.5) for a in np.arange(6) / 6 * TAU]
# ── 밤 등불 시장 ──
LAN = ['#ff6a4c', '#ffc24a', '#ff8fb8', '#7fd0ff', '#b48cff', '#8fe6a0']
def paperlantern(k, r=.24, c='#ff6a4c', loc=(0, 0, 0), lamp_=True, e=.6, tas=True, sq=False):
    with k.push(loc):
        if sq: k.put(rbox((r * 1.5, r * 1.9, r * 1.5), .03), 'lit', (0, -r * 1.1, 0), color=c, pat='none')
        else: q = lathe([(r * .42, -r * 1.02), (r * .86, -r * .62), (r, 0), (r * .86, r * .62), (r * .42, r * 1.02)], 14, 80); k.put(q, 'lit', (0, -r * 1.15, 0), color=c, c2=lin(c) * .72, pat='stripe', uv=np.c_[q.uv[:, 1] * 3.4 / r * .24 * 2, q.uv[:, 0]], sway=.3)
        for y in (-r * .10, -r * 2.2): k.put(cyl(r * .46, r * .46, .05, 10, .01), 'any', (0, y - .02, 0), color='#7a2f22', gloss=.3)
        tas and k.put(cyl(.012, .03, .20, 5, .004), 'any', (0, -r * 2.25 - .20, 0), color='#ffd23e', sway=.4); lamp_ and k.lamp((0, -r * 1.1, 0), c, r * 5.2, e)
def lanternrow(k, a, b, sag=.5, n=7, cols=LAN, r=.24, step=2):
    a, b = np.array(a, float), np.array(b, float); f = lambda t: a + (b - a) * t - np.array([0, 4 * sag * t * (1 - t), 0]); k.put(tube([f(t) for t in np.linspace(0, 1, 13)], .014, 4, False), 'iron'); [paperlantern(k, r * (1 + .15 * (-1) ** i), cols[i % len(cols)], f((i + .5) / n), i % step == 0, .8) for i in range(n)]
def stall(k, sign_, a='#c8362c', b='#fff0d0', seed=0, w=3.3, goods='tea', lit='#ffc060'):
    """등불 야시장 좌판: 기와지붕 아래 불 켜진 진열대"""
    d = 2.1; h = 2.7; [box(k, (.14, h, .14), (x, h / 2, z), 'any', .03, color='#8a3a2a', gloss=.3) for x in (-w / 2, w / 2) for z in (-.05, -d)]; box(k, (w + .1, .95, .5), (0, .48, -.20), 'any', .04, color='#a8643a', c2='#84482a', pat='plank', map='boxh', rep=(5, 1)); q = quad((-w / 2 + .1, .10, .07), (w / 2 - .1, .10, .07), (w / 2 - .1, .84, .07), (-w / 2 + .1, .84, .07), 5, 2); k.put(q, 'any', color=a, c2=b, pat='wave', uv=q.uv * (6, 3)); box(k, (w + .3, .10, .8), (0, 1.0, -.12), 'any', .03, color='#c98a52', c2='#a86c3a', pat='plank', map='boxh', rep=(4, 1)); box(k, (w, h - .1, .10), (0, h / 2, -d), 'any', .02, color='#d9a060', c2='#b97f44', pat='plank', map='box', rep=(3, 1))
    hip(k, w + .2, d + .1, 1.15, h + .05, a, lin(a) * .78, 'barrel', .52, '#ffd9a0', (4.4, 3.0), .1); signb(k, sign_, w * .80, (0, h + .10, .72), 0, 'gold', .12); [paperlantern(k, .23, c, (x, h - .12, .55), True, 1.0) for x, c in ((-w * .42, LAN[seed % 6]), (w * .42, LAN[(seed + 1) % 6]))]; k.lamp((0, 2.2, -.4), lit, .3, 1.5); k.put(ball(.10, 8, 6), 'lit', (0, 2.35, -.6), color=lit); animal(k, 690 + seed, (.1, .10, -.95), 0, 1., 'stand', item='hat')
    s = k.small; k.small = 1
    if goods == 'tea': [(k.put(ball((.17, .13, .17), 12, 8), 'any', (x, 1.18, -.05), color=c, gloss=.7), k.put(tube([(x + .15, 1.17, -.05), (x + .25, 1.21, -.05), (x + .30, 1.30, -.05)], [.03, .025, .02], 6), 'any', color=c, gloss=.7), k.put(torus(.085, .016, 12, 5), 'any', (x - .19, 1.20, -.05), (90, 0, 0), color=c), shiny(k, .035, 'gold', (x, 1.33, -.05), seg=6)) for x, c in ((-1.0, '#4cc3f5'), (.75, '#ff7cb0'))]; [k.put(lathe([(0, 0), (.05, 0), (.075, .08), (.065, .08), (.045, .02), (0, .02)], 10), 'any', (x, 1.05, .12), color='#fff6e4', gloss=.6) for x in (-.55, -.30, .20, .42)]
    elif goods == 'games': [(k.put(cyl(.07, .10, .34, 10, .02), 'any', (x, 1.05 + .0, -.10 - .18 * (i % 2)), color=GAY[i], c2='#ffffff', pat='stripe', uv=None, rep=(4, 0), gloss=.5)) for i, x in enumerate(np.linspace(-1.2, 1.2, 7))]; [ringb(k, '#ffd23e', '#ff7cb0', .13, .025, (x, 1.08, .16)) for x in (-.7, .1, .8)]
    else: [paperlantern(k, .15, LAN[i % 6], (x, 1.42, -.1 - .15 * (i % 2)), i % 2 == 0, .5, False) for i, x in enumerate(np.linspace(-1.2, 1.2, 6))]
    k.small = s
def lanternanimal(k, kind='fish', s=1., c='#ff8f4a', loc=(0, 0, 0), ry=0):
    """불 켜진 커다란 동물 등"""
    with k.push(loc, ry, s):
        if kind == 'fish': q = ball((.62, .80, 1.25), 16, 11); v = q[0]; k.put(q, 'lit', (0, 1.6, 0), color=c, c2='#fff0b8', pat='scale', uv=np.c_[np.arctan2(v[:, 0], v[:, 1]) * 2.2, v[:, 2] * 3.2], gloss=.2); f = lambda u, v: (0, 1.6 + (u - .5) * (.4 + 1.5 * v), -1.05 - 1.0 * v + .25 * np.cos((u - .5) * 6) * v); q = sheet(f, 7, 4, True); k.put(q, 'lit', color='#ffd23e', c2=c, pat='rail', uv=q.uv * (8, 1), sway=.4); [(shiny(k, (.08, .20, .20), 'white', (x * .47, 1.80, .78), seg=10), shiny(k, (.07, .11, .11), 'black', (x * .53, 1.80, .83), seg=9)) for x in (-1, 1)]
        elif kind == 'rabbit': shiny(k, (.85, .92, .80), 'lit', (0, .95, 0), seg=16, color='#fff0d8'); shiny(k, .72, 'lit', (0, 2.25, .10), seg=16, color='#fff6e8'); [(k.put(ball((.20, .62, .12), 10, 8), 'lit', (x * .30, 3.25, .0), (0, 0, -10 * x), color='#fff6e8'), k.put(ball((.11, .44, .05), 8, 6), 'lit', (x * .30, 3.25, .10), (0, 0, -10 * x), color='#ff9ec4'), shiny(k, (.08, .11, .05), 'black', (x * .26, 2.32, .74), seg=8), k.put(ball((.13, .08, .04), 8, 5), 'lit', (x * .44, 2.08, .66), (0, x * 30, 0), color='#ff9ec4')) for x in (-1, 1)]; k.put(ball((.07, .05, .05), 7, 5), 'any', (0, 2.12, .82), color='#ff5a8a'); shiny(k, .30, 'lit', (0, 1.0, .85), seg=12, color='#ffb03a')
        elif kind == 'moon': a = np.linspace(-2.2, 2.2, 21); k.put(tube([(1.25 * np.cos(t + np.pi), 1.9 + 1.25 * np.sin(t + np.pi), 0) for t in a], .06 + .40 * np.cos(np.linspace(-1.5, 1.5, 21)), 10), 'lit', color='#ffe07a')
        k.put(cyl(.75, .85, .30, 18, .05), 'any', (0, 0, 0), color='#8a3a2a', gloss=.3); kind in ('fish', 'moon') and k.put(cyl(.06, .06, .9, 7), 'iron', (0, .25, 0)); k.lamp((0, 1.7, .9), c, 4.2, 2.2)
def wishtree(k, seed=0):
    """소원 나무: 가지마다 작은 등과 소원 쪽지"""
    g = R_(seed); bigtree(k, 5.6, .55, seed, 2.5, '#3a7a5a', '#9ad86a')
    for i in range(16): a = i * 2.4; r = g.uniform(1.0, 2.5); y = g.uniform(2.9, 4.4); paperlantern(k, .16, LAN[i % 6], (r * np.cos(a), y, r * np.sin(a)), i % 2 == 0, .8, False); s = k.small; k.small = 1; k.put(quad((r * .8 * np.cos(a + 1) - .07, y - .8, r * .8 * np.sin(a + 1)), (r * .8 * np.cos(a + 1) + .07, y - .8, r * .8 * np.sin(a + 1)), (r * .8 * np.cos(a + 1) + .07, y - .45, r * .8 * np.sin(a + 1)), (r * .8 * np.cos(a + 1) - .07, y - .45, r * .8 * np.sin(a + 1))), 'any', color=['#fff6e4', '#ffd0e2', '#cfeaff'][i % 3], sway=.5); k.small = s
    q = cyl(1.6, 1.6, .34, 24, .06); k.put(q, 'stoneb', uv=q.uv * (22, 3))
def lanternboat(k, c='#ffc24a', loc=(0, 0, 0), ry=0, s=1., e=.8):
    """물에 띄운 종이배 등"""
    with k.push(loc, ry, s): q = ball((.22, .12, .22), 12, 6); v = q[0].copy(); m = v[:, 1] < .02; k.put(Prim(np.where(v[:, 1:2] > 0, v * (1, 0, 1), v), q[1], q[2]), 'buoy', (0, .06, 0), color='#ff9ec4', sway=.02); [k.put(ball((.075, .15, .03), 6, 5), 'buoy', (.20 * np.sin(b), .10, .20 * np.cos(b)), (40, np.degrees(b), 0), color='#ffb8d4', sway=.02) for b in np.arange(8) / 8 * TAU]; k.put(cyl(.10, .10, .20, 10, .02), 'lit', (0, .08, 0), color=c); k.lamp((0, .2, 0), c, 1.5, e)
# ── 결승 경기장 ──
def floodlight(k, h=8.5, ry=0, on=True):
    with k.push(ry=ry):
        for x, z in ((-.42, -.42), (.42, -.42), (0, .42)): rod(k, (x, 0, z), (x * .5, h, z * .5), .06, 'white')
        for i in range(6): y = h * (i + .5) / 6; q = 1 - .5 * y / h; P_ = [np.array((x * q, y, z * q)) for x, z in ((-.42, -.42), (.42, -.42), (0, .42))]; [rod(k, P_[j], P_[(j + 1) % 3] + (0, h / 7, 0), .025, 'white', 4) for j in range(3)]
        with k.push((0, h + .6, .1), R=rot(24, 0, 0)):
            box(k, (2.5, 1.5, .16), (0, 0, 0), 'navy', .05)
            for i in range(4):
                for j in range(2): k.put(cyl(.25, .22, .14, 12, .03), 'white', (-.90 + .6 * i, -.34 + .68 * j, .08), (90, 0, 0)); k.put(cyl(.19, .19, .03, 12, .005), 'lit', (-.90 + .6 * i, -.34 + .68 * j, .20), (90, 0, 0), color='#f4fbff')
        on and k.lamp((0, h + .5, .7), '#e4f2ff', 4.6, 6.)
def bigscreen(k, w=6.4, name='board'):
    h = w / SIG[name][4]; [rod(k, (x, 0, -.2), (x, 3.0 + h, -.2), .13, 'navy', 9) for x in (-w * .36, w * .36)]; box(k, (w + .5, h + .5, .34), (0, 2.6 + h / 2, 0), 'navy', .10); q = SIG[name]; k.put(quad((-w / 2, 2.6, .19), (w / 2, 2.6, .19), (w / 2, 2.6 + h, .19), (-w / 2, 2.6 + h, .19)), 'lit', rect=q[:4], pat='screen'); [k.put(ball(.09, 8, 5), 'lit', (x, 2.6 + h + .36, .1), color=['#ffd23e', '#ff7cb0', '#4cc3f5'][i % 3]) for i, x in enumerate(np.linspace(-w / 2, w / 2, 11))]; k.lamp((0, 2.6 + h / 2, 1.1), '#9fd0ff', 3.2, 2.)
def podium(k, s=1.):
    with k.push(sc=s):
        for x, h, n, c in ((0, 1.05, '1', '#ffc23a'), (-1.15, .72, '2', '#cfe0ea'), (1.15, .50, '3', '#e8965a')): box(k, (1.12, h, 1.1), (x, h / 2, 0), 'white', .05); box(k, (1.14, .12, 1.12), (x, h - .06, 0), 'any', .04, color=c, gloss=.7); q = word(n, 'LilitaOne-Regular', .06, 0.); k.put(q, 'any', (x, h * .44, .57), sc=h * .52, color=c, gloss=.6)
def tent(k, a='#ff4d42', b='#fff6e4', w=2.6, h=2.2):
    [k.put(cyl(.05, .05, h, 8), 'white', (x, 0, z)) for x in (-w / 2, w / 2) for z in (0, -w)]; hip(k, w, w, 1.15, h, a, b, 'stripe', .16, b, (1.6, 1)); f = lambda u, v: ((u - .5) * (w + .3), h - .02 - v * (.24 + .10 * abs(np.sin(u * 6 * np.pi))), .17); q = sheet(f, 25, 2, True); k.put(q, 'cloth', color=a, c2=b, pat='stripe', uv=q.uv * (6, 1), sway=0.); shiny(k, .10, 'gold', (0, h + 1.25, -w / 2), seg=8)
def adboard(k, n, w=2.6, lit=None): h = w / SIG[n][4]; signb(k, n, w, (0, h / 2 + .12, 0), 0, 'navy', .16); [box(k, (.10, .16, .5), (x, .07, -.05), 'navy', .02) for x in (-w * .4, w * .4)]
def cannon(k, c='#ff7cb0', ry=0):
    with k.push(ry=ry): box(k, (.7, .36, .7), (0, .18, 0), 'navy', .06); q = cyl(.17, .26, 1.0, 14, .02); k.put(q, 'any', (0, .34, 0), (28, 0, 0), color=c, c2='#fff6e4', pat='stripe', uv=np.c_[q.uv[:, 1] * 2.2, q.uv[:, 0]], gloss=.6); g = R_(4); s = k.small; k.small = 1; [k.put(quad((-.05, -.03, 0), (.05, -.03, 0), (.05, .03, 0), (-.05, .03, 0)), 'any', (g.uniform(-.7, .7), 1.6 + g.uniform(0, 1.6), .8 + g.uniform(-.4, 1.2)), (g.uniform(-70, 70), g.uniform(0, 180), 0), color=GAY[i % 8], sway=.8) for i in range(22)]; k.small = s
