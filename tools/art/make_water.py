# 물에 쓰는 그림: 빛줄기·얼룩·거품 구멍(foam.webp), 바닥 모자이크 여덟 장(floor.webp), 물보라 움직임 32장(splash.webp) → assets/tex/
import os, sys, math, numpy as np
from PIL import Image, ImageDraw
from numba import njit, prange
from scipy import ndimage
OUT = os.environ.get('WATER_OUT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/tex'); TAU = 2 * np.pi
st = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def save(A, f, q): Image.fromarray((np.clip(A, 0, 1) * 255 + .5).astype(np.uint8)).save(os.path.join(OUT, f), quality=q, method=6); print(f, os.path.getsize(os.path.join(OUT, f)) // 1024, 'KB')
# ── 1. 물결이 모은 빛줄기 + 얼룩 + 거품 구멍 ──
def caustic(n, seed, lo, hi, D, blur, G=5):
    r = np.random.default_rng(seed); k = np.fft.fftfreq(n, 1 / n); KX, KY = np.meshgrid(k, k); K = np.hypot(KX, KY); a = np.where((K >= lo) & (K <= hi), np.maximum(K, 1) ** -1.9, 0) * np.exp(1j * TAU * r.random((n, n))); f = lambda q: np.fft.ifft2(np.fft.fft2(h) * 2j * np.pi * q / n).real
    h = np.fft.ifft2(a).real; h /= h.std(); ys, xs = np.mgrid[0:n * G, 0:n * G] / G; g = [ndimage.map_coordinates(f(q), [ys, xs], order=1, mode='grid-wrap') for q in (KX, KY)]
    c = np.histogram2d(((ys - g[1] * D) % n).ravel(), ((xs - g[0] * D) % n).ravel(), bins=n, range=[[0, n], [0, n]])[0] / G ** 2; return ndimage.gaussian_filter(c, blur, mode='wrap')
@njit(parallel=True, fastmath=True)
def near(n, PX, PY, C, R):
    out = np.empty((n, n), np.float32)
    for y in prange(n):
        for x in range(n):
            b = 9.
            for i in range(len(R)):
                dx = abs(PX[y, x] - C[i, 0]); dx = min(dx, 1 - dx); dy = abs(PY[y, x] - C[i, 1]); dy = min(dy, 1 - dy); d = (dx * dx + dy * dy) / (R[i] * R[i])
                if d < b: b = d
            out[y, x] = math.sqrt(b)
    return out
def foam(n=1024):
    g = np.random.default_rng(5); C, R = [], []
    for r, tries in ((.074, 260), (.052, 700), (.036, 1700), (.025, 3600), (.017, 8000), (.0115, 15000)):          # 큰 구멍부터 채우고 사이를 작은 구멍으로 메운다
        for _ in range(tries):
            q = r * g.uniform(.82, 1.18); p = g.random(2)
            if C: d = np.abs(np.array(C) - p); d = np.minimum(d, 1 - d); d = np.hypot(d[:, 0], d[:, 1]) - np.array(R); ok = d.min() > q * .86
            else: ok = True
            if ok: C.append(p); R.append(q)
    k = np.fft.fftfreq(n, 1 / n); K = np.hypot(*np.meshgrid(k, k)); q = lambda p, lo, hi, s: (lambda x: (x - x.mean()) / x.std())(np.fft.ifft2(np.where((K >= lo) & (K <= hi), np.maximum(K, 1) ** -p, 0) * np.exp(1j * TAU * np.random.default_rng(s).random((n, n)))).real)
    Y, X = np.mgrid[0:n, 0:n] / n; w = .0068; H = near(n, (X + w * q(1.8, 2, 30, 1)) % 1, (Y + w * q(1.8, 2, 30, 2)) % 1, np.array(C), np.array(R)); H = ndimage.gaussian_filter(H, .8, mode='wrap') + .02 * q(1.6, 4, 26, 3); B = np.empty(n * n); B[np.argsort(H.ravel())] = np.linspace(0, 1, n * n)
    c = caustic(n, 21, 3, 9, 1250, 1.7) * .8 + .45 * caustic(n, 22, 6, 17, 420, 1.4); c = np.log1p(c * 1.2); a, b = np.percentile(c, [4, 99.5]); R_ = np.clip((c - a) / (b - a), 0, 1); G = q(1.6, 1, 40, 4); G = (G - G.min()) / (G.max() - G.min()); print('구멍', len(R), '빛줄기 평균', R_.mean().round(3), (R_ ** 2).mean().round(3)); return np.dstack([R_, G, B.reshape(n, n)])
# ── 2. 바닥 모자이크: 밑그림을 그리고, 그림의 결을 따라 작은 돌을 깐다 ──
PAL = dict(bg='#bfeef0', bg2='#93dfe6', navy='#0c3f86', white='#fdfdf4', yellow='#ffc72e', orange='#ff7a26', red='#f0463c', pink='#ff8db4', green='#2fae5c', dgreen='#15774a', lime='#a8df52', blue='#1f86e0', sky='#5cc3f5', teal='#11a5a5', violet='#8a5be0', lilac='#c3a4f7', brown='#8a4f2c', dark='#17264d', cream='#ffe9bd'); KEY = list(PAL)
hexc = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)]) / 255
class Art:
    """-1~1 좌표에 색 번호를 칠하는 도화지"""
    def __init__(s, n=1024): s.n = n; s.im = Image.new('L', (n, n), 0); s.d = ImageDraw.Draw(s.im)
    def p(s, P): return [((x + 1) * s.n / 2, (1 - y) * s.n / 2) for x, y in P]
    def poly(s, c, P): s.d.polygon(s.p(P), fill=KEY.index(c))
    def blob(s, c, P, k=14):                                                                                                     # 점을 부드럽게 잇는 닫힌 곡선
        P = np.array(P, float); n = len(P); o = []
        for i in range(n):
            a, b, e, f = P[i - 1], P[i], P[(i + 1) % n], P[(i + 2) % n]
            for t in np.arange(k) / k: o.append(.5 * (2 * b + (e - a) * t + (2 * a - 5 * b + 4 * e - f) * t * t + (3 * b - a - 3 * e + f) * t ** 3))
        s.poly(c, o)
    def ell(s, c, x, y, rx, ry=None, a=0): ry = ry or rx; t = np.linspace(0, TAU, 72, endpoint=False); u, v = rx * np.cos(t), ry * np.sin(t); q = math.radians(a); s.poly(c, np.stack([x + u * math.cos(q) - v * math.sin(q), y + u * math.sin(q) + v * math.cos(q)], 1))
    def line(s, c, P, w): P = np.array(P, float); [s.ell(c, *(P[i] + (P[i + 1] - P[i]) * t), w / 2) for i in range(len(P) - 1) for t in np.linspace(0, 1, max(2, int(np.hypot(*(P[i + 1] - P[i])) / w * 5)))]
