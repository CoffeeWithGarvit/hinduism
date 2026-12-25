/** Tripura, part 2: the cities, the first refusal, Vishnu's force, the false teacher (sentences 42-78) */
import React from 'react';
import {sc, Gnd, Glow, pulse} from './vhelp';
import {cue as c, sS} from '../lib/time';
import {ramp, out, pop, mix, lin, hash, clamp} from '../lib/anim';
import {City, Trio, MATS, MC, Bro, Folk, Taraka, Skanda, Maya, Rod, Teacher, Linga, Shrine, FireRow, Lock, Stars, FullMoon, SunD, Shiva, Vishnu, Brahma, God, Indra, Narada, Moth, Spirit, WishTree, Slab, Flash, Sea, blob, mixHex, NAM, ArrowT, Archer} from '../kit/tkit';
import {Peaks, Altar} from '../kit/bhkit';
import {Manuscript, Ring, Clouds, Hills, Tag, Lamp, Flame, Scroll, Gate, River, Trident, Bolt, Lotus} from './trprops';
import {Ridge, Shatter, Dust} from './bh';
import {Gods} from './vh1';
import {poly, circ, ell, ribbon, bez, P, line, rays} from '../kit/geo';
import {SceneDef} from './common';

/** a street of the golden city: house fronts, small shrines, lamps on strings. lit 0..1; dark falls as it goes */
export const Street: React.FC<{f: number; lit: number; off?: number; y?: number; shrines?: boolean}> = ({f, lit, off = 0, y = 880, shrines = true}) => {
  const wall = mixHex('#4a3a4a', '#c08a3a', lit), wall2 = mixHex('#3a2f42', '#a06a2e', lit), roof = mixHex('#5a4656', '#e0ae4a', lit), win = lit > 0.5 ? '#fff0b0' : '#241c30';
  return <g>
    <g filter="url(#p2)">{Array.from({length: 9}, (_, i) => { const x = -340 + i * 330 - (off % 330), h = 330 + 120 * hash(i + Math.floor(off / 330), 7); return <g key={i}><path d={poly([[x, y], [x + 290, y], [x + 284, y - h], [x + 6, y - h]])} fill={i % 2 ? wall : wall2} /><path d={blob([[x - 10, y - h], [x + 30, y - h - 70], [x + 145, y - h - 130], [x + 260, y - h - 70], [x + 300, y - h]])} fill={roof} />
      {[0, 1].map((j) => <path key={j} d={`M${x + 52 + j * 120},${y - h + 150} l0,-52 q32,-44 64,0 l0,52Z`} fill={win} />)}<path d={`M${x + 100},${y} l0,-110 q45,-70 90,0 l0,110Z`} fill={mixHex('#1a1424', '#5a2a16', lit)} /></g>; })}</g>
    {Array.from({length: 22}, (_, i) => { const x = -100 + i * 100, yy = 300 + 46 * Math.sin((i % 7) / 6 * Math.PI); return <g key={i}><path d={circ(x, yy, 11)} fill={lit > (i % 5) / 5 + 0.05 ? '#ffd97a' : '#4a4058'} />{lit > (i % 5) / 5 + 0.05 && <path d={circ(x, yy, 26)} fill="#ffb84a" opacity={0.3 + 0.1 * Math.sin(f / 6 + i)} />}</g>; })}
    <path d={line(Array.from({length: 22}, (_, i) => [-100 + i * 100, 290 + 46 * Math.sin((i % 7) / 6 * Math.PI)] as P))} fill="none" stroke={mixHex('#3a3048', '#8a5a2a', lit)} strokeWidth={4} />
    {shrines && null}
  </g>;
};

