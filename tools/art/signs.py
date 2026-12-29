# 간판·포스터 그림판: 물가 풍경 속의 영어. assets/tex/signs.webp 와 자리표 signs.json 을 만든다(뒤에 덧붙이기만 할 것 — 자리가 바뀌면 배경을 다시 구워야 한다)
import os, sys, json, math, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); PIC = os.path.join(HERE, '../../assets/pic/'); FD = os.environ.get('SPLASH_FONTS', 'fonts'); W, H, Q = 2048, 1536, 2
F = {}
def font(n, s):
    if (n, s) not in F: F[n, s] = ImageFont.truetype(f'{FD}/{n}.ttf', s); n == 'Baloo2' and F[n, s].set_variation_by_axes([800])
    return F[n, s]
LI, BA, CH = 'LilitaOne-Regular', 'Baloo2', 'Sniglet-ExtraBold'
ICON = dict(goggles='1f97d', shower='1f6bf', leg='1f9b5', duck='1f986', book='1f4d6', cake='1f370', ice='1f366', hotdog='1f32d', juice='1f9c3', pizza='1f355', orange='1f353', popcorn='1f33d', noodle='1f35c', donut='1f369', camera='1f4f7', balloon='1f388', fish='1f420', medal='1f3c5', cup='1f3c6', star='2b50', ring='1f6df', sun='2600-fe0f', palm='1f334', tea='1f375', gift='1f381', bread='1f35e', apple='1f34e', shell='1fab8', bird='1f426', snail='1f40c', box='1f4e6', bubbles='1fae7', ball='26bd', wave='1f30a', map='1f5fa-fe0f', cookie='1f36a', burger='1f354', bell='1f514', cap='1f9e2', sunglasses='1f576-fe0f', trophy='1f3c6', fries='1f35f', banana='1f34c', peach='1f351', grapes='1f347')
def flower_pic(s=512):
    im = Image.new('RGBA', (s, s), (0, 0, 0, 0)); c = s / 2
    for i in range(8):
        p = Image.new('RGBA', (s, s), (0, 0, 0, 0)); d = ImageDraw.Draw(p); d.ellipse((c - s * .13, c - s * .47, c + s * .13, c - s * .06), fill='#ff5f9e'); d.ellipse((c - s * .085, c - s * .44, c + s * .055, c - s * .16), fill='#ff9cc6'); im.alpha_composite(p.rotate(i * 45, resample=Image.BICUBIC))
    d = ImageDraw.Draw(im); d.ellipse((c - s * .17, c - s * .17, c + s * .17, c + s * .17), fill='#ffb400'); d.ellipse((c - s * .13, c - s * .14, c + s * .09, c + s * .06), fill='#ffd94a'); return im
def icon(im, n, x, y, s):
    if n == 'flower': p = flower_pic().resize((int(s), int(s)), Image.LANCZOS); im.alpha_composite(p, (int(x - s / 2), int(y - s / 2))); return
    p = Image.open(f'{PIC}{ICON[n]}.webp').convert('RGBA').resize((int(s), int(s)), Image.LANCZOS); im.alpha_composite(p, (int(x - s / 2), int(y - s / 2)))
def fit(t, fn, w, h):
    s = int(h)
    while s > 8 and (font(fn, s).getlength(t) > w): s -= 2
    return s
def put(im, t, x, y, s, fn=LI, fill='#fff', edge=None, ew=0, shadow=None, sh=4):
    d = ImageDraw.Draw(im); f = font(fn, s)
    if shadow: d.text((x, y + sh), t, font=f, fill=shadow, anchor='mm', stroke_width=ew, stroke_fill=shadow)
    d.text((x, y), t, font=f, fill=fill, anchor='mm', stroke_width=ew, stroke_fill=edge)
