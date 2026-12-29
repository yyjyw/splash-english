# 새 소품 ②: 학교 · 바닷가 광장 · 먹거리 거리
from props3 import *
from crowd import animal
# ── 학교 ──
def clock(k, r=.8, ry=0, loc=(0, 0, 0), rim='teal', h=10, m=10):
    with k.push(loc, ry):
        k.put(cyl(r * 1.16, r * 1.10, .16, 30, .04), rim, (0, 0, 0), (90, 0, 0)); k.put(cyl(r, r, .18, 30, .03), 'white', (0, 0, .01), (90, 0, 0))
        for i in range(12): a = i / 12 * TAU; box(k, (.045 if i % 3 else .075, .10 if i % 3 else .16, .02), (r * .80 * np.sin(a), r * .80 * np.cos(a), .20), 'navy' if i % 3 else 'red', .008, (0, 0, -np.degrees(a)))
        for a, l, w in ((h / 12 * TAU + m / 60 * TAU / 12, .46, .085), (m / 60 * TAU, .68, .06)): box(k, (w * r / .8, l * r, .03), (l * r * .42 * np.sin(a), l * r * .42 * np.cos(a), .225), 'navy', .012, (0, 0, -np.degrees(a)))
        shiny(k, .07 * r / .8, 'gold', (0, 0, .235), seg=8)
def schoolhouse(k, w=13.):
    d = 4.2; H = 5.3; W = ('#fff0d2', '#ffe3b4'); box(k, (w, H, d), (0, H / 2, -d / 2), 'plaster', .06, color=W[0], c2=W[1]); box(k, (w + .14, .75, d + .14), (0, .37, -d / 2), 'brick', .05); box(k, (w + .16, .20, d + .16), (0, 2.72, -d / 2), 'white', .04); box(k, (w + .3, .24, d + .3), (0, H, -d / 2), 'white', .06); gable(k, w, d, 1.75, H + .10, '#ff7c48', '#f2602e', 'barrel', 'plaster', *W, o=.42)
    for x in np.linspace(-w / 2 + .05, w / 2 - .05, 6): box(k, (.24, H, .20), (x, H / 2, .02), 'white', .05)
    tx = 2.2; xs = [x for x in np.linspace(-w / 2 + 1.35, w / 2 - 1.35, 6)]
    for i, x in enumerate(xs):
        if abs(x - tx) > 1.7: windowb(k, .95, 1.25, (x, 1.12, .01), 'white', None, ('pink', 'yellow', 'white') if i % 2 else ('red', 'white'), 'arch', seed=i, awn_=['#12b8ae', '#ff8f22'][i % 2]); windowb(k, .92, 1.2, (x, 3.30, .01), 'white', '#19a8a0')
    with k.push((w / 2, 0, -d / 2), 90): [windowb(k, .90, 1.2, (x, y, 0), 'white', '#19a8a0', ('pink', 'white') if y < 2 else None, seed=int(y)) for x in (-1.05, 1.05) for y in (1.12, 3.30)]; windowb(k, .72, .72, (0, H + .55, 0), 'white', kind='round')
    # 시계탑과 문
    with k.push((tx, 0, .55)):
        t = 3.0; h = 8.1; box(k, (t, h, 2.6), (0, h / 2, -1.3), 'plaster', .07, color='#fffaf0', c2='#fff0d2'); box(k, (t + .14, .75, 2.74), (0, .37, -1.3), 'brick', .05); [box(k, (.26, h, .26), (x, h / 2, z), 'teal', .05) for x in (-t / 2 + .05, t / 2 - .05) for z in (-.05, -2.55)]; box(k, (t + .34, .26, 2.94), (0, h, -1.3), 'white', .07); box(k, (t + .2, .16, 2.8), (0, 5.05, -1.3), 'white', .04); hip(k, t, 2.6, 2.5, h + .16, '#1fb6c9', '#1598b4', 'scale', .36); shiny(k, .16, 'gold', (0, h + 2.86, -1.3)); rod(k, (0, h + 2.7, -1.3), (0, h + 3.7, -1.3), .03, 'gold'); q = sheet(lambda u, v: (.04 + .95 * u, h + 3.62 - .52 * v - .1 * u, -1.3 + .10 * np.sin(u * 5)), 7, 4, True); k.put(q, 'cloth', color='#ff4d42', c2='#fffaf0', pat='stripe', uv=q.uv[:, ::-1] * (1.5, 0) + (.25, 0), sway=q.uv[:, 0] * .8)
        clock(k, .86, 0, (0, 6.55, .04)); clock(k, .86, 90, (t / 2 + .03, 6.55, -1.3)); windowb(k, .82, 1.15, (0, 3.55, 0), 'white', None, ('yellow', 'pink')); doorb(k, 1.45, 2.35, (0, .12, 0), '#ff6a3c', 'white', step=False); [box(k, (2.6 + .5 * i, .14, .5 + .42 * i), (0, .19 - .13 * i, .25 + .21 * i), 'stone', .04) for i in range(2)]; signb(k, 'school', 3.5, (0, 2.96, .22), 0, 'navy', .16)
        with k.push((t / 2, 0, -1.3), 90): windowb(k, .8, 1.1, (0, 3.55, 0), 'white', None, ('red', 'white')); signb(k, 'school', 2.5, (0, 2.86, .08), 0, 'navy', .12)
        for x in (-1.75, 1.75): 
            with k.push((x, .05, .75)): pot(k, '#12b8ae', .30, 3, 'cone', '#ffffff', 'chevron')
def lockers(k, w=4.4, seed=0):
    n = int(w / .55); box(k, (w + .1, 2.02, .60), (0, 1.03, -.31), 'white', .05); cs = ['#ff6a5c', '#ffc72c', '#19b8b0', '#ff8f2e', '#4cbdf5', '#ff86b6']
    for i in range(n):
        for j in range(3): c = cs[(i * 2 + j + seed) % 6]; x, y = -w / 2 + (i + .5) * w / n, .40 + j * .64; box(k, (w / n - .06, .58, .05), (x, y, .01), 'any', .02, color=c); s = k.small; k.small = 1; [box(k, (w / n - .24, .022, .012), (x, y + .17 + q * .045, .038), 'any', .004, color=lin(c) * .55) for q in range(3)]; shiny(k, .032, 'metal', (x + w / n * .32, y - .04, .05), seg=6); k.small = s
    box(k, (w + .5, .14, 1.3), (0, 2.45, -.10), 'woodh', .04, (6, 0, 0)); [box(k, (.10, 2.4, .10), (x, 1.2, .42), 'woodd', .03) for x in (-w / 2 - .06, w / 2 + .06)]; signb(k, 'lockers', 2.3, (0, 2.92, .42), 0, 'white', .10); box(k, (w * .8, .10, .42), (0, .46, .78), 'wood', .03); [box(k, (.10, .44, .34), (x, .22, .78), 'woodd', .03) for x in (-w * .32, w * .32)]