def ring(a):
    for r, c in ((1., 'navy'), (.945, 'white'), (.905, 'blue'), (.78, 'white'), (.745, 'bg')): a.ell(c, 0, 0, r)
    for i in range(24): t = i * TAU / 24; a.ell('sky' if i % 2 else 'white', math.sin(t) * .842, math.cos(t) * .842, .046)
def eyes(a, x, y, d, r=.05, dy=0):
    for g in (-1, 1): a.ell('white', x + g * d, y + dy * g, r * 1.5, r * 1.7); a.ell('dark', x + g * d + r * .2, y + dy * g, r, r * 1.2)
def starfish(a):
    P = lambda k: [((.66 if i % 2 == 0 else .30) * k * math.sin(i * math.pi / 5), (.66 if i % 2 == 0 else .30) * k * math.cos(i * math.pi / 5) - .02) for i in range(10)]
    a.blob('orange', P(1.)); a.blob('yellow', P(.70)); [a.ell('orange', (.20 + .13 * j) * math.sin(i * TAU / 5), (.20 + .13 * j) * math.cos(i * TAU / 5) - .02, .040 - .008 * j) for i in range(5) for j in range(1, 3)]; eyes(a, 0, .05, .095, .045); a.line('dark', [(-.08, -.08), (-.03, -.115), (.03, -.115), (.08, -.08)], .035); a.ell('pink', -.17, -.05, .042); a.ell('pink', .17, -.05, .042)
