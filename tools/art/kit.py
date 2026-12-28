# 배경 소품 만들기: 둥글둥글한 기본 모양 → 소품 → 40 m 짜리 한 토막. 게임 좌표(Y 위, -Z 앞으로)
import numpy as np, functools
from cast import lin
from sdf import rot
TAU = 2 * np.pi
# ── 기본 모양: (점, 삼각형, 법선) ──
def grid(nu, nv, wrap=False):
    """nv 줄 × nu 칸 격자의 삼각형"""
    t = []; m = nu if wrap else nu - 1
    for j in range(nv - 1):
        for i in range(m): a, b = j * nu + i, j * nu + (i + 1) % nu; t += [(a, b, a + nu), (b, b + nu, a + nu)]
    return np.array(t)
def norms(v, t):
    n = np.zeros_like(v); f = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]])
    for k in range(3): np.add.at(n, t[:, k], f)
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
def rbox(size, r=.04, seg=1, cut=(1, 1, 1)):
    """모서리를 깎은 상자. 면 법선을 모서리까지 이어서 적은 면으로도 둥글어 보인다. cut: 축마다 나누는 수(구운 빛이 고르게)"""
    h = np.asarray(size, float) / 2; r = min(r, h.min() * .9); V, T, N = [], [], []; k = 0; at = {}
    for ax in range(3):
        u, w = (ax + 1) % 3, (ax + 2) % 3; A, B = [np.linspace(-(h[q] - r), h[q] - r, cut[q] + 1) for q in (u, w)]
        for s in (1, -1):
            a, b = [x.ravel() for x in np.meshgrid(A, B)]; p = np.zeros((len(a), 3)); p[:, u] = a; p[:, w] = b; p[:, ax] = s * h[ax]; t = grid(len(A), len(B)); V.append(p); N.append(np.eye(3)[ax][None] * s + 0 * p); T.append((t if s > 0 else t[:, ::-1]) + k); I = np.arange(len(p)).reshape(len(B), len(A)) + k; k += len(p)
            for e in (1, -1): at[ax, s, u, e] = I[:, -1 if e > 0 else 0]; at[ax, s, w, e] = I[-1 if e > 0 else 0, :]
    P = np.concatenate(V); X = []
    def add(a, b, c): n = np.cross(P[b] - P[a], P[c] - P[a]); X.append((a, b, c) if n @ (P[a] + P[b] + P[c]) > 0 else (a, c, b))
    for ax in range(3):
        for bx in range(ax + 1, 3):
            for s in (1, -1):
                for e in (1, -1): L, R = at[ax, s, bx, e], at[bx, e, ax, s]; [(add(L[i], L[i + 1], R[i]), add(L[i + 1], R[i + 1], R[i])) for i in range(len(L) - 1)]
    for s in (1, -1):
        for e in (1, -1):
            for f in (1, -1): add(at[0, s, 1, e][-1 if f > 0 else 0], at[1, e, 2, f][-1 if s > 0 else 0], at[2, f, 0, s][-1 if e > 0 else 0])
    return P, np.concatenate(T + [np.array(X)]), np.concatenate(N)
def lathe(prof, seg=20, sharp=35, arc=TAU):
    """(반지름, 높이) 줄을 Y 축으로 돌린다. 많이 꺾인 곳은 각지게"""
    P = np.asarray(prof, float); D = np.diff(P, axis=0); L = np.linalg.norm(D, axis=1); D = D / np.maximum(L, 1e-9)[:, None]; G = [[P[0]]]; C = [[D[0]]]
    for i in range(1, len(P) - 1):
        a = np.degrees(np.arccos(np.clip(D[i - 1] @ D[i], -1, 1)))
        if a > sharp: G[-1].append(P[i]); C[-1].append(D[i - 1]); G.append([P[i]]); C.append([D[i]])
        else: G[-1].append(P[i]); m = D[i - 1] + D[i]; C[-1].append(m / np.linalg.norm(m))
    G[-1].append(P[-1]); C[-1].append(D[-1]); full = arc > TAU - 1e-6; n = seg if full else seg + 1; a = np.arange(n) / seg * arc; V, T, N = [], [], []; k = 0
    for g, c in zip(G, C):
        g, c = np.array(g), np.array(c); r, y = g[:, :1], g[:, 1:]; V.append(np.stack([r * np.sin(a), np.repeat(y, n, 1), r * np.cos(a)], -1).reshape(-1, 3)); nr, ny = c[:, 1:], -c[:, :1]; N.append(np.stack([nr * np.sin(a), np.repeat(ny, n, 1), nr * np.cos(a)], -1).reshape(-1, 3)); T.append(grid(n, len(g), full) + k); k += len(V[-1])
    return np.concatenate(V), np.concatenate(T), np.concatenate(N)
