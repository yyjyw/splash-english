# 배경 소품 만들기: 둥글둥글한 기본 모양 → 소품 → 40 m 짜리 한 토막. 게임 좌표(Y 위, -Z 앞으로)
import numpy as np, functools
from cast import lin
from sdf import rot
TAU = 2 * np.pi; SOFT = [0.]; FINE = [1.]                                   # 둥근 것을 몇 조각으로 나눌지에 곱하는 수(작게 보일 것은 성기게)
seg_ = lambda n, lo=5: n if FINE[0] == 1 else max(min(n, lo), int(round(n * FINE[0])))
class Prim(tuple):
    """(점, 삼각형, 법선) + 무늬 좌표 uv"""
    def __new__(c, v, t, n, uv=None): o = tuple.__new__(c, (v, t, n)); o.uv = uv; return o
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
    seg = seg_(seg, 6); P = np.asarray(prof, float); D = np.diff(P, axis=0); L = np.linalg.norm(D, axis=1); D = D / np.maximum(L, 1e-9)[:, None]; G = [[P[0]]]; C = [[D[0]]]
    for i in range(1, len(P) - 1):
        a = np.degrees(np.arccos(np.clip(D[i - 1] @ D[i], -1, 1)))
        if a > sharp: G[-1].append(P[i]); C[-1].append(D[i - 1]); G.append([P[i]]); C.append([D[i]])
        else: G[-1].append(P[i]); m = D[i - 1] + D[i]; C[-1].append(m / np.linalg.norm(m))
    G[-1].append(P[-1]); C[-1].append(D[-1]); n = seg + 1; a = np.arange(n) / seg * arc; V, T, N, W = [], [], [], []; k = 0; ln = 0.
    for g, c in zip(G, C):
        g, c = np.array(g), np.array(c); r, y = g[:, :1], g[:, 1:]; V.append(np.stack([r * np.sin(a), np.repeat(y, n, 1), r * np.cos(a)], -1).reshape(-1, 3)); nr, ny = c[:, 1:], -c[:, :1]; N.append(np.stack([nr * np.sin(a), np.repeat(ny, n, 1), nr * np.cos(a)], -1).reshape(-1, 3)); T.append(grid(n, len(g)) + k); k += len(V[-1]); q = ln + np.r_[0, np.cumsum(np.linalg.norm(np.diff(g, axis=0), axis=1))]; ln = q[-1]; W.append(np.stack([np.repeat(a[None] / TAU, len(g), 0), np.repeat(q[:, None], n, 1)], -1).reshape(-1, 2))
    return Prim(np.concatenate(V), np.concatenate(T), np.concatenate(N), np.concatenate(W))
def cyl(r1, r2, h, seg=16, b=.02, cut=1):
    b = min(b, h * .45, max(r1, r2) * .45); y = np.linspace(b, h - b, cut + 1); s = [(max(r1 - b, 0), 0), (r1 - b * .3, b * .3)] + [(r1 + (r2 - r1) * v / h, v) for v in y] + [(r2 - b * .3, h - b * .3), (max(r2 - b, 0), h)]; return lathe([(0, 0)] + s + [(0, h)], seg, 50)
def ball(r, seg=16, rings=9): a = np.linspace(0, np.pi, seg_(rings, 4)); r = np.ones(3) * r; q = lathe(np.c_[np.sin(a), -np.cos(a)], seg, 80); v, t, n = q; n = v / r; return Prim(v * r, t, n / np.linalg.norm(n, axis=1, keepdims=True), q.uv)
def torus(R, r, seg=24, sec=10): a = np.linspace(0, TAU, seg_(sec, 5) + 1); return lathe(np.c_[R + r * np.sin(a), -r * np.cos(a)], seg, 90)
def smooth(P, n):
    """점들을 지나는 부드러운 길"""
    P = np.asarray(P, float); t = np.linspace(0, len(P) - 1, n); i = np.clip(t.astype(int), 0, len(P) - 2); f = (t - i)[:, None]; Q = np.r_[[2 * P[0] - P[1]], P, [2 * P[-1] - P[-2]]]; a, b, c, d = Q[i], Q[i + 1], Q[i + 2], Q[i + 3]; return .5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f ** 2 + (3 * b - a - 3 * c + d) * f ** 3)
