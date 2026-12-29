# 지도에 쓰는 입체 표지(메달판·숫자·자물쇠·별·왕관) → assets/world/marks.bin, 떠다니는 구름 넷 → assets/tex/puff.webp
import sys, os, json, struct, tempfile, numpy as np
from kit import *
import things, clouds as CL
import make_world as W
HERE = os.path.dirname(os.path.abspath(__file__))
def soft(v, t, deg=46):
    """이웃한 면이 deg 도보다 덜 꺾였으면 이어진 듯 매끈한 법선으로. 점을 새로 묶어 돌려준다"""
    v = np.asarray(v, float); _, w = np.unique(np.round(v, 5), axis=0, return_inverse=True); w = w.ravel(); f = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); ok = np.linalg.norm(f, axis=1) > 2e-7; t, f = t[ok], f[ok]; u = f / np.linalg.norm(f, axis=1, keepdims=True); C = {}
    for i, q in enumerate(w[t]): [C.setdefault(a, []).append(i) for a in q]
    V, N = [], []
    for i, q in enumerate(t):
        for a in q: L = np.array(C[w[a]]); m = u[L] @ u[i] > np.cos(np.radians(deg)); n = f[L[m]].sum(0); V.append(v[a]); N.append(n / np.linalg.norm(n))
    K, i, inv = np.unique(np.round(np.c_[V, N], 4), axis=0, return_index=True, return_inverse=True); T = inv.ravel().reshape(-1, 3); T = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2])]; _, j = np.unique(np.sort(T, 1), axis=0, return_index=True); return np.array(V)[i], T[np.sort(j)], np.array(N)[i]
def glyph(s, depth=.16, bevel=.030, off=0., res=4, font='LilitaOne-Regular'):
    """모서리가 둥근 두툼한 글자. off 만큼 바깥으로 넓힌다"""
    import bpy; c = bpy.data.curves.new('g', 'FONT'); c.body = s; c.font = bpy.data.fonts.load(os.path.join(os.environ.get('SPLASH_FONTS', 'fonts'), font + '.ttf'), check_existing=True); c.extrude = depth / 2 - bevel; c.bevel_depth = bevel; c.bevel_resolution = 1; c.resolution_u = res; c.offset = off - bevel; c.align_x = 'CENTER'; c.align_y = 'CENTER'; o = bpy.data.objects.new('g', c); bpy.context.scene.collection.objects.link(o); e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); m = e.to_mesh(); m.calc_loop_triangles(); nv, nl, nt = len(m.vertices), len(m.loops), len(m.loop_triangles); v = np.zeros(nv * 3); m.vertices.foreach_get('co', v); L = np.zeros(nl, np.int32); m.loops.foreach_get('vertex_index', L); t = np.zeros(nt * 3, np.int32); m.loop_triangles.foreach_get('loops', t); e.to_mesh_clear(); bpy.context.scene.collection.objects.unlink(o); v = v.reshape(-1, 3); t = L[t].reshape(-1, 3); n = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); t = t[n[:, 2] > -.9 * np.linalg.norm(n, axis=1)]; return soft(v, t)
M('cream', '#fffdf6', .5); M('ink2', '#1b3a6b', .35); M('plain', '#ffffff', .55); M('starg', '#ffcf2e', .5)
def digit(k, s):
    """흰 숫자 뒤에 짙은 테두리 판을 받친다"""
    v, t, n = glyph(s, .10, .02, .075, 3); lo, hi = v.min(0), v.max(0); c = (lo + hi) / 2; k.put((v - c * (1, 1, 0), t, n), 'ink2', (0, 0, .02)); v, t, n = glyph(s, .20, .045, .0, 4); k.put((v - c * (1, 1, 0), t, n), 'cream', (0, 0, .10))
