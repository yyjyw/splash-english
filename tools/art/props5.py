# 새 소품 ③: 풍차 언덕 · 물놀이 공원 · 노을 바닷가
from props4 import *
# ── 풍차 언덕 ──
def windmill(k, h=6.6, r=1.75, cap='#e8503a', cap2='#cf3f2e', sail='#ff6a4c', L=3.3, speed=.55, ry=0):
    with k.push(ry=ry):
        q = lathe([(r + .16, 0), (r + .16, .5), (r, .62)], 22); k.put(q, 'stoneb', map='cyl', rep=(16, 2)); q = lathe([(r, .5), (r * .82, h * .55), (r * .66, h)], 24, 80); k.put(q, 'plaster', color='#fffaf0', c2='#f1e5d0'); k.put(torus(r * .70, .10, 24, 6), 'white', (0, h, 0)); k.put(torus(r * .90, .075, 24, 6), 'any', (0, h * .36, 0), color=cap); q = lathe([(r * .82, 0), (r * .80, .22), (r * .62, .80), (r * .30, 1.22), (0, 1.36)], 22, 80); k.put(q, 'any', (0, h, 0), color=cap, c2=cap2, pat='scale', uv=q.uv * (16, 5), gloss=.15); shiny(k, .13, 'gold', (0, h + 1.44, 0), seg=9)
        doorb(k, 1.0, 1.95, (0, .05, r * .94), cap); windowb(k, .62, .9, (0, 2.95, r * .86), 'white', cap, ('pink', 'yellow')); windowb(k, .55, .55, (0, 4.7, r * .76), 'white', kind='round')
        with k.push((r * .86, 1.6, 0), 90): windowb(k, .60, .85, (0, 0, .03), 'white', cap)
        z = r * .66 + .62; rod(k, (0, h + .30, 0), (0, h + .36, z + .1), .11, 'woodd'); k.spin((0, h + .36, z), (0, 0, 1), speed)
        with k.push((0, h + .36, z)):
            shiny(k, .24, 'gold', (0, 0, .10), seg=12)
            for i in range(4):
                with k.push(R=rot(0, 0, i * 90 + 24)): box(k, (.11, L, .09), (0, L / 2, 0), 'woodd', .02); q = quad((.05, .55, .03), (.92, .55, -.10), (.92, L - .04, -.10), (.05, L - .04, .03), 2, 2); n = np.r_[q[2], -q[2]]; k.put(Prim(np.r_[q[0], q[0]], np.r_[q[1], q[1][:, ::-1] + 4], n), 'any', color=sail, c2='#fff6e4', pat='stripe', uv=np.r_[q[0], q[0]][:, [1, 0]] * (1.0, 1), gloss=.02); [box(k, (.94, .055, .05), (.48, y, .0), 'wood', 0, (0, 8, 0)) for y in np.linspace(.55, L - .05, 5)]; box(k, (.055, L - .5, .05), (.93, (L + .5) / 2, -.09), 'wood', 0)
        k.unspin()
def tulip(k, c, loc, h=.42, s=1.):
    with k.push(loc): k.put(tube([(0, 0, 0), (.01, h, 0)], .014, 3, False), 'green'); q = lathe([(0, 0), (.055 * s, .02), (.075 * s, .08), (.060 * s, .15), (.072 * s, .19)], 6, 80); k.put(q, 'any', (.01, h, 0), color=c, gloss=.1); f = lambda u, v: (.10 * (u - .5) * 2 * np.sin(np.pi * min(1, v * .9 + .1)), .30 * v, .06 + .09 * v * v); k.put(sheet(f, 3, 3, True), 'any', color='#4fb84c')
def tulipfield(k, w=6., d=5., rows=6, cols=('#ff4d5e', '#ffd23e', '#ff8fc0', '#ffffff', '#ff8f22', '#9a6bf0'), n=9, seed=0, near=3):
    """튤립 밭: 뒤쪽은 줄 무늬 둔덕, 앞 몇 줄은 진짜 튤립. +Z 가 앞"""
    g = R_(seed)
    for r in range(rows):
        z = -d * (r + .5) / rows; c = cols[(r + seed) % len(cols)]; q = tube([(x, .10, z) for x in np.linspace(-w / 2, w / 2, 5)], .30, 8); v = q[0] * (1, .62, 1); k.put(Prim(v, q[1], q[2], q.uv), 'petals' if r >= near else 'hedge', **(dict(color=c, c2=c) if r >= near else dict(color='#3c9a3e', c2='#7ccb4a')))
        if r < near: s = k.small; k.small = 1 if r else 0; [tulip(k, c, (-w / 2 + (i + .5) * w / n + g.uniform(-.05, .05), .22, z + g.uniform(-.07, .07)), g.uniform(.30, .42), 1.25) for i in range(n)]; k.small = s
