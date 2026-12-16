export type P = [number, number];
export const poly = (pts: P[]) => 'M' + pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('L') + 'Z';
export const line = (pts: P[]) => 'M' + pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('L');
export const rot = (p: P, a: number, c: P = [0, 0]): P => {
  const ca = Math.cos(a), sa = Math.sin(a);
  const x = p[0] - c[0], y = p[1] - c[1];
  return [c[0] + x * ca - y * sa, c[1] + x * sa + y * ca];
};
export const bez = (p0: P, p1: P, p2: P, p3: P, n = 20, upto = 1): P[] => {
  const out: P[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / (n - 1)) * upto, u = 1 - t;
    out.push([
      u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
    ]);
  }
  return out;
};
/** polygon outline of a stroke with width going w0 -> w1 along the polyline */
export const ribbon = (c: P[], w0: number, w1: number) => {
  const n = c.length;
  const L: P[] = [], R: P[] = [];
  for (let i = 0; i < n; i++) {
    const a = c[Math.max(0, i - 1)], b = c[Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1];
    const m = Math.hypot(dx, dy) || 1;
    dx /= m; dy /= m;
    const w = (w0 + (w1 - w0) * (i / Math.max(1, n - 1))) / 2;
    L.push([c[i][0] - dy * w, c[i][1] + dx * w]);
    R.push([c[i][0] + dy * w, c[i][1] - dx * w]);
  }
  return poly([...L, ...R.reverse()]);
};
/** limb from a to b with a rounded end */
export const limb = (pts: P[], w0: number, w1: number) => ribbon(pts, w0, w1);
export const circ = (cx: number, cy: number, r: number) => `M${cx - r},${cy}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0Z`;
export const ell = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx},${cy}a${rx},${ry} 0 1,0 ${2 * rx},0a${rx},${ry} 0 1,0 ${-2 * rx},0Z`;
export const superE = (cx: number, cy: number, rx: number, ry: number, p = 4, n = 36) => {
  const pts: P[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    pts.push([cx + rx * Math.sign(c) * Math.pow(Math.abs(c), 2 / p), cy + ry * Math.sign(s) * Math.pow(Math.abs(s), 2 / p)]);
  }
  return poly(pts);
};
/** flame outline: centre x, base y, width, height, time, seed */
export const flamePath = (cx: number, by: number, w: number, h: number, t: number, seed = 0, n = 34) => {
  if (h < 2) return '';
  const L: P[] = [], R: P[] = [];
  for (let i = 0; i < n; i++) {
    const s = i / (n - 1);
    const hw = (w / 2) * Math.sin(Math.PI * Math.pow(0.06 + 0.94 * s, 0.75)) * Math.pow(1 - s, 0.55);
    const wob = 0.12 * w * Math.sin(s * 6 + t * 11 + seed) * s + 0.05 * w * Math.sin(s * 13 - t * 17 + seed);
    L.push([cx + wob - hw, by - s * h]);
    R.push([cx + wob + hw, by - s * h]);
  }
  return poly([...L, ...R.reverse()]);
};
/** star burst rays polygon */
export const rays = (cx: number, cy: number, r0: number, r1: number, n: number, rot: number, w = 0.05) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rot;
    const L = r1 * (i % 2 ? 0.86 : 1);
    d += poly([
      [cx + r0 * Math.cos(a - w), cy + r0 * Math.sin(a - w)],
      [cx + L * Math.cos(a), cy + L * Math.sin(a)],
      [cx + r0 * Math.cos(a + w), cy + r0 * Math.sin(a + w)],
    ]);
  }
  return d;
};