def rim(k): k.put(lathe([(.70, .02), (.735, .085), (.79, .125), (.86, .125), (.915, .085), (.94, .0), (.915, -.09), (.84, -.14), (0, -.14)][::-1], 60, 60), 'plain', (0, 0, 0), (90, 0, 0))
def face(k): k.put(lathe([(0, .105), (.30, .098), (.55, .070), (.70, .030), (.745, .0)][::-1], 56, 80), 'plain', (0, 0, 0), (90, 0, 0))
def fat(r, R=.42, n=5, j=.5): a = np.arange(n * 2) / (n * 2) * TAU + np.pi / 2; q = np.where(np.arange(n * 2) % 2, R * j, R); return np.c_[q * np.cos(a), q * np.sin(a)]
def star5(k):
    """모서리가 둥근 통통한 별"""
    P = fat(.42, .46, 5, .54); m = 6; Q = []                                                          # 꼭짓점을 둥글린다
    for i in range(10): p, a, b = P[i], P[i - 1], P[(i + 1) % 10]; w = .30 if i % 2 == 0 else .22; A_, B_ = p + (a - p) * w, p + (b - p) * w; Q += [(1 - u) ** 2 * A_ + 2 * u * (1 - u) * p + u * u * B_ for u in np.linspace(0, 1, m)]
    Q = np.array(Q); n = len(Q); L = [(1.0, -.05), (1.0, .03), (.93, .085), (.72, .125), (.38, .150)]; V = np.concatenate([np.c_[Q * s, np.full(n, z)] for s, z in L] + [[[0, 0, .158]]]); t = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + i) for j in range(4) for i in range(n)] + [(j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(4) for i in range(n)] + [(4 * n + i, 4 * n + (i + 1) % n, 5 * n) for i in range(n)]; k.put(soft(V, np.array(t), 50), 'starg')
def lock(k):
    k.put(rbox((.62, .50, .24), .07), 'cream', (0, -.12, .10)); k.put(tube(smooth([(-.19, .08, .10), (-.19, .30, .10), (-.13, .43, .10), (0, .48, .10), (.13, .43, .10), (.19, .30, .10), (.19, .08, .10)], 19), .062, 12), 'steel'); k.put(cyl(.085, .085, .06, 18, .02), 'ink2', (0, -.07, .20), (90, 0, 0)); k.put(rbox((.075, .17, .05), .02), 'ink2', (0, -.17, .225))
M('steel', '#c9d6e6', .8)
def crown(k):
    a = np.linspace(0, TAU, 41); r = .34; f = lambda u, v: ((r + .07 * v) * np.sin(u * TAU), .30 * v * (.62 + .38 * abs(np.cos(u * TAU * 2.5))) + .0, (r + .07 * v) * np.cos(u * TAU)); q = sheet(f, 61, 5, True); k.put(q, 'gold'); k.put(torus(r, .05, 40, 9), 'gold', (0, .02, 0)); [k.put(ball(.055, 12, 8), 'gold', ((r + .07) * np.sin(b), .33, (r + .07) * np.cos(b))) for b in np.arange(5) / 5 * TAU]; [k.put(ball((.045, .045, .03), 10, 6), ['red', 'sky', 'pink', 'teal', 'red'][i], ((r + .045) * np.sin(b), .10, (r + .045) * np.cos(b)), (0, np.degrees(b), 0)) for i, b in enumerate(np.arange(5) / 5 * TAU)]
def puff(k): [k.put(blob((q, q * .82, q), .05, i, 16, 10, 2.2), 'plain', p) for i, (p, q) in enumerate((((0, .16, 0), .34), ((.30, .08, .05), .24), ((-.28, .09, .06), .26), ((.06, .06, .24), .25), ((-.05, .30, -.05), .22)))]
def balloon(k, a, b, c):
    """열기구: 통통한 줄무늬 주머니와 바구니"""
    n = 16; pr = smooth([(.02, 3.15), (.62, 3.05), (1.18, 2.55), (1.36, 1.85), (1.16, 1.10), (.68, .42), (.34, .10)], 15)[::-1]
    for i in range(n): v, t, m = lathe([(x * (1 + .0), y) for x, y in pr], 3, 80, TAU / n); k.put((v * (1, 1, 1), t, m), (a, b, a, c)[i % 4], r=(0, 360 / n * i, 0))
    k.put(torus(.34, .05, 24, 8), c, (0, .09, 0)); k.put(rbox((.52, .40, .52), .08), 'wick', (0, -.72, 0)); k.put(rbox((.60, .09, .60), .04), 'wick2', (0, -.50, 0)); [k.put(tube([(x * .24, -.50, z * .24), (x * .27, .12, z * .27)], .016, 5, False), 'wick2') for x in (1, -1) for z in (1, -1)]
import things2
T_ = dict(ball0=lambda k: balloon(k, 'red', 'plain', 'yellow'), ball1=lambda k: balloon(k, 'sky', 'plain', 'pink'), mrim=rim, mface=face, mstar=star5, mlock=lock, mcrown=crown, mpuff=puff, nq=lambda k: digit(k, '?'), **{f'n{i}': (lambda k, i=i: digit(k, str(i))) for i in range(10)})
def marks():
    out, ix, D = [], [], {}
    for n, f in T_.items(): k = Kit(); f(k); D[n] = k.done()                                         # 모양을 먼저 다 만들고 나서 굽는다
    for n, (V, T, N, C, G, L, S) in D.items():
        sun, sky = W.bake(V, T, N, C, int(os.environ.get('SPP', 32))); p = tempfile.mktemp(); r = W.pack(p, V, T, N, C, G, L * 0, S, np.ones_like(sky), np.clip(sky + .06, 0, 1.2)); b = open(p, 'rb').read(); os.remove(p); out.append(b); ix.append([n, len(b)]); print(n, r, end=' ', flush=True)
    h = json.dumps(ix).encode(); open(W.OUT + 'marks.bin', 'wb').write(struct.pack('<I', len(h)) + h + b''.join(out)); print('\n모두', (len(h) + sum(map(len, out))) // 1024, 'KB')
def puffs(w=640, h=400):
    """비스듬히 위에서 내려다본 뭉게구름 넷(투명한 바탕)"""
    from PIL import Image; V = CL.noise(); sun = np.array((-.62, .66, .30)); sun /= np.linalg.norm(sun); out = np.zeros((h * 2, w * 2, 4)); g = lambda s: np.random.default_rng(s); eye = 8.4; ds = 10.; mid = -np.sin(np.arctan2(eye - .8, ds)); wd = .245
    for i, (B, s) in enumerate(((CL.heap(g(3), 2.0, 1.7, 12), .86), (CL.heap(g(8), 2.2, 1.3, 13), .80), (CL.heap(g(21), 1.4, 2.0, 10), .96), (CL.heap(g(34), 2.4, 1.5, 14), .76))):
        B = CL.place(B, 0, ds, 0., s, .95); img, al = np.zeros((h, w, 3)), np.zeros((h, w)); r = wd * h / w / .77; CL.march(w, h, -wd, wd, mid - r * .60, mid + r * .60, B, float(s), 0., V, sun, np.array((1.36, 1.24, 1.04)), np.array((.34, .50, .86)), np.array((.26, .40, .72)), 15., .12, .72, -.15, .22, img, al, eye); a = np.clip(al, 0, 1)[..., None]; c = np.where(a > 1e-3, img / np.maximum(a, 1e-3), 1.); q = np.percentile(c[al > .9] @ (.3, .59, .11), (5, 50, 95)); print('구름', i, q.round(2)); k = np.clip((c / q[2]), 0, 1.4); c = k * (1 + k * .10) / (1 + k * .16); c = np.clip(c * 1.02, 0, 1) ** 1.25; out[i // 2 * h:(i // 2 + 1) * h, i % 2 * w:(i % 2 + 1) * w] = np.concatenate([np.clip(c, 0, 1) ** (1 / 2.2), a], 2)
    Image.fromarray((out * 255 + .5).astype(np.uint8)).save(os.path.join(HERE, '../../assets/tex/puff.webp'), quality=84, alpha_quality=88, method=6)
if __name__ == '__main__': A = sys.argv[1:] or ['marks', 'puffs']; 'marks' in A and marks(); 'puffs' in A and puffs()