def clown(a):
    a.blob('orange', [(.34, .04), (.62, .30), (.66, .05), (.62, -.24)]); a.blob('orange', [(-.18, .28), (.02, .54), (.24, .26)]); a.blob('orange', [(-.05, -.26), (.05, -.50), (.22, -.24)]); a.blob('orange', [(-.62, 0), (-.40, .27), (-.06, .34), (.30, .18), (.42, .02), (.30, -.16), (-.06, -.32), (-.40, -.26)])
    a.blob('white', [(-.26, .33), (-.14, .345), (-.08, .0), (-.14, -.33), (-.26, -.31), (-.20, .0)]); a.blob('white', [(.10, .30), (.20, .26), (.25, .02), (.20, -.21), (.10, -.27), (.15, .02)]); a.ell('yellow', .0, -.03, .10, .07, 30); a.ell('white', -.40, .09, .085, .095); a.ell('dark', -.415, .085, .052, .062); a.line('dark', [(-.52, -.09), (-.46, -.13), (-.39, -.13)], .03); a.ell('pink', -.36, -.05, .04); [a.ell('sky', x, y, r) for x, y, r in ((-.60, .28, .05), (-.52, .42, .036), (-.62, .47, .026))]
def sun(a):
    for i in range(12): t = i * TAU / 12; R = .69 if i % 2 == 0 else .60; a.poly('orange' if i % 2 else 'yellow', [(R * math.sin(t), R * math.cos(t)), (.40 * math.sin(t + .24), .40 * math.cos(t + .24)), (.40 * math.sin(t - .24), .40 * math.cos(t - .24))])
    a.ell('orange', 0, 0, .42); a.ell('yellow', 0, 0, .365); eyes(a, 0, .06, .13, .05); a.line('dark', [(-.13, -.10), (-.05, -.165), (.05, -.165), (.13, -.10)], .04); a.ell('pink', -.24, -.06, .055); a.ell('pink', .24, -.06, .055)
def turtle(a):
    for g in (-1, 1): a.blob('green', [(g * .26, .30), (g * .56, .46), (g * .68, .26), (g * .42, .14)]); a.blob('green', [(g * .24, -.32), (g * .44, -.52), (g * .50, -.34), (g * .34, -.18)])
    a.poly('green', [(-.05, -.50), (.05, -.50), (0, -.66)]); a.ell('green', 0, .54, .155, .165); a.ell('dgreen', 0, 0, .41, .49); a.ell('lime', 0, 0, .355, .435); H = [(0, .0), (0, .27), (0, -.27), (.225, .135), (-.225, .135), (.225, -.135), (-.225, -.135)]
    for x, y in H: a.poly('dgreen', [(x + .118 * math.cos(i * TAU / 6 + .5236 * 0), y + .118 * math.sin(i * TAU / 6)) for i in range(6)])
    for x, y in H: a.poly('green', [(x + .078 * math.cos(i * TAU / 6), y + .078 * math.sin(i * TAU / 6)) for i in range(6)])
    eyes(a, 0, .60, .075, .034); a.ell('pink', -.10, .51, .03); a.ell('pink', .10, .51, .03)
def dolphin(a):
    a.blob('sky', [(-.62, -.42), (-.30, -.60), (.10, -.60), (.52, -.44), (.60, -.56), (.0, -.70), (-.52, -.56)]); a.blob('blue', [(-.58, -.30), (-.50, .02), (-.28, .36), (.08, .50), (.34, .42), (.48, .28), (.62, .20), (.50, .12), (.34, .12), (.16, .02), (-.14, -.10), (-.34, -.28)]); a.blob('blue', [(-.58, -.24), (-.74, -.20), (-.70, -.36), (-.56, -.38), (-.56, -.56), (-.42, -.40), (-.40, -.24)]); a.blob('blue', [(-.16, .42), (-.20, .66), (.04, .50)])
    a.blob('white', [(.56, .16), (.36, .20), (.18, .10), (-.08, .0), (-.24, -.16), (.0, -.05), (.22, .03), (.40, .09)]); a.blob('blue', [(.12, .06), (.18, -.20), (.28, -.02), (.26, .10)]); a.ell('white', .30, .30, .06, .066); a.ell('dark', .31, .30, .038, .044); a.ell('pink', .24, .20, .036); [a.ell('sky', x, y, r) for x, y, r in ((.44, -.24, .05), (.30, -.36, .036), (-.10, -.36, .04))]
