# 세계 토막을 짓고, 햇빛·하늘빛을 Cycles 로 구워서 assets/world/이름.bin 으로 저장
import sys, os, time, json, zlib, numpy as np, bpy, math
import studio
from kit import LAYER
import worlds
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/world/'); os.makedirs(OUT, exist_ok=True)
SUN = np.array([-.42, .80, .30]); SUN /= np.linalg.norm(SUN); Y2Z = studio.Y2Z
def bake(V, T, N, C, spp=48, extra=None):
    """점마다 들어오는 빛: 해(1), 하늘(2). 튕긴 빛 포함"""
    s = studio.reset(64, 64, spp, (1, 1, 1), 0.); s.cycles.use_denoising = False; s.cycles.max_bounces = 3; s.cycles.diffuse_bounces = 2; m = studio.mat('m', 1.); o = studio.add('o', V, T, N, C, m); me = o.data
    if extra is not None: studio.add('x', *extra[:3], extra[3], studio.mat('x', 1.))
    l = studio.sun((0, 0, 0), math.pi, 3, (1, 1, 1)); from mathutils import Vector; l.rotation_euler = Vector(Y2Z @ SUN).to_track_quat('Z', 'Y').to_euler(); bg = s.world.node_tree.nodes['Background'].inputs[1]
    a = me.color_attributes.new('L', 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = a; me.color_attributes.render_color_index = 0; bpy.context.view_layer.objects.active = o; o.select_set(True); r = s.render.bake; r.target = 'VERTEX_COLORS'; r.use_pass_direct = r.use_pass_indirect = True; r.use_pass_color = False; out = []
    for sun, sky in ((math.pi, 0.), (0., 1.)): l.data.energy = sun; bg.default_value = sky; bpy.ops.object.bake(type='DIFFUSE'); q = np.zeros(len(V) * 4, np.float32); me.color_attributes['L'].data.foreach_get('color', q); out.append(q.reshape(-1, 4)[:, :3].astype(float))
    return out
def pack(path, V, T, N, C, G, L, S, sun, sky, meta=None):
    """20바이트짜리 점으로 줄이고, 차이값으로 바꾼 뒤 압축한다"""
    key = np.round(np.c_[V * 400, N * 40, C * 200, G * 50, L, S * 60]).astype(int); _, i, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); T = inv.ravel()[T]; T = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2])]; f = T.ravel(); _, first = np.unique(f, return_index=True); order = f[np.sort(first)]; mp = np.zeros(len(i), int); mp[order] = np.arange(len(order)); T = mp[T]; i = i[order]; V, N, C, G, L, S, sun, sky = [x[i] for x in (V, N, C, G, L, S, sun, sky)]
    lo, hi = V.min(0), V.max(0); sc = (hi - lo).max() / 65534; lum = np.array([.3, .59, .11]); a, b = sun @ lum, sky @ lum; tint = (sun * [1.1, .97, .78] + sky * [.34, .44, .60]) / np.maximum((a[:, None] * [1.1, .97, .78] + b[:, None] * [.34, .44, .60]), 1e-4); C = np.clip(C * np.clip(1 + (tint - 1) * .8, .6, 1.5), 0, 1)
    q = lambda x, s=1.: np.clip(np.round(np.asarray(x) * s), 0, 255).astype(np.uint8); P = np.round((V - lo) / sc - 32767).astype(np.int16); Nq = np.round(N * 127).astype(np.int8); A = np.c_[q(C ** (1 / 2.2), 255), q(np.sqrt(np.clip(a / 1.6, 0, 1)), 255)]; B = np.c_[q(np.sqrt(np.clip(b / 1.6, 0, 1)), 255), q(L * 16), q(S, 255), q(G, 255)]
    big = len(V) > 65535; I = T.ravel().astype(np.int64); D = np.diff(I, prepend=0); zz = np.where(D >= 0, 2 * D, -2 * D - 1).astype(np.uint32 if big else np.uint16)
    def shuf(a): b = a.view(np.uint8).reshape(len(a), -1); return b.T.tobytes()
    def dl(a): return np.diff(a.astype(np.int64), axis=0, prepend=np.zeros((1, a.shape[1]), np.int64)).astype(a.dtype)
    parts = [shuf(np.ascontiguousarray(dl(P))), shuf(np.ascontiguousarray(dl(Nq))), shuf(np.ascontiguousarray(dl(A))), shuf(np.ascontiguousarray(dl(B))), shuf(np.ascontiguousarray(zz[:, None]))]; h = json.dumps(dict(n=len(V), i=len(I), big=big, lo=[round(float(x), 4) for x in lo], sc=float(sc), **(meta or {}))).encode(); raw = np.array([len(h)], np.uint32).tobytes() + h + b''.join(parts); z = zlib.compress(raw, 9); open(path, 'wb').write(z); return len(V), len(I) // 3, len(z) // 1024
def water(g):   # 물길 바닥·물빛이 물가로 튕기는 파란 빛
    v = np.array([(-worlds.HALF, -.05, 5), (worlds.HALF, -.05, 5), (worlds.HALF, -.05, -45), (-worlds.HALF, -.05, -45)], float); return v, np.array([(0, 1, 2), (0, 2, 3)]), np.repeat([[0, 1., 0]], 4, 0), np.repeat([[.12, .62, .72]], 4, 0)
if __name__ == '__main__':
    spp = int(os.environ.get('SPP', 48))
    for name in sys.argv[1:]:
        t = time.time(); c = name.startswith('x_'); g = 1 if name.endswith('_r') else -1; D = worlds.cross(name[2:]) if c else worlds.side(name[:-2], g); V, T, N, C, G, L, S = D; sun, sky = bake(V, T, N, C, spp, water(g)); print(name, len(V), len(T), pack(OUT + name + '.bin', *D, sun, sky), round(time.time() - t, 1), '초', 'sun', sun.mean().round(2), sun.max().round(2), 'sky', sky.mean().round(2), flush=True)
