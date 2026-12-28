# 물결·물빛 무늬·거품·구름 그림 만들기 → assets/tex/
import numpy as np, os, sys
from PIL import Image
from scipy import ndimage
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/tex/'); os.makedirs(OUT, exist_ok=True)
def waves(n=256, frames=24, seed=7):
    """반복되는 물결: 진짜 물결처럼 파장마다 빠르기가 다르고, 24장이 4초에 한 바퀴 돈다. 물빛 무늬는 빛줄기를 꺾어 바닥에 모아서 만든다"""
    r = np.random.default_rng(seed); k = np.fft.fftfreq(n, 1 / n); KX, KY = np.meshgrid(k, k); K = np.hypot(KX, KY); amp = np.where((K >= 1.5) & (K < 22), np.maximum(K, 1) ** -2.1 * np.exp(-(K / 13) ** 2), 0); ph = np.exp(2j * np.pi * r.random((n, n))) * (r.normal(size=(n, n)) * .35 + 1); T = 4.; w = np.round(np.sqrt(9.8 * K * 2 * np.pi / 9) * T / (2 * np.pi) * .55); w = np.clip(w, 0, 6)
    out = []; sun = np.array([.25, .12]); G = 6; ys, xs = np.mgrid[0:n * G, 0:n * G] / G
    for f in range(frames):
        t = 2 * np.pi * f / frames; H = amp * ph * np.exp(1j * w * t); h = np.fft.ifft2(H).real; s = h.std() if f == 0 else s; h = h / s
        gx = np.fft.ifft2(np.fft.fft2(h) * 2j * np.pi * KX / n).real; gy = np.fft.ifft2(np.fft.fft2(h) * 2j * np.pi * KY / n).real
        g2 = [ndimage.map_coordinates(ndimage.gaussian_filter(q, 1.1, mode='wrap'), [ys, xs], order=1, mode='grid-wrap') for q in (gx, gy)]; d = 34.; px, py = (xs - g2[0] * d) % n, (ys - g2[1] * d) % n
        c = np.histogram2d(py.ravel(), px.ravel(), bins=n, range=[[0, n], [0, n]])[0] / G ** 2; c = ndimage.gaussian_filter(c, .7, mode='wrap'); out.append((gx, gy, c))
    m = max(np.percentile(np.abs(o[0]), 99.7) for o in out); tiles = [np.dstack([np.clip(o[0] / m * .5 + .5, 0, 1), np.clip(o[1] / m * .5 + .5, 0, 1), np.clip((o[2] / 4.2), 0, 1) ** .7]) for o in out]
    A = np.concatenate([np.concatenate(tiles[i * 6:i * 6 + 6], 1) for i in range(4)], 0); Image.fromarray((A * 255 + .5).astype(np.uint8)).save(OUT + 'waves.webp', quality=88, method=6)
def lace(n, r, lo, hi, d, blur):
    """물결이 모은 빛줄기 그물: 거품 줄무늬의 밑그림"""
    k = np.fft.fftfreq(n, 1 / n); KX, KY = np.meshgrid(k, k); K = np.hypot(KX, KY); a = np.where((K >= lo) & (K <= hi), np.maximum(K, 1) ** -1.6, 0) * np.exp(2j * np.pi * r.random((n, n))); h = np.fft.ifft2(a).real; h /= h.std(); G = 5; ys, xs = np.mgrid[0:n * G, 0:n * G] / G
    g = [ndimage.map_coordinates(np.fft.ifft2(np.fft.fft2(h) * 2j * np.pi * q / n).real, [ys, xs], order=1, mode='grid-wrap') for q in (KX, KY)]; c = np.histogram2d(((ys - g[1] * d) % n).ravel(), ((xs - g[0] * d) % n).ravel(), bins=n, range=[[0, n], [0, n]])[0] / G ** 2; c = ndimage.gaussian_filter(c, blur, mode='wrap'); c = np.log1p(c * 2.2); lo, hi = np.percentile(c, [3, 99.3]); return np.clip((c - lo) / (hi - lo), 0, 1)
def foam(n=512, seed=11):
    """R: 거품 그물(밀도에 따라 문턱값으로 잘라 쓴다)  G: 부드러운 얼룩  B: 잔 알갱이"""
    r = np.random.default_rng(seed); net = np.maximum(lace(n, r, 2, 9, 330, 1.6), .72 * lace(n, r, 5, 20, 120, 1.1))
    k = np.fft.fftfreq(n, 1 / n); K = np.hypot(*np.meshgrid(k, k)); q = lambda p, lo, hi: (lambda x: (x - x.min()) / (x.max() - x.min()))(np.fft.ifft2(np.where((K >= lo) & (K <= hi), np.maximum(K, 1) ** -p, 0) * np.exp(2j * np.pi * r.random((n, n)))).real)
    Image.fromarray((np.dstack([net, q(1.6, 1, 40), q(.4, 20, 160)]) * 255).astype(np.uint8)).save(OUT + 'foam.webp', quality=86, method=6)