def swimsuit(k, c, c2, pat, loc, kind=0):
    with k.push(loc):
        P_ = [(-.20, 0), (-.13, .02), (-.10, -.12), (.10, -.12), (.13, .02), (.20, 0), (.17, -.34), (.23, -.58), (.07, -.78), (-.07, -.78), (-.23, -.58), (-.17, -.34)] if kind == 0 else [(-.24, 0), (.24, 0), (.30, -.42), (.05, -.44), (0, -.20), (-.05, -.44), (-.30, -.42)]
        c0 = np.mean(P_, 0) if kind == 0 else np.array((0, -.10)); v = np.r_[[[*c0, .03]], [[x, y, 0] for x, y in P_]]; n = len(P_); t = np.array([(0, 1 + (i + 1) % n, 1 + i) for i in range(n)]); m = np.repeat([[0, 0, 1.]], len(v), 0); k.put(Prim(np.r_[v, v], np.r_[t, t[:, ::-1] + len(v)], np.r_[m, -m]), 'cloth', color=c, c2=c2, pat=pat, map='front', rep=(9, 9), sway=.5); [box(k, (.03, .09, .03), (x, .02, 0), 'woodd', .008) for x in ((-.165, .165) if kind == 0 else (-.2, .2))]
def clothesline(k, w=5., h=2.3, seed=0, towels=True):
    [post(k, h, .05, 'woodd', 'yellow', (x, 0, 0)) for x in (-w / 2, w / 2)]; rope(k, (-w / 2, h - .08, 0), (w / 2, h - .08, 0), .10, .012, '#ffffff', '#dddddd', 9); n = int(w / .62); L = [('#ff4d42', '#ffffff', 'stripe', 0), ('#2450b4', '#ffd23e', 'stars', 1), ('#ff7cb0', '#ffffff', 'dots', 0), ('#12b8ae', '#ffffff', 'wave', 1), ('#ffc928', '#ff5a42', 'check', 0), ('#8f62f2', '#ffd6ea', 'dots', 1)]
    for i in range(n):
        u = (i + .5) / n; x = -w / 2 + w * u; y = h - .10 - .4 * u * (1 - u)
        if towels and i % 3 == 2: c, c2, p, _ = L[(i + seed + 3) % 6]; f = lambda a, b, x=x, y=y: (x + (a - .5) * .50, y - .95 * b, .05 * np.sin(a * 6 + b * 3)); q = sheet(f, 5, 6, True); k.put(q, 'cloth', color=c, c2=c2, pat='stripe', uv=q.uv[:, ::-1] * (4, 1), sway=q.uv[:, 1] * .7)
        else: swimsuit(k, *L[(i + seed) % 6][:3], (x, y, 0), L[(i + seed) % 6][3])
def cabin(k, a='#ff5a4a', b='#fff6e4', w=1.35, h=2.35, d=1.25, seed=0, ring_=True):
    """줄무늬 탈의실"""
    box(k, (w, h, d), (0, h / 2 + .12, -d / 2), 'woodw', .03, color=a, c2=b, pat='stripe', rep=(4 / w * .85, 1), map='box'); box(k, (w + .14, .14, d + .14), (0, .07, -d / 2), 'woodd', .03); gable(k, w, d, .72, h + .12, a, a, 'plank', 'woodw', b, b, .20, 'white', (3, .4), 'z'); P_ = arch(.74, 1.75, 9); k.put(plate(P_ * 1.12, .08, .02, False), 'white', (0, .14, .03)); k.put(plate(P_, .06, .01, False), 'wood', (0, .14, .075), color='#fff6e4', c2='#f4e2c4', rep=(6, .4)); shiny(k, .035, 'gold', (.24, .95, .13), seg=7)
    k.put(plate(disc(.12, 12), .05, .01, False), 'any', (0, 1.52, .12), color=a); ring_ and ringb(k, a, '#ffffff', .24, .075, (0, h + .46, .20), (90, 0, 0), 4)
def boardrack(k, seed=0, w=2.2):
    box(k, (w + .1, .14, .62), (0, .10, 0), 'woodh', .04); [rod(k, (x, .1, -.22), (x, .75, -.30), .03, 'white') for x in (-w / 2, w / 2)]; rod(k, (-w / 2, .72, -.30), (w / 2, .72, -.30), .03, 'white'); n = 6
    for i in range(n): a = np.linspace(0, np.pi, 9); P_ = np.r_[[(-.24, 0), (.24, 0)], np.c_[.24 * np.cos(a), .56 + .22 * np.sin(a)]]; k.put(plate(P_, .09, .03), 'any', (-w / 2 + .25 + i * (w - .5) / (n - 1), .17, -.02), (-10, 28, 0), color=['#ff4d42', '#ffc928', '#12b8ae', '#ff8f22', '#4cc3f5', '#ff7cb0'][(i + seed) % 6], c2='#ffffff', pat=['stripe', 'dots', 'chevron'][i % 3], map='front', rep=(5, 5))
def guardtower(k, c='#ff4d42', sign_=True):
    for x in (-.62, .62):
        for z in (-.55, .55): k.put(tube([(x * 1.32, 0, z * 1.32), (x * .92, 2.05, z * .92)], .062, 7), 'white')
    for y in (.45, .90, 1.35, 1.75): box(k, (1.42 - y * .16, .08, .12), (0, y, .72 - y * .10), 'woodh', .02)
    box(k, (1.5, .12, 1.4), (0, 2.08, 0), 'wood', .04); box(k, (.86, .12, .62), (0, 2.56, -.10), 'any', .04, color=c); box(k, (.86, .92, .12), (0, 2.98, -.42), 'any', .05, (-8, 0, 0), color=c, c2='#ffffff', pat='stripe', map='front', rep=(3.4, 1)); [box(k, (.10, .09, .74), (x, 2.84, -.08), 'white', .03) for x in (-.48, .48)]; [rod(k, (x, 2.1, .2), (x, 2.84, .2), .035, 'white') for x in (-.48, .48)]
    with k.push((0, 2.1, -.55)): parasol(k, c, '#fff6e4', 2.2, 1.35, 0)
    ringb(k, '#ff4d42', '#fff8ec', .34, .10, (-.84, 1.35, .42), (90, 30, 0)); sign_ and signb(k, 'guard', 1.7, (0, 1.52, .80), 0, 'white', .08, rx=-8)
