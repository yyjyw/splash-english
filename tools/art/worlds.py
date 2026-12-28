# 세계 토막: 한쪽 물가 40 m 씩. x 는 물길 가운데에서 바깥쪽, z 는 0 → -40
import numpy as np
from kit import *
from props import *
from props2 import *
HALF = 2.65
def ground(k, x0, x1, mat, y=.10, dx=.5, dz=.5, y1=None, z0=0, z1=-40, wavy=0.):
    y1 = y if y1 is None else y1; nu, nv = max(2, int((x1 - x0) / dx) + 1), int((z0 - z1) / dz) + 1; f = lambda u, v: (x0 + (x1 - x0) * u, y + (y1 - y) * u ** 1.4 + wavy * np.sin(v * TAU * 3 + u * 5) * np.sin(u * np.pi), z0 + (z1 - z0) * v); v, t, n = sheet(f, nu, nv); s = n[:, 1].mean() > 0; k.put((v, t if s else t[:, ::-1], n if s else -n), mat)
def edge(k): k.put(rbox((.46, .30, 40), .08, 3, (1, 1, 60)), 'coping', (HALF + .21, .03, -20)); ground(k, HALF + .45, HALF + .95, 'teal2', .10, .25, .34)
def face(k, x, z, ry=-90, **o): return k.push((x, .10, z), ry, **o)
def sitter(k, x, z, seed): critter(k, seed, (x - .02, .13, z), -90, .86, None, sit=True)
def yard(k, g, flip):
    edge(k); ground(k, HALF + .95, 9.6, 'deck'); ground(k, 9.6, 26, 'grass', .08, 1.2, 1.2)
    with face(k, 9.7, -11): school(k, 13., 1, flip)
    with face(k, 10.2, -30): house(k, 7., 3.4, 3.8, 'coral' if g > 0 else 'lilac', 'roof2', 3)
    with face(k, 9.3, -22.2): locker(k, 4.4, 1)
    for i, z in enumerate((-4.6, -17.6)):
        with face(k, 8.9, z): bench(k, 'orange' if i else 'teal')
    for i, (x, z) in enumerate(((8.8, -8.7), (8.8, -13.3), (8.9, -26), (8.9, -34), (4.0, -19.5))):
        with face(k, x, z): pot(k, GAY[(i * 3 + 1) % 6], i, .42 if i < 4 else .34)
    for i, (x, z, h, l) in enumerate(((5.0, -1.5, 6.6, 1.5), (5.3, -20.6, 7.4, 1.7), (4.8, -37.6, 6.2, 1.4))): 
        with k.push((x, .1, z)): palm(k, h, l, i + 3, 180 + 20 * i - 15)
    with face(k, 4.1, -29.5, -60): guardchair(k, 'red' if g > 0 else 'orange')
    with face(k, 6.2, -34.8, -50): boards(k, 2)
    for z in (-9., -26.): 
        with k.push((3.75, .1, z)): lamp(k)
    bunting(k, (3.75, 3.5, -9), (9.4, 4.6, -9), .5, 11); bunting(k, (3.75, 3.5, -9), (3.75, 3.5, -26), .9, 26, 1); bunting(k, (3.75, 3.5, -26), (9.6, 3.6, -26), .5, 11, 3)
    for i, (x, z, a) in enumerate(((6.6, -6, -70), (7.1, -14.5, -100), (5.4, -24.6, -60), (7.4, -31.5, -90), (6.8, -32.2, 0))): critter(k, 20 + i * 5 + (g > 0) * 3, (x, .1, z), a, .95)
    for i, z in enumerate((-5.2, -12.6, -13.6, -32.6)): sitter(k, 3.0, z, 40 + i * 3 + (g > 0))
    with k.push((4.6, .1, -5.6)): ballb(k, .30)
    for i, (x, z) in enumerate(((17, -3), (20, -20), (18, -26), (22, -36), (17.5, -38))):
        with k.push((x, 0, z)): tree(k, 4.6, 'leaf' if i % 2 else 'leaf2', i, 1.9)