if __name__ == '__main__': waves(); foam(); print({f: os.path.getsize(OUT + f) // 1024 for f in os.listdir(OUT)}, 'KB')

# ── 표면 무늬(타일·널빤지·모래·잔디…): 밝기만 담은 256 px 그림 10장을 5×2 로 ──
def detail():
    from scipy.ndimage import gaussian_filter as G, gaussian_filter1d as G1
    n = 256; g = np.random.default_rng(4); Y, X = np.mgrid[0:n, 0:n] / n; nz = lambda s, sd=0: (lambda a: (a - a.mean()) / a.std())(G(np.random.default_rng(sd).normal(size=(n, n)), s, mode='wrap')); st = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); L = []
    L.append(np.full((n, n), .80))
    f = (np.stack([X, Y]) * 2) % 1; i = (np.stack([X, Y]) * 2).astype(int); e = np.minimum(f, 1 - f).min(0); v = np.array([[.0, .035], [-.03, .015]])[i[1], i[0]]; L.append(.80 + v + .012 * nz(1.2, 1) + .012 * nz(9, 2) - .20 * st(.030, .012, e) + .05 * st(.075, .035, e) * st(.02, .035, e))                          # 타일
    b = X * 8; fb = b % 1; ib = b.astype(int); gr = G1(np.random.default_rng(3).normal(size=(n, n)), 26, 0, mode='wrap'); gr = G1(gr, .8, 1, mode='wrap'); gr /= gr.std(); tone = np.array([.03, -.05, .015, -.02, .05, -.035, .0, .035])[ib]; eb = np.minimum(fb, 1 - fb); cut = np.abs(((Y + np.array([.1, .6, .35, .85, .2, .7, .45, .95])[ib]) % 1) - .5); L.append(.80 + tone + .030 * gr - .30 * st(.075, .025, eb) - .22 * st(.008, .003, cut))   # 널빤지
    L.append(.80 + .035 * nz(.7, 5) + .030 * nz(5, 6) + .030 * np.sin(TAU_ * (Y * 5 + .10 * nz(22, 7))))                                                                                                                  # 모래
    bl = np.random.default_rng(8).normal(size=(n, n)); bl = G1(G1(bl, 4.5, 0, mode='wrap'), .8, 1, mode='wrap'); bl /= bl.std(); L.append(.79 + .070 * bl + .045 * nz(9, 9))                                                                                                 # 잔디
    r = Y * 4; o = (r.astype(int) % 2) * .5; q = (X * 2 + o) % 1; fr = r % 1; eb = np.minimum(np.minimum(q, 1 - q) * 2, np.minimum(fr, 1 - fr)); L.append(.80 + .035 * np.sin(r.astype(int) * 7.1 + (X * 2 + o).astype(int) * 3.3) + .014 * nz(1.5, 10) - .22 * st(.10, .04, eb))                                                  # 벽돌
    lf = np.zeros((n, n)); gg = np.random.default_rng(11)
    for _ in range(420):
        cx, cy, a, z = gg.uniform(0, 1), gg.uniform(0, 1), gg.uniform(0, 3.14), gg.uniform(.62, .98); dx, dy = (X - cx + .5) % 1 - .5, (Y - cy + .5) % 1 - .5; u, w = dx * np.cos(a) + dy * np.sin(a), -dx * np.sin(a) + dy * np.cos(a); d = (u / .052) ** 2 + (w / .026) ** 2; m = d < 1; lf = np.where(m, z + .10 * (w / .026) - .06 * d, lf)
    L.append(np.where(lf > 0, lf, .56))                                                                                                                                                                                           # 잎
    L.append(.80 + .018 * np.sin(X * TAU_ * 32) * np.sin(Y * TAU_ * 32) + .018 * nz(8, 12))                                                                                                                                    # 천
    r = Y * 5; o = (r.astype(int) % 2) * .5; q = ((X * 4 + o) % 1 - .5) * 2; fr = r % 1; edge = fr - (1 - np.sqrt(np.clip(1 - q * q, 0, 1))) * .42; L.append(.80 + .04 * np.sin(r.astype(int) * 3.7 + (X * 4 + o).astype(int) * 5.1) + .10 * (fr - .5) - .26 * st(.10, .0, np.abs(edge)) * (np.abs(q) < .98))                                        # 기와
    c = np.abs(nz(9, 13)); L.append(.72 + .30 * st(.35, .0, c) + .04 * nz(3, 14))                                                                                                                                                 # 먼바다
    im = np.concatenate([np.concatenate(L[:5], 1), np.concatenate(L[5:], 1)]); Image.fromarray((np.clip(im, 0, 1) * 255).astype(np.uint8)).save(OUT + 'detail.webp', quality=88, method=6)
TAU_ = 2 * np.pi
if __name__ == '__main__': detail()
