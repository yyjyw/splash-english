# 등장인물: 모두 이 게임을 위해 새로 만든 캐릭터다. 뼈대가 같아서 몸짓을 함께 쓴다
import numpy as np
from sdf import Clay, rot, mesh, grad, occlusion

def lin(h):
    """#rrggbb → 빛 계산용 값"""
    c = np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255.; return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def over(col, c, m): return col + (np.asarray(c) - col) * np.clip(m, 0, 1)[:, None]
def ellm(p, c, r, w=.004):
    """타원 안쪽이면 1, 바깥이면 0"""
    return ss(w, -w, (np.linalg.norm((p - np.asarray(c)) / np.asarray(r), axis=1) - 1) * min(r))
def segd(p, a, b, ra, rb):
    a, b = np.asarray(a, float), np.asarray(b, float); t = np.clip(((p - a) @ (b - a)) / ((b - a) @ (b - a)), 0, 1); return np.linalg.norm(p - a - t[:, None] * (b - a), axis=1) - (ra + (rb - ra) * t)
def line(p, pts, w, soft=.0015):
    """앞에서 본 선(x,y 만 본다)"""
    d = np.full(len(p), 9.); q = p.copy(); q[:, 2] = 0
    for a, b in zip(pts[:-1], pts[1:]): d = np.minimum(d, segd(q, (*a, 0), (*b, 0), w, w))
    return ss(soft, -soft, d)

BONES = {
 'root': (None, (0, .42, 0)), 'hips': ('root', (0, .42, 0)), 'chest': ('hips', (0, .54, 0)), 'neck': ('chest', (0, .70, 0)), 'head': ('neck', (0, .80, 0)),
 'armL': ('chest', (.125, .672, 0)), 'foreL': ('armL', (.30, .668, 0)), 'handL': ('foreL', (.44, .664, 0)),
 'legL': ('hips', (.085, .40, 0)), 'shinL': ('legL', (.098, .235, 0)), 'footL': ('shinL', (.104, .085, 0)),
 'earL': ('head', (.20, 1.17, 0)), 'earL2': ('earL', (.345, 1.15, .02)),
 'tail': ('hips', (0, .44, -.13)), 'tail2': ('tail', (0, .52, -.25)), 'tail3': ('tail2', (0, .62, -.31)),
 'lidUL': ('head', (0, 0, 0)), 'lidDL': ('head', (0, 0, 0)), 'browL': ('head', (0, 0, 0)), 'gog': ('head', (0, 1.0, 0)),
}
FACE = ('head', 'earL', 'earL2', 'lidUL', 'lidDL', 'browL', 'gog')

# 모자·옷에 찍는 작은 그림들(가운데 0, 크기 1). 1 보다 작으면 안쪽
def paw(u, v):
    d = np.hypot(u / .52, (v + .30) / .44)
    for x, y, r in ((-.62, .16, .21), (-.24, .56, .23), (.24, .56, .23), (.62, .16, .21)): d = np.minimum(d, np.hypot((u - x) / r, (v - y) / (r * 1.25)))
    return d
def star(u, v, k=.26): return np.hypot(u, v) / (1 - k + k * np.cos(5 * np.arctan2(u, v)))
def heart(u, v): x = np.abs(u) * 1.05; y = v * 1.05 + .10; return np.where(y > .28, np.hypot(x - .42, y - .28) / .46, np.maximum((x * .78 - y * .62 - .20) / .485, 0) + .02)
def fish(u, v): return np.minimum(np.hypot((u - .16) / .66, v / .40), np.where((u < -.30) & (u > -.92), np.abs(v) / (.10 + (-.30 - u) * .72), 9))
def bolt(u, v): a = np.abs(v) < 1; l = np.where(v > .06, .46 * (v - .06) - .24, .46 * v - .02); return np.where(a, np.abs(u - l - np.where(v > .06, 0, .16)) / np.where(v > .06, .24, .26 * (1 + v) + .02), 9)