def tube(path, r, sec=10, cap=True, shape=None, up=(0, 1, 0)):
    """길을 따라가는 관. shape(각도) 로 단면을 바꾼다(미끄럼틀 홈통)"""
    P = np.asarray(path, float); r = np.broadcast_to(r, len(P)); D = np.gradient(P, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True); X = np.zeros_like(P); x = np.cross(D[0], up) if shape is not None or abs(D[0] @ up) < .9 else np.cross(D[0], [1, 0, .01]); X[0] = x / np.linalg.norm(x)
    for j in range(1, len(P)): x = np.cross(D[j], up) if shape is not None else X[j - 1] - D[j] * (X[j - 1] @ D[j]); X[j] = x / np.linalg.norm(x)
    Y = np.cross(X, D)
    if shape is None: sec = seg_(sec, 4); a = np.arange(sec + 1) / sec * TAU; c = np.c_[np.cos(a), np.sin(a)]; w = True
    else: c = np.asarray(shape, float); w = False
    m = len(c); v = (P[:, None] + r[:, None, None] * (c[None, :, :1] * X[:, None] + c[None, :, 1:] * Y[:, None])).reshape(-1, 3); t = grid(m, len(P))[:, ::-1]; n = norms_welded(v, t) if w else norms(v, t); ln = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; uv = np.stack([np.repeat(np.linspace(0, 1, m)[None], len(P), 0), np.repeat(ln[:, None], m, 1)], -1).reshape(-1, 2)
    if cap and w:
        for j, s in ((0, 0), (len(P) - 1, 1)): k = len(v); v = np.r_[v, v[j * m:j * m + m], [P[j]]]; q = -D[j] if s == 0 else D[j]; n = np.r_[n, np.repeat(q[None], m + 1, 0)]; e = np.array([(k + i, k + (i + 1) % m, k + m) for i in range(m)]); t = np.r_[t, e if s else e[:, ::-1]]; uv = np.r_[uv, uv[j * m:j * m + m], [[.5, ln[j]]]]
    return Prim(v, t, n, uv)
def bands(prim, b, cols):
    """삼각형마다 한 색(b: 색 번호들, 또는 삼각형 가운데들 → 번호). 색이 바뀌는 자리에서는 점을 나눠 가져서 경계가 번지지 않는다 → (모양, 색)"""
    v, t, n = prim; b = np.asarray(b(v[t].mean(1)) if callable(b) else b).astype(int) % len(cols); m = len(cols); u, inv = np.unique(t.ravel() * m + np.repeat(b, 3), return_inverse=True); i = u // m
    return (v[i], inv.reshape(-1, 3), n[i]), np.array([lin(c) for c in cols])[u % m]
def candy(P, r, per, cols, sec=16, cap=True, pinch=.10):
    """바람 든 색띠 튜브: 길의 점 per 칸마다 색이 바뀌고, 바뀌는 자리는 살짝 잘록하다"""
    R = len(P); i = np.arange(R) % per; r = np.broadcast_to(r, R) * (1 - pinch * np.where(i == 0, 1, np.where((i == 1) | (i == per - 1), .22, 0))); v, t, n = tube(P, r, sec, cap); m = seg_(sec, 4) + 1; q = np.arange(len(v)); row = np.where(q < R * m, q // m, np.where(q < R * m + m + 1, 0, R - 1)); return bands((v, t, n), np.minimum(row[t].min(1), R - 2) // per, cols)
def quad(a, b, c, d, nu=2, nv=2, uv=None):
    """네모 한 장(왼아래, 오른아래, 오른위, 왼위). 앞에서 볼 때 이 순서가 시계 반대 방향"""
    a, b, c, d = [np.asarray(p, float) for p in (a, b, c, d)]; U, W = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv)); U, W = U.ravel()[:, None], W.ravel()[:, None]; v = (a * (1 - U) + b * U) * (1 - W) + (d * (1 - U) + c * U) * W; t = grid(nu, nv); n = np.cross(b - a, d - a); n = n / np.linalg.norm(n); q = t[0]; f = np.cross(v[q[1]] - v[q[0]], v[q[2]] - v[q[0]]); w, h = uv or (np.linalg.norm(b - a), np.linalg.norm(d - a)); return Prim(v, t if f @ n > 0 else t[:, ::-1], np.repeat(n[None], len(v), 0), np.c_[U * w, W * h])