def stand(k, w=8., rows=3, seed=0, a='#4cc3f5', b='#fffaf0', seat=('#ff8f22', '#ffc928'), full=.85, mini=True, wall=True):
    """계단 관중석"""
    g = R_(seed); n = int(w / .95)
    for r in range(rows): y = .50 + r * .58; z = -r * .95; box(k, (w, y, .97), (0, y / 2, z - .5), 'any', .04, color=a if r % 2 == 0 else b, c2=b if r % 2 == 0 else a, pat='tile', map='box', rep=(1, 2)); [box(k, (w / n - .12, .09, .46), (-w / 2 + (i + .5) * w / n, y + .05, z - .55), 'any', 1e-6, color=seat[(i + r) % 2]) for i in range(n)]
    for r in range(rows):
        for i in range(n):
            if g.uniform() < full: animal(k, int(g.integers(9999)), (-w / 2 + (i + .5) * w / n + g.uniform(-.08, .08), .60 + r * .58, -r * .95 - .55), g.uniform(-14, 14), g.uniform(.78, .92), 'sit', mini=mini)
    y = .5 + rows * .58
    if wall: box(k, (w + .24, y + .8, .14), (0, (y + .8) / 2, -rows * .95 - .10), 'woodh', .04, color='#2f6fe0', c2='#2560c8')
def lostbox(k):
    box(k, (1.7, .85, .95), (0, .43, 0), 'woodh', .05, color='#ffb14a', c2='#f59a2e'); box(k, (1.5, .06, .75), (0, .84, 0), 'dark', .01); signb(k, 'lost', 1.55, (0, .46, .50), 0, 'white', .05); s = k.small; ballb(k, .26, (-.45, .72, 0)); shiny(k, (.20, .15, .24), 'yellow', (.10, .92, .05)); shiny(k, .13, 'yellow', (.10, 1.12, .17), seg=10); k.put(ball((.075, .03, .07), 6, 4), 'orange', (.10, 1.10, .30)); ringb(k, '#12b8ae', '#fff8ec', .26, .08, (.52, .96, -.10), (62, 20, 0)); k.put(lathe([(.16, 0), (.15, .10), (.07, .15), (0, .16)], 12), 'any', (-.05, .88, -.28), (20, 0, 18), color='#2450b4', c2='#ff7cb0', pat='stripe', rep=(5, 1))