def sheep(k, loc=(0, 0, 0), ry=0, s=1., seed=0, c='#fff8ee'):
    with k.push(loc, ry, s): k.put(blob((.42, .38, .58), .16, seed, 14, 9), 'any', (0, .60, 0), color=c, pat='fur', gloss=0.); k.put(ball((.19, .22, .20), 12, 8), 'any', (0, .82, .60), color='#5a4a52'); k.put(blob((.21, .14, .17), .12, seed + 2, 10, 6), 'any', (0, 1.0, .53), color=c); [(k.put(ball((.13, .05, .07), 8, 5), 'any', (x * .24, .88, .54), (0, 0, -20 * x), color='#5a4a52'), shiny(k, .038, 'white', (x * .085, .88, .755), seg=7), shiny(k, .022, 'black', (x * .085, .88, .785), seg=6), k.put(cyl(.055, .06, .34, 7), 'any', (x * .20, 0, .30), color='#5a4a52'), k.put(cyl(.055, .06, .34, 7), 'any', (x * .20, 0, -.30), color='#5a4a52')) for x in (-1, 1)]; k.put(blob((.12, .12, .10), .14, seed, 8, 5), 'any', (0, .70, -.60), color=c)
def hay(k, r=.55, w=.9, loc=(0, 0, 0), ry=0): q = cyl(r, r, w, 20, .05); k.put(q, 'any', np.add(loc, (0, r, -w / 2)), (90, 0, 0), color='#f2c75c', c2='#d9a23c', pat='twist', uv=q.uv * (14, 6), gloss=0.) if not ry else None; ry and k.push(loc, ry) and (k.put(q, 'any', (0, r, -w / 2), (90, 0, 0), color='#f2c75c', c2='#d9a23c', pat='twist', uv=q.uv * (14, 6), gloss=0.), k.pop())
def kite(k, loc, s=.7, c='#ff4d42', c2='#ffd23e', rz=20, tail=1.6, seed=0, line=None, pat='check'):
    """하늘에 뜬 마름모 연과 꼬리"""
    with k.push(loc, R=rot(-24, 0, rz)):
        P_ = np.array([(0, .62), (.46, .08), (0, -.70), (-.46, .08)]) * s; v = np.r_[np.c_[P_, np.zeros(4)], [[0, .08 * s, .12 * s]]]; t = np.array([(1, 0, 4), (2, 1, 4), (3, 2, 4), (0, 3, 4)]); k.put(Prim(np.r_[v, v], np.r_[t, t[:, ::-1] + 5], np.r_[np.repeat([[0, .5, .85]], 5, 0), np.repeat([[0, .5, -.85]], 5, 0)]), 'any', color=c, c2=c2, pat=pat, map='front', rep=(1.09 / s, 1.0 / s), off=(0, -.08), sway=.35, gloss=.05); rod(k, (0, .62 * s, .02), (0, -.70 * s, .02), .014, 'woodd', 4); T_ = [(.10 * np.sin(i * .9 + seed) * i * .5, -.70 * s - tail * i / 8, .03 * i) for i in range(9)]; k.put(tube(T_, .012, 3, False), 'white', sway=np.repeat(np.linspace(.35, .8, 9), 4)); [k.put(ball((.10, .045, .02), 6, 4), 'any', T_[i], (0, 0, 40 * (-1) ** i), color=[c, c2][i % 2], sway=.35 + .05 * i) for i in (2, 4, 6, 8)]
def pinwheel(k, h=1.6, r=.42, cols=('#ff4d42', '#ffd23e', '#12b8ae', '#ff7cb0'), speed=2.6, loc=(0, 0, 0), ry=0):
    with k.push(loc, ry):
        k.put(cyl(.028, .022, h, 7), 'white'); k.spin((0, h, .06), (0, 0, 1), speed) if len(k.spins) < 8 else None
        with k.push((0, h, .06)):
            for i in range(4):
                with k.push(R=rot(0, 0, i * 90)): v = np.array([(0, 0, .02), (r, 0, 0), (r * .92, r * .52, .10), (r * .30, r * .62, .05)]); t = np.array([(0, 1, 2), (0, 2, 3)]); n = np.repeat([[0, .25, .97]], 4, 0); k.put(Prim(np.r_[v, v], np.r_[t, t[:, ::-1] + 4], np.r_[n, -n]), 'any', color=cols[i], gloss=.3)
            shiny(k, .055, 'gold', (0, 0, .07), seg=8)
        k.unspin()
def windsock(k, h=4.2, c='#ff6a2c'):
    post(k, h, .05, 'white', 'gold'); f = lambda u, v: (lambda a, r: (.12 + 1.7 * v, h - .18 - .30 * v * v + r * np.sin(a) + .05 * np.sin(v * 7), r * np.cos(a)))(u * TAU, .24 - .12 * v); q = sheet(f, 11, 8, True); k.put(q, 'cloth', color=c, c2='#fff6e4', pat='stripe', uv=q.uv[:, ::-1] * (3, 1), sway=q.uv[:, 1] * .9)
