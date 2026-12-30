# 단계 지도: 장난감 같은 섬 하나. 남쪽 바다에서 구불구불한 헤엄 물길을 따라 열 마을을 지나 북쪽 경기장까지 간다
# 1 은 화면에서 어른 손톱만 한 크기. 게임 쪽 짝은 src/play/map.js, 물길의 자리는 src/play/route.json 으로 함께 쓴다
import os, sys, json, math, time, numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.ndimage import distance_transform_edt, gaussian_filter, map_coordinates
from scipy.spatial import cKDTree
from lands import *
import crosses as X
from crosses import archband, star, clip
import kit
HERE = os.path.dirname(os.path.abspath(__file__)); S = .42
NODE = np.array([(-1.5, -4), (1.6, -12), (-1.6, -20), (1.5, -28), (-1.5, -36), (1.6, -44), (-1.6, -52), (1.6, -60), (-1.5, -68), (0, -77), (0, -87.5)], float); POOL = np.array([1.5] * 9 + [2.55, 1.5]); HALFW = .80
ROUTE = smooth(np.c_[np.r_[[.9, .5, .1], NODE[:, 0]], np.zeros(14), np.r_[[16, 9, 2.4], NODE[:, 1]]], 1600)[:, [0, 2]]
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
# ── 섬의 모양 ──
ZC = [6.2, 5.4, 4.2, 2.6, 0, -4, -8, -12, -16, -20, -24, -28, -32, -36, -40, -44, -48, -52, -56, -60, -64, -68, -72, -77, -82, -86, -90, -94, -97.5]
LX = [0, 1.7, 3.0, 4.1, 4.9, 4.5, 5.6, 7.7, 7.2, 4.6, 5.6, 8.0, 7.6, 4.5, 5.6, 5.9, 5.4, 4.6, 5.9, 7.7, 7.0, 4.7, 6.6, 7.6, 7.6, 7.4, 7.0, 4.8, 0]
RX = [0, 1.9, 3.3, 4.6, 6.2, 7.6, 6.8, 4.6, 5.6, 7.6, 7.4, 4.8, 5.8, 7.8, 7.4, 4.8, 6.0, 8.0, 7.6, 4.8, 5.9, 7.7, 7.2, 7.6, 7.8, 7.4, 6.6, 4.4, 0]
ISLE = [(-10.6, -20.5, 1.5, 1.1), (10.4, -12.6, 1.7, 1.2), (10.6, -45.0, 1.4, 1.2), (-10.4, -52.4, 1.3, 1.0), (-9.8, -69.6, 1.6, 1.1), (9.4, 1.4, 1.1, .9)]
GX0, GZ0, GS, GW, GH = -17., -104., .1, 341, 1261
def _land():
    x = GX0 + np.arange(GW) * GS; z = GZ0 + np.arange(GH) * GS; z_ = np.array(ZC[::-1]); l, r = PchipInterpolator(z_, LX[::-1], extrapolate=False)(z), PchipInterpolator(z_, RX[::-1], extrapolate=False)(z); l, r = np.nan_to_num(l, nan=-1), np.nan_to_num(r, nan=-1)
    w = lambda p: .26 * np.sin(z * 1.31 + p) + .16 * np.sin(z * 2.63 + p * 2.1) + .09 * np.sin(z * 5.1 + p * .7); X_ = x[None]; m = (X_ > -(l + w(.4) * (l > .5))[:, None]) & (X_ < (r + w(2.2) * (r > .5))[:, None]); XX, ZZ = np.meshgrid(x, z)
    for a, b, rx, rz in ISLE: an = np.arctan2(ZZ - b, XX - a); m |= ((XX - a) / rx) ** 2 + ((ZZ - b) / rz) ** 2 < (1 + .10 * np.sin(an * 3 + a) + .06 * np.sin(an * 5 + b)) ** 2
    return gaussian_filter((distance_transform_edt(m) - distance_transform_edt(~m)) * GS, 1.6)
LAND = _land(); TREE = cKDTree(ROUTE)
def tl(p): p = np.atleast_2d(p); return map_coordinates(LAND, [(p[:, 1] - GZ0) / GS, (p[:, 0] - GX0) / GS], order=1, mode='nearest')      # 물가에서 안쪽으로 얼마나(바다는 -)
def dc(p):                                                                                          # 헤엄 물길까지(물길 안은 -). 물길과 둥근 못이 물방울처럼 이어진다
    p = np.atleast_2d(p); a = TREE.query(p)[0] - HALFW; b = (np.linalg.norm(p[:, None] - NODE[None], axis=2) - POOL).min(1); h = np.clip(.5 + .5 * (b - a) / .7, 0, 1); return b * (1 - h) + a * h - .7 * h * (1 - h)
def noise(p, f=1., s=0): x, z = p[:, 0] * f, p[:, 1] * f; return (np.sin(x * 1.7 + z * 1.1 + s) + np.sin(x * -1.3 + z * 2.1 + s * 1.7) + np.sin(x * 3.1 - z * .9 + s * 2.3) * .6) / 2.6
HILL = [(-4.3, -29.3, 1.05, 1.9), (4.6, -54.2, .95, 1.9), (5.6, -50.6, .5, 1.3), (4.6, -6.9, .22, 2.2), (-6.4, -14.4, .35, 1.6), (6.3, -23.4, .35, 1.4), (6.2, -39.4, .3, 1.5), (-5.9, -63.4, .4, 1.6), (6.2, -71, .35, 1.5), (-5.6, -85, 1.2, 2.2), (5.6, -85, 1.2, 2.2)]
SAND = [(-4.4, -44.6, 4.4, 3.7), (.4, 3.4, 5.4, 2.3)]                                                # 모래밭 (가운데 x, z, 반지름 x, z)
BASE = .30
def H(p):
    p = np.atleast_2d(p); t, d = tl(p), dc(p); s = np.maximum(-t, 0); h = np.where(t < 0, -(.30 * s + .13 * s * s), BASE * ss(0, 1.15, t) ** .8); g = ss(.25, 1.7, d) * ss(.4, 1.9, t); return h + sum(a * np.exp(-((p[:, 0] - x) ** 2 + (p[:, 1] - z) ** 2) / r ** 2) for x, z, a, r in HILL) * g
def dgrass(p):
    g = tl(p) - (.92 + .22 * noise(p, 1.3, 2.)); big = np.abs(p[:, 0]) < 9.2
    for x, z, rx, rz in SAND: e = np.hypot((p[:, 0] - x) / rx, (p[:, 1] - z) / rz); g = np.minimum(g, (e - 1) * min(rx, rz) * .9 + .3 * noise(p, 1.1, 5.))
    return np.where(big, g, g + .25)
# ── 길과 마당 ── (점들, 반 너비) / 둥근 마당 (x, z, rx, rz)
PATHS = [([(1.2, 1.2), (1.9, -1.2), (2.4, -3.6)], .34), ([(-.2, -4.4), (1.2, -4.4), (2.6, -4.4)], .30), ([(3.4, -4.6), (4.2, -7.0), (2.2, -8.3), (.2, -8.0), (-1.6, -8.2), (-2.6, -10.2)], .28), ([(.0, -11.6), (-1.4, -11.6), (-2.4, -11.6)], .34), ([(-3.6, -13.4), (-2.6, -16.4), (.2, -16.6), (2.0, -17.8), (3.0, -19.4)], .28), ([(-.2, -20.4), (1.2, -20.6), (3.0, -20.6)], .34), ([(4.0, -22.4), (2.4, -24.6), (0, -24.4), (-2.0, -25.2), (-3.4, -27.4), (-4.0, -28.2)], .26), ([(.0, -28.2), (-1.4, -28.0), (-3.2, -27.6)], .26), ([(-3.0, -30.8), (-1.6, -32.8), (.4, -32.4), (2.4, -33.6), (3.4, -35.4)], .26), ([(-.1, -36.4), (1.4, -36.4), (3.2, -36.2)], .34), ([(4.0, -52.0), (2.2, -52.6), (.0, -52.4)], .26), ([(3.0, -53.2), (2.6, -55.4), (.4, -56.6), (-1.8, -57.6), (-2.8, -59.4)], .26), ([(.1, -60.2), (-1.4, -60.2), (-3.2, -60.4)], .34), ([(-3.4, -62.4), (-2.2, -64.4), (.2, -64.4), (2.2, -65.6), (3.0, -67.4)], .28), ([(.0, -68.2), (1.4, -68.2), (3.0, -68.2)], .36), ([(3.2, -69.6), (3.4, -71.4), (3.6, -73.0)], .32)]
YARD = [(3.3, -4.9, 2.6, 1.05), (-3.2, -11.7, 2.35, 1.75), (3.7, -20.3, 2.3, 1.7), (3.9, -36.3, 2.7, 2.2), (-3.6, -60.8, 2.4, 1.9), (3.7, -68.2, 2.5, 1.9), (0, -77, 5.2, 4.9)]
_P = [(cKDTree(smooth(np.c_[[q[0] for q in L], np.zeros(len(L)), [q[1] for q in L]], 90)[:, [0, 2]]), w) for L, w in PATHS]
def dpath(p): d = np.max([w - T.query(p)[0] for T, w in _P], 0); y = np.max([(1 - np.hypot((p[:, 0] - x) / rx, (p[:, 1] - z) / rz)) * min(rx, rz) for x, z, rx, rz in YARD], 0); return np.minimum(np.maximum(d, y), np.minimum(tl(p) - .5, 9))
# 마을마다의 풀빛 두 가지와 길바닥(0 모랫돌, .2 벽돌, .4 하얀·파란 타일, .6 분홍 테라초, .8 바닷속 파랑, 1 밤 남색)
ZONE = [('#4fb83e', '#a4e04c', 0.), ('#5cbf48', '#b8e65a', .4), ('#6cba3c', '#d2e05a', .2), ('#58c23a', '#c0ec58', 0.), ('#3fc07a', '#a0ec94', .6), ('#58b84a', '#b4e060', 0.), ('#2f9c48', '#7fd04a', 0.), ('#3cb48a', '#96e4a0', .8), ('#4a9a78', '#8cc87c', 1.), ('#46b04a', '#a0de56', .4), ('#2a9a52', '#78cc4c', 0.)]
def zone(z): return np.clip(np.round((-4 - np.asarray(z)) / 8 + .02).astype(int), 0, 10)
# ── 땅 그물: 물길·물가·풀 가장자리는 촘촘하게, 나머지는 성기게 ──
def split(v, t, cut):
    E = np.sort(np.stack([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]], 1).reshape(-1, 2), 1); Eu, inv = np.unique(E, axis=0, return_inverse=True); inv = inv.ravel(); L = np.linalg.norm(v[Eu[:, 0]] - v[Eu[:, 1]], axis=1); C_ = cut((v[Eu[:, 0]] + v[Eu[:, 1]]) / 2, L); idx = np.full(len(Eu), -1); idx[C_] = len(v) + np.arange(C_.sum()); v = np.r_[v, (v[Eu[C_, 0]] + v[Eu[C_, 1]]) / 2]; M_ = idx[inv].reshape(-1, 3); nc = (M_ >= 0).sum(1); out = [t[nc == 0]]
    for r in range(3): w = (nc == 1) & (M_[:, r] >= 0); a, b, c, m = t[w, r], t[w, (r + 1) % 3], t[w, (r + 2) % 3], M_[w, r]; out += [np.c_[a, m, c], np.c_[m, b, c]]
    for r in range(3): w = (nc == 2) & (M_[:, r] < 0); a, b, c, m, n = t[w, r], t[w, (r + 1) % 3], t[w, (r + 2) % 3], M_[w, (r + 1) % 3], M_[w, (r + 2) % 3]; out += [np.c_[n, m, c], np.c_[a, b, m], np.c_[a, m, n]]
    w = nc == 3; a, b, c = t[w].T; m, n, o = M_[w].T; return v, np.concatenate(out + [np.c_[a, m, o], np.c_[m, b, n], np.c_[o, n, c], np.c_[m, n, o]]), C_.any()
def snap(v, f, r):
    """f 가 0 인 금 가까이의 점을 금 위로 옮긴다"""
    for _ in range(3): d = f(v); e = .01; g = np.c_[f(v + (e, 0)) - f(v - (e, 0)), f(v + (0, e)) - f(v - (0, e))] / (2 * e); n2 = np.maximum((g * g).sum(1), .2); m = np.abs(d) < r; v = v - np.where(m[:, None], g * (d / n2)[:, None], 0); r = max(r, .02)
    return v
MOUTH = -.12
hole = lambda p: np.maximum(dc(p), MOUTH - tl(p))                                                   # 물길이 파인 자리(안쪽이 -). 바다로 나가면 끝난다
def ground2(k):
    nx, nz = 37, 115; x, z = np.meshgrid(np.linspace(-18, 18, nx), np.linspace(12, -102, nz)); v = np.c_[x.ravel(), z.ravel()]; t = grid(nx, nz)
    def cut(p, L): d = np.minimum(np.abs(hole(p)), np.abs(tl(p)) * 1.5 + .12); hill = np.min([np.hypot(p[:, 0] - a, p[:, 1] - b) / r for a, b, _, r in HILL], 0); return L > np.clip(.26 + .75 * d, 0, np.where(hill < 1.5, .55, 1.6))
    for _ in range(6):
        v, t, more = split(v, t, cut)
        if not more: break
    v = snap(v, hole, .11); d = hole(v); c = v[t].mean(1); t = t[(d[t] > -.03).all(1) & (hole(c) > 0)]
    y = H(v); e = .04; g = np.c_[H(v + (e, 0)) - H(v - (e, 0)), H(v + (0, e)) - H(v - (0, e))] / (2 * e); n = np.c_[-g[:, 0], np.ones(len(v)), -g[:, 1]]; n /= np.linalg.norm(n, axis=1, keepdims=True); q = zone(v[:, 1]); A = np.array([lin(z_[0]) for z_ in ZONE]); B_ = np.array([lin(z_[1]) for z_ in ZONE]); G_ = np.array([z_[2] for z_ in ZONE]); V = np.c_[v[:, 0], y, v[:, 1]]
    f = np.cross(V[t[:, 1]] - V[t[:, 0]], V[t[:, 2]] - V[t[:, 0]])[:, 1] < 0; t[f] = t[f][:, ::-1]; k.put(Prim(V, t, n), 'any', color=A[q], c2=B_[q], gloss=0., pat='isle', uv=np.zeros((len(v), 2)), emit=1.); k.G[-1] = G_[q]
