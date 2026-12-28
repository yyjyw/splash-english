# 찰흙 빚기: 둥근 덩어리들을 매끈하게 이어 붙여 하나의 입체를 만든다 (거리 함수 + 마칭 큐브)
import numpy as np, numba as nb
from skimage import measure
import fast_simplification

ELL, CONE, BOX, TORUS = 0, 1, 2, 3
UNION, SUB, INTER = 0, 1, 2

def rot(rx=0, ry=0, rz=0):
    """도(degree) 단위 회전. 먼저 x, 다음 y, 다음 z"""
    a, b, c = np.radians([rx, ry, rz]); X = np.array([[1, 0, 0], [0, np.cos(a), -np.sin(a)], [0, np.sin(a), np.cos(a)]])
    Y = np.array([[np.cos(b), 0, np.sin(b)], [0, 1, 0], [-np.sin(b), 0, np.cos(b)]]); Z = np.array([[np.cos(c), -np.sin(c), 0], [np.sin(c), np.cos(c), 0], [0, 0, 1]])
    return Z @ Y @ X

class Clay:
    """덩어리 목록. 덩어리마다 뼈 이름(bone)과 이어 붙이는 부드러움(k)이 있다"""
    def __init__(s): s.P = []; s.bone = []
    def _add(s, typ, M, off, scale, par, k, op, bone):
        s.P.append(np.concatenate([[typ, op, k, scale], M.ravel(), off, np.pad(np.asarray(par, float), (0, 8 - len(par)))])); s.bone.append(bone); return len(s.P) - 1
    def ell(s, c, r, k=.03, R=None, op=UNION, bone=None):
        R = np.eye(3) if R is None else R; return s._add(ELL, R.T, -R.T @ np.asarray(c, float), 1., list(r), k, op, bone)
    def ball(s, c, r, **o): return s.ell(c, (r, r, r), **o)
    def cone(s, a, b, r1, r2, k=.03, op=UNION, bone=None, flat=None):
        """둥근 원뿔 막대. flat=(축, 비율): 그 축 방향으로 납작하게"""
        a, b = np.asarray(a, float), np.asarray(b, float); M = np.eye(3); sc = 1.
        if flat is not None:
            n = np.asarray(flat[0], float); n /= np.linalg.norm(n); f = 1 / flat[1]; M = np.eye(3) + (f - 1) * np.outer(n, n); sc = 1 / f if f > 1 else 1.; sc = max(sc, .45)
        c = (a + b) / 2; A, B = M @ (a - c), M @ (b - c); return s._add(CONE, M, -M @ c, sc, [*A, *(B - A), r1, r2], k, op, bone)
    def box(s, c, h, r, k=.02, R=None, op=UNION, bone=None):
        R = np.eye(3) if R is None else R; return s._add(BOX, R.T, -R.T @ np.asarray(c, float), 1., [*h, r], k, op, bone)
    def torus(s, c, R1, r2, k=.01, R=None, op=UNION, bone=None):
        R = np.eye(3) if R is None else R; return s._add(TORUS, R.T, -R.T @ np.asarray(c, float), 1., [R1, r2], k, op, bone)
    def arr(s): return np.array(s.P)
    def __call__(s, p): return field(s.arr(), np.ascontiguousarray(p, dtype=np.float64))
    def each(s, p, idx): return each(s.arr()[list(idx)], np.ascontiguousarray(p, dtype=np.float64))