def crab(a):
    for g in (-1, 1):
        for i, (x, y) in enumerate(((.60, -.10), (.60, -.30), (.50, -.48))): a.line('red', [(g * .30, -.10 - i * .08), (g * (x - .12), y + .08), (g * x, y - .06)], .07)
        a.line('red', [(g * .32, .06), (g * .50, .16), (g * .48, .30)], .10); a.ell('red', g * .47, .43, .17, .15, g * 20); a.poly('bg', [(g * .47, .43), (g * .40, .66), (g * .58, .64)]); a.line('red', [(g * .13, .20), (g * .13, .40)], .055); a.ell('white', g * .13, .44, .088); a.ell('dark', g * .13 - .01, .445, .052)
    a.blob('red', [(-.42, -.02), (-.28, .24), (0, .28), (.28, .24), (.42, -.02), (.28, -.30), (0, -.36), (-.28, -.30)]); a.blob('orange', [(-.26, -.06), (0, -.02), (.26, -.06), (.18, -.25), (0, -.30), (-.18, -.25)]); a.line('dark', [(-.13, .06), (-.05, .0), (.05, .0), (.13, .06)], .038); a.ell('pink', -.25, .08, .05); a.ell('pink', .25, .08, .05)
def octopus(a):
    for i, x in enumerate((-.54, -.34, -.13, .13, .34, .54)): y = -.52 + .06 * abs(i - 2.5); a.line('violet', [(x * .45, -.05), (x * .85, -.26), (x * 1.06, y), (x * 1.06 + (.10 if x > 0 else -.10), y + .06)], .135); [a.ell('lilac', x * f + (.0), v, .028) for f, v in ((.80, -.22), (.95, -.36), (1.04, y + .04))]
    a.blob('violet', [(-.36, .02), (-.40, .32), (-.22, .60), (0, .66), (.22, .60), (.40, .32), (.36, .02), (0, -.12)]); a.ell('lilac', -.20, .44, .05); a.ell('lilac', -.11, .53, .034); eyes(a, 0, .22, .135, .06); a.line('dark', [(-.09, .05), (-.03, .015), (.03, .015), (.09, .05)], .036); a.ell('pink', -.26, .10, .05); a.ell('pink', .26, .10, .05)
def whale(a):
    a.blob('blue', [(-.60, -.04), (-.46, .24), (-.10, .34), (.22, .24), (.42, .02), (.52, .18), (.42, .38), (.56, .36), (.63, .27), (.70, .36), (.72, .18), (.64, -.08), (.44, -.32), (.06, -.44), (-.38, -.40), (-.58, -.24)]); a.blob('white', [(-.60, -.10), (-.34, -.14), (-.02, -.22), (.22, -.36), (.06, -.44), (-.38, -.40), (-.57, -.26)]); [a.line('sky', [(-.44 + i * .12, -.17 - i * .025), (-.40 + i * .11, -.39 - i * .004)], .024) for i in range(5)]
    a.blob('sky', [(.02, -.16), (.18, -.40), (.26, -.34), (.18, -.14)]); a.ell('white', -.36, .05, .062, .07); a.ell('dark', -.37, .05, .04, .048); a.ell('pink', -.28, -.05, .045); a.line('dark', [(-.54, -.05), (-.46, -.09), (-.38, -.09)], .028); a.line('sky', [(-.12, .36), (-.12, .54)], .05); a.line('sky', [(-.12, .54), (-.24, .62), (-.30, .52)], .05); a.line('sky', [(-.12, .54), (.0, .62), (.06, .52)], .05)
