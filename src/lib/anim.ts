/** animation helpers: all pure functions of frame, so renders are smooth and deterministic */
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lin = (f: number, a: number, b: number) => (b === a ? (f >= a ? 1 : 0) : clamp((f - a) / (b - a)));
export const smooth = (u: number) => u * u * u * (u * (u * 6 - 15) + 10);
/** 0→1 smootherstep between frames a and b */
export const ramp = (f: number, a: number, b: number) => smooth(lin(f, a, b));
/** ease-out cubic */
export const out = (f: number, a: number, b: number) => 1 - Math.pow(1 - lin(f, a, b), 3);
/** gentle overshoot 0→1 (back ease) */
export const pop = (f: number, a: number, dur = 14) => {
  const u = lin(f, a, a + dur);
  const c = 1.4;
  return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2);
};
/** appear on cue: fade+rise over dur frames */
export const inOut = (f: number, a: number, b: number, fade = 12) => ramp(f, a, a + fade) * (1 - ramp(f, b - fade, b));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const sway = (f: number, speed = 1, amp = 1, ph = 0) => Math.sin((f / 30) * speed + ph) * amp;
/** deterministic hash noise */
export const hash = (...k: number[]) => {
  let h = 2166136261;
  for (const v of k) h = Math.imul(h ^ ((v * 1000) | 0), 16777619) >>> 0;
  return (h % 100000) / 100000;
};
export const lerpColor = (a: string, b: string, u: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(mix(v, B[i], clamp(u))).toString(16).padStart(2, '0')).join('');
};