def cyl(r1, r2, h, seg=16, b=.02, cut=1):
    b = min(b, h * .45, max(r1, r2) * .45); y = np.linspace(b, h - b, cut + 1); s = [(max(r1 - b, 0), 0), (r1 - b * .3, b * .3)] + [(r1 + (r2 - r1) * v / h, v) for v in y] + [(r2 - b * .3, h - b * .3), (max(r2 - b, 0), h)]; return lathe([(0, 0)] + s + [(0, h)], seg, 50)
def ball(r, seg=16, rings=9): a = np.linspace(0, np.pi, rings); r = np.ones(3) * r; v, t, n = lathe(np.c_[np.sin(a), -np.cos(a)], seg, 80); n = v / r; return v * r, t, n / np.linalg.norm(n, axis=1, keepdims=True)
def torus(R, r, seg=24, sec=10): a = np.linspace(0, TAU, sec + 1); return lathe(np.c_[R + r * np.sin(a), -r * np.cos(a)], seg, 90)
def smooth(P, n):
    """점들을 지나는 부드러운 길"""
    P = np.asarray(P, float); t = np.linspace(0, len(P) - 1, n); i = np.clip(t.astype(int), 0, len(P) - 2); f = (t - i)[:, None]; Q = np.r_[[2 * P[0] - P[1]], P, [2 * P[-1] - P[-2]]]; a, b, c, d = Q[i], Q[i + 1], Q[i + 2], Q[i + 3]; return .5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f ** 2 + (3 * b - a - 3 * c + d) * f ** 3)
def tube(path, r, sec=10, cap=True, shape=None, up=(0, 1, 0)):
    """길을 따라가는 관. shape(각도) 로 단면을 바꾼다(미끄럼틀 홈통)"""
    P = np.asarray(path, float); r = np.broadcast_to(r, len(P)); D = np.gradient(P, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True); X = np.zeros_like(P); x = np.cross(D[0], up) if shape is not None or abs(D[0] @ up) < .9 else np.cross(D[0], [1, 0, .01]); X[0] = x / np.linalg.norm(x)
    for j in range(1, len(P)): x = np.cross(D[j], up) if shape is not None else X[j - 1] - D[j] * (X[j - 1] @ D[j]); X[j] = x / np.linalg.norm(x)
    Y = np.cross(X, D)
    if shape is None: a = np.arange(sec) / sec * TAU; c = np.c_[np.cos(a), np.sin(a)]; w = True
    else: c = np.asarray(shape, float); w = False
    m = len(c); v = (P[:, None] + r[:, None, None] * (c[None, :, :1] * X[:, None] + c[None, :, 1:] * Y[:, None])).reshape(-1, 3); t = grid(m, len(P), w)[:, ::-1]; n = norms(v, t)
    if cap and w:
        for j, s in ((0, 0), (len(P) - 1, 1)): k = len(v); v = np.r_[v, v[j * m:j * m + m], [P[j]]]; q = -D[j] if s == 0 else D[j]; n = np.r_[n, np.repeat(q[None], m + 1, 0)]; e = np.array([(k + i, k + (i + 1) % m, k + m) for i in range(m)]); t = np.r_[t, e if s else e[:, ::-1]]
    return v, t, n
def sheet(f, nu, nv, two=False):
    """f(u,v) → 점. 천·잎처럼 얇은 것. two 면 뒷면도"""
    U, W = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv)); v = np.array([f(a, b) for a, b in zip(U.ravel(), W.ravel())], float); t = grid(nu, nv); n = norms(v, t)
    return (np.r_[v, v], np.r_[t, t[:, ::-1] + len(v)], np.r_[n, -n]) if two else (v, t, n)
def blob(r, bump=.12, seed=0, seg=14, rings=9, k=3.1):
    """울퉁불퉁 둥근 덩어리(나무 갓, 덤불, 구름)"""
    v, t, n = ball(1, seg, rings); q = np.random.default_rng(seed); W = q.normal(size=(7, 3)) * k; ph = q.uniform(0, 6, 7); d = 1 + bump * np.mean([np.sin(v @ w + p) for w, p in zip(W, ph)], 0) * 2.2; v = v * d[:, None] * np.ones(3) * r; i = np.arange(seg); return v, t, norms_welded(v, t)