def ballcage(k):
    [rod(k, (x, 0, z), (x, 1.15, z), .035, 'teal') for x in (-.7, .7) for z in (-.45, .45)]; [box(k, (1.5, .06, .06), (0, y, z), 'teal', .02) for y in (.12, .62, 1.12) for z in (-.45, .45)]; [box(k, (.06, .06, .95), (x, y, 0), 'teal', .02) for y in (.12, .62, 1.12) for x in (-.7, .7)]; L = [('#ff4d42', '#fff8ec'), ('#ffc928', '#4cc3f5'), ('#8f62f2', '#ffe04a'), ('#12b8ae', '#fff8ec'), ('#ff7cb0', '#fff8ec')]
    for i in range(9): ballb(k, .235, ((i % 3 - 1) * .43, .15 + (i // 3) * .36, .12 * ((i * 5) % 3 - 1)), *L[i % 5])
def bike(k, c='#ff4d42', loc=(0, 0, 0), ry=0):
    with k.push(loc, ry):
        for x in (-.42, .42): k.put(torus(.27, .032, 20, 6), 'dark', (x, .30, 0), (90, 0, 0)); k.put(cyl(.04, .04, .08, 8), 'metal', (x, .30, -.04), (90, 0, 0)); [rod(k, (x - .25 * np.cos(a), .30 - .25 * np.sin(a), 0), (x + .25 * np.cos(a), .30 + .25 * np.sin(a), 0), .007, 'metal', 3) for a in (0, 1.05, 2.1)]
        q = [((-.42, .30), (-.12, .62)), ((-.12, .62), (.30, .64)), ((-.10, .30), (.32, .60)), ((-.42, .30), (-.10, .30)), ((-.10, .30), (-.16, .78)), ((.42, .30), (.27, .84))]; [rod(k, (*a, 0), (*b, 0), .028, c if c in MATS else 'any', 6, **({} if c in MATS else dict(color=c))) for a, b in q]; k.put(ball((.14, .045, .075), 9, 5), 'brown', (-.17, .81, 0)); k.put(tube(smooth([(.20, .86, .24), (.28, .88, .10), (.28, .88, -.10), (.20, .86, -.24)], 7), .022, 6), 'dark'); q = cyl(.13, .16, .20, 10, .01); k.put(q, 'weave', (.48, .66, 0), uv=q.uv * (22, 14))
def bikerack(k, n=3): [k.put(tube(smooth([(0, 0, z), (0, .62, z + .05), (0, .62, z + .35), (0, 0, z + .40)], 9), .028, 6), 'metal') for z in (-.95, -.15, .65)]; [bike(k, ['#ff4d42', '#12b8ae', '#ffc928', '#8f62f2'][i], (.0, 0, -.98 + i * .80), 0) for i in range(n)]
def easel(k, n, w=.95, ry=0):
    h = w / SIG[n][4]
    with k.push(ry=ry): signb(k, n, w, (0, h / 2 + .42, .02), 0, 'woodd', .06, rx=-7); [rod(k, (x * 1.15, 0, .14), (x, h + .52, -.06), .03, 'woodd') for x in (-w * .42, w * .42)]; rod(k, (0, 0, -.55), (0, h + .4, -.08), .03, 'woodd')
def standsign(k, n, w=1.5, h=1.9, frame='navy', c='white', two=True): hh = w / SIG[n][4]; signb(k, n, w, (0, h, 0), 0, frame, .10, two); [k.put(cyl(.045, .045, h + hh * .4, 8), c, (x, 0, -.0)) for x in ((-w * .36, w * .36) if w > 1.2 else (0,))]
def shower(k, c='#12b8ae'):
    box(k, (.9, .12, .9), (0, .06, 0), 'stone', .04); q = cyl(.12, .11, 2.2, 12); k.put(q, 'any', (0, .1, -.28), color=c, c2='#fffaf0', pat='stripe', uv=np.c_[q.uv[:, 1] * 1.6, q.uv[:, 0]]); k.put(tube(smooth([(0, 2.2, -.28), (0, 2.45, -.22), (0, 2.48, .05), (0, 2.36, .14)], 9), .05, 8), 'metal'); k.put(lathe([(.05, .10), (.17, .02), (.17, 0), (0, 0)], 12), 'metal', (0, 2.26, .16)); shiny(k, .07, 'red', (0, 1.2, -.14), seg=9); s = k.small; k.small = 1; [k.put(tube([(x, 2.24, .16 + z), (x * 1.5, .16, .16 + z * 1.5)], .012, 3, False), 'flow', color='#c8f2ff', c2='#ffffff', gloss=.2) for x, z in ((-.09, 0), (0, .09), (.09, 0), (0, -.08), (.05, .06))]; k.small = s
# ── 바닷가 광장 ──
def dolphinclay():
    c = Clay(); P_ = smooth([(0, .02, -1.02), (0, .48, -.86), (0, .82, -.42), (0, .90, .06), (0, .70, .50), (0, .46, .74)], 9); R = np.array([.05, .10, .17, .24, .28, .28, .25, .21, .15]); [c.cone(P_[i], P_[i + 1], R[i], R[i + 1], k=.05) for i in range(8)]; c.cone(P_[8], P_[8] + (0, -.16, .20), .085, .055, k=.05); c.cone((0, 1.10, -.16), (0, 1.42, -.40), .10, .03, k=.05, flat=((1, 0, 0), .35))
    for g in (1, -1): c.cone((.20 * g, .66, .28), (.52 * g, .42, .10), .09, .03, k=.05, flat=((.3 * g, 1, .2), .35)); c.cone((0, .04, -1.0), (.34 * g, .02, -1.26), .08, .035, k=.05, flat=((0, 1, .3), .4))
    return c
def dolphin(k, s=1., c='#8fd0ef', loc=(0, 0, 0), ry=0):
    v, t, n = mesh(dolphinclay(), (-.65, -.2, -1.45), (.65, 1.6, 1.2), .035, 700, 3); belly = np.clip((-n[:, 1] + .1) * 1.6, 0, 1)[:, None]
    with k.push(loc, ry, s): k.put((v, t, n), 'any', color=lin(c) * (1 - belly) + lin('#fffaf0') * belly, gloss=.6); [shiny(k, (.03, .04, .04), 'black', (.205 * g, .66, .66), seg=7) for g in (1, -1)]
def fountain(k, r=1.9, dol=True):
    q = lathe([(0, 0), (r, 0), (r + .08, .06), (r + .08, .50), (r + .02, .60), (r - .18, .60), (r - .22, .40), (0, .40)], 32); k.put(q, 'any', color='#fff3dc', c2='#2f86d8', pat='tile', uv=q.uv * (24, 4), gloss=.25); k.put(cyl(r - .2, r - .2, .02, 30, .004), 'sea', (0, .44, 0), color='#35c4e8', gloss=.9); q = cyl(.24, .16, 1.15, 14); k.put(q, 'stone', (0, .3, 0)); q = lathe([(0, 0), (.12, 0), (.82, .24), (.92, .36), (.84, .38), (.05, .20), (0, .20)], 24, 50); k.put(q, 'any', (0, 1.35, 0), color='#fff3dc', c2='#2f86d8', pat='chevron', uv=q.uv * (18, 3), gloss=.25); s = k.small
    for i in range(8): a = i / 8 * TAU; P_ = [(.80 + .42 * t, 1.66 + .30 * t - 1.55 * t * t, 0) for t in np.linspace(0, 1, 6)]; k.put(tube([(p[0] * np.cos(a), p[1], p[0] * np.sin(a)) for p in P_], [.05, .055, .05, .045, .05, .06], 5, False), 'flow', gloss=.6)
    if dol: dolphin(k, .95, loc=(0, 1.62, -.05)); k.put(tube([(0, 2.6 + .8 * t - .9 * t * t, .72 + .7 * t) for t in np.linspace(0, 1, 7)], np.linspace(.03, .07, 7), 5, False), 'flow', gloss=.6)
def table(k, r=.55, c='#2f86d8', c2='#fff6e4', food=0, h=.74):
    k.put(cyl(.05, .04, h, 8), 'iron'); k.put(cyl(.26, .22, .05, 12, .015), 'iron'); k.put(cyl(r, r, .05, 22, .015), 'white', (0, h, 0)); q = lathe([(0, .055), (r + .02, .055), (r + .05, .02), (r + .06, -.18)], 24, 40); k.put(q, 'any', (0, h, 0), color=c, c2=c2, pat='check', map='top', rep=(5, 5), gloss=.05) if c else None; s = k.small; k.small = 1
    if food == 1: k.put(cyl(.05, .065, .15, 10, .01), 'any', (.18, h + .06, .08), color='#ff8f22', gloss=.7); k.put(cyl(.13, .14, .02, 14, .005), 'white', (-.12, h + .06, -.02)); k.put(ball((.09, .06, .09), 10, 6), 'any', (-.12, h + .11, -.02), color='#ff86b6'); k.put(ball(.025, 6, 4), 'red', (-.12, h + .18, -.02))
    elif food == 2: k.put(cyl(.05, .065, .15, 10, .01), 'any', (.16, h + .06, -.08), color='#52c648', gloss=.7); k.put(cyl(.05, .065, .15, 10, .01), 'any', (-.2, h + .06, .06), color='#ff4d42', gloss=.7); k.put(cyl(.17, .18, .02, 14, .005), 'white', (0, h + .06, .16)); q = cyl(.14, .14, .03, 14, .01); k.put(q, 'any', (0, h + .08, .16), color='#ffc64a', c2='#e2452f', pat='dots', map='top', rep=(14, 14))
    k.small = s
def chair(k, c='#2f86d8', loc=(0, 0, 0), ry=0):
    with k.push(loc, ry): k.put(cyl(.21, .21, .05, 14, .02), 'any', (0, .44, 0), color=c); [rod(k, (.15 * a, .44, .15 * b), (.20 * a, 0, .20 * b), .018, 'white', 5) for a in (-1, 1) for b in (-1, 1)]; k.put(tube(smooth([(-.19, .46, -.12), (-.18, .84, -.19), (.18, .84, -.19), (.19, .46, -.12)], 9), .022, 6), 'white'); rod(k, (-.18, .68, -.17), (.18, .68, -.17), .016, 'white', 5)
def cafeset(k, seed=0, c='#2f86d8', c2='#fff6e4', um=None, who=2, r=.55):
    table(k, r, c, c2, seed % 2 + 1); um and parasol(k, um[0], um[1], 2.6, 1.45, 0)
    for j in range(3): a = j * 2.1 + .5 + seed; chair(k, c, (.98 * np.cos(a), 0, .98 * np.sin(a)), -np.degrees(a) - 90); j < who and animal(k, seed * 31 + j * 7, (.93 * np.cos(a), .47, .93 * np.sin(a)), -np.degrees(a) - 90, .86, 'sit', item=['ice', 'cup', ''][(seed + j) % 3])
def ballooncart(k, seed=0):
    box(k, (1.35, .62, .80), (0, .68, 0), 'any', .07, color='#ff7cb0', c2='#fff6e4', pat='stripe', map='box', rep=(3, 1)); box(k, (1.5, .08, .95), (0, 1.02, 0), 'white', .03)
    for x in (-.5, .5): k.put(torus(.26, .035, 18, 6), 'gold', (x, .28, .46), (90, 0, 0)); [rod(k, (x - .25 * np.cos(a), .28 - .25 * np.sin(a), .46), (x + .25 * np.cos(a), .28 + .25 * np.sin(a), .46), .012, 'gold', 4) for a in (0, .8, 1.6, 2.4)]
    signb(k, 'balloons', 1.25, (0, .68, .43), 0, 'white', .04); post(k, 2.3, .035, 'white', None, (0, 1.0, -.2)); balloons(k, 11, GAY, 1.75, seed, .25, (0, 1.75, -.2))
def bougain(k, a, b, r=.32, seed=0, c='#ff4f9a', c2='#ffa0cc', n=None):
    """담과 아치를 타고 오르는 분홍 꽃 덩굴"""
    a, b = np.array(a, float), np.array(b, float); n = n or max(2, int(np.linalg.norm(b - a) / (r * 1.1))); g = R_(seed)
    for i in range(n + 1): p = a + (b - a) * i / n + g.uniform(-.08, .08, 3); q = r * g.uniform(.75, 1.2); k.put(blob((q, q * .85, q * .8), .14, seed + i, 11, 7), 'leafy', p, color=c if i % 4 != 3 else '#2f9a44', c2=c2 if i % 4 != 3 else '#74cf46', sway=.12)
def archway(k, w=2.6, h=3.4, t=.55, c='plaster', wc='#fffaf0'):
    for x in (-w / 2 - t / 2, w / 2 + t / 2): box(k, (t, h, t), (x, h / 2, 0), c, .05, color=wc, c2='#f3e6d0'); box(k, (t + .14, .18, t + .14), (x, h - w / 2 + .2, 0), 'white', .04); box(k, (t + .12, .30, t + .12), (x, .15, 0), 'stoneb', .03)
    a = np.linspace(0, np.pi, 13); o = np.c_[np.cos(a), np.sin(a)]; y0 = h - w / 2 + .3; V = []; q = lambda u, v: (lambda i: (o[i, 0] * (w / 2 + (t + .02) * v), y0 + o[i, 1] * (w / 2 + (t + .02) * v)))(int(round(u * 12)))
    for s in (1, -1): f = lambda u, v, s=s: (*q(u, v), s * t / 2); m = sheet(f, 13, 2); fl = m[2][:, 2].mean() * s < 0; k.put(Prim(m[0], m[1][:, ::-1] if fl else m[1], -m[2] if fl else m[2], m.uv), 'any', color='#fff3dc', c2='#2f86d8', pat='check', uv=m.uv * (9, 1))
    for v, s in ((0, -1), (1, 1)): f = lambda u, z, v=v: (*q(u, v), (z - .5) * t); m = sheet(f, 13, 2); d = np.einsum('ij,ij->i', m[2][:, :2], m[0][:, :2] - (0, y0)).mean() * s < 0; k.put(Prim(m[0], m[1][:, ::-1] if d else m[1], -m[2] if d else m[2]), c, color=wc, c2='#f3e6d0')
def dome(k, r=1.5, loc=(0, 0, 0), c='#2f86d8', c2='#4aa4ee'): q = lathe([(r, 0), (r * .985, r * .18), (r * .90, r * .46), (r * .70, r * .73), (r * .40, r * .93), (0, r)], 24, 80); k.put(q, 'any', loc, color=c, c2=c2, pat='scale', uv=q.uv * (22, 2.6), gloss=.45); k.put(cyl(r * 1.05, r * 1.05, .16, 24, .04), 'white', np.subtract(loc, (0, .10, 0))); shiny(k, .13, 'gold', np.add(loc, (0, r + .12, 0)), seg=10)
def lampstring_posts(k, zs, x, h=4.6, style='white'): [post(k, h, .06, style, 'gold', (x, .1, z)) for z in zs]
# ── 먹거리 ──
def icecream(k, s=1., fl=('#ff8fb8', '#8fe6c8', '#fff2d0')):
    with k.push(sc=s):
        q = lathe([(.03, 0), (.62, 1.75), (.70, 1.80), (.72, 1.97), (.55, 1.97)], 20); k.put(q, 'any', color='#f2b765', c2='#cf8a3c', pat='lattice', uv=q.uv * (9, 4.2), gloss=.15)
        for (x, y, z), c in zip(((-.32, 2.18, .12), (.32, 2.20, .06), (0, 2.72, .0)), fl): k.put(blob((.52, .48, .52), .05, len(c), 16, 11), 'any', (x, y, z), color=c, gloss=.35); q = lathe([(.44, .02), (.54, .0), (.50, .10)], 16); k.put(blob((.55, .12, .55), .22, 3, 16, 5), 'any', (x, y - .26, z), color=c, gloss=.3)
        k.put(blob((.36, .22, .36), .20, 9, 14, 8), 'any', (0, 3.02, 0), color='#7a3f22', gloss=.7); shiny(k, .16, 'red', (.02, 3.30, .02)); k.put(tube([(0, 3.4, 0), (.10, 3.66, .02)], .018, 5), 'green'); q = cyl(.10, .10, 1.1, 10); k.put(q, 'any', (.34, 2.55, -.18), (-18, 0, -24), color='#e8a24e', c2='#b46a2a', pat='stripe', uv=np.c_[q.uv[:, 0] * 2 + q.uv[:, 1] * 3, q.uv[:, 1]]); g = R_(3); [k.put(rbox((.035, .035, .13), .012), GAY[i % 6], (.46 * np.cos(a) * np.cos(b), 2.74 + .44 * np.sin(b), .50 * np.sin(a) * np.cos(b)), (g.uniform(0, 180), g.uniform(0, 180), 0)) for i, (a, b) in enumerate(zip(g.uniform(0, 6.28, 16), g.uniform(-.1, .7, 16)))]
def donut(k, s=1., c='#ff8fc0', loc=(0, 0, 0), rot_=(90, 0, 0), spr=26, dough='#e9aa58', R=1., r=.42):
    with k.push(loc, R=rot(*rot_), sc=s):
        k.put(torus(R, r, 34, 14), 'any', color=dough, gloss=.25); a = np.linspace(0, TAU, 35); V = []
        f = lambda u, v: (lambda A, B: ((R + (r + .035) * np.sin(B)) * np.sin(A), (r + .035) * np.cos(B), (R + (r + .035) * np.sin(B)) * np.cos(A)))(u * TAU, (v - .5) * 2 * (1.75 + .16 * np.sin(u * TAU * 7) + .10 * np.sin(u * TAU * 11 + 1))); q = sheet(f, 41, 12); fl = q[2][:, 1].mean() < 0; k.put(Prim(q[0], q[1][:, ::-1] if fl else q[1], -q[2] if fl else q[2]), 'any', color=c, gloss=.8); g = R_(5)
        for i in range(spr): A, B = g.uniform(0, TAU), g.uniform(-1.2, 1.2); k.put(rbox((.05, .05, .19), .02), 'any', ((R + (r + .05) * np.sin(B)) * np.sin(A), (r + .05) * np.cos(B), (R + (r + .05) * np.sin(B)) * np.cos(A)), (-np.degrees(B) * np.cos(A) * -1, g.uniform(0, 180), 0), color=['#ffffff', '#ffe04a', '#4cc3f5', '#52c648', '#ff4d42'][i % 5])
def hotdog(k, s=1.): 
    with k.push(sc=s): [k.put(ball((1.18, .30, .26), 22, 11), 'bun', (0, .34, .22 * q), (10 * q, 0, 0)) for q in (1, -1)]; k.put(tube(smooth([(-1.36, .60, .0), (-.6, .55, .0), (0, .54, .0), (.6, .55, .0), (1.36, .60, .0)], 12), np.r_[.13, np.full(10, .23), .13], 12), 'any', color='#dd4a30', gloss=.7); x = np.linspace(-1.1, 1.1, 44); k.put(tube(np.c_[x, .785 - .03 * np.cos(x * 28), .10 * np.sin(x * 14)], .052, 7), 'yellow'); k.put(blob((1.1, .10, .34), .24, 2, 20, 5), 'leafy', (0, .50, 0), color='#52c648', c2='#9be05a', sway=0)
def juicecup(k, s=1., c='#ff9a2a', c2='#ffc14a'):
    with k.push(sc=s): q = lathe([(0, 0), (.42, 0), (.46, .05), (.60, 1.35), (.63, 1.38), (.63, 1.46), (0, 1.46)], 20); k.put(q, 'any', color=c, c2=c2, pat='wave', uv=q.uv * (6, 2.4), gloss=.7); q = lathe([(.64, 1.46), (.62, 1.56), (.50, 1.72), (0, 1.76)], 20); k.put(q, 'glass', gloss=1., pat='none', color='#dff6ff'); q = tube([(.10, 1.6, 0), (.24, 2.35, 0), (.62, 2.58, 0)], .06, 8); k.put(q, 'any', color='#ff4d42', c2='#ffffff', pat='stripe', uv=np.c_[q.uv[:, 0] + q.uv[:, 1] * 4, q.uv[:, 1]]); k.put(plate(disc(.40, 20), .10, .02), 'any', (-.50, 1.78, .10), (0, -18, 20), color='#ff9a2a'); k.put(plate(disc(.33, 20), .12, .01), 'any', (-.50, 1.78, .10), (0, -18, 20), color='#ffd27a', c2='#ff9a2a', pat='lattice', map='front', rep=(3, 3)); shiny(k, .16, 'red', (.12, 1.88, .22)); leaf(k, (-.05, 1.78, .1), .5)
def leaf(k, loc, L=.5, ry=0, c='#3fb04e', c2='#7fd860', n=3):
    for i in range(n): a = ry + i * 2.1; f = lambda u, v, a=a: (lambda x, y, w: (x * np.cos(a) - w * np.sin(a), y, x * np.sin(a) + w * np.cos(a)))(L * v * .8, L * (.75 * v - .55 * v * v), (u - .5) * L * .5 * np.sin(np.pi * min(1, v * .9 + .06))); q = sheet(f, 3, 6, True); k.put(q, 'any', loc, color=c, c2=c2, pat='chevron', uv=np.c_[q.uv[:, 0], -q.uv[:, 1] * 4], gloss=.2)
def pizza(k, s=1., rot_=(74, 0, 0), loc=(0, 0, 0)):
    with k.push(loc, R=rot(*rot_), sc=s):
        n = 24; a = np.linspace(np.pi / 2 - .52, np.pi / 2 + .52, n // 2); R = 2.0; P_ = np.r_[[(0, 0)], np.c_[R * np.cos(a), R * np.sin(a)]] - (0, 1.0); V = np.c_[P_[:, 0], np.full(len(P_), .10), -P_[:, 1]]; q = plate(P_, .14, .03); k.put(q, 'any', (0, 0, 0), (-90, 0, 0), color='#ffcf55', c2='#ffb93a', pat='wave', map='front', rep=(1.3, 2.2), gloss=.35); k.put(tube([(R * np.cos(t), .06, -(R * np.sin(t) - 1.0)) for t in a], .15, 8), 'bun'); g = R_(4)
        for x, y in ((0, .55), (-.42, .45), (.42, .40), (-.18, .02), (.22, -.08), (0, -.52)): k.put(cyl(.19, .19, .05, 14, .02), 'any', (x, .06, -y), color='#e2452f', c2='#f0705a', pat='dots', map='top', rep=(9, 9), gloss=.4)
        for x, y in ((-.22, .72), (.26, .70), (.02, .24), (-.05, -.24)): k.put(ball((.10, .03, .055), 7, 4), 'green', (x, .11, -y), (0, x * 300, 0))
def noodlebowl(k, s=1., egg=True):
    with k.push(sc=s):
        q = lathe([(0, 0), (.45, 0), (.48, .10), (.42, .16), (.95, .55), (1.12, 1.02), (1.06, 1.04), (.9, .62), (0, .50)], 26, 50); k.put(q, 'any', color='#e2382c', c2='#ffd24a', pat='stripe', uv=np.c_[q.uv[:, 1] * 2.2 + .15, q.uv[:, 0]], gloss=.6); k.put(cyl(1.0, 1.0, .04, 24, .01), 'any', (0, .84, 0), color='#e8923a', gloss=.8); g = R_(6)
        for i in range(12): a = g.uniform(0, TAU); r = g.uniform(.2, .6); k.put(tube(smooth([(r * np.cos(a + t) * (1 + .3 * np.sin(t * 3)), .90 + .10 * np.sin(t * 2 + i), r * np.sin(a + t)) for t in np.linspace(0, 2.6, 6)], 12), .055, 5), 'any', color='#ffdf8a', c2='#ffcf62', gloss=.4)
        if egg: k.put(ball((.30, .16, .24), 14, 8), 'white', (.42, .98, .36), (18, 0, -14)); k.put(ball((.15, .08, .14), 10, 6), 'any', (.42, 1.10, .39), (18, 0, -14), color='#ffa52a', gloss=.6)
        [k.put(tube([(-.10 + .22 * i, 1.0, -.15), (-.55 + .30 * i, 2.45, -.50)], [.045, .06], 6), 'any', color='#b4582a', gloss=.3) for i in (0, 1)]; [k.put(tube(smooth([(-.30 + .14 * j, .95, -.2), (-.40 + .12 * j, 1.6, -.38), (-.44 + .10 * j, 2.15, -.42)], 7), .05, 5), 'any', color='#ffdf8a', gloss=.4) for j in range(4)]; k.put(plate([(-.24, 0), (.24, 0), (.24, .7), (-.24, .7)], .03, .01), 'any', (-.30, .85, -.62), (-14, 10, 6), color='#1f5a3a'); [k.put(cyl(.05, .05, .05, 7), 'green', (g.uniform(-.5, .5), .92, g.uniform(-.1, .6)), (g.uniform(-50, 50), 0, 0)) for _ in range(8)]
def popcorn(k, s=1.):
    with k.push(sc=s): h = 1.3; [k.put(quad(*[np.array(p, float) for p in L], 2, 2, (6, 1)), 'any', color='#ff4d42', c2='#fffaf0', pat='stripe', gloss=.15) for L in [[(-.42, 0, .42), (.42, 0, .42), (.58, h, .58), (-.58, h, .58)], [(.42, 0, .42), (.42, 0, -.42), (.58, h, -.58), (.58, h, .58)], [(.42, 0, -.42), (-.42, 0, -.42), (-.58, h, -.58), (.58, h, -.58)], [(-.42, 0, -.42), (-.42, 0, .42), (-.58, h, .58), (-.58, h, -.58)]]]; g = R_(8); [k.put(blob(.17, .22, i % 5, 8, 5), 'any', (g.uniform(-.5, .5) * (1 - i / 60), h + .02 + .42 * (i / 30) ** .8 * (1 if i > 14 else .3), g.uniform(-.5, .5) * (1 - i / 60)), color='#fff3c4' if i % 3 else '#ffd86a', gloss=.1) for i in range(30)]
def burger(k, s=1.):
    with k.push(sc=s): q = lathe([(0, 0), (.80, 0), (.92, .08), (.92, .22), (.82, .30), (0, .30)], 24); k.put(q, 'bun'); k.put(blob((1.06, .09, 1.06), .30, 4, 26, 6), 'leafy', (0, .36, 0), color='#4fc24a', c2='#a4e45c', sway=0); k.put(cyl(.94, .94, .20, 24, .07), 'any', (0, .40, 0), color='#7a3f22', c2='#5f2f18', pat='plaster', gloss=.35); k.put(rbox((1.42, .05, 1.42), .02), 'any', (0, .62, 0), (0, 45, 0), color='#ffbe2e', gloss=.4); [k.put(cyl(.40, .40, .09, 16, .03), 'any', (.44 * np.cos(a), .64, .44 * np.sin(a)), color='#ff4d3a', gloss=.6) for a in (.4, 2.0, 3.6, 5.2)]; q = lathe([(0, 0), (.86, 0), (.96, .10), (.92, .32), (.70, .54), (.36, .66), (0, .70)], 26, 60); k.put(q, 'bun', (0, .72, 0)); g = R_(9); [k.put(ball((.035, .02, .055), 6, 4), 'cream', (.62 * np.sqrt(u) * np.cos(a), .75 + .70 * (1 - u * .42) ** .9, .62 * np.sqrt(u) * np.sin(a)), (0, a * 60, 0)) for u, a in zip(g.uniform(.02, 1, 18), g.uniform(0, TAU, 18))]
def fries(k, s=1.):
    with k.push(sc=s): g = R_(2); [k.put(rbox((.14, 1.3, .14), .03), 'any', (-.48 + .16 * (i % 7), .95 + g.uniform(-.1, .34), -.12 + .16 * (i // 7)), (g.uniform(-6, 6), 0, g.uniform(-7, 7)), color='#ffcf4a' if i % 2 else '#ffb93a', gloss=.2) for i in range(14)]; P_ = [(-.55, 0), (.55, 0), (.72, 1.05), (.40, .86), (0, .78), (-.40, .86), (-.72, 1.05)]; k.put(plate(P_, .62, .03), 'any', (0, 0, 0), color='#ff4d42', c2='#ffd24a', pat='stripe', map='front', rep=(2.2, 1), gloss=.2)
def kiosk(k, sign_, top, a='#ff4d42', b='#fff6e4', wall='#ffe9c4', w=3.4, lit='#ffd48a', who=0, seed=0, menu=True):
    """먹거리 가게: 커다란 음식 모형이 지붕 위에"""
    d = 2.3; h = 2.75; box(k, (w, 1.02, .16), (0, .52, -.12), 'woodh', .04, color=wall, c2=lin(wall) * .88); box(k, (w - .3, .62, .05), (0, .54, -.02), 'any', .02, color=a, c2=b, pat='chevron', map='front', rep=(2.4, 2.4)); box(k, (w + .22, .11, .62), (0, 1.07, -.02), 'woodh', .03); box(k, (w, h, .14), (0, h / 2, -d), 'woodh', .03, color=wall, c2=lin(wall) * .9)
    for x in (-w / 2 + .07, w / 2 - .07): box(k, (.14, h, .14), (x, h / 2, -.12), 'white', .03); box(k, (.12, h, d - .1), (x, h / 2, -d / 2 - .05), 'woodh', .03, color=a, c2=lin(a) * .88)
    box(k, (w + .26, .18, d + .35), (0, h + .05, -d / 2), 'white', .05); awn(k, w + .3, 1.05, a, b, h - .02, .04, .42, max(4, int(w / .58))); signb(k, sign_, w * .92, (0, h + .62, .12), 0, 'white', .14, lamp=lit); s = k.small; k.small = 1; box(k, (w - .4, .05, .30), (0, 1.72, -d + .22), 'woodd', .015)
    for i in range(6): x = -w / 2 + .5 + i * (w - 1) / 5; c = GAY[(i + seed) % 8]; k.put(cyl(.075, .085, .26, 9, .02), 'any', (x, 1.75, -d + .22), color=MATS[c][0], c2='#ffffff', pat='stripe', rep=(4, 0), gloss=.5) if i % 2 else shiny(k, .13, c, (x, 1.87, -d + .22), seg=9)
    k.small = s; box(k, (w * .5, 1.0, .04), (w * .02, 2.02, -d + .10), 'any', .02, color='#2c4a44') if False else None; animal(k, 600 + seed, (-w * .10, .14, -1.0), 0, 1.02, 'stand', item='cap')
    for i, x in enumerate((-w * .32, w * .24, w * .38)): (k.put(cyl(.09, .11, .22, 10, .02), 'any', (x, 1.13, -.02), color=b, c2=a, pat='stripe', rep=(5, 0)) if i % 2 else k.put(cyl(.15, .10, .10, 12, .02), 'white', (x, 1.13, 0)))
    with k.push((0, h + 1.02 if top in (hotdog,) else h + .14, -1.15)): top(k)
    if menu:
        with k.push((w / 2 + .62, 0, .35), -12): easel(k, 'menu', .82)
    lit and [k.lamp((x, h - .35, -.7), lit, .5, 1.) for x in (0,)]; k.put(ball(.10, 8, 6), 'lit', (0, h - .25, -.7), color=lit)
def longtable(k, w=5.4, c='#ff4d42', seed=0, n=4):
    box(k, (w, .10, 1.0), (0, .76, 0), 'woodh', .03); q = quad((-w / 2 + .1, .82, .36), (w / 2 - .1, .82, .36), (w / 2 - .1, .82, -.36), (-w / 2 + .1, .82, -.36), 8, 2); k.put(q, 'any', color=c, c2='#fff6e4', pat='check', uv=q.uv * (4, 4), gloss=.03); [k.put(tube([(x, 0, z), (x, .74, z * .3)], .05, 6), 'woodd') for x in (-w * .4, w * .4) for z in (-.42, .42)]; [box(k, (w, .08, .34), (0, .46, z), 'woodh', .025) for z in (-.98, .98)]; [box(k, (.10, .44, .28), (x, .22, z), 'woodd', .02) for x in (-w * .38, w * .38) for z in (-.98, .98)]; s = k.small; F = [lambda: burger(k, .17), lambda: fries(k, .20), lambda: donut(k, .13, '#ff8fc0', (0, .055, 0), (0, 0, 0), 8), lambda: juicecup(k, .17), lambda: noodlebowl(k, .16), lambda: pizza(k, .15, (0, 0, 0), (0, .01, 0))]; k.small = 1
    for i in range(int(w / .62)):
        with k.push((-w / 2 + .4 + i * .62, .83, .22 * (-1) ** i), i * 50): F[(i + seed) % 6]()
    k.small = s
    for i in range(n): z = -1 if i % 2 else 1; animal(k, seed * 17 + i * 5, (-w / 2 + .7 + i * (w - 1.4) / max(1, n - 1), .50, z * .98), 180 if z > 0 else 0, .88, 'sit', item=['cup', 'ice', '', 'cup'][i % 4])
def foodtruck(k, sign_, c='#12b8ae', c2='#fff6e4', top=None, seed=0, lit='#ffd48a'):
    w = 4.6; box(k, (w, 1.95, 1.9), (0, 1.62, -.95), 'any', .16, color=c, c2=c2, pat='none'); box(k, (w + .02, .62, 1.92), (0, 1.0, -.95), 'any', .10, color=c2, c2=c, pat='chevron', map='box', rep=(2, 2)); box(k, (1.0, 1.35, 1.8), (w / 2 + .42, 1.22, -.95), 'any', .18, color=c); k.put(quad((w / 2 + .93, 1.28, -.18), (w / 2 + .93, 1.28, -1.72), (w / 2 + .90, 1.80, -1.66), (w / 2 + .90, 1.80, -.24), 3, 2), 'glass'); box(k, (.7, .5, .03), (w / 2 + .40, 1.50, -.04), 'glass', .01, pat='glass', map='front'); [shiny(k, (.05, .11, .11), 'lit', (w / 2 + .94, .95, z), seg=9, color=lit) for z in (-.35, -1.55)]; box(k, (.14, .16, 1.9), (w / 2 + .95, .66, -.95), 'metal', .05)
    for x in (-w * .28, w / 2 + .12):
        for z in (-.12, -1.78): k.put(cyl(.38, .38, .24, 18, .05), 'black', (x, .38, z - .12), (90, 0, 0)); k.put(cyl(.20, .20, .26, 14, .03), 'white', (x, .38, z - .13), (90, 0, 0))
    box(k, (2.5, 1.05, .05), (-.55, 1.92, .0), 'dark', .02); box(k, (2.7, .10, .42), (-.55, 1.36, .16), 'woodh', .03); awn(k, 2.8, .95, '#ff4d42', '#fff6e4', 2.68, .02, .30, 5); k.put(quad((-1.75, 1.45, .03), (.65, 1.45, .03), (.65, 2.42, .03), (-1.75, 2.42, .03), 3, 2), 'lit', color=lit); signb(k, sign_, 3.2, (-.4, 3.0, -.1), 0, 'white', .14, lamp=lit); animal(k, 640 + seed, (-.75, .92, -.10), 0, .95, 'stand', item='hat'); k.lamp((-.5, 2.2, .6), lit, .3, .9)
    if top: 
        with k.push((-1.2, 2.62, -1.0)): top(k)
def wineglass(k): pass
def steam(k, loc, h=1.2, n=3): pass