def sheet(f, nu, nv, two=False):
    """f(u,v) → 점. 천·잎처럼 얇은 것. two 면 뒷면도"""
    U, W = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv)); v = np.array([f(a, b) for a, b in zip(U.ravel(), W.ravel())], float); t = grid(nu, nv); n = norms(v, t); uv = np.c_[U.ravel(), W.ravel()]
    return Prim(np.r_[v, v], np.r_[t, t[:, ::-1] + len(v)], np.r_[n, -n], np.r_[uv, uv]) if two else Prim(v, t, n, uv)
def blob(r, bump=.12, seed=0, seg=14, rings=9, k=3.1):
    """울퉁불퉁 둥근 덩어리(나무 갓, 덤불, 구름)"""
    v, t, n = ball(1, seg, rings); q = np.random.default_rng(abs(int(seed))); W = q.normal(size=(7, 3)) * k; ph = q.uniform(0, 6, 7); d = 1 + bump * np.mean([np.sin(v @ w + p) for w, p in zip(W, ph)], 0) * 2.2; v = v * d[:, None] * np.ones(3) * r; n = norms_welded(v, t)
    if SOFT[0]: q = v / (np.ones(3) * r) ** 2; n = n * (1 - SOFT[0]) + q / np.maximum(np.linalg.norm(q, axis=1, keepdims=True), 1e-9) * SOFT[0]; n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)   # 멀리서 볼 나무는 덩어리째 둥글게 보이도록
    return v, t, n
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
    import bpy, os; F = os.path.join(os.environ.get('SPLASH_FONTS', 'fonts'), font + '.ttf'); c = bpy.data.curves.new('w', 'FONT'); c.body = s; c.font = bpy.data.fonts.load(F, check_existing=True); c.extrude = depth / 2; c.bevel_depth = bevel; c.bevel_resolution = 0; c.resolution_u = res; c.align_x = 'CENTER'; c.align_y = 'CENTER'; o = bpy.data.objects.new('w', c); bpy.context.scene.collection.objects.link(o); g = bpy.context.evaluated_depsgraph_get(); m = o.evaluated_get(g).to_mesh(); m.calc_loop_triangles()
    L = np.array([l.vertex_index for l in m.loops]); co = np.array([v.co[:] for v in m.vertices]); T = np.array([t.loops[:] for t in m.loop_triangles]); fn = np.array([t.normal[:] for t in m.loop_triangles]); T, fn = T[fn[:, 2] > -.9], fn[fn[:, 2] > -.9]; v = co[L[T]].reshape(-1, 3); n = np.repeat(fn, 3, 0); q, inv = np.unique(np.round(np.c_[v, n], 4), axis=0, return_inverse=True); bpy.data.objects.remove(o); return q[:, :3], inv.reshape(-1, 3), q[:, 3:]
# ── 모으기 ──
MATS = {}                                                  # 이름 → (색, 윤기, 무늬 번호, 흔들림)
LAYER = dict(none=0, tile=1, plank=2, sand=3, grass=4, brick=5, leaf=6, cloth=7, roof=8, sea=9, crowd=10, glow=11)
PAT = dict(none=0, stripe=1, check=2, dots=3, plank=4, brick=5, scale=6, barrel=7, tile=8, twist=9, chevron=10, wave=11, lattice=12, leafy=13, grass=14, sand=15, sign=16, screen=17, glass=18, bark=19, weave=20, stars=21, plaster=22, chips=23, cobble=24, hexa=25, flow=26, flame=27, rock=28, fur=29, petals=30, coral=31, rail=32, isle=33, pool=34)
DEF = {}                                                   # 재료마다 정해 둔 무늬: 이름 → dict(pat, c2, rep, map)
def M(name, color, gloss=0., layer='none', sway=0., pat=None, c2=None, rep=(1, 1), map=None):
    MATS[name] = (lin(color), gloss, LAYER[layer] if isinstance(layer, str) else layer, sway)
    if pat: DEF[name] = dict(pat=pat, c2=c2 or color, rep=rep, map=map)
    return name
