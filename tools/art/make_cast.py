# 등장인물을 게임용 파일로: assets/cast/이름.glb + 이름.webp
import sys, os, time, numpy as np
from PIL import Image
from sdf import *
from cast import *
from glb import GLB
from bake import unwrap, texture
OUT = os.environ.get('CAST_OUT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/cast/'); os.makedirs(OUT, exist_ok=True)
SOFT = dict(ear=.022, tail=.045, hand=.035, fore=.04, foot=.03, shin=.045, leg=.055, arm=.05, head=.05, neck=.06, chest=.07, hips=.07)
def soft(b): return next((v for k, v in SOFT.items() if b.startswith(k)), .05)
def weights(h, p, jid):
    """가까운 덩어리의 뼈에 붙인다. 왼쪽 뼈는 왼쪽 살만 움직인다"""
    idx = [i for i, q in enumerate(h.clay.P) if q[1] == 0]; D = h.clay.each(p, idx); bs = sorted({h.clay.bone[i] for i in idx}); E = np.stack([D[:, [j for j, i in enumerate(idx) if h.clay.bone[i] == b]].min(1) for b in bs], 1)
    lim = np.array([soft(b) for b in bs]); near = E.argmin(1); m = E.min(1)[:, None]; r = np.minimum(lim[None], lim[near][:, None]); W = np.clip(1 - (E - m) / r, 0, 1) ** 2
    for j, b in enumerate(bs):
        side = 1 if 'L' in b else -1 if 'R' in b else 0
        if side: W[:, j] *= ss(-.012, .012, p[:, 0] * side)
    W = np.maximum(W, 1e-9 * (E == m)); o = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, o, 1); w /= w.sum(1, keepdims=True); ids = np.array([jid[b] for b in bs]); return ids[o] * (w > 0), w
def rigid(n, j): J = np.zeros((n, 4), int); J[:, 0] = j; W = np.zeros((n, 4)); W[:, 0] = 1; return J, W
def shade(C, ao): return C * (.42 + .58 * ao[:, None]) ** np.array([.65, 1.0, 1.15])
def join(P):
    V, T, N, C, J, W, k = [], [], [], [], [], [], 0
    for v, t, n, c, j, w in P: V.append(v); T.append(np.asarray(t) + k); N.append(n); C.append(c); J.append(j); W.append(w); k += len(v)
    return [np.concatenate(x) for x in (V, T, N, C, J, W)]
def lipline(h, a, frown):
    """입꼬리 선. a 는 -1~1, frown 0 = 웃는 입, 1 = 아래로 휜 입"""
    q = h.lip; b = np.abs(a); smile = q['y'] - .028 + q['up'] * (2 * b - 1) ** 2 * (b > .5) - .004 * np.sin(np.pi * b) - .012 * np.sin(np.pi * np.minimum(1, b * 1.3)); sad = q['y'] - .027 - .040 * b ** 1.8
    return q['half'] * a * (1 - .10 * frown), smile * (1 - frown) + sad * frown
def lips(h, n=33):
    a = np.linspace(-1, 1, n); w = h.lip['w'] * np.sqrt(np.clip(1 - np.abs(a) ** 9, .05, 1)); S = []
    for f in (0., 1.):
        x, y = lipline(h, a, f); dx, dy = np.gradient(x), np.gradient(y); l = np.hypot(dx, dy); nx, ny = -dy / l, dx / l; q = np.concatenate([np.c_[x + nx * w * k, y + ny * w * k, np.full(n, .46)] for k in (1, 0, -1)]); p = h.hp(q)
        for _ in range(60): p[:, 2] -= np.clip(h.clay(p), -.02, .02) * .8
        S.append(p + grad(h.clay, p) * np.r_[np.full(n, .0008), np.full(n, .0040), np.full(n, .0008)][:, None])
    t = np.array([z for r in (0, 1) for i in range(n - 1) for j in [r * n + i] for z in ((j, j + n, j + 1), (j + 1, j + n, j + n + 1))]); return S[0], t, grad(h.clay, S[0]), np.repeat(lin(h.mouth)[None], 3 * n, 0), S[1] - S[0]
