# 뭉게구름 그리기: 공을 뭉쳐 만든 구름 덩어리 속을 광선이 지나가며 햇빛·하늘빛을 모은다(부피 있는 구름)
# 좌표는 게임과 같다: Y 위, -Z 앞. 보는 이는 원점
import numpy as np, numba as nb
from numba import njit, prange
N3 = 96
def _worley(n, cells, seed):
    """되풀이되는 3차원 세포 무늬(1 - 가장 가까운 점까지의 거리): 몽실몽실한 결"""
    from scipy.spatial import cKDTree
    g = np.random.default_rng(seed); c = np.stack(np.meshgrid(*[np.arange(cells)] * 3, indexing='ij'), -1).reshape(-1, 3); P = (c + g.random(c.shape)); q = np.stack(np.meshgrid(*[np.arange(n) * cells / n] * 3, indexing='ij'), -1).reshape(-1, 3)
    return (1 - np.minimum(1, cKDTree(P, boxsize=cells).query(q, workers=4)[0])).reshape(n, n, n)
def noise(seed=3):
    """한 칸 안에 크고 작은 세포 무늬를 겹친 덩어리 무늬 [0,1]"""
    a, b, c = [_worley(N3, k, seed + k) for k in (5, 10, 20)]; q = a * .62 + b * .26 + c * .12; q = (q - q.min()) / (q.max() - q.min()); return q.astype(np.float32)
@njit(fastmath=True, cache=True)
def tri(V, x, y, z):
    n = V.shape[0]; x = x * n; y = y * n; z = z * n; ix, iy, iz = int(np.floor(x)), int(np.floor(y)), int(np.floor(z)); fx, fy, fz = x - ix, y - iy, z - iz; ix %= n; iy %= n; iz %= n; jx, jy, jz = (ix + 1) % n, (iy + 1) % n, (iz + 1) % n
    a = V[ix, iy, iz] * (1 - fx) + V[jx, iy, iz] * fx; b = V[ix, jy, iz] * (1 - fx) + V[jx, jy, iz] * fx; c = V[ix, iy, jz] * (1 - fx) + V[jx, iy, jz] * fx; d = V[ix, jy, jz] * (1 - fx) + V[jx, jy, jz] * fx; return (a * (1 - fy) + b * fy) * (1 - fz) + (c * (1 - fy) + d * fy) * fz
@njit(fastmath=True, cache=True)
def shape(x, y, z, B, L, nl, s, yb, V, det):
    """구름 표면까지의 거리(안쪽이 -)"""
    d = 1e9
    for q in range(nl):
        i = L[q]; dx, dy, dz = x - B[i, 0], y - B[i, 1], z - B[i, 2]; e = np.sqrt(dx * dx + dy * dy + dz * dz) - B[i, 3]; k = B[i, 3] * .38; h = max(k - abs(d - e), 0.) / k; d = min(d, e) - h * h * k * .25
    if d > s * .5: return d
    f = 1. / s; w = tri(V, x * f * .30, y * f * .30, z * f * .30); d += (.50 - w) * s * .52; w = tri(V, x * f * .72 + .3, y * f * .72, z * f * .72); d += (.46 - w) * s * .17
    if det > 1: w = tri(V, x * f * 2.2, y * f * 2.2 + .4, z * f * 2.2); d += (.46 - w) * s * .045
    b = yb - y; k = s * .22; h = max(k - abs(d - b), 0.) / k; return max(d, b) + h * h * k * .25