class Hero:
    """핍(Pip): 살구빛 강아지, 주인공. 다른 인물은 이 틀에서 모양과 색을 바꾼다"""
    name = 'pip'; size = 1.; hs = 1.14                    # hs: 머리 크기
    fur, light, dark = '#f59b2d', '#fff0d8', '#a9531f'
    suit, suit2, cap, cap2, gog, lens = '#ff4f45', '#ffffff', '#0fb5b0', '#ffffff', '#ff8a1f', '#8fe6ff'; nose = '#33201c'; iris = '#6d3917'; pink = '#ff7f6e'; mouth = '#4a2018'
    eye = dict(c=(.112, 1.02, .222), r=(.064, .082, .048), yaw=16, pitch=-4); browc = '#8a4a1c'
    fat = 1.; mouthy = .932; pad = '#e8897c'
    def __init__(s): s.clay = Clay(); s.build(s.clay); s.B = s.bones(); s.tags = [b for b in s.clay.bone]; s.names = list(s.B)
    # 머리는 목(0,.80,0)을 중심으로 hs 배
    lift = 0.                                            # 머리를 이만큼 들어 올린다(머리가 큰 아이는 어깨에 살이 엉겨 붙지 않게)
    def hp(s, c): return (np.asarray(c, float) - (0, .80, 0)) * s.hs + (0, .80 + s.lift, 0)
    def unh(s, p): return (p - (0, .80 + s.lift, 0)) / s.hs + (0, .80, 0)
    def hell(s, c, r, k=.03, **o): return s.clay.ell(s.hp(c), np.asarray(r) * s.hs, k=k * s.hs, bone=o.pop('bone', 'head'), **o)
    def hcone(s, a, b, r1, r2, k=.03, **o): return s.clay.cone(s.hp(a), s.hp(b), r1 * s.hs, r2 * s.hs, k=k * s.hs, bone=o.pop('bone', 'head'), **o)
    def bones(s):
        B = {k: [p, np.array(v, float)] for k, (p, v) in BONES.items()}; e = np.array(s.eye['c'])
        for k in ('lidUL', 'lidDL'): B[k][1] = e.copy()
        B['browL'][1] = e + (0, .115, .02); B['gog'][1] = np.array([0, 1.0, 0])
        for k, v in s.boneover().items(): B[k][1] = np.array(v, float)
        out = {}
        for k, (p, v) in B.items():
            if k in FACE and k != 'head': v = s.hp(v)
            out[k] = (p, v)
            if 'L' in k: out[k.replace('L', 'R')] = (p.replace('L', 'R') if p and 'L' in p else p, v * [-1, 1, 1])
        return out
    def boneover(s): return {}
    # ── 모양 ──
    def build(s, c): s.head(); s.sockets(); s.body(c); s.limbs(c); s.earshape(); s.tail(c)
    def head(s):
        s.hell((0, 1.03, 0), (.285, .258, .262))
        for g in (1, -1): s.hell((.140 * g, .945, .070), (.162, .138, .160), k=.10)
        s.hell((0, .915, .205), (.120, .086, .125), k=.075)
        for g in (1, -1): s.hell((.048 * g, .906, .272), (.064, .056, .058), k=.028)
        s.hell((0, .858, .212), (.056, .036, .066), k=.035)
    def sockets(s):
        e = s.eye
        for g in (1, -1): s.hell((e['c'][0] * g, e['c'][1], e['c'][2] + .012), (e['r'][0] * .97, e['r'][1] * .97, .05), k=.022, R=rot(e['pitch'], e['yaw'] * g), op=1)
    def body(s, c):
        f = s.fat; c.cone((0, .66, 0), (0, .84, .01), .108, .128, k=.05, bone='neck')
        c.ell((0, .622, -.002), (.146 * f, .138, .122 * f), k=.07, bone='chest'); c.ell((0, .470, .014), (.178 * f, .160, .160 * f), k=.10, bone='hips'); c.ell((0, .500, .060 * f), (.128 * f, .110, .112 * f), k=.06, bone='hips')
    def limbs(s, c):
        for g, b in ((1, 'L'), (-1, 'R')): s.arm(c, g, b); s.leg(c, g, b)
    def arm(s, c, g, b):
        c.cone((.105 * g, .670, 0), (.30 * g, .668, 0), .062, .055, k=.045, bone='arm' + b); c.cone((.30 * g, .668, 0), (.430 * g, .664, 0), .055, .053, k=.02, bone='fore' + b); s.hand(c, g, 'hand' + b)
    def hand(s, c, g, b, k=1.):
        """손: 손바닥, 세 손가락, 엄지, 말랑한 발바닥 살(아래쪽)"""
        c.ell((.482 * g, .662, 0), (.068, .048, .066 * k), k=.026, bone=b)
        for z in (-1, 0, 1): c.cone((.505 * g, .662, z * .036 * k), ((.592 - abs(z) * .012) * g, .655, z * .058 * k), .031 * k, .0295 * k, k=.013, bone=b)
        c.cone((.462 * g, .662, .040), (.508 * g, .656, .104 * k), .031 * k, .027 * k, k=.016, bone=b); c.ell((.490 * g, .616, .002), (.036, .011, .036), k=.008, bone=b)
        for z in (-1, 0, 1): c.ell(((.590 - abs(z) * .012) * g, .628, z * .057 * k), (.017, .0085, .016), k=.006, bone=b)
    def leg(s, c, g, b):
        c.cone((.085 * g, .40, 0), (.098 * g, .235, .006), .100, .078, k=.05, bone='leg' + b); c.cone((.098 * g, .235, .006), (.104 * g, .100, 0), .078, .064, k=.02, bone='shin' + b); s.foot(c, g, 'foot' + b)
    def foot(s, c, g, b):
        c.ell((.110 * g, .062, .034), (.082, .060, .112), k=.03, bone=b)
        for x in (-1, 0, 1): c.ell(((.110 + x * .050) * g, .052, .150 - abs(x) * .022), (.0335, .040, .042), k=.013, bone=b); c.ell(((.110 + x * .047) * g, .013, .152 - abs(x) * .022), (.0185, .012, .018), k=.005, bone=b)
        c.ell((.110 * g, .008, .066), (.046, .013, .036), k=.006, bone=b); c.ell((.110 * g, .010, -.028), (.036, .012, .034), k=.006, bone=b)
    def earshape(s):
        for g, b in ((1, 'L'), (-1, 'R')):
            n = (.35 * g, .75, -.55)
            s.hcone((.185 * g, 1.170, -.005), (.325 * g, 1.175, .015), .066, .080, k=.045, bone='ear' + b, flat=(n, .52))
            s.hcone((.325 * g, 1.175, .015), (.410 * g, 1.065, .045), .080, .076, k=.03, bone='ear' + b + '2', flat=((.75 * g, .55, -.35), .50)); s.hcone((.410 * g, 1.065, .045), (.418 * g, .965, .06), .076, .048, k=.03, bone='ear' + b + '2', flat=((.93 * g, .15, -.33), .50))
    def tail(s, c):
        c.cone((0, .44, -.12), (0, .52, -.25), .038, .056, k=.04, bone='tail'); c.cone((0, .52, -.25), (0, .64, -.315), .056, .064, k=.02, bone='tail2'); c.cone((0, .64, -.315), (0, .800, -.300), .064, .010, k=.02, bone='tail3')
    # ── 색 ──
    def region(s, p):
        """자리마다 가장 가까운 덩어리의 뼈 이름"""
        idx = [i for i, q in enumerate(s.clay.P) if q[1] == 0]; d = s.clay.each(p, idx); return np.array([s.clay.bone[i] for i in idx], dtype=object)[d.argmin(1)]
    def paint(s, p, n):
        C = np.repeat(lin(s.fur)[None], len(p), 0); T = s.region(p); isin = lambda *w: np.array([any(t.startswith(a) for a in w) for t in T]); q = s.unh(p)
        C = s.paintbody(C, p, n, isin); C = s.pads(C, p, n, isin) if s.pad else C; H = isin('head', 'neck') & (p[:, 1] > .78); F = isin('ear')
        Ch = s.painthead(np.repeat(lin(s.fur)[None], len(p), 0), q, n); C = np.where(H[:, None], Ch, C); Ce = s.paintear(np.repeat(lin(s.fur)[None], len(p), 0), q, n); C = np.where(F[:, None], Ce, C); return C
    def painthead(s, C, q, n):
        L = lin(s.light); C = over(C, L, ellm(q, (0, .885, .26), (.162, .108, .20))); C = over(C, L, ss(.002, -.002, segd(q, (0, .97, .29), (0, 1.235, .20), .044, .014)))
        for g in (1, -1): C = over(C, lin(s.pink), .5 * ellm(q, (.190 * g, .925, .19), (.052, .034, .07), .022))
        return s.smile(C, q)
    def smile(s, C, q, y=.932, w=.0055, up=.030, half=.066):
        s.lip = dict(y=y, w=w, up=up, half=half); return over(C, lin(s.mouth), line(q, [(0, y + .02), (0, y - .028)], w * .8) * (q[:, 2] > .20))   # 입꼬리 선과 벌린 입, 눈꺼풀은 게임이 셰이더로 그린다(src/gfx/toy.js, 값은 src/cast/actor.js 의 HEAD)
    def paintear(s, C, q, n): return over(C, lin(s.dark), np.ones(len(q)))
    def paintbody(s, C, p, n, isin):
        x, y, z = p.T; L = lin(s.light); C = over(C, L, ellm(p, (0, .50, .16), (.118, .20, .10)) * ~isin('arm', 'fore', 'hand', 'head')); C = over(C, L, ss(.405, .409, np.abs(x)) * isin('fore', 'hand')); C = over(C, L, ss(.106, .102, y) * isin('shin', 'foot')); C = over(C, L, ss(.668, .672, y + .010 * np.sin(np.arctan2(x, z + .31) * 5)) * isin('tail')); return s.clothes(C, p, n, isin)
    def pads(s, C, p, n, isin):
        """손바닥·발바닥의 말랑한 살"""
        x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; c = lin(s.pad); dn = ss(.15, .45, -n[:, 1]); H = isin('hand') * dn; F = isin('foot') * dn; m = np.zeros(len(p)); e2 = lambda u, v, a, b: ss(1.06, .94, np.hypot(u / a, v / b))
        m = np.maximum(m, H * e2(x - .490, z - .002, .037, .037)); m = np.maximum(m, F * e2(x - .110, z - .066, .047, .037)); m = np.maximum(m, F * e2(x - .110, z + .028, .037, .035))
        for q in (-1, 0, 1): m = np.maximum(m, H * e2(x - .590 + abs(q) * .012, z - q * .057, .018, .017)); m = np.maximum(m, F * e2(x - .110 - q * .047, z - .152 + abs(q) * .022, .020, .019))
        return over(C, c, m)
    # ── 털: 자리마다 길이(0~1.6)와 눕는 방향 ──
    furk = dict(head=.80, neck=.8, ear=.75, chest=.75, hips=.7, arm=.6, fore=.5, hand=.24, leg=.6, shin=.5, foot=.22, tail=1.5); furcap = 1.
    def furlen(s, p, n):
        T = s.region(p); L = np.array([next((v for k, v in s.furk.items() if t.startswith(k)), .5) for t in T]); q = s.unh(p); H = np.array([t in ('head', 'neck') for t in T]) & (p[:, 1] > .78); x = np.abs(q[:, 0]); e = s.eye
        m = np.c_[x, q[:, 1], q[:, 2]]; L = np.where(H, L + .35 * ellm(m, (.24, .93, .06), (.12, .10, .16), .05) - .45 * ellm(q, (0, .90, .28), (.17, .10, .16), .05), L); d = np.hypot((x - e['c'][0]) / (e['r'][0] * 1.30), (q[:, 1] - e['c'][1]) / (e['r'][1] * 1.25)); L = np.where(H & (q[:, 2] > .10), L * ss(.92, 1.45, d), L)
        L = np.where(H, L * (1 - ellm(q, (0, .888, .30), (.092, .080, .13), .02)) * (1 - ellm(q, (0, .960, .33), (.062, .048, .06), .012)), L)
        T0 = np.array([t.startswith(('hand', 'foot')) for t in T]); L = np.where(T0, L * ss(-.35, .1, n[:, 1]), L)
        if s.furcap: h, k = s.capline; pl = (h + k * (q[:, 2] - .20) - q[:, 1]); L = np.where(H, L * ss(.004, .024, pl), L)
        w = np.zeros(len(p))                                                                                    # 옷과 그 둘레에는 털이 없다
        for o in ((0, 0, 0), (0, .013, 0), (0, -.013, 0), (.011, 0, 0), (-.011, 0, 0)): w = np.maximum(w, s.cloth(p + np.array(o), T))
        return np.clip(L, 0, 1.6) * (1 - w)
    def cloth(s, p, T): return (s.wear(p) & ~np.array([t.startswith(('fore', 'hand', 'head')) for t in T])) * 1.
    def comb(s, p):
        T = s.region(p); q = s.unh(p); D = np.zeros((len(p), 3)); g = np.sign(p[:, 0]); st = lambda *w: np.array([t.startswith(w) for t in T]); D[:] = (0, -1, -.12); H = st('head', 'neck') & (p[:, 1] > .78); D[H] = (q - (0, .955, .34))[H]; A = st('arm', 'fore', 'hand'); D[A] = np.c_[g, 0 * g - .25, 0 * g][A]; E = st('ear'); D[E] = s.earcomb(p, g)[E]; t = st('tail'); D[t] = s.tailcomb(p)[t]; return D / np.maximum(np.linalg.norm(D, axis=1, keepdims=True), 1e-6)
    def earcomb(s, p, g): return np.c_[g * .5, 0 * g - 1, 0 * g]
    def tailcomb(s, p): return np.c_[p[:, 0] * 2, 0 * p[:, 0] + 1, np.where(p[:, 1] < .58, -.9, .1)]
    def wear(s, p, isin=None): x, y, z = p.T; return (y > .245) & (y < .505) & (np.abs(x) < .24) & (z > -.178)
    def clothes(s, C, p, n, isin):
        x, y, z = p.T; m = s.wear(p); a = np.arctan2(x, z); W = lin(s.suit2); C = over(C, lin(s.suit), m * 1.); al = np.arctan2(np.abs(x) - .088, z); v = y - .283 - .011 * np.sin(al * 6); C = over(C, lin('#ffd23e'), m * ss(.0015, -.0015, np.abs(v - .027) - .0055)); C = over(C, W, m * ss(.0015, -.0015, v))   # 바짓단의 물결과 노란 줄
        for cx, cy, r, back in ((-.092, .400, .040, 1), (.098, .392, .032, 0)): t = np.arctan2(x - cx, y - cy); q = np.hypot(x - cx, y - cy) - r * (.74 + .26 * np.cos(5 * t)); C = over(C, W, m * ss(.0065, .0045, q) * ((z < 0) == bool(back))); C = over(C, lin('#ffd23e'), m * ss(.001, -.001, q) * ((z < 0) == bool(back)))   # 별 무늬
        return over(C, W, m * (y > .478))
    def f(s, p):
        """옷 두께: 가장자리에서 서서히 낮아져 경계가 매끈하다"""
        d = s.clay(p); m = np.abs(d) < .05; t = np.zeros(len(p))
        if m.any(): q = p[m]; t[m] = np.mean([s.wear(q + [0, dy, 0]) for dy in np.linspace(-.009, .009, 7)], 0)
        return d - .007 * t
    box = ((-.66, -.03, -.50), (.66, 1.62, .52))
    # ── 눈꺼풀·눈썹·코·입·수모·물안경 ──
    def headonly(s, p):
        """귀와 주둥이를 뺀 머리통"""
        c = Clay(); hs = s.hs; c.ell(s.hp((0, 1.03, 0)), np.array((.285, .258, .262)) * hs, bone='h')
        for g in (1, -1): c.ell(s.hp((.140 * g, .945, .070)), np.array((.162, .138, .160)) * hs, k=.10 * hs, bone='h')
        return c(p)
    def capcolor(s, q, n):
        C = np.repeat(lin(s.cap)[None], len(q), 0); w = lin(s.cap2); C = over(C, w, ss(.002, -.002, np.abs(q[:, 0]) - .030)); return over(C, w, s.logo(q, .62, .46, .185, paw))
    def logo(s, q, az, el, r, shape):
        """모자 양쪽의 그림: 뒤에서 az 만큼 옆, el 만큼 위(라디안), 크기 r. shape(u, v) 는 1 이 가장자리인 거리"""
        d = q - np.array([0, 1.03, 0]); d /= np.linalg.norm(d, axis=1, keepdims=True); m = np.zeros(len(q))
        for g in (1, -1):
            a = np.array([np.sin(az) * np.cos(el) * g, np.sin(el), -np.cos(az) * np.cos(el)]); e2 = np.array([0, 1., 0]) - a * a[1]; e2 /= np.linalg.norm(e2); e1 = np.cross(e2, a); t = d @ a; m = np.maximum(m, ss(1.05, .95, shape(d @ e1 / np.maximum(t, .05) / r, d @ e2 / np.maximum(t, .05) / r)) * (t > .5))
        return m
    capline = (1.155, .30)                               # 이마 높이, 뒤로 갈수록 내려가는 기울기
    def capf(s, p):
        q = s.unh(p); h, k = s.capline; pl = (h + k * (q[:, 2] - .20) - q[:, 1]) * s.hs / np.hypot(1, k); d = s.headonly(p) - .013 - .009 * ss(-.030, -.022, pl); a, b, kk = d, pl, .012; hh = np.clip(kk - np.abs(a - b), 0, None) / kk; return np.maximum(a, b) + hh * hh * kk * .25
    def nosef(s): c = Clay(); c.ell(s.hp((0, .966, .328)), np.array((.050, .035, .034)) * s.hs, k=0); c.ell(s.hp((0, .945, .325)), np.array((.024, .022, .026)) * s.hs, k=.02); return c

