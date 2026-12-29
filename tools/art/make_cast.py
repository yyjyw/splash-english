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
def tube(P, r, n=6):
    """점들을 잇는 가는 관(수염)"""
    P = np.asarray(P, float); d = np.gradient(P, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); u = np.cross(d, [0, 1, 0]); u /= np.linalg.norm(u, axis=1, keepdims=True); w = np.cross(d, u); a = np.arange(n) * 2 * np.pi / n; N = u[:, None] * np.cos(a)[None, :, None] + w[:, None] * np.sin(a)[None, :, None]; V = P[:, None] + N * np.asarray(r)[:, None, None]; k = len(P)
    T = [x for i in range(k - 1) for j in range(n) for p, q in [(i * n + j, i * n + (j + 1) % n)] for x in ((p, q, p + n), (q, q + n, p + n))]; return V.reshape(-1, 3), np.array(T), N.reshape(-1, 3)
WHISKER = dict(miso='#a98c7c', max='#ffffff', ollie='#fff6e8')
def whiskers(h):
    """수염: 볼에 붙어 나와서 끝으로 갈수록 볼에서 떨어진다"""
    O = []
    for g in (1, -1):
        for y0, y1 in ((.940, .985), (.912, .915), (.886, .848)):
            P = []
            for t in np.linspace(0, 1, 10):
                th = np.radians(30 + 46 * t); d = np.array([np.sin(th) * g, 0, np.cos(th)]); o = h.hp((0, y0 + (y1 - y0) * t ** 1.3, 0)); rr = np.linspace(.12, .55, 300) * h.hs; f = h.clay(o + d * rr[:, None]); k = np.argmax(f > 0) if (f > 0).any() else 299; P.append(o + d * (rr[k] + (-.004 + .075 * t ** 1.6) * h.hs))
            O.append(tube(P, np.linspace(.0052, .0016, 10) * h.hs))
    return O
def bow(y, z, r=.0062):
    """허리끈: 매듭 하나, 고리 둘, 늘어진 끈 둘"""
    c = Clay(); c.ball((0, y, z), r * 1.7, k=0)
    for g in (1, -1):
        P = [(0, y, z), (.020 * g, y + .012, z + .004), (.036 * g, y + .006, z), (.030 * g, y - .008, z + .002), (0, y, z)]; [c.cone(a, b, r, r, k=.004) for a, b in zip(P[:-1], P[1:])]
        P = [(0, y, z), (.010 * g, y - .022, z + .006), (.016 * g, y - .048, z + .003)]; [c.cone(a, b, r, r, k=.004) for a, b in zip(P[:-1], P[1:])]; c.ball(P[-1], r * 1.5, k=.003)
    return c
def extras(h):
    """인물마다 다른 소품: (모양, 색, 뼈, 상자)"""
    X = []
    if h.name in ('pip', 'dad'): zz = np.linspace(.0, .5, 2000); y = .470; f = h.f(np.c_[0 * zz, 0 * zz + y, zz]); z = zz[np.argmax(f > 0)] + .003; X.append((bow(y, z, .0062 if h.name == 'pip' else .0075), '#ffffff', 'hips', ((-.06, y - .08, z - .03), (.06, y + .04, z + .04))))
    if h.name == 'bean':
        for g, b in ((1, 'L'), (-1, 'R')):
            c = Clay(); c.torus((.215 * g, .670, 0), .078, .036, R=rot(0, 0, 90)); c.torus((.262 * g, .670, 0), .074, .034, R=rot(0, 0, 90), k=.012); X.append((c, '#ffcf2e', 'arm' + b, (np.array([.238 * g, .67, 0]) - .16, np.array([.238 * g, .67, 0]) + .16)))
    if h.name in ('ollie', 'flap'):
        # 목줄과 호루라기: 줄은 몸을 따라 털 위에 얹힌다
        o = h.name == 'ollie'; y0, dr, r0 = (.735, .125, .25) if o else (.775, .150, .30); A = np.arange(48) / 48 * 2 * np.pi; ts = np.linspace(.03, r0, 500); R = []
        for a in A: y = y0 - dr * ((1 + np.cos(a)) / 2) ** 1.4; f = h.f(np.c_[np.sin(a) * ts, 0 * ts + y, np.cos(a) * ts]); m = f > 0; R.append(ts[np.argmax(m)] if m.any() else r0)
        R = np.array(R); R = np.max([np.roll(R, i) for i in (-1, 0, 1)], 0); R = np.mean([np.roll(R, i) for i in range(-3, 4)], 0) + (.021 if o else .012); P_ = np.c_[np.sin(A) * R, y0 - dr * ((1 + np.cos(A)) / 2) ** 1.4, np.cos(A) * R]; c = Clay(); [c.cone(P_[i], P_[(i + 1) % 48], .0095, .0095, k=0) for i in range(48)]; X.append((c, '#ffffff' if o else '#ff4f45', 'chest', (tuple(P_.min(0) - .03), tuple(P_.max(0) + .03)))); yy, zz = P_[0, 1], P_[0, 2] + .004
        c = Clay(); c.torus((.004, yy - .012, zz + .004), .013, .0045, R=rot(90, 0, 0)); X.append((c, '#c9d2dc', 'chest', ((-.05, yy - .05, zz - .05), (.06, yy + .03, zz + .05))))
        c = Clay(); c.cone((.014, yy - .060, zz + .004), (.014, yy - .060, zz + .034), .039, .039, k=0); c.box((-.036, yy - .040, zz + .019), (.046, .0155, .018), .006, k=.006); X.append((c, '#ffc928', 'chest', ((-.12, yy - .14, zz - .05), (.09, yy + .01, zz + .10))))
    return X