# ── 헤엄 물길: 바닥과 벽과 가장자리 돌 ──
EDGE = [('#fffaf0', '#bfeee6'), ('#fffaf0', '#4aa4f2'), ('#fff3dc', '#ff9a5a'), ('#fbf4e6', '#ffd23e'), ('#ffffff', '#ff9ec4'), ('#f0cf98', '#c98a4a'), ('#d9d4c4', '#8fae74'), ('#eaf8ff', '#4cb0e8'), ('#5a5fae', '#ffc24a'), ('#ffffff', '#ff4d42'), ('#d9d4c4', '#6fae5a')]
def canal(k):
    from skimage.measure import find_contours
    gx, gz = np.arange(-4.5, 4.51, .09), np.arange(-92, 8, .09); XX, ZZ = np.meshgrid(gx, gz); D = dc(np.c_[XX.ravel(), ZZ.ravel()]).reshape(XX.shape); nr = lambda s, m: s * (1 if m else 1)
    for c in find_contours(D, 0.):
        P_ = np.c_[gx[0] + c[:, 1] * .09, gz[0] + c[:, 0] * .09]; ok = tl(P_) > MOUTH;
        if not ok.any(): continue
        if not ok.all() and np.allclose(P_[0], P_[-1]): r = np.flatnonzero(~ok)[0]; P_, ok = np.roll(P_[:-1], -r, 0), np.roll(ok[:-1], -r)
        i = np.flatnonzero(np.diff(np.r_[0, ok.astype(int), 0]));
        for a, b in zip(i[::2], i[1::2]):
            Q = P_[a:b];
            if len(Q) < 12: continue
            L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(Q, axis=0), axis=1))]; n = int(L[-1] / .20); Q = np.c_[np.interp(np.linspace(0, L[-1], n), L, Q[:, 0]), np.interp(np.linspace(0, L[-1], n), L, Q[:, 1])]; T_ = np.gradient(Q, axis=0); T_ /= np.linalg.norm(T_, axis=1, keepdims=True); N_ = np.c_[T_[:, 1], -T_[:, 0]]; N_ = N_ if dc(Q + N_ * .1).mean() > 0 else -N_; s = np.linspace(0, L[-1], n); z_ = zone(Q[:, 1]); c1, c2 = np.array([lin(e[0]) for e in EDGE])[z_], np.array([lin(e[1]) for e in EDGE])[z_]
            def sweep(prof, mat, uvk=1., **o):
                m = len(prof); V = np.concatenate([np.c_[Q[:, 0] + N_[:, 0] * u, np.full(n, y), Q[:, 1] + N_[:, 1] * u] for u, y in prof]); t = grid(n, m); d = np.array(prof); w = np.r_[0, np.cumsum(np.linalg.norm(np.diff(d, axis=0), axis=1))]; q = Prim(V, t, norms(V, t), np.c_[np.tile(s, m), np.repeat(w, n)] * uvk); f = q[2][(m // 2) * n:(m // 2 + 1) * n]; up = f[:, 1].mean() if abs(f[:, 1].mean()) > .3 else -(f[:, [0, 2]] * N_).sum(1).mean(); q = Prim(q[0], q[1], q[2], q.uv) if up > 0 else Prim(q[0], q[1][:, ::-1], -q[2], q.uv); o = {a: (np.tile(b, (m, 1)) if np.ndim(b) == 2 else b) for a, b in o.items()}; k.put(q, mat, **o)
            y0 = BASE + .07; sweep([(0, -.60), (0, -.18), (0, BASE - .02)], 'any', 1., color='#8fe0ea', c2='#3aa6d8', pat='tile', rep=(6, 6), gloss=.2); sweep([(0, BASE - .03), (-.055, BASE), (-.06, y0 - .03), (-.02, y0), (.10, y0 + .005), (.24, y0), (.29, y0 - .03), (.30, BASE - .10)], 'any', 1., color=c1, c2=c2, pat='stripe', rep=(1.6, 0), gloss=.45)
    j = int(np.argmin(np.abs(tl(ROUTE) - MOUTH))); p, q = ROUTE[j], ROUTE[j + 8] - ROUTE[j - 8]; a = np.degrees(np.arctan2(-q[0], -q[1]))
    with k.push((p[0], 0, p[1]), a):                                                                  # 바다로 나가는 들머리: 물속 디딤돌과 빨강·하양 기둥 둘
        k.put(rbox((HALFW * 2 + .20, .60, .26), .05, 1, (4, 1, 1)), 'any', (0, -.345, 0), color='#eef9f6', c2='#a8e4dc', pat='tile', map='top', rep=(5, 5), gloss=.2)
        for g in (-1, 1): [k.put(cyl(.175, .175, .17, 16, .03), 'any', (g * 1.0, .02 + i * .16, -.12), color=c_, gloss=.4) for i, c_ in enumerate(('#ff4d42', '#fffaf0', '#ff4d42', '#fffaf0'))]; shiny(k, .135, 'gold', (g * 1.0, .75, -.12), seg=11)
    # 바닥
    x, z = np.meshgrid(np.arange(-4.6, 4.61, .23), np.arange(8, -92, -.23)); v = np.c_[x.ravel(), z.ravel()]; t = grid(x.shape[1], x.shape[0]); v = snap(v, lambda p: dc(p) - .04, .14); d = dc(v); c = v[t].mean(1); t = t[(d[t] < .06).all(1) & (tl(c) > MOUTH - .14)]; _, i = TREE.query(v); e = np.arange(len(ROUTE)); T_ = np.gradient(ROUTE, axis=0); T_ /= np.linalg.norm(T_, axis=1, keepdims=True); off = ((v - ROUTE[i]) * np.c_[-T_[i, 1], T_[i, 0]]).sum(1); nd = (np.linalg.norm(v[:, None] - NODE[None], axis=2) - POOL).min(1); off = np.where(nd < -.1, 3., off); V = np.c_[v[:, 0], np.full(len(v), -.56), v[:, 1]]; f = np.cross(V[t[:, 1]] - V[t[:, 0]], V[t[:, 2]] - V[t[:, 0]])[:, 1] < 0; t[f] = t[f][:, ::-1]; k.put(Prim(V, t, np.repeat([[0, 1., 0]], len(V), 0)), 'any', color='#bff4f4', c2='#5fd0e2', pat='pool', uv=np.c_[np.clip(off, -3, 3), i * .066], gloss=0.)
    for i, (p, r) in enumerate(zip(NODE, POOL)):                                                      # 못 바닥의 둥근 무늬
        with k.push((p[0], -.545, p[1])):
            for j, (a, b, c, q, n) in enumerate(((.93, .80, '#ffffff', '#2f86d8', 12), (.78, .52, '#5fd0e2', '#bff4f4', 8), (.50, .0, '#ffc928', '#ff9a3c', 5))): u = np.linspace(0, TAU, 49); f = lambda s, w, a=a, b=b: (np.sin(s * TAU) * r * (a + (b - a) * w), .003 * j, np.cos(s * TAU) * r * (a + (b - a) * w)); q_ = sheet(f, 49, 2); s_ = q_[2][:, 1].mean() > 0; k.put(Prim(q_[0], q_[1] if s_ else q_[1][:, ::-1], np.abs(q_[2]), q_.uv), 'any', color=c, c2=q, pat='stripe', rep=(n, 0), gloss=0.)
def lanes(k):
    """물길 양옆에 뜬 레인 줄"""
    s = k.small; T_ = np.gradient(ROUTE, axis=0); L = np.r_[0, np.cumsum(np.linalg.norm(T_[1:], axis=1))]; T_ /= np.linalg.norm(T_, axis=1, keepdims=True); b = ball((.066, .055, .066), 6, 4); cs = ['#ff4d42', '#ff4d42', '#fffaf0', '#fffaf0', '#2f86e0', '#2f86e0', '#fffaf0', '#fffaf0']
    for g in (-1, 1):
        for j, q in enumerate(np.arange(0, L[-1], .19)):
            i = np.searchsorted(L, q); p = ROUTE[min(i, 1599)] + g * np.array([-T_[min(i, 1599), 1], T_[min(i, 1599), 0]]) * .60
            if (np.linalg.norm(p - NODE, axis=1) - POOL).min() > .12 and tl(p)[0] > .2: k.put(b, 'buoy', (p[0], .02, p[1]), color=cs[j % 8], sway=(j % 40) / 40 * .157 + .004)
    k.small = s
# ── 놓기 ──
FOOT = []                                                                                            # 자리를 차지한 것들(나무를 심을 때 피한다): x, z, 반지름
def pl(k, x, z, ry=0, sc=S, r=0., dy=0.): r and FOOT.append((x, z, r)); return k.push((x, float(H((x, z))[0]) + dy, z), ry, sc)
def over(z): i = np.argmin(np.abs(ROUTE[:, 1] - z)); t = ROUTE[min(i + 8, 1599)] - ROUTE[max(i - 8, 0)]; return ROUTE[i], np.degrees(np.arctan2(-t[0], -t[1]))
def cross_(k, z, f, sc=.36, y=BASE): p, a = over(z); FOOT.append((p[0], z, 1.4)); return k.push((p[0], y, z), a, sc), f(k), k.pop()
def trophy(k, s=1.):
    with k.push(sc=s):
        box(k, (1.5, .30, 1.5), (0, .15, 0), 'any', .06, color='#2f5fc0', gloss=.4); box(k, (1.15, .34, 1.15), (0, .46, 0), 'white', .06); star(k, .17, 'gold', (0, .46, .60), .08)
        with k.push((0, .62, 0)): k.put(lathe([(0, 0), (.55, 0), (.58, .10), (.42, .16), (.16, .30), (.13, .55), (.20, .66), (.62, 1.0), (.82, 1.55), (.86, 1.95), (.92, 2.0), (.84, 2.02), (.78, 1.9), (.5, 1.1), (0, .95)], 26, 50), 'gold', gloss=1.); [k.put(tube(smooth([(g * .80, 1.75, 0), (g * 1.25, 1.72, 0), (g * 1.22, 1.22, 0), (g * .66, 1.05, 0)], 12), .075, 7), 'gold') for g in (-1, 1)]; star(k, .34, 'white', (0, 1.45, .80), .10)
def flowerfield(k, w, d, rows, cols, seed=0):
    """색색의 꽃 둔덕이 줄지어 선 밭"""
    for r in range(rows):
        z = d / 2 - d * (r + .5) / rows; c = cols[(r + seed) % len(cols)]; m = max(6, int(w / .16)); x = np.linspace(-w / 2, w / 2, m); g = np.random.default_rng(seed * 9 + r); R_w = d / rows * .40; q = tube(np.c_[x, np.full(m, R_w * .30), np.full(m, z) + .02 * np.sin(x * 5 + r)], R_w * (1 + .10 * np.sin(np.arange(m) * 2.4 + r)) * np.clip(np.minimum(x + w / 2, w / 2 - x) / R_w + .45, 0, 1) ** .5, 7); k.put(q, 'petals', color=c, c2=lin(c) * .8 + .2)
def fan(k, x, y, z, ry, i, s=1.):
    """경기장의 작은 구경꾼"""
    c = [('#ff5a4f', '#ffd9b0'), ('#2f86e0', '#e9a25a'), ('#ffc928', '#b9784a'), ('#12b8ae', '#fff1dc'), ('#ff7cb0', '#8a5a3a'), ('#8f62f2', '#d9dde6'), ('#ffffff', '#ff9a4a')][i % 7]
    with k.push((x, y, z), ry, s): w = (i * 37 % 100) / 100 * .9 + .05; k.put(ball((.10, .13, .085), 8, 5), 'fans', (0, .12, 0), color=c[0], sway=w); k.put(ball((.088, .085, .085), 8, 6), 'fans', (0, .29, 0), color=c[1], sway=w); [k.put(ball((.03, .035, .025), 5, 4), 'fans', (g * .07, .37, 0), color=c[1], sway=w) for g in (-1, 1)]
M('fans', '#ffffff', .1, 'crowd')
def who(k, x, z, ry=0, seed=0, s=.44, **o): p = pl(k, x, z, 0, 1.); animal(k, seed, (0, 0, 0), ry, s, 'stand', near=False, mini=True, **o); k.pop()
# ── 마을 ──
def v1(k):
    """물보라 수영학교"""
    p, a = over(1.6)
    with k.push((p[0], BASE - .16, 1.6), a, .42): X.gate(k)
    FOOT.extend([(-1.6, 1.6, .8), (1.9, 1.6, .8)])
    with pl(k, 3.95, -6.35, -7, .325, 2.7): schoolhouse(k)
    for i, (x, z, w) in enumerate(((2.45, -5.30, 1.9), (5.15, -5.30, 2.2))):
        with pl(k, x, z, -4, .40): flowerbed(k, w, .62, .32, '#ff6f9f', '#ffd24a', 'white', i, 6)
    for x, z, c in ((1.55, -3.35, '#12b8ae'), (5.4, -4.2, '#ff4d42')):
        with pl(k, x, z, 0, .40, .3): flagpole(k, 5.4, c, '#ffffff', 1)
    with pl(k, 4.7, -3.9, -14, .40, .5): bikerack(k, 3)
    with pl(k, 5.9, -5.0, -20, .42, .6): bench(k, 'orange', 2.)
    with pl(k, 2.3, -2.3, -24, .46, .4): easel(k, 'swim10', .95)
    for i, (x, z, a) in enumerate(((2.2, -4.5, 30), (2.9, -4.2, -20), (3.6, -4.6, 60), (1.5, -.6, -30), (4.2, -4.9, -60), (.35, -5.6, -70))): who(k, x, z, a, 20 + i * 5)
    with pl(k, -4.35, -2.2, 24, .42, .7): guardtower(k)
    with pl(k, -2.75, 3.05, 24, .56, .8): sandcastle(k)                                                # 첫 화면에 보이는 남쪽 모래밭
    with pl(k, 3.05, 2.75, -14, .46, .9):
        parasol(k, '#ff4d42', '#fff6e4', 2.6, 1.45, 8)
        for x, c, c2 in ((-1.05, '#4cc3f5', '#fff6e4'), (.95, '#ffc928', '#ff8f22')): lounger(k.push((x, 0, .1), 8 * x), c, c2); k.pop()
    with pl(k, 4.15, 1.75, 20, .46, .5): [surfboard(k.push((i * .62, -.10, -.1 * (i % 2)), i * 14 - 10), a_, b_, 2.0 + .2 * (i % 2)) and None or k.pop() for i, (a_, b_) in enumerate((('#ff5a42', '#fff6e4'), ('#2fb8c8', '#ffe04a'), ('#ff8fc0', '#8f62f2')))]
    with pl(k, 1.95, 3.55, 0, 1., .2): ballb(k, .15, (0, .15, 0), '#2f86e0', '#fff8ec')
    with pl(k, -3.75, 1.85, 30, .46, .5): beachhut(k, '#12b8ae', '#fff6e4', '#ff8f22', 3)
    for i, (x, z, c) in enumerate(((-1.75, 4.05, '#ff8f4a'), (2.55, 4.0, '#ff6a8a'), (-3.45, 3.75, '#ffb81f'), (3.95, 3.35, '#ff8f4a'))): starfish(k, .115, c, (x, float(H((x, z))[0]) + .01, z))
    for i, (x, z, c) in enumerate(((-2.1, 3.75, '#ffc4d8'), (1.6, 4.3, '#fff0d8'), (-1.55, 2.5, '#ffd9a8'), (3.45, 3.85, '#ffc4d8'))): shell(k, .10, c, (x, float(H((x, z))[0]) + .01, z), i * 70)
    for i, (x, z, a) in enumerate(((-2.1, 2.75, -60), (-3.2, 2.55, 40), (1.75, 2.75, 30), (2.35, 1.95, -10))): who(k, x, z, a, 900 + i * 7)
    jetty(k, (-3.9, -5.6), (-6.4, -5.9)); boat(k, -5.7, -6.7, 14, '#ff5a4f', ('#ff5a4f', '#fff6e4')); boat(k, -6.6, -4.6, -30, '#2f86e0', ('#ffc928', '#fff6e4'))
def roofdeck(k, w, d, H, seed, r=0.):
    """옥상: 난간 갓, 무늬 타일, 화분, 파라솔과 빨랫줄"""
    y = H + .10; k.put(rbox((w - .06, .03, d - .06), .01), 'any', (0, y, -d / 2), color='#ffe6cc', c2='#f2a77c', pat='check', map='top', rep=(1.9, 1.9)); box(k, (.16, .55, d + .1), (-w / 2 - .02, H + .26, -d / 2), 'white', .05); box(k, (w + .20, .55, .16), (0, H + .26, -d - .02), 'white', .05)
    for s_, c in (((w + .30, .08, .26), (0, H + .56, .02)), ((w + .30, .08, .26), (0, H + .56, -d - .02)), ((.26, .08, d + .16), (w / 2 + .02, H + .56, -d / 2)), ((.26, .08, d + .16), (-w / 2 - .02, H + .56, -d / 2))): box(k, s_, c, 'any', .03, color=X_BL, gloss=.3)
    for i, (x, z) in enumerate(((-1, -1), (1, -1), (-1, 1), (1, 1))):
        if r or i % 2 == 0: pot(k.push((x * (w / 2 - .42), y, -d / 2 + z * (d / 2 - .42)), i * 70), GAY[(seed + i) % 8], .27, seed + i, 'flower' if i % 2 else 'bush', '#fff6e4', 'stripe'); k.pop()
    if not r:
        with k.push((w * .20, y, -d * .52)): parasol(k, '#ffc928', '#ffffff', 2.0, 1.05, 6); k.pop() if False else None
        for x, c in ((-w * .04, '#ff7cb0'), (w * .40, '#4cc3f5')): lounger(k.push((x, y, -d * .50), 180, .80), c, '#fff6e4'); k.pop()
        for x in (-w * .42, -w * .16): k.put(cyl(.03, .03, 1.15, 6), 'woodd', (x, y, -d * .78))
        flags(k, (-w * .42, y + 1.12, -d * .78), (-w * .16, y + 1.12, -d * .78), .06, 3, ('#ff5a4a', '#ffd24a', '#4cc3f5'), .42, '#ffffff', seed)
X_BL = '#2f86e0'
def v2(k):
    """바닷가 광장"""
    cross_(k, -8.0, X.bridge, .345)
    with pl(k, -2.75, -11.75, 0, .52, 1.0):
        for r, c, c2 in ((2.3, '#2f86d8', '#fff6e4'), (2.0, '#fff6e4', '#ffc46a')): k.put(cyl(r, r, .06 + .02 * (r < 2.2), 32, .01), 'any', (0, -.03, 0), color=c, c2=c2, pat='tile', map='top', rep=(3, 3))
        fountain(k, 1.55)
    for x, z, ry, w, d, fl, dm, sd, sh in ((-5.55, -12.7, 16, 4.4, 3.4, 2, 1.45, 1, 'cafe'), (-3.55, -14.6, 6, 4.4, 3.4, 2, 1.3, 2, None), (-1.35, -14.35, -6, 3.2, 2.6, 1, 0, 7, None), (-6.35, -10.2, 30, 3.6, 3.0, 1, 1.2, 5, None)):
        with pl(k, x, z, ry, .44, 1.15): whitehouse(k, w, d, 3.1, fl, dm, sd, sh, BL, 3.2 if sh else None); roofdeck(k, w, d, 3.1 if fl == 1 else 3.1 * fl * .92, sd, dm)
    for i, (x, z) in enumerate(((-4.45, -10.6), (-1.35, -13.1))):
        with pl(k, x, z, 20 * i, .44, .5): cafeset(k, i, BL, '#fff6e4', (BL, '#fff6e4') if i == 0 else ('#ff7cb0', '#fff6e4'), 0)
    with pl(k, -1.35, -10.0, 20, .46, .4): ballooncart(k, 2)
    for x, z, h in ((-4.35, -13.6, 5.6), (-7.0, -11.9, 5.8), (-2.1, -9.35, 5.0), (3.95, -13.6, 5.6)):
        with pl(k, x, z, x * 90, .42, .3): palm(k, h, 1.0, int(z * 3))
    for i, (x, z, a) in enumerate(((-3.6, -10.7, 40), (-1.7, -11.6, 100), (-3.4, -13.0, -30), (3.6, -11.0, -60), (-.5, -9.9, 20))): who(k, x, z, a, 130 + i * 7)
    jetty(k, (3.9, -10.4), (6.2, -10.0)); boat(k, 5.6, -11.3, -16, '#12b8ae', ('#ffffff', '#4cc3f5')); boat(k, 6.8, -14.2, 24, '#ffc928', ('#ff7cb0', '#fff6e4'))
def v3(k):
    """먹거리 거리"""
    p, a = over(-16.3); foot(k, -16.4, '#ff8f22')
    with pl(k, 4.55, -22.6, -10, .98, 1.5): k.put(cyl(1.05, .92, .26, 26, .05), 'any', color='#ff7cb0', c2='#fff6e4', pat='stripe', uv=None, map='cyl', rep=(16, 0)); donut(k, 1., '#ff7fb8', (0, 1.62, 0), (90, 0, 0), 60)
    for x, z, ry, sg, top, a_, b_, w_, sd in ((2.55, -21.9, 4, 'ice', lambda k: icecream(k, .95), '#ff7cb0', '#fff6e4', '#ffd9e6', 1), (6.15, -20.4, -26, 'burgers', lambda k: burger(k, 1.45), '#ffb81f', '#ff4d42', '#ffe9b0', 7), (1.55, -23.4, 8, 'fries', lambda k: fries(k, 1.2), '#ff8f22', '#fff6e4', '#ffe0b8', 4)):
        with pl(k, x, z, ry, .44, 1.0): kiosk(k, sg, top, a_, b_, w_, 3.5, None, seed=sd); k.put(rbox((3.62, .07, 2.62), .03, 1, (5, 1, 3)), 'cloth', (0, 2.90, -1.15), color=a_, c2=b_, pat='stripe', map='top', rep=(1.1, 0))
    with pl(k, 3.35, -18.5, -160 + 180, .44, 1.0): foodtruck(k, 'pizza', '#12b8ae', '#fff6e4', lambda k: (rod(k, (0, 0, 0), (0, .5, 0), .06, 'iron'), pizza(k, .9, (74, 0, 0), (0, 1.35, 0))), 1, None)
    for i, (x, z, c) in enumerate(((4.6, -20.4, '#ff4d42'), (2.45, -20.2, '#8f62f2'), (5.3, -18.9, '#ffc928'))):
        with pl(k, x, z, 25 * i, .44, .5): cafeset(k, i, c, '#fff6e4', (c, '#fff6e4'), 0)
    for a_, b_ in (((1.35, -19.0), (3.0, -23.0)), ((3.0, -23.0), (6.4, -22.0)), ((6.4, -22.0), (6.9, -18.6))): A, B_ = [np.array([q[0], float(H(q)[0]) + 1.75, q[1]]) for q in (a_, b_)]; bulbs(k, A, B_, .32, 11, ('#ffe08a', '#ffb56a', '#ff9a8a'), False, .055)
    for q in ((1.35, -19.0), (3.0, -23.0), (6.4, -22.0), (6.9, -18.6)):
        with pl(k, *q, 0, 1.): k.put(cyl(.035, .03, 1.78, 7), 'woodd'); shiny(k, .06, 'gold', (0, 1.8, 0), seg=8)
    for i, (x, z, a_) in enumerate(((3.6, -20.9, 80), (2.0, -19.6, -40), (4.0, -19.7, 160), (5.4, -20.9, 100), (3.3, -20.1, -80), (.4, -21.4, -60))): who(k, x, z, a_, 250 + i * 7)
    boat(k, -5.7, -21.0, 24, '#ff8f22', ('#ff8f22', '#fff6e4'))
def v4(k):
    """풍차 언덕"""
    with pl(k, 0, -24.4, 0, 1., .1): pass
    foot(k, -24.4, '#ffffff')
    with pl(k, -4.3, -29.4, 24, .46, 1.3): windmill(k, 6.8, 1.75)
    for i, (x, z, w, d, n, ry) in enumerate(((-2.45, -26.35, 2.5, 1.5, 5, -6), (-6.1, -26.5, 2.2, 1.7, 6, 8), (-1.75, -30.55, 1.9, 1.4, 5, 10), (-3.9, -32.9, 1.5, .9, 3, -14))):
        with pl(k, x, z, ry, 1., w * .55, -.02): flowerfield(k, w, d, n, ('#ff3d52', '#ffd21e', '#ff7cb8', '#ffffff', '#ff8a1c', '#9a5cf0'), i * 2)
    for i, (x, z, a) in enumerate(((-6.3, -29.7, -40), (-5.6, -31.0, 60), (-6.9, -30.9, 10), (-3.0, -31.7, -80))):
        with pl(k, x, z, a, .46, .4): sheep(k, seed=i)
    with pl(k, -4.7, -32.2, 10, .42, .5): hay(k, .62, 1.1); hay(k, .62, 1.1, (1.3, 0, .1)); hay(k, .62, 1.1, (.65, 1.06, 0))
    with pl(k, -1.2, -28.95, 12, .42, .6): flowercart(k, 1)
    for i, (x, z, r_) in enumerate(((-3.0, -24.95, 6), (-5.6, -24.95, -4))):
        with pl(k, x, z, r_, .44): fence(k, 4.4, 'white')
    for i, (x, z) in enumerate(((-.55, -26.1), (3.55, -26.0), (-.45, -30.4))):
        with pl(k, x, z, 0, .55): pinwheel(k, 1.5, .46, (('#ff4d42', '#ffd23e', '#12b8ae', '#ff7cb0'), ('#4cc3f5', '#ffffff', '#ff8f22', '#ffffff'))[i % 2], 2.2, (0, 0, 0), 0) if i < 2 else windsock(k, 4.2)
    kite(k, (-2.2, 3.5, -30.6), .55, '#ff4d42', '#ffd23e', 18, seed=1); kite(k, (-6.6, 3.9, -28.2), .55, '#8f62f2', '#ff9ec4', -14, seed=4, pat='stripe'); kite(k, (4.4, 2.7, -30.0), .48, '#12b8ae', '#fff6e4', 24, seed=7)
    for i, (x, z, a) in enumerate(((-2.0, -29.9, -50), (-3.4, -27.6, 20), (.0, -29.2, 40), (3.7, -29.4, 60))): who(k, x, z, a, 370 + i * 7)
    boat(k, 6.4, -27.4, -20, '#ffffff', ('#4cc3f5', '#fff6e4'))
def v5(k):
    """물놀이 공원"""
    foot(k, -32.4, '#ff7cb0')
    with pl(k, 2.35, -38.2, -4, .43, 1.4): slidetower(k, 0, 5.6)
    with pl(k, 5.75, -38.3, -14, .43, 1.6): castle(k, '#ffb3d1', '#ffffff', '#8f62f2')
    with pl(k, 4.35, -35.2, 0, 1., 1.0): k.put(cyl(1.02, 1.02, .16, 30, .04), 'any', color='#ff9ec4', c2='#ffffff', pat='stripe', map='cyl', rep=(16, 0), gloss=.4); k.put(cyl(.90, .90, .03, 28, .005), 'sea', (0, .15, 0), color='#5fd4f4'); k.push((0, .10, 0), -16, .34); bigduck(k, 1.45); k.pop()
    with pl(k, 6.7, -36.2, 0, .44, .8): mushroom(k, 2.5, 1.35, '#ff5a8a')
    with pl(k, 2.25, -34.6, 0, .40, .7): mushroom(k, 1.9, .95, '#12b8ae')
    with pl(k, 6.2, -34.4, -20, .44, .7): bucket(k)
    with pl(k, 1.05, -34.6, 26, .44, .4): flamingo(k, 1.2)
    with pl(k, 3.9, -37.4, -6, .44, .4): standsign(k, 'bigslide', 1.7, 1.75, 'purple')
    for i, (x, z, a) in enumerate(((3.0, -36.4, 60), (3.7, -36.9, -40), (5.2, -36.6, 20), (1.6, -36.4, 90), (4.9, -34.0, -80), (.4, -37.6, -60))): who(k, x, z, a, 490 + i * 7)
    boat(k, -5.6, -35.2, 20, '#ff7cb0', ('#8fe6d8', '#fff6e4'))
def v6(k):
    """노을 바닷가"""
    cross_(k, -40.0, X.octopus, .315)
    with pl(k, -2.75, -45.9, 10, .47, 1.5): surfhut(k, None)
    for x, z, h, l, a in ((-4.35, -46.7, 6.2, 1.2, 200), (-1.0, -46.5, 5.6, 1.0, 20), (-5.6, -42.4, 5.8, 1.2, 170), (-1.5, -41.9, 5.2, .9, 40), (-4.9, -47.6, 5.2, 1., 120), (3.9, -42.4, 5.8, 1.1, 10)):
        with pl(k, x, z, a, .43, .3): palm(k, h, l, int(z * 3 + x))
    for i, (x, z, c) in enumerate(((-3.45, -43.0, '#ff7a45'), (-4.85, -44.4, '#12b8ae'), (-1.65, -43.6, '#ff5a8a'))):
        with pl(k, x, z, 14, .46, .6): lounger(k.push((-.5, 0, 0)), '#ffffff', c, ['#ffd23e', '#ff7cb0', '#4cc3f5'][i]); k.pop(); parasol(k, c, '#fff6e4', 2.6, 1.5); lounger(k.push((.75, 0, .1)), c, '#fff6e4'); k.pop()
    with pl(k, -3.6, -44.65, -20, .62, .5): sandcastle(k, 1.1)
    with pl(k, -2.2, -41.6, 0, .46, .5): campfire(k, False); [logseat(k.push((1.5 * np.cos(a), 0, 1.5 * np.sin(a)), 90 - np.degrees(a))) or k.pop() for a in (.4, 2.4, 4.4)]
    for i, (x, z) in enumerate(((-5.3, -45.9), (-2.4, -44.4), (-4.2, -42.0), (-.75, -42.6), (-1.0, -44.9))): (starfish(k, .13, ['#ff8f4a', '#ff7cb0'][i % 2], (x, float(H((x, z))[0]) + .01, z)) if i % 2 else shell(k, .13, loc=(x, float(H((x, z))[0]), z), ry=i * 50))
    for i, (x, z, a) in enumerate(((-2.9, -43.9, 40), (-4.2, -43.6, -60), (-1.2, -44.2, 100), (-3.1, -42.1, 10), (3.8, -44.8, -70))): who(k, x, z, a, 640 + i * 7)
    with k.push((-7.7, .10, -44.0), 150, .72): whale(k, 1., spout=True)
    boat(k, -7.4, -41.0, -24, '#ff7a45', ('#ff7a45', '#fff6e4')); boat(k, 6.3, -43.4, 16, '#8f62f2', ('#ffc928', '#fff6e4'))
def v7(k):
    """나무 집 숲"""
    foot(k, -48.4, '#c98a4a')
    with pl(k, 3.0, -54.6, -8, .44, 1.4): treehouse(k, 0, None)
    with pl(k, 6.3, -51.6, -14, .56, 1.7): cliff(k, 5., 4.6, 2, 1.5)
    for x, z, h, sd in ((5.3, -55.6, 7.0, 3), (-4.9, -55.7, 6.0, 5)):
        with pl(k, x, z, 0, .42, 1.1): bigtree(k, h, .8, sd, 2.7, face=sd == 3)
    for i, (x, z, h, r, c) in enumerate(((4.4, -51.5, 1.5, .95, '#ff4d42'), (3.75, -51.0, 1.0, .65, '#ffb81f'), (1.75, -52.0, 1.1, .75, '#ff7cb0'), (4.95, -52.4, .8, .5, '#8f62f2'), (-3.3, -53.9, 1.2, .8, '#ff4d42'), (-3.8, -53.5, .8, .5, '#ffb81f'))):
        with pl(k, x, z, 0, .46, .35): shroom(k, h, r, c, seed=i, face=i in (0, 2))
    with pl(k, 1.9, -50.4, 18, .46, .8): tent(k, '#ff8f22', '#fff6e4')
    with pl(k, 2.95, -50.1, 0, .44, .4): campfire(k, False)
    with pl(k, .9, -53.6, -20, .46, .5): hollowlog(k)
    for i, (x, z, a) in enumerate(((2.4, -52.3, -40), (3.3, -52.9, 60), (2.3, -50.0, 90), (.4, -50.4, -60))): who(k, x, z, a, 710 + i * 7)
    boat(k, -5.9, -51.2, 14, '#52c648', ('#ffffff', '#52c648'))
def dome8(k, r=1.75):
    f0, kit.FINE[0] = kit.FINE[0], 1.
    """유리 돔 수족관(유리는 게임에서 따로 그린다)"""
    k.put(cyl(r * 1.10, r * 1.06, .22, 40, .05), 'any', color='#ffc23a', gloss=.8); k.put(cyl(r * .99, r * .99, .05, 36, .01), 'sand', (0, .20, 0), color='#ffe6b0'); f = lambda a, b: np.array([r * np.cos(b) * np.sin(a), .22 + r * np.sin(b), r * np.cos(b) * np.cos(a)])
    for i in range(10): a = i / 10 * TAU + .314; k.put(tube([f(a, b) for b in np.linspace(0, np.pi / 2, 13)], .032, 6, False), 'gold')
    for b in (.62, 1.12): k.put(tube([f(a, b) for a in np.linspace(0, TAU, 37)], .024, 5, False), 'gold')
    kit.FINE[0] = f0
    with k.push((0, .22 + r, 0), 0, .5): shell(k.push((0, .05, .1), R=rot(74, 0, 0)), .62, '#ff9ec4'); k.pop(); shiny(k, .20, 'gold', (0, .1, 0))
    for i, (x, z, s) in enumerate(((-.75, -.5, .44), (.75, -.55, .42), (-.85, .55, .30), (.9, .45, .32), (0, -.95, .40))): corals(k.push((x, .24, z), i * 70, s), i + 2, 2.0, 7); k.pop()
    kelp(k.push((.25, .24, -.55), 0, .28), 4., 2, 3); k.pop(); turtle(k, .34, (.15, .95, .35), 40, 14); [fish(k, .15, c, c2, 'stripe', (.95 * np.sin(a) * q, y, .95 * np.cos(a) * q), np.degrees(a) + 90, i) for i, (a, y, q, c, c2) in enumerate(((.6, .75, .9, '#ff8f22', '#fff6e4'), (1.9, 1.1, .8, '#ffc928', '#4cc3f5'), (3.4, .9, .9, '#ff5a8a', '#ffffff'), (4.6, 1.25, .6, '#8f62f2', '#ffc928'), (5.5, .7, .95, '#4cc3f5', '#ffffff')))]
def v8(k):
    """바닷속 수족관"""
    cross_(k, -55.1, X.ropearch, .30)
    with pl(k, -3.75, -61.5, 0, 1., 2.0): dome8(k)
    with pl(k, -3.75, -59.55, 0, .42, .5): signb(k, 'aquarium', 2.6, (0, 1.25, 0), 0, 'navy', .16); [k.put(cyl(.07, .07, 1.0, 8), 'gold', (x, 0, -.02)) for x in (-1.0, 1.0)]
    with pl(k, -6.35, -61.3, 24, .46, .9): dome(k, 1.5, (0, .9, 0), '#4cb0e8', '#8fdcff'); k.put(cyl(1.5, 1.5, .95, 24, .04), 'white'); k.put(plate(arch(.9, 1.0), .12, .03, False), 'any', (0, 0, 1.46), color='#2f6fc0'); [windowb(k, .5, .5, (1.5 * np.sin(a), .55, 1.5 * np.cos(a)), 'gold', kind='round', bars=False) for a in ()]
    with pl(k, -1.55, -62.6, 0, .50, .5): starfish(k.push((0, .7, 0), R=rot(80, 0, 0)), .75, '#ff6a8a'); k.pop(); k.put(cyl(.55, .45, .30, 18, .05), 'stoneb')
    for i, (x, z, s) in enumerate(((-1.35, -58.9, .46), (-5.7, -59.4, .50), (-1.9, -61.7, .40), (3.75, -61.7, .46), (3.6, -58.4, .42))):
        with pl(k, x, z, i * 60, s, .5): corals(k, i + 9, 2.2, 8)
    with pl(k, -6.9, -58.6, 0, .85, .8): lighthouse(k)
    for i, (x, z, a) in enumerate(((-3.1, -59.8, 20), (-1.9, -60.6, 100), (-5.0, -59.9, -30), (.2, -58.5, 40), (3.7, -60.4, -60))): who(k, x, z, a, 800 + i * 7)
    boat(k, 6.5, -60.0, -14, '#2f86e0', ('#4cc3f5', '#ffffff'))
def lighthouse(k, h=3.0):
    q = lathe([(0, 0), (.62, 0), (.60, .12), (.50, .16), (.36, h), (0, h)], 22, 50); k.put(q, 'any', color='#ff4d42', c2='#fffaf0', pat='stripe', uv=np.c_[q.uv[:, 1] * .62, q.uv[:, 0]], gloss=.3); k.put(cyl(.50, .46, .10, 20, .02), 'white', (0, h, 0)); k.put(cyl(.27, .27, .42, 14, .02), 'lit', (0, h + .10, 0), color='#ffe48a'); [k.put(cyl(.02, .02, .44, 5), 'white', (.28 * np.cos(a), h + .10, .28 * np.sin(a))) for a in np.arange(6) / 6 * TAU]; k.put(lathe([(0, .0), (.42, 0), (.36, .12), (.10, .36), (0, .44)], 18, 50), 'any', (0, h + .52, 0), color='#e2382c', gloss=.5); shiny(k, .07, 'gold', (0, h + 1.0, 0), seg=8); k.put(plate(arch(.30, .52), .06, .02, False), 'any', (0, .10, .575), color='#7a4a2a')
def v9(k):
    """등불 야시장"""
    cross_(k, -63.0, lambda k: X.lanterngate(k, .80, ('#2f8fd8', '#1f6cb8')), .36)
    for x, z, ry, sg, a, b, sd, gd in ((2.35, -69.9, 6, 'tea', '#c8362c', '#fff0d0', 1, 'tea'), (4.35, -70.6, -6, 'lantern', '#2f5fb0', '#ffe9b0', 2, 'tea'), (6.35, -69.2, -28, 'noodles', '#8f3fb0', '#fff0d0', 3, 'tea')):
        with pl(k, x, z, ry, .46, 1.0): stall(k, sg, a, b, sd, 3.3, gd)
    with pl(k, 5.55, -66.9, 0, .42, 1.2): wishtree(k)
    for i, (x, z, kd, c, s, a) in enumerate(((2.3, -66.5, 'fish', '#ff8f4a', .62, -30), (.95, -70.2, 'rabbit', '#fff0d8', .55, 30), (4.05, -66.3, 'rabbit', '#ffd0e0', .5, -20))):
        with pl(k, x, z, a, .8, .5): lanternanimal(k, kd, s, c)
    L = [((1.15, -66.6), (3.1, -67.0)), ((3.1, -67.0), (5.0, -68.4)), ((1.3, -69.0), (3.3, -69.0)), ((3.3, -69.0), (5.4, -69.4))]
    for a, b in L: A, B_ = [np.array([q[0], float(H(q)[0]) + 1.55, q[1]]) for q in (a, b)]; lanternrow(k, A, B_, .22, 6, LAN, .12, 2)
    for q in {q for ab in L for q in ab}:
        with pl(k, *q, 0, 1.): k.put(cyl(.035, .03, 1.6, 7), 'any', color='#c8362c'); shiny(k, .06, 'gold', (0, 1.62, 0), seg=8)
    for i in range(5): a = i * 1.31 + .3; p = NODE[8] + np.array([np.cos(a), np.sin(a)]) * 1.05; lanternboat(k, ['#ffc24a', '#ff8fb0', '#8fe0ff'][i % 3], (p[0], .02, p[1]), i * 70, .34, .5) if not (p[1] > -67.6 and abs(p[0] + 1.5) < .6) else None
    for i, (x, z, a) in enumerate(((2.7, -68.4, 20), (3.6, -68.7, -40), (1.6, -67.9, 90), (4.6, -68.9, 160), (3.0, -67.6, -100), (.2, -66.4, 30))): who(k, x, z, a, 900 + i * 7)
    boat(k, -6.0, -67.4, 16, '#c8362c', ('#ffc24a', '#fff0d0'))
def v10(k):
    """School Cup 경기장"""
    cross_(k, -72.4, X.cuparch, .36); cx, cz = NODE[9]; y = BASE
    with k.push((cx, y, cz)):
        pr = [(3.15, 0), (3.15, .30), (3.50, .30), (3.50, .58), (3.86, .58), (3.86, .86), (4.22, .86), (4.22, 1.14), (4.66, 1.14), (4.66, 1.42), (4.80, 1.42), (4.80, 0)]; a0 = 47
        f0, kit.FINE[0] = kit.FINE[0], 1.
        with k.push((0, 0, 0), a0): q = lathe(pr, 60, 35, np.radians(360 - 2 * a0)); k.put(q, 'any', color='#eef4ff', c2='#4c8ff0', pat='stripe', uv=np.c_[q.uv[:, 0] * 34, 0 * q.uv[:, 0]], gloss=.25)
        q = lathe([(4.80, 0), (4.86, .02), (4.86, 1.50), (4.76, 1.54), (4.70, 1.50), (4.70, 1.42)], 60, 35, np.radians(360 - 2 * a0)); k.push((0, 0, 0), a0); k.put(q, 'any', color='#2f5fc0', c2='#ffc23a', pat='stripe', uv=np.c_[q.uv[:, 1] * .7, q.uv[:, 0]], gloss=.4); k.pop(); kit.FINE[0] = f0
        for g in (-1, 1):                                                                             # 관중석 끝의 막음벽
            with k.push((0, 0, 0), 180 + g * (180 - a0) - 90): k.put(plate([(3.10, 0), (4.88, 0), (4.88, 1.62), (4.55, 1.66), (3.10, .46)], .14, .03), 'any', color='#2f6fe0', gloss=.4); shiny(k, .11, 'gold', (4.7, 1.76, 0), seg=9); shiny(k, .09, 'gold', (3.2, .58, 0), seg=9)
        i = 0
        for j, (r_, h_) in enumerate(((3.34, .30), (3.70, .58), (4.06, .86), (4.44, 1.14))):
            n = int(r_ * np.radians(360 - 2 * a0) / .33)
            for m in range(n):
                a = np.radians(a0 + 3 + (360 - 2 * a0 - 6) * (m + .5) / n); i += 1
                if (i * 7919) % 11 > 1: fan(k, r_ * np.sin(a), h_, r_ * np.cos(a), np.degrees(a) + 180, i * 31 + j, 1.05)
        for a in np.radians(np.linspace(a0 + 4, 360 - a0 - 4, 14)): k.push((4.78 * np.sin(a), 1.5, 4.78 * np.cos(a)), 0, .30); flagpole(k, 2.4, ['red', 'yellow', 'sky', 'pink'][int(np.degrees(a) * 7) % 4], 'white', 1, w=1.5); k.pop()
        with k.push((0, 1.36, -4.95), 0, .42): bigscreen(k, 6.4)
        for x, z in ((-4.3, -3.4), (4.3, -3.4)):
            with k.push((x, 0, z), -x * 7, .40): floodlight(k, 8.4, 0)
    with k.push((0, BASE, cz - 3.02 + .0), 0, .0001): pass
    with pl(k, -2.2, -83.3, 8, 1.05, 1.1, .0): trophy(k, 1.)
    with pl(k, 2.3, -83.4, -8, .46, .8): balloons(k, 9, ['yellow', 'red', 'white', 'sky'], 3.0, 5, .30)
    for x, s_ in ((-2.55, 1), (2.55, 2)):
        with pl(k, x, -73.6, 0, .45, .4): balloons(k, 7, ['yellow', 'sky', 'white', 'red'], 2.4, s_, .27)
    for x in (-5.9, 5.9):
        with pl(k, x, -74.8, -x * 3, .46, .8): tent(k, '#ff4d42' if x < 0 else '#2f86e0', '#fff6e4')
def pine(k, x, z, s, i):
    """멀리 보이는 작은 바늘잎나무"""
    for j, (y, r, h) in enumerate(((.10, .34, .58), (.42, .25, .52))): k.put(lathe([(0, 0), (r * s, .03), (0, h * s)], 9, 60), 'leafy', (x, .08 + y * s, z), (0, i * 40 + j * 20, 0), color=('#1f8a4c', '#2c9c54')[i % 2], c2='#58c65a')
def peak(k, x, z, r, h, sd):
    """만화 같은 눈 봉우리: 골이 진 비탈, 삐죽삐죽한 눈 갓, 발치의 숲"""
    g = np.random.default_rng(sd); n, m = 46, 19; a = np.arange(n + 1) / n * TAU; s_ = np.linspace(0, 1, m) ** .92; A, S_ = np.meshgrid(a, s_[::-1]); ph = g.uniform(0, 6, 5); wob = lambda A, f, p: 1 - np.abs(np.sin(A * f / 2 + p)) * 2; rid = .55 * wob(A, 5, ph[0]) + .30 * wob(A, 9, ph[1]) + .15 * wob(A, 15, ph[2]); f = np.maximum(1 - np.sqrt(S_ ** 2 + .012), 0) ** 1.04; h = h * .84; r = r * 1.04; y = h * np.clip(f * (1 + .17 * rid * np.sin(np.pi * np.clip(S_ * 1.15, 0, 1))), 0, 2); rr = r * S_ * (1 + .10 * np.sin(A * 3 + ph[3]) + .05 * np.sin(A * 5 + ph[4])); q = y / h + .085 * (np.abs((A * 7 / TAU + ph[0]) % 1 - .5) * 4 - 1) + .035 * np.sin(A * 17 + ph[1]); w = ss(.500, .535, q); y = y + .05 * h / 5 * w; rr = rr * (1 + .05 * w); V = np.c_[(rr * np.sin(A)).ravel(), y.ravel(), (rr * np.cos(A)).ravel()]; t = grid(n + 1, m); N_ = norms(V, t); N_ = N_ if N_[:, 1].mean() > 0 else -N_; o = np.cross(V[t[:, 1]] - V[t[:, 0]], V[t[:, 2]] - V[t[:, 0]]); t = np.where(((o * N_[t[:, 0]]).sum(1) < 0)[:, None], t[:, ::-1], t)
    qz = lambda x, k: np.round(x * k) / k; e = qz((y / h).ravel()[:, None], 10); rid = qz(rid, 2.5); w = qz(w, 3); c = lin('#7f8fd6') * (1 - ss(.1, .5, e)) + lin('#a99ae6') * ss(.1, .5, e); c = c * (.90 + .14 * rid.ravel()[:, None]); u = qz(ss(.20, .13, (y / h).ravel()[:, None] + .03 * np.sin(A.ravel()[:, None] * 6 + ph[2])), 2); c = c * (1 - u) + lin('#58bb4a') * u; w = w.ravel()[:, None]; c = np.clip(c * (1 - w) + np.array([[.94, .975, 1.]]) * w, 0, 1); k.put(Prim(V, t, N_), 'any', (x, .06, z), color=c, gloss=0.)
    for i in range(16): b = g.uniform(-1.9, 1.9); d = r * g.uniform(.86, 1.10); pine(k, x + d * np.sin(b), z + d * np.cos(b), g.uniform(.75, 1.2), i)
def v11(k):
    """다음 세계로 가는 산과 폭포"""
    for i, (x, z, r, h) in enumerate(((0, -96.4, 4.6, 7.4), (-4.4, -94.4, 3.8, 5.6), (4.5, -94.6, 3.9, 6.0), (-7.9, -91.6, 2.9, 3.7), (8.0, -91.8, 3.0, 3.9), (-2.6, -92.4, 2.3, 3.1), (2.9, -92.6, 2.3, 2.9))): peak(k, x, z, r, h, i + 3); FOOT.append((x, z, r))
    with k.push((0, .18, -90.6), 0, .74): cliff(k, 4.6, 4.8, 5, 2.0)
    with pl(k, 2.25, -86.2, -12, .52, .5): signb(k, 'ways', 1.7, (0, 1.5, 0), 0, 'woodd', .10); k.put(cyl(.06, .06, 1.6, 7), 'woodd', (0, 0, -.06))
def foot(k, z, c='#ffffff', w=.62):
    """물길 위의 작은 나무다리"""
    p, a = over(z); FOOT.append((p[0], z, 1.)); L = 1.35
    with k.push((p[0], BASE + .05, z), a):
        X_ = np.linspace(-L, L, 13); y = lambda x: .34 * np.cos(x / L * np.pi / 2) ** .9
        for u, v in zip(X_[:-1], X_[1:]): m = (u + v) / 2; box(k, (np.hypot(v - u, y(v) - y(u)) * .92, .05, w), (m, (y(u) + y(v)) / 2, 0), 'woodh', .01, (0, 0, np.degrees(np.arctan2(y(v) - y(u), v - u))))
        for g in (-1, 1): k.put(tube(np.c_[X_, y(X_) + .24, np.full(13, g * w * .47)], .026, 6), 'any', color=c); [k.put(cyl(.022, .018, .25, 6), 'any', (x, y(x), g * w * .47), color=c) for x in np.linspace(-L, L, 7)]; [shiny(k, .05, 'gold', (x, y(x) + .30, g * w * .47), seg=7) for x in (-L, L)]
def jetty(k, a, b, w=.42):
    a, b = np.array(a, float), np.array(b, float); L = np.linalg.norm(b - a); d = (b - a) / L; ry = np.degrees(np.arctan2(-d[1], d[0])); n = int(L / .15)
    for i in range(n): p = a + d * (i + .5) * .15; box(k, (.135, .045, w), (p[0], BASE + .04, p[1]), 'woodh', .008, (0, ry, 0))
    for t in np.linspace(.25, 1, max(2, int(L / .8))):
        for g in (-1, 1): p = a + d * L * t + np.array([-d[1], d[0]]) * g * w * .46; k.put(cyl(.045, .04, .95, 7), 'woodd', (p[0], -.5, p[1])); k.put(torus(.05, .018, 9, 5), 'white', (p[0], .30, p[1]))
def boat(k, x, z, ry, c, sail, s=.52):
    n0 = len(k.L); k.push((x, .02, z), ry, s); rowboat(k, c, '#fff6e4', 3.0, sail); k.pop(); w = (abs(x * 7.3 + z * 3.1) % 1) * .9 + .05
    for i in range(n0, len(k.L)): k.L[i] = np.full_like(k.L[i], 12); k.S[i] = np.full(len(k.S[i]), w)
def extras(k):
    for i, (x, z, rx, rz) in enumerate(ISLE):
        with pl(k, x, z, i * 70, .44, .5): palm(k, 5.4, 1.1, i + 2); rock(k.push((1.6, 0, .8)), .8, i); k.pop(); (chest(k.push((-1.1, 0, .9), 20), 1.1) or k.pop()) if i % 2 == 0 else (bush(k.push((-1.2, 0, .4)), .6, i, fl=('pink', 'yellow')), k.pop())
    with pl(k, 5.0, 1.0, 0, .92, .9): lighthouse(k)
    g = np.random.default_rng(3)
    for i in range(70):                                                                               # 물가의 바위와 물속 산호
        a = g.uniform(-96, 4); s_ = g.choice([-1, 1]); xs = np.linspace(0, 12, 121) * s_; t = tl(np.c_[xs, np.full(121, a)]); j = np.flatnonzero(t < g.uniform(-1.0, .1))
        if not len(j) or abs(xs[j[0]]) < 3: continue
        x = xs[j[0]]; p = (x, a)
        if dc(p)[0] < .8: continue
        if i % 3 == 0: k.push((x, float(H(p)[0]) - .02, a), i * 40, g.uniform(.40, .62)); f0, kit.FINE[0] = kit.FINE[0], .55; corals(k, i, 1.8, 5); kit.FINE[0] = f0; k.pop()
        else: k.push((x, float(H(p)[0]) - .02, a), i * 40, 1.); rock(k, g.uniform(.16, .34), i, .8, '#c9c4bc', '#9a9aa8'); k.pop()
SPEC = [('round', 'round', 'blossom', 'cone'), ('lime', 'round', 'tall'), ('gold', 'round', 'gold', 'cone'), ('round', 'lime', 'tall'), ('blossom', 'teal', 'blossom'), ('round', 'lime'), ('cone', 'cone', 'round', 'tall'), ('teal', 'round', 'teal'), ('round', 'teal', 'blossom'), ('round', 'cone', 'gold'), ('tall', 'cone', 'round', 'tall')]
TONE_ = dict(round=('#2f9a3f', '#93dd4e'), blossom=('#ff7fb6', '#ffd0e2'), lime=('#7cc63c', '#cdea5c'), cone=('#1f8a4c', '#58c65a'), tall=('#258a45', '#6fcf55'), teal=('#1c9a7c', '#74dca0'), gold=('#f0992a', '#ffd45a'))
def plant(k):
    """빈 풀밭에 나무·덤불·꽃·바위를 심는다. 물길을 가리지 않게, 키가 큰 것은 물길 바로 앞에 두지 않는다"""
    g = np.random.default_rng(11); T_ = []; n = 0; foot_ = np.array(FOOT)
    P_ = np.c_[g.uniform(-8.6, 8.6, 5200), g.uniform(-97, 3.4, 5200)]; dg, dp, d, t = dgrass(P_), dpath(P_), dc(P_), tl(P_)
    for i, p in enumerate(P_):
        if dg[i] < .22 or dp[i] > -.22 or d[i] < .45 or (len(foot_) and (np.hypot(*(foot_[:, :2] - p).T) - foot_[:, 2]).min() < .15): continue
        z = zone(p[1]); far = abs(p[0]) > 3; r = g.uniform(.42, .72); h = g.uniform(1.25, 2.05); back = np.c_[np.full(9, p[0]), p[1] - np.linspace(.2, h * 1.05, 9)]; hid = dc(back).min() < .25; big = not hid and g.random() < .55
        need = r * 1.45 if big else .26
        if T_ and min(np.hypot(a - p[0], b - p[1]) - (c + need) * (.72 if big else .8) for a, b, c in T_) < 0: continue
        T_.append((p[0], p[1], need)); n += 1; kd = SPEC[z][g.integers(len(SPEC[z]))]
        with pl(k, p[0], p[1], g.uniform(0, 360), 1.):
            if big: q = h * (1.25 if kd in ('cone', 'tall') else 1.); k.push(sc=.44); tree(k, q / .44, i, r / .44 * (.8 if kd in ('cone', 'tall') else 1.), *TONE_[kd], kind=kd if kd in ('cone', 'tall') else 'round'); k.pop()
            elif g.random() < .60: bush(k.push(sc=1.), g.uniform(.17, .28), i, *TONE_[kd if kd not in ('cone', 'tall') else 'round'], fl=[('pink', 'white'), ('yellow', 'white'), ('red', 'yellow'), None][g.integers(4)], n=5); k.pop()
            elif g.random() < .55: [daisy(k, ['pink', 'yellow', 'white', 'red'][g.integers(4)], .16, .55, (g.uniform(-.2, .2), 0, g.uniform(-.2, .2)), ry=g.uniform(0, 90), tilt=20) for _ in range(4)]
            else: rock(k, g.uniform(.12, .22), i, .75, '#d2cdc4', '#a5a3ae')
    print('심은 것', n)
# ══ 월드 2 「Jungle River」의 섬: 같은 물길, 다른 마을(ISLE2=1 로 굽는다) ══
J2 = bool(os.environ.get('ISLE2')); SUF = 'b' if J2 else ''
if J2:
    ZONE = [('#3fae3c', '#98dc48', 0.), ('#35a840', '#8cd64a', 0.), ('#4aa83a', '#b0d850', .2), ('#2f9c48', '#7fd04a', 0.), ('#44a63e', '#a8d84e', .2), ('#58b84a', '#b4e060', 0.), ('#2a9444', '#74c848', 0.), ('#3aa03e', '#96d44c', .2), ('#2f9c48', '#88d04a', 0.), ('#46a640', '#a6d850', .2), ('#2a9a52', '#78cc4c', 0.)]
    EDGE = [('#d9d4c4', '#8fae74'), ('#e0c890', '#b98a4a'), ('#cfc8b4', '#8f958a'), ('#d9d4c4', '#6fae5a'), ('#cfc8b4', '#c9a24a'), ('#f0cf98', '#c98a4a'), ('#d9d4c4', '#8fae74'), ('#cfc8b4', '#8f958a'), ('#e0c890', '#b98a4a'), ('#cfc8b4', '#ffc23a'), ('#d9d4c4', '#6fae5a')]
    SPEC = [('round', 'teal', 'tall'), ('lime', 'round', 'tall'), ('round', 'teal'), ('tall', 'round', 'teal', 'tall'), ('round', 'lime', 'teal'), ('lime', 'round'), ('tall', 'teal', 'round', 'tall'), ('teal', 'round', 'tall'), ('round', 'teal', 'lime'), ('round', 'teal', 'tall'), ('tall', 'teal', 'round', 'tall')]
def j1(k):
    """나루터: 배가 닿는 곳"""
    with pl(k, 3.5, -5.0, -24, .44, 1.2): stilthut(k, 1)
    with pl(k, 5.0, -3.6, 30, .44, .6): banana(k, 2.8, 1)
    with pl(k, 2.4, -2.4, -12, .50, .5): signb(k, 'ways', 1.5, (0, 1.5, 0), 0, 'woodd', .10); k.put(cyl(.06, .06, 1.6, 7), 'woodd', (0, 0, -.06))
    for i, (x, z, a) in enumerate(((2.3, -4.2, -60), (4.4, -6.3, 40), (1.6, -6.0, -30))): who(k, x, z, a, 1400 + i * 7)
    for x, z in ((2.0, -5.2), (4.9, -5.6)):
        with pl(k, x, z, 0, .44, .2): torch(k, 1.9, True)
    boat(k, -4.6, -2.6, 24, '#ff8f22', ('#ffffff', '#ff8f22'))
def j2(k):
    """바나나 숲"""
    foot(k, -8.4, '#c98a4a')
    with pl(k, -3.6, -12.2, 20, .44, 1.2): stilthut(k, 2, c='#ff7cb0')
    for i, (x, z, h) in enumerate(((-2.2, -10.4, 2.9), (-4.9, -10.8, 3.2), (-5.2, -13.2, 2.8), (-2.4, -13.6, 3.0), (-6.0, -11.8, 3.1))):
        with pl(k, x, z, i * 50, .50, .5): banana(k, h, i + 3)
    for i, (x, z, a) in enumerate(((-2.6, -11.8, 60), (-4.4, -13.6, -20))): who(k, x, z, a, 1440 + i * 7, item='hat' if i else '')
def j3(k):
    """돌 문과 기둥"""
    with pl(k, 3.8, -20.4, -18, .44, 1.3): stonearch(k, 3.0, 3.3, 1)
    for i, (x, z, h, b) in enumerate(((2.3, -19.2, 2.4, True), (5.4, -19.4, 3.2, False), (5.6, -21.6, 1.7, True), (2.5, -21.8, 3.0, False))):
        with pl(k, x, z, 0, .44, .35): pillar(k, h, .30, b, i)
    with pl(k, 4.4, -22.6, -30, .40, .7): idol(k, 2.7, 1)
    for i, (x, z, a) in enumerate(((3.0, -21.0, -40), (4.6, -19.0, 50))): who(k, x, z, a, 1470 + i * 7, item='camera' if i else '')
def j4(k):
    """폭포 언덕"""
    foot(k, -24.2, '#c98a4a')
    with pl(k, -4.9, -28.6, 24, .58, 1.8): cliff(k, 5.4, 5.0, 21, 1.6)
    for x, z, h, sd in ((-6.4, -30.6, 6.6, 31), (-2.9, -30.9, 6.0, 33)):
        with pl(k, x, z, 0, .42, 1.1): bigtree(k, h, .8, sd, 2.7, face=sd == 31)
    for i, (x, z) in enumerate(((-3.0, -26.6), (-6.6, -27.2))):
        with pl(k, x, z, 0, .42, .5): bamboo(k, 5, 5.2, i)
def j5(k):
    """계단 신전"""
    with pl(k, 4.3, -36.8, -22, .40, 2.3): temple(k, 7.2, 4, 1)
    for x, z in ((2.3, -35.0), (2.6, -38.4)):
        with pl(k, x, z, 0, .44, .2): torch(k, 1.9, True)
    for i, (x, z, a) in enumerate(((2.6, -36.6, -70), (6.4, -34.2, 30), (2.2, -37.6, -50))): who(k, x, z, a, 1500 + i * 7, item='flag' if i == 0 else '')
    with pl(k, 6.5, -39.0, 10, .50, .5): banana(k, 2.9, 9)
def j6(k):
    """모닥불 모래밭"""
    foot(k, -40.4, '#c98a4a')
    with pl(k, -4.4, -44.4, 0, .46, .5): campfire(k, True)
    for i, a in enumerate((-70, 20, 110, 200)):
        with pl(k, -4.4 + .75 * np.cos(np.radians(a)), -44.4 + .75 * np.sin(np.radians(a)), 90 - a, .44, .3): logseat(k, 1.1)
    with pl(k, -6.4, -46.2, 30, .46, 1.0): surfhut(k)
    for i, (x, z, s) in enumerate(((-2.6, -46.4, 3), (-6.9, -43.0, 5), (-2.4, -42.6, 7))):
        with pl(k, x, z, i * 80, .44, .5): palm(k, 5.2, 1.1, s)
    with pl(k, -3.2, -47.2, -30, .44, .8): hammock(k)
    for i, (x, z, a) in enumerate(((-3.7, -43.6, 150), (-5.2, -45.0, 20), (-3.6, -45.4, -110))): who(k, x, z, a, 1530 + i * 7)
    boat(k, -7.6, -41.6, -20, '#4cc3f5', ('#ffffff', '#4cc3f5'))
def j8(k):
    """큰 돌 얼굴"""
    foot(k, -56.4, '#c98a4a')
    with pl(k, -3.9, -61.2, 26, .42, 1.6): idol(k, 5.2, 9)
    for i, (x, z) in enumerate(((-5.9, -60.0), (-2.2, -62.8), (-5.6, -62.6))):
        with pl(k, x, z, 0, .42, .5): bamboo(k, 5, 5.4, i + 3)
    for x, z in ((-2.6, -60.0), (-5.0, -59.2)):
        with pl(k, x, z, 0, .44, .2): torch(k, 1.9, True)
    for i, (x, z, a) in enumerate(((-2.9, -61.4, 50), (-4.6, -59.6, 10))): who(k, x, z, a, 1560 + i * 7, item='camera' if i == 0 else '')
def j9(k):
    """기둥 집 마을"""
    foot(k, -64.4, '#c98a4a')
    for i, (x, z, a, c) in enumerate(((3.2, -67.6, -20, '#12b8ae'), (5.6, -68.6, -34, '#ff8f22'), (4.2, -70.2, -14, '#ffd23f'))):
        with pl(k, x, z, a, .40, 1.0): stilthut(k, 4 + i, c=c)
    for i, (x, z, h) in enumerate(((2.2, -69.6, 2.8), (6.6, -66.6, 3.0))):
        with pl(k, x, z, i * 60, .50, .5): banana(k, h, i + 13)
    for i, (x, z, a) in enumerate(((2.4, -68.2, -50), (4.6, -66.6, 30), (2.9, -66.2, -20))): who(k, x, z, a, 1590 + i * 7, item='flag' if i == 1 else '')
    boat(k, 7.9, -64.6, -24, '#ff7cb0', ('#ffffff', '#ff7cb0'))
def j10(k):
    """강 경주가 열리는 돌 마당"""
    cross_(k, -72.4, X.stonearch if hasattr(X, 'stonearch') else X.ropearch, .36); cx, cz = NODE[9]
    for i in range(10):
        a = np.radians(60 + i * 26.7); x, z = cx + 4.1 * np.cos(a), cz - 3.8 * np.sin(a)
        with pl(k, x, z, 0, .46, .4): pillar(k, 3.0 if i % 2 == 0 else 2.0, .30, i % 2 == 1, i); i % 2 == 0 and torch(k, 1.2, True, (0, 3.5, 0))
    with pl(k, 0, -82.6, 0, .40, 2.2): temple(k, 7.0, 3, 5, '#7fe8ff')
    for i, (x, z, a) in enumerate(((-3.2, -75.0, 60), (3.3, -75.2, -60), (-3.6, -78.6, 80), (3.7, -78.8, -80), (-2.2, -80.4, 30), (2.3, -80.5, -30))): who(k, x, z, a, 1620 + i * 7, item=['flag', '', 'camera', 'flag', '', 'hat'][i])
def extras2(k):
    for i, (x, z, rx, rz) in enumerate(ISLE):
        with pl(k, x, z, i * 70, .44, .5): palm(k, 5.4, 1.1, i + 2); rock(k.push((1.6, 0, .8)), .8, i); k.pop(); (idol(k.push((-1.1, 0, .6), 20, .6), 2.2, i) or k.pop()) if i % 2 == 0 else (bush(k.push((-1.2, 0, .4)), .6, i, fl=('pink', 'yellow')), k.pop())
    g = np.random.default_rng(3)
    for i in range(70):
        a = g.uniform(-96, 4); s_ = g.choice([-1, 1]); xs = np.linspace(0, 12, 121) * s_; t = tl(np.c_[xs, np.full(121, a)]); j = np.flatnonzero(t < g.uniform(-1.0, .1))
        if not len(j) or abs(xs[j[0]]) < 3: continue
        x = xs[j[0]]; p = (x, a)
        if dc(p)[0] < .8: continue
        k.push((x, float(H(p)[0]) - .02, a), i * 40, 1.); rock(k, g.uniform(.16, .34), i, .8, '#b9b3a2', '#8e9486'); k.pop()
# ══ 월드 3 「Coral Bay」의 섬: 같은 물길, 산호와 등대와 난파선(ISLE3=1 로 굽는다) ══
J3 = bool(os.environ.get('ISLE3'))
if J3:
    SUF = 'c'
    ZONE = [('#e9cc86', '#f7e6b4', 0.), ('#5cc060', '#b4e870', .3), ('#ecd08c', '#f8e8b8', 0.), ('#58bc5c', '#aee46c', .2), ('#e6c880', '#f6e2ac', 0.), ('#e9cc86', '#f7e6b4', 0.), ('#4fb85a', '#a8e068', .3), ('#ecd08c', '#f8e8b8', 0.), ('#5cc060', '#b4e870', .4), ('#e6c880', '#f6e2ac', 0.), ('#58bc5c', '#aee46c', .2)]
    EDGE = [('#fff6ee', '#ff8fa4'), ('#fff6ee', '#2fd0b8'), ('#fff6ee', '#ffb347'), ('#fff6ee', '#b46af2'), ('#fff6ee', '#ff8fa4'), ('#f0cf98', '#c98a4a'), ('#fff6ee', '#2fd0b8'), ('#fff6ee', '#ffd23e'), ('#fff6ee', '#ff8fa4'), ('#ffffff', '#ff4d42'), ('#fff6ee', '#2fd0b8')]
    SPEC = [('lime', 'blossom'), ('lime', 'round', 'blossom'), ('blossom', 'lime'), ('round', 'lime', 'tall'), ('lime', 'blossom'), ('lime', 'round'), ('tall', 'lime', 'round'), ('blossom', 'lime'), ('round', 'lime', 'blossom'), ('lime', 'blossom'), ('tall', 'lime', 'round', 'blossom')]
def c1(k):
    """등대 나루"""
    with pl(k, 4.0, -5.2, -24, .40, 1.2): beacon(k, 9.0)
    with pl(k, 2.4, -2.4, -12, .50, .5): signb(k, 'ways', 1.5, (0, 1.5, 0), 0, 'woodd', .10); k.put(cyl(.06, .06, 1.6, 7), 'woodd', (0, 0, -.06))
    for i, (x, z, h) in enumerate(((5.6, -3.4, 5.4), (2.2, -6.4, 5.0), (6.0, -6.6, 5.6))):
        with pl(k, x, z, i * 70, .43, .3): palm(k, h, 1.0, i + 31)
    for i, (x, z, a) in enumerate(((2.3, -4.2, -60), (4.6, -7.0, 40), (1.6, -5.6, -30))): who(k, x, z, a, 2400 + i * 7)
    boat(k, -4.6, -2.6, 24, '#ff7c8a', ('#ffffff', '#ff7c8a'))
def c2(k):
    """알록달록 오두막"""
    foot(k, -8.4, '#ff8fa4')
    for i, (x, z, c) in enumerate(((-2.6, -11.0, '#ff7c8a'), (-4.2, -11.6, '#2fd0b8'), (-5.8, -12.4, '#b46af2'))):
        with pl(k, x, z, 16, .46, .7): beachhut(k, c, '#fff6e4', seed=i + 3)
    for i, (x, z, h) in enumerate(((-2.2, -13.6, 5.4), (-5.2, -10.2, 5.8), (-6.4, -14.0, 5.2))):
        with pl(k, x, z, i * 80, .43, .3): palm(k, h, 1.1, i + 37)
    with pl(k, -3.8, -13.8, 14, .46, .6): lounger(k.push((-.5, 0, 0)), '#ffffff', '#ff7c8a', '#ffd23e'); k.pop(); parasol(k, '#2fd0b8', '#fff6e4', 2.6, 1.5)
    for i, (x, z, a) in enumerate(((-2.6, -12.6, 60), (-4.8, -13.4, -20))): who(k, x, z, a, 2440 + i * 7, item='ice' if i else '')
def c3(k):
    """산호 뜰"""
    for i, (x, z, w, n) in enumerate(((2.6, -19.4, 2.6, 9), (4.6, -20.6, 3.0, 11), (3.2, -22.0, 2.4, 8), (5.6, -22.4, 2.2, 7))):
        with pl(k, x, z, -20, .62, .8): corals(k, i * 3 + 70, w, n)
    with pl(k, 4.0, -18.6, -30, .60, .6): clam(k, 1.4, '#ff9ec6')
    for i, (x, z) in enumerate(((2.2, -20.8), (5.8, -19.2), (4.4, -23.0))): starfish(k, .16, ['#ff8f4a', '#ff7cb0'][i % 2], (x, float(H((x, z))[0]) + .01, z))
    for i, (x, z, a) in enumerate(((3.0, -20.8, -40), (5.0, -18.8, 50))): who(k, x, z, a, 2470 + i * 7, item='camera' if i else '')
def c4(k):
    """난파선 모래톱"""
    foot(k, -24.2, '#c98a4a')
    with pl(k, -4.6, -29.2, 30, .36, 1.9, -.12): shipwreck(k, 1.0)
    with pl(k, -2.6, -27.0, 20, .60, .5): chest(k, 1.2)
    with pl(k, -6.2, -26.6, 0, .50, .4): anchor(k, 1.3)
    for i, (x, z) in enumerate(((-2.4, -30.4), (-2.9, -31.0))):
        with pl(k, x, z, i * 40, .50, .3): (barrel(k) if i else crate(k, .7))
    for i, (x, z, h) in enumerate(((-6.6, -30.8, 5.4), (-2.2, -28.6, 5.0))):
        with pl(k, x, z, i * 90, .43, .3): palm(k, h, 1.0, i + 43)
    for i, (x, z, a) in enumerate(((-3.2, -27.8, 40), (-5.6, -27.4, -30))): who(k, x, z, a, 2500 + i * 7, item='hat' if i == 0 else 'flag')
def c5(k):
    """바위 웅덩이"""
    for i, (x, z, r) in enumerate(((3.4, -36.0, 1.5), (5.4, -37.6, 1.2), (3.0, -38.6, 1.0))):
        with pl(k, x, z, i * 50, .52, .9, .02): tidepool(k, r, i + 3)
    for i, (x, z, c) in enumerate(((5.6, -35.0, '#ff7c8a'), (2.4, -34.6, '#ffd23e'))):
        with pl(k, x, z, 14, .46, .6): parasol(k, c, '#fff6e4', 2.6, 1.5); lounger(k.push((.75, 0, .1)), c, '#fff6e4'); k.pop()
    for i, (x, z, h) in enumerate(((6.4, -38.8, 5.6), (2.2, -37.4, 5.0), (6.6, -34.2, 5.2))):
        with pl(k, x, z, i * 60, .43, .3): palm(k, h, 1.1, i + 47)
    for i, (x, z, a) in enumerate(((4.4, -35.2, -70), (4.6, -38.6, 30), (2.2, -36.2, -50))): who(k, x, z, a, 2530 + i * 7, item='cup' if i == 0 else '')
def c8(k):
    """진주 조개"""
    foot(k, -56.4, '#ff8fa4')
    with pl(k, -3.9, -61.2, 26, .46, 1.6): clam(k, 3.4, '#b9a0ff', 52)
    for i, (x, z, w, n) in enumerate(((-5.9, -60.0, 2.2, 7), (-2.2, -62.8, 2.4, 8), (-5.6, -62.8, 2.0, 6))):
        with pl(k, x, z, 20, .60, .7): corals(k, i * 5 + 80, w, n)
    for x, z in ((-2.6, -60.0), (-5.0, -59.2)):
        with pl(k, x, z, 0, .44, .2): torch(k, 1.9, True)
    for i, (x, z, a) in enumerate(((-2.9, -61.4, 50), (-4.6, -59.6, 10))): who(k, x, z, a, 2560 + i * 7, item='camera' if i == 0 else '')
def c9(k):
    """바닷가 마을"""
    foot(k, -64.4, '#2fd0b8')
    for i, (x, z, a, c) in enumerate(((3.2, -67.6, -20, '#ffd23e'), (5.6, -68.6, -34, '#ff7c8a'), (4.2, -70.2, -14, '#2fd0b8'))):
        with pl(k, x, z, a, .46, .8): beachhut(k, c, '#fff6e4', seed=i + 7)
    with pl(k, 2.4, -66.2, -30, .46, .5): guardtower(k, '#ff7c8a')
    for i, (x, z, h) in enumerate(((2.2, -69.6, 5.2), (6.6, -66.6, 5.6))):
        with pl(k, x, z, i * 60, .43, .3): palm(k, h, 1.0, i + 53)
    for i, (x, z, a) in enumerate(((2.8, -68.4, -50), (4.6, -66.6, 30), (5.0, -69.6, -20))): who(k, x, z, a, 2590 + i * 7, item='flag' if i == 1 else '')
    boat(k, 7.9, -64.6, -24, '#ffd23e', ('#ffffff', '#ffd23e'))
def c10(k):
    """만(灣) 시합이 열리는 등대 마당"""
    cross_(k, -72.4, X.ropearch, .36); cx, cz = NODE[9]
    for i in range(10):
        a = np.radians(60 + i * 26.7); x, z = cx + 4.1 * np.cos(a), cz - 3.8 * np.sin(a)
        with pl(k, x, z, 0, .46, .4): flagpole(k, 4.4, ['#ff7c8a', '#2fd0b8', '#ffd23e', '#b46af2'][i % 4], '#ffffff', i)
    with pl(k, 0, -82.8, 0, .52, 1.6): beacon(k, 10.5, '#2f86d8')
    for i, (x, z, w) in enumerate(((-2.6, -82.0, 2.4), (2.6, -82.2, 2.4))):
        with pl(k, x, z, 0, .60, .7): corals(k, i * 5 + 90, w, 8)
    for i, (x, z, a) in enumerate(((-3.2, -75.0, 60), (3.3, -75.2, -60), (-3.6, -78.6, 80), (3.7, -78.8, -80), (-2.2, -80.4, 30), (2.3, -80.5, -30))): who(k, x, z, a, 2620 + i * 7, item=['flag', '', 'camera', 'flag', '', 'hat'][i])
def extras3(k):
    for i, (x, z, rx, rz) in enumerate(ISLE):
        with pl(k, x, z, i * 70, .44, .5): palm(k, 5.4, 1.1, i + 2); rock(k.push((1.6, 0, .8)), .8, i, c='#ffb4a0', c2='#e07c7c'); k.pop(); corals(k.push((-1.1, 0, .6), 20, 1.3), i + 60, 2.0, 6); k.pop()
    g = np.random.default_rng(5)
    for i in range(70):
        a = g.uniform(-96, 4); s_ = g.choice([-1, 1]); xs = np.linspace(0, 12, 121) * s_; t = tl(np.c_[xs, np.full(121, a)]); j = np.flatnonzero(t < g.uniform(-1.0, .1))
        if not len(j) or abs(xs[j[0]]) < 3: continue
        x = xs[j[0]]; p = (x, a)
        if dc(p)[0] < .8: continue
        k.push((x, float(H(p)[0]) - .02, a), i * 40, 1.); (rock(k, g.uniform(.16, .34), i, .8, '#ffc0ac', '#e08888') if i % 3 else starfish(k, .2, '#ff8f4a', (0, .04, 0))); k.pop()
# ══ 월드 4 「Frosty Fjord」의 섬: 같은 물길, 눈 마을과 이글루와 빙산(ISLE4=1 로 굽는다) ══
J4 = bool(os.environ.get('ISLE4'))
if J4:
    SUF = 'd'; W_, W2_ = ('#f4f9ff', '#ffffff', 0.), ('#e4f0fc', '#fbfdff', 0.)
    ZONE = [W_, W2_, W_, W2_, W_, W_, W2_, W_, W2_, W_, W2_]
    EDGE = [('#ffffff', '#3f8fe0'), ('#ffffff', '#12a8b8'), ('#ffffff', '#ff4d42'), ('#ffffff', '#3f8fe0'), ('#ffffff', '#b46af2'), ('#e8f2fc', '#7fb0dc'), ('#ffffff', '#12a8b8'), ('#ffffff', '#ffd23e'), ('#ffffff', '#3f8fe0'), ('#ffffff', '#ff4d42'), ('#ffffff', '#12a8b8')]
    SPEC = [('cone',), ('cone', 'round'), ('cone',), ('cone', 'round'), ('cone',), ('cone',), ('cone', 'round'), ('cone',), ('cone', 'round'), ('cone',), ('cone',)]
    TONE_ = dict(TONE_, cone=('#2f8f7c', '#f4fbff'), round=('#e6f1fc', '#ffffff'))
def f1(k):
    """통나무집 나루"""
    with pl(k, 4.2, -5.2, -24, .40, 1.2): logcabin(k, seed=1)
    with pl(k, 2.4, -2.4, -12, .50, .5): signb(k, 'ways', 1.5, (0, 1.5, 0), 0, 'woodd', .10); k.put(cyl(.06, .06, 1.6, 7), 'woodd', (0, 0, -.06))
    for i, (x, z, h) in enumerate(((5.9, -3.2, 4.4), (2.2, -6.4, 4.0), (6.2, -6.8, 4.8))):
        with pl(k, x, z, i * 70, .43, .3): pine_(k, h, i + 31)
    with pl(k, 2.6, -4.6, 20, .40, .3): snowman_(k, 1.)
    for i, (x, z, a) in enumerate(((2.0, -3.6, -60), (4.6, -7.2, 40), (1.6, -5.8, -30))): who(k, x, z, a, 2800 + i * 7)
def f2(k):
    """이글루 마을"""
    foot(k, -8.4, '#3f8fe0')
    for i, (x, z, s) in enumerate(((-2.8, -11.2, .85), (-4.8, -12.0, 1.05), (-6.2, -13.6, .75))):
        with pl(k, x, z, 16, s, .8): igloo_(k)
    for i, (x, z, h) in enumerate(((-2.2, -13.8, 4.2), (-5.6, -10.2, 4.6), (-6.8, -11.6, 4.0))):
        with pl(k, x, z, i * 80, .43, .3): pine_(k, h, i + 37)
    with pl(k, -3.6, -13.6, 30, .46, .3): sled(k)
    for i, (x, z, a) in enumerate(((-2.6, -12.8, 60), (-4.4, -13.8, -20))): who(k, x, z, a, 2840 + i * 7, item='cup' if i else '')
def f3(k):
    """눈사람 뜰"""
    for i, (x, z, s, c, h) in enumerate(((2.8, -19.6, .62, '#ff4d42', '#2f5fc0'), (4.6, -20.6, .46, '#2fd0b8', '#b46af2'), (3.6, -22.0, .36, '#ffd23e', '#ff4d42'), (5.6, -22.2, .52, '#ff7cb0', '#2fd0b8'))):
        with pl(k, x, z, -20 + i * 15, s, .5): snowman_(k, 1., c, h)
    for i, (x, z, r) in enumerate(((2.2, -21.2, .9), (5.8, -19.4, 1.1), (4.4, -23.2, .8))):
        with pl(k, x, z, 0, .5, .3): mound(k, r, i)
    for i, (x, z, a) in enumerate(((3.6, -20.4, -40), (5.0, -18.8, 50))): who(k, x, z, a, 2870 + i * 7, item='camera' if i else '')
def f4(k):
    """빙산 기슭"""
    foot(k, -24.2, '#12a8b8')
    with pl(k, -4.6, -29.0, 30, .62, 1.8): berg(k, 1., 3)
    with pl(k, -2.6, -27.2, 60, .40, .6): berg(k, 1., 5, '#c8f0f4', '#7fd8dc')
    with pl(k, -6.4, -26.8, 0, .46, .6): igloo_(k)
    for i, (x, z, h) in enumerate(((-6.6, -30.8, 4.4), (-2.2, -29.6, 4.0))):
        with pl(k, x, z, i * 90, .43, .3): pine_(k, h, i + 43)
    for i, (x, z, a) in enumerate(((-3.4, -26.2, 40), (-5.4, -27.6, -30))): who(k, x, z, a, 2900 + i * 7, item='hat' if i == 0 else 'flag')
def f5(k):
    """모닥불 터"""
    with pl(k, 4.0, -36.6, 0, .60, .8): campfire(k, True)
    for i, a in enumerate((20, 140, 260)):
        with pl(k, 4.0 + 1.0 * np.cos(np.radians(a)), -36.6 + 1.0 * np.sin(np.radians(a)), 90 - a, .52, .3): logseat(k, 1.2)
    with pl(k, 5.8, -34.8, -30, .36, 1.0): logcabin(k, '#c98a4a', '#a0632c', '#2f86d8', 2)
    for i, (x, z, h) in enumerate(((6.6, -38.6, 4.6), (2.2, -34.6, 4.0), (2.4, -38.8, 4.2))):
        with pl(k, x, z, i * 60, .43, .3): pine_(k, h, i + 47)
    for i, (x, z, a) in enumerate(((3.0, -35.4, -70), (5.2, -37.6, 30), (2.8, -37.6, -50))): who(k, x, z, a, 2930 + i * 7, item='cup' if i == 0 else '')
def f8(k):
    """얼음 벼랑"""
    foot(k, -56.4, '#3f8fe0')
    with pl(k, -4.2, -62.0, 20, .34, 1.8): icewall(k, 8.0, 7.0, 81)
    with pl(k, -2.4, -60.2, 0, .40, .5): berg(k, .8, 7)
    for x, z in ((-2.6, -58.8), (-5.4, -59.0)):
        with pl(k, x, z, 0, .44, .2): torch(k, 1.9, True)
    with pl(k, -5.6, -60.4, 30, .44, .3): snowman_(k, 1., '#2fd0b8', '#ff4d42')
    for i, (x, z, a) in enumerate(((-3.2, -59.6, 50), (-4.6, -59.4, 10))): who(k, x, z, a, 2960 + i * 7, item='camera' if i == 0 else '')
def f9(k):
    """눈 덮인 마을"""
    foot(k, -64.4, '#ff4d42')
    for i, (x, z, a, c) in enumerate(((3.2, -67.6, -20, '#ff4d42'), (5.6, -68.8, -34, '#2f86d8'), (4.0, -70.4, -14, '#2fbf6a'))):
        with pl(k, x, z, a, .32, .9): logcabin(k, ['#b5713f', '#c98a4a', '#a86a3c'][i], ['#8c5228', '#a0632c', '#7d4a22'][i], c, i + 7)
    for i, (x, z, h) in enumerate(((2.2, -69.6, 4.2), (6.8, -66.6, 4.6), (2.4, -66.0, 4.0))):
        with pl(k, x, z, i * 60, .43, .3): pine_(k, h, i + 53)
    with pl(k, 5.0, -66.4, 40, .46, .3): sled(k, '#ffd23e')
    for i, (x, z, a) in enumerate(((2.8, -68.6, -50), (4.4, -66.4, 30), (5.4, -70.2, -20))): who(k, x, z, a, 2990 + i * 7, item='flag' if i == 1 else '')
def f10(k):
    """피오르 시합이 열리는 얼음 마당"""
    cross_(k, -72.4, lambda k: X.lanterngate(k, .80, ('#3f8fe0', '#1f5fb0'), 'gogo'), .36); cx, cz = NODE[9]
    for i in range(10):
        a = np.radians(60 + i * 26.7); x, z = cx + 4.1 * np.cos(a), cz - 3.8 * np.sin(a)
        with pl(k, x, z, 0, .46, .4): flagpole(k, 4.4, ['#3f8fe0', '#ff4d42', '#ffd23e', '#2fd0b8'][i % 4], '#ffffff', i)
    with pl(k, 0, -83.0, 0, .52, 1.8): icewall(k, 7.0, 6.0, 91)
    for i, (x, z, s) in enumerate(((-2.8, -82.0, .8), (2.8, -82.2, .8))):
        with pl(k, x, z, i * 40, .46, .7): berg(k, s, i + 11)
    for i, (x, z, a) in enumerate(((-3.2, -75.0, 60), (3.3, -75.2, -60), (-3.6, -78.6, 80), (3.7, -78.8, -80), (-2.2, -80.4, 30), (2.3, -80.5, -30))): who(k, x, z, a, 3020 + i * 7, item=['flag', '', 'camera', 'flag', '', 'hat'][i])
def extras4(k):
    for i, (x, z, rx, rz) in enumerate(ISLE):
        with pl(k, x, z, i * 70, .50, .5): berg(k, .9, i + 20); pine_(k.push((1.7, 0, .6)), 4.0, i); k.pop(); mound(k.push((-1.3, 0, .7)), .8, i); k.pop()
    g = np.random.default_rng(5)
    for i in range(70):
        a = g.uniform(-96, 4); s_ = g.choice([-1, 1]); xs = np.linspace(0, 12, 121) * s_; t = tl(np.c_[xs, np.full(121, a)]); j = np.flatnonzero(t < g.uniform(-1.0, .1))
        if not len(j) or abs(xs[j[0]]) < 3: continue
        x = xs[j[0]]; p = (x, a)
        if dc(p)[0] < .8: continue
        k.push((x, float(H(p)[0]) - .02, a), i * 40, 1.); (rock(k, g.uniform(.16, .34), i, .8, '#e8f4ff', '#a8cdf0') if i % 3 else mound(k, .3, i)); k.pop()
# ══ 월드 5 「Sunken City」의 섬: 같은 물길, 대리석 기둥과 둥근 지붕과 황금 궁전(ISLE5=1 로 굽는다) ══
J5 = bool(os.environ.get('ISLE5'))
if J5:
    SUF = 'e'; A_, B_ = ('#e6dcb8', '#f6efd2', 0.), ('#58bca0', '#a4e4c4', .25)
    ZONE = [A_, B_, A_, B_, A_, A_, B_, A_, B_, A_, B_]
    EDGE = [('#f7f5ec', '#2fc4c0'), ('#f7f5ec', '#ffc62e'), ('#f7f5ec', '#b46af2'), ('#f7f5ec', '#2fc4c0'), ('#f7f5ec', '#ff7cb0'), ('#f0e4c0', '#c9a24a'), ('#f7f5ec', '#2fc4c0'), ('#f7f5ec', '#ffc62e'), ('#f7f5ec', '#b46af2'), ('#fff4d8', '#ffc62e'), ('#f7f5ec', '#2fc4c0')]
    SPEC = [('teal', 'lime'), ('teal', 'round', 'blossom'), ('teal', 'lime'), ('round', 'teal', 'tall'), ('teal', 'blossom'), ('teal', 'round'), ('tall', 'teal', 'round'), ('blossom', 'teal'), ('round', 'teal', 'blossom'), ('teal', 'gold'), ('tall', 'teal', 'round')]
def s1_(k):
    """기둥 나루"""
    with pl(k, 4.2, -5.0, -24, .40, 1.4): colonnade(k, 4, 1.5, 4.2, 1)
    with pl(k, 2.4, -2.4, -12, .50, .5): signb(k, 'ways', 1.5, (0, 1.5, 0), 0, 'woodd', .10); k.put(cyl(.06, .06, 1.6, 7), 'woodd', (0, 0, -.06))
    for i, (x, z, h, b) in enumerate(((2.2, -6.2, 2.6, True), (6.2, -6.8, 3.4, False), (5.9, -3.0, 1.8, True))):
        with pl(k, x, z, i * 30, .43, .3): mcol(k, h, .28, b, i)
    for i, (x, z, a) in enumerate(((2.3, -4.2, -60), (4.6, -7.2, 40), (1.6, -5.6, -30))): who(k, x, z, a, 3500 + i * 7)
    boat(k, -4.6, -2.6, 24, '#2fc4c0', ('#ffffff', '#ffc62e'))
def s2_(k):
    """종탑 마당"""
    foot(k, -8.4, '#2fc4c0')
    with pl(k, -4.4, -11.8, 16, .40, 1.3): mdome(k, 2.4, 3.0)
    for i, (x, z, h, b) in enumerate(((-2.2, -13.6, 3.0, False), (-6.6, -13.8, 2.0, True), (-2.4, -10.4, 1.6, True))):
        with pl(k, x, z, i * 30, .43, .3): mcol(k, h, .28, b, i + 5)
    with pl(k, -6.2, -10.6, 0, .5, .5): corals(k, 73, 2.2, 7)
    for i, (x, z, a) in enumerate(((-2.8, -12.4, 60), (-4.4, -14.2, -20))): who(k, x, z, a, 3540 + i * 7, item='camera' if i else '')
def s3_(k):
    """조각상 뜰"""
    with pl(k, 4.0, -20.4, -20, .40, .9): tridentstatue(k, 1.)
    for i, (x, z, w, n) in enumerate(((2.4, -19.4, 2.2, 7), (5.6, -22.0, 2.4, 8), (2.8, -22.2, 2.0, 6))):
        with pl(k, x, z, -20, .56, .7): corals(k, i * 3 + 170, w, n)
    with pl(k, 5.6, -19.0, -30, .56, .5): clam(k, 1.3, '#ffd23e')
    for i, (x, z, a) in enumerate(((3.0, -21.2, -40), (5.0, -20.6, 50))): who(k, x, z, a, 3570 + i * 7, item='flag' if i else '')
def s4_(k):
    """무너진 신전"""
    foot(k, -24.2, '#ffc62e')
    with pl(k, -4.4, -28.8, 24, .40, 1.5): colonnade(k, 5, 1.4, 4.4, 9)
    with pl(k, -4.6, -30.6, 24, .40, 1.2): colonnade(k, 3, 1.4, 3.2, 13, False)
    with pl(k, -2.6, -27.0, 20, .56, .5): chest(k, 1.2)
    for i, (x, z, h) in enumerate(((-6.8, -27.0, 3.6), (-2.2, -30.4, 3.2))):
        with pl(k, x, z, 0, .46, .3): kelp(k, h, i + 31, 3)
    for i, (x, z, a) in enumerate(((-3.2, -27.8, 40), (-5.8, -27.2, -30))): who(k, x, z, a, 3600 + i * 7, item='hat' if i == 0 else 'cup')
def s5_(k):
    """둥근 지붕 마을"""
    for i, (x, z, r, c) in enumerate(((3.4, -35.6, 2.0, '#ff9ec6'), (5.6, -37.6, 1.6, '#b46af2'), (3.0, -38.6, 1.3, '#2fc4c0'))):
        with pl(k, x, z, i * 20 - 20, .40, r * .5): mdome(k, r, r * 1.15, dict(color=c, c2='#ffffff', gloss=.5))
    for i, (x, z, h, b) in enumerate(((6.6, -35.0, 2.8, False), (2.2, -34.4, 1.8, True))):
        with pl(k, x, z, 0, .43, .3): mcol(k, h, .28, b, i + 21)
    for i, (x, z, a) in enumerate(((4.6, -35.2, -70), (4.6, -39.0, 30), (2.0, -36.8, -50))): who(k, x, z, a, 3630 + i * 7, item='cup' if i == 0 else '')
def s8_(k):
    """조개 문"""
    foot(k, -56.4, '#b46af2')
    with pl(k, -4.0, -61.0, 26, .46, 1.4): shellgate(k, 3.4, 4.2)
    for i, (x, z, w, n) in enumerate(((-6.0, -60.0, 2.2, 7), (-2.2, -62.8, 2.4, 8))):
        with pl(k, x, z, 20, .56, .7): corals(k, i * 5 + 180, w, n)
    with pl(k, -5.8, -62.6, 0, .50, .5): clam(k, 1.6, '#b9a0ff', 50)
    for i, (x, z, a) in enumerate(((-2.9, -60.4, 50), (-4.8, -59.4, 10))): who(k, x, z, a, 3660 + i * 7, item='camera' if i == 0 else '')
def s9_(k):
    """옛이야기 벽"""
    foot(k, -64.4, '#2fc4c0')
    with pl(k, 4.2, -68.6, -24, .40, 1.5): colonnade(k, 5, 1.5, 4.4, 41)
    with pl(k, 3.0, -66.2, -30, .40, .8): mdome(k, 1.6, 2.0, dict(color='#ffc62e', c2='#ffe680', gloss=.8))
    for i, (x, z, h) in enumerate(((2.2, -69.8, 3.4), (6.6, -66.4, 3.8))):
        with pl(k, x, z, 0, .46, .3): kelp(k, h, i + 41, 3)
    for i, (x, z, a) in enumerate(((2.8, -68.0, -50), (4.8, -66.6, 30), (5.4, -70.4, -20))): who(k, x, z, a, 3690 + i * 7, item='flag' if i == 1 else '')
    boat(k, 7.9, -64.6, -24, '#ffc62e', ('#ffffff', '#2fc4c0'))
def s10_(k):
    """도시 시합이 열리는 황금 궁전 마당"""
    cross_(k, -72.4, X.ropearch, .36); cx, cz = NODE[9]
    for i in range(10):
        a = np.radians(60 + i * 26.7); x, z = cx + 4.1 * np.cos(a), cz - 3.8 * np.sin(a)
        with pl(k, x, z, 0, .46, .4): flagpole(k, 4.4, ['#2fc4c0', '#ffc62e', '#b46af2', '#ff7cb0'][i % 4], '#ffffff', i)
    with pl(k, 0, -83.2, 0, .44, 2.0): mdome(k, 3.4, 3.8, dict(color='#ffc62e', c2='#ffe680', gloss=.8))
    for i, (x, z) in enumerate(((-2.9, -81.6), (2.9, -81.8))):
        with pl(k, x, z, 0, .40, .5): tridentstatue(k, .8)
    for i, (x, z, a) in enumerate(((-3.2, -75.0, 60), (3.3, -75.2, -60), (-3.6, -78.6, 80), (3.7, -78.8, -80), (-2.2, -79.8, 30), (2.3, -79.9, -30))): who(k, x, z, a, 3720 + i * 7, item=['flag', '', 'camera', 'flag', '', 'hat'][i])
def extras5(k):
    for i, (x, z, rx, rz) in enumerate(ISLE):
        with pl(k, x, z, i * 70, .44, .5): mcol(k, 3.2, .3, i % 2 == 0, i); mcol(k.push((1.4, 0, .5)), 1.8, .3, True, i + 3); k.pop(); corals(k.push((-1.1, 0, .6), 20, 1.3), i + 190, 2.0, 6); k.pop()
    g = np.random.default_rng(5)
    for i in range(70):
        a = g.uniform(-96, 4); s_ = g.choice([-1, 1]); xs = np.linspace(0, 12, 121) * s_; t = tl(np.c_[xs, np.full(121, a)]); j = np.flatnonzero(t < g.uniform(-1.0, .1))
        if not len(j) or abs(xs[j[0]]) < 3: continue
        x = xs[j[0]]; p = (x, a)
        if dc(p)[0] < .8: continue
        k.push((x, float(H(p)[0]) - .02, a), i * 40, 1.); (rock(k, g.uniform(.16, .34), i, .8, '#e6efe8', '#a8c8c0') if i % 3 else starfish(k, .2, '#ffc62e', (0, .04, 0))); k.pop()
# ══ 월드 6 「World Championship」의 섬: 스플래시 스쿨 섬이 세계 대회 날을 맞아 깃발과 천막으로 꾸며졌다(ISLE6=1 로 굽는다) ══
J6 = bool(os.environ.get('ISLE6'))
if J6:
    SUF = 'f'; EDGE = [('#fffaf0', '#ff4d42'), ('#fffaf0', '#ffc62e'), ('#fffaf0', '#2f6fe0'), ('#fffaf0', '#52c648'), ('#fffaf0', '#ff7cb0'), ('#fffaf0', '#ff8f22'), ('#fffaf0', '#8f62f2'), ('#fffaf0', '#4cc3f5'), ('#fffaf0', '#ffc62e'), ('#fff4d8', '#c8242e'), ('#fffaf0', '#2f6fe0')]
    P_, G_ = ('#f0dcae', '#fff1d2', 0.), ('#4fb83e', '#a8e250', .2); ZONE = [G_, P_, G_, G_, P_, G_, G_, P_, P_, G_, G_]
    SPEC = [('round', 'blossom', 'gold'), ('gold', 'round', 'blossom'), ('gold', 'round', 'lime'), ('round', 'lime', 'blossom'), ('blossom', 'gold', 'round'), ('round', 'gold'), ('gold', 'blossom', 'round'), ('blossom', 'round', 'gold'), ('gold', 'round', 'blossom'), ('round', 'gold', 'blossom'), ('round', 'blossom', 'gold')]
    NAT_ = [('#ff4d42', '#ffffff', 'stripe'), ('#2f6fe0', '#ffd23e', 'check'), ('#52c648', '#ffd23e', 'dots'), ('#ffffff', '#ff4d42', 'dots'), ('#ff8f22', '#2f9f4a', 'stripe'), ('#8f62f2', '#ffffff', 'check'), ('#4cc3f5', '#ffffff', 'stripe'), ('#ffc928', '#ff4d42', 'stripe'), ('#ff7cb0', '#ffffff', 'dots'), ('#1f3468', '#ffd23e', 'stripe')]
def extras6(k):
    """단계마다 나라 깃발 넷, 길가에 천막과 풍선"""
    for i, (cx, cz) in enumerate(NODE[:9]):
        for j, a in enumerate((35, 145, 215, 325)):
            x, z = cx + 2.5 * np.cos(np.radians(a)), cz - 2.3 * np.sin(np.radians(a)); c = NAT_[(i * 3 + j) % 10]
            if dc((x, z))[0] < .5: continue
            with pl(k, x, z, 0, .40, .2): flagpole(k, 4.6, c[0], c[1], i + j, c[2], 1.3)
    for i, (x, z, c) in enumerate(((5.6, -8.0, '#ff4d42'), (-5.8, -16.0, '#2f86e0'), (5.8, -24.0, '#ffc928'), (-5.6, -32.0, '#52c648'), (5.6, -40.0, '#ff7cb0'), (-5.8, -48.0, '#8f62f2'), (5.6, -56.0, '#ff8f22'), (-5.6, -64.0, '#4cc3f5'))):
        if dc((x, z))[0] < .9: continue
        with pl(k, x, z, 90 if x > 0 else -90, .36, .9): tent(k, c)
        with pl(k, x * .82, z + 1.6, 0, .40, .3): balloons(k, 7, seed=i)
# ── 월드 4 의 여섯째·일곱째 마을(전에는 야자수 모래밭과 초록 숲을 빌려 썼다) ──
def f6(k):
    """얼음낚시 터"""
    foot(k, -40.4, '#3f8fe0')
    with pl(k, -4.4, -44.4, 0, 1., .9): k.put(cyl(.62, .62, .05, 26, .01), 'any', (0, .0, 0), color='#bfe6ff', c2='#e8f6ff', pat='tile', map='top', rep=(2, 2), gloss=.8); k.put(cyl(.20, .20, .06, 16, .005), 'sea', (0, .005, 0), color='#2f86c8')
    for i, a in enumerate((-60, 60, 180)):
        with pl(k, -4.4 + .78 * np.cos(np.radians(a)), -44.4 + .78 * np.sin(np.radians(a)), 90 - a, .44, .3): logseat(k, 1.1)
    with pl(k, -6.5, -46.3, 30, .30, 1.1): igloo_(k, 3.2)
    with pl(k, -2.6, -46.8, -20, .34, .9): logcabin(k, '#b5713f', '#8c5228', '#ffd23e', 5)
    for i, (x, z, h) in enumerate(((-2.4, -42.6, 4.4), (-7.0, -43.2, 4.8), (-5.0, -47.6, 4.2), (-1.6, -45.2, 3.8))):
        with pl(k, x, z, i * 70, .43, .3): pine_(k, h, i + 61)
    with pl(k, -6.2, -44.4, 40, .44, .3): snowman_(k, 1., '#ff4d42', '#2f5fc0')
    with pl(k, -3.2, -43.4, -30, .46, .3): sled(k, '#ff4d42')
    for x, z in ((-3.3, -45.6), (-5.6, -43.0)):
        with pl(k, x, z, 0, .44, .2): torch(k, 1.9, True)
    for i, (x, z, a) in enumerate(((-3.7, -43.9, 150), (-5.2, -45.0, 20), (-3.6, -45.2, -110))): who(k, x, z, a, 3130 + i * 7, item='cup' if i == 1 else '')
def f7(k):
    """눈 숲과 얼음 언덕"""
    foot(k, -48.4, '#12a8b8')
    with pl(k, 6.3, -51.6, -14, .50, 1.7): icewall(k, 6.0, 5.2, 71)
    for i, (x, z, h) in enumerate(((5.3, -55.6, 6.4), (3.2, -55.4, 5.6), (1.6, -54.6, 4.8), (4.4, -53.4, 5.2), (-4.9, -55.7, 5.6), (-3.4, -53.8, 4.6), (2.2, -52.2, 4.2))):
        with pl(k, x, z, i * 50, .43, .5): pine_(k, h, i + 71)
    with pl(k, 3.0, -51.2, -12, .34, .9): logcabin(k, '#c98a4a', '#a0632c', '#ff4d42', 11)
    with pl(k, 1.9, -50.4, 18, .30, .8): igloo_(k, 2.6)
    for i, (x, z, s) in enumerate(((4.9, -50.4, .7), (.9, -53.4, .6), (-3.9, -52.4, .7))):
        with pl(k, x, z, i * 60, .46, .5): berg(k, s, i + 31)
    with pl(k, 3.9, -52.6, 20, .44, .3): snowman_(k, 1.1, '#2fd0b8', '#ff4d42')
    with pl(k, 2.95, -53.6, 0, .50, .4): campfire(k, True)
    for i, (x, z, a) in enumerate(((2.4, -52.9, -40), (3.5, -53.2, 60), (2.3, -50.9, 90), (.4, -50.6, -60))): who(k, x, z, a, 3160 + i * 7, item='flag' if i == 3 else '')
# ── 월드 6 의 마을들: 세계 대회가 열리는 날의 잔치 섬 ──
def disc(k, r, a, b, rep=3): k.put(cyl(r, r, .06, 32, .01), 'any', (0, -.03, 0), color=a, c2=b, pat='tile', map='top', rep=(rep, rep))
def g2(k):
    """선수촌: 나라마다 하나씩 천막"""
    cross_(k, -8.0, X.bridge, .345)
    with pl(k, -2.75, -11.75, 0, .52, 1.0): disc(k, 2.3, '#c8242e', '#fff4d8'); disc(k, 2.0, '#fff4d8', '#ffc928'); fountain(k, 1.55)
    for i, (x, z, ry, a) in enumerate(((-5.5, -12.9, 20, '#ff4d42'), (-3.7, -14.5, 6, '#2f6fe0'), (-1.5, -14.3, -8, '#52c648'), (-6.3, -10.4, 34, '#ffc928'), (-4.6, -9.6, 10, '#8f62f2'))):
        with pl(k, x, z, ry, .50, .9): tent(k, a, '#fff6e4', 2.8, 2.3)
    with pl(k, -1.3, -10.1, 20, .44, .6): longtable(k, 4.4, '#2f6fe0', 2, 4)
    with pl(k, 3.9, -13.4, -20, .46, .4): ballooncart(k, 5)
    for i, (x, z, a) in enumerate(((-3.6, -10.7, 40), (-1.7, -11.6, 100), (-3.4, -13.0, -30), (3.6, -11.0, -60), (-.5, -9.9, 20), (-5.0, -11.4, 70))): who(k, x, z, a, 4130 + i * 7, item=['flag', '', 'cup', '', 'flag', 'hat'][i])
    jetty(k, (3.9, -10.4), (6.2, -10.0)); boat(k, 5.6, -11.3, -16, '#c8242e', ('#ffffff', '#ffc928')); boat(k, 6.8, -14.2, 24, '#2f6fe0', ('#ffffff', '#2f6fe0'))
def g3(k):
    """세계 먹거리 잔치"""
    foot(k, -16.4, '#ffc928')
    for i, (x, z, ry, sg, c, top) in enumerate(((2.6, -22.3, 8, 'pizza', '#c8242e', lambda k: pizza(k, .9, (74, 0, 0), (0, 1.35, 0))), (5.6, -21.6, -22, 'burgers', '#2f6fe0', lambda k: burger(k.push((0, 1.0, 0)), 1.2) or k.pop()), (6.2, -18.9, -70, 'ice', '#ff7cb0', lambda k: icecream(k.push((0, .9, 0)), .9) or k.pop()))):
        with pl(k, x, z, ry, .44, 1.0): foodtruck(k, sg, c, '#fff6e4', top, i + 3, None)
    for i, (x, z, c) in enumerate(((4.3, -20.2, '#ffc928'), (2.5, -20.0, '#52c648'), (3.5, -18.6, '#c8242e'), (1.5, -18.4, '#2f6fe0'))):
        with pl(k, x, z, 25 * i, .44, .5): cafeset(k, i + 4, c, '#fff6e4', (c, '#fff6e4'), 0)
    L = (((1.2, -19.2), (2.9, -23.3)), ((2.9, -23.3), (6.6, -22.6)), ((6.6, -22.6), (7.0, -18.0)))
    for a_, b_ in L: A, B_ = [np.array([q[0], float(H(q)[0]) + 1.75, q[1]]) for q in (a_, b_)]; flags(k, A, B_, .30, 12)
    for q in {q for ab in L for q in ab}:
        with pl(k, *q, 0, 1.): k.put(cyl(.035, .03, 1.78, 7), 'white'); shiny(k, .06, 'gold', (0, 1.8, 0), seg=8)
    for i, (x, z, a_) in enumerate(((3.6, -20.9, 80), (2.0, -19.4, -40), (4.4, -19.3, 160), (5.2, -20.6, 100), (3.1, -19.6, -80), (.4, -21.4, -60))): who(k, x, z, a_, 4250 + i * 7, item='cup' if i == 2 else '')
    boat(k, -5.7, -21.0, 24, '#ffc928', ('#c8242e', '#fff6e4'))
def g4(k):
    """응원 언덕: 큰 화면 앞의 돗자리들"""
    foot(k, -24.4, '#c8242e')
    with pl(k, -4.3, -29.6, 28, .40, 1.3): bigscreen(k, 6.4, 'welcome')
    for i, (x, z, c, ry) in enumerate(((-2.4, -26.6, '#ff4d42', 10), (-5.9, -26.7, '#2f6fe0', -14), (-2.0, -30.6, '#52c648', 24), (-6.3, -31.6, '#ffc928', 0))):
        with pl(k, x, z, ry, .46, .8): picnic(k, c, 2, i + 9)
    for i, (x, z) in enumerate(((-.55, -26.1), (3.55, -26.0), (-.45, -30.4))):
        with pl(k, x, z, 0, .46, .3): balloons(k, 7, seed=i + 20)
    with pl(k, -3.9, -32.9, -10, .44, .5): ballooncart(k, 9)
    for i, (x, z, r_) in enumerate(((-3.0, -24.95, 6), (-5.6, -24.95, -4))):
        with pl(k, x, z, r_, .44): fence(k, 4.4, 'white')
    kite(k, (-2.2, 3.5, -30.6), .55, '#c8242e', '#ffc928', 18, seed=1); kite(k, (-6.6, 3.9, -28.2), .55, '#2f6fe0', '#ffffff', -14, seed=4, pat='stripe'); kite(k, (4.4, 2.7, -30.0), .48, '#52c648', '#fff6e4', 24, seed=7)
    for i, (x, z, a) in enumerate(((-3.4, -27.8, 200), (-4.6, -27.4, 170), (-2.0, -29.0, 220), (3.7, -29.4, 60), (-5.6, -29.0, 150))): who(k, x, z, a, 4370 + i * 7, item='flag' if i % 2 == 0 else '')
    boat(k, 6.4, -27.4, -20, '#ffffff', ('#c8242e', '#fff6e4'))
def g5(k):
    """몸 푸는 연습 못"""
    foot(k, -32.4, '#2f6fe0')
    with pl(k, 4.2, -35.6, 0, 1., 1.4): k.put(rbox((2.5, .16, 1.5), .10, 3), 'any', (0, .0, 0), color='#fffaf0', c2='#2f6fe0', pat='tile', map='top', rep=(8, 5), gloss=.3); k.put(rbox((2.2, .04, 1.2), .06, 3), 'sea', (0, .075, 0), color='#3fc6f0'); [k.put(tube([(-1.08, .11, z), (1.08, .11, z)], .018, 5), 'any', color=c) for z, c in ((-.3, '#ff4d42'), (0, '#ffc928'), (.3, '#ff4d42'))]
    with pl(k, 4.2, -38.2, 0, .34, 1.4): stand(k, 7.6, 3, 31, '#c8242e', '#fff4d8', ('#ffc928', '#fffaf0'), .9)
    with pl(k, 6.9, -36.0, -70, .40, .6): guardtower(k, '#2f6fe0')
    with pl(k, 1.5, -37.6, 30, .40, .8): lockers(k, 4.4, 4)
    with pl(k, 6.3, -33.9, -20, .44, .7):
        parasol(k, '#ffc928', '#fff6e4', 2.6, 1.45, 8)
        for x, c, c2 in ((-1.05, '#c8242e', '#fff6e4'), (.95, '#2f6fe0', '#fff6e4')): lounger(k.push((x, 0, .1), 8 * x), c, c2); k.pop()
    with pl(k, 1.9, -34.3, 14, .44, .4): standsign(k, 'swim10', 1.5, 1.75, 'navy')
    for i, (x, z, a) in enumerate(((2.6, -36.6, 60), (5.6, -36.9, -40), (2.4, -35.0, 90), (5.9, -35.0, -80), (.4, -37.6, -60))): who(k, x, z, a, 4490 + i * 7, item='hat' if i == 0 else '')
    boat(k, -5.6, -35.2, 20, '#2f6fe0', ('#ffc928', '#fff6e4'))
def g6(k):
    """마스코트 마당"""
    foot(k, -40.4, '#52c648')
    with pl(k, -4.4, -44.6, 0, 1., 1.2): disc(k, 1.25, '#ffc928', '#fff4d8', 4); k.put(cyl(.62, .70, .30, 24, .04), 'any', color='#c8242e', c2='#fff4d8', pat='stripe', map='cyl', rep=(14, 0), gloss=.3); k.push((0, .30, 0), 20, .30); bigduck(k, 1.5, '#2f6fe0'); k.pop()
    for i, a in enumerate((30, 150, 270)):
        with pl(k, -4.4 + 1.55 * np.cos(np.radians(a)), -44.6 + 1.55 * np.sin(np.radians(a)), 90 - a, .44, .4): bench(k, ['#c8242e', '#2f6fe0', '#52c648'][i], 1.8)
    for i, (x, z) in enumerate(((-2.4, -42.7), (-6.6, -42.9), (-6.7, -46.6), (-2.3, -46.7))):
        with pl(k, x, z, 0, .55, .3): pinwheel(k, 1.5, .46, (('#ff4d42', '#ffd23e', '#12b8ae', '#ff7cb0'), ('#4cc3f5', '#ffffff', '#ff8f22', '#ffffff'))[i % 2])
    for i, (x, z, c) in enumerate(((-6.9, -44.7, '#ff7cb0'), (-1.9, -44.6, '#4cc3f5'))):
        with pl(k, x, z, 90 if x < -4 else -90, .46, .5): cannon(k, c)
    with pl(k, -3.0, -47.6, -20, .46, .5): ballooncart(k, 3)
    for i, (x, z, a) in enumerate(((-3.4, -43.4, 150), (-5.4, -46.0, 20), (-3.2, -45.8, -110), (-5.6, -43.4, 100))): who(k, x, z, a, 4530 + i * 7, item='camera' if i == 0 else '')
    boat(k, -7.6, -41.6, -20, '#52c648', ('#ffffff', '#52c648'))
def g7(k):
    """횃불 언덕"""
    foot(k, -48.4, '#ffc928')
    with pl(k, 4.6, -54.2, 0, .30, 1.2):
        q = lathe([(0, 0), (1.5, 0), (1.5, .4), (1.1, .55), (.62, 3.6), (.9, 3.9), (1.25, 4.5), (1.05, 4.5), (.6, 4.0), (0, 4.0)], 26); k.put(q, 'any', color='#fff4d8', c2='#ffc23a', pat='stripe', uv=np.c_[q.uv[:, 1] * 5, q.uv[:, 0]], gloss=.5)
        k.put(blob((.72, 1.25, .72), .22, 5, 14, 9), 'lit', (0, 5.2, 0), color='#ffb030'); k.put(blob((.42, .85, .42), .2, 9, 12, 8), 'lit', (0, 5.3, 0), color='#fff0a0')
    for i, a in enumerate(np.radians(np.arange(0, 360, 45))):
        x, z = 4.6 + 1.9 * np.cos(a), -54.2 + 1.7 * np.sin(a)
        if dc((x, z))[0] > .6:
            with pl(k, x, z, 0, .40, .2): flagpole(k, 3.8, NAT_[i][0], NAT_[i][1], i, NAT_[i][2], 1.3)
    for x, z in ((2.9, -51.6), (3.6, -52.4), (1.9, -50.6)):
        with pl(k, x, z, 0, .44, .2): torch(k, 1.9, True)
    with pl(k, 6.3, -51.0, -30, .46, .8): tent(k, '#c8242e', '#fff6e4')
    with pl(k, -4.6, -55.2, 20, .34, 1.2): stand(k, 6.0, 3, 61, '#2f6fe0', '#fff4d8', ('#ffc928', '#fffaf0'), .9)
    for i, (x, z, a) in enumerate(((2.6, -52.5, 40), (3.2, -53.4, 70), (2.1, -51.2, 30), (.6, -50.6, -60))): who(k, x, z, a, 4710 + i * 7, item='flag' if i < 2 else '')
    boat(k, -5.9, -51.2, 14, '#ffc928', ('#ffffff', '#c8242e'))
def g8(k):
    """메달 마당"""
    cross_(k, -55.1, X.ropearch, .30)
    with pl(k, -3.75, -61.0, 0, .52, 1.0): disc(k, 2.4, '#2f6fe0', '#fff4d8'); disc(k, 2.05, '#fff4d8', '#ffc928')
    with pl(k, -3.75, -61.7, 0, .46, 1.0): podium(k, 1.15); [animal(k, 4810 + i * 11, (x, h, 0), 0, 1.0, 'stand', near=False, mini=True, item='cup' if i == 0 else 'flag') for i, (x, h) in enumerate(((0, 1.05), (-1.15, .72), (1.15, .50)))]
    with pl(k, -3.75, -63.4, 0, .34, 1.4): stand(k, 8.0, 3, 81, '#c8242e', '#fff4d8', ('#ffc928', '#fffaf0'), .9)
    for x in (-6.4, -1.2):
        with pl(k, x, -62.4, (x + 3.75) * -8, .34, .5): floodlight(k, 8.4, 0)
    with pl(k, -6.2, -59.3, 0, .9, .6): trophy(k, 1.)
    for i, (x, z) in enumerate(((-1.4, -59.0), (-6.0, -61.0))):
        with pl(k, x, z, 0, .46, .3): balloons(k, 7, seed=i + 40)
    for i, (x, z, a) in enumerate(((-3.0, -59.6, 180), (-4.4, -59.5, 170), (-2.0, -60.2, 200), (.2, -58.5, 40), (3.7, -60.4, -60))): who(k, x, z, a, 4800 + i * 7, item='camera' if i < 2 else '')
    boat(k, 6.5, -60.0, -14, '#2f6fe0', ('#ffc928', '#ffffff'))
def g9(k):
    """잔치 광장: 등불 줄과 대포"""
    cross_(k, -63.0, lambda k: X.lanterngate(k, .80, ('#c8242e', '#8f1a22')), .36)
    for i, (x, z, ry, c) in enumerate(((2.4, -69.9, 6, '#c8242e'), (4.5, -70.6, -6, '#2f6fe0'), (6.4, -69.2, -28, '#52c648'))):
        with pl(k, x, z, ry, .50, .9): tent(k, c, '#fff6e4', 2.8, 2.3)
    with pl(k, 5.3, -66.9, 0, .46, 1.0): disc(k, 1.7, '#ffc928', '#fff4d8', 4); fountain(k, 1.2)
    for i, (x, z, c) in enumerate(((2.3, -66.4, '#ff7cb0'), (1.0, -70.2, '#ffc928'), (6.9, -67.4, '#4cc3f5'))):
        with pl(k, x, z, 40 * i - 30, .50, .5): cannon(k, c)
    L = [((1.15, -66.6), (3.1, -67.3)), ((3.1, -67.3), (5.0, -68.6)), ((1.3, -69.0), (3.3, -69.0)), ((3.3, -69.0), (5.4, -69.4))]
    for a, b in L: A, B_ = [np.array([q[0], float(H(q)[0]) + 1.55, q[1]]) for q in (a, b)]; lanternrow(k, A, B_, .22, 6, LAN, .12, 2)
    for q in {q for ab in L for q in ab}:
        with pl(k, *q, 0, 1.): k.put(cyl(.035, .03, 1.6, 7), 'any', color='#c8242e'); shiny(k, .06, 'gold', (0, 1.62, 0), seg=8)
    for i, (x, z, a) in enumerate(((2.7, -68.2, 20), (3.8, -68.0, -40), (1.6, -67.9, 90), (4.6, -68.9, 160), (.2, -66.4, 30))): who(k, x, z, a, 4900 + i * 7, item='flag' if i % 2 else '')
    boat(k, -6.0, -67.4, 16, '#c8242e', ('#ffc928', '#fff0d0'))
def build(only=None):
    if J5:
        k = Kit(); ground2(k); canal(k); lanes(k); kit.FINE[0] = .72
        for i, f in enumerate([s1_, s2_, s3_, s4_, s5_, j6, v7, s8_, s9_, s10_, v11]): (only is None or i + 1 in only) and f(k)
        kit.SOFT[0] = .55; extras5(k); plant(k); kit.FINE[0], kit.SOFT[0] = 1., 0.; k.lamps = [[*l[:6], l[6] * .5, l[7]] for l in k.lamps]; return k
    if J4:
        k = Kit(); ground2(k); canal(k); lanes(k); kit.FINE[0] = .72
        for i, f in enumerate([f1, f2, f3, f4, f5, f6, f7, f8, f9, f10, v11]): (only is None or i + 1 in only) and f(k)
        kit.SOFT[0] = .55; extras4(k); plant(k); kit.FINE[0], kit.SOFT[0] = 1., 0.; k.lamps = [[*l[:6], l[6] * .5, l[7]] for l in k.lamps]; return k
    if J3:
        k = Kit(); ground2(k); canal(k); lanes(k); kit.FINE[0] = .72
        for i, f in enumerate([c1, c2, c3, c4, c5, j6, v7, c8, c9, c10, v11]): (only is None or i + 1 in only) and f(k)
        kit.SOFT[0] = .55; extras3(k); plant(k); kit.FINE[0], kit.SOFT[0] = 1., 0.; k.lamps = [[*l[:6], l[6] * .5, l[7]] for l in k.lamps]; return k
    if J2:
        k = Kit(); ground2(k); canal(k); lanes(k); kit.FINE[0] = .72
        for i, f in enumerate([j1, j2, j3, j4, j5, j6, v7, j8, j9, j10, v11]): (only is None or i + 1 in only) and f(k)
        kit.SOFT[0] = .55; extras2(k); plant(k); kit.FINE[0], kit.SOFT[0] = 1., 0.; k.lamps = [[*l[:6], l[6] * .5, l[7]] for l in k.lamps]; return k
    k = Kit(); ground2(k); canal(k); lanes(k); kit.FINE[0] = .72
    for i, f in enumerate([v1, g2, g3, g4, g5, g6, g7, g8, g9, v10, v11] if J6 else [v1, v2, v3, v4, v5, v6, v7, v8, v9, v10, v11]): (only is None or i + 1 in only) and f(k)
    kit.SOFT[0] = .55; extras(k); J6 and extras6(k); plant(k); kit.FINE[0], kit.SOFT[0] = 1., 0.; k.lamps = [[*l[:6], l[6] * .5, l[7]] for l in k.lamps]; return k
# ── 굽고 담기 ──
SUN_ = (-.42, .80, .30); MX, MZ, PX, PAD, NP = 12.5, 8., 28, 4, 7                                      # 바닥 빛 그림이 덮는 x(±), 시작 z, 1 에 몇 점, 이음매 여유, 토막 수
import numba as nb
@nb.njit(cache=True, fastmath=True)
def _raster(P, T, W, H_, Z, mark, eps):
    """mark 가 비어 있으면 깊이를 그리고, 아니면 그 깊이에 닿아 있는 세모를 표시한다"""
    paint = len(mark) == 0
    for i in range(len(T)):
        a, b, c = T[i]; ax, ay, az = P[a]; bx, by, bz = P[b]; cx, cy, cz = P[c]; ar = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax)
        if ar <= 1e-9 or (not paint and mark[i]): continue
        x0, x1 = max(0, int(np.ceil(min(ax, bx, cx) - .5))), min(W - 1, int(np.floor(max(ax, bx, cx) - .5))); y0, y1 = max(0, int(np.ceil(min(ay, by, cy) - .5))), min(H_ - 1, int(np.floor(max(ay, by, cy) - .5))); hit = False
        for y in range(y0, y1 + 1):
            py = y + .5
            for x in range(x0, x1 + 1):
                px = x + .5; u = ((bx - px) * (cy - py) - (by - py) * (cx - px)) / ar; v = ((cx - px) * (ay - py) - (cy - py) * (ax - px)) / ar; w = 1 - u - v
                if u < -1e-6 or v < -1e-6 or w < -1e-6: continue
                z = u * az + v * bz + w * cz; hit = True
                if paint:
                    if z < Z[y, x]: Z[y, x] = z
                elif z <= Z[y, x] + eps: mark[i] = True; break
            if not paint and mark[i]: break
        if not hit and not paint:
            x, y, z = int((ax + bx + cx) / 3), int((ay + by + cy) / 3), (az + bz + cz) / 3
            if 0 <= x < W and 0 <= y < H_ and z <= Z[y, x] + eps * 2: mark[i] = True
def seen(V, T, res=44, eps=.045):
    """지도의 눈은 늘 남쪽 위에 있다. 거기서 한 번도 안 보이는 세모(뒷면, 속, 가려진 곳)는 뺀다"""
    mark = np.zeros(len(T), bool)
    for yaw in (-38, -19, 0, 19, 38):
        for pitch in (20, 38, 58):
            y, p = np.radians(yaw), np.radians(pitch); d = np.array([np.sin(y) * np.cos(p), -np.sin(p), -np.cos(y) * np.cos(p)]); r = np.array([np.cos(y), 0, np.sin(y)]); u = np.cross(r, d); Q = np.c_[V @ r, -(V @ u), V @ d]; lo = Q[:, :2].min(0); W, H_ = (np.ceil((Q[:, :2].max(0) - lo) * res).astype(int) + 2); P = np.c_[(Q[:, 0] - lo[0]) * res, (Q[:, 1] - lo[1]) * res, Q[:, 2]]; t = T[:, ::-1].astype(np.int64); Z = np.full((H_, W), 1e9, np.float32); _raster(P, t, W, H_, Z, np.zeros(0, bool), 0.); _raster(P, t, W, H_, Z, mark, eps)
    return mark
def adapt_(k, o, vert, tol=.075):
    """그림자 가장자리만 잘게(모양은 그대로). 점마다의 빛은 촘촘히 구운 데서 옮겨 온다"""
    use = np.unique(o['t']); K = cKDTree(np.c_[o['v'][use], o['n'][use] * .22]); lum = np.array([.3, .59, .11]); f = np.sqrt(np.clip(vert[0, use] @ lum + .55 * (vert[1, use] @ lum), 0, None)) + .3 * np.sqrt(np.clip(vert[2, use] @ lum, 0, None)); get = lambda p, n: (lambda d, j: (f[j] / np.maximum(d, 1e-3)).sum(1) / (1 / np.maximum(d, 1e-3)).sum(1))(*K.query(np.c_[p, n * .22], 3))
    def cut(V, N, E, L):
        c = L > 1.6; m = np.flatnonzero((L > .24) & ~c)
        if len(m): a, b = E[m].T; fa, fb = get(V[a], N[a]), get(V[b], N[b]); e = np.max([np.abs(get(V[a] * (1 - t) + V[b] * t, N[a]) - fa * (1 - t) - fb * t) for t in (.25, .5, .75)], 0); c[m] = e > tol
        return c
    fl = np.concatenate(k.E) > .5; keep = [x.copy() for x in k.E]; q = k.full(cut=lambda V, N, E, L: cut(V, N, E, L)); d, j = K.query(np.c_[q['v'], q['n'] * .22], 3); w = 1 / np.maximum(d, 1e-4) ** 2; w /= w.sum(1, keepdims=True); return q, np.einsum('ik,pikc->pic', w, vert[:, use][:, j])
def bake_(o, floor, spp):
    """온 섬을 한 장면에 놓고 한 번에 굽는다"""
    import studio, bpy, baker; from mathutils import Vector; Y2Z = studio.Y2Z; s = studio.reset(64, 64, spp, (1, 1, 1), 0.); s.cycles.use_denoising = False; s.cycles.max_bounces = 3; s.cycles.diffuse_bounces = 2; s.cycles.use_light_tree = True; V, T, N, C = o['v'], o['t'][o['q'] < 2], o['n'], o['c'] * .92 + .02; g = floor[T].all(1); lit = o['l'][T[:, 0]] == 11
    def part(name, tr): ids = np.unique(tr); mp = np.zeros(len(V), int); mp[ids] = np.arange(len(ids)); return studio.add(name, V[ids], mp[tr], N[ids], C[ids], studio.mat(name, 1.)), ids
    body, bi = part('body', T[~g & ~lit]); fl, fi = part('floor', T[g]); e = part('lit', T[lit])[0] if lit.any() else None
    if e: e.visible_shadow = False
    l = studio.sun((0, 0, 0), math.pi, 2.6, (1, 1, 1)); l.rotation_euler = Vector(Y2Z @ np.asarray(SUN_, float)).to_track_quat('Z', 'Y').to_euler(); bg = s.world.node_tree.nodes['Background'].inputs[1]; LP = []
    for i, (x, y, z, r, g_, b, sz, en) in enumerate(o['lamps']): d = bpy.data.lights.new('lamp', 'POINT'); d.energy = 13 * en; d.color = (r, g_, b); d.shadow_soft_size = .07; p = bpy.data.objects.new(f'lamp{i}', d); p.location = Y2Z @ np.array([x, y, z]); s.collection.objects.link(p); LP.append(p)
    w, h = int(MX * 2 * PX), 16 * NP * PX; uv = fl.data.uv_layers.new(name='uv'); li = np.zeros(len(fl.data.loops), int); fl.data.loops.foreach_get('vertex_index', li); u = np.c_[(V[fi, 0] + MX) / (2 * MX), (V[fi, 2] - MZ + 16 * NP) / (16 * NP)][li]; uv.data.foreach_set('uv', u.ravel().astype(np.float32)); im = bpy.data.images.new('lm', w, h, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; nt = fl.data.materials[0].node_tree; tn = nt.nodes.new('ShaderNodeTexImage'); tn.image = im; nt.nodes.active = tn; lm = np.zeros((3, h, w))
    r = s.render.bake; r.use_pass_direct = r.use_pass_indirect = True; r.use_pass_color = False; r.margin = 6; vert = np.zeros((3, len(V), 3)); me = body.data; a = me.color_attributes.new('L', 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = a; me.color_attributes.render_color_index = me.color_attributes.find('L')
    def sel(ob): bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = ob; ob.select_set(True)
    from scipy.ndimage import gaussian_filter
    for i, (su, sk, la) in enumerate([(math.pi, 0., 0), (0., 1., 0), (0., 0., 1)]):
        l.data.energy = su; bg.default_value = sk
        for p in LP: p.hide_render = not la
        r.target = 'VERTEX_COLORS'; sel(body); bpy.ops.object.bake(type='DIFFUSE'); q = np.zeros(len(bi) * 4, np.float32); me.color_attributes['L'].data.foreach_get('color', q); vert[i, bi] = q.reshape(-1, 4)[:, :3]
        r.target = 'IMAGE_TEXTURES'; sel(fl); s.cycles.samples = max(8, spp // 2); bpy.ops.object.bake(type='DIFFUSE', target='IMAGE_TEXTURES'); s.cycles.samples = spp; q = np.zeros(w * h * 4, np.float32); im.pixels.foreach_get(q); q = q.reshape(h, w, 4)[::-1, :, :3] @ [.3, .59, .11]; lm[i] = gaussian_filter(q, .55 if i == 0 else 1.8, mode='nearest'); print('굽기', i, flush=True)
    vert[0, o['l'] == 11] = .7; vert[1, o['l'] == 11] = 1.; X_, Z_ = np.meshgrid((np.arange(w) + .5) / PX - MX, MZ - (np.arange(h) + .5) / PX); p = np.c_[X_.ravel(), Z_.ravel()]; enc = lambda d: np.clip(d / 1.28 + .5, 0, 1).reshape(h, w); return vert, np.concatenate([lm, [enc(dgrass(p)), enc(dpath(p))]])
def far_(o, vert, t, keep=.34, err=.07):
    """멀리서 보일 때 쓸 성긴 모습: 있는 점만 골라 써서 세모를 3분의 1쯤으로 줄인다"""
    import meshoptimizer as mo; use = np.unique(t); K = np.round(np.c_[o['v'][use] * 500, o['n'][use] * 12, o['c'][use] * 60, o['c2'][use] * 60, o['g'][use] * 20, o['l'][use], o['p'][use], o['u'][use] * 16, vert[0, use] * 12, vert[1, use] * 12]).astype(np.int32); _, i, inv = np.unique(np.ascontiguousarray(K).view([('', np.void, K.shape[1] * 4)]).ravel(), return_index=True, return_inverse=True); mp = np.zeros(len(o['v']), int); mp[use] = inv.ravel(); I = np.ascontiguousarray(mp[t].ravel().astype(np.uint32)); D = np.zeros_like(I); P = np.ascontiguousarray(o['v'][use[i]].astype(np.float32)); n = mo.simplify(D, I, P, target_index_count=int(len(I) * keep) // 3 * 3, target_error=err, options=mo.SIMPLIFY_ERROR_ABSOLUTE | mo.SIMPLIFY_PRUNE); return use[i][D[:n].reshape(-1, 3)]
def pack_(o, vert, lm, out):
    import baker; from PIL import Image; baker.OUT = out; os.makedirs(out, exist_ok=True); T, q = o['t'], o['q']; c = o['v'][T].mean(1); pj = np.clip(((MZ - c[:, 2]) // 16).astype(int), 0, NP - 1); tot = [0, 0, 0]
    for j in range(NP):
        m = pj == j; t = T[m]; tf = far_(o, vert, t); q_ = np.r_[np.full(len(t), 1), np.full(len(tf), 2)]; t = np.r_[t, tf]; use = np.unique(t); mp = np.zeros(len(o['v']), int); mp[use] = np.arange(len(use)); p = {k_: (v[use] if isinstance(v, np.ndarray) and len(v) == len(o['v']) and k_ not in ('t', 'q', 'pid') else v) for k_, v in o.items()}; p['t'], p['q'] = mp[t], q_; p['lamps'] = [x for x in o['lamps'] if min(NP - 1, max(0, int((MZ - x[2]) // 16))) == j]; r = baker.pack(f'map{j}{SUF}', p, vert[:, use], None, None); a, b = 16 * PX * j - PAD, 16 * PX * (j + 1) + PAD; L = np.pad(lm, ((0, 0), (PAD, PAD), (0, 0)), 'edge')[:, a + PAD:b + PAD]
        im = np.concatenate([np.sqrt(np.clip(L[0] / 1.6, 0, 1)), np.sqrt(np.clip(L[1] / 1.6, 0, 1)), np.sqrt(np.clip(L[2] / 3, 0, 1)), L[3], L[4]], 1); Image.fromarray((im * 255 + .5).astype(np.uint8)).convert('RGB').save(f'{out}/map{j}{SUF}.webp', quality=82, method=6); w = os.path.getsize(f'{out}/map{j}{SUF}.webp') // 1024; print(f'map{j} 점 %d 세모 %d(멀리 %d) %dKB' % r, f'바닥 {w}KB', flush=True); tot = [tot[0] + r[1], tot[1] + r[2], tot[2] + r[3] + w]
    print('모두 세모 %d(멀리 %d) %dKB' % tuple(tot))
def make(spp=48, out=None, only=None):
    import baker; t = time.time(); k = build(only); o = k.full(lambda c: np.full(len(c), .30)); fl = o['e'] > .5; t1 = time.time(); print('짓기 %.1f초 세모 %d' % (t1 - t, len(o['t'])), flush=True); vert, lm = bake_(o, fl, spp); t2 = time.time(); print('굽기 %.1f초' % (t2 - t1), flush=True)
    z0 = np.linalg.norm(o['n'], axis=1) < .5; o['n'][z0] = (0, 1, 0); o['v'] = o['v'] * 2.4; vert = baker.relight(o, vert, o['e'] > .5, SUN_); o['v'] = o['v'] / 2.4; q, vert = adapt_(k, o, vert); q['lm'] = np.where(q['e'] > .5, 1., 0.); n0 = len(q['t']); m = seen(q['v'], q['t']); q['t'], q['q'], q['pid'] = q['t'][m], q['q'][m], q['pid'][m]; print('안 보이는 세모 빼기 %d → %d, %.1f초' % (n0, m.sum(), time.time() - t2), flush=True); pack_(q, vert, lm, out or os.path.join(HERE, '../../assets/world')); print('모두 %.1f초' % (time.time() - t))
def route(): 
    r = ROUTE[::10]; json.dump(dict(node=[[round(float(a), 2), round(float(b), 2)] for a, b in NODE], pool=[float(p) for p in POOL], path=[[round(float(a), 3), round(float(b), 3)] for a, b in r], isle=[[round(float(a), 2) for a in q] for q in ISLE], dome=[-3.75, round(float(H((-3.75, -61.5))[0]) + .22, 3), -61.5, 1.78]), open(os.path.join(HERE, '../../src/play/route.json'), 'w'), separators=(',', ':'))
if __name__ == '__main__':
    A = sys.argv[1:]
    if A and A[0] == 'count': t = time.time(); k = build(); n = sum(map(len, k.T)); print('세모', n, '도는 것', len(k.spins), '등불', len(k.lamps), '%.1f초' % (time.time() - t))
    else: (J2 or J3 or J4 or J5) or route(); make(int(os.environ.get('SPP', 48)), os.environ.get('LAND_OUT'))
