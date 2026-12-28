# 검은 바탕·흰 바탕 두 장 → 투명 그림
import sys, json, numpy as np, os
from PIL import Image
D, O, S = sys.argv[1], sys.argv[2], int(sys.argv[3]); os.makedirs(O, exist_ok=True); pre = sys.argv[4] if len(sys.argv) > 4 else 'face_'; C = []
for o in json.load(open(sys.argv[5] if len(sys.argv) > 5 else 'photo.json')):
    n = o['name']; a, b = [np.asarray(Image.open(f'{D}/{n}_{k}.png').convert('RGB')).astype(float) / 255 for k in (0, 1)]; al = np.clip(1 - (b - a).mean(2), 0, 1); al = np.clip((al - .09) / .86, 0, 1); rgb = np.clip(a / np.maximum(al[..., None], .02), 0, 1); im = Image.fromarray((np.dstack([rgb, al]) * 255 + .5).astype(np.uint8), 'RGBA'); s = o.get('px', S); im = im.resize((s, s), Image.LANCZOS); p = f"{O}/{(pre if 'cast' in o else '')}{n}.webp"; im.save(p, quality=88, method=6); C.append((n, im, os.path.getsize(p)))
w = 8; t = 168; W = Image.new('RGB', (w * t, (len(C) + w - 1) // w * t), (120, 205, 235))
for i, (n, im, z) in enumerate(C): q = im.resize((t, t)); W.paste(q, (i % w * t, i // w * t), q)
W.save('sheet.png'); print(len(C), sum(z for *_, z in C) // 1024, 'KB')
