# 하늘 배경: 뭉게구름·섬·등대·열기구와 그것이 비치는 먼바다를 Cycles 로 찍어 180도짜리 띠 그림으로(두 번 이어 붙여 한 바퀴)
# 그림의 세로는 눈높이에서 위아래로 Y0~Y1(방향의 y). 게임의 하늘 셰이더(src/world/pool.js)와 같은 값을 쓴다
import numpy as np, bpy, math, sys, os
import studio
from kit import *
from props import *
from props2 import *
from PIL import Image
Y0, Y1 = -.10, .56
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/tex/')
M('cloud', '#ffffff', .77); M('hill', '#6fcf62', 0.); M('hill2', '#4fb56a', 0.); M('hill3', '#8ad86a', 0.); M('beachs', '#ffe6ae', 0.); M('snow', '#ffffff', 0.); M('mount', '#8fa7d8', 0.); M('foam', '#f6fffd', 0.); M('lagoon', '#6fe6d8', 0.)
def puff(k, balls, s, seed, tris=9000):
    """공들을 부드럽게 녹여 붙이고, 겉에 작은 뭉치를 더해 몽실몽실하게"""
    from sdf import Clay, mesh
    g = np.random.default_rng(seed); c = Clay(); B = [(np.array(p, float), r) for p, r in balls]
    for p, r in B: c.ball(tuple(p), r, k=r * .30)
    for p, r in B:
        for _ in range(6):                                  # 반쯤 묻힌 큼직한 뭉치: 작은 뭉치를 많이 붙이면 구멍이 숭숭 뚫린 것처럼 보인다
            d = g.normal(size=3); d[1] = abs(d[1]) * 1.1 + .12; d[2] = abs(d[2]) * .8; d /= np.linalg.norm(d); q = p + d * r * .68
            if min((np.linalg.norm(q - o) - e) / e for o, e in B if e != r or np.any(o != p)) > -.50: c.ball(tuple(q), r * g.uniform(.44, .60), k=r * .15)
    lo = np.min([p - r * 1.35 for p, r in B], 0); hi = np.max([p + r * 1.4 for p, r in B], 0); v, t, n = mesh(c, lo, hi, h=(hi - lo).max() / 95, tris=tris); k.put((v * s, t, n), 'cloud')
def cloud(k, s, seed):
    g = np.random.default_rng(seed); n = 7; B = []
    for i in range(n): t = (i / (n - 1) - .5) * 2; r = .60 * (1 - abs(t) ** 1.7) + .25; r *= g.uniform(.85, 1.12); B.append(((t * 1.95, r * .50, g.uniform(-.2, .2)), r))
    for i in range(3): r = g.uniform(.46, .66); B.append(((g.uniform(-.75, .75), g.uniform(.72, 1.05), g.uniform(-.2, .25)), r))
    puff(k, B, s, seed)
def tower(k, s, seed):
    """수평선에서 솟아오른 커다란 뭉게구름"""
    g = np.random.default_rng(seed); B = []; lean = g.uniform(-.25, .25)
    for y, w, r in ((0, 2.5, .70), (.55, 1.95, .74), (1.12, 1.30, .72), (1.62, .72, .64), (2.0, .30, .50)):
        n = max(2, int(round(w * 2.4)) + 1)
        for i in range(n): t = 0 if n == 1 else (i / (n - 1) - .5) * 2; B.append((((t * w + g.uniform(-.10, .10) + lean * y), y + g.uniform(-.10, .14), g.uniform(-.2, .3)), r * g.uniform(.80, 1.12) * (1 - .2 * abs(t))))
    puff(k, B, s, seed, 14000)
def shore(k, w, d, foam=.55):
    """물가: 옅은 옥빛 얕은 물과 하얀 물거품 테"""
    k.put(ball((w + foam * 6, .03, d + foam * 6), 48, 5), 'lagoon', (0, -.01, 0)); k.put(ball((w + foam, .06, d + foam), 48, 5), 'foam', (0, -.01, 0))
def island(k, w, h, seed, palms=4, houses=0):
    g = np.random.default_rng(seed); shore(k, w * 1.09, w * .60); k.put(ball((w * 1.12, .55, w * .62), 40, 8), 'beachs', (0, -.12, 0))
    for i in range(4): a = g.uniform(-.62, .62) if i else 0; q = 1. if i == 0 else g.uniform(.45, .7); k.put(blob((w * .62 * q, h * q, w * .44 * q), .07, seed + i, 26, 14), ['hill', 'hill2', 'hill3'][i % 3], (a * w, .1, g.uniform(-.1, .15) * w))
    for i in range(palms): x = g.uniform(-.95, .95) * w; k.push((x, .25 + h * .55 * max(0, 1 - abs(x / w)) ** 1.2, w * .42)); palm(k, g.uniform(3.6, 5.2), g.uniform(-1, 1), i + seed); k.pop()
    for i in range(houses): x = (-.55 + 1.1 * i / max(1, houses - 1)) * w; k.push((x, .35 + h * .30 * max(0, 1 - abs(x / w)), w * .60), sc=.8); house(k, 4.2, 3.0 + (i % 2) * 1.6, 3., ['coral', 'sky', 'cream', 'lilac', 'mint'][i % 5], ['roof', 'roof2'][i % 2], i); k.pop()
