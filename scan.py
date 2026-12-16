# flag frames whose change from the previous frame is far above the local motion level (pops / jumps)
import cv2, numpy as np, json, sys
cap = cv2.VideoCapture(sys.argv[1])
prev = None; d = []
while True:
    ok, fr = cap.read()
    if not ok: break
    g = cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY).astype(np.float32)
    g[int(g.shape[0] * 0.8):] = 0  # ignore caption band
    d.append(0 if prev is None else float(np.mean(np.abs(g - prev))))
    prev = g
d = np.array(d)
S = json.load(open('src/data/sentences.json'))
med = np.array([np.median(d[max(0, i - 15):i + 16]) for i in range(len(d))])
flags = [(i, d[i], med[i]) for i in range(1, len(d)) if d[i] > 3.0 and d[i] > 4 * med[i] + 1.0]
for i, v, m in flags:
    t = i / 30
    sn = max([k + 1 for k, s in enumerate(S) if s['s'] - 0.4 <= t] or [0])
    print(f'{i:6d} {t:7.2f}s s{sn:<3d} diff {v:5.1f} local {m:4.1f}')
print('frames', len(d), 'flags', len(flags))
