/** Tripura, part 1: hook, questions, the short version, the brothers and their boon (sentences 1-41) */
import React from 'react';
import {sc, Gnd, Glow, pulse} from './vhelp';
import {cue as c, sS} from '../lib/time';
import {ramp, out, pop, mix, lin, hash, clamp} from '../lib/anim';
import {City, Trio, trioAt, MATS, MC, ArrowT, Archer, Bro, Folk, Taraka, Skanda, Nandi, NandiRun, Linga, Shrine, House, FireRow, Lock, Stars, Star, FullMoon, SunD, Shiva, Vishnu, Brahma, God, Indra, Tear, Flash, Sea, blob, mixHex, lerpP, LeafCup, NAM} from '../kit/tkit';
import {Peaks, Altar} from '../kit/bhkit';
import {Mount} from '../kit/rkkit';
import {Manuscript, Ring, Clouds, Hills, Palace, Tag, Lamp, Flame, Hourglass} from './trprops';
import {Ridge, Streaks, Shatter} from './bh';
import {Gods} from './vh1';
import {poly, circ, ell, ribbon, bez, P, line, rays} from '../kit/geo';
import {SceneDef} from './common';

/** Shiva close, grief in the body. k 0..1 how far he has bent */
export const Grief: React.FC<{x: number; y: number; s: number; f: number; k: number; halo?: number; tear?: number; both?: boolean}> = ({x, y, s, f, k, halo = 0.6, tear = 1e9, both}) => {
  const b = 14 * k, a = (b * Math.PI) / 180, hx = x + s * 235 * Math.sin(a), hy = y - s * (300 + 235 * Math.cos(a));
  return <g><Shiva x={x} y={y} s={s} f={f} bend={b} tilt={18 * k} halo={halo} aL={both ? [mix(14, 150, k), mix(10, 122, k)] : [14, 12]} aR={[mix(14, 148, k), mix(10, 126, k)]} />
    <Tear x={hx + 14 * s} y={hy + 14 * s} t={tear} f={f} s={1.5 * s} gy={300 * s} per={40} /></g>;
};
const bowDown = (x: number, y: number, r: number, s = 1) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#p1)"><path d={line([[-280, -10], [280, -10]])} stroke="#fff2d0" strokeWidth={5} /><path d={ribbon(bez([-280, -10], [-190, -110], [190, -110], [280, -10], 26), 24, 24)} fill="#a8762a" /><path d={ribbon(bez([-250, -26], [-170, -100], [170, -100], [250, -26], 26), 6, 6)} fill="#ffd97a" /></g>;