def eyeball(h, g, nu=40, nv=22):
    """눈알: uv 는 앞에서 본 자리(-1..1 → 0..1). 눈동자는 화면에서 그린다"""
    e = h.eye; u = np.linspace(0, 2 * np.pi, nu + 1)[:-1]; w = np.linspace(.0, np.pi * .62, nv); P = np.array([(np.sin(b) * np.cos(a), np.sin(b) * np.sin(a), np.cos(b)) for b in w for a in u])
    R = rot(e['pitch'], e['yaw'] * g); r = np.array(e['r']); v = h.hp((P * r) @ R.T + np.array(e['c']) * [g, 1, 1]); n = P / r; n = (n / np.linalg.norm(n, axis=1, keepdims=True)) @ R.T
    t = [x for i in range(nv - 1) for j in range(nu) for a, b in [(i * nu + j, i * nu + (j + 1) % nu)] for x in ((a, a + nu, b), (b, a + nu, b + nu))]; return v, np.array(t), n, np.c_[P[:, 0] * .5 + .5, P[:, 1] * .5 + .5]
def lid(h, g, up, nu=28, nv=10):
    """눈꺼풀: 눈알보다 조금 큰 껍데기 조각. 눈 가운데(뼈 lidU/lidD)를 축으로 돈다"""
    e = h.eye; a = np.linspace(-np.pi / 2 * 1.12, np.pi / 2 * 1.12, nu); b = np.linspace(0, np.pi * .56, nv); s = 1 if up else -1
    P = np.array([(np.sin(A) * np.cos(B * 0), np.cos(A) * np.sin(B) * s, np.cos(A) * np.cos(B)) for B in b for A in a]); th = 1.05 - .10 * np.abs(P[:, 0]) ** 6; R = rot(e['pitch'], e['yaw'] * g); r = np.array(e['r']) + .004
    v = h.hp((P * th[:, None] * r) @ R.T + np.array(e['c']) * [g, 1, 1]); n = P / r; n = (n / np.linalg.norm(n, axis=1, keepdims=True)) @ R.T; t = [x for i in range(nv - 1) for j in range(nu - 1) for q in [i * nu + j] for x in (((q, q + 1, q + nu), (q + 1, q + nu + 1, q + nu)) if up else ((q, q + nu, q + 1), (q + 1, q + nu, q + nu + 1)))]
    return v, np.array(t), n, np.repeat(np.arange(nv) / (nv - 1), nu)
