# 앱 아이콘: 게임과 같은 빛으로 찍은 핍(검은 바탕·흰 바탕 두 장)을 물보라 앞에 세운다
# python icon.py 사진폴더 이름 나올폴더   → icon-192.png, icon-512.png, icon-maskable-512.png
import sys, math, os, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
D, N, O = sys.argv[1:4]; R = 1024
a, b = [np.asarray(Image.open(f'{D}/{N}_{k}.png').convert('RGB')).astype(float) / 255 for k in (0, 1)]; al = np.clip(1 - (b - a).mean(2), 0, 1); al = np.clip((al - .09) / .86, 0, 1); rgb = np.clip(a / np.maximum(al[..., None], .02), 0, 1); PIP = Image.fromarray((np.dstack([rgb, al]) * 255 + .5).astype(np.uint8), 'RGBA')
def mix(c1, c2, t): return tuple(int(x + (y - x) * t) for x, y in zip(c1, c2))
def back():
    y, x = np.mgrid[0:R, 0:R] / R; r = np.hypot(x - .5, (y - .40) * .95); t = np.clip(r / .78, 0, 1)[..., None] ** .85; c = np.array([134, 232, 255]) * (1 - t) + np.array([14, 116, 214]) * t; an = np.arctan2(y - .42, x - .5); ray = (np.sin(an * 14 + .4) > 0) * np.clip(r / .5, 0, 1) * 18; c = np.clip(c + ray[..., None], 0, 255); return Image.fromarray(c.astype(np.uint8)).convert('RGBA')
def wave(y0, amp, ph, col, foam, k=2.2):
    im = Image.new('RGBA', (R * 2, R * 2)); d = ImageDraw.Draw(im); P = [(x, 2 * (y0 + amp * math.sin(x / (R * 2) * math.pi * 2 * k + ph) + amp * .35 * math.sin(x / (R * 2) * math.pi * 5.4 * k + ph * 2.3))) for x in range(0, R * 2 + 1, 2)]
    d.polygon(P + [(R * 2, R * 2), (0, R * 2)], fill=foam + (255,)); d.polygon([(x, y + 40 + 14 * math.sin(x / 74 + ph)) for x, y in P] + [(R * 2, R * 2), (0, R * 2)], fill=col + (255,)); return im.resize((R, R), Image.LANCZOS)
def drop(im, x, y, r, col=(255, 255, 255)):
    q = Image.new('RGBA', (R, R)); d = ImageDraw.Draw(q); d.ellipse([x - r, y - r, x + r, y + r], fill=col + (255,)); d.ellipse([x - r * .72, y - r * .62, x + r * .72, y + r * .82], fill=(150, 226, 255, 255)); d.ellipse([x - r * .46, y - r * .52, x - r * .02, y - r * .08], fill=(255, 255, 255, 255)); im.alpha_composite(q)
def bubble(im, cx, cy, k):
    q = Image.new('RGBA', (R * 2, R * 2)); d = ImageDraw.Draw(q); w, h = 330 * k, 226 * k; x, y = cx * 2, cy * 2
    for off, col in (((0, 22), (6, 66, 140, 110)), ((0, 0), (255, 255, 255, 255))): ox, oy = off; d.rounded_rectangle([x - w + ox, y - h + oy, x + w + ox, y + h + oy], 190 * k, fill=col); d.polygon([(x - 170 * k + ox, y + 150 * k + oy), (x - 20 * k + ox, y + 190 * k + oy), (x - 230 * k + ox, y + 370 * k + oy)], fill=col)
    f = ImageFont.truetype(os.environ['LILITA'], int(330 * k)); b = d.textbbox((0, 0), 'Hi!', font=f); d.text((x - (b[0] + b[2]) / 2, y - (b[1] + b[3]) / 2), 'Hi!', font=f, fill=(235, 82, 40, 255)); im.alpha_composite(q.rotate(-7, center=(x, y), resample=Image.BICUBIC).resize((R, R), Image.LANCZOS))
def draw(sc, dy, bb):
    im = back(); w = int(R * sc); p = PIP.resize((w, w), Image.LANCZOS); x, y = (R - w) // 2, int((R - w) / 2 + dy * R); sh = Image.new('RGBA', (R, R)); m = p.split()[3].filter(ImageFilter.GaussianBlur(20)).point(lambda v: int(v * .42)); s2 = Image.new('RGBA', p.size, (4, 40, 96, 255)); s2.putalpha(m); im.alpha_composite(wave(R * .70, 26, .8, (64, 190, 244), (214, 246, 255)))
    lay = Image.new('RGBA', (R * 2, R * 2)); lay.paste(s2, (x + R // 2 + 10, y + R // 2 + 24)); im.alpha_composite(lay.crop((R // 2, R // 2, R // 2 + R, R // 2 + R))); lay = Image.new('RGBA', (R * 2, R * 2)); lay.paste(p, (x + R // 2, y + R // 2)); im.alpha_composite(lay.crop((R // 2, R // 2, R // 2 + R, R // 2 + R)))
    bubble(im, *bb); im.alpha_composite(wave(R * .815, 30, 2.6, (20, 140, 226), (255, 255, 255))); im.alpha_composite(wave(R * .905, 22, .3, (10, 104, 196), (126, 218, 255), 1.7)); return im
A = draw(.98, .022, (800, 178, .86)); [drop(A, *q) for q in ((116, 610, 40), (196, 704, 24), (70, 706, 20), (912, 622, 38), (836, 716, 26), (958, 720, 18))]; A = A.convert('RGB'); A.resize((512, 512), Image.LANCZOS).save(f'{O}/icon-512.png', optimize=True); A.resize((192, 192), Image.LANCZOS).save(f'{O}/icon-192.png', optimize=True)
M = draw(.74, .045, (690, 268, .56)); [drop(M, *q) for q in ((186, 640, 34), (258, 726, 20), (842, 652, 32), (770, 732, 22))]; M.convert('RGB').resize((512, 512), Image.LANCZOS).save(f'{O}/icon-maskable-512.png', optimize=True)