SPOT = {'pip': [(233, 462, 252, 512)]}                     # 모자 그림의 이음새 얼룩 [왼쪽, 위, 오른쪽, 아래]
def build(name, res=1024, tris=9500):
    t0 = time.time(); h = CAST[name](); g = GLB(); sk = g.skin(h.B); jid = g.jid
    v, t, n = mesh(h.f, *h.box, h=.0065, tris=tris); vm, idx, uv = unwrap(v, t, n, res); V, N = v[vm], n[vm]
    def col(p, m):
        k = 400000; return np.concatenate([shade(h.paint(p[i:i + k], m[i:i + k]), occlusion(h.f, p[i:i + k], m[i:i + k])) for i in range(0, len(p), k)])
    img = texture(V, idx, N, uv, col, res, 2); Image.fromarray(img[::-1] if False else img).save(OUT + name + '.webp', quality=90, method=6); J, W = weights(h, V, jid); fl = h.furlen(V, N); cb = h.comb(V); cb = cb - N * (cb * N).sum(1, keepdims=True); g.put('body', g.mesh('body', V, idx, N, uv=uv, col=np.c_[cb * .5 + .5, fl / 1.6], joints=J, weights=W, mat=g.mat('fur')), sk)
    E = [eyeball(h, s) for s in (1, -1)]; k = len(E[0][0]); jw = rigid(2 * k, jid['head']); g.put('eyes', g.mesh('eyes', np.r_[E[0][0], E[1][0]], np.r_[E[0][1], E[1][1] + k], np.r_[E[0][2], E[1][2]], uv=np.r_[E[0][3], E[1][3]], col=np.c_[np.r_[np.ones(k), np.zeros(k)], np.zeros((2 * k, 2))], joints=jw[0], weights=jw[1], mat=g.mat('eye')), sk)
    P = []; m0 = h.hp((0, .95, .30)); c = h.nosef(); a, tr, d = mesh(c, m0 - .14, m0 + .14, h=.004, tris=500); P.append((a, tr, d, np.repeat(lin(h.nose)[None], len(a), 0), *rigid(len(a), jid['head'])))
    for f, c, b, (lo, hi) in extras(h): a, tr, d = mesh(f, lo, hi, h=.0035 if c == '#ffffff' and b == 'head' else .005, tris=900); P.append((a, tr, d, np.repeat(lin(c)[None], len(a), 0), *rigid(len(a), jid[b])))
    if name in WHISKER:
        for a, tr, d in whiskers(h): P.append((a, tr, d, np.repeat(lin(WHISKER[name])[None], len(a), 0), *rigid(len(a), jid['head'])))
    a, tr, d, C, J2, W2 = join(P); g.put('gloss', g.mesh('gloss', a, tr, d, col=C, joints=J2, weights=W2, mat=g.mat('gloss')), sk)
    if name != 'flap':
        a, tr, d = mesh(h.capf, (-.50, .80, -.50), (.50, 1.72, .50), h=.008, tris=5200); keep = (h.headonly(a) > -.006)[tr].all(1); tr = tr[keep]; us = np.unique(tr); mp = np.zeros(len(a), int); mp[us] = np.arange(len(us)); a, d, tr = a[us], d[us], mp[tr]; vm, tr, uvc = unwrap(a, tr, d, 512); a, d = a[vm], d[vm]
        def capc(p, m): return h.capcolor(h.unh(p), m) * (.6 + .4 * occlusion(h.capf, p, m)[:, None])
        im = texture(a, tr, d, uvc, capc, 512, 2); [im.__setitem__((slice(y0, y1), slice(x0, x1)), im[y0, x0]) for x0, y0, x1, y1 in SPOT.get(name, ())]; Image.fromarray(im).save(OUT + name + '_cap.webp', quality=90, method=6); jw = rigid(len(a), jid['head']); g.put('cap', g.mesh('cap', a, tr, d, uv=uvc, joints=jw[0], weights=jw[1], mat=g.mat('cap')), sk)
        for up, nm in ((0, 'gogOn'), (52, 'gogUp')):
            F, L = goggles(h, up)
            for f, c, m, k in ((F, h.gog, 'rubber', 3000), (L, h.lens, 'lens', 700)): a, tr, d = mesh(f, (-.50, .72, -.50), (.50, 1.60, .56), h=.007, tris=k); jw = rigid(len(a), jid['head']); g.put(nm + ('' if m == 'rubber' else 'L'), g.mesh(nm + m, a, tr, d, col=np.repeat(lin(c)[None], len(a), 0), joints=jw[0], weights=jw[1], mat=g.mat(m)), sk)
    g.save(OUT + name + '.glb'); print(name, len(V), '점', len(idx), '삼각형', os.path.getsize(OUT + name + '.glb') // 1024, 'KB', os.path.getsize(OUT + name + '.webp') // 1024, 'KB', round(time.time() - t0, 1), '초', flush=True)
if __name__ == '__main__':
    for n in sys.argv[1:]: build(n)