def eyepaint(h, uv, g, look=(0, 0)):
    """사진관용 눈동자(게임에서는 셰이더가 같은 그림을 그린다)"""
    X, Y = (uv * 2 - 1).T; x = X * g; C = np.repeat(lin('#ffffff')[None], len(X), 0); d = np.hypot((x + .08 - look[0] * g) / .80, (Y + .02 - look[1]) / .85); C = over(C, lin(h.iris), ss(1., .95, d)); C = over(C, lin('#140b0a'), ss(.72, .66, d)); C = over(C, np.minimum(lin(h.iris) * 2.6 + .03, 1), .85 * ss(.98, .8, d) * ss(.70, .80, d) * ss(.25, -.7, Y)); C = C * (1 - .45 * ss(.45, 1.0, Y))[:, None]
    C = over(C, [1, 1, 1], ss(1, .88, np.hypot((X + .28) / .27, (Y - .36) / .25))); return over(C, [1, 1, 1], .85 * ss(1, .8, np.hypot((X - .30) / .13, (Y + .36) / .12)))
def goggles(h, up=0):
    """물안경: 테·끈(하나), 렌즈(하나). up 이면 이마 위에 올려 쓴 모양"""
    e = h.eye; fr, ln = Clay(), Clay(); T = rot(-up, 0, 0); piv = np.array([0, 1.0, 0]); mv = lambda c: (np.asarray(c, float) - piv) @ T.T * (1.035 if up else 1.) + piv; cy = e['c'][1]
    for g in (1, -1):
        R = T @ rot(e['pitch'], e['yaw'] * g * 1.15); c = mv(np.array(e['c']) * [g, 1, 1]) + R @ np.array([0, 0, .022]); r = np.array(e['r'])
        fr.ell(h.hp(c), np.array([r[0] + .038, r[1] + .024, .052]) * h.hs, k=.02, R=R); fr.ell(h.hp(c + R @ np.array([0, 0, .044])), np.array([r[0] + .012, r[1] + .000, .042]) * h.hs, k=.014, R=R, op=1); ln.ell(h.hp(c + R @ np.array([0, 0, .006])), np.array([r[0] + .018, r[1] + .006, .040]) * h.hs, k=0, R=R)
    a, b = [mv((x, cy + .01, e['c'][2] + .064)) for x in (-.05, .05)]; fr.cone(h.hp(a), h.hp(b), .015 * h.hs, .015 * h.hs, k=.025)
    n = rot(-(up - 14 if up else 0), 0, 0) @ np.array([0, 1, 0]); o = mv((0, cy, e['c'][2])); drop = .10 if not up else .0      # 끈이 지나는 평면
    n = n + np.array([0, 0, drop]); n /= np.linalg.norm(n)
    bz = np.linspace(-.10, -.50, 400); bp = np.c_[0 * bz, o[1] - (bz - o[2]) * n[2] / n[1], bz]; bk = bp[np.argmin(np.abs(h.headonly(h.hp(bp)) - .030))]; fr.box(h.hp(bk), np.array([.034, .027, .012]) * h.hs, .008, k=.004)   # 뒤통수의 조임쇠
    def strap(p):
        q = h.unh(p); d = np.abs(h.headonly(p) - .026) - .004; y = np.abs((q - o) @ n) * h.hs - .017; r = .009; a = np.hypot(np.maximum(d, 0), np.maximum(y, 0)) + np.minimum(np.maximum(d, y), 0) - r
        w = (q - o) @ (T @ np.array([0, 0, 1])); lim = e['c'][0] + (e['r'][0] + .024) * np.cos(np.radians(e['yaw'] * 1.15)); return np.where(w > -.05, np.maximum(a, (lim - np.abs(q[:, 0])) * h.hs), a)      # 끈은 테 바깥에서 시작한다(알을 뚫고 나오지 않게)
    k = .02; F = lambda p: (lambda a, b: np.minimum(a, b) - (np.clip(k - np.abs(a - b), 0, None) / k) ** 2 * k * .25)(fr(p), strap(p)); return F, ln