// 42 Maya raises the cities
const A1 = sc(42, null, (f, s0, s1) => {
  const m = c(42, 'maya'), r = c(42, 'raises'), ci = c(42, 'cities'), k = lin(f, r - 10, ci + 14);
  return {
    m: 'forge', cam: [[s0, {z: 1.2, x: 760, y: 520}], [r, {z: 1.0, x: 960, y: 480}], [s1 + 10, {z: 1.06, x: 1000, y: 470}]], sh: [[r, 10], [ci, 12]], pc: '#ffb060', pn: 36, L: [{x: 1260, y: 420, r: 620, c: '#ffc84a', k: 0.5 + 0.5 * k}],
    el: <><Ridge y={800} amp={110} col="#4a2024" off={100} seed={3} />{([[1180, 640, 0.95, 0], [1640, 380, 0.48, 1], [860, 330, 0.42, 2]] as const).map(([x, y, s, i]) => <City key={i} x={x} y={y + 120 * (1 - out(k, 0, 1))} s={s} mat={MATS[i]} f={f} build={clamp(k * 1.5 - i * 0.2)} lit={k > 0.9 ? 1 : 0} />)}<Gnd y={905} col="#3a1a1e" />
      <Maya x={420} y={920} s={1.08} f={f} aR={[mix(30, 130, ramp(f, r - 8, r + 6)), 14]} aL={[30, 40]} holdR={<Rod s={0.9} />} /><Tag x={420} y={820} text="Maya" size={48} o={ramp(f, m, m + 8)} /><Dust x={1100} y={890} f={f} k={k * (1 - k) * 4} col="#a87a5a" n={9} /><Ring x={1180} y={500} r={760} k={lin(f, ci, ci + 26)} /></>,
  };
});
// 43 gardens, rivers, wishing trees
const A2 = sc(43, null, (f, s0, s1) => {
  const g = c(43, 'gardens'), ri = c(43, 'rivers'), w = c(43, 'wishing');
  return {
    m: 'forest', cam: [[s0, {z: 1.0, x: 860, y: 500}], [s1 + 10, {z: 1.12, x: 1060, y: 520}]], pc: '#ffe6a8', leaf: true, pdown: true, pn: 30, L: [{x: 960, y: 420, r: 700, c: '#ffe6a8', k: 1}],
    el: <><City x={960} y={640} s={0.85} mat="gold" f={f} bob={0} /><Hills y={760} amp={70} col="#4a7a4e" f={f} seed={2} /><River y={mix(1100, 810, out(f, ri - 8, ri + 14))} f={f} col="#6ab8cc" w={90} /><Gnd y={900} col="#2f5a38" />{[260, 700, 1250, 1690].map((x, i) => { const t = (i % 2 ? w : g) - 6 + i * 2; return <WishTree key={i} x={x} y={930 + (i % 2) * 14} s={(f < t ? 0.01 : pop(f, t, 16)) * (i % 2 ? 1.12 : 0.86)} f={f + i * 20} lit={ramp(f, w - 4, w + 8)} />; })}
      {[480, 960, 1480].map((x, i) => <Lotus key={i} x={x} y={870} s={0.55 * (f < ri + i * 4 ? 0.01 : pop(f, ri + i * 4, 14))} />)}{[0, 1, 2].map((i) => <path key={i} d={poly([[-22, 10 * Math.sin(f / 3 + i)], [0, 0], [22, 10 * Math.sin(f / 3 + i)], [0, 8]])} transform={`translate(${500 + i * 80 + (f - s0) * 3} ${260 - i * 26})`} fill="#f6ecd2" />)}</>,
  };
});
// 43b everywhere you look, temples to Shiva
const A3 = sc(43, 'everywhere', (f, s0, s1) => {
  const e = c(43, 'everywhere'), t = c(43, 'temples'), sh = c(43, 'shiva');
  const T: [number, number, number][] = [[960, 860, 1.05], [520, 830, 0.8], [1400, 830, 0.8], [180, 790, 0.62], [1740, 790, 0.62], [720, 700, 0.44], [1200, 700, 0.44], [380, 660, 0.36], [1540, 660, 0.36]];
  return {
    m: 'heaven', cam: [[s0, {z: 1.35, y: 640}], [s1 + 10, {z: 1.0, y: 520}]], pc: '#ffd77a', pn: 34, L: [{x: 960, y: 560, r: 760, c: '#ffb84a', k: 0.9}],
    el: <><Hills y={660} amp={90} col="#835c2c" f={f} seed={3} />{T.map((_, j) => T.length - 1 - j).map((i) => { const [x, y, s] = T[i], a = i < 1 ? s0 - 10 : e - 6 + i * 4; return <Shrine key={i} x={x} y={y} s={s * (f < a ? 0.01 : pop(f, a, 14))} f={f + i * 9} mat={i % 3 === 1 ? 'silver' : 'gold'} lit={ramp(f, t - 8 + i * 2, t + 4 + i * 2)} />; })}<Gnd y={885} col="#5f411f" />{[300, 660, 1260, 1620].map((x, i) => <Folk key={i} i={i} x={x} y={940} s={0.55} f={f + i * 13} aL={NAM} aR={NAM} flip={x > 960} />)}<Ring x={960} y={640} r={800} k={lin(f, sh, sh + 28)} /></>,
  };
});
// 44 the sons rule by the teachings of the god whose son killed their father
const A4 = sc(44, null, (f, s0, s1) => {
  const so = c(44, 'sons'), te = c(44, 'teachings'), sn = c(44, 'son', 1), fa = c(44, 'father'), g = ramp(f, sn - 14, fa + 4);
  return {
    a: 'heaven', b: 'blood', k: 0.85 * g, cam: [[s0, {z: 1.1, y: 520}], [te, {z: 1.1, y: 500}], [s1 + 10, {z: 1.0, y: 440}]], sh: [[fa, 12]], pc: '#ffd77a', L: [{x: 960, y: 420, r: 640, c: mixHex('#ffd77a', '#ff7a3a', g), k: 0.9}],
    el: <><g opacity={0.75 * g}><Skanda x={700} y={1130} s={1.55} f={f} skin="#7a2c22" cloth="#7a2c22" cloth2="#9a3a2a" collar={false} halo={0.4} aR={[88, 0]} holdR={<g />} /><Taraka x={1420} y={1130} s={1.45} f={f} skin="#3a1216" cloth="#3a1216" cloth2="#5a1a1e" collar={false} bend={18 * ramp(f, fa - 6, fa + 8)} /></g>
      <g opacity={1 - 0.85 * g}><Manuscript x={960} y={230} s={0.9 * (f < te - 8 ? 0.01 : pop(f, te - 8, 14))} glow={1} /></g><Gnd y={900} col="#4e2a1a" /><path d={poly([[560, 900], [1360, 900], [1300, 840], [620, 840]])} fill="#c8902e" filter="url(#p1)" />
      {[1, 0, 2].map((i, j) => <g key={i}><path d={blob([[830 + (j - 1) * 330, 850], [840 + (j - 1) * 330, 560], [960 + (j - 1) * 330, 480], [1080 + (j - 1) * 330, 560], [1090 + (j - 1) * 330, 850]])} fill={['#8a94a2', '#a87420', '#4a4654'][j]} filter="url(#p1)" /><Bro i={i} crown x={960 + (j - 1) * 330} y={860} s={0.92} f={f + i * 20} pose="sit" aL={[26, 30]} aR={[26, 30]} tilt={-5 * g} /></g>)}<Glow x={960} y={600} r={70} k={0.4 * pulse(f, so, 5, 24)} /></>,
  };
});
// 45 they drive the gods out
const A5 = sc(45, null, (f, s0, s1) => {
  const d = c(45, 'drive'), g = c(45, 'gods'), w = c(45, 'worlds'), u = ramp(f, d, s1 + 6);
  return {
    m: 'storm', cam: [[s0, {z: 1.0, y: 500}], [s1 + 10, {z: 1.14, x: 1060, y: 520}]], sh: [[d, 14], [w, 8]], pc: '#d8ecff', L: [{x: 500, y: 460, r: 560, c: '#ff8a4a', k: 0.7}, {x: 1300, y: 420, r: 560, k: 0.6}],
    el: <><Clouds f={f} y={200} col="#335266" n={8} r={130} seed={4} /><Gate x={300} y={900} s={0.8} open={0.6} /><Gnd y={900} col="#2a4252" />{[0, 1, 2].map((i) => <Bro key={i} i={i} x={330 + i * 190 + 60 * u} y={920} s={0.92} f={f + i * 20} aR={[88 + 8 * Math.sin(f / 6 + i), 0]} holdR={<g><path d={poly([[-7, 60], [7, 60], [7, -240], [-7, -240]])} fill="#6b4a2a" /><path d={poly([[-22, -240], [0, -330], [22, -240]])} fill="#cfd3d8" /></g>} bend={8} />)}
      {[0, 1, 2, 3].map((i) => <God key={i} i={i} x={1060 + i * 190 + 330 * u} y={930 + 12 * Math.sin(f / 3 + i)} s={0.7} f={f + i * 9} bend={18} tilt={10} aL={[70, 50]} aR={[70 + 20 * Math.sin(f / 4 + i), 50]} />)}<Dust x={1100 + 300 * u} y={920} f={f} k={0.8} col="#5e7a8a" n={9} /><Glow x={1200} y={500} r={60} k={0.4 * pulse(f, g)} col="#d8ecff" /></>,
  };
});
// 46 beaten, they come to Shiva
const A6 = sc(46, null, (f, s0, s1) => {
  const sh = c(46, 'shiva'), be = c(46, 'beaten'), de = c(46, 'destroy'), th = c(46, 'three'), k = ramp(f, de - 6, th + 8);
  return {
    m: 'storm', cam: [[s0, {z: 1.0, y: 480}], [de, {z: 1.1, x: 1000, y: 500}], [s1 + 10, {z: 1.18, x: 1020, y: 500}]], sh: [[de, 8]], pc: '#f4fbff', pdown: true, pn: 40, L: [{x: 1360, y: 420, r: 560, c: '#ffe9c0', k: 0.9}, {x: 560, y: 260, r: 460, c: '#ff8a3a', k: 0.7 * k}],
    el: <><Peaks y={850} col="#46657a" h={620} seed={6} /><path d={poly([[1050, 900], [1120, 760], [1620, 750], [1720, 900]])} fill="#5e7a8e" filter="url(#p1)" /><Gnd y={895} col="#2a4252" /><Shiva x={1370} y={775} s={1.05} f={f} pose="sit" halo={1} aL={[20, 40]} aR={[54, 124]} holdR={<Trident s={0.9} />} />
      {[0, 1, 2, 3].map((i) => { const u = out(f, s0 - 8 + i * 4, sh + i * 4); return <God key={i} i={i} x={mix(-160, 260 + i * 190, u)} y={925 + (i % 2) * 14} s={0.74} f={f + i * 10} pose={f > be + i * 3 ? 'kneel' : 'stand'} bend={14} tilt={8} aL={NAM} aR={NAM} />; })}
      <g opacity={k} transform="translate(0 -40)">{[0, 1, 2].map((i) => <City key={i} x={360 + i * 200} y={330 + (i % 2) * 46} s={0.3} mat={MATS[i]} f={f + i * 20} burn={0.7 * k} />)}</g></>,
  };
});
// 47 no
const N1 = sc(47, null, (f, s0, s1) => {
  const n = c(47, 'no');
  return {
    m: 'void', cam: [[s0, {z: 1.4, y: 400}], [n, {z: 1.8, y: 370}], [s1 + 20, {z: 1.95, y: 365}]], sh: [[n, 24]], pc: '#c9b8ff', L: [{x: 960, y: 380, r: 520, c: '#ffe9c0', k: 0.9}],
    el: <><Stars f={f} /><Peaks y={900} col="#302852" h={500} seed={6} /><Shiva x={960} y={920} s={1.1} f={f} halo={0.9} aR={[mix(14, 70, out(f, n - 8, n + 2)), mix(10, 104, out(f, n - 8, n + 2))]} tilt={-6 * ramp(f, n - 4, n + 4)} />{[0, 1, 2].map((i) => <Ring key={i} x={1190} y={370} r={680} k={lin(f, n + i * 5, n + 26 + i * 5)} col="#e8e2ff" w={20} />)}</>,
  };
});
// 48 they are my devotees
const N2 = sc(48, null, (f, s0, s1) => {
  const d = c(48, 'devotees');
  return {
    m: 'heaven', cam: [[s0, {z: 1.1, y: 470}], [s1 + 10, {z: 1.2, y: 480}]], pc: '#ffd77a', L: [{x: 960, y: 420, r: 700, k: 0.9}],
    el: <><Shiva x={960} y={1260} s={1.6} f={f} halo={1} aL={[58, 34]} aR={[58, 34]} /><Hills y={840} amp={40} col="#704e25" f={f} seed={2} />{[1, 0, 2].map((i, j) => <Bro key={i} i={i} x={700 + j * 260} y={930} s={0.68} f={f + i * 20} pose="kneel" aL={NAM} aR={NAM} o={out(f, d - 14 + j * 4, d + j * 4)} />)}{[300, 470, 1450, 1620].map((x, i) => <Folk key={i} i={i} x={x} y={930} s={0.6} f={f + i * 20} pose="kneel" aL={NAM} aR={NAM} o={out(f, d - 6 + i * 3, d + 8 + i * 3)} />)}<Gnd y={925} col="#4e351a" /><Ring x={960} y={600} r={760} k={lin(f, d, d + 28)} /></>,
  };
});
// 49 how can I betray my friends?
const N3 = sc(49, null, (f, s0, s1) => {
  const b = c(49, 'betray'), fr = c(49, 'friends'), k = ramp(f, b - 6, b + 10);
  return {
    a: 'heaven', b: 'blood', k: 0.8 * k, cam: [[s0, {z: 1.1, y: 500}], [s1 + 10, {z: 1.35, y: 480}]], sh: [[b, 12]], pc: '#ffb060', L: [{x: 960, y: 420, r: 620, c: '#ffb060', k: 0.8}],
    el: <><Hills y={820} amp={70} col="#5e3020" f={f} seed={5} /><Gnd y={905} col="#40201a" /><Shiva x={720} y={920} s={1.08} f={f} aR={[74, 8]} aL={[mix(14, 60, k), mix(10, 40, k)]} holdL={<g opacity={k} transform="rotate(180) scale(0.9)"><ArrowT x={0} y={0} r={-90} s={0.8} f={f} glow={0.6} /></g>} halo={0.8} tilt={6} /><Bro i={0} x={1190} y={920} s={0.98} f={f} aL={[74, 8]} tilt={-4} /><Glow x={955} y={480} r={80} k={0.6 * pulse(f, fr, 8, 40)} /></>,
  };
});
// 50 a way to make up for almost any sin
const N4 = sc(50, null, (f, s0, s1) => {
  const w = c(50, 'way'), a = c(50, 'almost'), si = c(50, 'sin'), k = ramp(f, w, si + 8);
  return {
    m: 'dawn', cam: [[s0, {z: 1.1, y: 560}], [s1 + 10, {z: 1.22, y: 560}]], pc: '#fff0c0', L: [{x: 960, y: 600, r: 700, c: '#fff0c0', k: 0.8}],
    el: <><SunD x={960} y={330} r={84} f={f} /><Hills y={760} amp={90} col="#c88a60" f={f} seed={1} /><path d={poly([[-900, 780], [2900, 780], [2900, 2000], [-900, 2000]])} fill="#5aa0b0" />{[0, 1, 2, 3].map((i) => <path key={i} d={ribbon([[200 + i * 420 + 30 * Math.sin(f / 20 + i), 820 + i * 22], [420 + i * 420 + 30 * Math.sin(f / 20 + i), 820 + i * 22]], 6, 6)} fill="#cfeaf0" opacity={0.7} />)}
      {[[420, 0], [960, 1], [1500, 2]].map(([x, i]) => { const kk = ramp(f, w + i * 10, a + 12 + i * 8); return <g key={i}><God i={i + 3} x={x} y={1080} s={0.98} f={f} skin={mixHex('#2f2430', ['#9a5a44', '#c9773a', '#8a4f3a'][i], kk)} cloth="#efe6d6" head="bun" collar={false} halo={0.5 * kk} aL={NAM} aR={NAM} /><path d={ell(x, 880, 170, 26)} fill="#7abccb" opacity={0.9} /><path d={[0, 1, 2, 3, 4].map((j) => { const u = ((f + j * 11 + i * 7) % 40) / 40; return circ(x - 70 + j * 35, 640 + 230 * u, 9 * (1 - u) + 3); }).join('')} fill="#e8f8fb" /></g>; })}<River y={905} f={f} col="#4a90a2" w={300} /><Ring x={960} y={600} r={700} k={lin(f, a, a + 28)} col="#a83e2a" /><Glow x={960} y={600} r={70} k={0.4 * k} /></>,
  };
});
// 51 but for the one who turns on those who trusted him, there is none
const N5 = sc(51, null, (f, s0, s1) => {
  const o = c(51, 'one'), t = c(51, 'turns'), tr = c(51, 'trusted'), n = c(51, 'none'), k = ramp(f, t - 8, t + 10), g = ramp(f, n - 4, n + 14);
  return {
    m: 'gore', cam: [[s0, {z: 1.05, y: 500}], [tr, {z: 1.2, y: 490}], [s1 + 10, {z: 1.32, y: 480}]], sh: [[t, 12], [n, 24]], pc: '#ff5a2a', L: [{x: 960, y: 460, r: 760, c: '#ff5a2a', k: 0.9 - 0.4 * g}, {x: 960, y: 760, r: 900, c: '#c98a6a', k: 0.6}],
    el: <><Gnd y={905} col="#2e1010" /><g opacity={ramp(f, s0 - 6, o)}><God i={0} x={690} y={920} s={1.15} f={f} head="none" skin="#1a0a0c" cloth="#1a0a0c" cloth2="#4a1614" collar={false} halo={0} flip={k > 0.5} aR={[mix(20, 120, k), 10]} holdR={<path d={poly([[-12, 0], [12, 0], [0, -190]])} fill="#e8dcd0" opacity={k} />} /></g>
      <Folk i={3} x={1190} y={920} s={0.95} f={f} mark={1} aL={[mix(80, 20, k), 6]} tilt={-10 * k} />{[1400, 1560].map((x, i) => <Folk key={i} i={i + 4} x={x} y={920} s={0.8} f={f + i * 9} tilt={-8 * k} />)}
      <path d={line(([[950, 120], [990, 300], [930, 470], [1000, 640], [940, 800], [970, 960]] as P[]).slice(0, 1 + Math.ceil(5 * g)))} fill="none" stroke="#ff7a3a" strokeWidth={14} filter="url(#glow)" opacity={g} /><Ring x={960} y={480} r={960} k={lin(f, n, n + 30)} col="#ff7a4a" w={26} /></>,
  };
});
// 52-53 hold on to that sentence; he is going to need it
const N6 = sc(52, null, (f, s0, s1) => {
  const h = c(52, 'hold'), g = c(53, 'going'), n = c(53, 'need');
  return {
    m: 'dark', cam: [[s0, {z: 1.0, y: 470}], [g, {z: 1.12, y: 480}], [s1 + 10, {z: 1.2, y: 500}]], sh: [[h, 12], [n, 10]], pc: '#ffcf80', L: [{x: 960, y: 400, r: 760, c: '#ffd9a0', k: 0.9}, {x: 960, y: 900, r: 700, c: '#8a78b0', k: 0.6}],
    el: <><g opacity={ramp(f, g - 8, g + 8)}><Shiva x={960} y={1330} s={1.05} f={f} skin="#3a3a4a" cloth="#2c2638" cloth2="#241c30" collar={false} halo={0.4} /></g><Slab x={960} y={380} s={1.08 * pop(f, s0 - 8, 16)} lines={['For the one who turns', 'on those who trusted him,', 'there is none.']} k={(i) => ramp(f, h - 6 + i * 8, h + 6 + i * 8)} size={68} /><Gnd y={920} col="#241c30" /><Ring x={960} y={430} r={820} k={lin(f, n, n + 28)} col="#ffd9a0" /></>,
  };
});
// 54 the gods go to Vishnu
const V1 = sc(54, null, (f, s0, s1) => {
  const v = c(54, 'vishnu');
  return {
    m: 'storm', cam: [[s0, {z: 1.0, y: 520}], [s1 + 10, {z: 1.15, y: 490}]], sh: [[v, 8]], pc: '#bfe4ff', L: [{x: 960, y: 420, r: 620, c: '#ffe9c0', k: 0.9}],
    el: <><Clouds f={f} y={230} col="#335266" n={8} r={110} seed={3} /><Sea y={780} f={f} col="#2f6a80" amp={34} seed={1} /><path d={blob([[700, 830], [820, 790], [960, 806], [1100, 790], [1220, 830], [1080, 868], [840, 868]])} fill="#f0a0a8" filter="url(#p1)" /><Vishnu x={960} y={840} s={1.0} f={f} halo={1} />{[[250, 0], [470, 1], [1450, 2], [1670, 3]].map(([x, i]) => <God key={i} i={i} x={x} y={930 + 6 * Math.sin(f / 12 + i)} s={0.7} f={f} flip={x > 960} bend={12} aL={NAM} aR={NAM} o={out(f, s0 - 8 + i * 4, s0 + 10 + i * 4)} />)}<Sea y={900} f={f} col="#25566c" amp={30} sp={1.4} seed={5} o={0.95} /><Ring x={960} y={400} r={700} k={lin(f, v, v + 28)} /></>,
  };
});
// 55 he tries force first
const V2 = sc(55, null, (f, s0, s1) => {
  const fo = c(55, 'force'), k = out(f, fo - 8, fo + 6);
  return {
    m: 'forge', cam: [[s0, {z: 1.1, y: 480}], [s1 + 10, {z: 1.35, y: 460}]], sh: [[fo, 18]], pc: '#ff8a2a', L: [{x: 960, y: 420, r: 640, c: '#ff9a4a', k: 0.9}],
    el: <><Ridge y={800} amp={120} col="#4a2024" off={300} seed={3} /><Gnd y={905} col="#3a1a1e" /><Vishnu x={960} y={920} s={1.12} f={f} aR={[mix(14, 128, k), 18]} aL={[mix(14, 40, k), 40]} halo={0.9} /><g transform={`translate(1175 ${mix(520, 210, k)}) rotate(${f * 14}) scale(${1.2 + 0.8 * k})`} opacity={k}><path d={rays(0, 0, 40, 84, 16, 0, 0.14)} fill="#ffd36b" /><path d={circ(0, 0, 46)} fill="#e8b23a" /></g><Ring x={1175} y={230} r={620} k={lin(f, fo, fo + 24)} col="#ffb060" w={20} /></>,
  };
});
// 56 out of the fire, thousands of spirits
const V3 = sc(56, null, (f, s0, s1) => {
  const fi = c(56, 'fire'), th = c(56, 'thousands'), sp = c(56, 'spirits'), tr = c(56, 'tridents');
  return {
    m: 'blood', cam: [[s0, {z: 1.25, y: 640}], [th, {z: 1.0, y: 500}], [s1 + 10, {z: 1.08, y: 480}]], sh: [[fi, 10], [sp, 14]], pc: '#ff8a2a', pn: 44, L: [{x: 960, y: 640, r: 700, c: '#ff7a2a', k: 1}],
    el: <><Ridge y={800} amp={100} col="#541d1b" off={500} seed={3} />{Array.from({length: 11}, (_, i) => { const a = th - 12 + i * 3.4, u = out(f, a, a + 26), sd = i % 2 ? 1 : -1, x = 960 + sd * (140 + 78 * i) * u; return u > 0.01 ? <Spirit key={i} i={i} x={x} y={840 - 60 * (i % 3) - 260 * Math.sin(Math.PI * Math.min(1, u)) * 0.6} s={0.32 + 0.42 * u} f={f + i * 11} o={Math.min(1, u * 2)} flip={sd < 0} aR={[60 + 14 * Math.sin(f / 7 + i) * ramp(f, tr - 4, tr + 8), 100]} /> : null; })}<Gnd y={900} col="#3a1412" /><Altar x={960} y={930} s={1.35} f={f} fire={0.4 + 0.7 * ramp(f, s0, fi + 6)} /></>,
  };
});
// 56b he sends them to break the cities
const V4 = sc(56, 'sends', (f, s0, s1) => {
  const se = c(56, 'sends'), br = c(56, 'break'), bu = c(56, 'burn'), u = lin(f, s0, s1 + 6);
  return {
    m: 'blood', cam: [[s0, {z: 1.0, x: 900, y: 480}], [s1 + 10, {z: 1.15, x: 1100, y: 470}]], sh: [[br, 12]], pc: '#ff8a2a', L: [{x: 1450, y: 460, r: 560, c: '#ffc84a', k: 0.9}, {x: 400, y: 640, r: 560, c: '#ff5a2a', k: 0.7}],
    el: <><Clouds f={f} y={900} col="#4a1a18" n={9} r={130} seed={3} /><Trio f={f} cx={1400} cy={470} R={0.62} s={0.6} />{Array.from({length: 13}, (_, i) => { const ux = clamp(u * 1.15 - 0.012 * i), x = mix(-260 - 40 * i, 1180 - 60 * (i % 5), ux), y = 900 - 130 * (i % 5) - 180 * ux + 14 * Math.sin(f / 6 + i); return <g key={i} transform={`rotate(${20} ${x} ${y - 200})`}><path d={ribbon([[x - 190, y - 40], [x - 20, y - 110]], 4, 60)} fill="#ff8a2a" opacity={0.5} /><Spirit i={i} x={x} y={y} s={0.42} f={f + i * 7} aR={[88, 12]} aL={[60, 30]} /></g>; })}<Glow x={1400} y={470} r={90} k={0.4 * pulse(f, bu, 5, 24) + 0.2 * pulse(f, se)} col="#ff8a2a" /></>,
  };
});
// 57 they burn like moths in a flame
const V5 = sc(57, null, (f, s0, s1) => {
  const e = c(57, 'enter'), b = c(57, 'burn'), mo = c(57, 'moths'), fl = c(57, 'flame'), k = ramp(f, mo - 18, mo - 2);
  return {
    a: 'blood', b: 'dark', k, cam: [[s0, {z: 1.05, y: 470}], [mo, {z: 1.15, y: 560}], [s1 + 10, {z: 1.35, y: 600}]], sh: [[b, 14]], pc: '#ffb060', pn: 34, L: [{x: 960, y: 560, r: 680, c: '#ffb04a', k: 1}, {x: 960, y: 560, r: 1000, c: '#8a6a8a', k: 0.5 * k}],
    el: <><g opacity={1 - k}><City x={960} y={760} s={1.25} mat="gold" f={f} glow={0.5 + 0.5 * ramp(f, e, b)} />{Array.from({length: 9}, (_, i) => { const u = clamp(lin(f, s0 + i * 3, b + i * 4)), a = i * 0.7, R = mix(980, 130, u); return <g key={i}><Spirit i={i} x={960 + R * Math.cos(a)} y={640 + R * 0.5 * Math.sin(a)} s={0.36} f={f + i} o={1 - ramp(u, 0.8, 1)} skin={mixHex('#7a2f22', '#1a0a0a', u)} />{u > 0.72 && <Flame x={960 + R * Math.cos(a)} y={640 + R * 0.5 * Math.sin(a)} w={90} h={200 * (1 - ramp(u, 0.92, 1)) + 1} f={f + i * 9} seed={i} />}</g>; })}</g>
      <g opacity={k}><Gnd y={905} col="#2c2030" /><Lamp x={960} y={890} s={2.6} f={f} lit={0} /><Flame x={960} y={800} w={170 + 20 * pulse(f, fl)} h={400 + 60 * pulse(f, fl)} f={f} />{Array.from({length: 11}, (_, i) => { const cyc = ((f + i * 17) % 64) / 64, u = cyc * cyc, a = i * 2.4 + f / 26, R = mix(620, 30, u); return <Moth key={i} x={960 + R * Math.cos(a)} y={600 + R * 0.6 * Math.sin(a) + 220 * ramp(cyc, 0.88, 1)} s={0.75} r={(a * 180) / Math.PI + 180} f={f + i * 5} burn={ramp(cyc, 0.7, 0.86)} o={Math.min(1, cyc * 8) * (1 - ramp(cyc, 0.93, 1))} />; })}</g></>,
  };
});
// 58-59 no weapon will ever work here
const V6 = sc(58, null, (f, s0, s1) => {
  const u0 = c(58, 'understands'), n = c(59, 'weapon'), w = c(59, 'work');
  return {
    m: 'storm', cam: [[s0, {z: 1.4, x: 780, y: 440}], [n, {z: 1.1, x: 900, y: 500}], [s1 + 10, {z: 1.05, x: 940, y: 510}]], sh: [[w, 14]], pc: '#d8ecff', L: [{x: 760, y: 420, r: 480, c: '#ffe9c0', k: 0.9}, {x: 1420, y: 420, r: 460, c: '#ffc84a', k: 0.8}],
    el: <><Ridge y={800} amp={110} col="#2a4658" off={300} seed={2} /><City x={1450} y={600} s={0.85} mat="gold" f={f} glow={0.7} /><path d={ell(1450, 480, 330, 270)} fill="none" stroke="#ffe9a8" strokeWidth={8} strokeDasharray="60 20" strokeDashoffset={f * 2} opacity={0.8} /><Gnd y={900} col="#2a4252" />
      <Vishnu x={720} y={920} s={1.05} f={f} tilt={10 * ramp(f, s0, u0)} aR={[mix(14, 30, ramp(f, s0, u0)), mix(10, 160, ramp(f, s0, u0))]} halo={0.8} />{Array.from({length: 7}, (_, i) => { const q = lin(f, n - 4 + i * 2, w + i * 2), x = 1130 + i * 100; return <g key={i} transform={`translate(${x} ${mix(500 - 40 * (i % 3), 905, q * q)}) rotate(${mix(20, 100 + 30 * (i % 3), q)})`} opacity={ramp(f, n - 8, n)} filter="url(#p1)"><path d={ribbon([[0, 60], [0, -90]], 11, 9)} fill="#6b4a2a" /><path d={poly([[-10, -96], [-26, -150], [0, -128], [26, -150], [10, -96]])} fill="#aab4bc" /></g>; })}<Ring x={1450} y={480} r={560} k={lin(f, w, w + 26)} w={18} /></>,
  };
});
// 60 as long as they pray, nothing can touch them
const V7 = sc(60, null, (f, s0, s1) => {
  const p = c(60, 'pray'), n = c(60, 'nothing'), t = c(60, 'touch');
  return {
    m: 'heaven', cam: [[s0, {z: 1.2, y: 620}], [s1 + 10, {z: 1.05, y: 540}]], sh: [[t, 10]], pc: '#ffd77a', pn: 34, L: [{x: 960, y: 640, r: 700, c: '#ffb84a', k: 1}],
    el: <>{[0, 1, 2].map((i) => <path key={i} d={ell(960, 640, 760 + 60 * i + 14 * Math.sin(f / 12 + i), 560 + 40 * i)} fill="none" stroke="#fff0b0" strokeWidth={10 - 3 * i} opacity={(0.35 + 0.5 * ramp(f, p, n)) * (1 - 0.2 * i)} />)}<Shrine x={960} y={860} s={1.2} f={f} /><Gnd y={885} col="#5f411f" /><Linga x={960} y={890} s={0.9} f={f} />{[180, 360, 560, 1360, 1560, 1740].map((x, i) => <Folk key={i} i={i} x={x} y={930 + (i % 2) * 10} s={0.72} f={f + i * 11} pose="kneel" flip={x > 960} aL={NAM} aR={NAM} bend={8 + 6 * Math.sin(f / 16)} />)}
      {[0, 1, 2, 3].map((i) => { const q = lin(f, n - 6 + i * 4, t + 6 + i * 4), sd = i % 2 ? 1 : -1, x = 960 + sd * mix(1150, 780, Math.min(1, q * 1.6)) , y = 180 + 130 * i; return q > 0 && q < 1 ? <g key={i} transform={`translate(${x} ${y + 400 * ramp(q, 0.62, 1)}) rotate(${sd > 0 ? 180 + 160 * ramp(q, 0.62, 1) : 160 * ramp(q, 0.62, 1)})`}><ArrowT x={-150} y={0} s={0.5} f={f} glow={0} /></g> : null; })}<Ring x={960} y={640} r={900} k={lin(f, p, p + 30)} /></>,
  };
});
// 61 then what if they stopped?
const V8 = sc(61, null, (f, s0, s1) => {
  const s = c(61, 'stopped'), k = 1 - ramp(f, s - 8, s + 6);
  return {
    a: 'dark', b: 'heaven', k: 0.8 * k, cam: [[s0, {z: 1.3, y: 660}], [s1 + 14, {z: 1.6, y: 680}]], sh: [[s, 8]], pc: '#ffcf80', L: [{x: 960, y: 700, r: 620, c: '#ffb84a', k: 0.9 * k}, {x: 960, y: 560, r: 900, c: '#8a78b0', k: 0.9 * (1 - k)}],
    el: <><Shrine x={960} y={860} s={1.2} f={f} lit={k} mat={k > 0.5 ? 'gold' : 'iron'} /><Gnd y={885} col={mixHex('#2c2438', '#5f411f', k)} /><Linga x={960} y={900} s={1.1} f={f} lit={k} />{[0, 1].map((q) => [0, 1, 2].map((i) => <path key={q + '-' + i} d={circ(960 + (q ? 210 : -210) + 14 * Math.sin(f / 9 + i), 840 - (f - s) * 2.2 - i * 28, 14 + i * 7)} fill="#8a7f98" opacity={f > s ? 0.6 * (1 - lin(f, s, s + 40)) : 0} />))}</>,
  };
});
// 62 out of himself, he makes a man
const W1 = sc(62, null, (f, s0, s1) => {
  const h = c(62, 'himself'), m = c(62, 'man'), u = ramp(f, h - 8, m + 4);
  return {
    m: 'void', cam: [[s0, {z: 1.15, y: 480}], [s1 + 10, {z: 1.2, x: 1000, y: 490}]], sh: [[m, 10]], pc: '#9fc4ff', L: [{x: 960, y: 440, r: 640, c: '#9fc4ff', k: 0.95}],
    el: <><Stars f={f} /><Gnd y={905} col="#2f2752" /><Vishnu x={mix(960, 720, u)} y={920} s={1.08} f={f} aR={[mix(14, 74, u), 8]} halo={0.9} /><g opacity={ramp(u, 0.05, 0.5)}><Teacher x={mix(960, 1220, u)} y={920} s={1.0} f={f} skin={mixHex('#3c62b8', '#b87a50', ramp(u, 0.5, 1))} cloth={mixHex('#3c62b8', '#7d93a8', ramp(u, 0.45, 1))} /></g>{Array.from({length: 22}, (_, i) => { const q = ((f + i * 7) % 40) / 40; return <path key={i} d={circ(mix(780, 1200, q), 420 + 340 * hash(i, 1) + 30 * Math.sin(q * 6 + i), 5 + 5 * hash(i, 2))} fill="#9fc4ff" opacity={u * (1 - ramp(f, m + 4, m + 24)) * Math.sin(Math.PI * q)} />; })}<Ring x={1220} y={500} r={620} k={lin(f, m, m + 26)} col="#9fc4ff" w={16} /></>,
  };
});
// 63 a gentle teacher
const W2 = sc(63, null, (f, s0, s1) => {
  const g = c(63, 'gentle'), v = c(63, 'voice');
  return {
    m: 'dawn', cam: [[s0, {z: 1.2, y: 470}], [s1 + 10, {z: 1.45, y: 430}]], pc: '#fff0c0', L: [{x: 960, y: 420, r: 620, c: '#fff0c0', k: 0.8}],
    el: <><Hills y={800} amp={90} col="#d8a070" f={f} seed={1} /><Gnd y={905} col="#b87a54" /><Teacher x={960} y={920} s={1.12} f={f} aR={[mix(14, 44, ramp(f, g - 4, g + 12)), mix(10, 86, ramp(f, g - 4, g + 12))]} aL={[mix(14, 44, ramp(f, g - 4, g + 12)), mix(10, 86, ramp(f, g - 4, g + 12))]} tilt={3 * Math.sin(f / 18)} />{[0, 1, 2, 3].map((i) => { const u = ((f - v + 8 + i * 14) % 56) / 56; return f > v - 8 ? <path key={i} d={ribbon(Array.from({length: 13}, (_, j) => [1040 + j * 40 * (0.5 + u), 330 - 30 * i + 26 * Math.sin(j * 0.8 + f / 8 + i)] as P), 7, 2)} fill="#7d93a8" opacity={0.8 * Math.sin(Math.PI * u)} /> : null; })}</>,
  };
});
// 64 a new scripture, written to deceive; sends him to the cities
const W3 = sc(64, null, (f, s0, s1) => {
  const n = c(64, 'new'), d = c(64, 'deceive'), k = ramp(f, d - 6, d + 10), o = out(f, n - 6, n + 14);
  return {
    a: 'dawn', b: 'void', k: 0.9 * k, cam: [[s0, {z: 1.1, y: 520}], [s1 + 10, {z: 1.35, y: 520}]], sh: [[d, 10]], pc: '#9fc4ff', L: [{x: 960, y: 520, r: 620, c: mixHex('#fff0c0', '#8a6ad8', k), k: 0.9}],
    el: <><Vishnu x={300} y={960} s={1.15} f={f} aR={[84, 0]} arms4={false} halo={0.7} /><Teacher x={1620} y={960} s={1.12} f={f} aL={[84, 0]} /><Scroll x={960} y={540} w={860} open={o} s={1.15} />{o > 0.6 && Array.from({length: 7}, (_, i) => <path key={i} d={ribbon(Array.from({length: 16}, (_, j) => [590 + j * 49, 450 + i * 30 + k * 12 * Math.sin(j * 0.9 + f / 6 + i)] as P), 7, 7)} fill={mixHex('#6a4a2a', '#5a2a8a', k)} opacity={(o - 0.6) * 2.4 * (i === 6 ? 0.5 : 1)} />)}</>,
  };
});
const W4 = sc(64, 'sends', (f, s0, s1) => {
  const t = c(64, 'three'), u = lin(f, s0 - 8, s1 + 10);
  return {
    m: 'storm', cam: [[s0, {z: 1.0, y: 480}], [s1 + 10, {z: 1.12, x: 1040, y: 480}]], pc: '#d8ecff', L: [{x: 1320, y: 420, r: 620, c: '#ffd77a', k: 0.9}],
    el: <><Clouds f={f} y={180} col="#335266" n={8} r={110} seed={3} /><Trio f={f} cx={1300} cy={430} R={0.66} s={0.56 * (1 + 0.06 * pulse(f, t))} /><path d={ribbon(bez([300, 1100], [560, 860], [900, 880], [1240, 660], 24), 190, 30)} fill="#5e7a8e" filter="url(#p1)" /><Teacher x={mix(400, 800, u)} y={mix(1000, 860, u) + 5 * Math.abs(Math.sin(f / 6))} s={mix(0.98, 0.68, u)} f={f} bend={4 * Math.sin(f / 9)} aR={[24, 50]} holdR={<g transform="rotate(90)"><Manuscript x={0} y={-30} s={0.32} /></g>} /></>,
  };
});
// 65-66 at first it fails
const W5 = sc(65, null, (f, s0, s1) => {
  const fa = c(65, 'fails'), d = c(66, 'devoted'), li = c(66, 'listen'), k = ramp(f, fa - 6, fa + 8);
  return {
    m: 'heaven', cam: [[s0, {z: 1.05, y: 520}], [s1 + 10, {z: 1.15, y: 530}]], sh: [[fa, 8]], pc: '#ffd77a', L: [{x: 1400, y: 560, r: 560, c: '#ffb84a', k: 0.9}, {x: 460, y: 480, r: 460, k: 0.5}],
    el: <><Street f={f} lit={1} /><Gnd y={880} col="#5f411f" /><Shrine x={1420} y={870} s={0.95} f={f} /><Teacher x={440} y={920} s={1.0} f={f} aR={[mix(74, 20, ramp(f, d, li)), 20]} aL={[30, 20]} tilt={8 * ramp(f, d, li)} />{[760, 960, 1140, 1690].map((x, i) => <Folk key={i} i={i} x={x + 70 * k * (x < 1420 ? 1 : 0)} y={925} s={0.78} f={f + i * 13} flip={x > 1420} bend={k * 6} aL={NAM} aR={NAM} />)}</>,
  };
});
// 67 someone the whole world trusts
const W6 = sc(67, null, (f, s0, s1) => {
  const so = c(67, 'someone'), w = c(67, 'world'), t = c(67, 'trusts');
  return {
    m: 'void', cam: [[s0, {z: 1.1, y: 470}], [s1 + 10, {z: 1.22, y: 460}]], sh: [[t, 8]], pc: '#ffd36b', L: [{x: 960, y: 420, r: 640, c: '#ffd77a', k: 0.95}],
    el: <><Stars f={f} /><path d={circ(960, 1180, 520)} fill="#3d7a8a" filter="url(#p2)" /><path d={blob([[640, 900], [780, 780], [900, 800], [860, 930], [700, 980]]) + blob([[1060, 760], [1220, 800], [1300, 930], [1160, 960], [1050, 860]])} fill="#6a9a5a" /><Narada x={960} y={720 + 300 * (1 - out(f, so - 10, so + 14))} s={0.92} f={f} skin="#3a2430" cloth="#3a2430" cloth2="#4a2c38" beard="#3a2430" halo={1} />{Array.from({length: 9}, (_, i) => <path key={i} d={circ(960 + 540 * Math.cos(-2.9 + i * 0.33), 1180 + 540 * Math.sin(-2.9 + i * 0.33), 14 + 4 * Math.sin(f / 6 + i))} fill="#ffd97a" opacity={ramp(f, w - 10 + i * 2, w + i * 2)} />)}<Ring x={960} y={440} r={760} k={lin(f, t, t + 28)} w={16} /></>,
  };
});
// 68 Narada walks in, bows, becomes his student
const W7 = sc(68, null, (f, s0, s1) => {
  const n = c(68, 'narada'), w = c(68, 'walks'), i0 = c(68, 'in'), u = out(f, n - 14, i0 + 8);
  return {
    m: 'heaven', cam: [[s0, {z: 1.1, x: 800, y: 500}], [s1 + 10, {z: 1.12, x: 960, y: 520}]], sh: [[n, 8]], pc: '#ffd77a', L: [{x: 700, y: 440, r: 620, k: 0.9}],
    el: <><Street f={f} lit={1} off={120} /><Gnd y={880} col="#5f411f" />{[1180, 1360, 1660].map((x, i) => <Folk key={i} i={i + 1} x={x} y={920} s={0.74} f={f + i * 13} flip tilt={-6 * ramp(f, n, n + 10)} aL={NAM} aR={NAM} />)}<Narada x={mix(100, 780, u)} y={920 + 6 * Math.abs(Math.sin(f / 5)) * (1 - ramp(u, 0.9, 1))} s={1.05} f={f} halo={0.8} /><Tag x={mix(100, 780, u)} y={820} text="Narada" size={48} o={ramp(f, n, n + 8) * (1 - ramp(f, w + 40, w + 60))} /></>,
  };
});
const W8 = sc(68, 'bows', (f, s0, s1) => {
  const b = c(68, 'bows'), st = c(68, 'student'), k = ramp(f, b - 4, b + 14);
  return {
    m: 'heaven', cam: [[s0, {z: 1.15, y: 510}], [s1 + 10, {z: 1.35, y: 560}]], sh: [[b + 10, 8]], pc: '#ffd77a', L: [{x: 960, y: 500, r: 620, k: 0.9}],
    el: <><Street f={f} lit={0.95} off={200} /><Gnd y={880} col="#5f411f" />{[180, 330, 1640, 1790].map((x, i) => <Folk key={i} i={i + 2} x={x} y={915} s={0.68} f={f + i * 13} flip={x > 960} aL={i % 2 ? [60, 100] : NAM} aR={NAM} tilt={6} />)}<Teacher x={1220} y={925} s={1.05} f={f} aL={[mix(20, 66, ramp(f, st - 10, st)), 10]} aR={[20, 20]} tilt={-6} /><Narada x={780} y={925} s={1.02} f={f} pose={k > 0.3 ? 'kneel' : 'stand'} bend={34 * k} aL={NAM} aR={NAM} holdL={<g />} halo={0} /><Ring x={1000} y={620} r={560} k={lin(f, st, st + 26)} /></>,
  };
});
// 69 then he goes to the king
const K1 = sc(69, null, (f, s0, s1) => {
  const k0 = c(69, 'king'), ne = c(69, 'never'), t = c(69, 'teacher');
  return {
    m: 'forge', cam: [[s0, {z: 1.0, y: 500}], [s1 + 10, {z: 1.2, x: 900, y: 490}]], pc: '#ffb060', L: [{x: 1300, y: 460, r: 560, c: '#ffd77a', k: 0.9}, {x: 560, y: 440, r: 460, c: '#ffe9c0', k: 0.7}],
    el: <>{[120, 480, 840, 1720].map((x) => <g key={x} filter="url(#p1)"><path d={poly([[x - 44, 900], [x + 44, 900], [x + 34, 150], [x - 34, 150]])} fill="#6e3428" /><path d={poly([[x - 64, 170], [x + 64, 170], [x + 54, 110], [x - 54, 110]])} fill="#b87c1e" /></g>)}<Gnd y={890} col="#4a2024" /><path d={poly([[1060, 895], [1580, 895], [1520, 810], [1120, 810]])} fill="#c8902e" filter="url(#p1)" /><path d={blob([[1170, 820], [1180, 420], [1320, 290], [1460, 420], [1470, 820]])} fill="#8a3230" filter="url(#p1)" />
      <Bro i={0} crown x={1320} y={835} s={1.05} f={f} pose="sit" aL={[30, 40]} aR={[30, 40]} tilt={-6 * ramp(f, ne, t)} o={ramp(f, s0 - 10, k0)} /><Narada x={620} y={920} s={1.05} f={f} aR={[mix(20, 74, ramp(f, k0, ne)), 30 + 14 * Math.sin(f / 8)]} halo={0.6} />
      <g opacity={ramp(f, ne - 4, ne + 10)}><path d={blob([[760, 190], [880, 120], [1040, 140], [1090, 230], [1000, 330], [840, 330], [750, 280]])} fill="#f3e6cc" filter="url(#p1)" /><path d={circ(740, 350, 14) + circ(716, 384, 9)} fill="#f3e6cc" /><Teacher x={925} y={325} s={0.3} f={f} /></g></>,
  };
});
// 70 the king believes him
const K2 = sc(70, null, (f, s0, s1) => {
  const b = c(70, 'believes'), k = ramp(f, b - 4, b + 10);
  return {
    m: 'forge', cam: [[s0, {z: 1.4, y: 430}], [s1 + 10, {z: 1.6, y: 410}]], sh: [[b, 8]], pc: '#ffb060', L: [{x: 960, y: 420, r: 560, c: '#ffd77a', k: 0.95}],
    el: <><path d={blob([[640, 960], [660, 260], [960, 60], [1260, 260], [1280, 960]])} fill="#8a3230" filter="url(#p2)" /><Bro i={0} crown x={960} y={940} s={1.15} f={f} tilt={9 * Math.sin(Math.min(1, lin(f, b - 4, b + 18)) * Math.PI)} aR={[mix(14, 14, k), mix(10, 231, k)]} /><Glow x={960} y={330} r={70} k={0.45 * pulse(f, b, 6, 30)} /></>,
  };
});
// 71-72 why wouldn't he? It is Narada.
const K3 = sc(71, null, (f, s0, s1) => {
  const n = c(72, 'narada'), k = ramp(f, n - 8, n + 6);
  return {
    a: 'forge', b: 'void', k, cam: [[s0, {z: 1.3, y: 430}], [s1 + 10, {z: 1.65, y: 400}]], sh: [[n, 10]], pc: '#ffd36b', L: [{x: 960, y: 400, r: 560, c: mixHex('#ffd77a', '#9fc4ff', k), k: 0.95}],
    el: <><Gnd y={905} col="#2c1c30" /><g opacity={0.8 * k}><Vishnu x={960} y={1050} s={1.45} f={f} skin="#2a3a7a" cloth="#2a3a7a" cloth2="#3a4a8a" collar={false} arms4 halo={0.4} /></g><Narada x={960} y={920} s={1.08} f={f} halo={0.8} tilt={6 * k} aR={[30, 60]} /></>,
  };
});
// 73 the king is initiated, then his brothers: the marks fade
const K4 = sc(73, null, (f, s0, s1) => {
  const i0 = c(73, 'initiated'), b = c(73, 'brothers'), ts = [i0, b - 4, b + 6];
  return {
    m: 'dark', cam: [[s0, {z: 1.08, y: 480}], [s1 + 10, {z: 1.18, y: 470}]], sh: [[i0, 8], [b, 8]], pc: '#c9b8ff', L: [{x: 960, y: 400, r: 760, c: '#a8a0d8', k: 0.95}],
    el: <><Gnd y={905} col="#241c30" /><Teacher x={960} y={870} s={1.18} f={f} aL={[mix(20, 76, ramp(f, b - 14, b)), 6]} aR={[mix(20, 76, ramp(f, b - 4, b + 8)), 6]} />{[[960, 0, 0.84], [600, 1, 0.92], [1320, 2, 0.92]].map(([x, i, s]) => <Bro key={i} i={i} crown={i === 0} x={x} y={i === 0 ? 985 : 940} s={s} f={f + i * 20} pose="kneel" mark={1 - ramp(f, ts[i] - 2, ts[i] + 14)} aL={NAM} aR={NAM} bend={i === 1 ? 10 : i === 2 ? -10 : 0} />)}{[[960, 560], [600, 540], [1320, 540]].map(([x, y], i) => <path key={i} d={Array.from({length: 10}, (_, j) => { const u = lin(f, ts[i], ts[i] + 34); return circ(x + (hash(i, j, 1) - 0.5) * 190 * u, y - 10 - 130 * u * hash(i, j, 2), 6 * (1 - u)); }).join('')} fill="#fbf4e4" opacity={f > ts[i] ? 0.9 : 0} />)}</>,
  };
});
// 74 house by house the cities follow
const K5 = sc(74, null, (f, s0, s1) => {
  const h = c(74, 'house'), h2 = c(74, 'house', 1), ci = c(74, 'cities'), u = lin(f, s0, s1 + 10);
  return {
    m: 'void', cam: [[s0, {z: 1.05, y: 520}], [s1 + 10, {z: 1.1, y: 520}]], sh: [[h, 6], [h2, 6], [ci, 8]], pc: '#c9b8ff', L: [{x: 960, y: 480, r: 700, c: '#ffd77a', k: 0.9 - 0.4 * u}, {x: 960, y: 700, r: 900, c: '#8a78c0', k: 0.6}],
    el: <><Street f={f} lit={mix(0.95, 0.25, ramp(f, h - 6, ci + 12))} off={40 + 560 * u} /><Gnd y={880} col="#3a3050" /><Teacher x={820 + 50 * u} y={925 + 5 * Math.abs(Math.sin(f / 5))} s={1.0} f={f} aR={[30, 60]} holdR={<g transform="rotate(90)"><Manuscript x={0} y={-30} s={0.32} /></g>} />{[0, 1, 2, 3, 4, 5].map((i) => { const a = [h, h + 8, h2, h2 + 8, ci - 6, ci + 2][i], k = out(f, a - 8, a + 10); return k > 0.01 ? <Folk key={i} i={i} x={(i % 2 ? 1130 + 105 * i : 640 - 105 * i) - 0} y={935 + 60 * (1 - k)} s={0.72} f={f + i * 9} o={k} mark={1 - ramp(f, a + 4, a + 18)} bend={4 * Math.sin(f / 7 + i)} flip={i % 2 === 1} /> : null; })}</>,
  };
});
// 75 heaven and hell are only here
const K6 = sc(75, null, (f, s0, s1) => {
  const he = c(75, 'heaven'), hl = c(75, 'hell'), on = c(75, 'only');
  const dn = ramp(f, on - 6, on + 20);
  return {
    m: 'dawn', cam: [[s0, {z: 1.0, y: 480}], [s1 + 10, {z: 1.12, y: 520}]], pc: '#fff0c0', L: [{x: 960, y: 420, r: 700, c: '#fff0c0', k: 0.7}],
    el: <><Hills y={820} amp={70} col="#c88a60" f={f} seed={2} /><Gnd y={890} col="#a86a4a" /><Teacher x={960} y={920} s={1.02} f={f} aL={[mix(110, 40, dn), mix(20, 60, dn)]} aR={[mix(110, 40, dn), mix(20, 60, dn)]} />
      <g opacity={ramp(f, he - 8, he + 4)} transform={`translate(${mix(460, 700, dn)} ${mix(300, 620, dn)}) scale(${mix(1, 0.35, dn)})`}><path d={circ(0, 0, 200)} fill="#ffe9b0" filter="url(#p1)" /><path d={blob([[-130, 60], [-60, 10], [0, 30], [70, 6], [140, 60], [60, 100], [-70, 100]])} fill="#fffaf0" /><path d={poly([[-60, 30], [60, 30], [50, -60], [0, -130], [-50, -60]])} fill="#e8b23a" /></g>
      <g opacity={ramp(f, hl - 8, hl + 4)} transform={`translate(${mix(1460, 1220, dn)} ${mix(300, 620, dn)}) scale(${mix(1, 0.35, dn)})`}><path d={circ(0, 0, 200)} fill="#5a1e1a" filter="url(#p1)" /><Flame x={-60} y={130} w={110} h={210} f={f} /><Flame x={60} y={130} w={120} h={260} f={f + 20} seed={4} /></g>
      {[[300, 1], [150, 2], [1620, 3], [1770, 4]].map(([x, i]) => <Folk key={i} i={i} x={x} y={940} s={0.66} f={f + i * 9} pose="sit" mark={0} flip={x > 960} aL={[20, 40]} aR={[20, 40]} />)}<Ring x={960} y={600} r={600} k={lin(f, on, on + 28)} col="#a83e2a" /></>,
  };
});
const K7 = sc(75, 'old', (f, s0, s1) => {
  const o = c(75, 'old'), e = c(75, 'empty'), k = ramp(f, e - 6, e + 10);
  return {
    a: 'dawn', b: 'dark', k: 0.9 * k, cam: [[s0, {z: 1.2, y: 600}], [s1 + 10, {z: 1.3, y: 620}]], sh: [[e, 10]], pc: '#ffcf80', L: [{x: 960, y: 640, r: 660, c: mixHex('#ffe9c0', '#a89ac8', k), k: 0.9}],
    el: <><Gnd y={880} col={mixHex('#a86a4a', '#2c2438', k)} /><Altar x={960} y={900} s={1.1} f={f} fire={0.7 * (1 - k)} />{[[480, 0], [1440, 1]].map(([x, i]) => <g key={i} transform={`translate(${x} ${mix(700, 860, k)}) rotate(${(i ? 1 : -1) * mix(0, 96, k)})`} filter="url(#p1)"><path d={poly([[-70, -90], [70, -90], [50, -20], [12, 0], [12, 40], [46, 60], [-46, 60], [-12, 40], [-12, 0], [-50, -20]])} fill="#e8b23a" /><path d={ell(0, -90, 68, 14)} fill="#3a2418" /></g>)}<path d={Array.from({length: 16}, (_, i) => circ(500 + 60 * i + 20 * hash(i, 3), 870 + 24 * hash(i, 1), 9)).join('')} fill="#e07a2e" opacity={1 - 0.6 * k} /><Glow x={960} y={600} r={60} k={0.4 * pulse(f, o)} /></>,
  };
});
// 76 the fires go out
const K8 = sc(76, null, (f, s0, s1) => {
  const g = c(76, 'go'), k = (i: number) => 1 - ramp(f, g - 14 + i * 5, g - 2 + i * 5);
  return {
    m: 'dark', cam: [[s0, {z: 1.1, y: 640}], [s1 + 14, {z: 1.2, y: 640}]], pc: '#8a78b0', L: [{x: 960, y: 700, r: 760, c: '#ffb84a', k: 0.8 * k(3)}, {x: 960, y: 560, r: 1000, c: '#9a8ac0', k: 0.95}],
    el: <><Street f={f} lit={0.12} off={260} /><Gnd y={860} col="#2c2438" />{[260, 540, 820, 1100, 1380, 1660].map((x, i) => <g key={i}><Lamp x={x} y={920} s={2.1} f={f + i * 13} lit={k(i)} />{k(i) < 0.5 && [0, 1, 2].map((j) => <path key={j} d={circ(x + 12 * Math.sin(f / 9 + j), 830 - (f - g - i * 5) * 2.4 - j * 26, 12 + j * 6)} fill="#a89ab8" opacity={0.6 * (1 - lin(f, g + i * 5, g + 40 + i * 5))} />)}</g>)}</>,
  };
});
// 77 the temples fall silent
const K9 = sc(77, null, (f, s0, s1) => {
  const t = c(77, 'temples'), si = c(77, 'silent'), sw = 22 * Math.sin((f - s0) / 7) * (1 - ramp(f, s0, si + 4));
  return {
    m: 'void', cam: [[s0, {z: 1.2, y: 500}], [s1 + 14, {z: 1.05, y: 520}]], pc: '#c9b8ff', L: [{x: 960, y: 420, r: 760, c: '#b0a0e8', k: 0.9}],
    el: <><Stars f={f} />{[[300, 0.8], [1620, 0.8]].map(([x, s], i) => <Shrine key={i} x={x} y={870} s={s} f={f / 4} lit={0} mat="iron" />)}<Shrine x={960} y={880} s={1.25} f={f / 4} lit={0} mat="iron" /><Gnd y={890} col="#2f2752" />
      <g transform={`rotate(${sw} 960 30)`} filter="url(#p2)"><path d={ribbon([[960, -200], [960, 100]], 10, 10)} fill="#6a5a4a" /><path d={blob([[870, 290], [890, 160], [960, 90], [1030, 160], [1050, 290], [1080, 318], [840, 318]])} fill="#b8862e" /><path d={ribbon([[852, 300], [1068, 300]], 14, 14)} fill="#e8b23a" /><path d={circ(960 + sw * 1.4, 336, 22)} fill="#7a4a1e" /></g><Glow x={960} y={300} r={60} k={0.3 * pulse(f, t)} /></>,
  };
});
// 78 three cities full of his temples, nobody praying
const K10 = sc(78, null, (f, s0, s1) => {
  const th = c(78, 'three'), n = c(78, 'nobody'), k = ramp(f, n - 14, n);
  return {
    m: 'void', cam: [[s0, {z: 1.15, y: 470}], [th, {z: 1.0, y: 470}], [n - 6, {z: 1.02, y: 500}], [s1 + 14, {z: 1.3, y: 640}]], pc: '#c9b8ff', L: [{x: 960, y: 460, r: 800, k: 0.95}],
    el: <><g opacity={1 - k}><Stars f={f} /><Trio f={f} cx={960} cy={490} R={0.85} s={0.62} lit={f > s0 + 14 ? 0 : 1} glow={0.18} /></g><g opacity={k}><Street f={f} lit={0.05} off={100} /><Shrine x={960} y={870} s={1.3} f={f / 4} lit={0} mat="iron" /><Gnd y={880} col="#2f2752" /><Linga x={960} y={915} s={1.0} f={f} lit={0} /><path d={line(([[930, 710], [960, 700], [995, 716], [1010, 760], [960, 700], [950, 750]] as P[]))} fill="none" stroke="#c8bcd8" strokeWidth={2.5} opacity={0.6} />{[[250, 0], [1690, 1], [1500, 2]].map(([x, i]) => <Folk key={i} i={i} x={x + (x < 960 ? -1 : 1) * (f - n) * 1.4} y={930} s={0.74} f={f} mark={0} flip={x < 960} bend={6} skin="#5a4e68" cloth="#4a4060" cloth2="#6a5e7a" />)}</g></>,
  };
});
export const TR2: SceneDef[] = [A1, A2, A3, A4, A5, A6, N1, N2, N3, N4, N5, N6, V1, V2, V3, V4, V5, V6, V7, V8, W1, W2, W3, W4, W5, W6, W7, W8, K1, K2, K3, K4, K5, K6, K7, K8, K9, K10];
void MC; void Lock; void FullMoon; void Brahma; void Indra; void Flash; void Archer; void Peaks; void FireRow; void Bolt; void Shatter; void Gods; void sS;