def norms_welded(v, t): _, inv = np.unique(np.round(v, 4), axis=0, return_inverse=True); inv = inv.ravel(); m = norms(np.array([v[np.flatnonzero(inv == 0)[0]] * 0] * (inv.max() + 1)), np.zeros((0, 3), int)) if False else None; n = np.zeros((inv.max() + 1, 3)); f = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); [np.add.at(n, inv[t[:, k]], f) for k in range(3)]; n = n[inv]; return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
def plate(poly, depth, bevel=.02, back=True):
    """평평한 그림 모양을 두께 있게(가운데로 볼록한 모양만). back=False 면 벽에 붙는 뒷면을 뺀다"""
    P = np.asarray(poly, float); c = P.mean(0); n = len(P); d = P - c; d = d / np.linalg.norm(d, axis=1, keepdims=True); q = P - d * bevel; z = depth / 2; f = np.array([(i, (i + 1) % n) for i in range(n)]); area = np.sum(P[:, 0] * np.roll(P[:, 1], -1) - np.roll(P[:, 0], -1) * P[:, 1]); V, T, N, k = [], [], [], 0
    for s in (1, -1) if back else (1,): V.append(np.r_[np.c_[q, np.full(n, s * z)], [[*c, s * z]]]); t = np.c_[f, np.full(n, n)]; T.append((t if (area > 0) == (s > 0) else t[:, ::-1]) + k); N.append(np.repeat([[0, 0, float(s)]], n + 1, 0)); k += n + 1
    o = np.c_[d, 0 * d[:, 0]]; R = [np.c_[q, np.full(n, z)], np.c_[P, np.full(n, z - bevel)], np.c_[P, np.full(n, (bevel if back else 0) - z)]] + ([np.c_[q, np.full(n, -z)]] if back else []); M_ = [o * .5 + [0, 0, .8], o, o] + ([o * .5 - [0, 0, .8]] if back else [])
    V.append(np.concatenate(R)); N.append(np.concatenate([m / np.linalg.norm(m, axis=1, keepdims=True) for m in M_])); t = grid(n, len(R), True); T.append((t[:, ::-1] if area > 0 else t) + k); return np.concatenate(V), np.concatenate(T), np.concatenate(N)
@functools.lru_cache(None)
def word(s, font='LilitaOne-Regular', depth=.06, bevel=0., res=2):
    """입체 글자. 높이 1, 가운데 정렬"""
    import bpy, os; F = os.path.join(os.environ.get('SPLASH_FONTS', '/tmp/claude-0/s/930752171055/scratchpad/fonts'), font + '.ttf'); c = bpy.data.curves.new('w', 'FONT'); c.body = s; c.font = bpy.data.fonts.load(F, check_existing=True); c.extrude = depth / 2; c.bevel_depth = bevel; c.bevel_resolution = 0; c.resolution_u = res; c.align_x = 'CENTER'; c.align_y = 'CENTER'; o = bpy.data.objects.new('w', c); bpy.context.scene.collection.objects.link(o); g = bpy.context.evaluated_depsgraph_get(); m = o.evaluated_get(g).to_mesh(); m.calc_loop_triangles()
    L = np.array([l.vertex_index for l in m.loops]); co = np.array([v.co[:] for v in m.vertices]); T = np.array([t.loops[:] for t in m.loop_triangles]); fn = np.array([t.normal[:] for t in m.loop_triangles]); T, fn = T[fn[:, 2] > -.9], fn[fn[:, 2] > -.9]; v = co[L[T]].reshape(-1, 3); n = np.repeat(fn, 3, 0); q, inv = np.unique(np.round(np.c_[v, n], 4), axis=0, return_inverse=True); bpy.data.objects.remove(o); return q[:, :3], inv.reshape(-1, 3), q[:, 3:]
# ── 모으기 ──
MATS = {}                                                  # 이름 → (색, 윤기, 무늬 번호, 흔들림)
LAYER = dict(none=0, tile=1, plank=2, sand=3, grass=4, brick=5, leaf=6, cloth=7, roof=8, sea=9)
def M(name, color, gloss=0., layer='none', sway=0.): MATS[name] = (lin(color), gloss, LAYER[layer], sway); return name
class Kit:
    def __init__(s): s.V, s.T, s.N, s.C, s.G, s.L, s.S, s.k = [], [], [], [], [], [], [], 0; s.X = [(np.eye(3), np.zeros(3))]
    def push(s, loc=(0, 0, 0), ry=0, sc=1., R=None): A, b = s.X[-1]; Q = (rot(0, ry, 0) if R is None else R) * np.asarray(sc) ; s.X.append((A @ Q, A @ np.asarray(loc, float) + b)); return s
    def pop(s): s.X.pop(); return s
    def __enter__(s): return s
    def __exit__(s, *a): s.X.pop()
    def put(s, prim, mat, loc=(0, 0, 0), r=(0, 0, 0), sc=1., sway=None, color=None, gloss=None):
        v, t, n = prim; A, b = s.X[-1]; Q = rot(*r) * np.asarray(sc, float); W = A @ Q; v = v @ Q.T + np.asarray(loc, float); v = v @ A.T + b; I = np.linalg.inv(W).T; n = n @ I.T; n = n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9); t = np.asarray(t); t = t[:, ::-1] if np.linalg.det(W) < 0 else t; c, g, l, w = MATS[mat]; m = len(v)
        s.V.append(v); s.T.append(t + s.k); s.N.append(n); s.C.append(np.repeat((c if color is None else lin(color) if isinstance(color, str) else color)[None], m, 0) if np.ndim(color) < 2 else color); s.G.append(np.full(m, g if gloss is None else gloss)); s.L.append(np.full(m, l)); s.S.append(np.broadcast_to(w if sway is None else sway, m).astype(float) if not callable(sway) else sway(v)); s.k += m; return s
    def done(s): return [np.concatenate(x) for x in (s.V, s.T, s.N, s.C, s.G, s.L, s.S)]