// 1 he fires
const H1 = sc(1, null, (f, s0, s1) => {
  const t = c(1, 'fired'), ci = c(1, 'three'), u = lin(f, t, t + 34);
  return {
    m: 'void', cam: [[s0, {z: 1.3, x: 820, y: 500}], [t, {z: 1.42, x: 840, y: 480}], [t + 12, {z: 1.02, x: 960, y: 500}], [ci, {z: 1.05, x: 1080, y: 450}], [s1 + 10, {z: 1.12, x: 1130, y: 430}]], sh: [[t, 22]], pc: '#c9b8ff',
    L: [{x: 700, y: 420, r: 560, k: 0.7}, {x: 1560, y: 260, r: 460, c: '#ffc84a', k: 0.8 * ramp(f, ci - 8, ci + 8)}], front: <Flash f={f} t={t} k={0.7} />,
    el: <><Stars f={f} />
      <g opacity={0.7 + 0.3 * ramp(f, ci - 10, ci + 8)}>{([[1330, 230, 0], [1580, 300, 1], [1800, 400, 2]] as const).map(([x, y, i]) => <City key={i} x={x} y={y} s={0.33 * (1 + 0.12 * pulse(f, ci + i * 5, 5, 16))} mat={MATS[i]} f={f + i * 30} />)}</g>
      <Ridge y={810} amp={120} col="#272044" off={300} seed={2} /><Gnd y={905} col="#2f2752" />
      <Archer x={600} y={915} s={1.12} f={f} draw={1} loose={f > t ? (f - t) / 30 : 0} aim={24} hum={ramp(f, s0, t)} />
      {f > t && u < 1 && <ArrowT x={mix(880, 1960, u)} y={mix(400, -90, u)} r={-24} s={1.1 * (1 - 0.35 * u)} f={f} fire={1} vish={1} />}
      <Ring x={930} y={300} r={760} k={lin(f, t, t + 24)} w={24} /></>,
  };
});
// 2 it has not landed; already he is crying out
const H2a = sc(2, null, (f, s0, s1) => {
  const n = c(2, 'not');
  return {
    m: 'storm', cam: [[s0, {z: 1.05}], [s1 + 10, {z: 1.2, y: 510}]], sh: [[n, 8]], pc: '#d8ecff', L: [{x: 1100, y: 480, r: 620, c: '#ffb04a', k: 0.8}],
    el: <><Clouds f={f} y={260 + 20} col="#335266" n={9} r={140} seed={4} dir={-4} /><Streaks f={f} off={(f - s0) * 60} k={1} n={18} /><Clouds f={f} y={900} col="#223a4b" n={9} r={170} seed={7} dir={-6} />
      <ArrowT x={640 + 5 * Math.sin(f / 2)} y={520 + 14 * Math.sin(f / 7)} r={-6 + Math.sin(f / 5)} s={1.9} f={f} fire={1} vish={1} />
      <Ring x={1420} y={490} r={420} k={((f - s0) % 24) / 24} col="#ffd9a0" w={14} /></>,
  };
});
const H2b = sc(2, 'already', (f, s0, s1) => {
  const cr = c(2, 'crying'), k = ramp(f, s0, cr + 12);
  return {
    m: 'void', cam: [[s0, {z: 1.2, y: 480}], [s1 + 10, {z: 1.6, y: 430}]], sh: [[cr, 12]], pc: '#c9b8ff', L: [{x: 960, y: 420, r: 560, k: 0.8}],
    el: <><Stars f={f} /><Ridge y={810} amp={120} col="#272044" off={700} seed={2} /><Gnd y={905} col="#2f2752" />{bowDown(960, 910, mix(-10, 0, k), 1.1)}<Grief x={960} y={915} s={1.15} f={f} k={k} tear={cr} /><Ring x={990} y={310} r={600} k={lin(f, cr, cr + 26)} col="#c9b8ff" w={18} /></>,
  };
});
// 3, 4 shame on me, twice
const H3 = sc(3, null, (f, s0, s1) => {
  const t = c(3, 'shame'), m = c(3, 'me');
  return {
    m: 'blood', cam: [[s0, {z: 1.7, y: 400}], [s1 + 10, {z: 1.95, y: 380}]], sh: [[t, 20]], pc: '#ff8a4a', L: [{x: 960, y: 360, r: 520, c: '#ff7a3a', k: 0.8}],
    el: <><Ridge y={760} amp={140} col="#451818" off={200} seed={3} /><Gnd y={905} col="#371314" /><Grief x={920} y={940} s={1.15} f={f} k={1} halo={0.5} tear={t} />
      {[0, 1, 2].map((i) => <Ring key={i} x={990} y={330} r={760} k={lin(f, t + i * 6, t + 30 + i * 6)} col="#ff9a5a" w={16} />)}<Glow x={990} y={330} r={70} k={0.5 * pulse(f, m)} col="#ff9a5a" /></>,
  };
});
const H4 = sc(4, null, (f, s0, s1) => {
  const t = c(4, 'shame');
  return {
    m: 'gore', cam: [[s0, {z: 2.5, y: 350, x: 985}], [s1 + 14, {z: 3.0, y: 345, x: 990}]], sh: [[t, 16]], pc: '#ff8a4a', L: [{x: 960, y: 340, r: 420, c: '#ff5a2a', k: 0.9}, {x: 960, y: 420, r: 700, c: '#c98a6a', k: 0.5}],
    el: <><Grief x={920} y={940} s={1.15} f={f} k={1.05} both halo={0.45} tear={t - 10} /><Ring x={990} y={330} r={420} k={lin(f, t, t + 26)} col="#ffb07a" w={12} /></>,
  };
});
// 5 the victory everyone sings about; the Matsya Purana
const H5a = sc(5, null, (f, s0, s1) => {
  const fa = c(5, 'famous'), v = c(5, 'victory');
  return {
    m: 'heaven', cam: [[s0, {z: 1.0, y: 500}], [s1 + 10, {z: 1.12, y: 520}]], sh: [[v, 10]], pc: '#ffd77a', leaf: true, pdown: true, pn: 40, L: [{x: 960, y: 420, r: 620, k: 0.9}],
    el: <><path d={rays(960, 420, 200, 1500, 20, f / 300, 0.05)} fill="#ffe9a8" opacity={0.3} /><Hills y={800} amp={80} col="#704e25" f={f} seed={2} /><Gods xs={[200, 430, 1490, 1720]} y={900} s={0.8} f={f} t={s0 - 14} gap={3} aL={[150 + 10 * Math.sin(f / 5), 14]} aR={[150 + 10 * Math.cos(f / 5), 14]} /><Gnd y={900} col="#5f411f" /><Grief x={940} y={915} s={1.1} f={f} k={0.9} halo={0.9} /><Ring x={960} y={420} r={800} k={lin(f, fa, fa + 28)} /></>,
  };
});
const H5b = sc(5, 'matsya', (f, s0, s1) => {
  const w = c(5, 'words'), mo = c(5, 'mouth');
  return {
    m: 'dawn', cam: [[s0, {z: 1.05, y: 540}], [s1 + 10, {z: 1.25, y: 530}]], pc: '#fff0c0', L: [{x: 960, y: 540, r: 600, c: '#fff0c0', k: 0.8}],
    el: <>{Array.from({length: 10}, (_, i) => <g key={i} opacity={0.5}><Manuscript x={960 + (i % 2 ? 1 : -1) * (400 + 70 * (i % 3))} y={900 - 74 * i} s={0.62 * (f < s0 - 6 + i * 2 ? 0.01 : pop(f, s0 - 6 + i * 2, 12))} /></g>)}
      <Manuscript x={960} y={560} s={1.65 * pop(f, s0 - 8, 16)} glow={0.9} /><g opacity={ramp(f, s0, s0 + 10)}><Tag x={960} y={740} text="Matsya Purana" size={48} /></g>
      <g opacity={ramp(f, w - 4, w + 8)} transform={`translate(960 330) scale(${f < w - 4 ? 0.01 : pop(f, w - 4, 14)}) rotate(-2)`}><Tag x={0} y={0} text="“Shame on me.”" size={62} /></g><Ring x={960} y={330} r={560} k={lin(f, mo, mo + 24)} col="#a83e2a" /></>,
  };
});
// 6 who was inside?
const Q1 = sc(6, null, (f, s0, s1) => {
  const i0 = c(6, 'inside'), k = out(f, i0 - 6, i0 + 14);
  return {
    m: 'void', cam: [[s0, {z: 1.0, y: 480}], [s1 + 10, {z: 1.7, y: 590}]], sh: [[i0, 8]], pc: '#ffd36b', L: [{x: 960, y: 640, r: 520, c: '#ffc84a', k: 0.5 + 0.5 * k}],
    el: <><Stars f={f} /><City x={960} y={760} s={1.5} mat="gold" f={f} bob={0.3} />
      <g opacity={k}><path d="M875,766 L875,680 Q960,560 1045,680 L1045,766Z" fill="#ffe9b0" filter="url(#glow)" />{[-1, 0, 1].map((q) => <path key={q} d={circ(960 + q * 48, 690 - (q ? 0 : 14), 15) + poly([[960 + q * 48 - 22, 766], [960 + q * 48 - 18, 712 - (q ? 0 : 14)], [960 + q * 48 + 18, 712 - (q ? 0 : 14)], [960 + q * 48 + 22, 766]])} fill="#5a2418" />)}</g>
      <Ring x={960} y={690} r={460} k={lin(f, i0, i0 + 24)} /></>,
  };
});
// 7 refused, and refused again
const Q2 = sc(7, null, (f, s0, s1) => {
  const r1 = c(7, 'refused'), r2 = c(7, 'refused', 1), a = ramp(f, r1 - 6, r1 + 4) * 0.6 + 0.4 * ramp(f, r2 - 6, r2 + 4), st = 90 * ramp(f, r1 - 4, r1 + 10) + 110 * ramp(f, r2 - 4, r2 + 10);
  return {
    m: 'storm', cam: [[s0, {z: 1.0, y: 500}], [r1, {z: 1.12, x: 1000, y: 480}], [s1 + 10, {z: 1.3, x: 1120, y: 470}]], sh: [[r1, 12], [r2, 16]], pc: '#d8ecff', L: [{x: 1200, y: 420, r: 520, k: 0.8}, {x: 480, y: 560, r: 420, c: '#ffd77a', k: 0.4}],
    el: <><Peaks y={830} col="#335266" h={520} seed={5} /><Gnd y={900} col="#2a4252" />
      {[180, 380, 580].map((x, i) => <God key={i} i={i} x={x - st * 0.5} y={910} s={0.82} f={f + i * 20} pose="kneel" aL={[60, 60]} aR={[60, 60]} bend={12 - 20 * a} />)}
      <Shiva x={1080 + st} y={910} s={1.12} f={f} flip={f < r2 - 2} aR={[mix(14, 88, a), mix(10, 50, a)]} halo={0.9} tilt={-6 * a} />
      <Ring x={960 + st} y={440} r={520} k={lin(f, r1, r1 + 22)} col="#d8ecff" w={18} /><Ring x={1010 + st} y={440} r={760} k={lin(f, r2, r2 + 26)} col="#d8ecff" w={22} /></>,
  };
});
// 8 what did the gods do?
const Q3 = sc(8, null, (f, s0, s1) => {
  const g = c(8, 'gods'), a = c(8, 'arrow'), fi = c(8, 'fired'), pl = ramp(f, a, fi);
  return {
    m: 'dark', cam: [[s0, {z: 1.05, y: 520}], [s1 + 10, {z: 1.25, y: 520}]], sh: [[fi, 12]], pc: '#ffcf80', L: [{x: 960, y: 560, r: 620, c: '#ff9a4a', k: 0.75}, {x: 960, y: 300, r: 900, c: '#7a6aa8', k: 0.6}],
    el: <><Gnd y={900} col="#241c30" />{[[260, 1.25], [560, 1.05], [1360, 1.05], [1660, 1.25]].map(([x, s], i) => <g key={i} opacity={ramp(f, g - 14 + i * 3, g + i * 3)}><God i={i} x={x} y={960} s={s} f={f + i * 13} skin="#4a3a5a" cloth="#33283f" cloth2="#6a5a7a" halo={0.15} tilt={x < 960 ? 12 : -12} bend={x < 960 ? 6 : -6} aR={x < 960 ? [96, 10] : [12, 10]} aL={x > 960 ? [96, 10] : [12, 10]} />
        <path d={line(bez([x < 960 ? x + 300 * s : x - 300 * s, 960 - 440 * s], [x < 960 ? 760 : 1160, 380], [900, 470], [960 + (i - 1.5) * 70 - 90 * pl, 540], 16))} fill="none" stroke="#ffd36b" strokeWidth={4} opacity={0.9} /></g>)}
      <ArrowT x={760 - 110 * pl} y={546} s={1.05} f={f} vish={1} glow={0.5 + 0.5 * pl} /><Ring x={1200} y={546} r={520} k={lin(f, fi, fi + 24)} col="#ff9a4a" w={18} /></>,
  };
});
// 9 who did he try to save while it was in the air?
const Q4 = sc(9, null, (f, s0, s1) => {
  const w = c(9, 'who'), sv = c(9, 'save'), ai = c(9, 'air'), u = lin(f, s0, s1 + 10);
  return {
    m: 'storm', cam: [[s0, {z: 1.02, y: 500}], [s1 + 10, {z: 1.18, x: 1040, y: 500}]], pc: '#ffd36b', L: [{x: 1450, y: 560, r: 480, c: '#ffc84a', k: 0.8}, {x: 400, y: 300, r: 460, c: '#ff8a2a', k: 0.6}],
    el: <><Clouds f={f} y={860} col="#2a4658" n={9} r={150} seed={3} dir={-2} /><City x={1480} y={700} s={0.95} mat="gold" f={f} />
      <g transform={`translate(1480 ${470 - 40 * pulse(f, sv, 8, 60)}) scale(${0.4 + 0.12 * ramp(f, w, sv)})`} opacity={ramp(f, w, sv)}><House x={0} y={0} f={f} /></g><path d={circ(1480, 420, 120)} fill="none" stroke="#ffd36b" strokeWidth={6} strokeDasharray="22 16" strokeDashoffset={f} opacity={ramp(f, sv - 4, sv + 6)} />
      <ArrowT x={mix(-250, 330, u)} y={mix(170, 330, u)} r={14} s={0.9} f={f} fire={1} vish={1} /><NandiRun x={mix(300, 1000, u)} y={940} s={0.72} f={f} ph={f / 3.4} /><Ring x={330 + 260} y={400} r={420} k={lin(f, ai, ai + 24)} col="#ffb04a" /></>,
  };
});
// 10-11 the short version, three cards
const F1 = sc(10, null, (f, s0, s1) => {
  const d = c(11, 'demons'), fl = c(11, 'flying'), ar = c(11, 'arrow'), ts = [d, fl, ar];
  const card = (i: number, kid: React.ReactNode) => { const t = ts[i], k = f < t - 8 ? 0.4 : 1; return <g key={i} transform={`translate(${400 + i * 560} 500) scale(${(f < s0 - 6 + i * 4 ? 0.01 : pop(f, s0 - 6 + i * 4, 14)) * (1 + 0.06 * pulse(f, t))}) rotate(${(i - 1) * 2.5})`}><g filter="url(#p2)"><path d={poly([[-240, -330], [240, -324], [236, 330], [-244, 324]])} fill="#ead6ae" /></g><path d={poly([[-218, -306], [218, -302], [214, 306], [-222, 302]])} fill={['#8a3a2a', '#3a5a78', '#c8782a'][i]} /><g opacity={f < t - 8 ? 0 : 1} transform={`scale(${f < t - 8 ? 0.01 : pop(f, t - 8, 14) * k})`}>{kid}</g></g>; };
  return {
    m: 'forge', cam: [[s0, {z: 1.0, y: 500}], [s1 + 10, {z: 1.08, y: 500}]], sh: [[d, 8], [fl, 8], [ar, 12]], pc: '#ffb060', L: [{x: 960, y: 480, r: 800, k: 0.6}],
    el: <><Hills y={920} amp={70} col="#5c2a26" f={f} seed={4} />
      {card(0, [1, 2, 0].map((i, j) => <Bro key={i} i={i} x={[-118, 118, 0][j]} y={284} s={j === 2 ? 0.74 : 0.62} f={f + i * 20} />))}
      {card(1, MATS.map((m, i) => <City key={m} x={[-70, 60, -50][i]} y={-120 + i * 185} s={0.38} mat={m} f={f + i * 20} />))}
      {card(2, <g transform="rotate(-52)"><ArrowT x={-225} y={0} s={1.08} f={f} fire={0.5} vish={1} glow={1} /></g>)}</>,
  };
});
// 12 evil burns, the gods cheer; Tripurantaka
const F2a = sc(12, null, (f, s0, s1) => {
  const b = c(12, 'burns'), ch = c(12, 'cheer'), k = ramp(f, b - 4, b + 14);
  return {
    m: 'blood', cam: [[s0, {z: 1.0, y: 480}], [s1 + 10, {z: 1.12, y: 520}]], sh: [[b, 14]], pc: '#ff8a4a', pn: 40, L: [{x: 960, y: 380, r: 700, c: '#ff7a2a', k: 0.4 + 0.6 * k}],
    el: <><Trio f={f} cx={960} cy={420} R={0.95} s={0.62} burn={k} lit={k > 0.5 ? 0 : 1} /><Gnd y={920} col="#371314" /><Gods xs={[150, 400, 660, 1260, 1520, 1770]} y={970} s={0.62} f={f} t={ch - 16} gap={2} aL={[150 + 12 * Math.sin(f / 4), 12]} aR={[150 + 12 * Math.cos(f / 4), 12]} /></>,
  };
});
const F2b = sc(12, 'shiva', (f, s0, s1) => {
  const t = c(12, 'tripurantaka'), en = c(12, 'ended'), k = f < t - 4 ? 0.01 : pop(f, t - 4, 16);
  return {
    m: 'heaven', cam: [[s0, {z: 1.0, y: 500}], [t, {z: 1.12, y: 480}], [s1 + 10, {z: 1.2, y: 490}]], sh: [[t, 14]], pc: '#ffd77a', pn: 34, L: [{x: 960, y: 420, r: 640, k: 0.9}],
    el: <><path d={rays(960, 440, 180, 1500, 18, -f / 300, 0.06)} fill="#ffe0a0" opacity={0.3} /><g opacity={ramp(f, en - 10, en + 10)}>{([[330, 420, 0], [1590, 420, 1], [330, 760, 2]] as const).map(([x, y, i]) => <City key={i} x={x} y={y} s={0.42} mat={MATS[i]} f={f} burn={0.9} lit={0} />)}</g><Gnd y={905} col="#5f411f" />
      <Archer x={920} y={915} s={1.05} f={f} draw={0} aim={0} hold={false} halo={1} /><g transform={`translate(960 775) scale(${k})`}><Tag x={0} y={0} text="Tripurantaka" size={74} /></g><Ring x={960} y={480} r={860} k={lin(f, t, t + 30)} w={18} /></>,
  };
});
// 13 what the short version leaves out
const F3 = sc(13, null, (f, s0, s1) => {
  const p = c(13, 'purana'), th = c(13, 'something'), le = c(13, 'leaves'), k = ramp(f, th, le);
  return {
    m: 'void', cam: [[s0, {z: 1.05, y: 540}], [s1 + 10, {z: 1.45, y: 560}]], pc: '#ffd36b', L: [{x: 960, y: 560, r: 560, c: '#ffd36b', k: 0.4 + 0.6 * k}],
    el: <><Stars f={f} /><Manuscript x={960} y={620 + 90 * k} s={1.7} glow={0.9} /><g transform={`rotate(${-13 * k} 480 540) translate(0 ${-130 * k})`}><Manuscript x={960} y={580} s={1.7} glow={0.3} /></g>
      <g opacity={ramp(f, p - 8, p + 6) * (1 - 0.0 * k)}><Tag x={960} y={812} text="Shiva Purana" size={48} /></g>
      <g opacity={k}>{[0, 1, 2].map((i) => <Bro key={i} i={i} x={800 + i * 160} y={650} s={0.3} f={f + i * 10} pose="kneel" aL={NAM} aR={NAM} />)}</g><Ring x={960} y={560} r={600} k={lin(f, le, le + 26)} /></>,
  };
});
// 14 they loved Shiva
const F4 = sc(14, null, (f, s0, s1) => {
  const l = c(14, 'loved'), sh = c(14, 'shiva');
  return {
    m: 'heaven', cam: [[s0, {z: 1.15, y: 600}], [s1 + 10, {z: 1.4, y: 620}]], pc: '#ffb84a', pn: 36, L: [{x: 960, y: 640, r: 620, c: '#ffb84a', k: 0.9}],
    el: <><Shrine x={960} y={860} s={1.5} f={f} lit={0.6} /><Gnd y={880} col="#4e351a" /><Linga x={960} y={890} s={1.15} f={f} lit={ramp(f, s0 - 4, l + 6)} />
      {[[470, 0], [1450, 1], [250, 2]].map(([x, i]) => <Bro key={i} i={i} x={x} y={920} s={0.85} f={f + i * 20} pose="kneel" flip={x > 960} bend={16} aL={NAM} aR={NAM} />)}
      {[600, 1320, 700, 1220].map((x, i) => <Lamp key={i} x={x} y={960 - (i % 2) * 12} s={0.9} f={f + i * 9} lit={ramp(f, l + i * 3, l + 8 + i * 3)} />)}<Ring x={960} y={720} r={700} k={lin(f, sh, sh + 28)} /></>,
  };
});
// 15 three brothers
const B1 = sc(15, null, (f, s0, s1) => {
  const t = c(15, 'three');
  return {
    m: 'forge', cam: [[s0, {z: 1.0, y: 520}], [s1 + 10, {z: 1.15, y: 500}]], sh: [[t, 10]], pc: '#ff8a2a', L: [{x: 960, y: 480, r: 640, k: 0.8}],
    el: <><Ridge y={790} amp={150} col="#4a2024" off={100} seed={3} /><Gnd y={900} col="#3a1a1e" />{[1, 0, 2].map((i, j) => { const k = out(f, s0 - 8 + j * 7, s0 + 10 + j * 7); return <Bro key={i} i={i} x={[560, 960, 1360][j]} y={915 + 160 * (1 - k) - 14 * pulse(f, t + j * 4, 4, 14)} s={i === 0 ? 1.15 : 1.02} f={f + i * 20} o={k} aL={[24, 20]} aR={[24, 20]} />; })}</>,
  };
});
// 16 Taraka who terrified heaven, killed by Skanda
const B2a = sc(16, null, (f, s0, s1) => {
  const t = c(16, 'taraka'), te = c(16, 'terrified'), k = out(f, s0 - 6, t + 8);
  return {
    m: 'gore', cam: [[s0, {z: 1.0, y: 520}], [s1 + 10, {z: 1.15, y: 470}]], sh: [[t, 14], [te, 16]], pc: '#ff5a2a', pn: 34, L: [{x: 960, y: 420, r: 760, c: '#ff4a1e', k: 0.9}, {x: 960, y: 800, r: 800, c: '#c87a4a', k: 0.5}],
    el: <><Taraka x={960} y={1260 + 200 * (1 - k)} s={1.75} f={f} aL={[100 + 6 * Math.sin(f / 9), 60]} aR={[100 + 6 * Math.cos(f / 9), 60]} /><Clouds f={f} y={860} col="#6a2a20" n={9} r={120} seed={5} />
      {[180, 420, 1500, 1740].map((x, i) => { const u = ramp(f, te - 4, te + 30); return <God key={i} i={i} x={x + (x < 960 ? -1 : 1) * 260 * u} y={890} s={0.6} f={f} tilt={x < 960 ? -14 : 14} bend={(x < 960 ? -16 : 16) * u} aL={[110, 40]} aR={[110, 40]} />; })}
      <Gnd y={900} col="#2e1010" /><Tag x={960} y={820} text="Taraka" size={52} o={ramp(f, t, t + 8)} /></>,
  };
});
const B2b = sc(16, 'killed', (f, s0, s1) => {
  const k = c(16, 'killed'), sk = c(16, 'skanda'), fall = ramp(f, k + 4, sk + 10);
  return {
    m: 'blood', cam: [[s0, {z: 1.05, y: 500}], [s1 + 10, {z: 1.2, x: 840, y: 480}]], sh: [[k + 4, 20]], pc: '#ffb060', L: [{x: 620, y: 440, r: 520, c: '#ffc070', k: 0.9}, {x: 1400, y: 500, r: 440, c: '#ff4a1e', k: 0.7 * (1 - fall)}], front: <Flash f={f} t={k + 4} k={0.6} />,
    el: <><Ridge y={800} amp={110} col="#541d1b" off={500} seed={3} /><Gnd y={905} col="#451818" /><g transform={`rotate(${70 * fall} 1420 910)`} opacity={1 - 0.5 * fall}><Taraka x={1420} y={915} s={1.2} f={f} aL={[120, 40]} aR={[120, 40]} /></g>
      <Mount kind="peacock" x={250} y={905} s={1.35} f={f} /><Skanda x={600} y={915} s={1.02} f={f} aR={[mix(120, 88, ramp(f, k - 6, k)), 0]} holdR={<g />} />
      {(() => { const u = lin(f, k - 6, k + 4); return u < 1 ? <g transform={`translate(${mix(820, 1420, u)} ${mix(380, 480, u)}) rotate(98) scale(1.2)`}><path d={poly([[-6, 180], [6, 180], [6, -160], [-6, -160]])} fill="#8a5a2a" /><path d={poly([[-24, -160], [0, -280], [24, -160], [0, -140]])} fill="#fff0c0" filter="url(#glow)" /></g> : null; })()}
      <Shatter x={1420} y={480} t={k + 4} f={f} col="#e8b23a" n={18} s={1} /><Ring x={1420} y={480} r={620} k={lin(f, k + 4, k + 30)} col="#ffb060" w={20} /></>,
  };
});
// 17-18 remember that name: Shiva's own son
const B3 = sc(17, null, (f, s0, s1) => {
  const n = c(17, 'name'), sk = c(18, 'skanda'), sh = c(18, 'shiva'), so = c(18, 'son'), k = ramp(f, sh - 8, sh + 14);
  return {
    a: 'forge', b: 'heaven', k, cam: [[s0, {z: 1.3, y: 440}], [sk, {z: 1.25, y: 460}], [sh, {z: 1.05, y: 470}], [s1 + 10, {z: 1.12, y: 480}]], sh: [[sh, 10]], pc: '#ffc070', L: [{x: 960, y: 440, r: 640, c: '#ffc070', k: 0.9}],
    el: <><g opacity={k} transform={`translate(0 ${90 * (1 - k)})`}><Shiva x={960} y={1330} s={1.75} f={f} halo={1} aL={[40, 30]} aR={[40, 30]} /></g><Gnd y={905} col={mixHex('#3a1a1e', '#5f411f', k)} /><Skanda x={960} y={915} s={0.98 - 0.12 * k} f={f} /><Tag x={960} y={742} text="Skanda" size={60} o={ramp(f, n - 6, n + 4)} />
      <Ring x={960} y={440} r={620} k={lin(f, n, n + 24)} col="#ffc070" /><Ring x={960} y={440} r={820} k={lin(f, so, so + 28)} w={16} /></>,
  };
});
// 19 the cave on Meru
const P1 = sc(19, null, (f, s0, s1) => {
  const ca = c(19, 'cave'), me = c(19, 'meru'), pu = c(19, 'punish'), sit = ramp(f, pu - 10, pu + 8);
  return {
    m: 'void', cam: [[s0, {z: 1.0, y: 420}], [me, {z: 1.05, y: 480}], [s1 + 10, {z: 1.75, y: 740}]], pc: '#c9b8ff', L: [{x: 960, y: 760, r: 460, c: '#ffb060', k: 0.4 + 0.5 * sit}, {x: 960, y: 240, r: 700, c: '#ffd36b', k: 0.5}],
    el: <><Stars f={f} /><g filter="url(#p3)"><path d={poly([[200, 940], [520, 560], [660, 600], [860, 190], [960, 60], [1080, 220], [1230, 560], [1390, 520], [1740, 940]])} fill="#8a6a34" /><path d={poly([[860, 190], [960, 60], [1080, 220], [1020, 260], [960, 200], [900, 270]])} fill="#ffe0a0" /></g><path d={poly([[640, 940], [700, 700], [820, 600], [960, 570], [1110, 610], [1220, 720], [1270, 940]])} fill="#1a1428" filter="url(#p1)" /><Gnd y={920} col="#2f2752" />
      {[0, 1, 2].map((i) => { const w = lin(f, s0 - 10, ca + 20); return <Bro key={i} i={i} x={mix(200 + i * 110, 820 + i * 140, w)} y={928} s={0.5} f={f} pose={sit > 0.5 ? 'sit' : 'stand'} bend={sit > 0.5 ? 0 : 6 * Math.sin(f / 5 + i)} aL={sit > 0.5 ? [20, -80] : [20 + 20 * Math.sin(f / 5), 10]} aR={sit > 0.5 ? [20, -80] : [20 - 20 * Math.sin(f / 5), 10]} />; })}<Tag x={1330} y={330} text="Mount Meru" size={42} o={ramp(f, me - 4, me + 6)} /></>,
  };
});
// 20 fires in summer
const P2 = sc(20, null, (f, s0, s1) => {
  const fi = c(20, 'fires'), k = ramp(f, s0 - 6, fi + 8);
  return {
    m: 'forge', cam: [[s0, {z: 1.1, y: 540}], [s1 + 10, {z: 1.25, y: 560}]], sh: [[fi, 8]], pc: '#ff8a2a', pn: 44, L: [{x: 960, y: 640, r: 700, c: '#ff7a2a', k: 0.9}, {x: 960, y: 200, r: 460, c: '#ffd36b', k: 0.8}],
    el: <><SunD x={960} y={210} r={90} f={f * 3} /><Hills y={800} amp={60} col="#7e3f2a" f={f} seed={2} /><FireRow y={900} f={f} k={0.8 * k} h={360} n={9} /><Gnd y={895} col="#4a2024" />{[1, 0, 2].map((i, j) => <Bro key={i} i={i} x={560 + j * 400} y={940} s={0.95} f={f + i * 20} pose="sit" aL={[20, -80]} aR={[20, -80]} />)}{[360, 760, 1160, 1560].map((x, i) => <Flame key={i} x={x} y={970} w={110} h={230 * k} f={f + i * 20} seed={i} />)}</>,
  };
});
// 21 water in winter
const P3 = sc(21, null, (f, s0, s1) => {
  const w = c(21, 'winter');
  return {
    m: 'storm', cam: [[s0, {z: 1.1, y: 520}], [s1 + 10, {z: 1.2, y: 560}]], pc: '#f4fbff', pdown: true, pn: 60, L: [{x: 960, y: 360, r: 700, k: 0.9}],
    el: <><Peaks y={760} col="#4a6a80" h={440} seed={2} /><Sea y={760} f={f} col="#3f7288" amp={18} sp={0.6} seed={1} /><g>{[1, 0, 2].map((i, j) => <Bro key={i} i={i} x={560 + j * 400 + 2 * Math.sin(f * 1.3 + i)} y={1060} s={0.95} f={f + i * 20} aL={NAM} aR={NAM} />)}</g><Sea y={850} f={f} col="#2f6078" amp={22} sp={0.9} seed={4} o={0.94} />{[260, 700, 1130, 1650].map((x, i) => <path key={i} d={poly([[-70, 0], [-30, -22], [50, -16], [80, 6], [10, 22]])} transform={`translate(${x + 14 * Math.sin(f / 40 + i)} ${900 + (i % 2) * 50})`} fill="#e8f4fa" filter="url(#p0)" />)}<Ring x={960} y={840} r={700} k={lin(f, w, w + 28)} col="#e8f4fa" /></>,
  };
});
// 22 one foot, a hundred years; Brahma comes down
const oneFoot = (i: number, x: number, y: number, s: number, f: number, vine: number) => <g key={i}><g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#p1)"><path d={ribbon([[0, -300], [4, -150], [0, -10]], 54, 34) + ell(6, -6, 34, 12)} fill={['#8a4030', '#46607a', '#4d4658'][i]} /><path d={ribbon([[10, -290], [120, -200], [14, -150]], 52, 32)} fill={['#8a4030', '#46607a', '#4d4658'][i]} /><path d={poly([[-60, -310], [62, -310], [104, -190], [20, -230], [-54, -190]])} fill={['#d99a2a', '#b8c4d0', '#5e5a6a'][i]} /></g><Bro i={i} x={x} y={y} s={s} f={f + i * 20} noLegs aL={[158, 26]} aR={[158, 26]} />
  <path d={ribbon(bez([x - 60 * s, y], [x + 90 * s, y - 120 * s], [x - 100 * s, y - 260 * s], [x + 70 * s, y - 440 * s], 24, clamp(vine)), 10, 5)} fill="#5a8a4a" />{[0.25, 0.45, 0.65, 0.85].map((q, j) => vine > q ? <path key={j} d={ell(x + (j % 2 ? 40 : -30) * s, y - 420 * q * s, 17, 9)} fill="#6a9a46" /> : null)}</g>;