def panel(w, h, c, e, r=.22, b=.05):
    """테두리가 있는 법랑 간판"""
    im = Image.new('RGBA', (w, h), e); d = ImageDraw.Draw(im); m = int(min(w, h) * b) + 4; rr = int(min(w, h) * r); d.rounded_rectangle((m, m, w - m, h - m), rr, fill=c); g = Image.new('L', (w, h), 0); ImageDraw.Draw(g).rounded_rectangle((m, m, w - m, int(h * .52)), rr, fill=34); im.paste(Image.new('RGBA', (w, h), '#ffffff'), (0, 0), g); ImageDraw.Draw(im).rounded_rectangle((m, m, w - m, h - m), rr, outline='#ffffff', width=max(3, m // 2)); return im
def wood(w, h, c=(196, 132, 74), n=3, seed=1):
    g = np.random.default_rng(seed); a = np.zeros((h, w, 3), float) + c; y = np.arange(h)[:, None]; x = np.arange(w)[None]
    for i in range(n):
        s = slice(h * i // n, h * (i + 1) // n); k = g.uniform(.88, 1.08); a[s] *= k; ph = g.uniform(0, 9, 6); gr = sum(np.sin((y[s] / h * 60 * n + 5 * np.sin(x / w * (3 + j) + ph[j])) * (.6 + .35 * j)) for j in range(4)) / 4; a[s] *= (1 + .06 * gr)[..., None]; a[s.start:s.start + 5] *= .55; a[s.start + 5:s.start + 11] *= 1.16
        for q in (.03, .97): ImageDraw.Draw
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert('RGBA'); d = ImageDraw.Draw(im)
    for i in range(n):
        for q in (.03, .97): cx, cy = int(w * q), int(h * (i + .5) / n); r = max(4, h // (n * 11)); d.ellipse((cx - r, cy - r, cx + r, cy + r), fill='#5a3a20'); d.ellipse((cx - r * .5, cy - r * .7, cx + r * .2, cy), fill='#c9a27a')
    return im
def enamel(t, c, e, w=512, h=128, ic=None, fill='#ffffff', edge=None, fn=LI, sub=None):
    w, h = w * Q, h * Q; im = panel(w, h, c, e); x0 = h * .92 if ic else h * .22; tw = w - x0 - h * .24; s = fit(t, fn, tw, h * (.62 if not sub else .46)); cx = x0 + tw / 2; put(im, t, cx, h * (.49 if not sub else .38), s, fn, fill, edge or e, max(3, s // 14), e, s // 12)
    if sub: put(im, sub, cx, h * .75, fit(sub, BA, tw, h * .26), BA, fill)
    if ic: icon(im, ic, h * .52, h * .5, h * .74)
    return im
def plank(t, w=512, h=128, ic=None, n=2, fill='#fff6df', c=(196, 132, 74), seed=1):
    w, h = w * Q, h * Q; im = wood(w, h, c, n, seed); x0 = h * .95 if ic else h * .2; tw = w - x0 - h * .25; s = fit(t, LI, tw, h * .60); put(im, t, x0 + tw / 2, h * .49, s, LI, fill, '#6b4020', max(4, s // 11), '#4a2a12', s // 14)
    if ic: icon(im, ic, h * .52, h * .5, h * .76)
    return im
def poster(L, c, e, w=192, h=256, ic=None, fill='#ffffff', bg2=None, ih=.52):
    """세로 포스터: 위에 그림, 아래에 글"""
    w, h = w * Q, h * Q; im = panel(w, h, c, e, .08, .03); d = ImageDraw.Draw(im); m = w * .07
    if bg2: d.rounded_rectangle((m, m, w - m, h * (ih + .06)), w * .06, fill=bg2); [d.polygon([(w / 2, h * ih * .55), (w / 2 + w * math.cos(a), h * ih * .55 + w * math.sin(a)), (w / 2 + w * math.cos(a + .2), h * ih * .55 + w * math.sin(a + .2))], fill=None) for a in ()]
    if ic: icon(im, ic, w / 2, h * (ih * .5 + .05), min(w * .78, h * ih * .92))
    y = h * (ih + .10 if ic else .16); room = h * .94 - y; k = room / len(L)
    for i, t in enumerate(L): s = fit(t, LI if len(t) < 12 else BA, w * .84, k * .92); put(im, t, w / 2, y + k * (i + .45), s, LI if len(t) < 12 else BA, fill, e, max(2, s // 16), e, s // 14)
    return im
def chalk(title, L, w=192, h=256):
    w, h = w * Q, h * Q; im = wood(w, h, (186, 120, 66), 1, 7); d = ImageDraw.Draw(im); m = int(w * .07); d.rounded_rectangle((m, m, w - m, h - m), 14, fill='#2c4a44'); g = np.random.default_rng(3); n = Image.fromarray((g.random((h // 8, w // 8)) * 22).astype(np.uint8)).resize((w, h), Image.BICUBIC); im.paste(Image.new('RGBA', (w, h), '#ffffff'), (0, 0), Image.fromarray(np.where(np.asarray(im.convert('L')) < 90, np.asarray(n), 0).astype(np.uint8))); put(im, title, w / 2, h * .17, fit(title, CH, w * .74, h * .15), CH, '#ffe27a'); d.line((w * .2, h * .27, w * .8, h * .27), fill='#ffe27a', width=5); k = h * .62 / len(L)
    for i, t in enumerate(L):
        y = h * .31 + k * (i + .5)
        if '|' in t: a, b = t.split('|'); s = min(fit(a, CH, w * .5, k * .74), int(k * .74)); d.text((w * .15, y), a, font=font(CH, s), fill='#f4fff8', anchor='lm'); d.text((w * .85, y), b, font=font(CH, s), fill='#9ff0d0', anchor='rm')
        else: put(im, t, w / 2, y, fit(t, CH, w * .74, k * .74), CH, ['#f4fff8', '#ffc6d8', '#9ff0d0'][i % 3])
    return im
def neon(t, c, w=512, h=128, bg='#1a1440', ic=None):
    w, h = w * Q, h * Q; im = Image.new('RGBA', (w, h), bg); g = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(g); x0 = h * .92 if ic else h * .2; tw = w - x0 - h * .24; s = fit(t, LI, tw, h * .58); d.rounded_rectangle((h * .08, h * .08, w - h * .08, h * .92), h * .2, outline=c, width=int(h * .035)); d.text((x0 + tw / 2, h * .49), t, font=font(LI, s), fill=c, anchor='mm', stroke_width=5, stroke_fill=c)
    for r in (h * .09, h * .035): im.alpha_composite(g.filter(ImageFilter.GaussianBlur(r)))
    im.alpha_composite(g); d = ImageDraw.Draw(im); d.text((x0 + tw / 2, h * .49), t, font=font(LI, s), fill='#fffdf4', anchor='mm'); d.rounded_rectangle((h * .08, h * .08, w - h * .08, h * .92), h * .2, outline='#fffdf4', width=3)
    if ic: icon(im, ic, h * .52, h * .5, h * .66)
    return im
def banner(t, a, b, w=512, h=96, fill='#fff', ic=None):
    w, h = w * Q, h * Q; im = Image.new('RGBA', (w, h), a); d = ImageDraw.Draw(im)
    for i in range(-2, 14): x = i * h * .9; d.polygon([(x, h), (x + h * .45, h), (x + h * .9, 0), (x + h * .45, 0)], fill=b)
    d.rounded_rectangle((h * .9 if ic else h * .3, h * .12, w - h * .3, h * .88), h * .3, fill=a); x0 = h * 1.0 if ic else h * .4; tw = w - x0 - h * .45; s = fit(t, LI, tw, h * .66); put(im, t, x0 + tw / 2, h * .48, s, LI, fill, '#17325c', max(4, s // 11), '#17325c', s // 14)
    if ic: icon(im, ic, h * .55, h * .5, h * .86)
    return im
def screen(L, w=512, h=288):
    """전광판"""
    w, h = w * Q, h * Q; im = Image.new('RGBA', (w, h), '#0b1236'); d = ImageDraw.Draw(im); d.rectangle((0, 0, w, h * .24), fill='#1f3fb8'); put(im, L[0], w / 2, h * .115, fit(L[0], LI, w * .9, h * .18), LI, '#ffe04a', '#0b1236', 6); k = h * .72 / (len(L) - 1)
    for i, t in enumerate(L[1:]):
        y = h * .26 + k * (i + .5); a, n, tm = t.split('|'); d.rounded_rectangle((w * .03, y - k * .42, w * .97, y + k * .42), k * .2, fill=['#24307a', '#1b2766'][i % 2]); d.ellipse((w * .05, y - k * .32, w * .05 + k * .64, y + k * .32), fill=['#ffc21a', '#d5e0ee', '#e08a4a', '#5a78c8'][i]); put(im, a, w * .05 + k * .32, y, int(k * .5), LI, '#17325c'); d.text((w * .20, y), n, font=font(LI, int(k * .62)), fill='#ffffff', anchor='lm'); d.text((w * .94, y), tm, font=font(LI, int(k * .56)), fill='#7ff0e0', anchor='rm')
    return im
def arrows(L, w=192, h=256):
    """갈림길 표지판(투명 없이 나무 바탕)"""
    w, h = w * Q, h * Q; im = Image.new('RGBA', (w, h), '#6b4020'); k = h / len(L)
    for i, (t, g, c) in enumerate(L): p = plank(t, w // Q, int(k / Q * .92), None, 1, '#fff6df', c, i + 3); im.alpha_composite(p.resize((w, int(k * .92))), (0, int(k * (i + .04))))
    return im
def depth(t): im = panel(128 * Q, 64 * Q, '#1f6fd6', '#0c3a86', .2, .06); put(im, t, 64 * Q, 31 * Q, 44 * Q, LI, '#fff'); return im
T_, N_, O_, R_, Y_, G_, P_, V_, S_, B_ = ('#12b8ae', '#0a6f74'), ('#2458c8', '#122c74'), ('#ff8a1a', '#a44600'), ('#f5473c', '#8f1410'), ('#ffc61f', '#a86c00'), ('#45b84a', '#1c6a2c'), ('#ff6fa6', '#a02360'), ('#8a57f0', '#43209a'), ('#35b6f2', '#0f5c9c'), ('#7a4a2b', '#3c2010')
SIGNS = [('school', lambda: enamel('SPLASH SCHOOL', *T_, 768, 144)), ('welcome', lambda: banner('WELCOME!', '#ff5a4f', '#ffc21a', 512, 96, ic='sun')), ('lockers', lambda: enamel('LOCKERS', *N_, 384, 112, 'cap')), ('norun', lambda: poster(['NO', 'RUNNING!'], *R_, ic='leg', bg2='#ffe9c9')), ('shower', lambda: poster(['Shower', 'first!'], *S_, ic='shower', bg2='#dff6ff')), ('swim10', lambda: poster(['SWIM CLASS', 'starts at 10:00'], *T_, ic='goggles', bg2='#fff2c4')), ('lost', lambda: enamel('LOST & FOUND', *O_, 448, 112, 'duck')), ('lesson', lambda: chalk("Today's lesson", ['Kick your legs.', 'Reach forward.', 'Breathe!'])),
  ('cafe', lambda: enamel('CAFE', *B_, 320, 128, 'cake', '#ffe9c9')), ('flowers', lambda: enamel('FLOWERS', *G_, 448, 112, 'flower')), ('bakery', lambda: enamel('BAKERY', *O_, 448, 112, 'bread')), ('balloons', lambda: enamel('BALLOONS', *P_, 448, 112, 'balloon')), ('photo', lambda: poster(['PHOTO SPOT', 'Say cheese!'], *V_, ic='camera', bg2='#fff2c4')), ('open', lambda: enamel('OPEN', *G_, 224, 96)), ('toys', lambda: enamel('TOY SHOP', *R_, 448, 112, 'ball')), ('books', lambda: enamel('BOOKS', *N_, 384, 112, 'book')),
  ('ice', lambda: enamel('ICE CREAM', *P_, 512, 128, 'ice')), ('hotdog', lambda: enamel('HOT DOGS', *R_, 512, 128, 'hotdog')), ('juice', lambda: enamel('FRESH JUICE', *G_, 512, 128, 'juice')), ('pizza', lambda: enamel('PIZZA', *O_, 448, 128, 'pizza')), ('menu', lambda: chalk('MENU', ['pizza|$4', 'soup|$3', 'juice|$2', 'donut|$1'])), ('fruit', lambda: enamel('FRUIT', *T_, 384, 112, 'orange')), ('donuts', lambda: enamel('DONUTS', *V_, 448, 128, 'donut')), ('noodles', lambda: enamel('NOODLES', *B_, 448, 128, 'noodle', '#ffe9c9')),
  ('windmill', lambda: plank('WINDMILL HILL', 576, 112)), ('kites', lambda: plank('KITES', 320, 112, 'star', c=(120, 170, 200))), ('wind', lambda: poster(['STRONG WIND', 'Hold your hat!'], *S_, ic='cap', bg2='#fff2c4')), ('picnic', lambda: plank('PICNIC AREA', 448, 112, 'apple')), ('zone', lambda: enamel('SPLASH ZONE', *S_, 576, 128, 'wave')), ('bigslide', lambda: enamel('BIG SLIDE', *Y_, 512, 128, 'ring')), ('onetime', lambda: poster(['ONE PERSON', 'at a time'], *P_, ic='ring', bg2='#dff6ff')), ('lazy', lambda: enamel('LAZY RIVER', *T_, 512, 112, 'duck')),
  ('surf', lambda: plank('SURF SHOP', 512, 128, 'wave', c=(90, 170, 180))), ('beachway', lambda: plank('TO THE BEACH', 448, 96, None, 1)), ('guard', lambda: enamel('LIFEGUARD', *R_, 448, 112, 'ring')), ('boats', lambda: plank('BOAT RIDES', 448, 112, 'wave')), ('sunset', lambda: poster(['SUNSET', 'at 7:30'], *O_, ic='palm', bg2='#ffd0a0')), ('maze', lambda: plank('THE MAZE', 448, 128, 'map', c=(110, 150, 70))), ('treehouse', lambda: plank('TREE HOUSE', 448, 112)), ('shh', lambda: poster(['Shh! Birds', 'are sleeping.'], *G_, ic='bird', bg2='#e8ffd0')),
  ('ways', lambda: arrows([('THIS WAY', 1, (210, 140, 80)), ('THAT WAY', -1, (120, 170, 90)), ('NO WAY!', 1, (200, 90, 70))])), ('aquarium', lambda: neon('AQUARIUM', '#35d6ff', 576, 128, '#071c44', 'fish')), ('turtle', lambda: poster(['SEA TURTLE', 'I can live for', '100 years!'], *G_, ih=.0)), ('octopus', lambda: poster(['OCTOPUS', 'I have', 'eight arms!'], *V_, ih=.0)), ('jelly', lambda: poster(['JELLYFISH', 'I have', 'no bones!'], *P_, ih=.0)), ('whale', lambda: poster(['BLUE WHALE', 'I am the', 'biggest animal!'], *N_, ih=.0)), ('lantern', lambda: neon('LANTERN NIGHT', '#ffb84a', 576, 112, '#2a1240')), ('wish', lambda: poster(['MAKE', 'A WISH'], *V_, ic='star', bg2='#2a1a5c')),
  ('market', lambda: neon('NIGHT MARKET', '#ff6fb0', 576, 128, '#1a1040')), ('tea', lambda: neon('TEA', '#7dffb0', 256, 112, '#10283a', 'tea')), ('games', lambda: neon('GAMES', '#58d4ff', 384, 112, '#141a50', 'gift')), ('cup', lambda: enamel('SCHOOL CUP', *N_, 640, 144, 'cup', '#ffe04a')), ('gogo', lambda: banner('GO! GO! GO!', '#2f6fe8', '#58b4ff', 512, 96)), ('cando', lambda: banner('YOU CAN DO IT!', '#12b8ae', '#4fe0c8', 512, 96)), ('finish', lambda: banner('FINISH', '#17325c', '#ffffff', 512, 96)), ('start', lambda: banner('START', '#2fae48', '#8fe06a', 512, 96)),
  ('board', lambda: screen(['SCHOOL CUP', '1|MAX|0:41', '2|PIP|0:42', '3|MISO|0:44'])), ('ad1', lambda: banner("PIP'S SNACKS", '#ff8a1a', '#ffb14a', 384, 80, ic='cookie')), ('ad2', lambda: banner("BEAN'S TOYS", '#ff6fa6', '#ff9cc4', 384, 80, ic='duck')), ('ad3', lambda: banner('MISO CAFE', '#8a57f0', '#ac86ff', 384, 80, ic='fish')), ('ad4', lambda: banner("DAD'S GRILL", '#45b84a', '#74d46a', 384, 80, ic='burger')), ('d1', lambda: depth('1.0 m')), ('d2', lambda: depth('1.5 m')), ('d3', lambda: depth('2.0 m')), ('hello', lambda: banner('HELLO, SWIMMERS!', '#35b6f2', '#8fdcff', 576, 96)), ('milk', lambda: plank('FRESH MILK', 384, 96, None, 1, c=(150, 180, 210))), ('camp', lambda: plank('CAMPFIRE', 384, 96, None, 1)), ('info', lambda: poster(['INFORMATION', 'How can I', 'help you?'], *N_, ih=.0)), ('quiet', lambda: poster(['Please do not', 'feed the fish.'], *S_, ic='fish', bg2='#dff6ff')), ('team', lambda: enamel('TEAM SPLASH', *R_, 448, 112, 'medal')), ('fries', lambda: enamel('FRIES', *Y_, 384, 128, 'fries')), ('burgers', lambda: enamel('BURGERS', *N_, 448, 128, 'burger'))]
if __name__ == '__main__':
    A = Image.new('RGB', (W, H), '#888'); R = {}; x = y = row = 0; L = [(n, f()) for n, f in SIGNS]
    sh = []                                                    # 칸: [위, 높이, 채운 너비]
    for n, im in sorted(L, key=lambda q: -q[1].size[1]):
        w, h = int(im.size[0] // Q * .84) // 4 * 4, int(im.size[1] // Q * .84) // 4 * 4; q = next((q for q in sh if q[1] >= h and q[2] + w + 4 <= W), None)
        if not q: q = [sum(e[1] + 6 for e in sh), h, 0]; sh.append(q)
        y, x = q[0], q[2]; s = im.convert('RGB').resize((w, h), Image.LANCZOS); A.paste(s.resize((w + 4, h + 4)), (x, y)); A.paste(s, (x + 2, y + 2)); R[n] = [round((x + 2.5) / W, 5), round((y + 2.5) / H, 5), round((x + 1.5 + w) / W, 5), round((y + 1.5 + h) / H, 5), round(w / h, 3)]; q[2] += w + 6
    y, row = sh[-1][:2]
    print('높이', y + row, '/', H, len(R)); A.save(os.path.join(HERE, '../../assets/tex/signs.webp'), quality=88, method=6); json.dump(R, open(os.path.join(HERE, 'signs.json'), 'w'), separators=(',', ':')); print(os.path.getsize(os.path.join(HERE, '../../assets/tex/signs.webp')) // 1024, 'KB')
