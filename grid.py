import sys, cv2, numpy as np
out, items = sys.argv[1], sys.argv[2:]
tiles = []
for it in items:
    f, t = it.split('|')
    im = cv2.imread(f)
    cv2.putText(im, t, (12, 36), cv2.FONT_HERSHEY_SIMPLEX, 1.0, (255, 255, 255), 2)
    tiles.append(im)
while len(tiles) % 3: tiles.append(np.zeros_like(tiles[0]))
rows = [np.concatenate(tiles[i:i+3], 1) for i in range(0, len(tiles), 3)]
cv2.imwrite(out, np.concatenate(rows, 0), [cv2.IMWRITE_JPEG_QUALITY, 82])