@nb.njit(fastmath=True, cache=True)
def prim(q, x, y, z):
    M = q[4:13]; X = M[0] * x + M[1] * y + M[2] * z + q[13]; Y = M[3] * x + M[4] * y + M[5] * z + q[14]; Z = M[6] * x + M[7] * y + M[8] * z + q[15]; a = q[16:]; t = int(q[0])
    if t == 0:
        k0 = np.sqrt((X / a[0]) ** 2 + (Y / a[1]) ** 2 + (Z / a[2]) ** 2); k1 = np.sqrt((X / a[0] ** 2) ** 2 + (Y / a[1] ** 2) ** 2 + (Z / a[2] ** 2) ** 2)
        d = k0 * (k0 - 1) / k1 if k1 > 1e-9 else -min(a[0], a[1], a[2])
    elif t == 1:
        px, py, pz = X - a[0], Y - a[1], Z - a[2]; l2 = a[3] ** 2 + a[4] ** 2 + a[5] ** 2; rr = a[6] - a[7]; a2 = l2 - rr * rr; il2 = 1 / l2
        yy = px * a[3] + py * a[4] + pz * a[5]; zz = yy - l2; wx, wy, wz = px * l2 - a[3] * yy, py * l2 - a[4] * yy, pz * l2 - a[5] * yy; x2 = wx * wx + wy * wy + wz * wz; y2 = yy * yy * l2; z2 = zz * zz * l2
        kk = np.sign(rr) * rr * rr * x2
        if np.sign(zz) * a2 * z2 > kk: d = np.sqrt(x2 + z2) * il2 - a[7]
        elif np.sign(yy) * a2 * y2 < kk: d = np.sqrt(x2 + y2) * il2 - a[6]
        else: d = (np.sqrt(x2 * a2 * il2) + yy * rr) * il2 - a[6]
    elif t == 2:
        dx, dy, dz = abs(X) - a[0] + a[3], abs(Y) - a[1] + a[3], abs(Z) - a[2] + a[3]
        d = np.sqrt(max(dx, 0.) ** 2 + max(dy, 0.) ** 2 + max(dz, 0.) ** 2) + min(max(dx, dy, dz), 0.) - a[3]
    else: d = np.sqrt((np.sqrt(X * X + Z * Z) - a[0]) ** 2 + Y * Y) - a[1]
    return d * q[3]

@nb.njit(parallel=True, fastmath=True, cache=True)
def field(P, pts):
    out = np.empty(len(pts))
    for i in nb.prange(len(pts)):
        d = 1e9; x, y, z = pts[i, 0], pts[i, 1], pts[i, 2]
        for j in range(len(P)):
            q = P[j]; e = prim(q, x, y, z); k = q[2]; op = int(q[1])
            if op == 0:
                h = max(k - abs(d - e), 0.) / k if k > 0 else 0.; d = min(d, e) - h * h * k * .25
            elif op == 1:
                e = -e; h = max(k - abs(d - e), 0.) / k if k > 0 else 0.; d = max(d, e) + h * h * k * .25
            else:
                h = max(k - abs(d - e), 0.) / k if k > 0 else 0.; d = max(d, e) + h * h * k * .25
        out[i] = d
    return out

@nb.njit(parallel=True, fastmath=True, cache=True)
def each(P, pts):
    out = np.empty((len(pts), len(P)))
    for i in nb.prange(len(pts)):
        for j in range(len(P)): out[i, j] = prim(P[j], pts[i, 0], pts[i, 1], pts[i, 2])
    return out

def grad(f, p, e=1e-3):
    g = np.stack([f(p + np.eye(3)[i] * e) - f(p - np.eye(3)[i] * e) for i in range(3)], 1); n = np.linalg.norm(g, axis=1, keepdims=True); return g / np.maximum(n, 1e-9)

def mesh(f, lo, hi, h=.007, tris=12000, snap=3):
    """f(점들)->거리 를 삼각형 그물로. 줄인 뒤 다시 표면에 붙이고, 법선은 거리 함수에서 바로 구한다"""
    lo, hi = np.asarray(lo, float), np.asarray(hi, float); n = np.ceil((hi - lo) / h).astype(int) + 1
    X, Y, Z = [lo[i] + np.arange(n[i]) * h for i in range(3)]; G = np.stack(np.meshgrid(X, Y, Z, indexing='ij'), -1).reshape(-1, 3)
    V = f(G).reshape(n); v, t, _, _ = measure.marching_cubes(V, 0, spacing=(h, h, h)); v = v + lo; t = t[:, ::-1]
    if tris and len(t) > tris: v, t = fast_simplification.simplify(v.astype(np.float32), t.astype(np.int32), target_reduction=1 - tris / len(t), agg=4); v = v.astype(float)
    for _ in range(snap): v = v - grad(f, v) * f(v)[:, None] * .9
    N = grad(f, v); fn = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]])
    if (np.einsum('ij,ij->i', fn, N[t].mean(1)) < 0).mean() > .5: t = t[:, ::-1]
    return v, t, N

def occlusion(f, p, n, dist=.16, steps=6):
    """둘레에 가려진 정도(0 어두움 ~ 1 트임): 법선 쪽으로 조금씩 나가며 거리 함수와 비교"""
    o = np.zeros(len(p)); w = 1.; tot = 0.
    for i in range(1, steps + 1): h = dist * i / steps; o += w * np.clip(h - f(p + n * h), 0, None) / h; tot += w; w *= .72
    return np.clip(1 - 1.25 * o / tot, 0, 1)
