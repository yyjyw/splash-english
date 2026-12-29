# 풍경 토막(.bin 3판) 굽기: 점마다 해·하늘·등불 빛, 바닥은 그림(해|하늘|등불)으로. 게임 쪽 짝은 src/world/scenery.js
import sys, os, time, json, zlib, math, numpy as np, bpy
from mathutils import Vector
import studio
from kit import PAT
OUT = os.environ.get('LAND_OUT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/world/'); Y2Z = studio.Y2Z
def rays(vis):
    for o in bpy.data.objects:
        if o.name.startswith('lamp'): o.hide_render = not vis
def bake(o0, floor, sun, lamps, spp=40, px=30, pool=(.12, .62, .72), half=2.65, cross=False):
    """o: Kit.full() 묶음, floor: 바닥 그림을 받을 점 표시. 돌려주는 것: 점마다 (해, 하늘, 등불rgb), 바닥 그림"""
    s = studio.reset(64, 64, spp, (1, 1, 1), 0.); s.cycles.use_denoising = False; s.cycles.max_bounces = 3; s.cycles.diffuse_bounces = 2; s.cycles.use_light_tree = True; o = dict(o0); o['t'] = o0['t'][o0['q'] < 2]; V, T, N, C = o['v'], o['t'], o['n'], o['c'] * .92 + .02
    gt = floor[T].all(1); lit = o['l'][T[:, 0]] == 11; objs = []
    def part(name, tr):
        ids = np.unique(tr); mp = np.zeros(len(V), int); mp[ids] = np.arange(len(ids)); ob = studio.add(name, V[ids], mp[tr], N[ids], C[ids], studio.mat(name, 1.)); return ob, ids
    body, bi = part('body', T[~gt & ~lit])
    if lit.any(): e, _ = part('lit', T[lit]); e.visible_shadow = False
    if not cross: q = np.array([(-half, -.05, 6), (half, -.05, 6), (half, -.05, -46), (-half, -.05, -46)], float); studio.add('pool', q, [(0, 1, 2), (0, 2, 3)], np.repeat([[0, 1., 0]], 4, 0), np.repeat([pool], 4, 0), studio.mat('pool', 1.))
    l = studio.sun((0, 0, 0), math.pi, 2.2, (1, 1, 1)); l.rotation_euler = Vector(Y2Z @ np.asarray(sun, float)).to_track_quat('Z', 'Y').to_euler(); bg = s.world.node_tree.nodes['Background'].inputs[1]
    for i, (x, y, z, r, g, b, sz, e) in enumerate(lamps): d = bpy.data.lights.new('lamp', 'POINT'); d.energy = 90 * e; d.color = (r, g, b); d.shadow_soft_size = .16; p = bpy.data.objects.new(f'lamp{i}', d); p.location = Y2Z @ np.array([x, y, z]); s.collection.objects.link(p)
    r = s.render.bake; r.use_pass_direct = r.use_pass_indirect = True; r.use_pass_color = False; passes = [(math.pi, 0., 0), (0., 1., 0)] + ([(0., 0., 1)] if lamps else []); vert = np.zeros((3, len(V), 3)); lm = None
    def sel(ob): bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = ob; ob.select_set(True)
    me = body.data; a = me.color_attributes.new('L', 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = a; me.color_attributes.render_color_index = me.color_attributes.find('L')
    if gt.any():
        fl, fi = part('floor', T[gt]); x = np.abs(V[fi, 0]); lr = (float(x.min()), float(x.max())); w, h = int((lr[1] - lr[0]) * px) // 8 * 8, 40 * px // 8 * 8; uv = fl.data.uv_layers.new(name='uv'); li = np.zeros(len(fl.data.loops), int); fl.data.loops.foreach_get('vertex_index', li); u = np.c_[(x - lr[0]) / (lr[1] - lr[0]), 1 + V[fi, 2] / 40][li]; uv.data.foreach_set('uv', u.ravel().astype(np.float32)); im = bpy.data.images.new('lm', w, h, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; nt = fl.data.materials[0].node_tree; tn = nt.nodes.new('ShaderNodeTexImage'); tn.image = im; nt.nodes.active = tn; lm = np.zeros((3, h, w)); r.margin = 4
    for i, (su, sk, la) in enumerate(passes):
        l.data.energy = su; bg.default_value = sk; rays(la); r.target = 'VERTEX_COLORS'; sel(body); bpy.ops.object.bake(type='DIFFUSE'); q = np.zeros(len(bi) * 4, np.float32); me.color_attributes['L'].data.foreach_get('color', q); vert[i, bi] = q.reshape(-1, 4)[:, :3]
        if gt.any():
            r.target = 'IMAGE_TEXTURES'; sel(fl); s.cycles.samples = max(16, spp // 2); bpy.ops.object.bake(type='DIFFUSE', target='IMAGE_TEXTURES'); s.cycles.samples = spp; q = np.zeros(w * h * 4, np.float32); im.pixels.foreach_get(q); q = q.reshape(h, w, 4)[::-1, :, :3] @ [.3, .59, .11]
            from scipy.ndimage import gaussian_filter; lm[i] = gaussian_filter(q, .6 if i == 0 else 2.2, mode='nearest')
    vert[0, o['l'] == 11] = .7; vert[1, o['l'] == 11] = 1.; return vert, lm, (lr if gt.any() else None)
def relight(o, vert, floor, sun):
    """구운 빛 다듬기: 다른 물건 속에 묻힌 점은 옆 점의 빛을 빌리고, 벽의 빛은 살짝 고르게, 관중은 매끈하게. 그늘은 너무 검지 않게"""
    from scipy.spatial import cKDTree; V, N, T = o['v'], o['n'], o['t'][o['q'] < 2]; use = np.zeros(len(V), bool); use[T.ravel()] = True; cr = np.flatnonzero(use & (o['l'] == 10)); bd = np.flatnonzero(use & (o['l'] != 10) & (o['l'] != 11) & ~floor); lum = lambda a: a @ np.array([.3, .59, .11])
    hid = (lum(vert[1]) < .045) & (lum(vert[0]) < .04); S = np.asarray(sun, float) / np.linalg.norm(sun)
    def near(ids, src, r, k, fl=.9, flat=.06, sig=.5):
        d, j = cKDTree(V[src]).query(V[ids], k, distance_upper_bound=r); ok = d < 1e8; j = np.minimum(j, len(src) - 1); q = src[j]; w = ok * (np.einsum('ikj,ij->ik', N[q], N[ids]) > fl); w = w * (np.abs(np.einsum('ikj,ij->ik', V[q] - V[ids][:, None], N[ids])) < flat) if flat else w; return q, w * np.exp(-(np.where(ok, d, 9) / (r * sig)) ** 2)
    h, good = bd[hid[bd]], bd[~hid[bd]]
    if len(h) and len(good): q, w = near(h, good, 1.5, 24, .9, .12, .4); W = w.sum(1); ok = W > 1e-6; vert[:, h[ok]] = np.einsum('ik,pikc->pic', w[ok] / W[ok, None], vert[:, q[ok]])
    if len(bd): q, w = near(bd, bd, .30, 20, .9, .05, .6); W = w.sum(1); ok = W > 1e-6; vert[1:, bd[ok]] = np.einsum('ik,pikc->pic', w[ok] / W[ok, None], vert[1:][:, q[ok]])
    if len(cr):
        nd = np.maximum(N[cr] @ S, 0); q, w = near(cr, cr, .16, 40, -2, 0, .5); w /= w.sum(1, keepdims=True); ix = np.zeros(len(V), int); ix[cr] = np.arange(len(cr)); a, b = np.einsum('ik,ik->i', w, lum(vert[0])[q]), np.einsum('ik,ik->i', w, nd[ix[q]]); vis = np.clip(a / np.maximum(b, .12), 0, 1.1); vert[0, cr] = (vis * (nd * .88 + .12 * (b > .05)))[:, None]; q, w = near(cr, cr, .12, 24, .3, 0, .6); w /= w.sum(1, keepdims=True); vert[1:, cr] = np.einsum('ik,pikc->pic', w, vert[1:][:, q])
    fa = np.unique(o['t'][o['q'] == 2])
    if len(fa) and len(cr): d, j = cKDTree(np.c_[V[cr], N[cr] * .08]).query(np.c_[V[fa], N[fa] * .08], 4); vert[:, fa] = vert[:, cr][:, j].mean(2)
    b = use & (o['l'] != 11); vert[1, b] = np.clip(vert[1, b], 0, None) ** .78; return vert
def adapt(k, o, vert, tol=.085):
    """촘촘히 구운 빛을 보고, 빛이 고르게 바뀌는 큰 면은 다시 크게, 그림자 가장자리만 잘게"""
    from scipy.spatial import cKDTree; use = np.unique(o['t']); K = cKDTree(np.c_[o['v'][use], o['n'][use] * .5]); lum = np.array([.3, .59, .11]); f = np.sqrt(np.clip(vert[0, use] @ lum + .55 * (vert[1, use] @ lum), 0, None)) + .3 * np.sqrt(np.clip(vert[2, use] @ lum, 0, None)); get = lambda p, n: (lambda d, j: (f[j] / np.maximum(d, 1e-3)).sum(1) / (1 / np.maximum(d, 1e-3)).sum(1))(*K.query(np.c_[p, n * .5], 3))
    def cut(V, N, E, L):
        c = L > np.where(np.abs(V[E[:, 0], 0]) < 12, 3.2, 5.); m = np.flatnonzero((L > .62) & ~c)
        if len(m): a, b = E[m].T; fa, fb = get(V[a], N[a]), get(V[b], N[b]); e = np.max([np.abs(get(V[a] * (1 - t) + V[b] * t, N[a]) - fa * (1 - t) - fb * t) for t in (.25, .5, .75)], 0); c[m] = e > tol * np.where(np.abs(V[a, 0]) < 7.5, 1, np.where(np.abs(V[a, 0]) < 12, 1.8, 3.5))
        return c
    q = k.full(cut=cut); T0 = np.concatenate(k.T); m = np.bincount(q['pid'], minlength=len(T0))[q['pid']] > 1; big = np.unique(q['pid'][m & (q['q'] == 0)]); q['q'] = np.where(m & (q['q'] == 0), 1, q['q']); q['t'] = np.concatenate([q['t'], T0[big]]); q['q'] = np.concatenate([q['q'], np.full(len(big), 2)])   # 잘게 나눈 것은 가까이서만, 멀리서는 나누기 전 모습
    d, j = K.query(np.c_[q['v'], q['n'] * .5], 3); w = 1 / np.maximum(d, 1e-4) ** 2; w /= w.sum(1, keepdims=True); return q, np.einsum('ik,pikc->pic', w, vert[:, use][:, j])
def pack(name, o, vert, lm, lr):
    """3판: 재료(두 색·윤기·층·무늬)는 색표로, 점에는 자리·법선·빛·무늬 좌표만. meshopt 로 줄이고 다시 zlib"""
    import meshoptimizer as mo; V, T, N = o['v'], o['t'], o['n']; lum = np.array([.3, .59, .11]); sun, sky, lamp = vert[0] @ lum, vert[1] @ lum, vert[2]; q8 = lambda x, s=255.: np.clip(np.round(np.asarray(x) * s), 0, 255).astype(np.uint8); rank = np.array([1, 0, 2])[o['q']]; T = T[np.argsort(rank, kind='stable')]; rank = np.sort(rank, kind='stable')
    mt = np.c_[q8(np.clip(o['c'], 0, 1) ** (1 / 2.2)), q8(o['g']), q8(np.clip(o['c2'], 0, 1) ** (1 / 2.2)), q8(o['l'], 1)]; pal, pi = np.unique(mt, axis=0, return_inverse=True); assert len(pal) <= 512, '색이 너무 많다: %d' % len(pal); pi = pi.ravel(); lo, hi = V.min(0), V.max(0); sc = max(.002, float((hi - lo).max() / 65534)); l8 = lambda x, m: (np.round(np.sqrt(np.clip(x / m, 0, 1)) * 63) * 4).astype(np.uint8)
    P = np.c_[np.round((V - lo) / sc - 32767), pi].astype(np.int16); Nq = np.c_[np.round(N * 31) * 4, o['p']].astype(np.int8); B = np.c_[l8(sun, 1.6), l8(sky, 1.6), q8(o['s']), q8(o['d'], 1) + 128 * (o['lm'] > .5)].astype(np.uint8); f = (o['p'] == 0); sg = np.isin(o['p'], (16, 17)); U = np.where(f[:, None], 0, o['u']); Uq = np.clip(np.where(sg[:, None], np.round(U * 128), np.round(U * 32) * 4), -32767, 32767).astype(np.int16); D = np.c_[l8(lamp, 3), 0 * pi].astype(np.uint8)
    key = np.concatenate([x.view(np.uint8).reshape(len(P), -1) for x in (P, Nq, B, Uq, D)], 1); _, i, inv = np.unique(np.ascontiguousarray(key).view([('', np.void, key.shape[1])]).ravel(), return_index=True, return_inverse=True); T = inv.ravel()[T]; ok = (T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2]); T, rank = T[ok], rank[ok]; out = []
    for r in range(3): t = np.ascontiguousarray(T[rank == r].ravel().astype(np.uint32)); d = np.zeros_like(t); len(t) and mo.optimize_vertex_cache(d, t, len(t), len(i)); out.append(d)
    I = np.concatenate(out); _, first = np.unique(I, return_index=True); order = I[np.sort(first)]; mp = np.zeros(len(i), np.uint32); mp[order] = np.arange(len(order)); I = mp[I].astype(np.uint32); i = i[order]; n = len(i); na, nb = len(out[0]), len(out[0]) + len(out[1]); R = lambda x: [round(float(v), 4) for v in x]; lamps = bool(o['lamps'])
    mo.encode_vertex_version(0); mo.encode_index_version(1); C = [mo.encode_index_buffer(I, len(I), n)] + [mo.encode_vertex_buffer(np.ascontiguousarray(x[i]), n, x.itemsize * x.shape[1]) for x in ([P, Nq, B, Uq] + ([D] if lamps else []))]; h = dict(v=3, n=n, i=len(I), a=na, b=nb, lo=R(lo), sc=sc, pal=len(pal), s=[len(c) for c in C]); o['spins'] and h.update(sp=[R(x) for x in o['spins']]); lamps and h.update(lamps=[R([*x[:3], *(np.array(x[3:6]) * min(1.4, x[7])), x[6]]) for x in o['lamps']])
    if lm is not None:
        from PIL import Image; h.update(lm=1, lr=R(lr)); im = np.concatenate([np.sqrt(np.clip(lm[0] / 1.6, 0, 1)), np.sqrt(np.clip(lm[1] / 1.6, 0, 1)), np.sqrt(np.clip(lm[2] / 3, 0, 1))], 1); Image.fromarray((im * 255 + .5).astype(np.uint8)).convert('RGB').save(f'{OUT}/{name}.webp', quality=80, method=6)
    h = json.dumps(h, separators=(',', ':')).encode(); z = zlib.compress(np.array([len(h)], np.uint32).tobytes() + h + pal.astype(np.uint8).tobytes() + b''.join(C), 9); open(f'{OUT}/{name}.bin', 'wb').write(z); return n, nb // 3, (len(I) - na) // 3, len(z) // 1024
def make(name, spp=40, px=30):
    import lands; t = time.time(); cross = name.startswith('x_'); g = 1 if name.endswith('_r') else -1; k, sun = lands.cross(name[2:]) if cross else lands.side(name[:-2], g); o = k.full(lambda c: np.where(np.abs(c[:, 0]) < 7.5, .55, np.where(np.abs(c[:, 0]) < 12, 1.1, 2.6))); fl = o['e'] > .5; t1 = time.time(); vert, lm, lr = bake(o, fl, sun, k.lamps, spp, px, cross=cross); vert = relight(o, vert, fl, sun); t2 = time.time(); o, vert = adapt(k, o, vert); o['lm'] = np.where(o['e'] > .5, 1., 0.)
    r = pack(name, o, vert, lm, lr); w = os.path.getsize(f'{OUT}/{name}.webp') // 1024 if lm is not None else 0; print(name, '점 %d 삼각형 %d(멀리 %d) %dKB' % r, '바닥 %dKB' % w, '짓기 %.1f초 굽기 %.1f초 다듬기 %.1f초' % (t1 - t, t2 - t1, time.time() - t2), flush=True)
if __name__ == '__main__':
    for n in sys.argv[1:]: make(n, int(os.environ.get('SPP', 40)), int(os.environ.get('PX', 30)))