def picnic(k, c='#ff4d42', who=2, seed=0):
    q = quad((-1.1, .03, .95), (1.1, .03, .95), (1.1, .03, -.95), (-1.1, .03, -.95), 3, 3); k.put(q, 'any', color=c, c2='#fff6e4', pat='check', uv=q.uv * (5, 4.4), gloss=0.)
    with k.push((.30, .03, -.25), 24): q = rbox((.62, .30, .42), .06); k.put(q, 'weave', (0, .15, 0), map='box', rep=(22, 22)); k.put(tube([(0, .28 + .26 * np.sin(a), .20 * np.cos(a)) for a in np.linspace(0, np.pi, 8)], .022, 5), 'woodd'); f = lambda u, v: (-.18 + .40 * u, .31 + .02 * np.sin(u * 9), .24 - .30 * v); q = sheet(f, 5, 3, True); k.put(q, 'cloth', color='#ffd23e', c2='#ffffff', pat='check', uv=q.uv * (3, 3), sway=0)
    s = k.small; k.small = 1; k.put(cyl(.20, .21, .02, 14, .005), 'white', (-.42, .05, .20)); k.put(plate([(0, .13), (-.13, -.08), (.13, -.08)], .07, .01), 'any', (-.42, .10, .20), (-90, 0, 20), color='#ffe7b0', c2='#52c648', pat='stripe', map='front', rep=(0, 9)); shiny(k, .075, 'red', (-.12, .10, .46), seg=9); shiny(k, .07, 'orange', (.04, .10, .52), seg=9); k.put(cyl(.05, .06, .15, 9, .01), 'any', (-.75, .04, -.12), color='#ff8f22', gloss=.6); k.small = s
    for i in range(who): animal(k, seed * 13 + i * 9, ((-.85, .02, -.45), (.80, .02, .42), (-.2, .02, -.75))[i], (40, -60, 0)[i], .84, 'sit', item=['cup', '', 'ice'][i % 3])
