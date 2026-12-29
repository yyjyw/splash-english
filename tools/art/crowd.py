# 구경꾼 동물: 둥글게 빚은 몸 + 또렷한 무늬 옷 + 반짝이는 눈. 발바닥(앉으면 엉덩이)이 y=0, 앞이 +Z
import numpy as np, os, functools, pickle
from cast import lin
from sdf import Clay, rot, mesh
from kit import *
M('skin', '#ffffff', .06, 'crowd', pat='fur'); M('wear', '#ffffff', .12, 'crowd'); M('shine', '#ffffff', .9, 'crowd'); LAYER['crowd'] = 10
DARK, NOSE, PINKY, WH = lin('#2b1a18'), lin('#3a2320'), lin('#ff9a94'), lin('#fff7ea')
KIND = ['bear', 'rabbit', 'cat', 'panda', 'frog', 'chick', 'elephant', 'pig', 'fox', 'koala', 'penguin', 'mouse', 'lion', 'sheep']
FUR = dict(bear=['#b9783f', '#e0a765', '#8a5a3a'], rabbit=['#fff2e2', '#f2c39a', '#c7bdd8'], cat=['#f7a648', '#8e97ab', '#fff0da', '#5b5566'], panda=['#fbf8f2'], frog=['#7fcf4e', '#4fbf7a'], chick=['#ffd43a', '#ffe58a'], elephant=['#9db4d8', '#b7a8dc'], pig=['#ffb0b8', '#ffc4b4'], fox=['#f4803a'], koala=['#a5adbd', '#8f9db8'], penguin=['#33477f', '#2f6f9a'], mouse=['#b9a79a', '#d9cbbd', '#a4b0c8'], lion=['#f6bd55'], sheep=['#fff6e6', '#ffe3ea'])
CLOTH = [('#ff5147', '#fff6ea'), ('#ffc72c', '#ff8b2b'), ('#19b8b0', '#fff6ea'), ('#3f7df0', '#fff6ea'), ('#ff7fb0', '#fff0c4'), ('#8f62f2', '#ffd24a'), ('#48bf5a', '#fff6ea'), ('#ff8a2c', '#fff2c8'), ('#2b4aa8', '#7fd8ff'), ('#fff2dc', '#ff5147')]
ARMS = dict(down=((.18, .50, .02), (.245, .37, .05), (.255, .245, .09)), wave=((.18, .51, .02), (.31, .60, .05), (.36, .82, .07)), up=((.18, .52, .02), (.30, .66, .02), (.33, .90, .03)), hold=((.18, .49, .03), (.245, .38, .12), (.17, .37, .25)), knee=((.18, .48, .03), (.24, .34, .12), (.165, .225, .23)))
@functools.lru_cache(None)
def shape(kind, legs, al, ar, mini):
    """(점, 삼각형, 법선, 점마다 부위 번호): 0 털, 1 밝은 털, 2 짙은 털"""
    fn = f"{os.environ.get('CROWD_CACHE', '')}/{kind}_{legs}_{al}_{ar}_{int(mini)}.pkl"
    if os.environ.get('CROWD_CACHE') and os.path.exists(fn): return pickle.load(open(fn, 'rb'))
    c = Clay(); tag = []; h = .82
    def add(t, f, *a, **o): f(*a, **o); tag.append(t)
    R = dict(frog=(.325, .235, .262), elephant=(.275, .265, .265), chick=(.285, .27, .265), penguin=(.29, .27, .262), koala=(.31, .262, .258), sheep=(.27, .25, .25), lion=(.27, .25, .25)).get(kind, (.30, .265, .262)); add(0, c.ell, (0, h, 0), R, k=.03)
    for g in (1, -1):
        if kind in ('bear', 'panda', 'lion'): add(2 if kind == 'panda' else 0, c.ell, (.205 * g, h + .215, -.02), (.090, .090, .055), k=.018)
        elif kind == 'rabbit': add(0, c.ell, (.115 * g, h + .42, -.04), (.072, .235, .046), k=.03, R=rot(-6, 0, -10 * g))
        elif kind == 'cat': add(0, c.cone, (.175 * g, h + .17, -.01), (.225 * g, h + .335, -.02), .092, .022, k=.03, flat=((0, 0, 1), .55))
        elif kind == 'fox': add(0, c.cone, (.170 * g, h + .17, -.01), (.225 * g, h + .37, -.03), .100, .024, k=.03, flat=((0, 0, 1), .55)); add(2, c.cone, (.212 * g, h + .32, -.022), (.226 * g, h + .375, -.032), .034, .022, k=.004)
        elif kind == 'frog': add(0, c.ell, (.155 * g, h + .20, .06), (.105, .105, .10), k=.03)
        elif kind == 'elephant': add(0, c.ell, (.375 * g, h + .02, -.05), (.185, .225, .045), k=.03, R=rot(0, 24 * g, 6 * g))
        elif kind == 'pig': add(0, c.cone, (.165 * g, h + .20, .03), (.235 * g, h + .285, .10), .085, .025, k=.03, flat=((.2, -.4, 1), .5))
        elif kind == 'koala': add(0, c.ell, (.300 * g, h + .15, -.02), (.140, .135, .062), k=.02)
        elif kind == 'mouse': add(0, c.ell, (.245 * g, h + .225, -.03), (.155, .158, .045), k=.02, R=rot(0, 10 * g, 0))
        elif kind == 'sheep': add(2, c.ell, (.30 * g, h + .02, .0), (.115, .055, .05), k=.02, R=rot(0, 0, -22 * g))
        if kind == 'fox': add(1, c.ell, (.150 * g, h - .075, .10), (.135, .115, .155), k=.03)
        elif kind not in ('chick', 'penguin', 'frog', 'elephant'): add(0, c.ell, (.145 * g, h - .075, .075), (.135, .115, .145), k=.06)
    if kind in ('bear', 'panda', 'rabbit', 'cat', 'lion', 'mouse', 'sheep', 'koala'): m = dict(bear=(.128, .092, .11), panda=(.118, .085, .10), rabbit=(.10, .072, .08), cat=(.112, .074, .085), lion=(.125, .092, .10), mouse=(.092, .07, .12), sheep=(.13, .10, .11), koala=(.12, .08, .06))[kind]; add(1, c.ell, (0, h - .085, .205), m, k=.022)
    if kind == 'fox': add(1, c.cone, (0, h - .09, .20), (0, h - .085, .345), .090, .040, k=.03)
    if kind == 'pig': add(1, c.cone, (0, h - .06, .20), (0, h - .055, .335), .098, .090, k=.02)
    if kind == 'elephant': [add(0, c.cone, a, b, r, q, k=.03) for a, b, r, q in (((0, h - .02, .22), (0, h - .16, .375), .088, .070), ((0, h - .16, .375), (0, h - .30, .385), .070, .056), ((0, h - .30, .385), (0, h - .345, .46), .056, .058))]
    if kind == 'chick': [add(0, c.cone, (.02 * q, h + .24, -.01), (.07 * q, h + .37, .02 - .03 * abs(q)), .035, .016, k=.025) for q in (-1, 0, 1)]
    if kind == 'lion':
        for i in range(11): a = i / 11 * TAU; add(2, c.ell, (.285 * np.sin(a), h + .275 * np.cos(a), -.07), (.105, .105, .085), k=.03)
    if kind == 'sheep':
        for i in range(9): a = (i - 4) / 9 * 3.9; add(0, c.ell, (.235 * np.sin(a), h + .10 + .16 * np.cos(a), -.03), (.105, .095, .125), k=.02)
        for q in (-1, 0, 1): add(0, c.ell, (.10 * q, h + .225, .12), (.08, .065, .08), k=.02)
    if kind == 'penguin': add(1, c.ell, (.085, h - .01, .115), (.135, .165, .17), k=.012); add(1, c.ell, (-.085, h - .01, .115), (.135, .165, .17), k=.012); add(1, c.ell, (0, h - .13, .12), (.17, .11, .165), k=.02)
    limb = 2 if kind in ('panda', 'sheep') else 0; add(0, c.ell, (0, .375, 0), (.205, .26, .172), k=.05); add(0, c.cone, (0, .55, 0), (0, .68, .01), .13, .13, k=.05)
    if kind in ('penguin', 'frog'): add(1, c.ell, (0, .36, .055), (.165, .215, .14), k=.012)
    for g, m in ((1, al), (-1, ar)):
        q = [np.array(p) * (g, 1, 1) for p in ARMS[m]]; r = (.062, .056, .064); add(limb, c.cone, q[0], q[1], r[0], r[1], k=.03); add(limb, c.cone, q[1], q[2], r[1], r[2], k=.01)
        if legs == 'stand': add(limb, c.cone, (.098 * g, .22, .0), (.108 * g, .08, .01), .092, .078, k=.03); add(limb, c.ell, (.112 * g, .058, .055), (.080, .058, .125), k=.03)
        else: add(limb, c.cone, (.105 * g, .115, .04), (.125 * g, .125, .30), .094, .080, k=.03); add(limb, c.cone, (.125 * g, .115, .315), (.130 * g, -.15, .335), .076, .066, k=.02); add(limb, c.ell, (.133 * g, -.195, .385), (.074, .055, .118), k=.03)
    if kind in ('fox', 'cat', 'mouse', 'lion') and legs == 'stand': w = .085 if kind == 'fox' else .034; [add(1 if kind == 'fox' and i == 2 else 2 if kind == 'lion' and i == 2 else 0, c.cone, a, b, p, q, k=.02) for i, (a, b, p, q) in enumerate((((0, .20, -.14), (.10, .22, -.30), w * .6, w), ((.10, .22, -.30), (.20, .38, -.34), w, w * 1.05), ((.20, .38, -.34), (.22, .50, -.33), w * 1.0, w * .5)))]
    elif kind in ('bear', 'rabbit', 'panda', 'koala', 'pig', 'sheep'): add(1 if kind == 'rabbit' else 2 if kind == 'panda' else 0, c.ell, (0, .27, -.185), (.075, .075, .065), k=.02)
    ext = 1.32 if kind == 'rabbit' else 1.24; v, t, n = mesh(c, (-.66, -.29 if legs != 'stand' else -.03, -.48), (.66, ext, .54), .0165 if not mini else .024, 760 if not mini else 190, 3); e = c.each(v, range(len(tag))); tg = np.array(tag)[np.argmin(e, 1)]; r = v, t, n, tg
    if os.environ.get('CROWD_CACHE'): pickle.dump(r, open(fn, 'wb'))
    return r