def balloon(k, a, b, s=1.):
    n = 16
    for i in range(n): v, t, m = lathe([(.0, 4.3), (.9, 4.15), (1.65, 3.5), (1.9, 2.6), (1.6, 1.7), (.95, .85), (.42, .3)], 3, 80, TAU / n); k.put((v, t, m), a if i % 2 else b, r=(0, 360 / n * i, 0), sc=s)
    k.put(rbox((.62, .46, .62), .08), 'plank2', (0, -.65 * s, 0), sc=s); [k.put(tube([(x * .28, -.45, z * .28), (x * .36, .32, z * .36)], .02, 4, False), 'brown', sc=s) for x in (1, -1) for z in (1, -1)]
def boat(k, c, s=1.): k.put(ball((2.0 * s, .05, .8 * s), 24, 5), 'foam', (0, .1, 0)); k.put(plate([(-1.6, .5), (1.8, .62), (1.2, -.15), (-1.2, -.15)], .9, .12), 'white', (0, .2, 0), sc=s); k.put(cyl(.05, .04, 3.6, 6), 'plank2', (0, .5 * s, 0), sc=s); k.put(sheet(lambda u, v: (.10 + 1.7 * u * (1 - v), .9 + 2.9 * v, .25 * np.sin(u * 3) * (1 - v)), 6, 6, True), c, sc=s); k.put(sheet(lambda u, v: (-.10 - 1.1 * u * (1 - v), .9 + 2.4 * v, .2 * np.sin(u * 3) * (1 - v)), 6, 6, True), 'white', sc=s)
def lighthouse(k): [k.put(cyl(1.0 - .11 * i, .89 - .11 * i, 1.7, 22, .02), 'red' if i % 2 else 'white', (0, 1.7 * i, 0)) for i in range(5)]; k.put(cyl(.85, .85, .25, 20), 'white', (0, 8.5, 0)); k.put(cyl(.42, .42, 1.0, 14), 'yellow', (0, 8.7, 0)); k.put(lathe([(.72, 0), (.4, .5), (0, .75)], 16), 'red', (0, 9.7, 0))
def at(k, deg, dist, y=0.): a = math.radians(deg); k.push((dist * math.sin(a), y, -dist * math.cos(a)), -deg); return k
def ss_(a, y): t = np.clip((y - a) / 1.6 + .5, 0, 1); return t * t * (3 - 2 * t)
def scene():
    k = Kit()
    for d, r, y, s, sd in ((-80, 120, 34, 10, 1), (-46, 130, 52, 11, 2), (-24, 125, 33, 8, 3), (-6, 135, 58, 11, 4), (17, 125, 38, 9, 6), (38, 130, 60, 11, 7), (64, 120, 44, 10, 8), (86, 130, 60, 9, 9)): at(k, d, r, y); cloud(k, s, sd); k.pop()
    for d, r, w, h, sd, p, q in ((-70, 95, 15, 7, 1, 5, 0), (-33, 110, 22, 9, 2, 5, 5), (5, 118, 19, 6, 3, 6, 3), (31, 95, 13, 5, 4, 6, 3), (68, 105, 21, 8, 5, 5, 4)): at(k, d, r); island(k, w, h, sd, p, q); k.pop()
    at(k, 5, 190); v, t, n = lathe([(44, 0), (30, 9), (19, 20), (10, 33), (4.5, 41), (3.2, 42), (0, 41)], 44, 80); a = np.arctan2(v[:, 0], v[:, 2]); w = 1 + .07 * np.sin(a * 7 + v[:, 1] * .1) + .04 * np.sin(a * 13); v = v * np.c_[w, np.ones(len(w)), w]; sn = ss_(29 + 3.4 * np.sin(a * 5) + 2.2 * np.sin(a * 11), v[:, 1]); k.put((v, t, norms(v, t)), 'mount', color=MATS['mount'][0] * (1 - sn[:, None]) + sn[:, None] * np.ones(3)); k.pop()
    for d, r, s, sd in ((-86, 235, 24, 21), (-62, 250, 29, 22), (-37, 240, 21, 23), (-17, 255, 25, 24), (27, 250, 28, 25), (50, 240, 20, 26), (73, 250, 30, 27)): at(k, d, r, -8); tower(k, s, sd); k.pop()
    at(k, -70 + 7, 90); k.push((0, 1.2, 0)); lighthouse(k); k.pop(); k.pop()
    for d, r, y, a, b, s in ((-17, 70, 21, 'red', 'yellow', 1.5), (22, 80, 30, 'teal', 'white', 1.6), (51, 85, 17, 'orange', 'purple', 1.4), (-58, 80, 28, 'pink', 'sky', 1.5)): at(k, d, r, y); balloon(k, a, b, s); k.pop()
    for d, r, c in ((-49, 60, 'orange'), (-20, 75, 'red'), (17, 62, 'yellow'), (47, 70, 'teal'), (84, 64, 'pink'), (-86, 66, 'yellow')): at(k, d, r, -.1); boat(k, c); k.pop()
    return k.done()