def lashes(C, q, e, col='#3a221a'):
    """바깥 눈꼬리의 속눈썹 두 가닥"""
    x, y = e['c'][0], e['c'][1]; rx, ry = e['r'][0], e['r'][1]; m = np.c_[np.abs(q[:, 0]), q[:, 1], q[:, 2]]
    for a, l in ((.42, .036), (.82, .032)): ca, sa = np.cos(a), np.sin(a); C = over(C, lin(col), line(m, [(x + rx * ca * .98, y + ry * sa), (x + rx * ca + l * .8, y + ry * sa + l * .62)], .0042) * (q[:, 2] > .05))
    return C
class Bean(Hero):
    """빈(Bean): 꼬마 동생 강아지. 분홍 수영복, 노란 팔 튜브"""
    name = 'bean'; size = .74; hs = 1.34; lift = .034; fur, light, dark = '#f8d6a0', '#fff6e6', '#e79a4a'; suit, suit2, cap, cap2, gog = '#ff6fa8', '#ffffff', '#ff6fa8', '#ffffff', '#8b5cf0'; iris = '#5b3a1e'; browc = '#c98338'; pink = '#ff8c8c'; pad = '#f29a90'
    eye = dict(c=(.112, 1.005, .222), r=(.068, .086, .048), yaw=16, pitch=-4)
    def wear(s, p): x, y, z = p.T; return (y > .315) & (y < .735) & (np.abs(x) < .150 + .06 * (y < .60)) & (z > -.178) & (np.hypot(x / .080, (y - .755) / .095) > 1)
    def clothes(s, C, p, n, isin):
        x, y, z = p.T; m = s.wear(p) & ~isin('fore', 'hand', 'head'); C = over(C, lin(s.suit), m * 1.); a = np.arctan2(x, z); u, v = a * 5.2, y * 26; dots = np.hypot(((u + .5 * (np.floor(v) % 2)) % 1) - .5, ((v % 1) - .5)); C = over(C, lin(s.suit2), m * ss(.24, .20, dots) * (np.abs(x) < .3)); C = over(C, lin(s.suit), s.skirt(p) * 1.); return over(C, lin(s.suit2), np.maximum(m * ss(.318, .314, y) * 0, s.skirt(p) * ss(.306, .302, y)))
    def skirt(s, p): return (p[:, 1] < .384) & (p[:, 1] > .27) & (s.clay(p) > .010) & (np.abs(p[:, 0]) < .30)
    def f(s, p):
        """허리 아래로 물결치는 짧은 치마를 두른다"""
        d = super().f(p); x, y, z = p.T; t = (.380 - y) / .092; m = (t > -.2) & (t < 1.2) & (np.hypot(x, z) < .34); o = np.full(len(p), 9.)
        if m.any(): q = p[m]; u = np.clip(t[m], 0, 1); a = np.arctan2(q[:, 0], q[:, 2]); g = .006 + .040 * u + .013 * u * np.sin(a * 13); e = np.abs(s.clay(q * [1, 0, 1] + [0, .392, 0] + [0, 1, 0] * (q - q)) - g) - .0065; o[m] = np.maximum(e, np.maximum(q[:, 1] - .380, .288 - q[:, 1]))
        return np.minimum(d, o)
    def capcolor(s, q, n): C = np.repeat(lin(s.cap)[None], len(q), 0); w = lin(s.cap2); C = over(C, w, ss(.002, -.002, np.abs(q[:, 0]) - .030)); return over(C, w, s.logo(q, .62, .46, .165, heart))
    def painthead(s, C, q, n): return lashes(super().painthead(C, q, n), q, s.eye)
class Dad(Hero):
    """아빠: 덩치 큰 강아지. 늘 가라앉는다"""
    name = 'dad'; size = 1.42; hs = .98; fat = 1.42; fur, light, dark = '#d9822b', '#ffe9c9', '#8a4518'; suit, suit2, cap, cap2, gog, lens = '#2f7de1', '#ffd23e', '#ffd23e', '#2f7de1', '#ffd23e', '#bff3ff'; browc = '#5f3010'; pad = '#9c5548'; eye = dict(c=(.108, 1.035, .226), r=(.050, .062, .044), yaw=16, pitch=-4)
    def clothes(s, C, p, n, isin):
        x, y, z = p.T; m = s.wear(p); C = over(C, lin(s.suit), m * 1.); a = np.arctan2(x, z); u, v = a * 2.6, y * 11; fx, fy = ((u + .5 * (np.floor(v) % 2)) % 1) - .5, (v % 1) - .5; r, t = np.hypot(fx, fy), np.arctan2(fy, fx); C = over(C, lin(s.suit2), m * ss(.02, -.02, r - (.20 + .10 * np.cos(5 * t)))); C = over(C, lin('#ff7a3c'), m * ss(.02, -.02, r - .10)); return over(C, lin('#ffffff'), m * (y > .485))
    def wear(s, p): x, y, z = p.T; return (y > .225) & (y < .500) & (np.abs(x) < .30) & (z > -.232)
    def capcolor(s, q, n): C = np.repeat(lin(s.cap)[None], len(q), 0); w = lin(s.cap2); C = over(C, w, ss(.002, -.002, np.abs(q[:, 0]) - .030)); return over(C, w, s.logo(q, .62, .46, .175, star))