@njit(parallel=True, fastmath=True)
def cells(n, S, A, T, G, head, nxt, id_, gap):
    for y in prange(n):
        for x in range(n):
            px, py = (x + .5) / n * 2 - 1, (y + .5) / n * 2 - 1; cx, cy = int((px + 1.2) / T), int((py + 1.2) / T); b1 = b2 = 9.; k = -1
            for j in range(max(0, cy - 2), min(G, cy + 3)):
                for i in range(max(0, cx - 2), min(G, cx + 3)):
                    q = head[j, i]
                    while q >= 0:
                        dx, dy = px - S[q, 0], py - S[q, 1]; c, s = math.cos(A[q]), math.sin(A[q]); u, v = abs(dx * c + dy * s), abs(-dx * s + dy * c); d = max(u, v) + .22 * min(u, v)
                        if d < b1: b2 = b1; b1 = d; k = q
                        elif d < b2: b2 = d
                        q = nxt[q]
            id_[y, x] = k; gap[y, x] = b2 - b1
def buckets(S, T, G):
    head = np.full((G, G), -1, np.int32); nxt = np.full(len(S), -1, np.int32); c = np.clip(((S + 1.2) / T).astype(int), 0, G - 1)
    for i, (x, y) in enumerate(c): nxt[i] = head[y, x]; head[y, x] = i
    return head, nxt