def sea():
    """먼바다: 잔물결이 있는 거울 같은 물. 섬과 구름이 아래로 길게 비친다"""
    m = studio.mat('sea', .10, color=(.02, .34, .44), emit=.42); t = m.node_tree; b = t.nodes['Principled BSDF']; b.inputs['Emission Color'].default_value = (.03, .46, .58, 1); g = t.nodes.new('ShaderNodeNewGeometry'); f = None
    for sc, st in ((.55, .10), (1.9, .05)):
        mp = t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (sc, sc, sc); n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1.; n.inputs['Detail'].default_value = 2.; u = t.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = 1.; u.inputs['Distance'].default_value = st
        t.links.new(g.outputs['Position'], mp.inputs['Vector']); t.links.new(mp.outputs['Vector'], n.inputs['Vector']); t.links.new(n.outputs[0], u.inputs['Height'])
        if f: t.links.new(f.outputs['Normal'], u.inputs['Normal'])
        f = u
    t.links.new(f.outputs['Normal'], b.inputs['Normal']); e = 3000.; studio.add('sea', [(-e, 0, -e), (e, 0, -e), (e, 0, e), (-e, 0, e)], [(0, 2, 1), (0, 3, 2)], None, None, m)
if __name__ == '__main__':
    W, spp = int(os.environ.get('W', 2048)), int(os.environ.get('SPP', 24)); lat0, lat1 = -6.2, 35.5; H = int(W * (lat1 - lat0) / 180); s = studio.reset(W, H, spp, (.36, .50, .74), 1., True); s.view_settings.view_transform = 'Raw'; s.render.image_settings.file_format = 'OPEN_EXR'; s.render.image_settings.color_depth = '16'; s.cycles.max_bounces = 4
    V, T, N, C, G, L, S_ = scene(); cl = np.abs(G[T[:, 0]] - .77) < 1e-6; m = studio.mat('m', .9); studio.add('o', V, T[~cl], N, C, m); mc = studio.mat('mc', 1.); b = mc.node_tree.nodes['Principled BSDF']; b.inputs['Emission Color'].default_value = (.60, .74, .98, 1); b.inputs['Emission Strength'].default_value = .30; studio.add('c', V, T[cl], N, C, mc); sea(); print(len(T), '삼각형'); l = studio.sun((0, 0, 0), 3.5, 3, (1, .90, .74)); from mathutils import Vector; l.rotation_euler = Vector(studio.Y2Z @ np.array([-.42, .80, .30])).to_track_quat('Z', 'Y').to_euler()
    c = studio.cam((0, 0, 1.2), (0, 10, 1.2)); c.data.type = 'PANO'; q = c.data; q.panorama_type = 'EQUIRECTANGULAR'; q.latitude_min, q.latitude_max, q.longitude_min, q.longitude_max = [math.radians(a) for a in (lat0, lat1, -90, 90)]; q.clip_end = 5000; p = 'sky.exr'; studio.shot(p)
    im = bpy.data.images.load(p); a = np.zeros(im.size[0] * im.size[1] * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(im.size[1], im.size[0], 4)              # 아래 줄부터
    n = int(os.environ.get('H', 640)); y = (np.arange(n) + .5) / n * (Y1 - Y0) + Y0; lat = np.degrees(np.arcsin(y)); r = np.clip((lat - lat0) / (lat1 - lat0) * a.shape[0] - .5, 0, a.shape[0] - 1.001); i = r.astype(int); f = (r - i)[:, None, None]; b = a[i] * (1 - f) + a[i + 1] * f; b = b[::-1]; al = np.clip(b[..., 3:], 0, 1); rgb = b[..., :3] / np.maximum(al, 1e-3); e = np.clip(rgb / 1.6, 0, 1) ** (1 / 2.2); Image.fromarray((np.concatenate([e, al], 2) * 255 + .5).astype(np.uint8)).save(OUT + 'skysea.webp', quality=82, method=6, alpha_quality=80, exact=False); print(os.path.getsize(OUT + 'skysea.webp') // 1024, 'KB', e.shape)
