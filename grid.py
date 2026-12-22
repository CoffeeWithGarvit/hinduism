"""contact sheet: grid.py out.jpg file|label ... (prints average brightness of each still)"""
import sys
from PIL import Image, ImageDraw, ImageStat
out, items = sys.argv[1], sys.argv[2:]
C = 3
ims = []
for it in items:
    p, t = it.split('|'); im = Image.open(p).convert('RGB'); b = ImageStat.Stat(im.convert('L')).mean[0]
    ImageDraw.Draw(im).text((8, 6), f'{t}  b{b:.0f}', fill='white', font_size=22, stroke_width=2, stroke_fill='black'); ims.append(im)
w, h = ims[0].size; R = -(-len(ims) // C)
S = Image.new('RGB', (w * C, h * R))
for i, im in enumerate(ims): S.paste(im, (i % C * w, i // C * h))
S.save(out, quality=82)