class Miso(Hero):
    """미소(Miso): 삼색 고양이, 고를 수 있는 선수"""
    name = 'miso'; mouthy = .935; hs = 1.14; fur, light, dark = '#fff4e6', '#ffffff', '#f08a2c'; suit, suit2, cap, cap2, gog, lens = '#7a4ff0', '#ffd23e', '#ffd23e', '#7a4ff0', '#ff5fa2', '#c9f6ff'; nose = '#f2707f'; iris = '#2f8f5b'; browc = '#7a5a48'; mouth = '#6b3a30'; pad = '#ff9aa6'; furk = {**Hero.furk, 'ear': .42, 'tail': 1.05, 'head': .7}
    eye = dict(c=(.114, 1.02, .226), r=(.066, .080, .046), yaw=18, pitch=-4)
    def head(s):
        s.hell((0, 1.03, 0), (.292, .250, .258))
        for g in (1, -1): s.hell((.145 * g, .945, .065), (.160, .130, .155), k=.10)
        s.hell((0, .920, .215), (.085, .058, .075), k=.06)
        for g in (1, -1): s.hell((.034 * g, .918, .268), (.044, .038, .036), k=.022)
        s.hell((0, .878, .222), (.040, .026, .040), k=.03)
    def earshape(s):
        for g, b in ((1, 'L'), (-1, 'R')): s.hcone((.165 * g, 1.185, -.01), (.195 * g, 1.285, -.012), .096, .062, k=.03, bone='ear' + b, flat=((.15 * g, 0, 1), .50)); s.hcone((.195 * g, 1.285, -.012), (.232 * g, 1.392, -.014), .062, .016, k=.02, bone='ear' + b + '2', flat=((.15 * g, 0, 1), .55))
    def boneover(s): return {'earL': (.165, 1.19, -.01), 'earL2': (.200, 1.29, -.012), 'tail': (0, .44, -.13), 'tail2': (0, .50, -.30), 'tail3': (0, .66, -.40)}
    def tail(s, c): c.cone((0, .44, -.12), (0, .50, -.30), .036, .038, k=.03, bone='tail'); c.cone((0, .50, -.30), (0, .66, -.40), .038, .040, k=.02, bone='tail2'); c.cone((0, .66, -.40), (0, .84, -.36), .040, .036, k=.02, bone='tail3')
    def painthead(s, C, q, n):
        a = lin(s.dark); b = lin('#4a3a38'); C = over(C, a, ellm(q, (.20, 1.17, .06), (.17, .16, .26))); C = over(C, b, ellm(q, (-.23, 1.15, .02), (.15, .15, .24)))
        for g in (1, -1): C = over(C, lin(s.pink), .5 * ellm(q, (.195 * g, .925, .19), (.050, .030, .07), .02))
        return lashes(s.smile(C, q, y=.935, half=.046, up=.022, w=.0045), q, s.eye)
    def earcomb(s, p, g): return np.c_[g * .35, 0 * g + 1, 0 * g]
    def capcolor(s, q, n): C = np.repeat(lin(s.cap)[None], len(q), 0); w = lin(s.cap2); C = over(C, w, ss(.002, -.002, np.abs(q[:, 0]) - .030)); return over(C, w, s.logo(q, .62, .46, .185, fish))
    def paintear(s, C, q, n):
        C = over(C, lin(s.dark), (q[:, 0] > 0) * 1.); C = over(C, lin('#4a3a38'), (q[:, 0] < 0) * 1.); c = np.abs(q[:, 0]); m = ss(.0, -.004, segd(np.c_[c, q[:, 1], 0 * c], (.172, 1.21, 0), (.222, 1.345, 0), .052, .010)) * (n[:, 2] > .35); return over(C, lin('#ffb3b8'), m)
    def paintbody(s, C, p, n, isin):
        x, y, z = p.T; C = over(C, lin(s.dark), isin('tail') * ss(.02, -.02, np.sin(y * 42 + z * 18) - .1)); C = over(C, lin('#4a3a38'), isin('tail') * ss(.735, .745, y)); C = over(C, lin(s.dark), ellm(p, (-.10, .60, -.12), (.12, .13, .10))); C = over(C, lin(s.dark), isin('fore', 'arm') * ss(.004, -.004, np.abs(np.abs(x) - .31) - .045) * (x > 0)); return s.clothes(C, p, n, isin)
    def wear(s, p): x, y, z = p.T; return (y > .315) & (y < .735) & (np.abs(x) < .138 + .07 * ss(.62, .56, y)) & (z > -.178) & (np.hypot(x / .078, (y - .755) / np.where(z > 0, .115, .17)) > 1)
    def clothes(s, C, p, n, isin): x, y, z = p.T; m = s.wear(p) & ~isin('fore', 'hand', 'head'); C = over(C, lin(s.suit), m * 1.); return over(C, lin(s.suit2), m * ss(.003, -.003, np.abs(y - .50 - .25 * np.abs(x)) - .020))
    def nosef(s): c = Clay(); c.ell(s.hp((0, .953, .296)), np.array((.026, .017, .016)) * s.hs, k=0); return c