@njit(parallel=True, fastmath=True, cache=True)
def march(W, H, lon0, lon1, y0, y1, B, s, yb, V, sun, sunc, ambu, ambd, sig, soft, g1, g2, silver, out, al, eye):
    """구름 하나를 그림 위에 얹는다(뒤에 있는 것부터 부른다)"""
    n = len(B); c = np.array([B[:, 0].mean(), B[:, 1].mean(), B[:, 2].mean()]); R = 0.
    for i in range(n): R = max(R, np.sqrt((B[i, 0] - c[0]) ** 2 + (B[i, 1] - c[1]) ** 2 + (B[i, 2] - c[2]) ** 2) + B[i, 3] + s * .5)
    top = -1e9
    for i in range(n): top = max(top, B[i, 1] + B[i, 3])
    for py in prange(H):
        dy = y1 - (py + .5) / H * (y1 - y0); ch = np.sqrt(max(0., 1 - dy * dy)); L = np.empty(n, np.int64)
        for px in range(W):
            lon = lon0 + (px + .5) / W * (lon1 - lon0); dx, dz = np.sin(lon) * ch, -np.cos(lon) * ch; ox, oy, oz = -c[0], eye - c[1], -c[2]; b = ox * dx + oy * dy + oz * dz; q = ox * ox + oy * oy + oz * oz - R * R; q = b * b - q
            if q <= 0: continue
            q = np.sqrt(q); t0, t1 = -b - q, -b + q; nl = 0; ta, tb = 1e9, -1e9
            for i in range(n):                                          # 이 광선 가까이 있는 공만 추린다
                ex, ey, ez = -B[i, 0], eye - B[i, 1], -B[i, 2]; r = B[i, 3] + s * .34; bb = ex * dx + ey * dy + ez * dz; qq = bb * bb - (ex * ex + ey * ey + ez * ez - r * r)
                if qq > 0: qq = np.sqrt(qq); L[nl] = i; nl += 1; ta = min(ta, -bb - qq); tb = max(tb, -bb + qq)
            if nl == 0: continue
            t = max(t0, ta, .1); t1 = min(t1, tb); T = 1.; cr = cg = cb = 0.; mu = dx * sun[0] + dy * sun[1] + dz * sun[2]; h1 = (1 - g1 * g1) / (1 + g1 * g1 - 2 * g1 * mu) ** 1.5; h2 = (1 - g2 * g2) / (1 + g2 * g2 - 2 * g2 * mu) ** 1.5; ph = (h1 * silver + h2 * (1 - silver)); st = s * .020; t += st * (np.sin(px * 12.9898 + py * 78.233) * 43758.5453 % 1.)
            A = np.empty(n, np.int64)
            for i in range(n): A[i] = i
            for _ in range(420):
                if t > t1 or T < .012: break
                x, y, z = dx * t, eye + dy * t, dz * t; d = shape(x, y, z, B, L, nl, s, yb, V, 2)
                if d > 0: t += max(st * .55, d * .62); continue
                den = min(1., -d / (s * soft)) * sig / s; tau = 0.; sl = s * .055; a = sl * .6
                for k in range(6):                                       # 해 쪽으로 얼마나 두꺼운가
                    e = shape(x + sun[0] * a, y + sun[1] * a, z + sun[2] * a, B, A, n, s, yb, V, 1 if k > 1 else 2)
                    if e < 0: tau += min(1., -e / (s * soft)) * sig / s * sl
                    sl *= 1.75; a += sl
                e = shape(x, y + s * .30, z, B, A, n, s, yb, V, 1); up = 0. if e > 0 else min(1., -e / (s * .30)); e = shape(x, y - s * .22, z, B, A, n, s, yb, V, 1); dn = 0. if e > 0 else min(1., -e / (s * .22))
                L1 = np.exp(-tau) * ph * .62 + np.exp(-tau * .28) * .42 + np.exp(-tau * .07) * .17; hg = min(1., max(0., (y - yb) / (top - yb))); u = (1 - .80 * up) * (.45 + .55 * hg); v = (1 - .75 * dn) * (1 - hg) * .9 + .10; a = 1 - np.exp(-den * st)
                cr += T * a * (sunc[0] * L1 + ambu[0] * u + ambd[0] * v); cg += T * a * (sunc[1] * L1 + ambu[1] * u + ambd[1] * v); cb += T * a * (sunc[2] * L1 + ambu[2] * u + ambd[2] * v); T *= 1 - a; t += st
            if T < .999:
                a = 1 - (T - .012) / .988 if T > .012 else 1.; k = a / max(1e-4, 1 - T); out[py, px, 0] = out[py, px, 0] * (1 - a) + cr * k; out[py, px, 1] = out[py, px, 1] * (1 - a) + cg * k; out[py, px, 2] = out[py, px, 2] * (1 - a) + cb * k; al[py, px] = 1 - (1 - al[py, px]) * (1 - a)
# ── 구름 모양 ──
def heap(rng, w, h, n=16, r=1., flat=.55):
    """넓적한 뭉게구름: 가운데가 높고 가장자리로 갈수록 작아진다. [x, y, z, 반지름]"""
    B = []
    for i in range(n): t = (i + .5) / n * 2 - 1 + rng.uniform(-.05, .05); e = (1 - abs(t) ** 2.2); q = r * (.34 + .50 * e) * rng.uniform(.82, 1.15); B.append((t * w, q * flat, rng.uniform(-.35, .35) * r, q))
    for i in range(n): t = rng.normal(0, .36); t = np.clip(t, -.8, .8); e = (1 - abs(t) ** 1.8); y = rng.uniform(.2, 1.) * h * e; q = r * rng.uniform(.34, .62) * (.55 + .45 * e); B.append((t * w, y + q * .4, rng.uniform(-.45, .45) * r, q))
    return np.array(B)
def tower(rng, w, h, layers=6, r=1.):
    """하늘로 솟은 큰 구름탑"""
    B = []; lean = rng.uniform(-.18, .18); lob = [(rng.uniform(-.55, .55), rng.uniform(.55, 1.)) for _ in range(3)]
    for l in range(layers):
        y = l / (layers - 1); ww = w * (1 - y ** 1.25) ** .85 * (1 - .18 * np.sin(y * 9 + 1)) + .12 * w; m = max(2, int(round(ww / r * 1.9)))
        for i in range(m): t = (i + .5) / m * 2 - 1; q = r * (.92 - .36 * y) * rng.uniform(.70, 1.18) * (1 - .25 * abs(t)); B.append((t * ww + lean * y * h + rng.uniform(-.12, .12) * r, y * h + rng.uniform(-.14, .14) * r, rng.uniform(-.55, .55) * r, q))
    for cx, hy in lob: B.append((cx * w * .7, hy * h * .9, rng.uniform(-.2, .3) * r, r * rng.uniform(.5, .7)))
    return np.array(B)
def place(B, deg, dist, y, s, sq=1.):
    """방위(도)·거리·높이·크기로 놓기"""
    a = np.radians(deg); X, Z = np.array([np.cos(a), 0, np.sin(a)]), np.array([np.sin(a), 0, -np.cos(a)]); P = Z * dist + X * B[:, :1] * s + np.array([0, 1, 0]) * (B[:, 1:2] * s * sq + y) - Z * B[:, 2:3] * s; return np.c_[P, B[:, 3] * s]