def mouth(h, depth=.075):
    """벌린 입: 웃는 선 아래로 열리는 조각. 모핑 0 = 다물기, 1 = 크게 벌리기"""
    nu, nv = 17, 9; U, V = np.meshgrid(np.linspace(-1, 1, nu), np.linspace(0, 1, nv)); a = np.abs(U).ravel(); u, v = U.ravel(), V.ravel()
    shapes = []
    for op, fr in ((.02, 0.), (1., 0.), (1., 1.)):
        x, top = lipline(h, u, fr); q = np.c_[x * (.94 - .06 * op), top - v * depth * op * (1 - .30 * fr) * np.sqrt(np.clip(1 - a ** 2.4, 0, 1)), np.full(len(u), .46)]; p = h.hp(q)
        for _ in range(60): p[:, 2] -= np.clip(h.clay(p), -.02, .02) * .8
        shapes.append(p + grad(h.clay, p) * (.0035 + .002 * op))
    n = grad(h.clay, shapes[1]); C = np.repeat(lin('#7d1b26')[None], len(u), 0); C = over(C, lin('#ff7a86'), ss(1.05, .85, np.hypot(u / .72, (v - 1.02) / .55))); C = over(C, lin('#ffffff'), ss(.17, .13, v) * ss(.78, .70, a)); t = np.array([x for i in range(nv - 1) for j in range(nu - 1) for q in [i * nu + j] for x in ((q, q + nu, q + 1), (q + 1, q + nu, q + nu + 1))]); return shapes[0], t, n, C, shapes[1] - shapes[0], shapes[2] - shapes[1]
def extras(h):
    """인물마다 다른 소품: (모양, 색, 뼈, 상자)"""
    X = []
    if h.name == 'bean':
        for g, b in ((1, 'L'), (-1, 'R')):
            c = Clay(); c.torus((.215 * g, .670, 0), .078, .036, R=rot(0, 0, 90)); c.torus((.262 * g, .670, 0), .074, .034, R=rot(0, 0, 90), k=.012); X.append((c, '#ffcf2e', 'arm' + b, (np.array([.238 * g, .67, 0]) - .16, np.array([.238 * g, .67, 0]) + .16)))
    if h.name in ('ollie', 'flap'):
        k = 1.0 if h.name == 'ollie' else 1.42; y = .665 if h.name == 'ollie' else .70; c = Clay(); c.torus((0, y, .02), .135 * k, .0085, R=rot(24, 0, 0)); zz = .02 + .135 * k * np.cos(np.radians(24)); yy = y - .135 * k * np.sin(np.radians(24)); X.append((c, '#ffffff' if h.name == 'ollie' else '#ff4f45', 'chest', ((-.3, .45, -.3), (.3, .85, .34))))
        c = Clay(); c.cone((-.018, yy - .035, zz + .018), (.018, yy - .035, zz + .018), .030, .030, k=0); c.box((.034, yy - .014, zz + .018), (.036, .010, .013), .006, k=.008); X.append((c, '#ffd23e', 'chest', ((-.12, yy - .12, zz - .08), (.14, yy + .06, zz + .11))))
    if h.name in ('miso', 'max', 'ollie'):
        c = Clay(); e = h.eye['c']
        for g in (1, -1):
            for i, (dy, ty) in enumerate(((.012, .035), (-.012, -.002), (-.034, -.040))): c.cone(h.hp((.10 * g, .925 + dy, .235)), h.hp((.255 * g, .925 + ty, .215)), .0042, .0016, k=0)
        X.append((c, '#ffffff', 'head', (h.hp((-.30, .84, .12)), h.hp((.30, 1.0, .30)))))
    return X