def mosaic(f, seed, n=1024, size=.040):
    a = Art(n); ring(a); f(a); I = np.asarray(a.im)[::-1].copy(); e = np.zeros((n, n), bool); e[:-1] |= I[:-1] != I[1:]; e[:, :-1] |= I[:, :-1] != I[:, 1:]; D = ndimage.gaussian_filter(ndimage.distance_transform_edt(~e), 5.); gy, gx = np.gradient(D); an = np.arctan2(ndimage.gaussian_filter(gy, 2.), ndimage.gaussian_filter(gx, 2.))
    g = np.random.default_rng(seed); m = int(4 / size ** 2 * .98); S = g.uniform(-1.03, 1.03, (m, 2)); T = size * 1.25; G = int(2.4 / T) + 2; Y, X = np.mgrid[0:n // 2, 0:n // 2]; id_ = np.empty((n // 2, n // 2), np.int32); gap = np.empty((n // 2, n // 2), np.float32); at = lambda S: an[np.clip(((S[:, 1] + 1) * n / 2).astype(int), 0, n - 1), np.clip(((S[:, 0] + 1) * n / 2).astype(int), 0, n - 1)]
    ed = ndimage.zoom(ndimage.binary_dilation(e, iterations=3).astype(np.float32), .5, order=1) < .5; ed = ed[:n // 2, :n // 2]
    for it in range(34):                                                                                                         # 돌이 고르게 퍼지고, 그림의 테두리를 밟지 않도록 여러 번 옮긴다
        cells(n // 2, S, at(S), T, G, *buckets(S, T, G), id_, gap); w = np.where(ed, 1., .04) if it > 6 else np.ones_like(gap); k = id_.ravel(); q = k >= 0; W = np.bincount(k[q], w.ravel()[q], m); cx = np.bincount(k[q], (w * X).ravel()[q], m); cy = np.bincount(k[q], (w * Y).ravel()[q], m); z = W > 0; S[z] = np.stack([cx[z] / W[z], cy[z] / W[z]], 1) / (n / 4) - 1
    id_ = np.empty((n, n), np.int32); gap = np.empty((n, n), np.float32); A = at(S); cells(n, S, A, T, G, *buckets(S, T, G), id_, gap); V = np.zeros((m, len(KEY))); np.add.at(V, (id_.ravel(), I.ravel()), 1); c = V.argmax(1); C = np.array([hexc(v) for v in PAL.values()])[c]; b2 = (c == 0) & (g.random(m) < .34); C[b2] = hexc(PAL['bg2']); C = C * (1 + g.normal(0, .055, (m, 1))) + g.normal(0, .012, (m, 3)); im = C[id_]
    Y, X = (np.mgrid[0:n, 0:n] + .5) / n * 2 - 1; d = np.stack([X, Y], -1) - S[id_]; sh = (d * (-.6, .8)).sum(-1) / size; im = im * (1 + .11 * np.clip(sh, -1, 1))[..., None]; gr = st(.0035, .0085, gap)[..., None]; im = im * gr + np.array([.62, .78, .80]) * (1 - gr) * .92; r = np.hypot(X, Y); al = st(1.0, .992, r); im = np.dstack([im, al])[::-1]; return im.reshape(n // 2, 2, n // 2, 2, 4).mean((1, 3))
def floor():
    L = [mosaic(f, i + 3) for i, f in enumerate((starfish, clown, sun, turtle, dolphin, crab, octopus, whale))]; A = np.concatenate([np.concatenate(L[:4], 1), np.concatenate(L[4:], 1)]); A[..., :3] = A[..., :3] * A[..., 3:] + np.array([.55, .86, .90]) * (1 - A[..., 3:]); save(A[..., :3], 'floor.webp', 86)
# ── 3. 물보라: 솟구치는 물줄기를 알갱이로 셈하고, 한 덩어리로 이어 붙여 겉면의 방향(R,G)·흰 거품(B)·덮개(A)를 적는다 ──
@njit(parallel=True, fastmath=True)
def splat(n, X, Y, R, F, Z, ph):
    for y in prange(n):
        for i in range(len(R)):
            dy = y + .5 - Y[i]
            if abs(dy) >= R[i]: continue
            w = math.sqrt(R[i] * R[i] - dy * dy)
            for x in range(max(0, int(X[i] - w)), min(n, int(X[i] + w) + 1)):
                dx = x + .5 - X[i]; q = 1 - (dx * dx + dy * dy) / (R[i] * R[i])
                if q > 0: F[y, x] += q * q; Z[y, x] += q * q * ph[i]
def burst(kind, seed, frames=16, n=768, out=256, T=.72):
    g = np.random.default_rng(seed); P = []                                                                                       # x y z vx vy vz 나올때 반지름 흩어짐 거품
    def jet(a, v, o, m, r, sp, r0=.10, wh=.2):
        d = np.array((math.cos(a), math.sin(a) * .55)); bl = g.uniform(0, 6.28)
        for j in range(m): u = j / (m - 1); s = v * (1 - .62 * u) * g.uniform(.97, 1.03); P.append((d[0] * r0, 0, d[1] * r0, d[0] * o * (1 - .35 * u), s, d[1] * o * (1 - .35 * u), .055 * u, r * (.55 + .55 * u + .42 * max(0, math.sin(u * 15 + bl))), sp * g.uniform(.2, 1), wh))
    if kind == 0:
        W, base = 1.5, .14
        for i in range(30): jet(i * TAU / 30 + g.uniform(-.1, .1), g.uniform(2.3, 4.2), g.uniform(.55, 1.25), 30, .030, .16)
        for i in range(16): jet(g.uniform(0, TAU), g.uniform(3.0, 4.9), g.uniform(.10, .45), 34, .036, .10, .05, .5)
        for i in range(150): a = g.uniform(0, TAU); s = g.random(); P.append((math.cos(a) * .10, 0, math.sin(a) * .06, math.cos(a) * (.5 + 1.7 * s), g.uniform(1.6, 5.2), math.sin(a) * .6, g.uniform(0, .05), .010 + .016 * g.random() ** 2, .2, 0))
        for i in range(260): a = i * TAU / 260; u = g.random(); P.append((math.cos(a) * .13, 0, math.sin(a) * .12, math.cos(a) * (.80 + .22 * u), (1.05 + .55 * math.sin(a * 11) ** 2) * (1 - .55 * u) * 1.5, math.sin(a) * .5, .05 * u, .038, .05, .55))
    else:
        W, base = 1.25, .16
        for i in range(26): a = g.uniform(0, TAU); jet(a, g.uniform(1.1, 2.6), g.uniform(.5, 1.5), 20, .026, .22, .12, .5)
        for i in range(190): a = g.uniform(0, TAU); s = g.random(); P.append((math.cos(a) * .12, 0, math.sin(a) * .07, math.cos(a) * (.3 + 1.7 * s), g.uniform(.8, 3.1), math.sin(a) * .5, g.uniform(0, .12), .009 + .015 * g.random() ** 2, .2, 0))
        for i in range(330): a = g.uniform(0, TAU); u = g.random(); P.append((math.cos(a) * .16 * u, 0, math.sin(a) * .08, math.cos(a) * (.7 * u), g.uniform(.25, 1.35) * (1.2 - u * .6), math.sin(a) * .3, g.uniform(0, .20), .030 + .022 * g.random(), .10, 1.))
    P = np.array(P); rn = g.normal(size=(len(P), 3)); L = []; G = 9.0; S = n / W; nz = ndimage.gaussian_filter(g.normal(size=(n, n)), 5); nz /= nz.std()
    for f in range(frames):
        t = (f + .55) / frames * T; a = t - P[:, 6]; ok = a > 0; a = np.maximum(a, 0); dr = np.exp(-a * .55); x = P[:, 0] + P[:, 3] * a * dr + rn[:, 0] * P[:, 8] * a * a * 1.6; y = P[:, 4] * a * dr - .5 * G * a * a + rn[:, 1] * P[:, 8] * a * a * 1.2; ok &= y > -.05; r = P[:, 7] * (1 - .42 * np.minimum(1, a / T)) * 1.0; z = P[:, 2] + P[:, 5] * a
        X_, Y_ = (x[ok] / W + .5) * n, n - (base * W + y[ok] + z[ok] * -.34) * S; F = np.zeros((n, n)); Z = np.zeros((n, n)); splat(n, X_, Y_, r[ok] * S * 1.85, F, Z, P[ok, 9]); wh = Z / np.maximum(F, 1e-4); E = F - .30; H = np.sqrt(np.clip(1 - np.exp(-np.clip(E, 0, None) * .75), 0, 1)); al = st(.0, .10, E)
        H2 = ndimage.gaussian_filter(H, 1.4) * 26 + ndimage.gaussian_filter(H, 5) * 34 + nz * wh * np.clip(F, 0, 2) * .8; gy, gx = np.gradient(H2); q = 1 / np.sqrt(gx ** 2 + gy ** 2 + 1); nx, ny = -gx * q, gy * q; w = np.clip(wh * 1.1 + .30 * st(1.2, 5., F) + .10 * nz * wh, 0, 1); yy = np.arange(n) + .5; lo = st(n * (1 - base * .10), n * (1 - base * 1.25), yy)[:, None] * st(0, n * .08, yy)[:, None] * (st(0, n * .07, yy) * st(0, n * .07, n - yy))[None]; al = al * lo * (1 - st(.80, 1.02, f / (frames - 1)) * .6)
        A = np.dstack([nx * al, ny * al, w * al, al]); k = n // out; A = A.reshape(out, k, out, k, 4).mean((1, 3)); m = np.maximum(A[..., 3:], 1e-3); A[..., :3] /= m; A[..., 0] = np.where(A[..., 3] > .004, A[..., 0] * .5 + .5, .5); A[..., 1] = np.where(A[..., 3] > .004, A[..., 1] * .5 + .5, .5); A[..., 2] = np.where(A[..., 3] > .004, A[..., 2], .3); L.append(A)
    return L
def splash():
    A = burst(0, 4) + burst(1, 9); I = np.concatenate([np.concatenate(A[j * 8:j * 8 + 8], 1) for j in range(4)]); f = os.path.join(OUT, 'splash.webp'); Image.fromarray((np.clip(I, 0, 1) * 255 + .5).astype(np.uint8), 'RGBA').save(f, quality=84, alpha_quality=90, method=6, exact=True); print('splash', os.path.getsize(f) // 1024, 'KB'); return I
if __name__ == '__main__':
    k = sys.argv[1:] or ['foam', 'floor', 'splash']
    if 'foam' in k: save(foam(), 'foam.webp', 88)
    if 'floor' in k: floor()
    if 'splash' in k: splash()
