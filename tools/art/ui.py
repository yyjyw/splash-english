# 화면 단추·테두리·탭 그림을 입체로 그린다(Blender Cycles) → assets/ui/*.webp
#   python ui.py [이름 ...]      환경 SPP 표본 수
# 단추와 제목판은 가로로만 늘어나는 그림(왼쪽 끝·가운데·오른쪽 끝), 튜브 테두리는 아홉 칸으로 나눠 쓰는 그림이다
import sys, os, math, numpy as np
from kit import *
import bpy, studio
from mathutils import Vector
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '../../assets/ui/'); os.makedirs(OUT, exist_ok=True); SPP = int(os.environ.get('SPP', 64))
def scene(w, h, scale, tilt=62., spp=None, sky=(.80, .90, 1.), power=.62):
    """직교 사진기. 가로 scale 만큼이 그림 너비에 담긴다. tilt 90 이면 바로 위에서, 작을수록 눕혀 본다"""
    s = studio.reset(w, h, spp or SPP, sky, power, True); s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'; s.cycles.max_bounces = 6; a = math.radians(tilt); c = studio.cam((0, -30 * math.cos(a), 30 * math.sin(a)), (0, 0, 0)); c.data.type = 'ORTHO'; c.data.ortho_scale = scale * (max(w, h) / w); c.rotation_euler = (math.pi / 2 - a, 0, 0); return s
def lights(k=1., warm=(1, .96, .88), strip=1.):
    """왼쪽 위의 해, 위쪽의 기다란 흰 판(윤기 줄), 오른쪽 아래의 하늘빛"""
    l = studio.sun((0, 0, 0), 1.9 * k, 14, warm); l.rotation_euler = Vector((-.40, .50, 1.)).to_track_quat('Z', 'Y').to_euler(); a = studio.area((0, 7.0, 6.2), (0, 0, 0), 1., 300 * k * strip); a.data.shape = 'RECTANGLE'; a.data.size, a.data.size_y = 60, 2.2; b = studio.area((6, -7, 3), (0, 0, 0), 5, 60 * k, (.6, .85, 1.)); return l, a, b
def clay(name, c, rough=.22, coat=1., sss=.12, metal=0., emit=0., alpha=1.): return studio.mat(name, rough, coat, 0., tuple(lin(c)) if isinstance(c, str) else c, emit, sss, alpha, metal)
GOLD = lambda n='gold': clay(n, '#ffb81c', .24, .5, 0., .55)
def slab(poly, z0, h, bevel, m, res=6, name='s'):
    """바닥에 눕힌 납작한 판(가장자리가 둥글다). poly 는 (x, y), z0 은 밑면 높이"""
    c = bpy.data.curves.new(name, 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'; P = np.asarray(poly, float); s = c.splines.new('POLY'); s.points.add(len(P) - 1); s.points.foreach_set('co', np.c_[P, np.zeros(len(P)), np.ones(len(P))].ravel()); s.use_cyclic_u = True; b = min(bevel, h / 2 - 1e-3); c.extrude = h / 2 - b; c.bevel_depth = b; c.offset = -b; c.bevel_resolution = res; o = bpy.data.objects.new(name, c); o.location = (0, 0, z0 + h / 2); bpy.context.scene.collection.objects.link(o); c.materials.append(m); return o
def pill(w, h, r=None, n=20, cx=0., cy=0.):
    r = min(w, h) / 2 if r is None else min(r, w / 2, h / 2); q = []
    for (sx, sy, a0) in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)): a = np.radians(np.linspace(a0, a0 + 90, n)); q.append(np.c_[cx + sx * (w / 2 - r) + r * np.cos(a), cy + sy * (h / 2 - r) + r * np.sin(a)])
    return np.concatenate(q)
def raw(v, t, m, name='r'):
    me = bpy.data.meshes.new(name); me.from_pydata(np.asarray(v, float).tolist(), [], [tuple(int(i) for i in q) for q in t]); me.polygons.foreach_set("use_smooth", [True] * len(me.polygons)); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); me.materials.append(m); return o
def swell(w, h, r, n=150):
    """바람 넣은 막의 높이(가운데 1). 둥근 네모의 가장자리에서 0"""
    import scipy.sparse as sp, scipy.sparse.linalg as sl; e = max(w, h) / n; x = np.arange(-w / 2 - e, w / 2 + 2 * e, e); y = np.arange(-h / 2 - e, h / 2 + 2 * e, e); X, Y = np.meshgrid(x, y); q = np.hypot(np.maximum(abs(X) - w / 2 + r, 0), np.maximum(abs(Y) - h / 2 + r, 0)) - r; q = np.where((abs(X) < w / 2 - r) | (abs(Y) < h / 2 - r), np.maximum(abs(X) - w / 2, abs(Y) - h / 2), q); M_ = q < 0; I = -np.ones(M_.shape, int); I[M_] = np.arange(M_.sum()); m = M_.sum(); jj, ii = np.nonzero(M_); A = sp.lil_matrix((m, m)); A.setdiag(4.); R, C = [], []
    for dj, di in ((0, 1), (0, -1), (1, 0), (-1, 0)): t = I[jj + dj, ii + di]; o = t >= 0; R.append(np.nonzero(o)[0]); C.append(t[o])
    R, C = np.concatenate(R), np.concatenate(C); A = (sp.diags([np.full(m, 4.)], [0]) - sp.coo_matrix((np.ones(len(R)), (R, C)), (m, m))).tocsc(); u = sl.spsolve(A, np.ones(m)); Z = np.zeros(M_.shape); Z[M_] = u / u.max(); from scipy.interpolate import RegularGridInterpolator; return RegularGridInterpolator((y, x), Z, bounds_error=False, fill_value=0.)
def pillow(w, h, r, z0, H, m, cy=0., p=.42, pucker=0., per=.72, cols=None):
    """바람 든 방석. p 가 작을수록 가장자리가 가파르게 서고 가운데가 고르다. pucker 는 이음매의 잔주름, per 는 주름 간격, cols 는 (위, 아래) 색"""
    r = min(w, h) / 2 if r is None else min(r, w / 2, h / 2); R = min(w, h) / 2; na = 34; F = swell(w, h, r); ts = 1 - np.cos(np.linspace(0, np.pi / 2, 34)); off = R * ts
    def ring(o):
        q = max(r - o, 1e-4); W, G = (w / 2 - r, h / 2 - r) if o <= r else (max(w / 2 - o, 0), max(h / 2 - o, 0)); P = []
        for sx, sy, a0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)):
            a = np.radians(np.linspace(a0, a0 + 90, na)); P.append(np.c_[sx * W + q * np.cos(a), sy * G + q * np.sin(a)]); nx = {(1, 1): (-1, 1), (-1, 1): (-1, -1), (-1, -1): (1, -1), (1, -1): (1, 1)}[(sx, sy)]; e = P[-1][-1]; f = np.array([nx[0] * W + q * np.cos(np.radians(a0 + 90)), nx[1] * G + q * np.sin(np.radians(a0 + 90))]); u = np.linspace(0, 1, 30)[1:-1]; P.append(e + (f - e) * u[:, None])
        return np.concatenate(P)
    B = ring(0.); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.r_[B, B[:1]], axis=0), axis=1))]; L = d[-1]; k = max(4, round(L / per)); ph = d[:-1] / L * k * TAU; V = []
    for o in off: P = ring(min(o, R - 1e-3)); z = np.clip(F(np.c_[P[:, 1], P[:, 0]]), 0, 1) ** p; near = np.clip(o / (R * .10), 0, 1); z = z * near + (1 - near) * np.sqrt(max(o, 0) / (R * .10) + 1e-9) * np.clip(F(np.c_[ring(R * .10)[:, 1], ring(R * .10)[:, 0]]), 0, 1) ** p; f = np.exp(-((o - R * .16) / (R * .20)) ** 2) * (o > 0); V.append(np.c_[P[:, 0], P[:, 1] + cy, z0 + H * (z - pucker * f * (.5 + .5 * np.cos(ph)))])
    n = len(B); V = np.concatenate(V); T = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(len(off) - 1) for i in range(n)]; T.append(tuple((len(off) - 1) * n + i for i in range(n))); o = raw(V, T, m, 'pillow')
    if cols is not None: u = np.clip((V[:, 1] - cy) / h + .5, 0, 1)[:, None]; u = u * u * (3 - 2 * u); C = lin(cols[1]) * (1 - u) + lin(cols[0]) * u; a = o.data.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.c_[C, np.ones(len(C))].ravel().astype(np.float32))
    return o
def vinyl(name='v', rough=.16): m = studio.mat(name, rough, 1., 0., None, 0., .08); m.node_tree.nodes['Principled BSDF'].inputs['Coat Roughness'].default_value = .05; return m
def mesh(k, m=None, rough=.35, coat=.6):
    """kit 모양을 점 색 그대로 놓는다"""
    V, T, N, C, G, L, S = k.done(); met = G > .75; o = []
    for sel, mm in ((~met[T[:, 0]], m or studio.mat('vc', rough, coat, 0., None, 0., .06)), (met[T[:, 0]], studio.mat('vm', .24, .3, 0., None, 0., 0., 1., .6))):
        if sel.any(): u, i = np.unique(T[sel], return_inverse=True); o.append(studio.add('k', V[u], i.reshape(-1, 3), N[u], C[u], mm))
    return o
def feather(a, name):
    """단단한 데는 두고 그림자만: 그림 가장자리(튜브 테두리는 안쪽 가장자리도)에서 0 으로 옅어지게"""
    h, w = a.shape; y, x = np.mgrid[0:h, 0:w]; s = lambda d, r: (lambda t: t * t * (3 - 2 * t))(np.clip(d / r, 0, 1)); e = np.minimum(np.minimum(x, w - 1 - x), np.minimum(y, h - 1 - y)).astype(float); k = s(e, max(6., min(w, h) * .075))
    if name.startswith('rim_'): k = k * s(118 - e, 22.)
    f = a.astype(float); return np.where(f > 225, f, np.where(f * k < 4, 0, f * k)).astype(np.uint8)
SMALL = ('sq_', 'close', 'ear', 'rnd_', 'nav_', 'ic_', 'lock')
def soft(A):
    """작은 단추: 짙은 그림자가 네모난 가장자리에서 잘려 보이지 않게 더 멀리서부터 거둔다"""
    a = A[..., 3].astype(float); h, w = a.shape; y, x = np.mgrid[0:h, 0:w]; s = lambda t: (lambda t: t * t * (3 - 2 * t))(np.clip(t, 0, 1)); e = np.minimum(np.minimum(x, w - 1 - x), np.minimum(y, h - 1 - y)); r = min(w, h) * .17; sh = (A[..., :3].max(-1) < 105) & (a < 225); b = np.where(sh, a * (.35 + .65 * s(e / r)) * s(e / (r * .8)), a); A[..., 3] = np.where(b < 4, 0, b).astype(np.uint8)