def build(name, res=1024, tris=9500):
    t0 = time.time(); h = CAST[name](); g = GLB(); sk = g.skin(h.B); jid = g.jid
    v, t, n = mesh(h.f, *h.box, h=.0065, tris=tris); vm, idx, uv = unwrap(v, t, n, res); V, N = v[vm], n[vm]
    def col(p, m):
        k = 400000; return np.concatenate([shade(h.paint(p[i:i + k], m[i:i + k]), occlusion(h.f, p[i:i + k], m[i:i + k])) for i in range(0, len(p), k)])
    img = texture(V, idx, N, uv, col, res, 2); Image.fromarray(img[::-1] if False else img).save(OUT + name + '.webp', quality=90, method=6); J, W = weights(h, V, jid); g.put('body', g.mesh('body', V, idx, N, uv=uv, joints=J, weights=W, mat=g.mat('fur')), sk)
    E = [eyeball(h, s) for s in (1, -1)]; k = len(E[0][0]); jw = rigid(2 * k, jid['head']); g.put('eyes', g.mesh('eyes', np.r_[E[0][0], E[1][0]], np.r_[E[0][1], E[1][1] + k], np.r_[E[0][2], E[1][2]], uv=np.r_[E[0][3], E[1][3]], col=np.c_[np.r_[np.ones(k), np.zeros(k)], np.zeros((2 * k, 2))], joints=jw[0], weights=jw[1], mat=g.mat('eye')), sk)
    P = []; tone = lin(h.dark if name == 'max' else h.light if name in ('flap',) else h.fur)
    for s, b in ((1, 'L'), (-1, 'R')):
        for up in (1, 0): a, tr, d, rim = lid(h, s, up); C = np.repeat(tone[None], len(a), 0) * (.95 - .75 * ss(.12, .0, rim) * up)[:, None]; P.append((a, tr, d, C, *rigid(len(a), jid[('lidU' if up else 'lidD') + b])))
    a, tr, d, C, J2, W2 = join(P); g.put('lids', g.mesh('lids', a, tr, d, col=C, joints=J2, weights=W2, mat=g.mat('skin')), sk)
    if name != 'flap': a, tr, d, C, mo, m2 = mouth(h); jw = rigid(len(a), jid['head']); g.put('mouth', g.mesh('mouth', a, tr, d, col=C, joints=jw[0], weights=jw[1], morphs=[mo, m2], mat=g.mat('mouth')), sk); a, tr, d, C, mo = lips(h); jw = rigid(len(a), jid['head']); g.put('smile', g.mesh('smile', a, tr, d, col=C, joints=jw[0], weights=jw[1], morphs=[mo], mat=g.mat('smile')), sk)
    P = []; m0 = h.hp((0, .95, .30)); c = h.nosef(); a, tr, d = mesh(c, m0 - .14, m0 + .14, h=.004, tris=500); P.append((a, tr, d, np.repeat(lin(h.nose)[None], len(a), 0), *rigid(len(a), jid['head'])))
    for f, c, b, (lo, hi) in extras(h): a, tr, d = mesh(f, lo, hi, h=.0035 if c == '#ffffff' and b == 'head' else .005, tris=900); P.append((a, tr, d, np.repeat(lin(c)[None], len(a), 0), *rigid(len(a), jid[b])))
    a, tr, d, C, J2, W2 = join(P); g.put('gloss', g.mesh('gloss', a, tr, d, col=C, joints=J2, weights=W2, mat=g.mat('gloss')), sk)
    if name != 'flap':
        a, tr, d = mesh(h.capf, (-.50, .80, -.50), (.50, 1.72, .50), h=.008, tris=5200); keep = (h.headonly(a) > -.006)[tr].all(1); tr = tr[keep]; us = np.unique(tr); mp = np.zeros(len(a), int); mp[us] = np.arange(len(us)); a, d, tr = a[us], d[us], mp[tr]; vm, tr, uvc = unwrap(a, tr, d, 512); a, d = a[vm], d[vm]
        def capc(p, m): return h.capcolor(h.unh(p), m) * (.6 + .4 * occlusion(h.capf, p, m)[:, None])
        Image.fromarray(texture(a, tr, d, uvc, capc, 512, 2)).save(OUT + name + '_cap.webp', quality=90, method=6); jw = rigid(len(a), jid['head']); g.put('cap', g.mesh('cap', a, tr, d, uv=uvc, joints=jw[0], weights=jw[1], mat=g.mat('cap')), sk)
        for up, nm in ((0, 'gogOn'), (34, 'gogUp')):
            F, L = goggles(h, up)
            for f, c, m, k in ((F, h.gog, 'rubber', 3000), (L, h.lens, 'lens', 700)): a, tr, d = mesh(f, (-.50, .72, -.50), (.50, 1.60, .56), h=.007, tris=k); jw = rigid(len(a), jid['head']); g.put(nm + ('' if m == 'rubber' else 'L'), g.mesh(nm + m, a, tr, d, col=np.repeat(lin(c)[None], len(a), 0), joints=jw[0], weights=jw[1], mat=g.mat(m)), sk)
    g.save(OUT + name + '.glb'); print(name, len(V), '점', len(idx), '삼각형', os.path.getsize(OUT + name + '.glb') // 1024, 'KB', os.path.getsize(OUT + name + '.webp') // 1024, 'KB', round(time.time() - t0, 1), '초', flush=True)
if __name__ == '__main__':
    for n in sys.argv[1:]: build(n)