class Max(Hero):
    """맥스(Max): 너구리, 으스대는 맞수. 줄무늬 꼬리"""
    name = 'max'; mouthy = .930; hs = 1.12; fur, light, dark = '#7f8a9c', '#eef2f7', '#2b3140'; suit, suit2, cap, cap2, gog, lens = '#232838', '#9cf03a', '#232838', '#9cf03a', '#9cf03a', '#ffb03a'; iris = '#c98a12'; nose = '#1b1d26'; browc = '#1f2430'; mouth = '#2b2530'; pad = '#4a4250'; furk = {**Hero.furk, 'ear': .5, 'tail': 1.6}
    eye = dict(c=(.112, 1.02, .222), r=(.060, .070, .046), yaw=16, pitch=-4)
    def head(s):
        s.hell((0, 1.03, 0), (.288, .248, .258))
        for g in (1, -1): s.hell((.150 * g, .950, .060), (.165, .128, .150), k=.10); s.hcone((.20 * g, .945, .05), (.345 * g, .905, .01), .075, .018, k=.05)
        s.hell((0, .915, .215), (.100, .072, .130), k=.075)
        for g in (1, -1): s.hell((.036 * g, .908, .292), (.048, .042, .050), k=.025)
        s.hell((0, .870, .235), (.044, .030, .060), k=.03)
    def earshape(s):
        for g, b in ((1, 'L'), (-1, 'R')): s.hcone((.175 * g, 1.185, -.01), (.205 * g, 1.265, -.012), .088, .070, k=.03, bone='ear' + b, flat=((.15 * g, 0, 1), .48)); s.hcone((.205 * g, 1.265, -.012), (.228 * g, 1.325, -.014), .070, .040, k=.02, bone='ear' + b + '2', flat=((.15 * g, 0, 1), .52))
    def boneover(s): return {'earL': (.175, 1.19, -.01), 'earL2': (.205, 1.27, -.012), 'tail2': (0, .50, -.30), 'tail3': (0, .62, -.42)}
    def tail(s, c): c.cone((0, .44, -.12), (0, .50, -.30), .060, .098, k=.04, bone='tail'); c.cone((0, .50, -.30), (0, .64, -.42), .098, .104, k=.03, bone='tail2'); c.cone((0, .64, -.42), (0, .86, -.42), .104, .030, k=.03, bone='tail3')
    box = ((-.66, -.03, -.60), (.66, 1.62, .52))
    def painthead(s, C, q, n):
        L, D = lin(s.light), lin(s.dark); x = np.abs(q[:, 0]); m = q.copy(); m[:, 0] = x; C = over(C, L, ellm(m, (.13, .985, .20), (.225, .125, .24))); C = over(C, D, ellm(m, (.135, .985, .22), (.150, .078, .22))); C = over(C, L, ellm(q, (0, .880, .28), (.125, .088, .20))); C = over(C, D, ss(.002, -.002, segd(q, (0, .99, .30), (0, 1.20, .22), .024, .010))); return s.smile(C, q, y=.930, half=.056, up=.030, w=.005)
    def paintear(s, C, q, n): c = np.abs(q[:, 0]); C = over(C, lin(s.light), ss(.0, .006, segd(np.c_[c, q[:, 1], 0 * c], (.178, 1.20, 0), (.218, 1.295, 0), .066, .040))); return over(C, lin(s.dark), ss(.0, -.004, segd(np.c_[c, q[:, 1], 0 * c], (.178, 1.21, 0), (.214, 1.285, 0), .050, .030)) * (n[:, 2] > .3))
    def paintbody(s, C, p, n, isin):
        x, y, z = p.T; t = (y - .44) * 1.0 - (z + .12) * .75; C = over(C, lin(s.dark), isin('tail') * ss(.12, -.12, np.sin(t * 26 + .6))); C = over(C, lin(s.dark), ss(.385, .389, np.abs(x)) * isin('fore', 'hand')); C = over(C, lin(s.dark), ss(.130, .126, y) * isin('shin', 'foot')); C = over(C, lin(s.light), ellm(p, (0, .60, .16), (.10, .14, .10))); return s.clothes(C, p, n, isin)
    def capcolor(s, q, n):
        C = np.repeat(lin(s.cap)[None], len(q), 0); z, y, x = q[:, 2], q[:, 1], np.abs(q[:, 0]); C = over(C, lin(s.cap2), ss(.002, -.002, np.abs(x - .115 - .03 * np.sin(z * 22)) - .016)); return over(C, lin(s.cap2), s.logo(q, .0, .30, .12, bolt))
    def earcomb(s, p, g): return np.c_[g * .35, 0 * g + 1, 0 * g]
    def tailcomb(s, p): return np.c_[p[:, 0] * 2, np.where(p[:, 1] < .56, .35, .95), np.where(p[:, 1] < .56, -.94, -.10)]
    def clothes(s, C, p, n, isin):
        x, y, z = p.T; m = s.wear(p); a = np.arctan2(x, z); L = lin(s.suit2); C = over(C, lin(s.suit), m * 1.); w = np.abs(((np.arctan2(np.abs(x) - .088, z) * 7 / np.pi / 2) % 1) - .5) * .05; C = over(C, L, m * ss(.0015, -.0015, np.abs(y - .282 - w) - .0075))   # 밑단의 지그재그
        for g in (1, -1): b = bolt((a * .17 - g * 1.62 * .17) / .052 * g, (y - .385) / .070); C = over(C, L, m * ss(1.04, .96, b))   # 양옆의 번개
        b = bolt((np.where(a > 0, a, a + 2 * np.pi) - np.pi) * .17 / .046, (y - .39) / .062); C = over(C, L, m * ss(1.04, .96, b)); return over(C, L, m * (y > .482))
class Ollie(Hero):
    """올리 코치(Coach Ollie): 수달 선생님. 호루라기와 빨간 모자"""
    name = 'ollie'; mouthy = .940; size = 1.22; hs = 1.0; fat = 1.08; fur, light, dark = '#9a6236', '#f3dcb6', '#6d3f1d'; suit, suit2, cap, cap2, gog = '#e8402f', '#ffffff', '#e8402f', '#ffffff', '#ffffff'; iris = '#3a2415'; nose = '#2a1a18'; browc = '#5a3216'; pad = '#6a4636'; furk = {**Hero.furk, 'head': .55, 'neck': .55, 'ear': .35, 'chest': .5, 'hips': .5, 'arm': .45, 'fore': .4, 'tail': .6}; eye = dict(c=(.104, 1.035, .215), r=(.050, .062, .042), yaw=17, pitch=-4)
    def head(s):
        s.hell((0, 1.03, 0), (.270, .235, .250))
        for g in (1, -1): s.hell((.130 * g, .950, .070), (.165, .125, .155), k=.10)
        s.hell((0, .928, .205), (.140, .086, .115), k=.07)
        for g in (1, -1): s.hell((.058 * g, .918, .262), (.078, .060, .062), k=.03)
        s.hell((0, .864, .210), (.060, .036, .060), k=.035)
    def earshape(s):
        for g, b in ((1, 'L'), (-1, 'R')): s.hcone((.225 * g, 1.145, -.02), (.262 * g, 1.170, -.02), .048, .046, k=.025, bone='ear' + b, flat=((.3 * g, 0, 1), .55))
    def boneover(s): return {'earL': (.225, 1.145, -.02), 'earL2': (.262, 1.17, -.02), 'tail': (0, .42, -.14), 'tail2': (0, .30, -.32), 'tail3': (0, .16, -.46)}
    def tail(s, c): c.cone((0, .42, -.10), (0, .30, -.32), .100, .078, k=.06, bone='tail', flat=((0, 1, .6), .75)); c.cone((0, .30, -.32), (0, .16, -.47), .078, .058, k=.03, bone='tail2', flat=((0, 1, .8), .72)); c.cone((0, .16, -.47), (0, .09, -.66), .058, .026, k=.03, bone='tail3', flat=((0, 1, .4), .72))
    box = ((-.66, -.03, -.74), (.66, 1.62, .52))
    def painthead(s, C, q, n): L = lin(s.light); C = over(C, L, ellm(q, (0, .880, .20), (.235, .115, .26))); return s.smile(C, q, y=.940, half=.074, up=.034, w=.0055)
    def paintear(s, C, q, n): return over(C, lin(s.dark), (n[:, 2] > .45) * 1.)
    def earcomb(s, p, g): return np.c_[g, 0 * g + .4, 0 * g]
    def tailcomb(s, p): return np.c_[0 * p[:, 0], 0 * p[:, 0] - .5, 0 * p[:, 0] - .86]
    def clothes(s, C, p, n, isin):
        x, y, z = p.T; m = s.wear(p); W = lin(s.suit2); C = over(C, lin(s.suit), m * 1.); C = over(C, W, m * ss(.002, -.002, np.abs(np.abs(z - .004) - .019) - .0085) * (np.abs(x) > .10)); return over(C, W, m * ((y > .482) | (y < .262)))
    def capcolor(s, q, n): C = np.repeat(lin(s.cap)[None], len(q), 0); w = lin(s.cap2); C = over(C, w, ss(.002, -.002, np.abs(np.abs(q[:, 0]) - .046) - .010)); return over(C, w, s.logo(q, .0, .30, .10, star))
    def paintbody(s, C, p, n, isin): x, y, z = p.T; L = lin(s.light); C = over(C, L, ellm(p, (0, .56, .17), (.125, .26, .12)) * ~isin('arm', 'fore', 'hand', 'head')); C = over(C, lin(s.dark), ss(.43, .46, np.abs(x)) * isin('fore', 'hand')); C = over(C, lin(s.dark), ss(.10, .07, y) * isin('shin', 'foot')); return s.clothes(C, p, n, isin)