def shoot(name, size=None, pad=0, q=90, crop=False):
    from PIL import Image; p = f'/tmp/ui_{os.getpid()}_{name}.png'; studio.shot(p); im = Image.open(p).convert('RGBA'); os.remove(p)
    if crop: b = im.getchannel('A').point(lambda v: 255 if v > 6 else 0).getbbox(); im = im.crop(b)
    if size: im = im.resize(size if isinstance(size, tuple) else (size, round(im.height * size / im.width)), Image.LANCZOS)
    A = np.asarray(im).copy(); A[..., 3] = feather(A[..., 3], name); name.startswith(SMALL) and soft(A); im = Image.fromarray(A); im.save(OUT + name + '.webp', quality=q, alpha_quality=92, method=6); print(name, im.size, os.path.getsize(OUT + name + '.webp') // 1024, 'KB', flush=True)
def ground_shadow():
    """부드러운 그림자만 받는 바닥"""
    me = bpy.data.meshes.new('g'); me.from_pydata([(-60, -60, 0), (60, -60, 0), (60, 60, 0), (-60, 60, 0)], [], [(0, 1, 2, 3)]); o = bpy.data.objects.new('g', me); bpy.context.scene.collection.objects.link(o); o.is_shadow_catcher = True; return o
# ── 단추: 바람 든 방석. 360×240(가로 세 칸: 144 + 72 + 144) ──
BTN = dict(sun=('#ffdc33', '#ff9e00', '#d46400'), sea=('#2fded2', '#00a39f', '#04696c'), coral=('#ff7a62', '#f03a30', '#a51d17'), white=('#ffffff', '#d9ebf8', '#86adcb'), grape=('#a57bff', '#6f3fe0', '#43258f'), grass=('#83e04a', '#35ad28', '#1f7318'), sky=('#5cbcff', '#1a80ea', '#0f529c'), grey=('#c3d2de', '#93a8ba', '#627a8e'), pink=('#ff97c4', '#f2508e', '#b0265f'), orange=('#ffab4a', '#f97508', '#b54700'))
def key(w, h, W_, H_, name, rad, out, size=None):
    a, b, c = BTN[name]; scene(w, h, w / 100, 66); lights(.98); ground_shadow(); r = min(W_, H_) / 2 if rad is None else rad; lip = '#' + ''.join('%02x' % round((int(a[i:i + 2], 16) + int(b[i:i + 2], 16)) / 2) for i in (1, 3, 5))
    slab(pill(W_, H_, r, cy=.06), .0, .40, .14, clay('b', c, .30, .7)); slab(pill(W_ - .05, H_ - .05, r - .02, cy=.10), .32, .10, .045, clay('a', lip, .2, 1., .05)); pillow(W_ - .17, H_ - .17, max(.1, r - .085), .40, .50, vinyl(), .10, .42, .085, .36, (a, b))
def gloss(W_, H_, r, z=1.02, k=.62, cy=.10):
    """왼쪽 위의 창문 빛 두 조각"""
    m = clay('hl', '#ffffff', .4, 0., 0., 0., .55, k); a = np.radians(np.linspace(100, 168, 18)); R0, R1 = r - .33, r - .47; cx, cY = -W_ / 2 + r, cy + H_ / 2 - r
    def arc(a0, a1): a = np.radians(np.linspace(a0, a1, 16)); c = np.c_[cx + (R0 + R1) / 2 * np.cos(a), cY + (R0 + R1) / 2 * np.sin(a)]; t = (R0 - R1) / 2; o = np.c_[cx + R0 * np.cos(a), cY + R0 * np.sin(a)]; i = np.c_[cx + R1 * np.cos(a), cY + R1 * np.sin(a)][::-1]; e0 = np.radians(np.linspace(a1, a1 + 180, 8)); e1 = np.radians(np.linspace(a0 + 180, a0 + 360, 8)); return np.concatenate([o, c[-1] + t * np.c_[np.cos(e0), np.sin(e0)], i, c[0] + t * np.c_[np.cos(e1), np.sin(e1)]])
    [slab(arc(*q), z, .012, .004, m) for q in ((112, 146), (156, 162))]
def button(name): key(360, 240, 3.30, 1.96, name, None, 'btn_'); gloss(3.30, 1.96, .98); shoot('btn_' + name)
def square(name): key(240, 240, 2.10, 1.96, name, .70, 'sq_'); gloss(2.10, 1.96, .70); shoot('sq_' + name, 168)
def close():
    scene(256, 256, 2.4, 66); lights(.95); ground_shadow(); slab(pill(2.08, 2.08, cy=.06), 0, .40, .14, clay('w', '#ffffff', .3, .8)); pillow(1.80, 1.80, None, .34, .40, vinyl(), .08, .42, .06, .36, ('#ff7a62', '#ee2f26')); w = clay('x', '#ffffff', .3, .6)
    for g in (1, -1): a = math.radians(45 * g); P = pill(1.14, .30, .15); slab(np.c_[P[:, 0] * math.cos(a) - P[:, 1] * math.sin(a), P[:, 0] * math.sin(a) + P[:, 1] * math.cos(a) + .10], .72, .16, .06, w)
    shoot('close', 144)
# ── 튜브 테두리: 모서리 120 + 가장자리 한 무늬 128 + 모서리 120 = 368 ──
RIM = dict(sea=('#12b7b2', '#ffffff'), coral=('#ff5040', '#ffffff'), sun=('#ffb60c', '#ffffff'), grape=('#8a58f4', '#ffffff'), sky=('#2a97f5', '#ffffff'))
def frame(name):
    P = 1.28; R = 2 * P / np.pi; r = .27; e = P / 2; a, b = RIM[name]; c = np.array([(e, e), (-e, e), (-e, -e), (e, -e)]); path, s = [], []; n = 40; t0 = 0.
    for i in range(4):
        th = np.radians(np.linspace(90 * i, 90 * (i + 1), n, endpoint=False)); path.append(np.c_[c[i, 0] + R * np.cos(th), c[i, 1] + R * np.sin(th)]); s.append(t0 + np.arange(n) / n); t0 += 1; d = np.array([np.cos(np.radians(90 * (i + 1))), np.sin(np.radians(90 * (i + 1)))]); p0 = c[i] + R * d; p1 = c[(i + 1) % 4] + R * d; u = np.arange(n) / n; path.append(p0 + (p1 - p0) * u[:, None]); s.append(t0 + u); t0 += 1
    path = np.concatenate(path); s = np.concatenate(s); N = len(path); sec = 28; T_ = np.roll(path, -1, 0) - np.roll(path, 1, 0); T_ /= np.linalg.norm(T_, axis=1, keepdims=True); O = np.c_[T_[:, 1], -T_[:, 0]]; f = (s + .25) % 1; stripe = f < .5; seam = np.minimum(np.abs(f - .5), np.minimum(f, 1 - f)); rr = r * (1 - .055 * np.exp(-(seam / .018) ** 2)); ph = np.arange(sec) / sec * TAU; V = np.stack([path[:, None, 0] + O[:, None, 0] * np.cos(ph) * rr[:, None], path[:, None, 1] + O[:, None, 1] * np.cos(ph) * rr[:, None], np.sin(ph) * rr[:, None] + r], -1).reshape(-1, 3); T = np.array([(i * sec + j, i * sec + (j + 1) % sec, ((i + 1) % N) * sec + j) for i in range(N) for j in range(sec)] + [(i * sec + (j + 1) % sec, ((i + 1) % N) * sec + (j + 1) % sec, ((i + 1) % N) * sec + j) for i in range(N) for j in range(sec)])
    C = np.where(np.repeat(stripe, sec)[:, None], lin(a), lin(b)); V = np.c_[V[:, 0], V[:, 2], -V[:, 1]]; scene(368, 368, 3.68, 90); lights(.90); ground_shadow(); nn = norms(V, T); T, nn = (T, nn) if (nn[:, 1] * (V[:, 1] - r)).mean() > 0 else (T[:, ::-1], -nn); studio.add('t', V, T, nn, C, studio.mat('t', .16, 1., 0., None, 0., .10)); shoot('rim_' + name, 368)
# ── 제목판: 금테를 두른 에나멜 판(가로 세 칸: 150 + 60 + 150, 높이 180) ──
SIGN = dict(sea=('#1fb0e6', '#0a74b8'), coral=('#ff6a55', '#e0332a'), grape=('#9b6cff', '#6236cf'), sun=('#ffb52e', '#f07f00'), navy=('#2f74dd', '#173f94'))
def signp(name):
    a, b = SIGN[name]; scene(360, 180, 3.6, 68); lights(1.0); ground_shadow(); slab(pill(3.30, 1.44, .56, cy=.05), 0, .36, .13, GOLD()); pillow(3.02, 1.16, .44, .26, .20, vinyl(), .05, .36, 0., .5, (a, b)); [slab(pill(.15, .15, cx=1.42 * g, cy=.05), .34, .11, .05, GOLD('g2')) for g in (1, -1)]; shoot('sign_' + name)
def kits(name, f, size=192, tilt=52., span=2.4, turn=0., cy=.0, sky=.75, up=0., ry=0.):
    k = Kit(); k.push(ry=turn); f(k); k.pop(); scene(size * 2, size * 2, span, tilt, power=sky); lights(1.0); ground_shadow(); o = mesh(k)
    for q in o: q.location = (0, -cy, up)
    shoot(name, size)
# ── 서 있는 물건: 게임 소품 도구로 만들고 정면 조금 위에서 찍는다 ──
def stand(name, f, size=192, span=2.4, tilt=16., turn=0., cy=0., q=90, spp=None, crop=False, w=None, sha=True, sky=.70, rough=.26, coat=1., rich=False):
    """f(k) 가 세운 물건(높이 0 이 바닥). cy 는 그림 가운데에 올 높이"""
    k = Kit(); k.push(ry=turn); f(k); k.pop(); W_ = w or size; s = scene(W_ * 2, size * 2, span * W_ / size, tilt, spp, power=sky); l = studio.sun((0, 0, 0), 2.1, 12, (1, .96, .88)); l.rotation_euler = Vector((-.55, -.75, 1.05)).to_track_quat('Z', 'Y').to_euler(); r = studio.area((3.2, 2.5, 3.6), (0, 0, .8), 3, 160, (.75, .92, 1.)); a = studio.area((-2.5, -5, 4.5), (0, 0, .6), 1.8, 130)
    c = s.camera; e = math.radians(tilt); c.location = (0, -30 * math.cos(e), cy + 30 * math.sin(e)); o = richmesh(k) if rich else mesh(k, None, rough, coat)
    if sha: ground_shadow()
    shoot(name, (W_, size) if not crop else size, q=q, crop=crop)
def wrap(k, f, tip=50, s=1., loc=(0, 0, 0)):
    """눕힌 단추 위에 세우듯 얹는다(사진기를 바라보게)"""
    k.push(loc, R=rot(-tip, 0, 0), sc=s); f(k); k.pop()
def solid(poly, depth, bevel=.05, z=0., n=None):
    """오목한 모양도 되는 두툼한 판(정면 +z). 모서리가 둥글다"""
    c = bpy.data.curves.new('p', 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'
    for P in (poly if isinstance(poly, list) and np.ndim(poly[0]) == 2 else [poly]): P = np.asarray(P, float); q = c.splines.new('POLY'); q.points.add(len(P) - 1); q.points.foreach_set('co', np.c_[P, np.zeros(len(P)), np.ones(len(P))].ravel()); q.use_cyclic_u = True
    c.extrude = depth / 2 - bevel; c.bevel_depth = bevel; c.bevel_resolution = 4; c.offset = -bevel; return curve(c)
def curve(c):
    """굽은 선 자료를 (점, 세모, 법선)으로"""
    o = bpy.data.objects.new('g', c); bpy.context.scene.collection.objects.link(o); e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); m = e.to_mesh(); m.calc_loop_triangles(); nv, nl, nt = len(m.vertices), len(m.loops), len(m.loop_triangles); v = np.zeros(nv * 3); m.vertices.foreach_get('co', v); L = np.zeros(nl, np.int32); m.loops.foreach_get('vertex_index', L); t = np.zeros(nt * 3, np.int32); m.loop_triangles.foreach_get('loops', t); e.to_mesh_clear(); bpy.context.scene.collection.objects.unlink(o); return Prim(*MK.soft(v.reshape(-1, 3), L[t].reshape(-1, 3), 42))
import marks as MK, things as TH, props3 as P3, props4 as P4, props5 as P5, props6 as P6, crosses as CR
M('gold', '#ffc02a', .95); M('silver', '#dfe8f2', .95); M('bronze', '#e08a4a', .95); M('snow', '#f4faff', .3)
def star(k, off=False): v0 = len(k.V); MK.star5(k); k.C[v0] = np.repeat(lin('#ffcb1f' if not off else '#6f93b8')[None], len(k.C[v0]), 0) if off else (lambda u: lin('#ffa000') * (1 - u) + lin('#ffe640') * u)(np.clip((k.V[v0][:, 1] - .20) / .95, 0, 1)[:, None]); k.G[v0] = np.full(len(k.G[v0]), .5)
def medal(c, rib, dark):
    def f(k):
        with k.push((0, .92, 0)):
            for g in (1, -1): k.put(plate([(-.20, .95), (.20, .95), (.26, -.1), (-.14, -.1)], .05, .015), rib if g > 0 else '#ffffff', (.27 * g, .16, -.10 - .03 * g), (0, 0, -21 * g))
            k.put(lathe([(.0, -.13), (.66, -.13), (.76, -.06), (.78, .02), (.74, .09), (.66, .10), (.60, .045), (0, .045)], 60, 50), 'any', (0, -.10, 0), (90, 0, 0), color=c, gloss=.95); n = 20; [k.put(ball(.045, 8, 6), 'any', (.69 * np.sin(a), -.10 + .69 * np.cos(a), .10), color=c, gloss=.95) for a in np.arange(n) / n * TAU]
            k.push((0, -.13, .05), 0, 1.02); v0 = len(k.V); MK.star5(k); k.C[v0] = np.repeat(lin(dark)[None], len(k.C[v0]), 0); k.G[v0] = np.full(len(k.G[v0]), .5); k.pop()
    return f
def book(k):
    """별 표지의 두툼한 공책"""
    for z, c in ((-.21, '#0a9c98'), (.21, '#1fcfc6')): k.put(rbox((1.32, 1.66, .09), .045), 'any', (0, .83, z), color=c, gloss=.5)
    k.put(rbox((.10, 1.66, .50), .045), 'any', (-.64, .83, 0), color='#078c8a', gloss=.5); k.put(rbox((1.20, 1.54, .35), .02), 'any', (.02, .83, 0), color='#fff8e6'); [k.put(rbox((1.205, .012, .30), .004), 'any', (.024, .14 + i * .2, 0), color='#e6d6b4') for i in range(8)]
    k.put(plate(MK.fat(.42, .46, 5, .54), .10, .04), 'any', (.06, .92, .28), color='#ffd12a', gloss=.6); k.put(rbox((.92, .10, .03), .01), 'any', (.06, .34, .262), color='#ffffff'); k.put(plate([(-.10, 0), (.10, 0), (.10, -.52), (0, -.40), (-.10, -.52)], .04, .01), 'any', (.36, .08, .05), color='#ff4d5e')
def wrench(k):
    k.push((0, .95, 0), R=rot(0, 0, -38), sc=1.12); k.put(rbox((.26, 1.25, .18), .06), 'any', (0, -.15, 0), color='#ff5a48', gloss=.6); k.put(rbox((.14, .80, .20), .05), 'any', (0, -.22, .0), color='#ffd23a', gloss=.6)
    for y, q in ((.68, 180), (-.92, 0)): b = np.linspace(38, 322, 26); P = np.r_[np.c_[.37 * np.cos(np.radians(b)), .37 * np.sin(np.radians(b))], [(.16, -.12), (.02, -.12), (.02, .12), (.16, .12)]]; k.put(solid(P, .22, .06), 'any', (0, y, 0), (0, 0, 90 if q else -90), color='#e2ebf4', gloss=.95)
    k.pop()
def pencil(k): k.push((0, .95, -.16), R=rot(0, 0, 40)); k.put(cyl(.13, .13, 1.25, 6, .02), 'any', (0, .02, 0), color='#ffc21f', gloss=.5); k.put(cyl(.13, .02, .28, 6), 'any', (0, -.75, 0), (180, 0, 0), color='#ffe2b4'); k.put(cyl(.045, .008, .10, 6), 'any', (0, -.86, 0), (180, 0, 0), color='#2b3a55'); k.put(cyl(.135, .135, .12, 12), 'silver', (0, .70, 0)); k.put(cyl(.13, .12, .16, 12, .05), 'any', (0, .84, 0), color='#ff7fae'); k.pop()
def gear(k, c='#eef5fc', c2='#4cb8ff'):
    n = 8; P = []
    for i in range(n): b = i / n * TAU; P += [((r) * np.cos(b + d), r * np.sin(b + d)) for d, r in ((-.24, .60), (-.155, .84), (.155, .84), (.24, .60))]
    k.push((0, .92, 0)); k.put(solid(P, .36, .09), 'any', color=c, gloss=.85); k.put(torus(.36, .10, 40, 10), 'any', (0, 0, .17), (90, 0, 0), color=c, gloss=.85); k.put(cyl(.30, .30, .36, 30, .03), 'any', (0, 0, .02), (90, 0, 0), color=c2, gloss=.8); k.pop()
def lockk(k, c='#ffc62e'): k.push((0, .62, 0), 0, 1.35); k.put(rbox((.66, .52, .30), .09), 'any', (0, -.12, 0), color=c, gloss=.6); k.put(tube(smooth([(-.19, .08, 0), (-.19, .30, 0), (-.13, .43, 0), (0, .48, 0), (.13, .43, 0), (.19, .30, 0), (.19, .08, 0)], 19), .062, 14), 'silver'); k.put(cyl(.085, .085, .06, 18, .02), 'ink2', (0, -.07, .14), (90, 0, 0)); k.put(rbox((.075, .17, .05), .02), 'ink2', (0, -.17, .145)); k.pop()
def globe(k):
    k.put(ball(.82, 40, 26), 'any', (0, .95, 0), color='#2f9cf2', gloss=.8); g = np.random.default_rng(4)
    for i in range(15): d = g.normal(size=3); d /= np.linalg.norm(d); d[2] = abs(d[2]); r = g.uniform(.16, .34); k.put(ball((r, r * .8, r), 14, 9), 'any', np.array((0, .95, 0)) + d * (.86 - r * .55), color='#5fce4a' if i % 3 else '#ffd36b', gloss=.3)
    for i, (x, y, z, s) in enumerate(((-.62, 1.52, .45, .20), (.70, 1.35, .42, .17), (.42, .50, .80, .15))): [k.put(ball(s * q, 14, 9), 'any', (x + dx * s, y + dy * s, z), color='#ffffff') for q, dx, dy in ((1, 0, 0), (.75, .95, -.15), (.7, -.95, -.12))]
def check(k): k.push((0, .85, 0)); k.put(lathe([(0, -.14), (.72, -.14), (.82, -.05), (.82, .05), (.70, .14), (0, .16)], 60, 50), 'any', r=(90, 0, 0), color='#4fcb35', gloss=.6); k.put(tube([(-.36, .02, .20), (-.10, -.26, .22), (.40, .30, .20)], .105, 14), 'any', color='#ffffff', gloss=.4); k.pop()
def bolt(k): k.push((0, .90, 0), 0, 1.); k.put(solid([(.20, .92), (-.56, -.12), (-.08, -.12), (-.26, -.92), (.56, .22), (.08, .22), (.44, .92)], .34, .10), 'any', color='#ffc21a', gloss=.6); k.pop()
def shellk(k): k.push((0, .88, 0), 0, 2.9); v0 = len(k.V); TH.shell(k); k.pop(); [k.C.__setitem__(i, np.repeat(lin('#ffc42c' if i < v0 + 2 else '#ffe9a8')[None], len(k.C[i]), 0)) or k.G.__setitem__(i, np.full(len(k.G[i]), .55)) for i in range(v0, len(k.C))]
def trophyk(k): k.push((0, .30, 0), 0, 1.62); v0 = len(k.V); TH.trophy(k); k.pop(); [k.G.__setitem__(i, np.minimum(k.G[i], .6) if i >= v0 + 3 else np.full(len(k.G[i]), .95)) for i in range(v0, len(k.C))]
def beach(k): P3.ballb(k, .8, (0, .05, 0))
def navi(name, bg, *f, s=1.06, tip=50, y=.16, spp=None):
    """탭 그림: 바람 든 방석 위로 물건이 톡 튀어나온다"""
    k = Kit()
    for g in f: wrap(k, g, tip, s, (0, .62, .72 - y))
    key(256, 272, 2.10, 1.96, bg, .70, 'nav_'); [setattr(o, 'location', (o.location[0], o.location[1], o.location[2])) for o in bpy.context.scene.objects]; mesh(k, None, .26, 1.); l = studio.area((-2.5, -5, 6), (0, 0, 1), 1.8, 90); c = bpy.context.scene.camera; c.data.ortho_scale = 2.56 * 272 / 256; e = math.radians(66); c.location = (0, -30 * math.cos(e) + .30, 30 * math.sin(e)); shoot('nav_' + name, (192, 204), q=90)
def tube4(k, R=.40, r=.14, a='#ff4a3e', b='#ffffff', n=4):
    """줄무늬 튜브(정면 +z)"""
    v, t, m = torus(R, r, 96, 18); u = (np.arctan2(v[:, 2], v[:, 0]) / TAU * n + .125 * n) % 1; k.put((v, t, m), 'any', r=(90, 0, 0), color=np.where((u < .5)[:, None], lin(a), lin(b)), gloss=.6)
# ── 이름판(로고): 바람 든 풍선 글자, 뒤에서 솟는 물보라, L 의 발등에 앉은 오리 ──
def balloon(ch, size=400, H=.20, p=.50, font='LilitaOne-Regular'):
    """글자 모양의 막에 바람을 넣은 높이판. 글자 크기 1 의 좌표 (점, 세모, 법선)"""
    import scipy.sparse as sp, scipy.sparse.linalg as sl; from PIL import Image, ImageDraw, ImageFont; from scipy.ndimage import gaussian_filter
    F = ImageFont.truetype(os.path.join(os.environ.get('SPLASH_FONTS', 'fonts'), font + '.ttf'), size); x0, y0, x1, y1 = F.getbbox(ch); w, h = x1 - x0 + 8, y1 - y0 + 8; im = Image.new('L', (w, h)); ImageDraw.Draw(im).text((4 - x0, 4 - y0), ch, 255, F); M_ = gaussian_filter(np.asarray(im) / 255., .8) > .5; I = -np.ones(M_.shape, int); m = int(M_.sum()); I[M_] = np.arange(m); jj, ii = np.nonzero(M_); R, C = [], []
    for dj, di in ((0, 1), (0, -1), (1, 0), (-1, 0)): t = I[jj + dj, ii + di]; o = t >= 0; R.append(np.nonzero(o)[0]); C.append(t[o])
    R, C = np.concatenate(R), np.concatenate(C); A = (sp.diags([np.full(m, 4.02)], [0]) - sp.coo_matrix((np.ones(len(R)), (R, C)), (m, m))).tocsc(); u = sl.spsolve(A, np.ones(m)); Z = np.zeros(M_.shape); Z[M_] = (u / np.percentile(u, 99)) ** p * H; Z = np.where(M_, gaussian_filter(Z, 1.1), 0); asc = F.getmetrics()[0]
    gy, gx = np.gradient(gaussian_filter(Z, 1.2) * size); N = np.stack([-gx, gy, np.ones_like(gx)], -1); N /= np.linalg.norm(N, axis=-1, keepdims=True); a, b, c, d = I[:-1, :-1], I[:-1, 1:], I[1:, :-1], I[1:, 1:]; ok = (a >= 0) & (b >= 0) & (c >= 0) & (d >= 0); T = np.concatenate([np.c_[a[ok], c[ok], b[ok]], np.c_[b[ok], c[ok], d[ok]]]); V = np.c_[(ii + x0 - 4) / size, (asc - (jj + y0 - 4)) / size, Z[M_]]; return V, T, N[M_], F.getlength(ch) / size
def outline(ch, off, depth, bevel):
    """글자 뒤에 받치는 둥근 테두리 판(왼쪽 아래가 기준)"""
    c = bpy.data.curves.new('g', 'FONT'); c.body = ch; c.font = bpy.data.fonts.load(os.path.join(os.environ.get('SPLASH_FONTS', 'fonts'), 'LilitaOne-Regular.ttf'), check_existing=True); c.extrude = depth / 2 - bevel; c.bevel_depth = bevel; c.bevel_resolution = 4; c.resolution_u = 10; c.offset = off - bevel; o = bpy.data.objects.new('g', c); bpy.context.scene.collection.objects.link(o); return c, o
def word3(s, x, y, sc, cols, ink, rim, arc=0., tilt=0., z=0., jig=(), gap=-.012, seed=0):
    """풍선 글자 한 줄. cols 는 (위, 아래) 색, ink 는 테두리, rim 은 바깥 흰 띠"""
    L = [balloon(c) for c in s]; W = sum(l[3] for l in L) + gap * (len(s) - 1); px = -W / 2; vm = vinyl('ltr' + s, .13); im = clay('ink' + s, ink, .22, 1., .05); rm = clay('rim' + s, rim, .3, .7, .1); pos = []
    for i, (c, (V, T, N, adv)) in enumerate(zip(s, L)):
        cx = px + adv / 2; j = jig[i] if i < len(jig) else (0, 0, 1.); rz = math.radians(-cx * arc * 57 + j[1] + tilt); base = np.array([cx, -arc * cx * cx / 2 * 1.0 + j[0]]); cs, sn = math.cos(rz), math.sin(rz); k = sc * j[2]; hh = .36
        def at(P, dz): q = (P[:, :2] - (adv / 2, hh)) * j[2]; q = np.c_[q[:, 0] * cs - q[:, 1] * sn, q[:, 0] * sn + q[:, 1] * cs] + base + (0, hh); return np.c_[x + q[:, 0] * sc, y + q[:, 1] * sc, z + dz + P[:, 2] * k]
        U = at(V, .078 * sc); lo, hi = V[:, :2].min(0), V[:, :2].max(0); n = np.c_[N[:, 0] * cs - N[:, 1] * sn, N[:, 0] * sn + N[:, 1] * cs, N[:, 2]]; u = np.clip((V[:, 1] - .02) / .70, 0, 1)[:, None]; u = u * u * (3 - 2 * u); C = lin(cols[1]) * (1 - u) + lin(cols[0]) * u; studio.add('L', U, T, n, C, vm)
        for off, dep, bev, dz, m in ((.050, .20, .055, .0, im), (.098, .15, .055, -.10, rm)):
            cu, o = outline(c, off, dep, bev); e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = e.to_mesh(); me.calc_loop_triangles(); v = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('co', v); L_ = np.zeros(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', L_); t = np.zeros(len(me.loop_triangles) * 3, np.int32); me.loop_triangles.foreach_get('loops', t); e.to_mesh_clear(); bpy.data.objects.remove(o); v = v.reshape(-1, 3); v, t, n = MK.soft(v, L_[t].reshape(-1, 3), 50); a, b = v[:, :2].min(0), v[:, :2].max(0); v[:, :2] = (v[:, :2] - (a + b) / 2) * ((hi - lo + 2 * off) / (b - a)) + (lo + hi) / 2; q = at(v, dz * sc); n = np.c_[n[:, 0] * cs - n[:, 1] * sn, n[:, 0] * sn + n[:, 1] * cs, n[:, 2]]; studio.add('o', q, t, n, None, m)
        pos.append((x + base[0] * sc, y + base[1] * sc, rz)); px += adv + gap
    return pos
def water(name, blobs, res=.035, col='#36c4ff'):
    """물방울 덩어리(메타볼). blobs 는 (x, y, z, 반지름)"""
    b = bpy.data.metaballs.new(name); b.resolution = b.render_resolution = res; b.threshold = .35; o = bpy.data.objects.new(name, b); bpy.context.scene.collection.objects.link(o); m = clay('w' + name, col, .08, 1., .35); e = m.node_tree.nodes['Principled BSDF']; e.inputs['Subsurface Radius'].default_value = (.03, .12, .25); b.materials.append(m)
    for x, y, z, r in blobs: q = b.elements.new(); q.co = (x, -z, y); q.radius = r * 1.55
    return o
def splash_(g, cx, cy, rx, ry, n, z=-.45, up=1.):
    """가운데에서 사방으로 튀는 물줄기: 끝에 방울이 맺힌다"""
    B = []; D = []
    for i in range(n):
        a = math.pi * (-.06 + 1.12 * (i + .5) / n) + g.uniform(-.06, .06); L = g.uniform(.80, 1.22) * (1 + .12 * math.sin(a)); m = 15
        for j in range(m): u = j / (m - 1); r = .19 * (1 - u) ** .8 + .052 + (.075 * math.exp(-((u - 1) / .10) ** 2)); d = .55 + (L - .55) * u; B.append((cx + math.cos(a) * rx * d, cy + math.sin(a) * ry * d * up - .10 * u * u, z + .10 * u, r))
        if g.random() < .8: d = L + g.uniform(.10, .20); D.append((cx + math.cos(a + .05) * rx * d, cy + math.sin(a + .05) * ry * d - .10, z + .1, g.uniform(.045, .085)))
    for i in range(26): a = i / 26 * TAU; B.append((cx + math.cos(a) * rx * .55, cy + math.sin(a) * ry * .50, z - .05, .30))
    B += [(cx + x * rx * .42, cy + y * ry * .34, z - .08, .34) for x in np.linspace(-1, 1, 7) for y in (-1, 0, 1)]
    return B, D
def logo(name='logo', W=1180, H=800):
    g = np.random.default_rng(11); s = scene(W, H, 4.42, 9, sky=(.82, .92, 1.), power=.60); c = s.camera; e = math.radians(9); cy = 1.02; c.location = (0, -30 * math.cos(e), cy + 30 * math.sin(e)); l = studio.sun((0, 0, 0), 2.0, 9, (1, .97, .90)); l.rotation_euler = Vector((-.50, -.95, 1.15)).to_track_quat('Z', 'Y').to_euler(); a = studio.area((-1.2, -5.5, 6.0), (0, 0, 1.), 1., 210); a.data.shape = 'RECTANGLE'; a.data.size, a.data.size_y = 7, .8; studio.area((4, -2, -2.5), (0, 0, .8), 3, 60, (.5, .85, 1.))
    P = word3('SPLASH', 0, 1.05, 1.18, ('#ffffff', '#8fe3ff'), '#0b56b8', '#ffffff', .115, 0, .20, ((.02, 5, 1.08), (-.02, -3, .97), (.03, 2, 1.02), (-.01, -3, .98), (.03, 3, .99), (.0, -5, 1.07)))
    word3('English', .04, .235, .86, ('#fff25a', '#ff9a00'), '#d43314', '#ffffff', .085, 2.0, .62, ((0, 0, 1.12), (0, 2, 1.), (.0, -2, 1.), (.01, 2, 1.), (0, -3, 1.), (.0, 2, 1.), (0, -1, 1.03)))
    B, D = splash_(g, 0, 1.02, 1.86, 1.20, 15); water('sp', B); [water('d%d' % i, [d], .02) for i, d in enumerate(D)]
    k = Kit(); ax, ay, r = P[3]; k.push((ax - .02, ay + .865, .10), 22, .128); P5.bigduck(k, 1., '#ff4d42'); k.pop(); hx, hy, r = P[5]; k.push((hx + .27, hy + .80, .36), R=rot(8, -20, -20), sc=1.); tube4(k, .27, .098); k.pop(); k.push((-1.50, .33, .62), R=rot(0, 0, 18), sc=.52); v0 = len(k.V); MK.star5(k); v = k.V[v0]; k.C[v0] = np.where((np.hypot(v[:, 0] % .09 - .045, v[:, 1] % .09 - .045) < .022)[:, None], lin('#ffd0a0'), lin('#ff7a3c')); k.G[v0] = np.full(len(v), .3); k.pop(); mesh(k, None, .22, 1.); shoot(name, (W, H), q=88)
# ── 무늬까지 살린 모형(간판 그림, 줄무늬, 바둑무늬, 기와, 잎) ──
def richmat():
    m = bpy.data.materials.new('rich'); m.use_nodes = True; N = m.node_tree.nodes; L = m.node_tree.links; B = N['Principled BSDF']; B.inputs['Roughness'].default_value = .34; B.inputs['Coat Weight'].default_value = .55; B.inputs['Subsurface Weight'].default_value = .05; B.inputs['Subsurface Scale'].default_value = .1
    def at(n): q = N.new('ShaderNodeAttribute'); q.attribute_name = n; return q
    def M_(op, a, b=0., c=None):
        q = N.new('ShaderNodeMath'); q.operation = op
        for i, x in enumerate((a, b, c)):
            if x is None: continue
            if isinstance(x, (int, float)): q.inputs[i].default_value = x
            else: L.new(x, q.inputs[i])
        return q.outputs[0]
    col, c2, pu, gl = at('Col').outputs['Color'], at('C2').outputs['Color'], N.new('ShaderNodeSeparateXYZ'), at('GL').outputs['Fac']; L.new(at('PU').outputs['Vector'], pu.inputs[0]); u, v, i = pu.outputs; band = lambda x: M_('GREATER_THAN', M_('ABSOLUTE', M_('SUBTRACT', M_('FRACT', x), .5)), .25); is_ = lambda n: M_('COMPARE', i, float(n), .4)
    bu, bv, bt = band(u), band(v), band(M_('ADD', u, v)); chk = M_('SUBTRACT', M_('ADD', bu, bv), M_('MULTIPLY', M_('MULTIPLY', bu, bv), 2.)); blk = M_('MULTIPLY', M_('GREATER_THAN', i, 3.5), M_('LESS_THAN', i, 8.5)); wn = N.new('ShaderNodeTexWhiteNoise'); wn.noise_dimensions = '2D'; cv = N.new('ShaderNodeCombineXYZ'); L.new(M_('FLOOR', u), cv.inputs[0]); L.new(M_('FLOOR', v), cv.inputs[1]); L.new(cv.outputs[0], wn.inputs[0]); ge = N.new('ShaderNodeNewGeometry'); nz = N.new('ShaderNodeSeparateXYZ'); L.new(ge.outputs['Normal'], nz.inputs[0]); leaf = M_('ADD', is_(13), M_('ADD', is_(14), is_(28))); up = M_('ADD', M_('MULTIPLY', nz.outputs[2], .5), .42)
    k = M_('ADD', M_('MULTIPLY', is_(1), bu), M_('ADD', M_('MULTIPLY', is_(2), chk), M_('ADD', M_('MULTIPLY', is_(9), bt), M_('ADD', M_('MULTIPLY', blk, M_('MULTIPLY', wn.outputs[0], .7)), M_('MULTIPLY', leaf, up))))); mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.clamp_factor = True; L.new(k, mx.inputs[0]); L.new(col, mx.inputs[6]); L.new(c2, mx.inputs[7]); dk = M_('SUBTRACT', 1., M_('MULTIPLY', blk, M_('MULTIPLY', .34, M_('MAXIMUM', M_('LESS_THAN', M_('FRACT', v), .12), M_('MULTIPLY', M_('LESS_THAN', M_('FRACT', u), .08), .8))))); hs = N.new('ShaderNodeVectorMath'); hs.operation = 'SCALE'; L.new(mx.outputs[2], hs.inputs[0]); L.new(dk, hs.inputs[3])
    im = N.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(os.path.join(HERE, '../../assets/tex/signs.webp'), check_existing=True); uv = N.new('ShaderNodeCombineXYZ'); L.new(M_('DIVIDE', u, 64.), uv.inputs[0]); L.new(M_('SUBTRACT', 1., M_('DIVIDE', v, 64.)), uv.inputs[1]); L.new(uv.outputs[0], im.inputs[0]); m2 = N.new('ShaderNodeMix'); m2.data_type = 'RGBA'; L.new(M_('ADD', is_(16), is_(17)), m2.inputs[0]); L.new(hs.outputs[0], m2.inputs[6]); L.new(im.outputs[0], m2.inputs[7]); L.new(m2.outputs[2], B.inputs['Base Color']); L.new(M_('MULTIPLY', M_('GREATER_THAN', gl, .8), .85), B.inputs['Metallic']); return m
def richmesh(k):
    d = k.full(); o = d[0] if isinstance(d, tuple) else d; t = d[1] if isinstance(d, tuple) else d['t']; ob = studio.add('rich', o['v'], t, o['n'], o['c'], richmat()); me = ob.data
    for n, x in (('C2', np.c_[o['c2'], np.ones(len(o['v']))]), ('PU', np.c_[o['u'], o['p'], np.ones(len(o['v']))])): a = me.color_attributes.new(n, 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', x.ravel().astype(np.float32))
    a = me.attributes.new('GL', 'FLOAT', 'POINT'); a.data.foreach_set('value', np.asarray(o['g'], np.float32)); return ob
# ── 떠다니는 작은 섬: 월드마다 하나 ──
def base(k, top='#6cc63f', top2='#a5e35a', r=1.60, sand=False, rock='#b98d63'):
    g = np.random.default_rng(5); a = np.arange(49) / 48 * TAU; w = 1 + .05 * np.sin(a * 5 + 1) + .035 * np.sin(a * 9); pr = [(0, -1.12), (.34, -1.02), (.62, -.74), (.98, -.52), (1.30, -.26), (1.52, -.10)]; V = np.array([[q * w[i] * (1 + .06 * np.sin(a[i] * 7 + j * 2.1)) * np.sin(a[i]), y + .05 * np.sin(a[i] * 6 + j) * (j > 0), q * w[i] * np.cos(a[i])] for j, (q, y) in enumerate(pr) for i in range(49)]); t = grid(49, len(pr)); n = norms(V, t); n, t = (n, t) if (n * V).sum() > 0 else (-n, t[:, ::-1]); k.put(Prim(V, t, n), 'any', color=rock, c2='#d8b083', pat='rock')
    ed = lambda q, y: np.c_[q * w * np.sin(a), 0 * a + y, q * w * np.cos(a)]; R_ = [ed(1.46, -.14), ed(1.60, -.10), ed(1.645, -.02), ed(1.61, .05), ed(1.52, .08), ed(0., .10)]; V = np.concatenate(R_); t = grid(49, len(R_)); n = norms(V, t); n, t = (n, t) if n[-60:, 1].mean() > 0 else (-n, t[:, ::-1]); k.put(Prim(V, t, n), 'any', color=top, c2=top2, pat='none' if sand else 'grass')
def pond(k, P, c='#25b7ea', y=.115, rim='#fff6e4', w=.05): P = np.asarray(P, float); q = smooth(np.r_[P, P[:1]], 60); k.put(tube(np.c_[q[:, 0], 0 * q[:, 0] + y - .01, q[:, 1]], w, 8, False), 'any', color=rim, gloss=.3); v = np.r_[np.c_[q[:, 0], 0 * q[:, 0] + y, q[:, 1]], [[q[:, 0].mean(), y, q[:, 1].mean()]]]; n = len(q); t = np.array([(i, (i + 1) % n, n) for i in range(n)]); m = np.cross(v[t[0, 1]] - v[t[0, 0]], v[t[0, 2]] - v[t[0, 0]])[1]; k.put(Prim(v, t if m > 0 else t[:, ::-1], np.repeat([[0, 1., 0]], n + 1, 0)), 'any', color=c, gloss=.75)
def at(k, x, z, ry, s, f, y=.09): k.push((x, y, z), ry, s); f(k); k.pop()
def oval(cx, cz, rx, rz, n=14, w=0.): a = np.arange(n) / n * TAU; return np.c_[cx + rx * np.cos(a) * (1 + w * np.sin(3 * a)), cz + rz * np.sin(a)]
def w1(k):
    base(k); at(k, .42, -.62, -10, .118, lambda k: P4.schoolhouse(k)); pond(k, oval(-.30, .50, .78, .52, w=.06)); at(k, -.30, 1.02, 0, .125, CR.gate); at(k, -1.10, -.35, 20, .15, lambda k: P5.slidetower(k, 1)); [at(k, x, z, i * 60, s, lambda k, i=i: P3.palm(k, 5.4, 1.0, i)) for i, (x, z, s) in enumerate(((-1.30, .55, .17), (1.22, .30, .19)))]; at(k, .80, .72, 0, .17, lambda k: P3.parasol(k)); at(k, .98, .95, 30, .16, lambda k: P3.lounger(k)); at(k, -.12, .38, 40, .13, lambda k: P5.bigduck(k, 1.)); [at(k, x, z, 0, .16, lambda k, i=i: P3.tree(k, 3.2, i)) for i, (x, z) in enumerate(((1.35, -.35), (-.55, -1.05), (1.15, -1.0)))]
def w2(k):
    base(k, '#3fae3c', '#8fdc4a'); at(k, .10, -.78, 0, .24, lambda k: P6.cliff(k, 6., 5.2, 3, 1.7)); pond(k, [(-.28, -.42), (.34, -.42), (.50, .05), (.20, .50), (.42, 1.10), (.20, 1.48), (-.34, 1.46), (-.30, 1.0), (-.52, .50), (-.22, .05)], '#1fb6c9', rim='#d8b083', w=.04); [at(k, x, z, i * 70, s, lambda k, i=i: P3.palm(k, 6., 1.3, i + 3)) for i, (x, z, s) in enumerate(((-1.15, .30, .24), (1.12, .45, .22), (-.85, -.55, .22), (1.20, -.50, .20)))]; at(k, -.04, .72, 90, .20, lambda k: P5.rowboat(k, '#ff5a4f', '#fff6e4')); at(k, 0, .22, 0, .20, lambda k: P6.ropebridge(k, (-3., 1.4, 0), (3., 1.4, 0))); [at(k, x, z, 0, .32, lambda k, i=i: P6.fern(k, .8, i)) for i, (x, z) in enumerate(((-1.2, 1.0), (1.0, 1.05), (.75, -.1), (-.7, .0), (-1.45, -.1)))]; at(k, .98, .02, -20, .15, lambda k: P6.treehouse(k, 2))
def w3(k):
    base(k, '#ffdf9a', '#fff0c4', sand=True, rock='#5b86b8'); [at(k, x, z, i * 60, s, lambda k, i=i: P6.corals(k, i, 2.2, 9)) for i, (x, z, s) in enumerate(((-.85, .30, .40), (.95, .10, .44), (.10, -.75, .55), (.70, .95, .28), (-.60, 1.05, .24)))]; [at(k, x, z, 0, .28, lambda k, i=i: P6.kelp(k, 4.6, i, 3)) for i, (x, z) in enumerate(((-1.15, -.45), (1.25, -.50), (-.25, -1.05)))]; at(k, .05, .55, 24, .42, lambda k: P6.turtle(k, 1., (0, 1.4, 0))); [P6.fish(k, .23, c, c2, 'stripe', (x, y, z), a, i) for i, (x, y, z, a, c, c2) in enumerate(((-.70, 1.25, .35, 90, '#ff8f22', '#fff6e4'), (.62, 1.45, .10, -70, '#ffc928', '#4cc3f5'), (-.20, 1.70, -.35, 80, '#ff5a8a', '#ffffff'), (1.05, 1.02, .55, -80, '#8f62f2', '#ffc928')))]; k.push((-.25, .30, 1.15), R=rot(40, -20, 0)); P5.shell(k, .42, '#ff9ec4'); k.pop(); at(k, .45, 1.25, 0, 1., lambda k: P5.starfish(k, .15, '#ff6a3a', (0, .02, 0)))
def snowtree(k, h, sd): P3.tree(k, h, sd, 1.25, '#3f9a86', '#f4fbff', 'cone')
def w4(k):
    base(k, '#eaf6ff', '#ffffff', sand=True, rock='#7fb0dc'); import island as IS
    with k.push((0, .02, 0)):
        for x, z, r, h, sd in ((-.42, -.72, .92, 2.0, 1), (.62, -.80, .80, 1.55, 4)): v0 = len(k.V); pn, IS.pine = IS.pine, lambda *a, **o: None; IS.peak(k, x, z, r, h, sd); IS.pine = pn
    pond(k, oval(.55, .80, .62, .40, w=.10), '#5fd3f2', rim='#ffffff', w=.045); at(k, -.62, .55, 20, .52, igloo); [at(k, x, z, 0, s, lambda k, i=i: snowtree(k, 3.4, i)) for i, (x, z, s) in enumerate(((1.28, .10, .24), (-1.32, .05, .22), (.05, .02, .20), (1.12, -.42, .20), (-1.10, -.55, .20)))]; at(k, .02, 1.12, 10, .30, snowman); [k.put(rbox((s, .10, s * .8), .04), 'any', (x, .15, z), (0, a, 0), color='#ffffff', gloss=.4) for x, z, s, a in ((.45, .74, .22, 20), (.78, .92, .16, 60), (.72, .66, .12, 10))]
def igloo(k):
    n = 6; [k.put(lathe([(np.cos(a0) * .98, np.sin(a0) * .92 + .01), (np.cos((a0 + a1) / 2) * 1.01, np.sin((a0 + a1) / 2) * .95), (np.cos(a1) * .98, np.sin(a1) * .92 - .01)], 40, 60), 'any', color='#f7fcff' if i % 2 else '#dff0ff', gloss=.4) for i, (a0, a1) in enumerate(zip(np.linspace(0, np.pi / 2, n + 1)[:-1], np.linspace(0, np.pi / 2, n + 1)[1:]))]; k.put(tube([(.0, 0, .0), (.0, 0, .001)], .01, 4), 'any', color='#ffffff'); b = np.radians(np.linspace(0, 180, 15)); k.put(tube(np.c_[.44 * np.cos(b), .56 * np.sin(b), 0 * b + 1.16], .10, 10), 'any', color='#ffffff', gloss=.4); k.put(cyl(.42, .42, .5, 24), 'any', (0, .06, .92), (90, 0, 0), color='#2b5f9c')
def snowman(k):
    for y, r in ((.55, .58), (1.35, .44), (1.98, .33)): k.put(ball(r, 22, 14), 'any', (0, y, 0), color='#ffffff', gloss=.3)
    [k.put(ball(.05, 8, 6), 'any', (x, 2.06, .30), color='#1b2a44') for x in (-.12, .12)]; k.put(cyl(.06, .01, .34, 8), 'any', (0, 1.96, .46), (90, 0, 0), color='#ff8a1f'); k.put(torus(.33, .09, 24, 8), 'any', (0, 1.70, 0), color='#ff4d42'); k.put(rbox((.16, .55, .08), .03), 'any', (.16, 1.42, .40), (12, 0, 8), color='#ff4d42'); k.put(cyl(.24, .22, .34, 18, .03), 'any', (0, 2.42, 0), color='#2f5fc0'); k.put(cyl(.38, .38, .06, 20, .02), 'any', (0, 2.27, 0), color='#2f5fc0')
def column(k, h, c='#e9dcc2', broken=False): k.put(rbox((.60, .18, .60), .05), 'any', (0, .09, 0), color=c); a = np.linspace(0, TAU, 25); q = lathe([(.24, .18), (.22, h * .5), (.20, h)], 22, 60); v, t, n = q; r = 1 + .05 * np.cos(np.arctan2(v[:, 2], v[:, 0]) * 11); k.put((v * np.c_[r, np.ones(len(r)), r], t, n), 'any', color=c); (k.put(rbox((.62, .16, .62), .05), 'any', (0, h + .08, 0), color=c), k.put(rbox((.50, .12, .50), .04), 'any', (0, h - .04, 0), color=c)) if not broken else None
def w5(k):
    base(k, '#cdbf8f', '#e8dcb0', sand=True, rock='#4d5fae'); C = '#efe3c8'
    for i, (x, z, h) in enumerate(((-.75, -.55, 1.15), (-.25, -.75, 1.15), (.25, -.75, 1.15), (.75, -.55, 1.15))): at(k, x, z, 0, 1., lambda k, h=h: column(k, h, C))
    k.put(solid([(-1.05, 0), (1.05, 0), (0, .55)], .55, .05), 'any', (0, 1.41, -.68), color=C); k.put(rbox((2.1, .16, .62), .04), 'any', (0, 1.37, -.68), color='#dccca8'); [at(k, x, z, 0, 1., lambda k, h=h: column(k, h, C, True)) for x, z, h in ((-1.20, .30, .55), (1.22, .20, .85), (.98, .85, .30))]; k.put(cyl(.13, .13, .06, 24, .02), 'any', (0, 1.64, -.40), (90, 0, 0), color='#ffc62e', gloss=.95); at(k, -.10, .55, 12, .42, lambda k: P6.chest(k, 1.)); at(k, .34, .20, 0, .62, trident); [at(k, x, z, 0, .24, lambda k, i=i: P6.kelp(k, 3.6, i + 5, 3)) for i, (x, z) in enumerate(((-1.25, -.25), (1.30, -.45), (-.65, 1.05)))]; at(k, -.80, .55, 0, .26, lambda k: P6.corals(k, 7, 2., 8)); [P6.jelly(k, .24, c, (x, y, z)) for x, y, z, c in ((-1.05, 1.35, .2, '#ff8fe0'), (1.18, 1.65, .0, '#8fd8ff'))]
def trident(k): G_ = dict(color='#ffc62e', gloss=.95); k.put(cyl(.05, .05, 1.85, 12), 'any', (0, 0, 0), **G_); k.put(tube(smooth([(-.32, 1.75, 0), (-.32, 1.42, 0), (-.16, 1.30, 0), (.16, 1.30, 0), (.32, 1.42, 0), (.32, 1.75, 0)], 21), .05, 10), 'any', **G_); [k.put(cyl(.10, .0, .20, 10), 'any', (x, y, 0), **G_) for x, y in ((-.32, 1.74), (.32, 1.74), (0, 1.84))]
def champs(k):
    """세계 대회 문: 금빛 기둥과 만국기 색 띠"""
    for s in (-1, 1): k.put(rbox((1.3, .7, 1.3), .08), 'any', (s * 4., .35, 0), color='#ff4d42', gloss=.4); q = cyl(.42, .36, 4.6, 18, .03); k.put(q, 'any', (s * 4., .7, 0), color='#ffc23a', c2='#fff6e4', pat='twist', uv=np.c_[q.uv[:, 0] * 2, q.uv[:, 1] * .9], gloss=.5); shiny_(k, .62, (s * 4., 5.9, 0))
    b = np.radians(np.linspace(0, 180, 33)); k.put(tube(np.c_[4. * np.cos(b), 5.2 + 1.7 * np.sin(b), 0 * b], .42, 12), 'any', color='#ff4d42', gloss=.5)
    for i, a in enumerate(np.linspace(18, 162, 9)): a = math.radians(a); k.put(MK.fat and solid(MK.fat(.34, .46, 5, .5), .12, .03), 'any', (4. * math.cos(a), 5.2 + 1.7 * math.sin(a), .42), color='#ffd23a', gloss=.5)
def shiny_(k, r, p): k.put(ball(r, 22, 14), 'any', p, color='#ffc62e', gloss=.95)
def worldcup(k):
    """지구를 얹은 큰 우승컵"""
    k.put(rbox((.62, .22, .62), .05), 'any', (0, .75, 0), color='#7a4a2c', gloss=.4); k.put(lathe([(.0, .86), (.24, .86), (.22, .94), (.10, 1.02), (.07, 1.16), (.12, 1.28), (.26, 1.38), (.30, 1.46), (.0, 1.48)], 28), 'any', color='#ffc62e', gloss=.95); k.put(ball(.36, 28, 18), 'any', (0, 1.76, 0), color='#2f9cf2', gloss=.7); g = np.random.default_rng(3)
    for i in range(13): d = g.normal(size=3); d /= np.linalg.norm(d); d[2] = abs(d[2]); r = g.uniform(.08, .15); k.put(ball((r, r * .8, r), 12, 8), 'any', np.array((0, 1.76, 0)) + d * (.375 - r * .5), color='#5fce4a' if i % 3 else '#ffd36b', gloss=.3)
    k.put(torus(.44, .035, 40, 9), 'any', (0, 1.76, 0), (90, 0, 24), color='#ffc62e', gloss=.95)
def w6(k):
    base(k); pr = [(1.02, 0), (1.02, .16), (1.16, .16), (1.16, .34), (1.30, .34), (1.30, .52), (1.44, .52), (1.44, .70), (1.50, .70), (1.50, 0)]; a0 = 62
    with k.push((0, .08, -.05), a0): q = lathe(pr, 54, 35, np.radians(360 - 2 * a0)); k.put(q, 'any', color='#eef4ff', c2='#3f86ee', pat='stripe', uv=np.c_[q.uv[:, 0] * 30, 0 * q.uv[:, 0]], gloss=.3)
    pond(k, oval(0, .18, .84, .66), '#1fb1ef', rim='#ff4d42', w=.05); [k.put(tube([(x, .13, -.42), (x, .13, .80)], .016, 6), 'any', color=c) for x, c in ((-.42, '#ffffff'), (-.14, '#ffd23a'), (.14, '#ffffff'), (.42, '#ffd23a'))]; at(k, 0, 1.10, 0, .17, champs); at(k, 0, -.78, 0, .30, lambda k: P6.podium(k, .8)); at(k, 0, -1.22, 0, .80, worldcup, .02); [at(k, x, z, -x * 20, .19, lambda k: P6.floodlight(k, 8.4, 0)) for x, z in ((-1.38, -.55), (1.38, -.55))]
    for i, a in enumerate(np.radians(np.linspace(a0 + 8, 360 - a0 - 8, 9))): at(k, 1.47 * np.sin(a), -.05 + 1.47 * np.cos(a), 0, .16, lambda k, i=i: P3.flagpole(k, 2.6, ['red', 'yellow', 'sky', 'pink', 'teal'][i % 5], 'white', 1, w=1.5), .76)
def world(i, f):
    """떠다니는 섬 하나를 비스듬히 위에서"""
    k = Kit(); k.push((0, 0, 0), 0); f(k); k.pop(); s = scene(880, 760, 4.30, 27, power=.72); l = studio.sun((0, 0, 0), 2.6, 7, (1, .95, .84)); l.rotation_euler = Vector((-.62, -.62, 1.0)).to_track_quat('Z', 'Y').to_euler(); studio.area((4, 1, 4), (0, 0, 0), 4, 220, (.7, .88, 1.)); studio.area((0, -4, -3.5), (0, 0, 0), 4, 90, (.6, .85, 1.)); c = s.camera; e = math.radians(27); c.location = (0, -30 * math.cos(e), .42 + 30 * math.sin(e)); richmesh(k); shoot('world%d' % i, 400, q=86, crop=True)
# ── 리본, 공책 고리, 물방울, 등급 배지, 친구 단추 ──
def ribbon(name, a, b, dark):
    """접힌 꼬리가 달린 리본(가로 세 칸: 190 + 100 + 190, 높이 176)"""
    scene(480, 176, 4.8, 74); lights(1.0); ground_shadow(); vm = vinyl('rb', .30); u = np.linspace(0, 1, 60)
    for g in (1, -1): slab([(g * 1.30, -.60), (g * 2.30, -.60), (g * 2.06, -.19), (g * 2.30, .22), (g * 1.30, .22)][::g], .02, .10, .03, clay('t%d' % g, b, .35, .5)); slab([(g * 1.30, -.60), (g * 1.72, -.60), (g * 1.72, -.46)][::g], .10, .10, .02, clay('d%d' % g, dark, .5, .2))
    pillow(3.44, .98, .12, .24, .16, vm, .06, .30, 0., .5, (a, b)); w = clay('l', '#ffffff', .4, .3, 0., 0., .3, .55); [slab(pill(3.28, .035, .017, cy=.06 + g * .40), .36 + (.0 if g > 0 else .0), .03, .01, w) for g in (1, -1)]; shoot('ribbon_' + name)
def coil():
    """공책 고리 한 칸(옆으로 이어 붙인다)"""
    scene(128, 176, 1.28, 58); lights(1.); m = clay('h', '#123a66', .6, .1); a = np.radians(np.linspace(-20, 215, 40)); P = np.c_[0 * a + .10 * np.linspace(-1, 1, 40), .42 * np.cos(a), .10 + .42 * np.sin(a)]; k = Kit(); k.put(tube(np.c_[P[:, 0], P[:, 2], -P[:, 1]], .085, 16), 'any', color='#e8f0f8', gloss=.95); mesh(k, None, .2, 1.); [slab(pill(.24, .24, cx=.10 * -g, cy=.42 * g), .02, .02, .005, m) for g in (1, -1)]; shoot('coil', (64, 88))
def bubble(n=256):
    """비눗방울: 가장자리는 진하고 가운데는 비치며, 무지갯빛이 어리고 창문 빛이 맺힌다"""
    from PIL import Image; y, x = (np.mgrid[0:n, 0:n] + .5) / n * 2 - 1; r = np.hypot(x, y) / .95; z = np.sqrt(np.clip(1 - r * r, 0, 1)); f = (1 - z) ** 2.0; ir = .5 + .5 * np.cos(6.283 * (np.array([0., .33, .67]) + (z * 1.1 + x * .22 - y * .3)[..., None])); c = np.array([.35, .80, 1.]) * (1 - .42) + ir * .42; c = c * (.80 + .50 * f[..., None]) + .16; al = np.clip(.26 + .90 * f, 0, 1) * (r < 1)
    gl = np.exp(-(((x + .36) * 1.0 + (y + .42) * .55) ** 2 / .030 + ((y + .42) - (x + .36) * .55) ** 2 / .012)); g2 = np.exp(-((x - .42) ** 2 + (y - .48) ** 2) / .010) * .7; h = np.clip(gl + g2, 0, 1); c = c * (1 - h[..., None]) + h[..., None]; al = np.maximum(al, h); edge = np.clip((1 - r) * n * .475, 0, 1); al = al * edge; Image.fromarray((np.clip(np.dstack([c, al]), 0, 1) * 255 + .5).astype(np.uint8)).resize((96, 96), Image.LANCZOS).save(OUT + 'bubble.webp', quality=90, method=6); print('bubble', os.path.getsize(OUT + 'bubble.webp') // 1024, 'KB')
def badge(k):
    """등급 배지: 금테 두른 파란 방패"""
    P = [(0, 1.02), (.46, .86), (.84, .84), (.86, .10), (.62, -.44), (0, -.86), (-.62, -.44), (-.86, .10), (-.84, .84), (-.46, .86)]; q = smooth(np.r_[P, P[:1]], 80)[:-1]; k.push((0, .92, 0)); k.put(solid(q, .30, .11), 'any', color='#ffc02a', gloss=.95); k.put(solid(q * .80 + (0, .02), .20, .08), 'any', (0, 0, .12), color='#1f7fe6', gloss=.7); k.pop()
def friends():
    """핍과 미소가 고개를 내민 단추(방석 가장자리 아래로는 보이지 않게)"""
    from PIL import Image, ImageFilter, ImageDraw; b = Image.open(OUT + 'sq_pink.webp').convert('RGBA'); W, H = 192, 204; z0 = 196; s = b.resize((z0, z0), Image.LANCZOS); ox, oy = (W - z0) // 2, H - z0 + 10; im = Image.new('RGBA', (W, H)); im.alpha_composite(s.crop((max(0, -ox), 0, min(z0, W - ox), min(z0, H - oy))), (max(0, ox), oy)); F = lambda n, z: (lambda q: q.crop(q.getbbox()))(Image.open(os.path.join(HERE, f'../../assets/pic/face_{n}_happy.webp')).convert('RGBA')).resize((z, z), Image.LANCZOS)
    m = Image.new('L', (W * 4, H * 4), 0); d = ImageDraw.Draw(m); d.rounded_rectangle((24 * 4, -200, 168 * 4, 163 * 4), 52 * 4, 255); d.rectangle((0, 0, W * 4, 112 * 4), 255); m = m.resize((W, H), Image.LANCZOS)
    for n, z, x, y, a in (('miso', 112, 80, 4, -8), ('pip', 136, 4, 34, 5)):
        f = F(n, z).rotate(a, Image.BICUBIC, expand=True); L = Image.new('RGBA', (W, H)); L.alpha_composite(f, (max(0, x), y)); al = np.asarray(L.getchannel('A')).astype(float) * np.asarray(m) / 255; L.putalpha(Image.fromarray(al.astype(np.uint8))); sh = Image.new('RGBA', (W, H), (96, 0, 52, 0)); sh.putalpha(Image.fromarray((np.roll(al, 6, 0) * .45 * np.asarray(m) / 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(4))); im = Image.alpha_composite(Image.alpha_composite(im, sh), L)
    im.save(OUT + 'nav_friends.webp', quality=90, method=6); print('nav_friends', os.path.getsize(OUT + 'nav_friends.webp') // 1024, 'KB')
# ── 수영모(흰 모와 줄, 색은 화면에서 입힌다), 소리 단추, 동그란 아이템 단추, 레인 줄, 결승 깃발 ──
def capshape(k, line=False):
    f = lambda u, v, e=0.: (lambda a, b: ((1 + e) * np.cos(b) * np.sin(a), .10 + (1.02 + e) * np.sin(b), (1 + e) * .92 * np.cos(b) * np.cos(a)))(u * TAU, v * np.pi / 2)
    if line: b = np.radians(np.linspace(-4, 184, 40)); W_ = .17; P = lambda x, q, e: (x, .10 + np.sqrt(max(0, 1 - x * x)) * (1.02 + e) * np.sin(q), (.92 + e) * np.sqrt(max(0, 1 - x * x)) * np.cos(q)); L = [[P(x, q, .018) for x in np.linspace(-W_, W_, 7)] for q in b]; V = np.array(L).reshape(-1, 3); t = grid(7, 40); n = norms(V, t); n, t = (n, t) if (n * (V - (0, .1, 0))).sum() > 0 else (-n, t[:, ::-1]); k.put(Prim(V, t, n), 'any', color='#ffffff', gloss=.5); return
    q = sheet(lambda u, v: f(u, v), 60, 20); v, t, n = q; n = norms(v, t); n, t = (n, t) if (n * (v - (0, .1, 0))).sum() > 0 else (-n, t[:, ::-1]); k.put(Prim(v, t, n), 'any', color='#ffffff', gloss=.5); a = np.linspace(0, TAU, 61); k.put(tube(np.c_[1.01 * np.sin(a), 0 * a + .10, .93 * np.cos(a)], .075, 12, False), 'any', color='#f2f4f6', gloss=.5)
def round_(name, c, pic=None, size=192):
    """동그란 단추: 흰 테 안에 바람 든 색 방석"""
    a, b, d = BTN[c]; scene(256, 256, 2.4, 66); lights(.95); ground_shadow(); slab(pill(2.10, 2.10, cy=.06), 0, .44, .15, clay('w', '#ffffff', .3, .8)); pillow(1.80, 1.80, None, .36, .42, vinyl(), .09, .42, .07, .36, (a, b)); w = clay('i', '#ffffff', .3, .6)
    if pic: pic(w)
    else: gloss(1.72, 1.72, .86, .80, .6, .09)
    shoot(name, size)
def speaker(m):
    slab([(-.52, -.10), (-.28, -.10), (.04, -.38), (.04, .58), (-.28, .30), (-.52, .30)], .70, .16, .05, m)
    for r in (.30, .54): a = np.radians(np.linspace(-48, 48, 14)); t = .062; o = np.c_[.06 + (r + t) * np.cos(a), .10 + (r + t) * np.sin(a)]; i = np.c_[.06 + (r - t) * np.cos(a), .10 + (r - t) * np.sin(a)][::-1]; slab(np.r_[o, i], .72, .12, .04, m)
def rope(name, c, c2, al=1.):
    """레인 줄 한 무늬(옆으로 이어 붙인다)"""
    scene(192, 64, 1.92, 70); lights(1.); n = 6; w = 1.92 / n
    for i in range(-1, n + 1): x = -.96 + (i + .5) * w; q = lathe([(.0, -.13), (.20, -.13), (.245, -.09), (.255, 0), (.245, .09), (.20, .13), (0, .13)], 30, 30); v = np.c_[q[0][:, 1] + x, q[0][:, 0] * 1.0, q[0][:, 2]]; o = raw(np.c_[v[:, 0], v[:, 1], v[:, 2] + .3], [tuple(t[::-1]) for t in q[1]], clay('r%d' % i, c if i % 6 < 3 else c2, .2, 1., .05, 0., 0., al))
    shoot(name, (96, 32))
def flagk(k): k.put(cyl(.05, .05, 2.1, 12), 'any', (-.62, 0, 0), color='#f2f6fb', gloss=.6); k.put(ball(.10, 14, 9), 'any', (-.62, 2.14, 0), color='#ffc62e', gloss=.9); q = sheet(lambda u, v: (-.58 + 1.42 * u, 2.02 - .98 * v + .10 * np.sin(u * 5.2) - .06 * u, .12 * np.sin(u * 6.5)), 41, 13, True); k.put(q, 'any', color='#ffffff', c2='#1b2f55', pat='check', uv=q.uv * (2, 1.5))
# ── 설정 화면의 작은 물건들 ──
def notes(k):
    k.push((0, .10, 0))
    for x, y in ((-.46, .24), (.46, .42)): k.put(ball((.30, .23, .22), 26, 16), 'any', (x, y, 0), (0, 0, 24), color='#ff4f7a', gloss=.7); k.put(cyl(.075, .075, 1.10, 14, .03), 'any', (x + .23, y + .04, 0), color='#ff4f7a', gloss=.7)
    k.put(solid([(-.31, 1.16), (.77, 1.38), (.77, 1.70), (-.31, 1.48)], .22, .07), 'any', color='#ff7a9c', gloss=.7); k.pop()
def talk(k):
    k.push((0, .95, 0)); a = pill(1.72, 1.16, .50, 14, 0, .12); i = np.argmin(np.hypot(a[:, 0] + .30, a[:, 1] + .46)); P = np.r_[a[:i], [(-.18, -.46), (-.56, -.86), (-.52, -.45)], a[i + 1:]]
    k.put(solid(P, .34, .12), 'any', color='#33b6ff', gloss=.7); [k.put(ball(.135, 20, 13), 'any', (x, .12, .19), color='#ffffff', gloss=.4) for x in (-.44, 0, .44)]; k.pop()
def bell(k):
    k.push((0, .12, 0), R=rot(0, 0, -12)); k.put(ball(.17, 18, 12), 'any', (0, .10, 0), color='#ff7a3d', gloss=.7); k.put(lathe([(0, .16), (.74, .16), (.80, .22), (.78, .32), (.66, .44), (.58, .74), (.54, 1.04), (.42, 1.30), (.20, 1.44), (0, 1.46)], 48, 50), 'any', color='#ffc21a', gloss=.75); k.put(torus(.13, .055, 24, 10), 'any', (0, 1.56, 0), (90, 0, 0), color='#ffc21a', gloss=.75); k.put(torus(.665, .035, 48, 8), 'any', (0, .47, 0), color='#ff9a1f', gloss=.6); k.pop()
def turtle(k):
    k.push((0, .30, 0), 26); g = '#7ed957'
    for x in (-.50, .50):
        for z, a in ((.42, 26), (-.42, -20)): k.put(ball((.26, .15, .17), 18, 12), 'any', (x * 1.20, .06, z), (0, -a * np.sign(x), -10 * np.sign(x)), color=g, gloss=.4)
    k.put(ball((.31, .30, .32), 24, 16), 'any', (0, .40, .92), color=g, gloss=.45); k.put(ball((.14, .10, .20), 14, 10), 'any', (0, .08, -.80), color=g, gloss=.4); k.put(torus(.62, .13, 48, 12), 'any', (0, .20, 0), color='#ffe2a0', gloss=.5); v, t, n = ball((.70, .66, .70), 48, 28); k.put(Prim(v, t, n), 'any', (0, .22, 0), color='#22a05a', gloss=.7)
    for i in range(6): a = i / 6 * TAU; d = np.array((np.sin(a) * .62, .60, np.cos(a) * .62)); d /= np.linalg.norm(d); k.put(ball((.17, .17, .06), 16, 10), 'any', np.array((0, .22, 0)) + d * (.70, .66, .70) * .975, (-np.degrees(np.arcsin(d[1])), np.degrees(np.arctan2(d[0], d[2])), 0), color='#4fd07f', gloss=.6)
    k.put(ball((.21, .06, .21), 18, 10), 'any', (0, .865, 0), color='#4fd07f', gloss=.6)
    for x in (-.13, .13): k.put(ball(.075, 14, 10), 'any', (x, .50, 1.16), color='#1d2a44', gloss=.9); k.put(ball(.026, 8, 6), 'any', (x + .02, .53, 1.226), color='#ffffff')
    k.put(tube([(-.10, .33, 1.205), (0, .295, 1.23), (.10, .33, 1.205)], .018, 8), 'any', color='#1d6b3a'); k.pop()
def blocks(k):
    """A·B·C 나무 토막"""
    for x, y, a, c, ch in ((-.50, 0, 14, '#ff5a4f', 'A'), (.50, 0, -12, '#2f9cf2', 'B'), (.02, .86, 6, '#ffb81c', 'C')):
        k.push((x, y + .43, 0), a); k.put(rbox((.84, .84, .84), .10), 'any', color=c, gloss=.55); k.put(rbox((.64, .64, .03), .012), 'any', (0, 0, .422), color='#fff6e0'); W_ = word(ch, depth=.05, bevel=.012); v = W_[0]; b0, b1 = v[:, :2].min(0), v[:, :2].max(0); z = .50 / (b1 - b0)[1]; k.put(W_, 'any', (-(b0 + b1)[0] / 2 * z, -(b0 + b1)[1] / 2 * z, .43), (0, 0, 0), z, color=c, gloss=.5); k.pop()
def gem(k):
    """반짝이는 보석(그림의 또렷함)"""
    n = 8; a = (np.arange(n) + .5) / n * TAU; T_ = np.c_[.44 * np.cos(a), 0 * a + .60, .44 * np.sin(a)]; G = np.c_[.86 * np.cos(a), 0 * a + .24, .86 * np.sin(a)]; B = np.array([[0, -.78, 0]]); V, C, N_ = [], [], []; rng = np.random.default_rng(3); q = ['#5fe3ff', '#2fb6ff', '#8af0ff', '#1f93f0', '#b8f7ff']
    def tri(p, c): p = np.array(p); m = np.cross(p[1] - p[0], p[2] - p[0]); m /= np.linalg.norm(m); p = p if m @ p.mean(0) > 0 else p[::-1]; m = m if m @ p.mean(0) > 0 else -m; V.append(p); N_.append(np.repeat(m[None], 3, 0)); C.append(np.repeat(lin(c)[None], 3, 0))
    for i in range(n): j = (i + 1) % n; tri([T_[i], T_[j], (0, .60, 0)], '#d8fbff'); c = q[i % 5]; tri([G[i], G[j], T_[i]], c); tri([T_[i], T_[j], G[j]], q[(i + 2) % 5]); tri([G[i], G[j], B[0]], q[(i + 3) % 5])
    v = np.concatenate(V); k.push((0, .95, 0), 12, 1.); k.put(Prim(v, np.arange(len(v)).reshape(-1, 3), np.concatenate(N_)), 'any', color=np.concatenate(C), gloss=.72); k.pop()
def corners(k):
    """화면을 꽉 채우기: 네 귀퉁이"""
    k.push((0, .95, 0))
    for sx in (1, -1):
        for sy in (1, -1): P = np.array([(.20, .82), (.82, .82), (.82, .20), (.56, .20), (.56, .56), (.20, .56)]) * (sx, sy); k.put(solid(P if sx * sy < 0 else P[::-1], .30, .08), 'any', color='#8a5cf6', gloss=.7)
    k.put(solid(pill(.62, .62, .16), .20, .06), 'any', color='#d6c6ff', gloss=.6); k.pop()
def spring(k):
    """높이 뛰는 용수철 화살표"""
    k.push((0, .06, 0)); a = np.linspace(0, TAU * 3, 90); k.put(tube(np.r_[np.c_[.40 * np.cos(a), .08 + a / a[-1] * .66, .40 * np.sin(a)], [(.30, .80, .08), (.12, .90, .04), (0, 1., 0)]], .075, 12), 'any', color='#c3d2e2', gloss=.95); k.put(cyl(.52, .52, .12, 32, .04), 'any', (0, 0, 0), color='#7a52e8', gloss=.6); k.put(solid([(-.26, .78), (-.26, 1.18), (-.66, 1.18), (0, 1.80), (.66, 1.18), (.26, 1.18), (.26, .78)], .34, .10), 'any', color='#58c93f', gloss=.65); k.pop()
def magnet(k):
    a = np.radians(np.linspace(0, 180, 40)); k.push((0, .98, 0), R=rot(0, 0, 180 - 28)); p = np.r_[[(.50, -.62, 0)], np.c_[.50 * np.cos(a), .50 * np.sin(a) + .02, 0 * a], [(-.50, -.62, 0)]]; k.put(tube(p, .215, 20), 'any', color='#ff3f3a', gloss=.7); [k.put(cyl(.222, .222, .34, 24, .05), 'any', (x, -.84, 0), color='#eaf1f8', gloss=.9) for x in (.50, -.50)]; k.pop()
# ── 판 안쪽의 수영장 타일(이어 붙는 무늬), 다시 쓰는 구름 ──
def tiles():
    from PIL import Image; n, N = 4, 384; c = N // n; g = np.random.default_rng(8); y, x = np.mgrid[0:N, 0:N]; i, j = x // c, y // c; u, v = (x % c + .5) / c, (y % c + .5) / c; d = np.minimum(np.minimum(u, 1 - u), np.minimum(v, 1 - v)); q = np.hypot(np.maximum(abs(u - .5) - .36, 0), np.maximum(abs(v - .5) - .36, 0)); e = np.clip((.125 - q) / .04, 0, 1); t = g.uniform(-1, 1, (n, n)); hue = t[j, i][..., None]
    base = np.array([222, 242, 253.]) + hue * np.array([7, 4, 1.5]); lit = np.clip((.5 - v) * 1.4, -1, 1) * np.exp(-(d / .10) ** 2) * 11 + 5 * np.exp(-(((u - .30) / .22) ** 2 + ((v - .22) / .10) ** 2)); grout = np.array([205, 230, 246.]); im = grout * (1 - e[..., None]) + (base + lit[..., None]) * e[..., None]; Image.fromarray(np.clip(im, 0, 255).astype(np.uint8)).resize((256, 256), Image.LANCZOS).save(OUT + 'tiles.webp', quality=86, method=6); print('tiles', os.path.getsize(OUT + 'tiles.webp') // 1024, 'KB', flush=True)
def clouds():
    from PIL import Image; im = Image.open(os.path.join(HERE, '../../assets/tex/puff.webp')).convert('RGBA'); W, H = im.size
    for i, (a, b) in enumerate(((0, 0), (1, 1)), 1): q = im.crop((a * W // 2, b * H // 2, (a + 1) * W // 2, (b + 1) * H // 2)); q = q.crop(q.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()); q = q.resize((320, round(q.height * 320 / q.width)), Image.LANCZOS); A = np.asarray(q).astype(float); A[..., :3] = 255 - (255 - A[..., :3]) * np.array([.62, .52, .40]); q = Image.fromarray(np.clip(A, 0, 255).astype(np.uint8)); q.save(OUT + f'cloud{i}.webp', quality=82, alpha_quality=80, method=6); print('cloud', i, q.size, os.path.getsize(OUT + f'cloud{i}.webp') // 1024, 'KB', flush=True)
IC = dict(music=(notes, -10, .92), voice=(talk, -12, .92), sound=(bell, -8, .90), slow=(turtle, -28, .62), abc=(blocks, -12, .88), gem=(gem, 0, .95), full=(corners, -12, .95), high=(spring, -14, .96), magnet=(magnet, -10, .95))
JOBS = {'logo': logo, **{f'world{i}': (lambda i=i, f=f: world(i, f)) for i, f in enumerate((w1, w2, w3, w4, w5, w6), 1)}, **{'btn_' + n: (lambda n=n: button(n)) for n in BTN}, **{'sq_' + n: (lambda n=n: square(n)) for n in ('white', 'sea', 'sun', 'coral', 'grape', 'sky', 'pink', 'orange')}, 'close': close, **{'rim_' + n: (lambda n=n: frame(n)) for n in RIM}, **{'sign_' + n: (lambda n=n: signp(n)) for n in SIGN},
        'star1': lambda: stand('star1', lambda k: star(k.push((0, .62, 0), 0, 1.42)), 320, 1.55, 14, 0, .60, sha=False, crop=True), 'star0': lambda: stand('star0', lambda k: star(k.push((0, .62, 0), 0, 1.42), True), 224, 1.55, 14, 0, .60, sha=False, crop=True),
        'med0': lambda: stand('med0', medal('#d9864a', '#2f86e0', '#ffc596'), 176, 2.05, 14, 0, 1.03, sha=False, crop=True), 'med1': lambda: stand('med1', medal('#c3d0de', '#2f86e0', '#ffffff'), 176, 2.05, 14, 0, 1.03, sha=False, crop=True), 'med2': lambda: stand('med2', medal('#ffbe1f', '#ff4d42', '#fff3a8'), 176, 2.05, 14, 0, 1.03, sha=False, crop=True),
        'lock': lambda: stand('lock', lockk, 128, 1.75, 14, -14, .72, sha=False, crop=True), 'shell': lambda: stand('shell', shellk, 160, 2.0, 14, -10, .86, sha=False, crop=True), 'trophy': lambda: stand('trophy', trophyk, 384, 2.1, 14, -16, .88, sha=False, crop=True), 'check': lambda: stand('check', check, 128, 2.0, 12, -10, .85, sha=False, crop=True), 'bolt': lambda: stand('bolt', bolt, 128, 2.1, 12, -14, .90, sha=False, crop=True), 'knob': lambda: stand('knob', beach, 128, 1.9, 34, 32, .85, sha=False, crop=True, rich=True), 'globe': lambda: stand('globe', globe, 144, 2.1, 16, 0, .95, sha=False, crop=True),
        'ribbon_coral': lambda: ribbon('coral', '#ff7a62', '#ee2f26', '#8f1712'), 'ribbon_sun': lambda: ribbon('sun', '#ffcf2e', '#ff9200', '#a84f00'), 'coil': coil, 'tiles': tiles, 'clouds': clouds, **{'ic_' + n: (lambda n=n, q=q: stand('ic_' + n, q[0], 128, 2.15, 18, q[1], q[2], sha=False, crop=True)) for n, q in IC.items()}, 'ring': lambda: stand('ring', lambda k: tube4(k.push((0, .92, 0)), .60, .23), 256, 2.0, 6, 0, .92, sha=False, crop=True), 'badge_big': lambda: stand('badge_big', badge, 384, 2.2, 12, 0, .98, sha=False, crop=True), 'cap': lambda: stand('cap', capshape, 128, 2.3, 16, 0, .62, sha=False), 'cap_s': lambda: stand('cap_s', lambda k: capshape(k, True), 128, 2.3, 16, 0, .62, sha=False), 'ear': lambda: round_('ear', 'sky', speaker, 112), 'rnd_sun': lambda: round_('rnd_sun', 'sun', None, 224), 'rope1': lambda: rope('rope1', '#ffc21a', '#ffffff'), 'rope0': lambda: rope('rope0', '#7fb7dd', '#d6ecfa', .75), 'flag': lambda: stand('flag', flagk, 96, 2.4, 12, -8, 1.05, sha=False, crop=True, rich=True), 'bubble': bubble, 'badge': lambda: stand('badge', badge, 160, 2.2, 12, 0, .98, sha=False, crop=True), 'nav_friends': friends, 'nav_book': lambda: navi('book', 'grape', book), 'nav_fix': lambda: navi('fix', 'orange', wrench, pencil, s=.88), 'nav_set': lambda: navi('set', 'sky', gear), 'nav_worlds': lambda: navi('worlds', 'grass', globe)}
# 지금 화면에서 쓰지 않는 색(이름을 적으면 만든다)
SPARE = {'btn_white', 'btn_pink', 'btn_orange', 'globe', 'nav_worlds', 'sign_sun', *('sq_' + n for n in ('white', 'sea', 'sun', 'coral', 'grape', 'pink', 'orange'))}
if __name__ == '__main__':
    for n in sys.argv[1:] or [n for n in JOBS if n not in SPARE]: JOBS[n]()
