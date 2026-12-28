# 그물을 종이처럼 펼치고(uv) 점마다 색을 칠해 그림(텍스처)으로 만든다
import numpy as np, numba as nb, xatlas
from scipy import ndimage
def unwrap(v, t, n, res=1024, pad=6):
    a = xatlas.Atlas(); a.add_mesh(v.astype(np.float32), t.astype(np.uint32), n.astype(np.float32)); c = xatlas.ChartOptions(); c.max_iterations = 2; c.normal_deviation_weight = 1.2; p = xatlas.PackOptions(); p.resolution = res; p.padding = pad; p.bilinear = True; p.create_image = False
    a.generate(c, p); vm, idx, uv = a[0]; return vm, idx.astype(np.int64), uv
@nb.njit(cache=True)
def raster(uv, tri, res):
    face = np.full((res, res), -1, np.int64); bary = np.zeros((res, res, 3))
    for i in range(len(tri)):
        ax, ay = uv[tri[i, 0]]; bx, by = uv[tri[i, 1]]; cx, cy = uv[tri[i, 2]]; ax, ay, bx, by, cx, cy = [q * res - .5 for q in (ax, ay, bx, by, cx, cy)]
        d = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy)
        if abs(d) < 1e-12: continue
        for y in range(max(0, int(np.floor(min(ay, by, cy))) - 1), min(res, int(np.ceil(max(ay, by, cy))) + 2)):
            for x in range(max(0, int(np.floor(min(ax, bx, cx))) - 1), min(res, int(np.ceil(max(ax, bx, cx))) + 2)):
                u = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / d; w = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / d; q = 1 - u - w; e = -.02
                if u >= e and w >= e and q >= e: face[y, x] = i; bary[y, x, 0] = u; bary[y, x, 1] = w; bary[y, x, 2] = q
    return face, bary
def texture(v, t, n, uv, color, res=1024, ss=2):
    """color(점, 법선)->선형 색. ss 배로 그려서 줄이면 가장자리가 매끈하다"""
    R = res * ss; face, b = raster(uv, t, R); m = face >= 0; T = t[face[m]]; B = b[m][:, :, None]; P = (v[T] * B).sum(1); N = (n[T] * B).sum(1); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
    img = np.zeros((R, R, 3)); img[m] = np.clip(color(P, N), 0, 1); i = ndimage.distance_transform_edt(~m, return_distances=False, return_indices=True); img = img[i[0], i[1]]
    img = img.reshape(res, ss, res, ss, 3).mean((1, 3)); s = np.where(img <= .0031308, img * 12.92, 1.055 * np.clip(img, 1e-9, None) ** (1 / 2.4) - .055); return (np.clip(s, 0, 1) * 255 + .5).astype(np.uint8)
