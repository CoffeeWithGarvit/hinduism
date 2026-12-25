/** Tripura, part 4: Shame on me, Nandi's run, the fire, the last prayer, one house out (sentences 118-151) */
import React from 'react';
import {sc, Gnd, Glow, pulse} from './vhelp';
import {cue as c} from '../lib/time';
import {ramp, out, pop, mix, lin, hash, clamp} from '../lib/anim';
import {City, Trio, trioAt, MATS, ArrowT, Archer, Bro, Folk, Maya, Nandi, NandiRun, Rod, Linga, Shrine, House, LeafCup, MotherChild, FireRow, Slab, Stars, SunD, Shiva, Vishnu, God, Tear, Flash, Sea, blob, mixHex, NAM} from '../kit/tkit';
import {Peaks} from '../kit/bhkit';
import {Ring, Clouds, Hills, Manuscript, Tag, Flame, Palace, Lamp} from './trprops';
import {Ridge, Streaks, Dust, Shatter} from './bh';
import {Gods} from './vh1';
import {Grief} from './tr1';
import {Street} from './tr2';
import {Bow} from './tr3';
import {poly, circ, ell, ribbon, bez, P, line, rays} from '../kit/geo';
import {SceneDef} from './common';

const Bell: React.FC<{x: number; y: number; s: number; r: number}> = ({x, y, s, r}) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`} filter="url(#p2)"><path d={ribbon([[0, -500], [0, 60]], 10, 10)} fill="#6a5a4a" /><path d={blob([[-90, 250], [-70, 120], [0, 50], [70, 120], [90, 250], [120, 278], [-120, 278]])} fill="#c8902e" /><path d={ribbon([[-108, 260], [108, 260]], 14, 14)} fill="#ffd97a" /><path d={circ(r * 1.2, 296, 22)} fill="#7a4a1e" /></g>;

// 118 the sky turns to gold
const S1 = sc(118, null, (f, s0, s1) => {
  const g = c(118, 'gold'), k = ramp(f, s0, g + 4), u = lin(f, s0 - 10, s1 + 30);
  return {
    a: 'void', b: 'heaven', k, cam: [[s0, {z: 1.0, y: 480}], [s1 + 10, {z: 1.08, x: 1000, y: 460}]], sh: [[g, 10]], pc: '#ffe9a8', pn: 50, L: [{x: mix(300, 1200, u), y: 420, r: 760, c: '#ffd77a', k: 0.5 + 0.5 * k}],
    el: <><g opacity={1 - k}><Stars f={f} /></g><path d={rays(mix(300, 1200, u), 420, 120, 1800, 20, f / 200, 0.05)} fill="#fff0b0" opacity={0.4 * k} /><Clouds f={f} y={250} col={mixHex('#3a3270', '#c89040', k)} n={9} r={110} seed={4} dir={-4} /><Clouds f={f} y={900} col={mixHex('#272044', '#a06a24', k)} n={9} r={160} seed={7} dir={-6} /><Streaks f={f} off={(f - s0) * 50} k={0.8} n={14} /><ArrowT x={mix(200, 760, u)} y={mix(560, 480, u)} r={-7} s={1.5} f={f} fire={1} vish={1} /></>,
  };
});
// 119 the gods are cheering; Nandi looks at his face
const S2 = sc(119, null, (f, s0, s1) => {
  const ch = c(119, 'cheering'), se = c(119, 'servant'), n = c(119, 'nandi');
  return {
    m: 'heaven', cam: [[s0, {z: 1.0, y: 480}], [se, {z: 1.05, y: 480}], [s1 + 10, {z: 1.3, x: 1080, y: 500}]], sh: [[ch, 8]], pc: '#ffe9a8', leaf: true, pdown: true, pn: 50, L: [{x: 960, y: 420, r: 760, k: 0.95}],
    el: <><path d={rays(960, 420, 200, 1600, 20, f / 260, 0.05)} fill="#ffe9a8" opacity={0.3} /><Hills y={830} amp={70} col="#835c2c" f={f} seed={2} />{[130, 330, 520, 1500, 1690, 1850].map((x, i) => <God key={i} i={i} x={x} y={915 - 22 * Math.abs(Math.sin(f / 5 + i))} s={0.76} f={f + i * 7} aL={[146 + 14 * Math.sin(f / 4 + i), 14]} aR={[146 + 14 * Math.cos(f / 4 + i), 14]} />)}<Gnd y={905} col="#5f411f" /><Shiva x={820} y={920} s={1.04} f={f} aL={[14, 12]} aR={[14, 12]} tilt={10} bend={4} halo={0.7} /><Bow x={690} y={650} s={0.72} r={6} /><Nandi x={mix(1360, 1180, out(f, se - 6, n + 10))} y={922} s={0.92} f={f} flip aR={[24, 30]} aL={[16, 14]} o={ramp(f, se - 10, se)} /><Tag x={1190} y={815} text="Nandi" size={46} o={ramp(f, n - 2, n + 8)} /></>,
  };
});
const S3 = sc(119, 'looks', (f, s0, s1) => {
  const t = c(119, 'terribly'), w = c(119, 'wrong'), k = ramp(f, t - 24, w);
  return {
    a: 'heaven', b: 'void', k: 0.95 * k, cam: [[s0, {z: 1.5, x: 960, y: 420}], [s1 + 14, {z: 1.85, x: 900, y: 390}]], sh: [[w, 14]], pc: '#ffe9a8', L: [{x: 880, y: 380, r: 560, c: mixHex('#ffd77a', '#a89ae0', k), k: 0.95}],
    el: <><Ridge y={820} amp={90} col={mixHex('#835c2c', '#272044', k)} off={700} seed={2} /><Gnd y={905} col={mixHex('#5f411f', '#2f2752', k)} /><Grief x={840} y={925} s={1.12} f={f} k={0.15 + 0.4 * k} halo={0.8 - 0.4 * k} tear={w - 4} /><Nandi x={1190} y={940} s={1.0} f={f} flip tilt={-8} bend={mix(0, 8, k)} aR={[mix(20, 54, k), 40]} /><Ring x={890} y={330} r={520} k={lin(f, w, w + 26)} col="#c9b8ff" /></>,
  };
});
// 120 what is it?
const S4 = sc(120, null, (f, s0, s1) => {
  const w = c(120, 'what');
  return {
    m: 'void', cam: [[s0, {z: 1.35, x: 1080, y: 450}], [s1 + 14, {z: 1.55, x: 1090, y: 430}]], pc: '#c9b8ff', L: [{x: 1090, y: 400, r: 600, c: '#c9b8ff', k: 0.95}],
    el: <><Stars f={f} /><Ridge y={820} amp={90} col="#272044" off={700} seed={2} /><Gnd y={905} col="#2f2752" /><Nandi x={1090} y={930} s={1.12} f={f} flip tilt={-12 * ramp(f, w - 4, w + 8)} aR={[mix(20, 74, ramp(f, w - 4, w + 10)), 20]} aL={[24, 60]} /><Shiva x={690} y={940} s={1.12} f={f} skin="#3a4a6a" cloth="#2f2752" cloth2="#3a3270" collar={false} halo={0.3} tilt={18} bend={8} aR={[14, 10]} /></>,
  };
});
// 121 the Matsya Purana gives us those words
const S5 = sc(121, null, (f, s0, s1) => {
  const m = c(121, 'matsya'), w = c(121, 'words');
  return {
    m: 'dawn', cam: [[s0, {z: 1.0, y: 480}], [s1 + 10, {z: 1.2, y: 480}]], sh: [[m, 8]], pc: '#fff0c0', L: [{x: 960, y: 460, r: 700, c: '#fff0c0', k: 0.8}],
    el: <><Sea y={760} f={f} col="#8ac0c8" amp={30} seed={2} />{[0, 1, 2, 3, 4, 5].map((i) => <Manuscript key={i} x={(260 + i * 330 + (f - s0) * 0.8) % 2100 - 80} y={170 + (i % 3) * 60} s={0.4} />)}<path d={blob([[640, 640], [760, 540], [960, 510], [1160, 540], [1270, 630], [1380, 560], [1360, 720], [1270, 660], [1140, 740], [940, 760], [740, 720]])} fill="#5a9aa8" filter="url(#p2)" transform={`translate(0 ${125 + 10 * Math.sin(f / 14)})`} /><path d={circ(730, 745 + 10 * Math.sin(f / 14), 12)} fill="#1a3a44" /><Manuscript x={960} y={470} s={1.35 * (f < m - 8 ? 0.01 : pop(f, m - 8, 16))} glow={1} /><Tag x={960} y={640} text="Matsya Purana" size={56} o={ramp(f, m, m + 10)} /><Sea y={840} f={f} col="#5aa0b0" amp={26} sp={1.4} seed={5} /><Glow x={960} y={470} r={90} k={0.4 * pulse(f, w, 6, 30)} /></>,
  };
});
// 122 shame on me
const S6 = sc(122, null, (f, s0, s1) => {
  const t = c(122, 'shame'), m = c(122, 'me');
  return {
    m: 'gore', cam: [[s0, {z: 1.6, x: 980, y: 400}], [s1 + 16, {z: 2.1, x: 985, y: 370}]], sh: [[t, 26], [m, 10]], pc: '#ff8a4a', L: [{x: 960, y: 360, r: 560, c: '#ff6a2a', k: 0.95}, {x: 960, y: 500, r: 800, c: '#c98a6a', k: 0.5}],
    el: <><Ridge y={800} amp={120} col="#3a1210" off={200} seed={3} /><Gnd y={905} col="#2e1010" /><Grief x={920} y={940} s={1.15} f={f} k={ramp(f, s0 - 16, t + 6)} both halo={0.55} tear={t} />{[0, 1, 2].map((i) => <Ring key={i} x={990} y={330} r={800} k={lin(f, t + i * 6, t + 30 + i * 6)} col="#ff9a5a" w={18} />)}</>,
  };
});
// 123 he tells Nandi why
const S7 = sc(123, null, (f, s0, s1) => {
  const n = c(123, 'nandi'), w = c(123, 'why');
  return {
    m: 'void', cam: [[s0, {z: 1.15, y: 480}], [s1 + 12, {z: 1.3, y: 460}]], pc: '#c9b8ff', L: [{x: 960, y: 420, r: 640, c: '#c9b8ff', k: 0.95}],
    el: <><Stars f={f} /><Ridge y={820} amp={90} col="#272044" off={700} seed={2} /><Gnd y={905} col="#2f2752" /><Shiva x={740} y={925} s={1.08} f={f} bend={10} tilt={10} aR={[72, 10]} aL={[20, 20]} halo={0.6} /><Nandi x={1130} y={925} s={0.98} f={f} flip bend={10 * ramp(f, n - 6, n + 8)} aR={[40, 60]} /><path d={ribbon(Array.from({length: 12}, (_, i) => [850 + i * 18, 372 + 12 * Math.sin(i * 0.9 + f / 5)] as P), 6, 3)} fill="#ffe9c0" opacity={0.8 * ramp(f, n, w)} /><Glow x={940} y={420} r={60} k={0.4 * pulse(f, w)} /></>,
  };
});
// 124 Maya is in there
const M1 = sc(124, null, (f, s0, s1) => {
  const m = c(124, 'maya'), t = c(124, 'there');
  return {
    m: 'dark', cam: [[s0, {z: 1.0, y: 520}], [t, {z: 2.2, y: 640}], [s1 + 16, {z: 2.5, y: 645}]], sh: [[m, 14]], pc: '#ffcf80', L: [{x: 960, y: 600, r: 680, c: '#ffc84a', k: 1}],
    el: <><Stars f={f} /><City x={960} y={760} s={1.5} mat="gold" f={f} bob={0} glow={0.6} /><path d="M870,778 L870,610 Q960,540 1050,610 L1050,778Z" fill="#fff0b8" /><Maya x={960} y={772} s={0.28} f={f} aL={NAM} aR={NAM} /><Glow x={960} y={680} r={60} k={0.4 * pulse(f, m, 6, 40)} /></>,
  };
});
// 125 the builder
const M2 = sc(125, null, (f, s0, s1) => {
  const b = c(125, 'builder');
  return {
    m: 'forge', cam: [[s0, {z: 1.1, y: 480}], [s1 + 14, {z: 1.25, y: 470}]], sh: [[b, 10]], pc: '#ffb060', pn: 36, L: [{x: 960, y: 440, r: 680, c: '#ffc070', k: 0.95}],
    el: <><Palace x={960} y={890} s={1.2} /><Gnd y={895} col="#4a2024" /><Maya x={960} y={925} s={1.1} f={f} aR={[mix(30, 74, ramp(f, b - 6, b + 4)), 90]} aL={[30, 40]} holdR={<Rod s={0.7} />} />{[[430, 0], [1500, 1]].map(([x, i]) => <g key={i} transform={`translate(${x} 900) scale(${f < b - 6 + i * 4 ? 0.01 : pop(f, b - 6 + i * 4, 14)})`}><House x={0} y={0} s={0.8} f={f} /></g>)}</>,
  };
});
// 126 devoted to me, and today he is going to die
const M3 = sc(126, null, (f, s0, s1) => {
  const t = c(126, 'today'), d = c(126, 'die'), k = ramp(f, t - 8, t + 10);
  return {
    a: 'heaven', b: 'blood', k, cam: [[s0, {z: 1.15, y: 540}], [t, {z: 1.2, y: 520}], [s1 + 12, {z: 1.4, y: 500}]], sh: [[t, 10], [d, 20]], pc: '#ffb060', L: [{x: 960, y: 560, r: 660, c: mixHex('#ffd77a', '#ff6a2a', k), k: 0.95}],
    el: <><Shrine x={1230} y={880} s={0.95} f={f} /><Gnd y={895} col={mixHex('#5f411f', '#3a1412', k)} /><Linga x={1230} y={900} s={0.75} f={f} /><Maya x={760} y={930} s={1.1} f={f} pose="kneel" bend={mix(8, 14, k)} aL={NAM} aR={NAM} />{k > 0.01 && <g opacity={k}><FireRow y={1010} f={f} k={k} h={240} n={13} /><ArrowT x={mix(-500, 60, k)} y={mix(-60, 150, k)} r={28} s={1.0} f={f} fire={1} vish={1} /></g>}</>,
  };
});
// 127 the arrow is already flying
const M4 = sc(127, null, (f, s0, s1) => {
  const a = c(127, 'arrow'), fl = c(127, 'flying');
  return {
    m: 'storm', cam: [[s0, {z: 1.15, x: 1000, y: 500}], [s1 + 6, {z: 1.0, x: 960, y: 500}]], sh: [[a, 14]], pc: '#d8ecff', L: [{x: 1100, y: 480, r: 660, c: '#ffb04a', k: 0.95}],
    el: <><Clouds f={f} y={250} col="#335266" n={9} r={140} seed={4} dir={-7} /><Streaks f={f} off={(f - s0) * 80} k={1} n={22} /><Clouds f={f} y={900} col="#223a4b" n={9} r={170} seed={7} dir={-10} /><Trio f={f} al={0.95} cx={1640} cy={430} R={0.4} s={0.24 + 0.05 * lin(f, s0, s1)} /><ArrowT x={440 + 5 * Math.sin(f / 2)} y={520 + 12 * Math.sin(f / 6)} r={-5} s={1.8} f={f} fire={1} vish={1} /><Ring x={1200} y={490} r={420} k={((f - s0) % 20) / 20} col="#ffd9a0" w={14} /><Glow x={1200} y={490} r={60} k={0.3 * pulse(f, fl)} /></>,
  };
});
// 128 so Nandi runs
const N1 = sc(128, null, (f, s0, s1) => {
  const r = c(128, 'runs');
  return {
    m: 'forge', cam: [[s0, {z: 1.1, y: 520}], [s1 + 6, {z: 1.2, y: 520}]], sh: [[r, 16]], pc: '#ffb060', L: [{x: 960, y: 480, r: 660, c: '#ffb060', k: 0.95}],
    el: <><Clouds f={f} y={220} col="#5a2a2c" n={8} r={110} seed={4} dir={-7} /><Ridge y={800} amp={120} col="#5a2a2c" off={f * 14} seed={3} /><Ridge y={870} amp={60} col="#4a2024" off={f * 24} seed={5} /><Streaks f={f} off={(f - s0) * 70} k={0.9} n={16} /><Gnd y={905} col="#3a1a1e" /><NandiRun x={mix(700, 1020, out(f, s0 - 6, s1))} y={925} s={1.12} f={f} ph={f / 2.6} lean={26} /><Dust x={760} y={915} f={f} k={0.9} col="#a87a5a" n={12} /></>,
  };
});
// 129 like the wind, like a thought
const N2 = sc(129, null, (f, s0, s1) => {
  const w = c(129, 'wind'), th = c(129, 'thought'), k = ramp(f, th - 10, th + 2);
  return {
    a: 'storm', b: 'void', k, cam: [[s0, {z: 1.0, y: 500}], [s1 + 6, {z: 1.12, x: 1040, y: 500}]], sh: [[w, 8], [th, 12]], pc: '#d8ecff', pn: 40, L: [{x: 960, y: 480, r: 700, c: mixHex('#d8ecff', '#c9b8ff', k), k: 0.95}],
    el: <><g opacity={k}><Stars f={f} n={70} /></g>{[0, 1, 2, 3, 4, 5].map((i) => { const u = ((f * 1.6 + i * 27) % 160) / 160; return <path key={i} d={ribbon(Array.from({length: 22}, (_, j) => [2100 - u * 2900 + j * 44, 260 + i * 110 + 34 * Math.sin(j * 0.4 + i)] as P), 4, 14)} fill="#e8f4fa" opacity={0.5 * (1 - k) * ramp(f, w - 12, w)} />; })}<Clouds f={f} y={940} col={mixHex('#223a4b', '#272044', k)} n={9} r={150} seed={7} dir={-10} /><Streaks f={f} off={(f - s0) * 90} k={1} n={22} />{[4, 3, 2, 1].map((i) => <NandiRun key={i} x={mix(780, 1060, lin(f, s0, s1)) - i * 120 * k} y={830} s={1.0} f={f - i * 3} ph={(f - i * 3) / 2.2} lean={30} o={0.16 * (5 - i) * k} />)}<NandiRun x={mix(780, 1060, lin(f, s0, s1))} y={830 + 10 * Math.sin(f / 4)} s={1.0} f={f} ph={f / 2.2} lean={30} /></>,
  };
});
const N3 = sc(129, 'reaches', (f, s0, s1) => {
  const ci = c(129, 'city'), b = c(129, 'before'), u = out(f, s0 - 8, ci + 10);
  return {
    m: 'storm', cam: [[s0, {z: 1.0, y: 480}], [s1 + 10, {z: 1.12, x: 1080, y: 480}]], sh: [[ci, 10], [b, 6]], pc: '#ffd77a', L: [{x: 1360, y: 480, r: 620, c: '#ffc84a', k: 0.95}],
    el: <><Clouds f={f} y={210} col="#335266" n={8} r={110} seed={3} /><Clouds f={f} y={920} col="#223a4b" n={9} r={150} seed={7} /><City x={1380} y={680} s={1.2} mat="gold" f={f} bob={0} /><path d={ribbon(bez([-300, 1000], [500, 920], [900, 760], [1240, 690], 20), 110, 40)} fill="#5e7a8e" filter="url(#p1)" /><NandiRun x={mix(300, 1180, u)} y={mix(930, 745, u)} s={mix(0.9, 0.5, u)} f={f} ph={f / 2.4} lean={24} /><ArrowT x={mix(-620, 60, lin(f, s0, s1 + 10))} y={mix(120, 260, lin(f, s0, s1))} r={9} s={0.9} f={f} fire={1} vish={1} o={ramp(f, b - 10, b)} /></>,
  };
});
// 130 he finds Maya and tells him
const N4 = sc(130, null, (f, s0, s1) => {
  const m = c(130, 'maya'), t = c(130, 'tells'), e = c(130, 'end'), u = out(f, s0 - 8, m), k = ramp(f, e - 10, e + 6);
  return {
    a: 'heaven', b: 'forge', k, cam: [[s0, {z: 1.05, y: 500}], [s1 + 10, {z: 1.24, y: 490}]], sh: [[m, 8], [e, 14]], pc: '#ffb060', L: [{x: 960, y: 460, r: 700, c: mixHex('#ffd77a', '#ff9a4a', k), k: 0.95}],
    el: <><Street f={f} lit={0.9} off={90} /><Gnd y={880} col={mixHex('#5f411f', '#4a2024', k)} />{u < 0.97 ? <NandiRun x={mix(-100, 720, u)} y={925} s={0.98} f={f} ph={f / 2.6} lean={20 * (1 - u)} /> : <Nandi x={720} y={925} s={0.98} f={f} aR={[mix(24, 78, ramp(f, t - 6, t + 4)), 12]} aL={[mix(20, 100, k), 40]} bend={8} />}<Maya x={1200} y={925} s={1.04} f={f} flip mark={1} tilt={-10 * ramp(f, e, e + 8)} aR={[mix(14, 50, ramp(f, e, e + 8)), mix(20, 100, ramp(f, e, e + 8))]} aL={[20, 20]} /><Ring x={960} y={440} r={700} k={lin(f, e, e + 26)} col="#ffb060" /></>,
  };
});
// 131 take your house and go
const N5 = sc(131, null, (f, s0, s1) => {
  const h = c(131, 'house'), g = c(131, 'go'), k = ramp(f, g - 4, s1 + 20);
  return {
    m: 'forge', cam: [[s0, {z: 1.05, y: 500}], [s1 + 12, {z: 1.18, y: 480}]], sh: [[h, 10], [g, 14]], pc: '#ffb060', pn: 36, L: [{x: 1140, y: 560, r: 640, c: '#ffc86a', k: 0.95}],
    el: <><Street f={f} lit={0.6} off={260} /><Gnd y={880} col="#4a2024" /><House x={1160} y={890 - 90 * k} s={1.35} f={f} fly={k > 0 ? 1 : 0} /><path d={ell(1160, 900, 280 * (1 - 0.3 * k), 26)} fill="#1a0c0e" opacity={0.6 * k} /><Nandi x={440} y={925} s={0.98} f={f} aR={[84, 4]} bend={6} /><Maya x={760} y={925} s={0.96} f={f} aR={[mix(30, 78, ramp(f, h - 6, h + 6)), 10]} /><Ring x={1160} y={700} r={560} k={lin(f, h, h + 24)} col="#ffc86a" /></>,
  };
});
// 132 and Maya goes
const N6 = sc(132, null, (f, s0, s1) => {
  const g = c(132, 'goes'), u = ramp(f, s0 - 6, s1 + 14);
  return {
    m: 'storm', cam: [[s0, {z: 1.1, y: 520}], [s1 + 10, {z: 1.0, x: 900, y: 460}]], pc: '#ffd77a', L: [{x: 1360, y: 560, r: 520, c: '#ffc84a', k: 0.8}, {x: mix(1200, 480, u), y: mix(600, 300, u), r: 420, c: '#ffe0a0', k: 0.9}],
    el: <><Stars f={f} n={50} /><Clouds f={f} y={900} col="#223a4b" n={9} r={150} seed={7} /><City x={1430} y={760} s={1.1} mat="gold" f={f} bob={0} /><g><path d={ribbon(bez([1260, 620], [1000, 600], [mix(1100, 760, u), mix(560, 420, u)], [mix(1200, 520, u), mix(600, 370, u)], 18), 4, 26)} fill="#ffe9a8" opacity={0.4} /><House x={mix(1200, 520, u)} y={mix(600, 370, u)} s={0.8} f={f} fly={1} r={-6} /><Maya x={mix(1200, 520, u)} y={mix(600, 370, u) + 4} s={0.17} f={f} /></g><Glow x={mix(1200, 520, u)} y={mix(540, 300, u)} r={50} k={0.3 * pulse(f, g)} /></>,
  };
});
// 133 the arrow comes down
const F1 = sc(133, null, (f, s0, s1) => {
  const a = c(133, 'arrow'), d = c(133, 'down'), u = clamp(lin(f, s0 - 6, d)), k = ramp(f, d, d + 12);
  return {
    a: 'void', b: 'blood', k, cam: [[s0, {z: 1.0, y: 440}], [d, {z: 1.1, y: 480}], [s1 + 14, {z: 1.2, y: 500}]], sh: [[d, 40]], pc: '#ff8a2a', pn: 46, L: [{x: 960, y: 480, r: 800, c: mixHex('#ffd77a', '#ff7a2a', k), k: 1}], front: <Flash f={f} t={d} k={1} />,
    el: <><Stars f={f} n={60} /><path d={poly([[900, -300], [1020, -300], [1090, 1300], [830, 1300]])} fill="#ffb04a" opacity={0.6 * k} /><Trio f={f} al={1} cx={960} cy={540} R={0.86} s={0.6} burn={k} />{f < d + 2 && <ArrowT x={mix(300, 860, u * u)} y={mix(-760, -140, u * u)} r={mix(62, 80, u)} s={1.35} f={f} fire={1} vish={1} />}{[0, 1, 2].map((i) => <Ring key={i} x={960} y={420} r={1100} k={lin(f, d + i * 5, d + 28 + i * 5)} col="#ffb04a" w={30} />)}<Glow x={700} y={120} r={60} k={0.3 * pulse(f, a)} /></>,
  };
});
// 134 three cities burn, like a cup folded from a leaf
const F2 = sc(134, null, (f, s0, s1) => {
  const t = c(134, 'three'), b = c(134, 'burn');
  return {
    m: 'blood', cam: [[s0, {z: 1.0, y: 470}], [s1 + 8, {z: 1.12, y: 480}]], sh: [[t, 8], [b, 16]], pc: '#ff8a2a', pn: 50, L: [{x: 960, y: 480, r: 800, c: '#ff7a2a', k: 1}],
    el: <><Clouds f={f} y={190} col="#5a1e1a" n={8} r={120} seed={3} /><Trio f={f} al={0.25} cx={960} cy={470} R={0.95} s={0.74} burn={0.6 + 0.4 * ramp(f, b - 6, b + 8)} glow={0.6} /><FireRow y={1080} f={f} k={1} h={300} n={12} /></>,
  };
});
const F3 = sc(134, 'text', (f, s0, s1) => {
  const cu = c(134, 'cup'), l = c(134, 'leaf'), k = ramp(f, cu, s1 + 12);
  return {
    m: 'dark', cam: [[s0, {z: 1.1, y: 560}], [s1 + 10, {z: 1.4, y: 620}]], sh: [[l, 8]], pc: '#ffb060', L: [{x: 960, y: 620, r: 700, c: '#ffb04a', k: 1}],
    el: <><Gnd y={840} col="#3a2a34" /><path d={ell(960, 850, 420, 44)} fill="#1e141c" opacity={0.6} /><LeafCup x={960} y={850} s={1.5 * (f < s0 - 4 ? 0.01 : 1)} f={f} burn={k} /><Glow x={960} y={600} r={80} k={0.3 * pulse(f, l)} col="#ff9a4a" /></>,
  };
});
// 135 a mother lifts up her little boy
const F4 = sc(135, null, (f, s0, s1) => {
  const l = c(135, 'lifts'), bo = c(135, 'boy'), be = c(135, 'begs');
  return {
    m: 'blood', cam: [[s0, {z: 1.2, y: 560}], [be, {z: 1.08, y: 470}], [s1 + 8, {z: 1.18, y: 440}]], pc: '#ff8a2a', pn: 44, L: [{x: 960, y: 420, r: 640, c: '#ffd0a0', k: 0.95}, {x: 960, y: 900, r: 700, c: '#ff6a2a', k: 0.8}],
    el: <><Street f={f} lit={0.2} off={180} /><FireRow y={900} f={f} k={0.8} h={380} n={12} seed={3} /><Gnd y={900} col="#3a1412" /><MotherChild x={960} y={925} s={1.02} f={f} lift={out(f, l - 6, bo + 4)} />{[[230, 5], [1690, 8]].map(([x, i]) => <Flame key={i} x={x} y={1000} w={330} h={620 + 60 * pulse(f, be, 6, 40)} f={f + i * 9} seed={i} />)}</>,
  };
});
// 136 only a child; 137 it took me so much to have him
const F5 = sc(136, null, (f, s0, s1) => ({
  m: 'gore', cam: [[s0, {z: 1.5, y: 300}], [s1 + 14, {z: 1.75, y: 270}]], pc: '#ffb060', L: [{x: 960, y: 300, r: 520, c: '#ffe0b0', k: 1}],
  el: <><FireRow y={900} f={f} k={0.7} h={420} n={12} seed={3} /><MotherChild x={960} y={925} s={1.02} f={f} lift={1} /><Glow x={960} y={200} r={90} k={0.3 + 0.1 * Math.sin(f / 9)} col="#ffe0b0" /></>,
}));
const F6 = sc(137, null, (f, s0, s1) => {
  const m = c(137, 'much'), h = c(137, 'have'), k = ramp(f, h - 8, h + 10);
  return {
    a: 'dark', b: 'heaven', k: 0.5, cam: [[s0, {z: 1.1, y: 560}], [s1 + 14, {z: 1.3, y: 560}]], pc: '#ffe0b0', L: [{x: 960, y: 600, r: 640, c: '#ffd0a0', k: 1}],
    el: <><Shrine x={1420} y={880} s={0.8} f={f} /><Gnd y={895} col="#4a3428" />{[0, 1, 2, 3, 4].map((i) => <Lamp key={i} x={300 + i * 130} y={895 + (i % 2) * 14} s={0.8} f={f + i * 7} lit={ramp(f, s0 - 4 + i * 5, s0 + 4 + i * 5)} />)}<Folk i={1} skin="#a86a4a" cloth="#b8445a" cloth2="#f0c070" x={960} y={1080} s={1.1} f={f} bend={4} tilt={14} mark={0} aL={[mix(14, 20, k), mix(231, 256, k)]} aR={[mix(14, 20, k), mix(231, 256, k)]} /><g opacity={k} transform={`translate(975 ${665 + 6 * Math.sin(f / 14)})`} filter="url(#p1)"><path d={blob([[-70, 10], [-30, -36], [40, -30], [80, 10], [40, 44], [-30, 44]])} fill="#fff0d0" /><path d={circ(-46, -10, 26)} fill="#b87a54" /></g><Glow x={975} y={655} r={70} k={0.5 * k} col="#ffe0b0" /><Glow x={960} y={600} r={50} k={0.2 * pulse(f, m)} /></>,
  };
});
// 138 the fire does not stop
const F7 = sc(138, null, (f, s0, s1) => {
  const n = c(138, 'not'), k = ramp(f, s0 - 10, s1 + 6);
  return {
    m: 'blood', cam: [[s0, {z: 1.0, y: 480}], [s1 + 14, {z: 1.2, y: 560}]], sh: [[n, 18]], pc: '#ffb060', pn: 60, L: [{x: 960, y: 700, r: 900, c: '#ff7a2a', k: 1}],
    el: <><Street f={f} lit={0.1} off={180} /><FireRow y={920} f={f} k={0.6 + 0.4 * k} h={640} n={10} seed={3} /><FireRow y={1040} f={f + 20} k={0.7 + 0.5 * k} h={mix(380, 860, k)} n={9} seed={6} /><FireRow y={1120} f={f + 41} k={0.8 + 0.5 * k} h={mix(260, 640, k)} n={8} seed={9} /></>,
  };
});
// 139 in the middle of the flames, the eldest brother looks up
const T1 = sc(139, null, (f, s0, s1) => {
  const p = c(139, 'purana'), m = c(139, 'middle');
  return {
    a: 'dawn', b: 'blood', k: ramp(f, m - 16, m - 2), cam: [[s0, {z: 1.05, y: 480}], [s1 + 8, {z: 1.2, y: 480}]], sh: [[m, 10]], pc: '#ffb060', pn: 40, L: [{x: 960, y: 460, r: 700, c: '#ffc070', k: 0.95}],
    el: <><g opacity={1 - ramp(f, m - 12, m)}><Manuscript x={960} y={470} s={1.5} glow={1} /><Tag x={960} y={660} text="Shiva Purana" size={54} o={ramp(f, p - 14, p)} /></g>{f > m - 20 && <FireRow y={1080} f={f} k={ramp(f, m - 20, m + 6)} h={760} n={9} seed={4} />}</>,
  };
});
const T2 = sc(139, 'flames', (f, s0, s1) => {
  const e = c(139, 'eldest'), up = c(139, 'up'), k = ramp(f, up - 10, up + 6);
  return {
    m: 'blood', cam: [[s0, {z: 1.05, y: 540}], [s1 + 10, {z: 1.35, y: 440}]], pc: '#ffb060', pn: 44, L: [{x: 960, y: 420, r: 640, c: '#ffc890', k: 0.95}],
    el: <><City x={960} y={780} s={1.3} mat="gold" f={f} burn={0.7} bob={0} /><FireRow y={920} f={f} k={0.8} h={430} n={11} seed={3} /><Bro i={0} crown mark={0} x={960} y={940} s={1.12} f={f} pose="stand" tilt={mix(20, -14, k)} bend={mix(8, -3, k)} aL={[18, 20]} aR={[18, 20]} /><FireRow y={1110} f={f + 30} k={0.8} h={320} n={11} seed={7} /><Glow x={960} y={330} r={70} k={0.4 * pulse(f, e, 6, 40)} /></>,
  };
});
// 140 every reason to curse the god who is burning him
const T3 = sc(140, null, (f, s0, s1) => {
  const cu = c(140, 'curse'), g = c(140, 'god'), b = c(140, 'burning'), k = ramp(f, cu - 10, cu);
  return {
    m: 'gore', cam: [[s0, {z: 1.25, x: 900, y: 460}], [g, {z: 1.02, y: 470}], [s1 + 10, {z: 1.1, y: 480}]], sh: [[cu, 14], [b, 14]], pc: '#ff8a4a', pn: 44, L: [{x: 700, y: 520, r: 600, c: '#ff7a3a', k: 0.95}, {x: 1460, y: 300, r: 520, c: '#ffc890', k: 0.8 * ramp(f, g - 12, g)}],
    el: <><g opacity={0.9 * ramp(f, g - 14, g + 4)}><Archer x={1500} y={760} s={0.9} f={f} flip draw={0} hold={false} halo={0.9} aim={0} /><Clouds f={f} y={820} col="#4a1614" n={9} r={100} seed={5} /></g><FireRow y={940} f={f} k={0.9} h={460} n={12} seed={3} /><Bro i={0} crown mark={0} x={700} y={945} s={1.12} f={f} bend={-4 * k} tilt={-10} aR={[mix(18, 116, k), mix(20, 30, k)]} aL={[mix(18, 40, k), 50]} /><FireRow y={1110} f={f + 30} k={0.8 + 0.3 * ramp(f, b, b + 10)} h={340} n={11} seed={7} /></>,
  };
});
// 141 instead he prays
const T4 = sc(141, null, (f, s0, s1) => {
  const p = c(141, 'prays'), k = ramp(f, p - 14, p + 6);
  return {
    a: 'blood', b: 'heaven', k: 0.8 * k, cam: [[s0, {z: 1.2, y: 500}], [s1 + 12, {z: 1.4, y: 520}]], sh: [[p, 6]], pc: '#ffd77a', pn: 40, L: [{x: 960, y: 500, r: 640, c: '#ffe0a0', k: 1}],
    el: <><FireRow y={930} f={f} k={0.7 - 0.25 * k} h={420} n={12} seed={3} /><Bro i={0} crown mark={k} x={960} y={945} s={1.2} f={f} pose={k > 0.35 ? 'kneel' : 'stand'} bend={10 * k} tilt={8 * k} aL={[14, mix(20, 231, k)]} aR={[14, mix(20, 231, k)]} /><FireRow y={1130} f={f + 30} k={0.6} h={280} n={11} seed={7} /><Ring x={960} y={560} r={700} k={lin(f, p, p + 34)} /></>,
  };
});
// 142 wherever I am born again, let my mind stay with you
const T5 = sc(142, null, (f, s0, s1) => {
  const b = c(142, 'born');
  return {
    m: 'void', cam: [[s0, {z: 1.0, y: 480}], [s1 + 6, {z: 1.12, y: 480}]], pc: '#ffd36b', L: [{x: 960, y: 480, r: 720, k: 0.95}],
    el: <><Stars f={f} n={70} />{Array.from({length: 7}, (_, i) => { const a = -1.5708 + (i - 3) * 0.43, t = b - 14 + i * 6, k = f < t ? 0.01 : pop(f, t, 16), x = 960 + 720 * Math.cos(a), y = 800 + 560 * Math.sin(a); return <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><path d={circ(0, 0, 96)} fill={['#8a5a2a', '#3d6a8a', '#4a7a4e', '#a83e2a', '#6a4a8a', '#b8862e', '#3f7a78'][i]} filter="url(#p1)" />{i % 3 === 2 ? <path d={blob([[-50, 20], [-30, -20], [10, -24], [40, -50], [58, -20], [40, 6], [44, 50], [28, 50], [20, 20], [-24, 22], [-28, 50], [-44, 50]])} fill="#f3e6cc" /> : <Folk i={i} x={0} y={78} s={0.24} f={f + i * 9} aL={NAM} aR={NAM} />}</g>; })}<Bro i={0} crown x={960} y={940} s={0.94} f={f} pose="kneel" aL={NAM} aR={NAM} bend={6} /><Gnd y={935} col="#2f2752" /></>,
  };
});
const T6 = sc(142, 'let', (f, s0, s1) => {
  const st = c(142, 'stay'), y = c(142, 'you'), k = ramp(f, s0, y);
  return {
    m: 'heaven', cam: [[s0, {z: 1.15, y: 520}], [s1 + 12, {z: 1.3, y: 450}]], pc: '#ffe9a8', pn: 40, L: [{x: 960, y: 380, r: 700, c: '#ffe9b0', k: 1}],
    el: <><g opacity={0.35 + 0.6 * k}><Shiva x={960} y={1130} s={1.5} f={f} halo={1} aL={[50, 40]} aR={[50, 40]} /></g><Bro i={0} crown x={960} y={960} s={0.86} f={f} pose="kneel" aL={NAM} aR={NAM} bend={4} tilt={-8} /><path d={Array.from({length: 9}, (_, i) => { const u = ((f + i * 13) % 60) / 60; return circ(960 + 40 * Math.sin(u * 7 + i), mix(650, 360, u), 9 * (1 - u) + 3); }).join('')} fill="#fff4c8" opacity={ramp(f, st - 10, st)} /><FireRow y={1130} f={f} k={0.5} h={220} n={12} seed={7} /></>,
  };
});
// 143 the trick had worked on him, but it did not last to the end
const T7 = sc(143, null, (f, s0, s1) => {
  const tr = c(143, 'trick'), n = c(143, 'not'), e = c(143, 'end'), k = lin(f, n - 6, e + 10);
  return {
    a: 'void', b: 'heaven', k: 0.8 * ramp(k, 0.3, 1), cam: [[s0, {z: 1.1, y: 470}], [s1 + 10, {z: 1.25, y: 460}]], sh: [[tr, 6], [n, 10]], pc: '#ffd36b', L: [{x: 960, y: 460, r: 680, c: '#ffe0a0', k: 0.95}],
    el: <><g opacity={1 - k}><Manuscript x={960} y={300} s={1.7} /></g>{Array.from({length: 26}, (_, i) => { const u = clamp(k * 1.5 - hash(i, 2) * 0.5); return u > 0 ? <path key={i} d={poly([[-22, -16], [20, -20], [24, 14], [-18, 18]])} transform={`translate(${620 + (i % 9) * 85 + 260 * u * (hash(i, 5) - 0.5)} ${255 + Math.floor(i / 9) * 44 - 260 * u}) rotate(${u * 220 * (hash(i, 6) - 0.5)}) scale(${1 - 0.5 * u})`} fill={i % 3 ? '#e8d4a8' : '#8a3a1e'} opacity={1 - u} /> : null; })}<Gnd y={905} col="#4a3428" /><Bro i={0} crown x={960} y={945} s={1.02} f={f} pose="kneel" mark={ramp(f, n - 4, n + 14)} aL={NAM} aR={NAM} tilt={-6 * k} /><FireRow y={1120} f={f} k={0.6} h={240} n={12} seed={7} /></>,
  };
});
// 144 everyone who had worshipped Shiva was taken into his realm
const T8 = sc(144, null, (f, s0, s1) => {
  const e = c(144, 'everyone'), w = c(144, 'worshipped');
  return {
    m: 'blood', cam: [[s0, {z: 1.05, y: 540}], [s1 + 6, {z: 1.0, y: 440}]], pc: '#ffe0a0', pn: 60, L: [{x: 960, y: 260, r: 700, c: '#fff0c0', k: 0.95}, {x: 960, y: 900, r: 760, c: '#ff7a2a', k: 0.7}],
    el: <><path d={poly([[760, -300], [1160, -300], [1560, 1000], [360, 1000]])} fill="#ffe9b0" opacity={0.28 * ramp(f, e, w)} /><FireRow y={930} f={f} k={0.7} h={330} n={12} seed={3} />{[0, 1, 2, 3, 4, 5, 6].map((i) => { const u = ramp(f, w - 20 + i * 5, s1 + 40 + i * 8), glow = ramp(f, e - 4 + i * 3, e + 12 + i * 3); return <g key={i}><Glow x={300 + i * 220} y={740 - 420 * u} r={60} k={0.5 * glow} col="#ffe9b0" /><Folk i={i} x={300 + i * 220} y={960 - 420 * u + 8 * Math.sin(f / 10 + i)} s={0.72} f={f + i * 9} mark={glow} aL={NAM} aR={NAM} tilt={-8} /></g>; })}<FireRow y={1120} f={f + 30} k={0.7} h={260} n={12} seed={7} /></>,
  };
});
const T9 = sc(144, 'taken', (f, s0, s1) => {
  const r = c(144, 'realm'), fo = c(144, 'followers'), u = lin(f, s0 - 14, s1);
  return {
    m: 'storm', cam: [[s0, {z: 1.0, y: 480}], [s1 + 10, {z: 1.12, y: 480}]], pc: '#f4fbff', pdown: true, pn: 40, L: [{x: 960, y: 360, r: 760, c: '#ffe9c0', k: 1}],
    el: <><Peaks y={860} col="#5a7a90" h={640} seed={6} /><path d={poly([[640, 900], [760, 740], [1160, 740], [1280, 900]])} fill="#7a96a8" filter="url(#p1)" /><Shiva x={960} y={770} s={1.02} f={f} pose="sit" halo={1} aL={[46, 40]} aR={[46, 40]} /><Gnd y={895} col="#3a5868" />{[0, 1, 2, 3, 4, 5].map((i) => { const L = i % 2 === 0, k = Math.floor(i / 2), X = L ? 590 - k * 190 : 1330 + k * 190; return <Folk key={i} i={i} x={X} y={mix(300 - k * 40, 935, out(u, 0.02 * i, 0.4 + 0.05 * i))} s={0.76} f={f + i * 9} flip={!L} aL={NAM} aR={NAM} bend={4} />; })}<Glow x={960} y={560} r={80} k={0.35 * pulse(f, r, 6, 40)} /><Ring x={960} y={440} r={860} k={lin(f, fo, fo + 30)} /></>,
  };
});
// 145 the gods got their heaven back
const Z1 = sc(145, null, (f, s0, s1) => {
  const h = c(145, 'heaven');
  return {
    m: 'heaven', cam: [[s0, {z: 1.0, y: 500}], [s1 + 10, {z: 1.12, y: 480}]], sh: [[h, 8]], pc: '#ffe9a8', leaf: true, pdown: true, pn: 46, L: [{x: 960, y: 420, r: 760, k: 0.95}],
    el: <><path d={rays(960, 420, 200, 1600, 20, f / 260, 0.05)} fill="#ffe9a8" opacity={0.3} /><Palace x={960} y={860} s={1.5} /><Clouds f={f} y={900} col="#c89a50" n={9} r={110} seed={3} />{[260, 520, 960, 1400, 1660].map((x, i) => <God key={i} i={i} x={x} y={930 - 14 * Math.abs(Math.sin(f / 5 + i)) + 60 * (1 - out(f, s0 - 10 + i * 3, h + i * 3))} s={0.8} f={f + i * 7} aL={[140 + 14 * Math.sin(f / 5 + i), 14]} aR={[140 + 14 * Math.cos(f / 5 + i), 14]} />)}</>,
  };
});
// 146 the burning cities dropped into the sea
const Z2 = sc(146, null, (f, s0, s1) => {
  const d = c(146, 'dropped'), se = c(146, 'sea');
  return {
    m: 'storm', cam: [[s0, {z: 1.0, y: 440}], [s1 + 14, {z: 1.08, y: 540}]], sh: [[d, 8], [se, 26]], pc: '#ffb060', pn: 40, L: [{x: 960, y: 480, r: 760, c: '#ff9a4a', k: 0.95}],
    el: <><Clouds f={f} y={170} col="#335266" n={8} r={110} seed={3} /><Sea y={730} f={f} col="#2f6a80" amp={36} seed={1} />{[[480, 0], [960, 1], [1440, 2]].map(([x, i]) => { const u = lin(f, d - 8 + i * 5, se + 2 + i * 4), q = u * u; return <City key={i} x={x} y={mix(380, 930, q)} s={0.62} mat={MATS[i]} f={f + i * 20} burn={1} r={(i - 1) * -10 * q + 6 * q} bob={1 - u} />; })}<Sea y={800} f={f} col="#25566c" amp={44} sp={1.4} seed={5} />{[[480, 0], [960, 1], [1440, 2]].map(([x, i]) => { const t = se - 4 + i * 4, u = lin(f, t, t + 34); return u > 0 && u < 1 ? <g key={i} opacity={1 - u * u}>{[-3, -2, -1, 0, 1, 2, 3].map((j) => <path key={j} d={circ(x + j * 46 * (0.5 + u), 800 - (330 - 60 * Math.abs(j)) * Math.sin(Math.PI * Math.min(1, u * 1.1)), 26 - 3 * Math.abs(j))} fill="#cfe8f0" />)}</g> : null; })}<Sea y={890} f={f} col="#1c4456" amp={30} sp={1.8} seed={9} /></>,
  };
});
// 147 a name that people still sing in his temples: the ender of the three cities
const Z3 = sc(147, null, (f, s0, s1) => {
  const n = c(147, 'name'), si = c(147, 'sing');
  return {
    m: 'heaven', cam: [[s0, {z: 1.1, y: 520}], [s1 + 8, {z: 1.0, y: 480}]], pc: '#ffd77a', pn: 40, L: [{x: 960, y: 560, r: 760, c: '#ffc060', k: 1}],
    el: <><Shrine x={960} y={860} s={1.28} f={f} />{[[360, -1], [1560, 1]].map(([x, d], i) => <Bell key={i} x={x} y={40} s={0.9} r={16 * Math.sin((f - si + 12) / 7) * d * ramp(f, si - 14, si)} />)}<Gnd y={885} col="#5f411f" />{[170, 350, 540, 1380, 1570, 1750].map((x, i) => <Folk key={i} i={i} head={i % 2 ? 'veil' : 'bun'} skin={['#8a5a3a', '#a86a4a', '#7a4a34'][i % 3]} x={x} y={935} s={0.74} f={f + i * 9} flip={x > 960} aL={i % 2 ? NAM : [140 + 10 * Math.sin(f / 7 + i), 16]} aR={i % 2 ? NAM : [140 + 10 * Math.cos(f / 7 + i), 16]} />)}<Glow x={960} y={560} r={90} k={0.4 * pulse(f, n, 6, 40)} /></>,
  };
});
const Z4 = sc(147, 'ender', (f, s0, s1) => {
  const e = c(147, 'ender'), t = c(147, 'three');
  return {
    m: 'void', cam: [[s0, {z: 1.0, y: 480}], [s1 + 10, {z: 1.12, y: 470}]], sh: [[e, 14], [t, 8]], pc: '#ffd36b', L: [{x: 960, y: 420, r: 740, k: 1}],
    el: <><Stars f={f} n={70} /><Trio f={f} al={0} cx={960} cy={410} R={0.95} s={0.4} burn={1} /><Gnd y={905} col="#2f2752" /><Archer x={900} y={925} s={1.02} f={f} draw={0.15} hold={false} aim={4} halo={1} /><Tag x={960} y={790} text="Tripurantaka" size={60} o={ramp(f, t - 8, t + 6)} /><Ring x={960} y={430} r={860} k={lin(f, e, e + 30)} /></>,
  };
});
// 148 remember what he told them on the first day
const Z5 = sc(148, null, (f, s0, s1) => {
  const r = c(148, 'remember'), fi = c(148, 'first');
  return {
    m: 'storm', cam: [[s0, {z: 1.25, x: 1150, y: 480}], [s1 + 8, {z: 1.05, x: 980, y: 480}]], pc: '#f4fbff', pdown: true, pn: 40, L: [{x: 1370, y: 420, r: 600, c: '#ffe9c0', k: 0.95}],
    el: <><Peaks y={850} col="#46657a" h={620} seed={6} /><path d={poly([[1050, 900], [1120, 760], [1620, 750], [1720, 900]])} fill="#5e7a8e" filter="url(#p1)" /><Gnd y={895} col="#2a4252" /><Shiva x={1370} y={775} s={1.05} f={f} pose="sit" halo={1} aL={[20, 40]} aR={[50, 100]} />{[0, 1, 2, 3].map((i) => <God key={i} i={i} x={240 + i * 190} y={930} s={0.74} f={f + i * 10} pose="kneel" bend={10} aL={NAM} aR={NAM} o={ramp(f, r - 6 + i * 3, r + 8 + i * 3)} />)}<Ring x={1370} y={440} r={700} k={lin(f, fi, fi + 26)} /></>,
  };
});
// 149 the sentence comes back
const Z6 = sc(149, null, (f, s0, s1) => {
  const o = c(149, 'one'), t = c(149, 'trusted'), n = c(149, 'no'), r = c(149, 'right'), at = [o, t, n];
  return {
    m: 'dark', cam: [[s0, {z: 1.0, y: 470}], [s1 + 10, {z: 1.15, y: 460}]], sh: [[n, 18], [r, 8]], pc: '#ffcf80', L: [{x: 960, y: 420, r: 780, c: '#ffd9a0', k: 0.95}, {x: 960, y: 900, r: 700, c: '#8a78b0', k: 0.6}],
    el: <><g opacity={0.9}><Shiva x={960} y={1330} s={1.05} f={f} skin="#3a3a4a" cloth="#2c2638" cloth2="#241c30" collar={false} halo={0.4} /></g><Slab x={960} y={380} s={1.08} lines={['For the one who turns', 'on those who trusted him,', 'there is no way to make it right.']} k={(i) => ramp(f, at[i] - 10, at[i] + 4)} size={60} crack={ramp(f, n - 2, n + 10)} /><Gnd y={920} col="#241c30" /></>,
  };
});
// 150 he knew that before he ever picked up the bow
const Z7 = sc(150, null, (f, s0, s1) => {
  const k0 = c(150, 'knew'), p = c(150, 'picked'), b = c(150, 'bow'), k = ramp(f, p - 8, b + 4);
  return {
    m: 'void', cam: [[s0, {z: 1.15, y: 460}], [s1 + 10, {z: 1.35, y: 440}]], sh: [[b, 12]], pc: '#c9b8ff', L: [{x: 960, y: 420, r: 680, k: 0.95}],
    el: <><Stars f={f} /><Ridge y={820} amp={90} col="#272044" off={300} seed={2} /><Gnd y={905} col="#2f2752" /><Shiva x={860} y={925} s={1.1} f={f} halo={0.8} tilt={mix(12, 6, k)} aR={[mix(24, 80, k), mix(14, 6, k)]} aL={[14, 12]} /><Bow x={mix(1190, 1110, k)} y={mix(840, 480, k)} r={mix(78, 0, k)} s={1.0} /><Glow x={860} y={340} r={70} k={0.3 * pulse(f, k0)} /><Ring x={1110} y={480} r={600} k={lin(f, b, b + 28)} /></>,
  };
});
// 151 and out of three cities, he got one house out
const Z8 = sc(151, null, (f, s0, s1) => {
  const t = c(151, 'three'), o = c(151, 'one'), h = c(151, 'house'), k = ramp(f, o - 12, o + 10);
  return {
    a: 'storm', b: 'dawn', k: 0.55 * k, cam: [[s0, {z: 1.0, y: 500}], [o, {z: 1.05, y: 440}], [s1 + 60, {z: 1.4, x: 900, y: 340}]], sh: [[o, 8]], pc: '#ffe0a0', pn: 40, L: [{x: 900, y: 330, r: 640, c: '#ffe0a0', k: 0.4 + 0.6 * k}, {x: 960, y: 900, r: 700, c: '#ff7a3a', k: 0.6}],
    el: <><Clouds f={f} y={150} col={mixHex('#335266', '#c89a78', 0.6 * k)} n={8} r={100} seed={3} /><Sea y={760} f={f} col="#2f6a80" amp={30} seed={1} />{[[380, 0], [1000, 1], [1560, 2]].map(([x, i]) => <City key={i} x={x} y={900 + 90 * lin(f, s0, s1 + 40)} s={0.55} mat={MATS[i]} f={f + i * 20} burn={1} r={(i - 1) * 9} bob={0} o={ramp(f, t - 14 + i * 3, t + i * 3)} />)}<Sea y={850} f={f} col="#25566c" amp={34} sp={1.4} seed={5} />{[0, 1, 2, 3].map((i) => <path key={i} d={circ([420, 1010, 1540, 960][i] + 20 * Math.sin(f / 20 + i), 700 - ((f + i * 40) % 160) * 1.6, 40 + ((f + i * 40) % 160) * 0.3)} fill="#2a2c38" opacity={0.35 * (1 - ((f + i * 40) % 160) / 160)} />)}<g opacity={ramp(f, o - 14, o)}><House x={mix(1040, 900, lin(f, o - 14, s1 + 60))} y={mix(480, 390, lin(f, o - 14, s1 + 60))} s={1.0} f={f} fly={1} /><Maya x={mix(1040, 900, lin(f, o - 14, s1 + 60)) - 90} y={mix(480, 390, lin(f, o - 14, s1 + 60)) + 4} s={0.2} f={f} aL={NAM} aR={NAM} /></g><Glow x={920} y={330} r={80} k={0.4 * pulse(f, h, 6, 50)} col="#ffe0a0" /></>,
  };
});
export const TR4: SceneDef[] = [S1, S2, S3, S4, S5, S6, S7, M1, M2, M3, M4, N1, N2, N3, N4, N5, N6, F1, F2, F3, F4, F5, F6, F7, T1, T2, T3, T4, T5, T6, T7, T8, T9, Z1, Z2, Z3, Z4, Z5, Z6, Z7, Z8];
void Vishnu; void Tear; void SunD; void trioAt; void Gods; void Shatter; void line;