def beach(k, g, flip):
    edge(k); ground(k, HALF + .95, 6.4, 'plank', .10); ground(k, 6.4, 17.5, 'sand', .06, .6, .6, -.55, wavy=.05); ground(k, 17.0, 70, 'sea', -.42, 6, 4)
    k.put(rbox((.16, .22, 40), .04, 1, (1, 1, 50)), 'plank2', (6.4, .06, -20))
    for i, (x, z, a, b) in enumerate(((9.2, -4.5, 'red', 'white'), (12.6, -9.5, 'yellow', 'white'), (8.8, -16, 'teal', 'white'), (12.4, -24.5, 'pink', 'white'), (8.9, -30.5, 'orange', 'white'), (12.8, -36, 'sky', 'white'))):
        with k.push((x, -.1, z), i * 40): parasol(k, a, b, 2.5, 1.5, 9)
        with k.push((x - .9, -.06, z + .5), -112 + i * 7): lounger(k, a, GAY[(i + 3) % 6])
        if i % 2 == 0:
            with k.push((x + 1.1, -.10, z + .5), -80): lounger(k, a)
    for i, (x, z, h, l) in enumerate(((5.6, -7.6, 7.2, 2.0), (5.8, -20, 6.4, 1.9), (7.4, -21.2, 7.8, 1.2), (5.5, -34.4, 7.6, 2.1), (14.8, -15.5, 6.8, 1.2), (15.2, -31, 6.2, 1.4))):
        with k.push((x, 0, z)): palm(k, h, l, i + 9, 180 + 25 * (i % 3) - 25)
    for i, z in enumerate((-11.6, -12.3, -13.0)):
        with k.push((7.2, .0, z), -70, R=rot(-6, -70, 5 - 5 * i)): surfboard(k, ['yellow', 'sky', 'pink'][i], ['red', 'white', 'yellow'][i], 2.2 + .2 * (i % 2))
    with k.push((4.4, .1, -26.5)): ballb(k, .34)
    with k.push((10.4, -.05, -20.5)): ballb(k, .40)
    with k.push((9.8, -.05, -26.8)): [k.put(cyl(.34 - .0 * i, .26, .40, 12, .04), 'sand', (.62 * np.cos(i * 2.1), 0, .62 * np.sin(i * 2.1))) for i in range(3)]; k.put(cyl(.40, .30, .72, 12, .04), 'sand'); k.put(lathe([(.30, 0), (0, .36)], 10), 'orange', (0, .72, 0))
    for i, (x, z, a) in enumerate(((8.2, -26.2, 30), (11.0, -27.2, -40), (10.6, -6.6, -90), (7.6, -8.2, -60), (4.6, -15.4, -70), (4.9, -38, -60), (10.9, -21.5, 180))): critter(k, 61 + i * 7 + (g > 0) * 2, (x, .0 if x > 6.4 else .1, z), a, .95)
    for i, z in enumerate((-2.6, -9.6, -22.4, -23.4, -30.6)): sitter(k, 3.0, z, 90 + i * 5 + (g > 0))
    with k.push((4.2, .1, -18.2)): ring(k, 'red', 'white', .46, .15, loc=(0, .15, 0)); ring(k, 'yellow', 'white', .46, .15, loc=(.05, .44, 0)); ring(k, 'teal', 'white', .46, .15, loc=(-.03, .73, .04))
    with k.push((22, -.55, -13), -50): duck(k, 2.0)
    for i, (x, z, r) in enumerate(((16.2, -3.6, .8), (16.9, -4.8, .55), (16.8, -26.5, .9), (17.4, -27.8, .6))): 
        with k.push((x, -.5, z)): rock(k, r, i)
