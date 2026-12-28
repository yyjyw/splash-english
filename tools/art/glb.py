# GLB 쓰기(필요한 것만): 그물, 뼈대, 색, 모핑
import json, struct, numpy as np
class GLB:
    def __init__(s): s.bin = bytearray(); s.g = dict(asset=dict(version='2.0', generator='splash-english'), scene=0, scenes=[dict(nodes=[])], nodes=[], meshes=[], accessors=[], bufferViews=[], materials=[], extensionsUsed=[], extensionsRequired=[])
    def view(s, b, target=None):
        while len(s.bin) % 4: s.bin.append(0)
        v = dict(buffer=0, byteOffset=len(s.bin), byteLength=len(b)); s.bin += b
        if target: v['target'] = target
        s.g['bufferViews'].append(v); return len(s.g['bufferViews']) - 1
    def acc(s, a, typ, comp, norm=False, target=34962, mm=False):
        a = np.asarray(a); d = dict(bufferView=s.view(a.tobytes(), target), componentType=comp, count=len(a), type=typ)
        if norm: d['normalized'] = True
        if mm: d['min'] = np.atleast_1d(a.min(0)).tolist(); d['max'] = np.atleast_1d(a.max(0)).tolist()
        s.g['accessors'].append(d); return len(s.g['accessors']) - 1
    def mat(s, name): s.g['materials'].append(dict(name=name)); return len(s.g['materials']) - 1
    def node(s, **k): s.g['nodes'].append(k); return len(s.g['nodes']) - 1
    def mesh(s, name, v, t, n, uv=None, col=None, joints=None, weights=None, morphs=None, mat=None, uv1=None):
        A = dict(POSITION=s.acc(np.asarray(v, np.float32), 'VEC3', 5126, mm=True), NORMAL=s.acc(np.asarray(n, np.float32), 'VEC3', 5126))
        if uv is not None: A['TEXCOORD_0'] = s.acc(np.asarray(uv, np.float32), 'VEC2', 5126)
        if uv1 is not None: A['TEXCOORD_1'] = s.acc(np.asarray(uv1, np.float32), 'VEC2', 5126)
        if col is not None: c = np.clip(np.asarray(col), 0, 1); c = np.c_[c, np.ones(len(c))] if c.shape[1] == 3 else c; A['COLOR_0'] = s.acc((c * 65535 + .5).astype(np.uint16), 'VEC4', 5123, True)
        if joints is not None: A['JOINTS_0'] = s.acc(np.asarray(joints, np.uint8), 'VEC4', 5121); A['WEIGHTS_0'] = s.acc(np.asarray(weights, np.float32), 'VEC4', 5126)
        t = np.asarray(t); big = len(v) > 65535; p = dict(attributes=A, indices=s.acc(t.astype(np.uint32 if big else np.uint16).ravel(), 'SCALAR', 5125 if big else 5123, target=34963))
        if mat is not None: p['material'] = mat
        m = dict(name=name, primitives=[p])
        if morphs: p['targets'] = [dict(POSITION=s.acc(np.asarray(d, np.float32), 'VEC3', 5126, mm=True)) for d in morphs]; m['weights'] = [0] * len(morphs)
        s.g['meshes'].append(m); return len(s.g['meshes']) - 1
    def skin(s, B):
        """B: 이름 → (부모, 자리). 돌려준 뒤 s.jid 로 뼈 번호를 안다"""
        N = list(B); s.jid = {k: i for i, k in enumerate(N)}; base = len(s.g['nodes'])
        for k in N: p, v = B[k]; o = np.asarray(v) - (np.asarray(B[p][1]) if p else 0); s.node(name=k, translation=[float(x) for x in o])
        for k in N:
            p = B[k][0]
            if p: s.g['nodes'][base + s.jid[p]].setdefault('children', []).append(base + s.jid[k])
            else: s.g['scenes'][0]['nodes'].append(base + s.jid[k])
        M = np.repeat(np.eye(4, dtype=np.float32)[None], len(N), 0); M[:, 3, :3] = [-np.asarray(B[k][1]) for k in N]
        s.g.setdefault('skins', []).append(dict(joints=[base + i for i in range(len(N))], inverseBindMatrices=s.acc(M.reshape(-1, 16), 'MAT4', 5126, target=None), skeleton=base)); return len(s.g['skins']) - 1
    def put(s, name, mesh, skin=None, **k):
        d = dict(name=name, mesh=mesh, **k)
        if skin is not None: d['skin'] = skin
        i = s.node(**d); s.g['scenes'][0]['nodes'].append(i); return i
    def save(s, path):
        for k in ('extensionsUsed', 'extensionsRequired', 'materials'):
            if not s.g[k]: s.g.pop(k)
        while len(s.bin) % 4: s.bin.append(0)
        s.g['buffers'] = [dict(byteLength=len(s.bin))]; j = json.dumps(s.g, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4)
        open(path, 'wb').write(struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(j) + 8 + len(s.bin)) + struct.pack('<II', len(j), 0x4E4F534A) + j + struct.pack('<II', len(s.bin), 0x004E4942) + bytes(s.bin))