const P4 = sc(22, null, (f, s0, s1) => {
  const h = c(22, 'hundred'), y = c(22, 'years'), a = (f - s0) / 11;
  return {
    m: 'dawn', cam: [[s0, {z: 1.0, y: 500}], [s1 + 10, {z: 1.14, y: 520}]], pc: '#fff0c0', L: [{x: 960, y: 420, r: 700, c: '#fff0c0', k: 0.6}],
    el: <>{[0, 1].map((i) => { const q = a + i * Math.PI, xx = 960 + 860 * Math.cos(q), yy = 760 + 640 * Math.sin(q); return i ? <FullMoon key={i} x={xx} y={yy} r={62} /> : <SunD key={i} x={xx} y={yy} r={74} f={f} />; })}<Hills y={820} amp={90} col="#c88a60" f={f} seed={1} /><Gnd y={900} col="#a86a4a" />{[1, 0, 2].map((i, j) => oneFoot(i, 540 + j * 420, 915, 0.98, f, lin(f, h - 10, s1)))}<Ring x={960} y={500} r={800} k={lin(f, y, y + 30)} col="#a83e2a" /></>,
  };
});
const P5 = sc(22, 'brahma', (f, s0, s1) => {
  const b = c(22, 'brahma'), d = c(22, 'down'), k = out(f, b - 8, d + 12);
  return {
    m: 'heaven', cam: [[s0, {z: 1.05, y: 420}], [s1 + 10, {z: 1.12, y: 520}]], pc: '#ffd77a', pn: 36, L: [{x: 960, y: 400, r: 640, k: 0.5 + 0.5 * k}],
    el: <><path d={ribbon([[960, -200], [960, 900]], 200, 560)} fill="#ffe9a8" opacity={0.25 * k} /><Hills y={840} amp={60} col="#704e25" f={f} seed={2} /><Gnd y={900} col="#5f411f" /><g transform={`translate(0 ${-520 * (1 - k)})`}><Brahma x={960} y={760} s={0.98} f={f} halo={0.9} aR={[50, 80]} /><path d={blob([[700, 770], [800, 730], [960, 750], [1120, 730], [1220, 770], [1080, 800], [840, 800]])} fill="#f0a0a8" filter="url(#p1)" /></g>
      {[[400, 0], [1520, 1], [190, 2]].map(([x, i]) => <Bro key={i} i={i} x={x} y={920} s={0.82} f={f + i * 20} pose="kneel" flip={x > 960} bend={-6} aL={NAM} aR={NAM} />)}</>,
  };
});
// 23 we want never to die
const P6 = sc(23, null, (f, s0, s1) => {
  const n = c(23, 'never'), d = c(23, 'die');
  return {
    m: 'heaven', cam: [[s0, {z: 1.12, y: 530}], [s1 + 10, {z: 1.18, y: 490}]], sh: [[n, 8], [d, 10]], pc: '#ffd77a', L: [{x: 960, y: 500, r: 620, k: 0.8}],
    el: <><Hills y={800} amp={90} col="#704e25" f={f} seed={5} /><Gnd y={900} col="#5f411f" />{[1, 0, 2].map((i, j) => <Bro key={i} i={i} x={590 + j * 370} y={915} s={0.95} f={f + i * 20} aL={[mix(20, 140, out(f, n - 6 + j * 3, n + 8 + j * 3)), 12]} aR={[mix(20, 140, out(f, n - 6 + j * 3, n + 8 + j * 3)), 12]} tilt={-6} />)}
      <g opacity={ramp(f, d - 10, d + 4)} transform={`translate(960 190)`}><path d={line(Array.from({length: 50}, (_, i) => { const t = (i / 49) * Math.PI * 2; return [170 * Math.sin(t), 74 * Math.sin(t) * Math.cos(t)] as P; }))} fill="none" stroke="#ffe9a8" strokeWidth={20} filter="url(#glow)" strokeLinejoin="round" /></g></>,
  };
});
// 24-26 Brahma refuses
const P7 = sc(24, null, (f, s0, s1) => {
  const r = c(24, 'refuses'), n = c(25, 'nobody'), ch = c(26, 'choose'), k = ramp(f, r - 4, r + 8);
  return {
    m: 'heaven', cam: [[s0, {z: 1.25, y: 460}], [ch, {z: 1.4, y: 430}], [s1 + 10, {z: 1.2, y: 480}]], sh: [[r, 14]], pc: '#ffd77a', L: [{x: 960, y: 420, r: 620, k: 0.8}],
    el: <><Hills y={820} amp={70} col="#835c2c" f={f} seed={3} /><Gnd y={900} col="#5f411f" /><Brahma x={960} y={920} s={1.1} f={f} halo={0.9} aR={[mix(20, 60, k), mix(10, 116, k)]} aL={[mix(20, 80, ramp(f, ch - 6, ch + 8)), 20]} tilt={(f > n - 4 ? 7 * Math.sin((f - n) / 4.5) * (1 - ramp(f, n + 20, n + 36)) : 0)} />
      <g transform={`translate(960 130)`} opacity={(1 - ramp(f, r + 4, r + 30))}><path d={line(Array.from({length: 50}, (_, i) => { const t = (i / 49) * Math.PI * 2; return [150 * Math.sin(t), 64 * Math.sin(t) * Math.cos(t)] as P; }))} fill="none" stroke="#ffe9a8" strokeWidth={16} /></g><Shatter x={960} y={130} t={r} f={f} col="#ffe9a8" n={20} s={0.9} />
      <Ring x={1180} y={400} r={520} k={lin(f, r, r + 24)} w={18} />{[0, 1, 2].map((i) => <Glow key={i} x={540 + i * 0} y={520 - i * 120} r={36} k={0.7 * ramp(f, ch + i * 4, ch + 10 + i * 4)} />)}</>,
  };
});
// 27 three cities
const C1 = sc(27, null, (f, s0, s1) => {
  const t = c(27, 'three'), ci = c(27, 'cities');
  return {
    m: 'void', cam: [[s0, {z: 1.0, y: 500}], [s1 + 10, {z: 1.1, y: 480}]], sh: [[ci, 8]], pc: '#ffd36b', L: [{x: 960, y: 400, r: 700, c: '#ffd36b', k: 0.8}],
    el: <><Stars f={f} />{[1, 0, 2].map((i, j) => { const k = f < t - 6 + j * 4 ? 0.01 : pop(f, t - 6 + j * 4, 14), x = 480 + j * 480; return <g key={i}><path d={poly([[x - 40, 640], [x + 40, 640], [x + 180, 260], [x - 180, 260]])} fill={MC[MATS[i]].glow} opacity={0.2 * Math.min(1, k)} /><City x={x} y={430} s={0.62 * k} mat={MATS[i]} f={f + i * 20} build={1} /><Bro i={i} x={x} y={1130} s={0.95} f={f + i * 20} aL={[118, 20]} aR={[118, 20]} tilt={-4} /></g>; })}</>,
  };
});
// 28 gold, 29 silver, 30 iron
const C2 = sc(28, null, (f, s0, s1) => {
  const t = c(28, 'gold');
  return {
    m: 'heaven', cam: [[s0, {z: 1.0, y: 540}], [s1 + 10, {z: 1.15, y: 500}]], sh: [[t, 10]], pc: '#ffd77a', pn: 40, L: [{x: 960, y: 420, r: 680, k: 1}],
    el: <><path d={rays(960, 460, 200, 1500, 22, f / 260, 0.05)} fill="#ffe9a8" opacity={0.35} /><Clouds f={f} y={250} col="#835c2c" n={8} r={90} seed={3} o={0.7} /><City x={960} y={680} s={1.2} mat="gold" f={f} build={0.3 + 0.7 * lin(f, s0 - 6, t + 16)} glow={0.7} /><Clouds f={f} y={890} col="#a88a50" n={9} r={130} seed={6} dir={-1} /><Ring x={960} y={480} r={800} k={lin(f, t, t + 28)} w={18} /></>,
  };
});
const C3 = sc(29, null, (f, s0, s1) => {
  const t = c(29, 'silver');
  return {
    m: 'storm', cam: [[s0, {z: 1.0, x: 900, y: 500}], [s1 + 10, {z: 1.12, x: 1000, y: 500}]], sh: [[t, 10]], pc: '#d8ecff', L: [{x: 960, y: 420, r: 680, k: 1}],
    el: <><FullMoon x={1480} y={210} r={90} /><Clouds f={f} y={330} col="#4a6a80" n={9} r={110} seed={2} dir={2} /><City x={960} y={660} s={1.2} mat="silver" f={f} build={0.3 + 0.7 * lin(f, s0 - 6, t + 16)} glow={0.6} /><Clouds f={f} y={880} col="#5e7a8e" n={9} r={120} seed={8} dir={-3} />{Array.from({length: 7}, (_, i) => <path key={i} d={poly([[-26, 12 * Math.sin(f / 4 + i)], [0, 0], [26, 12 * Math.sin(f / 4 + i)], [0, 8]])} transform={`translate(${260 + i * 60 + (f - s0) * 3} ${300 - (i % 3) * 34})`} fill="#e8f0f6" />)}<Ring x={960} y={460} r={800} k={lin(f, t, t + 28)} col="#d8ecff" w={18} /></>,
  };
});
const C4 = sc(30, null, (f, s0, s1) => {
  const t = c(30, 'iron');
  return {
    m: 'forge', cam: [[s0, {z: 1.15, y: 520}], [s1 + 10, {z: 1.02, y: 520}]], sh: [[t, 14]], pc: '#ff8a2a', L: [{x: 960, y: 520, r: 680, k: 0.9}],
    el: <><Ridge y={760} amp={190} col="#5c2a26" off={400} seed={3} /><City x={960} y={810} s={1.25} mat="iron" f={f} build={0.3 + 0.7 * lin(f, s0 - 6, t + 14)} bob={0} glow={0.6} /><path d={poly([[-900, 830], [2900, 830], [2900, 2000], [-900, 2000]])} fill="#3a1a1e" filter="url(#p1)" />{[300, 520, 1400, 1640].map((x, i) => <Flame key={i} x={x} y={900} w={60} h={120} f={f + i * 20} seed={i} />)}<Ring x={960} y={560} r={800} k={lin(f, t, t + 28)} col="#ff9a5a" w={18} /></>,
  };
});
// 31 always apart
const orbit = (f: number, sp: number, cx = 960, cy = 480): P[] => [0, 1, 2].map((i) => [cx + (620 - 60 * i) * Math.cos(f / sp + i * 2.09), cy + (190 + 20 * i) * Math.sin(f / sp + i * 2.09)] as P);
const C5 = sc(31, null, (f, s0, s1) => {
  const a = c(31, 'apart'), p = orbit(f, 26);
  return {
    m: 'void', cam: [[s0, {z: 1.05, y: 480}], [s1 + 10, {z: 0.98, y: 480}]], pc: '#c9b8ff', L: [{x: 960, y: 480, r: 700, k: 0.8}],
    el: <><Stars f={f} /><path d={ell(960, 480, 600, 200)} fill="none" stroke="#c9b8ff" strokeWidth={5} strokeDasharray="4 22" strokeDashoffset={-f * 2} opacity={0.8} />{[0, 1, 2].map((i) => i).sort((q, r) => p[q][1] - p[r][1]).map((i) => <City key={i} x={p[i][0]} y={p[i][1] + 90} s={0.4 + 0.18 * (p[i][1] - 290) / 380} mat={MATS[i]} f={f} bob={0} />)}<Ring x={960} y={480} r={760} k={lin(f, a, a + 28)} col="#c9b8ff" /></>,
  };
});
// 32 once in a thousand years; the moon in one star; a single line
const C6a = sc(32, null, (f, s0, s1) => {
  const o = c(32, 'once'), t = c(32, 'thousand'), md = c(32, 'midday'), k = lin(f, s0, md);
  return {
    m: 'dawn', cam: [[s0, {z: 1.02, y: 440}], [s1 + 10, {z: 1.08, y: 410}]], sh: [[t, 8]], pc: '#fff0c0', L: [{x: 960, y: 420, r: 700, c: '#fff0c0', k: 0.6}],
    el: <><Hills y={880} amp={70} col="#c88a60" f={f} seed={2} /><path d={rays(960, 480, 330, 372, 40, 0, 0.02)} fill="#8a4a2e" /><path d={circ(960, 480, 324)} fill="#e6bc84" filter="url(#p2)" /><path d={circ(960, 480, 292)} fill="#f6dcb0" />
      {Array.from({length: 12}, (_, i) => <path key={i} d={circ(960 + 262 * Math.sin(i * 0.5236), 480 - 262 * Math.cos(i * 0.5236), i ? 9 : 17)} fill="#a83e2a" />)}<path d={ribbon([[960, 480], [960 + 235 * Math.sin(k * 25.13), 480 - 235 * Math.cos(k * 25.13)]], 16, 5)} fill="#5c1e1c" filter="url(#p0)" /><path d={circ(960, 480, 20)} fill="#5c1e1c" />
      <g transform={`rotate(${mix(-80, 0, ramp(f, s0, md))} 960 900)`}><SunD x={960} y={96} r={62} f={f} /></g><Glow x={960} y={96} r={110} k={0.6 * ramp(f, md - 4, md + 6)} /><Tag x={960} y={590} text="once in 1,000 years" size={40} o={ramp(f, o, t + 6)} /></>,
  };
});
const C6b = sc(32, 'moon', (f, s0, s1) => {
  const st = c(32, 'star'), k = ramp(f, s0, st + 4);
  return {
    m: 'void', cam: [[s0, {z: 1.1, y: 460}], [s1 + 10, {z: 1.35, y: 420}]], pc: '#f4ecd0', L: [{x: 960, y: 380, r: 560, c: '#e8e2ff', k: 0.9}],
    el: <><Stars f={f} n={70} h={900} /><Star x={1090} y={380} r={64} f={f} k={0.6 + 0.6 * k} /><FullMoon x={mix(380, 900, k)} y={mix(620, 400, k)} r={150} /><Ring x={1090} y={380} r={560} k={lin(f, st, st + 28)} col="#fff4d0" /><Hills y={900} amp={60} col="#1f1938" f={f} seed={3} /></>,
  };
});
const C6c = sc(32, 'would', (f, s0, s1) => {
  const sl = c(32, 'slide'), li = c(32, 'line'), al = ramp(f, sl - 6, li + 4), p = trioAt(f, al, 960, 480, 0.8);
  return {
    m: 'heaven', cam: [[s0, {z: 1.0, y: 480}], [s1 + 10, {z: 1.1, y: 470}]], sh: [[li + 4, 14]], pc: '#ffd77a', L: [{x: 960, y: 440, r: 700, k: 0.9}],
    el: <><path d={ribbon([[960, -200], [960, 1300]], 90 * al, 90 * al)} fill="#fff0b0" opacity={0.4 * al} />{p.map((q, i) => <City key={i} x={q[0]} y={q[1] + 80} s={0.43} mat={MATS[i]} f={f} bob={1 - al} />)}<Ring x={960} y={470} r={900} k={lin(f, li + 4, li + 32)} w={20} /><Clouds f={f} y={990} col="#704e25" n={9} r={110} seed={3} /></>,
  };
});
// 33 one god, one arrow
const C7 = sc(33, null, (f, s0, s1) => {
  const de = c(33, 'destroyed'), g = c(33, 'god'), a = c(33, 'arrow');
  return {
    m: 'blood', cam: [[s0, {z: 1.05, y: 480}], [s1 + 10, {z: 1.15, y: 500}]], sh: [[de, 10], [a, 14]], pc: '#ff8a4a', L: [{x: 960, y: 460, r: 720, c: '#ff8a3a', k: 0.8}],
    el: <><Trio f={f} al={1} cx={mix(960, 1430, ramp(f, g - 30, g))} cy={560} R={0.76} s={0.4} burn={0.35 * pulse(f, de, 6, 40)} /><Gnd y={920} col="#451818" /><g opacity={ramp(f, g - 14, g)}><Archer x={420} y={925} s={0.95} f={f} draw={ramp(f, g, a + 6)} aim={6} vish={0} halo={0.2} hold={f > a - 6} /></g>
      <path d={line([[840, 470], [1840, 400]])} stroke="#ffd36b" strokeWidth={5} strokeDasharray="18 18" strokeDashoffset={-f * 3} opacity={ramp(f, a, a + 10)} /><Ring x={1430} y={440} r={600} k={lin(f, a, a + 26)} col="#ffb060" w={18} /></>,
  };
});
// 34 which god would you choose?
const D1 = sc(34, null, (f, s0, s1) => {
  const w = c(34, 'which'), y = c(34, 'you'), q = [w, w + 8, y - 4, y + 6];
  return {
    m: 'dark', cam: [[s0, {z: 1.0, y: 500}], [s1 + 10, {z: 1.12, y: 490}]], pc: '#ffcf80', L: [{x: 960, y: 420, r: 900, c: '#8a78b0', k: 0.8}],
    el: <><Gnd y={905} col="#241c30" />{[330, 750, 1170, 1590].map((x, i) => { const k = ramp(f, q[i] - 6, q[i] + 6), P0 = [Indra, Vishnu, Brahma, Shiva][i]; return <g key={i}><path d={poly([[x - 60, -100], [x + 60, -100], [x + 190, 905], [x - 190, 905]])} fill="#ffe9a8" opacity={0.16 * k} /><g opacity={0.35 + 0.65 * k}><P0 x={x} y={915} s={0.88} f={f + i * 15} halo={0.7 * k} /></g></g>; })}<ArrowT x={730} y={130 + 10 * Math.sin(f / 12)} s={1.05} f={f} glow={0.9} /></>,
  };
});
// 35-36 they choose Shiva
const D2 = sc(35, null, (f, s0, s1) => {
  const s = c(35, 'shiva'), te = c(36, 'text'), k = ramp(f, s - 8, s + 8);
  return {
    a: 'dark', b: 'heaven', k: 0.85 * k, cam: [[s0, {z: 1.05, y: 480}], [s, {z: 1.2, y: 460}], [s1 + 10, {z: 1.15, y: 470}]], sh: [[s, 14]], pc: '#ffd77a', L: [{x: 960, y: 400, r: 660, k: 0.5 + 0.5 * k}],
    el: <><path d={rays(960, 400, 190, 1500, 20, f / 280, 0.05)} fill="#ffe9a8" opacity={0.3 * k} /><Gnd y={905} col="#4a3424" /><Shiva x={960} y={915} s={1.12} f={f} halo={1} aL={[40, 100]} aR={[40, 100]} />{[[430, 0], [1490, 1], [220, 2]].map(([x, i]) => <Bro key={i} i={i} x={x} y={920} s={0.85} f={f + i * 20} flip={x > 960} aR={[92, 6]} />)}<Ring x={960} y={400} r={820} k={lin(f, s, s + 30)} w={20} />
      <g opacity={ramp(f, te - 6, te + 8)}><Manuscript x={960} y={810} s={0.9} glow={1} /></g></>,
  };
});
// 37 he has no quarrel with us
const D3 = sc(37, null, (f, s0, s1) => {
  const q = c(37, 'quarrel'), u = c(37, 'us');
  return {
    m: 'dawn', cam: [[s0, {z: 1.15, y: 520}], [s1 + 10, {z: 1.3, y: 500}]], pc: '#fff0c0', L: [{x: 960, y: 480, r: 640, c: '#fff0c0', k: 0.7}],
    el: <><Hills y={800} amp={90} col="#d8a070" f={f} seed={1} /><Gnd y={900} col="#b87a54" />{[1, 0, 2].map((i, j) => <Bro key={i} i={i} x={590 + j * 370} y={915} s={i === 0 ? 1.05 : 0.95} f={f + i * 20} aL={i === 0 ? [mix(14, 62, ramp(f, q - 8, q + 4)), 8] : [16, 10]} aR={i === 0 ? [mix(14, 62, ramp(f, q - 8, q + 4)), 8] : [16, 10]} tilt={(i === 0 ? 5 : 3) * Math.sin(f / 9 + i)} />)}<Glow x={960} y={600} r={80} k={0.6 * pulse(f, u, 6, 30)} /></>,
  };
});
// 38 we worship him; 39 how could he ever burn us?
const D4 = sc(38, null, (f, s0, s1) => {
  const w = c(38, 'worship'), b = c(39, 'burn');
  return {
    a: 'heaven', b: 'blood', k: 0.6 * pulse(f, b, 8, 40), cam: [[s0, {z: 1.1, y: 580}], [s1 + 10, {z: 1.3, y: 600}]], sh: [[b, 8]], pc: '#ffb84a', pn: 34, L: [{x: 960, y: 620, r: 640, c: '#ffb84a', k: 0.9}],
    el: <><Shrine x={960} y={850} s={1.45} f={f} /><Gnd y={880} col="#4e351a" /><Linga x={960} y={890} s={1.1} f={f} /><Bro i={0} x={560} y={920} s={0.95} f={f} aR={[74 + 8 * Math.sin(f / 7), 26 + 10 * Math.cos(f / 7)]} holdR={<g transform="rotate(-100)"><Lamp x={0} y={20} s={0.9} f={f} /></g>} /><Folk i={1} x={1370} y={920} s={0.8} f={f} aL={NAM} aR={NAM} /><Folk i={4} x={1580} y={920} s={0.8} f={f + 9} pose="kneel" flip aL={NAM} aR={NAM} /><Folk i={3} x={290} y={920} s={0.76} f={f + 9} aL={NAM} aR={NAM} />
      <FireRow y={1000} f={f} k={0.5 * pulse(f, b, 8, 40)} h={260} n={9} /><Ring x={960} y={700} r={640} k={lin(f, w, w + 26)} /></>,
  };
});
// 40-41 the perfect fortress, locked with friendship
const D5 = sc(40, null, (f, s0, s1) => {
  const pe = c(41, 'perfect'), fo = c(41, 'fortress'), lo = c(41, 'lock'), fr = c(41, 'friendship'), z = ramp(f, lo - 14, lo + 4);
  return {
    m: 'void', cam: [[s0, {z: 0.98, y: 470}], [fo, {z: 1.1, y: 480}], [lo, {z: 1.5, y: 560}], [s1 + 10, {z: 1.7, y: 560}]], sh: [[fo, 12], [lo, 16]], pc: '#c9b8ff', L: [{x: 960, y: 560, r: 640, c: '#9fc4ff', k: 0.4 + 0.6 * z}, {x: 960, y: 300, r: 700, c: '#ffd36b', k: 0.5}],
    el: <><Stars f={f} /><City x={960} y={760} s={1.55} mat="gold" f={f} bob={0} glow={0.5} />{[0, 1, 2].map((i) => <path key={i} d={ell(960, 500, 560 + i * 60, 380 + i * 40)} fill="none" stroke="#9fc4ff" strokeWidth={8 - i * 2} strokeDasharray={`${70 - i * 16} 26`} strokeDashoffset={(i % 2 ? 1 : -1) * f * 1.6} opacity={0.8 * ramp(f, pe - 10 + i * 6, fo + i * 4)} />)}
      <Lock x={960} y={mix(300, 600, z)} s={(f < lo - 14 ? 0.01 : pop(f, lo - 14, 18)) * 0.82} f={f} glow={0.4 + 0.6 * ramp(f, fr - 8, fr + 8)} /><Ring x={960} y={600} r={700} k={lin(f, fr, fr + 28)} col="#d8ecff" w={18} /></>,
  };
});
export const TR1: SceneDef[] = [H1, H2a, H2b, H3, H4, H5a, H5b, Q1, Q2, Q3, Q4, F1, F2a, F2b, F3, F4, B1, B2a, B2b, B3, P1, P2, P3, P4, P5, P6, P7, C1, C2, C3, C4, C5, C6a, C6b, C6c, C7, D1, D2, D3, D4, D5];
void Nandi; void Altar; void Palace; void Hourglass; void LeafCup; void lerpP; void hash; void sS;