def col(c): return MATS[c][0] if isinstance(c, str) and c in MATS else lin(c) if isinstance(c, str) else np.asarray(c, float)
class Kit:
    def __init__(s): s.V, s.T, s.N, s.C, s.G, s.L, s.S, s.k = [], [], [], [], [], [], [], 0; s.X = [(np.eye(3), np.zeros(3))]; s.U, s.C2, s.P, s.D, s.Q, s.E = [], [], [], [], [], []; s.spins, s.lamps, s.sid, s.small = [], [], 0, 0
    def push(s, loc=(0, 0, 0), ry=0, sc=1., R=None): A, b = s.X[-1]; Q = (rot(0, ry, 0) if R is None else R) * np.asarray(sc) ; s.X.append((A @ Q, A @ np.asarray(loc, float) + b)); return s
    def pop(s): s.X.pop(); return s
    def __enter__(s): return s
    def __exit__(s, *a): s.X.pop()
    def at(s, p): A, b = s.X[-1]; return A @ np.asarray(p, float) + b
    def spin(s, pivot=(0, 0, 0), axis=(0, 0, 1), speed=1.):
        """이 뒤로 넣는 것은 pivot 둘레를 돈다. 끝나면 unspin()"""
        A, b = s.X[-1]; a = A @ np.asarray(axis, float); s.spins.append([*(A @ np.asarray(pivot, float) + b), speed * (1 if np.linalg.det(A) > 0 else -1), *(a / np.linalg.norm(a)), 0.]); s.sid = len(s.spins); return s
    def unspin(s): s.sid = 0; return s
    def lamp(s, p, c='#ffc873', size=1.2, e=1.): """등불 자리(빛무리와 비추는 빛)"""; c is None or s.lamps.append([*s.at(p), *(col(c)), size, e]); return s
    def put(s, prim, mat, loc=(0, 0, 0), r=(0, 0, 0), sc=1., sway=None, color=None, gloss=None, pat=None, c2=None, rep=None, map=None, off=(0, 0), rect=None, uv=None, emit=0.):
        v, t, n = prim; pu = uv if uv is not None else getattr(prim, 'uv', None); d = DEF.get(mat, {}); pat = pat or d.get('pat', 'none'); c2 = c2 if c2 is not None else d.get('c2'); rep = rep or d.get('rep', (1, 1)); map = map or d.get('map'); turn = bool(map) and map.endswith('h'); map = map[:-1] if turn else map
        if rect is not None:                                   # 간판 그림: 앞면의 x,y 를 그림판의 네모 [u0, v0, u1, v1] 로(뒤집힌 쪽에서는 글자가 바로 보이게 다시 뒤집는다)
            rect = (rect[2], rect[1], rect[0], rect[3]) if np.linalg.det(s.X[-1][0]) < 0 else rect; pat = 'sign' if pat == 'none' else pat
            x0, x1, y0, y1 = v[:, 0].min(), v[:, 0].max(), v[:, 1].min(), v[:, 1].max(); q = np.c_[(v[:, 0] - x0) / (x1 - x0), (v[:, 1] - y0) / (y1 - y0)]; U = np.c_[rect[0] + (rect[2] - rect[0]) * q[:, 0], rect[1] + (rect[3] - rect[1]) * (1 - q[:, 1])] * 64
        elif map == 'cyl' and pu is None: U = np.c_[np.arctan2(v[:, 0], v[:, 2]) / TAU + .5, v[:, 1]] * rep + off
        elif map == 'cone': U = np.c_[(pu[:, 0] if pu is not None else np.arctan2(v[:, 0], v[:, 2]) / TAU + .5), np.hypot(v[:, 0], v[:, 2])] * rep + off
        elif map == 'front': U = v[:, :2] * rep + off
        elif map == 'top': U = v[:, [0, 2]] * rep + off
        elif pu is not None and map != 'box': U = pu * rep + off
        else: a = np.abs(n); x, y = (a[:, 0] > a[:, 1]) & (a[:, 0] >= a[:, 2]), (a[:, 1] >= a[:, 0]) & (a[:, 1] > a[:, 2]); U = np.where(x[:, None], v[:, [2, 1]], np.where(y[:, None], v[:, [0, 2]], v[:, [0, 1]])); U = (U[:, ::-1] if turn else U) * rep + off
        A, b = s.X[-1]; Q = rot(*r) * np.asarray(sc, float); W = A @ Q; v = v @ Q.T + np.asarray(loc, float); v = v @ A.T + b; I = np.linalg.inv(W).T; n = n @ I.T; n = n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9); t = np.asarray(t); t = t[:, ::-1] if np.linalg.det(W) < 0 else t; c, g, l, w = MATS[mat] if mat in MATS else (lin(mat), .15, 0, 0.); m = len(v)
        C = np.repeat((c if color is None else col(color))[None], m, 0) if np.ndim(color) < 2 else color; s.C2.append(C if c2 is None else np.asarray(c2, float) if np.ndim(c2) == 2 else np.repeat(col(c2)[None], m, 0)); s.U.append(U); s.P.append(np.full(m, PAT[pat])); s.D.append(np.full(m, s.sid)); s.Q.append(np.full(len(t), s.small)); s.E.append(np.full(m, emit))
        s.V.append(v); s.T.append(t + s.k); s.N.append(n); s.C.append(C); s.G.append(np.full(m, g if gloss is None else gloss)); s.L.append(np.full(m, l)); s.S.append(np.broadcast_to(w if sway is None else sway, m).astype(float) if not callable(sway) else sway(v)); s.k += m; return s
    def done(s): return [np.concatenate(x) for x in (s.V, s.T, s.N, s.C, s.G, s.L, s.S)]
    def full(s, edge=None, cut=None):
        """모든 값을 묶음으로. edge(중심) → 그 자리에서 허락하는 가장 긴 변(구운 빛이 고르게 앉도록 큰 면을 잘게 나눈다). cut(점들, 법선들, 두 끝 번호, 길이) → 나눌 변"""
        o = {k: np.concatenate(getattr(s, a)) for k, a in dict(v='V', n='N', c='C', g='G', l='L', s='S', u='U', c2='C2', p='P', d='D', e='E').items()}; t, q = np.concatenate(s.T), np.concatenate(s.Q); q = q + 4 * np.arange(len(q))   # 몇 번째 삼각형에서 나왔는지도 함께
        for _ in range(9 if edge or cut else 0):
            E = np.sort(np.stack([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]], 1).reshape(-1, 2), 1); Eu, inv = np.unique(E, axis=0, return_inverse=True); inv = inv.ravel(); a, b = o['v'][Eu[:, 0]], o['v'][Eu[:, 1]]; L = np.linalg.norm(a - b, axis=1); fl = o['e'][Eu[:, 0]] + o['e'][Eu[:, 1]] > 1; C_ = np.where(fl, L > 4.2, cut(o['v'], o['n'], Eu, L)) if cut else L > np.where(fl, 2.6, edge((a + b) / 2))
            if not C_.any(): break
            k0 = len(o['v']); idx = np.full(len(Eu), -1); idx[C_] = k0 + np.arange(C_.sum()); i, j = Eu[C_].T
            for k in o: x = o[k][i], o[k][j]; m = x[0] if k in 'pdl' else (x[0] + x[1]) / 2; m = m / np.maximum(np.linalg.norm(m, axis=1, keepdims=True), 1e-9) if k == 'n' else m; o[k] = np.concatenate([o[k], m])
            M_ = idx[inv].reshape(-1, 3); out, oq = [], []; nc = (M_ >= 0).sum(1); keep = nc == 0; out.append(t[keep]); oq.append(q[keep])
            for r in range(3):                                 # 한 변만 자른 것
                w = (nc == 1) & (M_[:, r] >= 0); A_, B_, C_, m = t[w, r], t[w, (r + 1) % 3], t[w, (r + 2) % 3], M_[w, r]; out += [np.c_[A_, m, C_], np.c_[m, B_, C_]]; oq += [q[w]] * 2
            for r in range(3):                                 # 두 변을 자른 것(r 번째 변은 그대로)
                w = (nc == 2) & (M_[:, r] < 0); A_, B_, C_, m1, m2 = t[w, r], t[w, (r + 1) % 3], t[w, (r + 2) % 3], M_[w, (r + 1) % 3], M_[w, (r + 2) % 3]; out += [np.c_[m2, m1, C_], np.c_[A_, B_, m1], np.c_[A_, m1, m2]]; oq += [q[w]] * 3
            w = nc == 3; A_, B_, C_ = t[w].T; a_, b_, c_ = M_[w].T; out += [np.c_[A_, a_, c_], np.c_[a_, B_, b_], np.c_[c_, b_, C_], np.c_[a_, b_, c_]]; oq += [q[w]] * 4; t, q = np.concatenate(out), np.concatenate(oq)
        o['t'], o['q'], o['pid'] = t, q % 4, q // 4; o['spins'], o['lamps'] = s.spins, s.lamps; return o