def dark(c, k=.45): return np.asarray(c) * k
def animal(k, seed=0, loc=(0, 0, 0), ry=0, s=.92, pose='stand', kind=None, mini=False, item=None, cloth=None, near=True, far=True):
    """pose: stand(발로 섬) sit(걸터앉음) · arms 는 씨앗으로 고른다. item: ring ice flag cup balloon camera none"""
    if near and not mini:
        s0 = k.small
        if far: k.small = 2; animal(k, seed, loc, ry, s, pose, kind, True, item or '', cloth, False)
        k.small = 1; animal(k, seed, loc, ry, s, pose, kind, False, item, cloth, False); k.small = s0; return
    g = np.random.default_rng(seed * 7 + 3); kind = kind or KIND[int(g.integers(len(KIND)))]; f = lin(FUR[kind][int(g.integers(len(FUR[kind])))]); ph = float(g.uniform(.06, 1)); sit = pose.startswith('sit'); h = .82
    if item is None: item = g.choice(['', '', '', 'ring', 'ice', 'flag', 'cup', 'glass', 'hat', 'cap', 'bow'], p=[.12, .1, .08, .1, .12, .12, .08, .08, .06, .08, .06]) if not mini else g.choice(['', 'flag', 'cap', ''])
    arms = {'ice': ('hold', 'down'), 'cup': ('hold', 'knee'), 'flag': ('up', 'down'), 'balloon': ('up', 'down'), 'camera': ('hold', 'hold'), 'ring': ('down', 'wave')}.get(item) or [('wave', 'down'), ('up', 'up'), ('down', 'wave'), ('knee' if sit else 'down', 'knee' if sit else 'down'), ('up', 'wave')][int(g.integers(5))]
    if sit: arms = tuple('knee' if a == 'down' else a for a in arms)
    li = dict(fox='#fff3e2', pig='#ff8f9c', penguin='#fff8ee', frog='#d9f2a0', koala='#dfe3ea', mouse='#fff0e4', sheep='#e9c3a4', bear='#ffe2bb', cat='#fff5e6').get(kind, '#fffaf0'); dk = dict(panda='#2f3140', fox='#5a3226', lion='#c0692a', sheep='#6f5a58').get(kind); li = lin(li); dk = lin(dk) if dk else f * .6; o = dict(sway=ph); s0 = k.small
    with k.push(loc, ry, s):
        v, t, n, tg = shape(kind, 'sit' if sit else 'stand', arms[0], arms[1], mini); C = np.where((tg == 0)[:, None], f, np.where((tg == 1)[:, None], li, dk))
        if kind == 'sheep': face = (np.abs(v[:, 0]) < .2) & (v[:, 2] > .12) & (np.abs(v[:, 1] - h + .03) < .15); C = np.where(face[:, None], li, C)
        k.put((v, t, n), 'skin', color=C, **o); a, b = cloth or CLOTH[int(g.integers(len(CLOTH)))]; a, b = lin(a), lin(b); P = ['stripe', 'dots', 'none', 'check', 'stars'][int(g.integers(5))]
        # 옷: 윗옷 또는 수영 바지
        q = lathe([(.150, .125), (.216, .17), (.232, .27), (.226, .38), (.196, .49), (.145, .565)] if g.uniform() < .62 else [(.150, .115), (.214, .16), (.232, .25), (.229, .325), (.222, .335)], 8 if mini else 14, 80); uv = q.uv[:, ::-1] * (9.5, 0) if P == 'stripe' else q.uv * dict(dots=(9, 9), check=(12, 12), stars=(7, 7)).get(P, (1, 1)); w = q[0] * (1, 1, .86); k.put((w, q[1], q[2]), 'wear', color=a, c2=b, pat=P if not mini or P == 'stripe' else 'none', uv=uv, **o)
        e = dict(frog=(.155, h + .215, .135), chick=(.115, h + .02, .232), penguin=(.105, h + .015, .262), koala=(.125, h + .03, .222), elephant=(.125, h + .03, .225)).get(kind, (.118, h + .025, .232)); er = (.036, .050, .024)
        for q in (1, -1):
            if kind == 'panda': k.put(ball((.072, .088, .03), 9 if not mini else 6, 6 if not mini else 4), 'skin', (.128 * q, h + .012, .208), (0, 26 * q, 22 * q), color=dk, **o)
            if kind == 'frog': k.put(ball((.070, .072, .045), 9 if not mini else 6, 6 if not mini else 4), 'shine', (.155 * q, h + .213, .115), color=WH, **o)
            k.put(ball(er, 8 if not mini else 5, 6 if not mini else 4), 'shine', (e[0] * q, e[1], e[2]), (0, 22 * q, 0), color=DARK, **o)
            if mini: continue
            k.put(ball((.012, .014, .008), 5, 4), 'shine', (e[0] * q + .010, e[1] + .019, e[2] + .021), color=(1.6, 1.6, 1.6), **o); k.put(ball((.044, .026, .012), 7, 4), 'skin', (.190 * q, h - .065, .206 if kind not in ('frog', 'penguin') else .222), (0, 42 * q, 0), color=PINKY if kind != 'pig' else lin('#ff7f8c'), pat='none', **o)
            if kind in ('bear', 'cat', 'rabbit', 'mouse', 'koala', 'pig'): p, r, z = dict(bear=((.205, h + .215, .020), (.054, .054, .018), 0), cat=((.186, h + .20, .036), (.044, .070, .014), -14), rabbit=((.117, h + .42, .0), (.040, .165, .014), -10), mouse=((.247, h + .225, .006), (.108, .112, .016), 0), koala=((.302, h + .145, .032), (.085, .082, .02), 0), pig=((.205, h + .225, .092), (.036, .040, .012), 0))[kind]; k.put(ball(r, 8, 5), 'skin', (p[0] * q, p[1], p[2]), (0, 0, z * q), color=PINKY if kind != 'koala' else li, pat='none', **o)
        if kind in ('chick', 'penguin'): k.put(ball((.068, .034, .070), 8 if not mini else 5, 5 if not mini else 4), 'wear', (0, h - .045, .275), color=lin('#ff9420'), gloss=.4, **o); mini or k.put(ball((.050, .026, .048), 7, 4), 'wear', (0, h - .082, .262), (12, 0, 0), color=lin('#ff5a3a'), **o)
        elif kind == 'koala': k.put(ball((.054, .080, .040), 8 if not mini else 5, 6 if not mini else 4), 'shine', (0, h - .010, .262), color=NOSE, **o)
        elif kind == 'pig': mini or [k.put(ball((.017, .026, .010), 6, 4), 'skin', (.034 * q, h - .052, .420), color=lin('#c4505f'), pat='none', **o) for q in (1, -1)]
        elif kind == 'elephant': pass
        elif kind == 'frog': mini or k.put(tube([(.15 * np.sin(u), h - .075 - .035 * np.cos(u * 1.2), .252 - .05 * u * u) for u in np.linspace(-1, 1, 9)], .010, 4, False), 'skin', color=lin('#2f6b2f'), pat='none', **o)
        else: z = dict(fox=.392, bear=.318, panda=.306, lion=.306, rabbit=.284, cat=.290, mouse=.330, sheep=.318)[kind]; y = dict(fox=-.068, mouse=-.060, sheep=-.055).get(kind, -.045); k.put(ball((.036, .026, .022), 7 if not mini else 5, 5 if not mini else 4), 'shine', (0, h + y, z), color=NOSE if kind not in ('rabbit', 'cat', 'mouse') else lin('#f0727c'), **o)
        # 입: 웃는 줄 또는 벌린 입
        if not mini and kind not in ('chick', 'penguin', 'frog', 'elephant'):
            z = dict(fox=.318, koala=.262, mouse=.268, bear=.301, lion=.292, sheep=.296, panda=.290, pig=.300, rabbit=.272, cat=.278)[kind]; y = h - (.150 if kind in ('fox', 'pig') else .135)
            if g.uniform() < .5 and kind != 'pig': [k.put(tube([(q * (.036 + .034 * np.sin(u)), y + .012 - .020 * np.cos(u), z - .010 - .012 * np.sin(u) - .006 * np.cos(u)) for u in np.linspace(-1.5, 1.4, 6)], .0075, 4, False), 'wear', color=lin('#4a2420'), gloss=0., **o) for q in (1, -1)]
            else: k.put(ball((.040, .032, .010), 9, 5), 'wear', (0, y - .002, z - .012), (24, 0, 0), color=lin('#6d1a22'), gloss=.1, **o); k.put(ball((.025, .016, .009), 7, 4), 'wear', (0, y - .016, z - .010), (24, 0, 0), color=lin('#ff7a78'), **o)
        # 든 것·쓴 것
        H = np.array(ARMS[arms[0]][2]); c1, c2 = [lin(x) for x in CLOTH[int(g.integers(len(CLOTH)))]]
        if item == 'ring': q = torus(.285, .088, 20 if not mini else 10, 8 if not mini else 5); k.put(q, 'wear', (0, .235, 0), (7, 0, 0), color=c1, c2=lin('#fffaf0'), pat='stripe', uv=q.uv * (6, 0), gloss=.6, **o)
        elif item == 'ice': k.put(lathe([(0, -.16), (.052, 0), (0, 0)], 8), 'wear', H + (0, .10, .02), color=lin('#eeb25e'), c2=lin('#c98436'), pat='lattice', map='box', rep=(16, 16), **o); k.put(blob(.072, .06, seed, 9, 6), 'wear', H + (0, .135, .02), color=[lin('#ff8fb8'), lin('#8fe6c8'), lin('#fff2d0')][seed % 3], **o); k.put(blob(.054, .06, seed + 1, 8, 5), 'wear', H + (0, .215, .02), color=[lin('#fff2d0'), lin('#ff8fb8'), lin('#a9713f')][seed % 3], **o)
        elif item == 'cup': k.put(cyl(.045, .062, .15, 9, .012), 'wear', H + (0, .0, .035), color=c1, c2=lin('#ffffff'), pat='stripe', rep=(6, 1), **o); k.put(tube([(0, .13, 0), (.01, .22, 0), (.05, .25, 0)], .009, 4), 'wear', H + (0, 0, .035), color=lin('#ffffff'), **o)
        elif item == 'flag': k.put(tube([(0, -.12, 0), (0, .46, 0)], .012, 5), 'wear', H + (0, 0, .03), color=lin('#fff2dc'), **o); q = sheet(lambda u, w: (.012 + .36 * u, .45 - .24 * w - .05 * u * (1 - 2 * w), .035 * np.sin(u * 5)), 6 if not mini else 3, 3 if not mini else 2, True); k.put(q, 'wear', H + (0, 0, .03), color=c1, c2=lin('#fffaf0'), pat='stripe', uv=q.uv[:, ::-1] * (1.5, 0) + (.25, 0), **o)
        elif item == 'balloon': k.put(tube([(0, 0, 0), (.05, .5, 0), (.03, 1.0, 0)], .006, 3, False), 'wear', H + (0, .02, .02), color=lin('#ffffff'), **o); k.put(ball((.20, .235, .20), 14, 10), 'shine', H + (.03, 1.22, .02), color=c1, gloss=.7, **o); k.put(lathe([(.03, -.02), (0, .03)], 6), 'wear', H + (.03, .97, .02), color=c1, **o)
        elif item == 'camera': k.put(rbox((.17, .11, .08), .02), 'wear', (0, .40, .30), color=lin('#3b4666'), **o); k.put(cyl(.045, .04, .05, 10), 'shine', (0, .40, .33), (90, 0, 0), color=lin('#7fd8ff'), **o)
        if item == 'glass' and kind != 'frog':
            for q in (1, -1): k.put(ball((.074, .056, .022), 10, 5), 'shine', (.105 * q, h + .032, .248), (0, 18 * q, 0), color=c1 * .25, gloss=1., **o); k.put(torus(.066, .014, 12, 5), 'wear', (.105 * q, h + .032, .254), (90, 18 * q, 0), (1.12, 1, .84), color=c1, gloss=.5, **o)
        elif item == 'cap' and kind not in ('rabbit', 'sheep', 'lion', 'frog', 'chick'): k.put(lathe([(.245, .13), (.236, .19), (.18, .272), (.09, .306), (0, .314)], 14 if not mini else 7, 80), 'wear', (0, h - .015, -.012), (-7, 0, 0), color=c1, c2=c2, pat='stripe', rep=(4, 1), **o); k.put(sheet(lambda u, w: ((u - .5) * .36 * (1 - .25 * w * w), h + .132 - .035 * w, .205 + .17 * w * (1 - (2 * u - 1) ** 2 * .45)), 7 if not mini else 4, 3 if not mini else 2, True), 'wear', color=c2, **o)
        elif item == 'hat' and kind not in ('rabbit', 'sheep', 'lion', 'frog'): q = lathe([(.41, .115), (.40, .135), (.215, .155), (.20, .30), (.12, .345), (0, .35)], 16, 50); k.put(q, 'wear', (0, h, -.01), (-9, 0, 0), color=lin('#f2cf86'), c2=lin('#d9a850'), pat='weave', uv=q.uv * (26, 18), **o); q = torus(.212, .026, 14, 5); k.put(q, 'wear', (0, h + .178, .015), (-9, 0, 0), color=c1, **o)
        elif item == 'bow': [k.put(ball((.075, .050, .035), 8, 5), 'wear', (.11 + .068 * q, h + .245, .10), (0, 0, 24 * q - 14), color=c1, c2=lin('#ffffff'), pat='dots', rep=(8, 26), **o) for q in (1, -1)]; k.put(ball(.028, 6, 5), 'wear', (.11, h + .245, .125), color=c1, **o)
    k.small = s0