def garden(k, g, flip):
    edge(k); ground(k, HALF + .95, 5.6, 'deck2'); ground(k, 5.6, 26, 'grass', .10, .8, .8)
    k.put(rbox((.30, .26, 40), .07, 2, (1, 1, 50)), 'white', (5.7, .12, -20)); gg = R_(5 + (g > 0))
    for i, z in enumerate(np.arange(-.8, -40, -1.35)):
        for j in range(2): bush(k.push((6.45 + .75 * j + gg.uniform(-.1, .1), .02, z + gg.uniform(-.2, .2))), gg.uniform(.42, .58), 'hedge' if (i + j) % 2 else 'hedge2', i * 2 + j); k.pop()
        for j in range(3):
            with k.push((6.02 + gg.uniform(-.08, .12), .1, z + (j - 1) * .42 + gg.uniform(-.1, .1))): flower(k, ['pink', 'white', 'red', 'yellow', 'purple'][(i // 3 + j) % 5], gg.uniform(.30, .52), 1.35)
    for i, (x, z, kd) in enumerate(((9.3, -7.5, 0), (9.3, -20, 1), (9.3, -33, 0))): 
        with k.push((x, .1, z), -125): topiary(k, kd, i)
    for i, (x, z) in enumerate(((11.8, -1.5), (13.4, -8.4), (11.6, -13.8), (14.5, -18.6), (12.2, -26.4), (14.2, -31.5), (11.8, -38.6), (18.6, -4), (19.5, -14), (19.2, -24), (19.8, -36))):
        with k.push((x, .05, z)): tree(k, 4.2 + (i % 3) * .5, ['leaf', 'blossom', 'leaf2'][i % 3], i + 30, 1.75)
    with k.push((4.55, .1, -13.8)): fountain(k) if False else None
    for i, z in enumerate((-4.4, -17., -30.)):
        with face(k, 4.95, z): bench(k, ['pink', 'yellow', 'teal'][i])
    for z in (-10.6, -23.6, -36.6):
        with k.push((3.75, .1, z)): lamp(k, 3.2)
    for i, z in enumerate((-10.6, -23.6)): bunting(k, (3.75, 3.3, z), (3.75, 3.3, z - 13), .8, 20, i * 2)
    for i, (x, z, a) in enumerate(((4.9, -4.8, -90), (4.6, -14.4, -60), (4.8, -16.7, -90), (4.8, -26.6, -40), (4.9, -29.8, -95), (4.4, -35, -70))): critter(k, 130 + i * 7 + (g > 0) * 3, (x, .1 + (.42 if i in (0, 2, 4) else 0), z), a, .95)
    for i, z in enumerate((-7.6, -20.2, -21.2, -33.5)): sitter(k, 3.0, z, 170 + i * 5 + (g > 0))
def slides(k, g, flip):
    edge(k); ground(k, HALF + .95, 12.5, 'deck2'); ground(k, 12.5, 26, 'grass', .08, 1.2, 1.2)
    with k.push((8.6, .1, -8.6), -30): slidetower(k, 'yellow', 'red', 5.4)
    with k.push((9.6, .1, -29), 10): slidetower(k, 'pink' if g > 0 else 'sky', 'purple' if g > 0 else 'orange', 6.4)
    with k.push((6.4, .02, -18.4), -65): duck(k, 1.55)
    with k.push((5.9, .05, -36.4), -60): flamingo(k, 1.35)
    k.put(cyl(3.0, 3.0, .10, 34, .03), 'coping', (8.6, .08, -8.6)); k.put(cyl(2.8, 2.8, .10, 34, .02), 'glass', (8.6, .12, -8.6), gloss=.6, color='#38c9ea'); k.put(cyl(3.0, 3.0, .10, 34, .03), 'coping', (9.6, .08, -29)); k.put(cyl(2.8, 2.8, .10, 34, .02), 'glass', (9.6, .12, -29), gloss=.6, color='#38c9ea')
    for i, (z, c) in enumerate(((-2.6, 'red'), (-14.6, 'teal'), (-23.6, 'orange'), (-39, 'purple'))):
        with k.push((4.1, .1, z)): flag(k, 4.8, c, 'white', i)
    for i, (x, z) in enumerate(((4.3, -21.4), (4.5, -32.4))):
        with k.push((x, .1, z)): [ring(k, GAY[(i * 3 + j) % 6], 'white', .46, .15, loc=(.04 * (j % 2), .15 + .29 * j, 0)) for j in range(4)]
    for i, (x, z, a) in enumerate(((5.2, -12.4, -70), (4.9, -13.2, -100), (5.4, -25, -60), (6.0, -25.6, -95), (4.6, -37.4, -80), (7.4, -22.4, -20))): critter(k, 210 + i * 7 + (g > 0) * 3, (x, .1, z), a, .95)
    for i, z in enumerate((-5.6, -6.6, -16.4, -27.4, -34.6)): sitter(k, 3.0, z, 240 + i * 5 + (g > 0))
    with k.push((8.6, 5.52, -8.6)): critter(k, 300, (0, 0, .4), -40, .85, True)
    with k.push((9.6, 6.52, -29)): critter(k, 317, (0, 0, .4), -40, .85, True)
    for i, (x, z) in enumerate(((14.5, -2), (16, -17), (15, -21), (17, -38), (20, -9), (20, -30))):
        with k.push((x, .05, z)): tree(k, 4.8, 'leaf2' if i % 2 else 'leaf', i + 50, 1.9)
def snacks(k, g, flip):
    edge(k); ground(k, HALF + .95, 11.6, 'deck'); ground(k, 11.6, 26, 'grass', .08, 1.2, 1.2); o = (0, 1, 2, 3) if g > 0 else (2, 3, 0, 1); cs = [('pink', 'white'), ('red', 'yellow'), ('orange', 'white'), ('green', 'white')]
    for i, z in enumerate((-5.4, -15.2, -25., -34.8)):
        with face(k, 7.9, z, -62): stall(k, o[i], *cs[o[i]], flip)
    for i, (x, z) in enumerate(((4.7, -10.4), (4.7, -20.2), (4.7, -30.))):
        with k.push((x, .1, z)): k.put(cyl(.07, .05, .72, 8), 'white'); k.put(cyl(.62, .62, .07, 20, .03), GAY[i + 2], (0, .72, 0)); k.push((0, 0, 0)); parasol(k, GAY[(i * 2 + 1) % 6], 'white', 2.7, 1.35, 5); k.pop(); [k.put(cyl(.20, .22, .46, 12, .05), GAY[(i + j) % 6], (.85 * np.cos(j * 2.1 + .5), 0, .85 * np.sin(j * 2.1 + .5))) for j in range(3)]
        for j in range(2): critter(k, 330 + i * 9 + j * 4 + (g > 0), (x + .85 * np.cos(j * 2.1 + .5), .42, z + .85 * np.sin(j * 2.1 + .5)), -60 - 130 * j, .85)
    for i, z in enumerate((-1.2, -13., -23., -38.6)):
        with k.push((3.85, .1, z)): lamp(k, 3.6)
    for i, (a, b) in enumerate(((-1.2, -13.), (-13., -23.), (-23., -38.6))): k.put(tube([(3.85, 3.7 - 2.6 * t * (1 - t), a + (b - a) * t) for t in np.linspace(0, 1, 14)], .015, 4, False), 'dark'); [k.put(ball(.085, 7, 5), 'glow', (3.85, 3.62 - 2.6 * t * (1 - t), a + (b - a) * t), sway=0) for t in np.linspace(.07, .93, 12)]
    for i, (x, z, a) in enumerate(((6.2, -5.6, 100), (6.4, -14.2, 80), (5.9, -16., 110), (6.3, -25., 90), (6.2, -34.2, 95), (5.6, -36., 60))): critter(k, 370 + i * 7 + (g > 0) * 3, (x, .1, z), a, .95)
    for i, z in enumerate((-7.4, -17.6, -27.6, -28.6)): sitter(k, 3.0, z, 400 + i * 5 + (g > 0))
    for i, (x, z) in enumerate(((13.4, -.6), (13.6, -10.4), (13.4, -20.4), (13.6, -30.2), (18, -5), (19, -15), (18, -25), (19, -36))):
        with k.push((x, .05, z)): tree(k, 5.4, ['leaf', 'leaf2', 'blossom'][i % 3], i + 70, 2.0)
def stadium(k, g, flip):
    edge(k); ground(k, HALF + .95, 27, 'deck', .10, .6, .6)
    with face(k, 6.6, -9.9): bleachers(k, 17., 5, 3 + (g > 0), 'sky')
    with face(k, 6.6, -29.9): bleachers(k, 17., 5, 8 + (g > 0), 'teal')
    for i, z in enumerate((-.4, -19.9, -39.4)):
        with k.push((5.0, .1, z)): flag(k, 7.0, ['red', 'yellow', 'purple'][i], 'white', i)
        with k.push((11.8, .1, z)): k.put(cyl(.20, .16, 9.0, 10), 'white'); k.put(rbox((.5, 1.5, 2.6), .12), 'dark', (-.3, 9.2, 0), (0, 0, 12)); [k.put(ball((.10, .30, .30), 9, 6), 'glow', (-.62, 9.2 + .36 * a, .85 * b), (0, 0, 12), sway=0) for a in (-1, 1) for b in (-1, 0, 1)]
    for i, z in enumerate(np.arange(-1.6, -40, -2.4)): k.put(rbox((.14, .72, 2.2), .05, 1, (1, 2, 4)), GAY[i % 6], (5.35, .46, z)); [k.put(ball((.03, .11, .11), 8, 5), 'white', (5.27, .48, z + q)) for q in (-.6, 0, .6)]
CHUNKS = dict(yard=yard, beach=beach, garden=garden, slides=slides, snacks=snacks, stadium=stadium)
CROSS = dict(gate=lambda k: archsign(k), tubearch=lambda k: tubearch(k), bridge=lambda k: bridge(k), slidecross=lambda k: slidecross(k))
def side(name, g):
    k = Kit(); k.push(sc=(g, 1, 1)); CHUNKS[name](k, g, g < 0); return k.done()
def cross(name): k = Kit(); CROSS[name](k); return k.done()