class Flap(Hero):
    """플랩 심판(Mr. Flap): 펭귄. 줄무늬 조끼, 노란·빨간 카드"""
    name = 'flap'; pad = None; furcap = 0.; furk = dict(head=.42, neck=.42, chest=.40, hips=.40, arm=.22, fore=.18, hand=.12, leg=.2, shin=.0, foot=.0, tail=.3); size = 1.0; hs = 1.06; fur, light, dark = '#22304f', '#ffffff', '#ff9d1e'; suit, suit2, cap, cap2 = '#ffffff', '#1c2233', '#1c2233', '#ffffff'; iris = '#2a1c14'; nose = '#ff9d1e'; browc = '#ffcf3a'; eye = dict(c=(.098, 1.035, .226), r=(.050, .064, .042), yaw=15, pitch=-4)
    def head(s): s.hell((0, 1.02, 0), (.272, .255, .255)); s.hell((0, .93, .03), (.255, .20, .23), k=.10)
    def body(s, c): c.ell((0, .60, .0), (.235, .24, .205), k=.10, bone='chest'); c.ell((0, .40, .015), (.268, .27, .235), k=.12, bone='hips'); c.cone((0, .66, 0), (0, .86, 0), .20, .20, k=.08, bone='neck')
    def arm(s, c, g, b): F = ((0, .15, 1), .36); c.cone((.18 * g, .665, 0), (.31 * g, .665, 0), .080, .084, k=.04, bone='arm' + b, flat=F); c.cone((.31 * g, .665, 0), (.44 * g, .662, 0), .084, .074, k=.02, bone='fore' + b, flat=F); c.cone((.44 * g, .662, 0), (.55 * g, .655, 0), .074, .034, k=.02, bone='hand' + b, flat=F)
    def leg(s, c, g, b):
        c.cone((.115 * g, .22, .01), (.120 * g, .12, .02), .085, .060, k=.05, bone='leg' + b); c.cone((.120 * g, .12, .02), (.122 * g, .07, .03), .055, .045, k=.02, bone='shin' + b)
        for x in (-.055, 0, .055): c.cone(((.125 + x * .4) * g, .040, .03), ((.125 + x * 1.15) * g, .030, .175 - abs(x) * .5), .036, .032, k=.03, bone='foot' + b, flat=((0, 1, 0), .7))
    def earshape(s): pass
    def tail(s, c): c.cone((0, .24, -.18), (0, .17, -.31), .075, .025, k=.05, bone='tail', flat=((0, 1, -.4), .6))
    def boneover(s): return {'legL': (.115, .22, 0), 'shinL': (.12, .12, .02), 'footL': (.122, .07, .03), 'armL': (.19, .668, 0), 'foreL': (.31, .665, 0), 'tail': (0, .24, -.18), 'tail2': (0, .20, -.25), 'tail3': (0, .17, -.30)}
    def painthead(s, C, q, n): x = q.copy(); x[:, 0] = np.abs(x[:, 0]); L = lin(s.light); C = over(C, L, np.maximum(ellm(x, (.095, 1.02, .22), (.115, .135, .17)), ellm(q, (0, .91, .22), (.175, .12, .2)))); return over(C, lin('#ff9fa0'), .5 * ellm(x, (.17, .945, .20), (.040, .026, .06), .016))
    def paintbody(s, C, p, n, isin): x, y, z = p.T; C = over(C, lin(s.light), ellm(p, (0, .42, .2), (.205, .33, .2)) * ~isin('arm', 'fore', 'hand')); C = over(C, lin(s.dark), isin('foot') * 1.); C = over(C, lin(s.dark), isin('shin') * (y < .11)); return s.clothes(C, p, n, isin)
    def wear(s, p): x, y, z = p.T; return (y > .40) & (y < .725) & (np.abs(x) < .262)
    def clothes(s, C, p, n, isin): x, y, z = p.T; m = s.wear(p) & ~isin('fore', 'hand', 'head'); a = np.arctan2(x, z); C = over(C, lin(s.suit), m * 1.); C = over(C, lin(s.suit2), m * ss(.12, -.12, np.sin(a * 11 + .0) - .05)); return over(C, lin(s.suit2), m * ((y < .415)))
    def headonly(s, p): c = Clay(); c.ell(s.hp((0, 1.02, 0)), np.array((.272, .255, .255)) * s.hs, bone='h'); return c(p)
    def nosef(s): c = Clay(); c.cone(s.hp((0, .962, .215)), s.hp((0, .938, .392)), .078 * s.hs, .013 * s.hs, k=0, flat=((0, 1, .14), .62)); c.cone(s.hp((0, .915, .220)), s.hp((0, .908, .330)), .054 * s.hs, .012 * s.hs, k=.004, flat=((0, 1, .05), .50)); return c   # 위 부리와 아래 부리
CAST = dict(pip=Hero, bean=Bean, dad=Dad, miso=Miso, max=Max, ollie=Ollie, flap=Flap)