def milkcan(k, s=1., loc=(0, 0, 0)): q = lathe([(0, 0), (.17, 0), (.19, .03), (.19, .36), (.12, .48), (.12, .56), (.15, .58), (.15, .62), (0, .64)], 14); k.put(q, 'any', loc, sc=s, color='#e8eef2', gloss=.8); k.put(torus(.195, .012, 14, 4), 'metal', np.add(loc, (0, .20 * s, 0)), sc=s)
def flowercart(k, seed=0):
    box(k, (1.7, .42, .85), (0, .62, 0), 'woodh', .04, color='#4cb0e8', c2='#3a9ad4')
    for x in (-.55, .55): k.put(torus(.34, .045, 20, 6), 'woodd', (x, .36, .48), (90, 0, 0)); [rod(k, (x - .33 * np.cos(a), .36 - .33 * np.sin(a), .48), (x + .33 * np.cos(a), .36 + .33 * np.sin(a), .48), .02, 'wood', 4) for a in (0, .785, 1.57, 2.36)]; shiny(k, .07, 'gold', (x, .36, .52), seg=8)
    rod(k, (.85, .66, .28), (1.55, .52, .28), .03, 'woodd'); rod(k, (.85, .66, -.28), (1.55, .52, -.28), .03, 'woodd'); q = sheet(lambda u, v: ((u - .5) * 1.55, .84 + .16 * np.sin(u * np.pi) ** .5 * np.sin(v * np.pi) ** .5, (.5 - v) * .74), 5, 4); k.put(q, 'hedge'); s = k.small; g = R_(seed); [tulip(k, ['#ff4d5e', '#ffd23e', '#ff8fc0', '#ffffff', '#ff8f22'][i % 5], (-.68 + .17 * (i % 9), .84, -.22 + .22 * (i // 9)), g.uniform(.22, .34), 1.3) for i in range(27)]
# ── 물놀이 공원 ──
def tubeslide(k, P_, r=.62, c='#ffb81f', c2='#ff8f22', n=40, open_=False):
    P_ = smooth(P_, n)
    if open_: a = np.linspace(-.15 * np.pi, -.85 * np.pi - .0, 9); sh = np.r_[np.c_[np.cos(a), np.sin(a)], np.c_[.88 * np.cos(a[::-1]), .88 * np.sin(a[::-1])]]; q = tube(P_, r, 6, False, np.r_[sh, sh[:1]]); k.put(q, 'any', color=c, gloss=.7); f = tube(P_ + (0, -.70 * r, 0), r * .55, 6, False, np.array([(-1, .02), (0, .0), (1, .02)])); k.put(f, 'flow', gloss=.8)
    else: q = tube(P_, r, 14, False); k.put(q, 'any', color=c, c2=c2, pat='stripe', uv=np.c_[q.uv[:, 1] * .55, q.uv[:, 0]], gloss=.75); q2 = tube(P_, r * .90, 14, False); k.put(Prim(q2[0], q2[1][:, ::-1], -q2[2]), 'any', color=lin(c) * .55, gloss=.2); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P_, axis=0), axis=1))]; [k.put(tube([P_[j] - d * .06, P_[j] + d * .06], r * 1.10, 14, False), 'white', gloss=.5) for j in range(0, len(P_), max(1, len(P_) // 9)) for d in [(P_[min(j + 1, len(P_) - 1)] - P_[max(j - 1, 0)]) / np.linalg.norm(P_[min(j + 1, len(P_) - 1)] - P_[max(j - 1, 0)])]]
def slidetower(k, seed=0, h=6.2):
    """층층이 단과 지붕, 빙글 도는 미끄럼 통"""
    cs = ['#ff5a8a', '#ffc928', '#12b8ae', '#8f62f2']
    for x in (-1.15, 1.15):
        for z in (-1.15, 1.15): q = cyl(.13, .13, h + 1.7, 12); k.put(q, 'any', (x, 0, z), color=cs[seed % 4], c2='#ffffff', pat='stripe', uv=np.c_[q.uv[:, 1] * .8 + q.uv[:, 0], q.uv[:, 1]], gloss=.5); shiny(k, .20, 'gold', (x, h + 1.8, z), seg=9)
    for i, y in enumerate((2.1, 4.15, h)): box(k, (2.75, .16, 2.75), (0, y, 0), 'any', .05, color=['#4cc3f5', '#ffc928', '#ff8f22'][i], c2='#ffffff', pat='tile', map='top', rep=(2, 2)); [box(k, (2.5, .09, .08), (0, y + .85, z), 'white', .03) for z in (-1.15, 1.15)]; [box(k, (.08, .09, 2.5), (x, y + .85, 0), 'white', .03) for x in (-1.15, 1.15)]; [k.put(cyl(.03, .03, .80, 5), 'white', (x, y + .05, 1.15)) for x in np.linspace(-.9, .9, 6)]; [k.put(cyl(.03, .03, .80, 5), 'white', (1.15, y + .05, x)) for x in np.linspace(-.9, .9, 6)]
    hip(k, 2.7, 2.7, 1.5, h + 1.75, cs[(seed + 1) % 4], lin(cs[(seed + 1) % 4]) * .85, 'scale', .30, z0=1.35); shiny(k, .18, 'gold', (0, h + 3.4, 0)); P_ = [(1.0, h + .8, .6)] + [(1.7 + 1.35 * np.cos(a), h + .55 - (h - .9) * i / 15, 2.55 + 1.35 * np.sin(a)) for i, a in enumerate(np.linspace(-2.4, 7.4, 16))] + [(2.2, .50, 5.0)]
    tubeslide(k, P_, .56, cs[(seed + 2) % 4], lin(cs[(seed + 2) % 4]) * .4 + .6, 46); [k.put(cyl(.08, .08, y, 8), 'white', (1.7, 0, 2.55)) for y in (h - .3,)]
    animal(k, 700 + seed, (-.5, 2.18, .9), 0, .92, 'stand', item='flag'); animal(k, 704 + seed, (.5, 4.24, .9), 10, .92, 'stand', item='ring'); animal(k, 709 + seed, (-.45, h + .08, .9), -10, .92, 'stand'); s = k.small
def mushroom(k, h=2.5, r=1.35, c='#ff5a8a', c2='#ffffff', water=True):
    q = lathe([(.30, 0), (.18, .3), (.16, h * .7), (.26, h)], 14); k.put(q, 'any', color='#fff3dc', c2='#ffe0b8', pat='stripe', uv=q.uv * (5, 1), gloss=.3); q = lathe([(0, .0), (r * .95, -.05), (r * 1.02, .05), (r * .94, .32), (r * .62, .66), (0, .82)], 26, 60); k.put(q, 'any', (0, h, 0), color=c, c2=c2, pat='dots', uv=q.uv * (13, 3.2), gloss=.6)
    if water: f = lambda u, v: ((r * 1.0 + .10 * v) * np.sin(u * TAU), h - (h - .06) * v, (r * 1.0 + .10 * v) * np.cos(u * TAU)); q = sheet(f, 19, 5, True); w = np.isin(np.arange(18) % 3, (0, 1)); tr = q[1]; col_ = np.tile(np.repeat(np.arange(18), 2), 1); keep_ = np.concatenate([np.tile(np.repeat(w, 2), 4)] * 2); k.put(Prim(q[0], tr[keep_], q[2], q.uv), 'flow', uv=q.uv * (2.4, 1.2), gloss=.6)
    k.put(cyl(r * 1.35, r * 1.35, .06, 26, .02), 'any', (0, 0, 0), color='#4cc3f5', c2='#8fe0ff', pat='wave', map='top', rep=(3, 3), gloss=.8) if water else None
def bucket(k, c='#ff8f22', h=4.0):
    for x in (-1.0, 1.0): k.put(cyl(.12, .11, h, 10), 'any', (x, 0, 0), color='#12b8ae', gloss=.5); shiny(k, .19, 'gold', (x, h + .1, 0), seg=9)
    rod(k, (-1.0, h - .3, 0), (1.0, h - .3, 0), .06, 'white')
    with k.push((0, h - .35, 0), R=rot(-38, 0, 0)): q = lathe([(0, -.95), (.52, -.95), (.62, -.90), (.82, .30), (.86, .32), (.86, .42), (.76, .42), (.60, -.75), (0, -.75)], 22); k.put(q, 'any', color=c, c2='#ffc928', pat='stripe', uv=np.c_[q.uv[:, 1] * 1.6, q.uv[:, 0]], gloss=.6); k.put(cyl(.70, .70, .03, 20, .005), 'sea', (0, .18, 0), color='#6fdcff')
    f = lambda u, v: ((u - .5) * (1.0 + .5 * v), h - .30 - (h - .35) * v ** 1.6, .62 + .85 * v ** .7 + .14 * np.sin(u * np.pi)); q = sheet(f, 7, 9, True); k.put(q, 'flow', uv=q.uv * (1.5, 2.2), gloss=.7); k.put(blob((1.1, .22, .7), .3, 4, 14, 6), 'any', (0, .10, 1.5), color='#f4fdff', gloss=.3)
def bigduck(k, s=1., hat='#ff4d42'):
    with k.push(sc=s): k.put(ball((1.25, .95, 1.5), 24, 14), 'any', (0, .82, 0), color='#ffd23e', gloss=.65); shiny(k, .92, 'any', (0, 2.15, .62), seg=24, color='#ffd23e', gloss=.65); k.put(ball((.44, .15, .38), 14, 8), 'orange', (0, 1.98, 1.52), gloss=.5); k.put(ball((.40, .10, .32), 14, 7), 'any', (0, 1.86, 1.46), color='#e8720e', gloss=.5); [(shiny(k, (.12, .16, .08), 'black', (x * .36, 2.38, 1.40), seg=11), shiny(k, .045, 'white', (x * .36 + .04, 2.45, 1.475), seg=7), k.put(ball((.17, .10, .04), 9, 5), 'any', (x * .60, 2.02, 1.32), (0, x * 26, 0), color='#ff9a6a'), k.put(ball((.40, .44, .92), 14, 9), 'any', (x * 1.10, .95, -.16), (0, 0, -16 * x), color='#ffb81f', gloss=.6)) for x in (-1, 1)]; k.put(ball((.34, .34, .5), 12, 7), 'any', (0, 1.35, -1.40), (44, 0, 0), color='#ffd23e', gloss=.65); q = lathe([(.66, 0), (.64, .22), (.50, .52), (.22, .70), (0, .74)], 22, 80); k.put(q, 'any', (0, 2.72, .50), (-12, 0, 0), color=hat, c2='#fffaf0', pat='stripe', uv=q.uv * (8, 1), gloss=.5) if hat else None; shiny(k, .14, 'white', (0, 3.44, .36), seg=9) if hat else None
def flamingo(k, s=1.):
    with k.push(sc=s): ringb(k, '#ff7cb0', '#ff9ec6', .72, .26, (0, .28, 0), n=6); k.put(tube(smooth([(0, .35, .72), (0, .85, 1.0), (0, 1.45, .86), (0, 1.85, .98), (0, 1.88, 1.22)], 15), np.linspace(.18, .13, 15), 10), 'any', color='#ff7cb0', gloss=.6); shiny(k, (.17, .17, .20), 'any', (0, 1.88, 1.20), seg=12, color='#ff7cb0'); k.put(tube([(0, 1.86, 1.34), (0, 1.80, 1.50), (0, 1.66, 1.54)], [.09, .075, .03], 8), 'black', gloss=.5); [shiny(k, .03, 'black', (x * .14, 1.94, 1.26), seg=6) for x in (-1, 1)]; [k.put(ball((.10, .20, .34), 9, 6), 'any', (x * .72, .55, -.15), (18, 0, -26 * x), color='#ff9ec6', gloss=.5) for x in (-1, 1)]; k.put(blob((.24, .26, .18), .2, 3, 9, 6), 'any', (0, .62, -.80), color='#ff9ec6')
def castle(k, c='#ff9ec6', c2='#ffffff', roof='#8f62f2', w=5.2):
    """물놀이 성: 둥근 탑과 성벽, 물이 흐르는 미끄럼"""
    def turret(x, z, r, h, rc):
        q = cyl(r, r * .96, h, 18, .03); k.put(q, 'any', (x, 0, z), color=c, c2=lin(c) * .86, pat='brick', uv=q.uv * (TAU * r * 2.2, 2.2), gloss=.15); k.put(cyl(r * 1.16, r * 1.16, .34, 18, .05), 'white', (x, h, z)); [box(k, (.20, .26, .16), (x + r * 1.06 * np.sin(a), h + .44, z + r * 1.06 * np.cos(a)), 'white', .03, (0, np.degrees(a), 0)) for a in np.arange(8) / 8 * TAU]; q = lathe([(r * 1.02, 0), (r * .60, r * 1.0), (0, r * 2.3)], 18, 60); k.put(q, 'any', (x, h + .34, z), color=rc, c2=lin(rc) * .8, pat='scale', uv=q.uv * (14, 5), gloss=.2); shiny(k, .10, 'gold', (x, h + .40 + r * 2.3, z), seg=8); f = lambda u, v: (x + .03 + .55 * u, h + 1.02 + r * 2.3 - .30 * v - .05 * np.sin(u * 4), z + .06 * np.sin(u * 6)); rod(k, (x, h + .4 + r * 2.2, z), (x, h + 1.06 + r * 2.3, z), .018, 'gold', 5); q = sheet(f, 6, 3, True); k.put(q, 'cloth', color='#ffd23e', sway=q.uv[:, 0] * .8); windowb(k, r * .62, r * .95, (x, h * .62, z + r * .92), 'white', bars=False)
    turret(-w / 2, 0, .85, 4.4, roof); turret(w / 2, 0, .85, 4.4, roof); turret(0, -1.3, 1.15, 5.8, '#4cc3f5'); q = rbox((w - 1.2, 3.0, 1.0), .05); k.put(q, 'any', (0, 1.5, -.1), color=c, c2=lin(c) * .86, pat='brick', map='box', rep=(2.2, 2.2), gloss=.15); [box(k, (.36, .34, 1.06), (x, 3.16, -.1), 'white', .04) for x in np.linspace(-w / 2 + 1.1, w / 2 - 1.1, 6)]
    for x in (-1.15, 1.15): tubeslide(k, [(x, 3.0, .2), (x, 2.7, .8), (x, 1.5, 1.9), (x, .55, 2.9), (x, .40, 3.7)], .50, ['#ffc928', '#12b8ae'][x > 0], n=16, open_=True)
    k.put(plate(arch(.95, 1.5), .10, .02, False), 'any', (0, 0, .44), color='#6a3a8a'); k.put(plate(arch(1.2, 1.66), .08, .03, False), 'white', (0, 0, .40))
def sprayarch(k, r=1.3, cols=('#ff5a8a', '#ffc928', '#12b8ae'), d=.9):
    for i, c in enumerate(cols): q = tube([(r * np.cos(a), r * 1.25 * np.sin(a), -d * i) for a in np.linspace(0, np.pi, 17)], .09, 9); k.put(q, 'any', color=c, c2='#ffffff', pat='stripe', uv=np.c_[q.uv[:, 1] * 1.4, q.uv[:, 0]], gloss=.6); s = k.small; k.small = 1; [k.put(tube([(r * np.cos(a) * .95, r * 1.25 * np.sin(a) * .95, -d * i), (r * np.cos(a) * .72, r * 1.25 * np.sin(a) * .55, -d * i + .1), (r * np.cos(a) * .55, .1, -d * i + .15)], [.014, .022, .03], 3, False), 'flow', gloss=.4) for a in (.6, 1.1, 1.57, 2.04, 2.54)]; k.small = s
# ── 노을 바닷가 ──
def torch(k, h=1.9, lit=True, loc=(0, 0, 0)):
    with k.push(loc): q = cyl(.05, .06, h, 8); k.put(q, 'any', color='#c98a4a', c2='#a86c34', pat='rail', uv=q.uv * (1, 3)); q = lathe([(0, 0), (.08, 0), (.15, .26), (.13, .30), (0, .28)], 10); k.put(q, 'weave', (0, h - .04, 0), uv=q.uv * (10, 10)); q = lathe([(.10, 0), (.13, .10), (.09, .26), (.03, .42), (0, .50)], 9, 80); k.put(q, 'any', (0, h + .22, 0), color='#ffb03a', pat='flame', uv=q.uv * (1, 2), sway=.5); lit and k.lamp((0, h + .45, 0), '#ffa03c', 1.7, 1.4)
def thatch(k, r=2.2, h=1.7, y=2.6, loc=(0, 0, 0), n=3, sq=1.):
    with k.push(loc):
        for i in range(n): r0, r1 = r * (1 - i / n * .82), r * (1 - (i + 1) / n * .82) * .78; y0, y1 = y + h * i / n * .92, y + h * (i + 1) / n; q = lathe([(r0, -.10), (r0 * 1.02, 0), (r1, y1 - y0 + .05)], 22, 60); g = np.random.default_rng(i); v = q[0].copy(); m = v[:, 1] < .02; v[m, 1] += .07 * np.sin(np.arctan2(v[m, 0], v[m, 2]) * 11 + i); v[:, 2] *= sq; k.put(Prim(v, q[1], q[2], q.uv), 'any', (0, y0, 0), color='#e8bf72', c2='#c4924a', pat='bark', uv=q.uv * (7, .7), gloss=0.)
def surfhut(k, lit='#ffb45a'):
    w, d = 3.9, 2.6; box(k, (w + .5, .18, d + .7), (0, .10, -d / 2 + .1), 'wood', .04)
    for x in (-w / 2, w / 2):
        for z in (0, -d): q = cyl(.11, .10, 2.75, 9); k.put(q, 'any', (x, .1, z), color='#c98a4a', c2='#a86c34', pat='rail', uv=q.uv * (1, 3))
    box(k, (w, 2.5, .10), (0, 1.35, -d), 'any', .02, color='#d9a860', c2='#b98440', pat='rail', map='boxh' if False else 'box', rep=(5, 5)); box(k, (w - .1, .95, .12), (0, .62, -.02), 'any', .02, color='#d9a860', c2='#b98440', pat='rail', map='box', rep=(5, 5)); box(k, (w + .3, .12, .60), (0, 1.13, .0), 'woodh', .03); thatch(k, 2.95, 1.9, 2.62, (0, 0, -d / 2), 3, .82); signb(k, 'surf', 2.9, (0, 2.52, 1.05), 0, 'woodd', .10, lamp=lit); animal(k, 655, (-.5, .15, -.8), 0, 1.0, 'stand', item='glass'); animal(k, 0, (.7, .15, -.9), -10, 0.) if False else None
    [surfboard(k_, *c) for k_, c in ()]; L = [('#ffc928', '#ff5a42'), ('#12b8ae', '#fff6e4'), ('#ff7cb0', '#8f62f2'), ('#4cc3f5', '#ffc928')]
    for i, c in enumerate(L):
        with k.push((w / 2 + .45 + .02 * i, .0, .15 - i * .62), 66, R=None): surfboard(k, c[0], c[1], 2.2 - .1 * (i % 2), 'line' if i % 2 == 0 else 'stripe')
    for i, x in enumerate((-1.3, .1, 1.35)): k.put(ball((.16, .18, .16), 10, 7), 'brown', (x, 1.33, .05)); k.put(tube([(x + .03, 1.45, .05), (x + .08, 1.70, .08)], .014, 4), 'any', color=GAY[i]); shiny(k, .04, 'white', (x - .05, 1.5, .10), seg=5)
    k.lamp((0, 2.2, -.5), lit, .4, 1.2); k.put(ball(.11, 9, 6), 'lit', (0, 2.25, -.5), color=lit)
def campfire(k, lit=True):
    for i in range(9): a = i / 9 * TAU; rock(k.push((.62 * np.cos(a), 0, .62 * np.sin(a))), .17, i); k.pop()
    for i in range(5): a = i / 5 * TAU; q = tube([(.42 * np.cos(a), .04, .42 * np.sin(a)), (.03 * np.cos(a), .52, .03 * np.sin(a))], .065, 7); k.put(q, 'any', color='#8a5a34', c2='#5e3a20', pat='bark', uv=q.uv * (1, 3))
    for i, (r, h, x, z) in enumerate(((.26, .95, 0, 0), (.17, .66, .16, .06), (.16, .60, -.15, .04))): q = lathe([(r * .7, 0), (r, h * .22), (r * .7, h * .55), (r * .25, h * .86), (0, h)], 9, 80); k.put(q, 'any', (x, .14, z), color='#ffb03a', pat='flame', uv=q.uv * (1, 1 / h), sway=.5)
    lit and k.lamp((0, .7, 0), '#ff9a3c', 2.2, 2.2)
def logseat(k, w=1.3): q = tube([(-w / 2, .20, 0), (w / 2, .20, 0)], .20, 11); k.put(q, 'any', color='#a8744a', c2='#7d5031', pat='bark', uv=q.uv * (1, 2)); [k.put(cyl(.19, .19, .02, 12, .005), 'any', (s * (w / 2 + .0), .20, 0), (0, 0, 90 * s), color='#e8c48a', c2='#c4935a', pat='wave', map='top', rep=(0, 8)) for s in (-1, 1)]
def rowboat(k, c='#4cc3f5', c2='#fff6e4', L=3.0, sail=None):
    def hull(s):
        def f(u, v): a = (u - .5) * 2; w = .62 * (1 - abs(a) ** 2.6) ** .8 * s; return (a * L / 2, (.16 * a * a + .08) + (.52 - .04) * v + .18 * abs(a) ** 3 * v, np.sin((u - .5) * 0 + v * np.pi * .5) * w if False else w * (.45 + .55 * v ** .5) * np.cos(0))
        return f
    for s in (1, -1): q = sheet(hull(s), 15, 5, True); k.put(q, 'any', color=c, c2=c2, pat='stripe', uv=q.uv[:, ::-1] * (1.4, 0) + (.12, 0), gloss=.3)
    f = lambda u, v: ((u - .5) * 2 * L / 2 * .93, .22 + .14 * ((u - .5) * 2) ** 2, (v - .5) * 1.1 * (1 - abs((u - .5) * 2) ** 2.6) ** .8); q = sheet(f, 11, 4); k.put(q, 'wood', **{}); [box(k, (.26, .05, 1.10 if abs(x) < .5 else .9), (x, .44, 0), 'woodh', .02) for x in (-.75, .15, .95)]
    if sail: post(k, 2.9, .04, 'woodd', 'gold', (.1, .2, 0)); f = lambda u, v: (.16 + 1.15 * u * (1 - v), .75 + 2.15 * v, .22 * np.sin(np.pi * u) * (1 - v)); q = sheet(f, 7, 8, True); k.put(q, 'cloth', color=sail[0], c2=sail[1], pat='stripe', uv=q.uv[:, ::-1] * (4, 1), sway=.1)
def sandcastle(k, s=1.):
    with k.push(sc=s):
        T_ = [(-.48, .48, .22, .62), (.48, .48, .22, .62), (-.48, -.48, .22, .62), (.48, -.48, .22, .62), (0, 0, .34, 1.02)]; box(k, (1.1, .40, 1.1), (0, .20, 0), 'sand', .06)
        for i, (x, z, r, h) in enumerate(T_): k.put(cyl(r, r * .88, h, 14, .03), 'sand', (x, 0, z)); [box(k, (.09, .10, .08), (x + r * .74 * np.cos(a), h + .04, z + r * .74 * np.sin(a)), 'sand', .01, (0, -np.degrees(a), 0)) for a in np.arange(6) / 6 * TAU]
        rod(k, (0, 1.0, 0), (0, 1.55, 0), .012, 'woodd', 4); q = sheet(lambda u, v: (.32 * u, 1.54 - .22 * v * (1 - u * .6) - .06 * u, .03 * np.sin(u * 5)), 4, 3, True); k.put(q, 'cloth', color='#ff4d42', sway=.4); k.put(cyl(.15, .20, .30, 12, .01), 'any', (1.0, .02, .35), (0, 0, 14), color='#4cc3f5', gloss=.6); rod(k, (.85, .05, .75), (1.2, .30, .95), .02, 'red')
def hammock(k, L=2.6, c='#ff7cb0', c2='#ffe04a', h=1.5): f = lambda u, v: ((u - .5) * L * .8, h - .75 * np.sin(np.pi * (.12 + .76 * u)) + .16 * abs(v - .5) * 2, (v - .5) * .95 * np.sin(np.pi * (.10 + .8 * u))); q = sheet(f, 11, 5, True); k.put(q, 'cloth', color=c, c2=c2, pat='stripe', uv=q.uv * (5, 1), sway=.12); [rope(k, (s * L * .4, h - .30, z), (s * L * .62, h + .15, 0), .03, .014) for s in (-1, 1) for z in (-.16, 0, .16)]
def beachhut(k, a='#ff5a4a', b='#fff6e4', roof='#4cc3f5', seed=0): 
    for x in (-.75, .75): [k.put(cyl(.07, .07, .62, 7), 'woodd', (x, 0, z)) for z in (0, -1.5)]
    with k.push((0, .55, 0)): cabin(k, a, b, 1.8, 2.3, 1.7, seed); box(k, (2.0, .10, .8), (0, .06, .34), 'wood', .02)
    for i in range(3): box(k, (.8, .07, .26), (0, .42 - .15 * i, .86 + .24 * i), 'woodh', .02)
def coconut(k): pass
def shell(k, s=.2, c='#ffc4d8', loc=(0, 0, 0), ry=0):
    with k.push(loc, ry, s): f = lambda u, v: (lambda a, r: (r * np.sin(a), .30 * np.sin(np.pi * v) + .10 * abs(np.sin(u * 5 * np.pi)) * v, -r * np.cos(a) + .4))((u - .5) * 2.4, v); q = sheet(f, 16, 5, True); k.put(q, 'any', color=c, c2='#fff6ea', pat='stripe', uv=q.uv * (5, 1), gloss=.5)
def starfish(k, s=.2, c='#ff8f4a', loc=(0, 0, 0)): a = np.arange(10) * TAU / 10; r = np.where(np.arange(10) % 2 == 0, 1., .42) * s; v = np.r_[np.c_[r * np.cos(a), 0 * a, r * np.sin(a)], [[0, .32 * s, 0]]]; t = np.array([(10, (i + 1) % 10, i) for i in range(10)]); k.put(Prim(v, t, norms(v, t)), 'any', loc, color=c, gloss=.3)
