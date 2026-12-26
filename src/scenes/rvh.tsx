/** short form for the Ravana scenes: q(sentence, word, mood, cam0, cam1, draw, options) */
import React from 'react';
import {Mood} from '../kit/Stage';
import {sc} from './vhelp';
import {cue} from '../lib/time';
import {SceneDef} from './common';
import {ramp, clamp, mix, hash} from '../lib/anim';
import {poly, P, ribbon, circ, ell} from '../kit/geo';
import {mixHex, blob} from '../kit/rvkit';
type Lt = {x: number; y: number; r: number; c?: string; k?: number};
type C3 = [number, number?, number?, number?]; // zoom, x, y, roll
type Opt = {
  sh?: [string | number, number, number?][]; L?: Lt[] | ((f: number) => Lt[]); pc?: string; pdown?: boolean; pn?: number; b?: Mood; k?: (f: number) => number;
  mid?: [string, C3][]; front?: (f: number, s0: number, s1: number) => React.ReactNode;
};
const cam = (c: C3) => ({z: c[0], x: c[1] ?? 960, y: c[2] ?? 480, r: c[3] ?? 0});
/** c(word, n) inside el gives the frame of the word in this scene's own sentence; pass a number as third arg for another sentence */
export type Ctx = {f: number; s0: number; s1: number; c: (w: string, nth?: number, sen?: number) => number; on: (w: string, up?: number, sen?: number) => number};
export const q = (a: number, w: string | null, m: Mood, c0: C3, c1: C3, el: (x: Ctx) => React.ReactNode, o: Opt = {}): SceneDef =>
  sc(a, w, (f, s0, s1) => {
    const c = (t: string, nth = 0, sen = a) => cue(sen, t, nth);
    const on = (t: string, up = 10, sen = a) => ramp(f, cue(sen, t) - up * 0.7, cue(sen, t) + up * 0.6);
    const keys: [number, ReturnType<typeof cam>][] = [[s0, cam(c0)], ...(o.mid ?? []).map(([t, v]) => [c(t), cam(v)] as [number, ReturnType<typeof cam>]), [s1 + 10, cam(c1)]];
    return {
      ...(o.b ? {a: m, b: o.b, k: o.k ? clamp(o.k(f)) : 0} : {m}), cam: keys, sh: (o.sh ?? []).map(([t, amp, sen]) => [typeof t === 'number' ? s0 + t : c(t, 0, sen ?? a), amp] as [number, number]),
      L: typeof o.L === 'function' ? o.L(f) : o.L ?? [{x: 960, y: 420, r: 680, k: 0.9}], pc: o.pc, pdown: o.pdown, pn: o.pn, front: o.front?.(f, s0, s1), el: el({f, s0, s1, c, on}),
    };
  });
/** jagged rock hanging down from above, its lower edge near y */
export const Over: React.FC<{y: number; col?: string; f?: number; shaky?: number; seed?: number; snow?: boolean}> = ({y, col = '#4a6072', f = 0, shaky = 0, seed = 2}) => {
  const j = shaky * 6 * Math.sin(f * 1.8), low: P[] = Array.from({length: 40}, (_, i) => [2900 - i * 98, y + j + 46 * Math.sin(i * 1.9 + seed) + 60 * hash(seed, i, 1) - 30] as P);
  return <g filter="url(#p3)"><path d={poly([[-920, -1400], [2900, -1400], ...low])} fill={col} /><path d={poly([[-920, -1400], [2900, -1400], ...low.map(([a, b], i) => [a, b - 90 - 60 * hash(seed, i, 2)] as P)])} fill={mixHex(col, '#0e1a26', 0.22)} /></g>;
};
/** ground of broken rock */
export const Rubble: React.FC<{y: number; col?: string; seed?: number}> = ({y, col = '#33485a', seed = 5}) => (
  <path d={poly([...Array.from({length: 40}, (_, i) => [-900 + i * 98, y - 34 * hash(seed, i, 1) - 14 * Math.sin(i * 1.3)] as P), [2950, 2400], [-900, 2400]])} fill={col} filter="url(#p1)" />
);
/** the bull who lies outside the temples, side on, facing right */
export const Bull: React.FC<{x: number; y: number; s?: number; f: number; o?: number; col?: string}> = ({x, y, s = 1, f, o = 1, col = '#f0e8da'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <g filter="url(#p2)">
      <path d={blob([[-330, 0], [-350, -120], [-270, -210], [-90, -226], [0, -300], [90, -220], [190, -150], [240, -30], [200, 0]])} fill={col} />
      <path d={blob([[-300, 0], [-250, -70], [-140, -64], [-90, 0]]) + blob([[60, 0], [80, -54], [230, -50], [290, -14], [280, 0]])} fill={mixHex(col, '#8a7a6a', 0.22)} />
      <path d={blob([[70, -190], [130, -350], [190, -410], [270, -390], [360, -320], [372, -280], [330, -262], [240, -276], [210, -160], [150, -100]])} fill={col} />
      <path d={ribbon([[200, -402], [176, -470], [214, -520]], 24, 5) + ribbon([[246, -398], [262, -466], [310, -500]], 24, 5)} fill="#c9a24a" />
      <path d={blob([[170, -372], [96, -386 + 3 * Math.sin(f / 9)], [84, -350], [150, -340]])} fill={mixHex(col, '#8a7a6a', 0.3)} />
    </g>
    <path d={circ(282, -344, 9)} fill="#2a1a16" />
    <path d={ribbon([[96, -250], [160, -200], [230, -190]], 24, 24)} fill="#c8342a" /><path d={circ(168, -178, 18) + circ(216, -168, 18)} fill="#e8b23a" />
    <path d={ell(-140, -160, 120, 44)} fill="#c8642a" opacity={0.85} /><path d={ribbon([[-250, -158], [-30, -158]], 9, 9)} fill="#ffd36b" />
  </g>
);
export const st = (f: number, t: number, d = 10) => ramp(f, t, t + d);
export {mix, clamp, ramp};
/** cut paper lettering */
const ADV: Record<string, number> = {A: 0.74, D: 0.79, G: 0.78, H: 0.81, I: 0.42, N: 0.77, R: 0.75, S: 0.59, V: 0.7};
export const Big: React.FC<{x: number; y: number; t: string; size?: number; col?: string; o?: number; gap?: number; k?: (i: number) => number}> = ({x, y, t, size = 200, col = '#ffd36b', o = 1, gap = 0.78, k}) => {
  if (o <= 0.01) return null;
  const w = [...t].map((ch) => (ADV[ch] ?? 0.76) * size * (gap / 0.74)), all = w.reduce((a, b) => a + b, 0);
  return <g opacity={o} filter="url(#p2)">{[...t].map((ch, i) => { const u = k ? k(i) : 1, cx = x - all / 2 + w.slice(0, i).reduce((a, b) => a + b, 0) + w[i] / 2; return u <= 0.01 ? null : <text key={i} transform={`translate(${cx} ${y}) scale(${u})`} textAnchor="middle" fontFamily="'Palatino Linotype', Palatino, Georgia, serif" fontWeight={700} fontSize={size} fill={col}>{ch}</text>; })}</g>;
};
