"""frame check: scan.py out_prefix chunk.mp4 ... (chunks in order)
flags dark, frozen, single-frame glitches (differs from both neighbours while they match) and hard jumps; writes contact sheets, one frame a second"""
import sys, subprocess, numpy as np
from PIL import Image, ImageDraw
pre, files = sys.argv[1], sys.argv[2:]
W, H = 192, 108
def rd(p):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-threads', '2', '-i', p, '-vf', f'scale={W}:{H}', '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.uint8).reshape(-1, H, W, 3)
import re
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(3) as ex: parts = list(ex.map(rd, files))
base = int(re.search(r'c(\d+)', files[0].split('/')[-1]).group(1)); T, N = 15115, 16
off = base * T // N
v = np.concatenate(parts); g = v.mean(3)
mean = g.mean((1, 2)); d1 = np.abs(np.diff(g, axis=0)).mean((1, 2)); d2 = np.abs(g[2:] - g[:-2]).mean((1, 2))
t = lambda i: f'{(i + off) / 30:.2f}s'
print('frames', len(v), 'from', off, 'brightness min %.0f at %s' % (mean.min(), t(mean.argmin())))
print('dark <35:', [t(i) for i in np.where(mean < 35)[0]][:40:5])
print('frozen:', [t(i) for i in np.where(d1 < 0.02)[0]][:20])
gl = [i + 1 for i in range(len(d2)) if min(d1[i], d1[i + 1]) > 4 and d2[i] < 0.4 * min(d1[i], d1[i + 1])]
print('single-frame glitches:', [t(i) for i in gl])
print('jumps >14:', [(t(i + 1), round(float(d1[i]))) for i in np.where(d1 > 14)[0]])
ids = [i for i in range(len(v)) if (i + off) % 30 == 15]; C = 10; w, h = W, H
for s in range(0, len(ids), 120):
    q = ids[s:s + 120]; S = Image.new('RGB', (C * w, -(-len(q) // C) * h))
    for k, i in enumerate(q):
        im = Image.fromarray(v[i]); ImageDraw.Draw(im).text((3, 1), str((i + off) // 30), fill='white', stroke_width=1, stroke_fill='black'); S.paste(im, (k % C * w, k // C * h))
    S.save(f'{pre}_{s // 120}.jpg', quality=85)
