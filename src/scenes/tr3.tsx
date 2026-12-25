/** Tripura, part 3: the second refusal, the chariot made of the universe, the wait and the shot (sentences 79-117) */
import React from 'react';
import {sc, Gnd, Glow, pulse} from './vhelp';
import {cue as c} from '../lib/time';
import {ramp, out, pop, mix, lin, hash, clamp} from '../lib/anim';
import {City, Trio, trioAt, MATS, MC, ArrowT, Archer, Bro, Folk, Teacher, CosmicCar, Shrine, Stars, Star, FullMoon, SunD, Shiva, Vishnu, Brahma, God, Narada, Flash, blob, mixHex, NAM} from '../kit/tkit';
import {Peaks} from '../kit/bhkit';
import {Ring, Clouds, Hills, Manuscript, Lotus, Trident, Bolt} from './trprops';
import {Ridge, Streaks, Dust, Shatter} from './bh';
import {poly, circ, ell, ribbon, bez, P, line, rays} from '../kit/geo';
import {SceneDef} from './common';

/** the great bow standing on its own, string to the left */
export const Bow: React.FC<{x: number; y: number; r?: number; s?: number; o?: number}> = ({x, y, r = 0, s = 1, o = 1}) => o <= 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o} filter="url(#p1)"><path d={line([[-90, -290], [-90, 290]])} stroke="#fff2d0" strokeWidth={5} /><path d={ribbon(bez([-90, -290], [70, -200], [70, 200], [-90, 290], 26), 26, 26)} fill="#a8762a" /><path d={ribbon(bez([-74, -262], [64, -180], [64, 180], [-74, 262], 26), 7, 7)} fill="#ffd97a" /><path d={ribbon([[30, -36], [30, 36]], 36, 36)} fill="#7a1f1c" /></g>;
const kailasa = (f: number) => <><Peaks y={850} col="#46657a" h={620} seed={6} /><path d={poly([[1050, 900], [1120, 760], [1620, 750], [1720, 900]])} fill="#5e7a8e" filter="url(#p1)" /><Gnd y={895} col="#2a4252" /></>;
const sitS = (f: number, p: object = {}) => <Shiva x={1370} y={775} s={1.05} f={f} pose="sit" halo={1} aL={[20, 40]} aR={[54, 124]} holdR={<Trident s={0.9} />} {...p} />;

// 79 the gods hurry back
const G1 = sc(79, null, (f, s0, s1) => {
  const h = c(79, 'hurry'), u = lin(f, s0 - 10, s1);
  return {
    m: 'storm', cam: [[s0, {z: 1.0, x: 900, y: 490}], [s1 + 10, {z: 1.14, x: 1040, y: 490}]], pc: '#f4fbff', pdown: true, pn: 40, L: [{x: 1370, y: 420, r: 560, c: '#ffe9c0', k: 0.9}],
    el: <>{kailasa(f)}{sitS(f)}{[0, 1, 2, 3].map((i) => { const w = Math.sin(f / 3.2 + i * 1.4); return <God key={i} i={i} x={mix(-420, 330, out(u, 0, 1)) + i * 185} y={930 - 14 * Math.abs(w)} s={0.76} f={f + i * 7} bend={12} aL={[30 + 26 * w, 70]} aR={[30 - 26 * w, 70]} />; })}<Dust x={mix(-200, 500, u)} y={930} f={f} k={0.7 * (1 - u)} col="#7a96a6" n={8} /><Glow x={700} y={600} r={60} k={0.3 * pulse(f, h)} /></>,
  };
});
// 80-81 look, they have left you
const G2 = sc(80, null, (f, s0, s1) => {
  const l = c(80, 'look'), le = c(81, 'left');
  return {
    m: 'storm', cam: [[s0, {z: 1.0, y: 470}], [s1 + 10, {z: 1.12, y: 440}]], sh: [[l, 8], [le, 8]], pc: '#f4fbff', L: [{x: 960, y: 330, r: 640, k: 0.9}],
    el: <><Clouds f={f} y={860} col="#2a4252" n={9} r={130} seed={3} /><g>{MATS.map((m, i) => { const p = trioAt(f, 0, 960, 390, 0.7)[i]; return <City key={i} x={p[0]} y={p[1]} s={0.5} mat={m} f={f + i * 20} lit={1 - ramp(f, le - 6 + i * 5, le + 4 + i * 5)} glow={0.35 * (1 - ramp(f, le, le + 14))} />; })}</g><Gnd y={905} col="#223a4a" />{[[300, 0], [520, 1], [1400, 2], [1620, 3]].map(([x, i]) => <God key={i} i={i} x={x} y={940} s={0.8} f={f + i * 9} flip={x > 960} aR={[mix(20, 128, ramp(f, l - 6 + i * 2, l + 4 + i * 2)), 8]} tilt={-10} />)}</>,
  };
});
// 82 now you can kill them
const G3 = sc(82, null, (f, s0, s1) => {
  const k0 = c(82, 'kill'), k = out(f, s0 - 6, k0);
  return {
    m: 'blood', cam: [[s0, {z: 1.05, y: 480}], [s1 + 10, {z: 1.25, y: 460}]], sh: [[k0, 14]], pc: '#ff8a4a', L: [{x: 960, y: 420, r: 620, c: '#ffb060', k: 0.95}],
    el: <><Ridge y={800} amp={110} col="#541d1b" off={300} seed={3} /><Gnd y={905} col="#3a1412" /><Bow x={960} y={mix(700, 440, k)} s={1.05} r={-8 + 3 * Math.sin(f / 9)} /><ArrowT x={760} y={mix(720, 450, k)} r={-4} s={1.0} f={f} glow={0.7} />{[[360, 0], [560, 1], [1360, 2], [1560, 3]].map(([x, i]) => <God key={i} i={i} x={x} y={925} s={0.86} f={f + i * 9} flip={x > 960} bend={8} aL={[84, 4]} aR={[mix(40, 100, k), 4]} />)}<Ring x={960} y={440} r={620} k={lin(f, k0, k0 + 24)} col="#ffb060" /></>,
  };
});
// 83 but Shiva already knows
const G4 = sc(83, null, (f, s0, s1) => {
  const kn = c(83, 'knows');
  return {
    m: 'void', cam: [[s0, {z: 1.15, y: 500}], [s1 + 10, {z: 1.4, y: 420}]], sh: [[kn, 12]], pc: '#c9b8ff', L: [{x: 960, y: 360, r: 640, k: 0.95}],
    el: <><Stars f={f} /><Shiva x={960} y={1220} s={1.55} f={f} halo={1} aL={[14, 12]} aR={[14, 12]} tilt={-5 * ramp(f, kn - 8, kn)} /><g opacity={ramp(f, kn - 4, kn + 6)}><path d={ell(960, 372, 11, 22)} fill="#fff4d0" /><path d={circ(960, 372, 8)} fill="#c8342a" /></g><Glow x={960} y={372} r={50} k={0.8 * pulse(f, kn, 5, 40)} col="#ffb060" /><Gnd y={905} col="#2f2752" />{[330, 520, 1400, 1590].map((x, i) => <God key={i} i={i} x={x} y={945} s={0.55} f={f + i * 9} flip={x > 960} tilt={12} bend={8} />)}</>,
  };
});
// 84 I have understood what you did
const G5 = sc(84, null, (f, s0, s1) => {
  const u = c(84, 'understood'), d = c(84, 'did'), k = ramp(f, u - 4, d + 6);
  return {
    m: 'storm', cam: [[s0, {z: 1.1, x: 1040, y: 480}], [d, {z: 1.18, x: 860, y: 520}], [s1 + 10, {z: 1.24, x: 820, y: 540}]], sh: [[d, 10]], pc: '#d8ecff', L: [{x: 1400, y: 420, r: 560, c: '#ffe9c0', k: 0.9}, {x: 500, y: 560, r: 560, k: 0.5}],
    el: <>{kailasa(f)}<Shiva x={1340} y={915} s={1.1} f={f} flip aR={[mix(14, 82, ramp(f, u - 8, u + 4)), 6]} halo={1} />{[0, 1, 2, 3].map((i) => <God key={i} i={i} x={280 + i * 170 - 24 * k} y={925} s={0.8} f={f + i * 9} bend={-6 * k} tilt={22 * k} aL={[16, 20]} aR={[mix(20, 40, k), mix(10, 200, k)]} />)}</>,
  };
});
// 85 I know about Vishnu's magic
const G6 = sc(85, null, (f, s0, s1) => {
  const v = c(85, 'vishnu'), m = c(85, 'magic'), k = ramp(f, v - 8, m + 4);
  return {
    m: 'void', cam: [[s0, {z: 1.05, y: 480}], [s1 + 10, {z: 1.18, y: 500}]], sh: [[m, 10]], pc: '#9fc4ff', L: [{x: 960, y: 400, r: 640, c: '#8ab0ff', k: 0.95}],
    el: <><Stars f={f} /><Vishnu x={960} y={1010} s={1.45} f={f} aL={[74, 2]} aR={[74, 2]} halo={0.8} arms4={false} />{[[700, 0], [1220, 1]].map(([x, i]) => <g key={i} opacity={ramp(f, m - 12, m)}>{[-50, 0, 50].map((d) => <path key={d} d={line([[x + (i ? 60 : -60) + d * 0.3, 480], [x + d, 640]] as P[])} fill="none" stroke="#dfe8ff" strokeWidth={3} />)}{i ? <Manuscript x={x} y={680} s={0.75} /> : <Teacher x={x} y={925 + 6 * Math.sin(f / 8)} s={0.56} f={f} aL={[80, 60]} aR={[80, 60]} />}</g>)}<Ring x={960} y={400} r={700} k={lin(f, m, m + 26)} col="#9fc4ff" /><Glow x={960} y={500} r={60} k={0.3 * k} col="#8ab0ff" /></>,
  };
});
// 86 I know about Narada
const G7 = sc(86, null, (f, s0, s1) => {
  const n = c(86, 'narada'), k = out(f, n - 8, n + 6);
  return {
    m: 'dark', cam: [[s0, {z: 1.2, y: 470}], [s1 + 10, {z: 1.38, y: 450}]], sh: [[n, 10]], pc: '#ffd36b', L: [{x: 960, y: 420, r: 560, c: '#ffd77a', k: 0.95}],
    el: <><path d={poly([[880, -400], [1040, -400], [1360, 960], [560, 960]])} fill="#ffe9a8" opacity={0.3 * k} /><Gnd y={905} col="#241c30" /><path d={ell(960, 915, 330, 34)} fill="#5a4a5a" opacity={k} /><Narada x={960} y={920} s={1.1} f={f} halo={0.7 * k} tilt={14 * k} bend={-4 * k} aR={[mix(20, 60, k), mix(20, 160, k)]} />{[[420, 0], [1500, 1]].map(([x, i]) => <God key={i} i={i} x={x} y={930} s={0.8} f={f} skin="#2c2436" cloth="#2c2436" cloth2="#3a3048" collar={false} halo={0} flip={x > 960} aR={[30, 20]} />)}</>,
  };
});
// 87 those demons were my firm devotees
const G8 = sc(87, null, (f, s0, s1) => {
  const d = c(87, 'demons'), de = c(87, 'devotees'), t = c(87, 'tricked'), k = ramp(f, t - 6, t + 14), u = ramp(f, t, s1 + 10);
  return {
    a: 'heaven', b: 'storm', k: 0.95 * k, cam: [[s0, {z: 1.15, y: 500}], [t, {z: 1.08, y: 480}], [s1 + 10, {z: 1.02, y: 470}]], sh: [[t, 12]], pc: '#ffd77a', L: [{x: 960, y: 420, r: 700, c: mixHex('#ffd77a', '#a8c0d8', k), k: 0.95}],
    el: <><Shiva x={960} y={1210} s={1.5} f={f} halo={1 - 0.5 * k} aL={[mix(60, 40, k), mix(30, 20, k)]} aR={[mix(60, 40, k), mix(30, 20, k)]} tilt={8 * k} /><Hills y={850} amp={40} col={mixHex('#704e25', '#2f4a5a', k)} f={f} seed={2} />{[0, 1, 2, 3, 4, 5].map((i) => { const L = i % 2 === 0, x = L ? 780 - i * 130 : 1140 + (i - 1) * 130; return <Folk key={i} i={i} x={x + (L ? -230 : 230) * u} y={930} s={0.7} f={f + i * 13} pose={k > 0.5 ? 'stand' : 'kneel'} mark={1 - k} flip={k > 0.5 ? L : !L} aL={k > 0.5 ? [16, 20] : NAM} aR={k > 0.5 ? [16, 20] : NAM} o={out(f, d - 14 + i * 2, d + i * 2)} />; })}<Bro i={0} x={960} y={940} s={0.72} f={f} pose="kneel" mark={1 - k} aL={NAM} aR={NAM} /><Gnd y={925} col={mixHex('#4e351a', '#223a4a', k)} /><Glow x={960} y={620} r={80} k={0.4 * pulse(f, de)} /></>,
  };
});
// 88 he steps back a second time
const G9 = sc(88, null, (f, s0, s1) => {
  const st = c(88, 'steps'), b = c(88, 'back'), se = c(88, 'second'), u = out(f, st - 2, b + 10);
  return {
    m: 'storm', cam: [[s0, {z: 1.1, x: 1000, y: 490}], [s1 + 10, {z: 1.02, x: 960, y: 480}]], sh: [[b, 10]], pc: '#f4fbff', pdown: true, L: [{x: 1240, y: 420, r: 620, c: '#ffe9c0', k: 0.9}],
    el: <><Peaks y={850} col="#46657a" h={600} seed={6} /><Gnd y={895} col="#2a4252" /><Bow x={820} y={720} r={-24} s={0.8} /><Shiva x={mix(1050, 1390, u)} y={920} s={1.1} f={f} flip aR={[mix(20, 70, u), mix(20, 100, u)]} aL={[20, 20]} bend={-7 * Math.sin(Math.PI * u)} halo={1} />{[0, 1, 2].map((i) => <God key={i} i={i} x={230 + i * 180} y={925} s={0.8} f={f + i * 9} aR={[60, 50]} tilt={-4} />)}{[0, 1].map((i) => <path key={i} d={ell(1050 + i * 130, 912, 60, 12)} fill="#1c303e" opacity={0.7 * ramp(f, b, b + 8)} />)}<Ring x={1390} y={500} r={560} k={lin(f, se, se + 26)} /></>,
  };
});
// 89 let Vishnu kill them
const G10 = sc(89, null, (f, s0, s1) => {
  const v = c(89, 'vishnu'), k = out(f, v - 8, v + 8);
  return {
    m: 'storm', cam: [[s0, {z: 1.0, y: 480}], [s1 + 10, {z: 1.14, y: 470}]], sh: [[v, 10]], pc: '#bfe4ff', L: [{x: 700, y: 420, r: 560, c: '#8ab0ff', k: 0.5 + 0.4 * k}, {x: 1380, y: 420, r: 460, c: '#ffe9c0', k: 0.8}],
    el: <><Peaks y={850} col="#46657a" h={560} seed={8} /><Gnd y={895} col="#2a4252" /><Shiva x={1400} y={920} s={1.08} f={f} flip aR={[mix(14, 86, k), 4]} halo={0.9} /><Vishnu x={680} y={920} s={1.02} f={f} aR={[mix(14, 50, k), mix(10, 90, k)]} tilt={-8 * k} bend={-5 * k} halo={0.9} /><Bow x={1020} y={600} s={0.75} r={12 - 24 * k} /><Ring x={680} y={420} r={600} k={lin(f, v, v + 26)} col="#8ab0ff" /></>,
  };
});
// 90 or anyone else: nobody steps up; 91 the gods have no answer
const G11 = sc(90, null, (f, s0, s1) => {
  const e = c(90, 'else');
  return {
    m: 'dark', cam: [[s0, {z: 1.0, y: 500}], [s1 + 10, {z: 1.12, y: 510}]], pc: '#ffcf80', L: [{x: 960, y: 480, r: 660, c: '#c8b0e8', k: 0.95}],
    el: <><Gnd y={905} col="#2c2438" /><Bow x={960} y={600} s={0.95} r={4 * Math.sin(f / 14)} />{[0, 1, 2, 3, 4, 5].map((i) => { const L = i < 3, x = L ? 200 + i * 210 : 1300 + (i - 3) * 210, k = ramp(f, e - 6 + (L ? 2 - i : i - 3) * 3, e + 8 + (L ? 2 - i : i - 3) * 3); return <God key={i} i={i} x={x + (L ? -30 : 30) * k} y={925} s={0.84} f={f + i * 7} flip={!L} tilt={mix(-4, -16, k)} bend={-7 * k} aL={[mix(16, 60, k), mix(16, 110, k)]} aR={[mix(16, 60, k), mix(16, 110, k)]} />; })}</>,
  };
});
const G12 = sc(91, null, (f, s0, s1) => {
  const n = c(91, 'no'), k = ramp(f, n - 6, n + 14);
  return {
    m: 'void', cam: [[s0, {z: 1.12, y: 520}], [s1 + 14, {z: 1.02, y: 480}]], pc: '#c9b8ff', L: [{x: 960, y: 420, r: 760, c: '#b0a0e8', k: 0.95}],
    el: <><Stars f={f} /><Peaks y={860} col="#302852" h={480} seed={6} /><Gnd y={905} col="#2f2752" /><Shiva x={960} y={820} s={0.92} f={f} pose="sit" halo={1} aL={[22, 40]} aR={[22, 40]} />{[230, 430, 620, 1300, 1490, 1690].map((x, i) => <God key={i} i={i} x={x} y={935} s={0.78} f={f + i * 7} flip={x > 960} tilt={24 * k} bend={8 * k} aL={[12, 14]} aR={[12, 14]} />)}</>,
  };
});
// 92 it is Brahma who finally speaks
const B0 = sc(92, null, (f, s0, s1) => {
  const b = c(92, 'brahma'), sp = c(92, 'speaks'), k = out(f, b - 10, b + 8);
  return {
    m: 'dawn', cam: [[s0, {z: 1.1, y: 500}], [s1 + 10, {z: 1.25, y: 460}]], sh: [[b, 8]], pc: '#fff0c0', L: [{x: 960, y: 420, r: 640, c: '#fff0c0', k: 0.8}],
    el: <><Hills y={820} amp={70} col="#d8a070" f={f} seed={1} />{[260, 470, 1450, 1660].map((x, i) => <God key={i} i={i} x={x} y={920} s={0.74} f={f + i * 9} flip={x > 960} tilt={mix(18, 0, k)} />)}<Gnd y={905} col="#b87a54" /><Brahma x={960} y={mix(990, 925, k)} s={mix(0.86, 1.1, k)} f={f} aR={[mix(20, 58, ramp(f, sp - 8, sp + 4)), mix(20, 78, ramp(f, sp - 8, sp + 4))]} /><Ring x={960} y={440} r={640} k={lin(f, sp, sp + 26)} col="#a83e2a" /></>,
  };
});
// 93 you are the king of everything
const B1 = sc(93, null, (f, s0, s1) => {
  const k0 = c(93, 'king'), e = c(93, 'everything');
  return {
    m: 'void', cam: [[s0, {z: 1.2, y: 470}], [e, {z: 1.0, y: 480}], [s1 + 10, {z: 1.06, y: 480}]], sh: [[e, 10]], pc: '#ffd36b', L: [{x: 960, y: 420, r: 720, k: 0.95}],
    el: <><Stars f={f} n={70} />{[0, 1, 2, 3, 4, 5].map((i) => { const a = i * 1.05 + f / 90, t = e - 14 + i * 3, r = 1.0 * out(f, t, t + 16), X = 960 + 640 * Math.cos(a), Y = 480 + 330 * Math.sin(a); return <g key={i} opacity={ramp(f, t, t + 8)} transform={`translate(${mix(960, X, r)} ${mix(480, Y, r)})`}>{i === 0 ? <SunD x={0} y={0} r={56} f={f} /> : i === 1 ? <FullMoon x={0} y={0} r={52} /> : i === 2 ? <City x={0} y={0} s={0.28} mat="gold" f={f} /> : <><path d={circ(0, 0, 50)} fill={['#3d7a8a', '#8a5a9a', '#4a7a4e'][i - 3]} filter="url(#p1)" /><path d={blob([[-30, -10], [-6, -28], [20, -12], [8, 12], [-20, 14]])} fill={['#6a9a5a', '#c08ad0', '#c8b86a'][i - 3]} /></>}</g>; })}<Shiva x={960} y={830} s={1.08} f={f} pose="sit" halo={1} aL={[34, 60]} aR={[34, 60]} /><path d={ell(960, 850, 260, 36)} fill="#4a3a7a" /><Glow x={960} y={330} r={90} k={0.5 * pulse(f, k0, 6, 40)} /></>,
  };
});
// 94 protecting the world is a king's duty
const B2 = sc(94, null, (f, s0, s1) => {
  const p = c(94, 'protecting'), w = c(94, 'world'), d = c(94, 'duty'), k = out(f, p - 6, w + 6);
  return {
    m: 'storm', cam: [[s0, {z: 1.05, y: 500}], [s1 + 10, {z: 1.2, y: 520}]], sh: [[d, 10]], pc: '#bfe4ff', L: [{x: 960, y: 560, r: 640, c: '#ffe9c0', k: 0.95}],
    el: <><Clouds f={f} y={190} col="#335266" n={8} r={110} seed={3} /><Shiva x={960} y={1130} s={1.4} f={f} aL={[mix(20, 40, k), mix(10, 84, k)]} aR={[mix(20, 40, k), mix(10, 84, k)]} halo={0.9} /><g transform={`translate(960 ${mix(1000, 700, k)})`}><path d={circ(0, 0, 175)} fill="#3d7a8a" filter="url(#p2)" /><g transform={`rotate(${f / 3})`}><path d={blob([[-130, -30], [-60, -110], [20, -80], [0, 10], [-80, 50]]) + blob([[40, 20], [110, -20], [130, 60], [70, 110], [20, 80]])} fill="#6a9a5a" /></g><path d={ell(0, 0, 215 + 10 * Math.sin(f / 8), 215 + 10 * Math.sin(f / 8))} fill="none" stroke="#ffe9a8" strokeWidth={8} opacity={ramp(f, w - 4, w + 10)} /></g><Ring x={960} y={700} r={640} k={lin(f, d, d + 26)} /></>,
  };
});
// 95 no sin in this for you
const B3 = sc(95, null, (f, s0, s1) => {
  const n = c(95, 'no'), si = c(95, 'sin'), k = ramp(f, si - 8, si + 10);
  return {
    m: 'dawn', cam: [[s0, {z: 1.0, y: 480}], [s1 + 10, {z: 1.12, y: 480}]], pc: '#fff0c0', L: [{x: 960, y: 420, r: 700, c: '#fff0c0', k: 0.8}],
    el: <><Hills y={830} amp={60} col="#d8a070" f={f} seed={4} /><Gnd y={905} col="#b87a54" /><Brahma x={620} y={920} s={1.02} f={f} aR={[70, 26]} /><Shiva x={1310} y={920} s={1.05} f={f} flip tilt={mix(6, 12, k)} aR={[24, 30]} halo={0.8} /><g transform={`translate(965 400) rotate(${mix(-14, 0, k)})`} filter="url(#p1)"><path d={ribbon([[-190, 0], [190, 0]], 14, 14)} fill="#a8762a" /><path d={circ(0, 0, 18)} fill="#ffd97a" />{[-180, 180].map((x) => <g key={x} transform={`rotate(${-mix(-14, 0, k)} ${x} 0)`}><path d={line([[x, 0], [x - 56, 120], [x + 56, 120], [x, 0]])} fill="none" stroke="#7a4a1e" strokeWidth={4} /><path d={blob([[x - 72, 120], [x + 72, 120], [x + 44, 156], [x - 44, 156]])} fill="#e8b23a" />{x < 0 ? <path d={circ(x, 96, 28)} fill="#3a2424" opacity={1 - k} /> : <path d={circ(x, 100, 22)} fill="#fffaf0" />}</g>)}</g><Glow x={960} y={450} r={70} k={0.3 * pulse(f, n)} /></>,
  };
});
// 96 and what does Shiva answer?
const B4 = sc(96, null, (f, s0, s1) => {
  const a = c(96, 'answer');
  return {
    m: 'void', cam: [[s0, {z: 1.4, y: 430}], [s1 + 10, {z: 1.75, y: 400}]], pc: '#c9b8ff', L: [{x: 960, y: 380, r: 560, k: 0.95}],
    el: <><Stars f={f} /><Peaks y={860} col="#302852" h={420} seed={6} /><Shiva x={960} y={920} s={1.1} f={f} halo={1} tilt={-9 * ramp(f, a - 10, a + 4)} aR={[mix(14, 30, ramp(f, a - 10, a)), mix(10, 170, ramp(f, a - 10, a))]} /><Ring x={960} y={380} r={520} k={lin(f, a, a + 26)} /></>,
  };
});
/** the chariot that isn't there: a dashed drawing */
const Ghost: React.FC<{x: number; y: number; s: number; k: number; f: number}> = ({x, y, s, k, f}) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={k} fill="none" stroke="#dcecf6" strokeWidth={8} strokeDasharray="34 20" strokeDashoffset={-f * 1.2} strokeLinecap="round"><path d={circ(-190, -132, 126) + circ(170, -132, 126)} /><path d={poly([[-320, -236], [320, -236], [262, -340], [150, -322], [-40, -350], [-220, -322], [-330, -372]])} /><path d="M-150,-350 L-150,-860 M-330,-850 Q-150,-1000 30,-850 Z" /><path d="M320,-236 L640,-250" /></g>;
// 97 he has no chariot; 98 almost an excuse
const B5 = sc(97, null, (f, s0, s1) => {
  const n = c(97, 'no'), ch = c(97, 'chariot');
  return {
    m: 'storm', cam: [[s0, {z: 1.05, y: 490}], [s1 + 10, {z: 1.12, x: 1020, y: 500}]], sh: [[ch, 8]], pc: '#f4fbff', pdown: true, L: [{x: 560, y: 420, r: 520, c: '#ffe9c0', k: 0.9}, {x: 1300, y: 520, r: 560, k: 0.6}],
    el: <><Peaks y={850} col="#46657a" h={560} seed={5} /><Gnd y={895} col="#2a4252" /><Shiva x={520} y={920} s={1.08} f={f} aL={[mix(14, 62, ramp(f, n - 6, n + 6)), mix(10, 64, ramp(f, n - 6, n + 6))]} aR={[mix(14, 62, ramp(f, n - 6, n + 6)), mix(10, 64, ramp(f, n - 6, n + 6))]} halo={0.9} /><Ghost x={1270} y={900} s={0.8} k={ramp(f, ch - 12, ch)} f={f} /></>,
  };
});
const B6 = sc(98, null, (f, s0, s1) => {
  const e = c(98, 'excuse');
  return {
    m: 'dark', cam: [[s0, {z: 1.15, y: 480}], [s1 + 10, {z: 1.35, y: 460}]], pc: '#ffcf80', L: [{x: 960, y: 420, r: 660, c: '#c8b0e8', k: 0.95}],
    el: <><Gnd y={905} col="#2c2438" /><Ghost x={1000} y={905} s={0.95} k={0.35 * (1 - ramp(f, e - 4, e + 20))} f={f} /><Shiva x={960} y={920} s={1.12} f={f} halo={0.9} tilt={mix(0, 15, ramp(f, e - 12, e))} aL={[mix(14, 46, ramp(f, e - 12, e)), mix(10, 70, ramp(f, e - 12, e))]} aR={[14, 12]} />{[[330, 0], [1590, 3]].map(([x, i]) => <Brahma key={i} x={x} y={940} s={0.86} f={f + i * 9} flip={x > 960} o={i ? 0 : 1} />)}<God i={2} x={1560} y={935} s={0.86} f={f} flip tilt={-8} /></>,
  };
});
// 99 the gods leap at it
const B7 = sc(99, null, (f, s0, s1) => {
  const l = c(99, 'leap');
  return {
    m: 'heaven', cam: [[s0, {z: 1.05, y: 500}], [s1 + 10, {z: 1.0, y: 460}]], sh: [[l, 12]], pc: '#ffd77a', pn: 40, L: [{x: 960, y: 420, r: 700, k: 0.95}],
    el: <><path d={rays(960, 460, 180, 1500, 18, f / 200, 0.05)} fill="#ffe9a8" opacity={0.35} /><Hills y={840} amp={60} col="#704e25" f={f} seed={2} /><Gnd y={905} col="#4e351a" />{[0, 1, 2, 3, 4].map((i) => { const u = lin(f, l - 6 + i * 2, l + 22 + i * 2), h = 210 * Math.sin(Math.PI * u); return <God key={i} i={i} x={280 + i * 340} y={925 - h} s={0.86} f={f + i * 9} aL={[mix(30, 150, Math.min(1, u * 3)), 14]} aR={[mix(30, 150, Math.min(1, u * 3)), 14]} />; })}</>,
  };
});
// 100 they build him one out of the universe
const C1 = sc(100, null, (f, s0, s1) => {
  const b = c(100, 'build'), u = c(100, 'universe');
  return {
    m: 'void', cam: [[s0, {z: 1.0, x: 960, y: 440}], [s1 + 10, {z: 1.08, x: 960, y: 460}]], sh: [[b, 8], [u, 12]], pc: '#ffd36b', pn: 40, L: [{x: 960, y: 480, r: 760, c: '#ffd77a', k: 0.95}],
    el: <><Stars f={f} n={80} /><Ridge y={860} amp={60} col="#272044" off={300} seed={2} /><Gnd y={900} col="#2f2752" /><CosmicCar x={820} y={905} s={0.82} f={f} build={lin(f, b - 8, u + 14)} roll={0} horses={0} />{[[180, 0], [1420, 1], [1640, 2]].map(([x, i]) => <God key={i} i={i} x={x} y={925} s={0.74} f={f + i * 9} flip={x > 960} aR={[118 + 10 * Math.sin(f / 5 + i), 10]} aL={[60, 40]} />)}<Ring x={820} y={560} r={860} k={lin(f, u, u + 28)} /></>,
  };
});
// 101 mountains and seasons, the sun and the moon
const C2a = sc(101, null, (f, s0, s1) => {
  const m = c(101, 'mountains'), se = c(101, 'seasons'), cols = ['#e88aa0', '#5aa05a', '#d8842a', '#dfe9f0'];
  return {
    m: 'dawn', cam: [[s0, {z: 1.0, y: 500}], [s1 + 6, {z: 1.1, y: 480}]], sh: [[m, 8], [se, 8]], leaf: true, pdown: true, pn: 46, pc: cols[Math.floor(clamp(lin(f, se, se + 40)) * 3.9)], L: [{x: 960, y: 420, r: 700, c: '#fff0c0', k: 0.8}],
    el: <><g transform={`translate(0 ${400 * (1 - out(f, m - 12, m + 4))})`}><Peaks y={900} col="#5a7a90" h={700} seed={3} /></g><Hills y={840} amp={60} col="#b88a5a" f={f} seed={3} /><Gnd y={905} col="#8a5a3a" />{[0, 1, 2, 3].map((i) => { const t = se - 10 + i * 6, k = f < t ? 0.01 : pop(f, t, 14), x = 330 + i * 420; return <g key={i} transform={`translate(${x} 910) scale(${k})`}><path d={ribbon(bez([0, 0], [-12, -120], [14, -190], [0, -300], 12), 44, 18)} fill="#6a4226" filter="url(#p1)" /><path d={ribbon([[0, -200], [-90, -300]], 16, 8) + ribbon([[0, -190], [92, -286]], 16, 8)} fill="#6a4226" /><path d={circ(0, -350, 120) + circ(-100, -300, 82) + circ(100, -294, 84)} fill={cols[i]} filter="url(#p2)" /></g>; })}</>,
  };
});
const C2b = sc(101, 'sun', (f, s0, s1) => {
  const s = c(101, 'sun'), m = c(101, 'moon'), w = (x: number, t: number, moon: boolean) => { const k = out(f, t - 10, t + 8); return <g transform={`translate(${x} ${mix(-300, 520, k)}) rotate(${f * 1.6})`} filter="url(#p2)"><path d={circ(0, 0, 250)} fill={moon ? '#eee6d2' : '#ffc64a'} /><path d={circ(0, 0, 200)} fill={moon ? '#6a7690' : '#b8541e'} /><path d={rays(0, 0, 24, 230, 12, 0, 0.05)} fill={moon ? '#eee6d2' : '#ffd97a'} /><path d={circ(0, 0, 56)} fill={moon ? '#c9d2dc' : '#ffe9a8'} />{moon ? <path d={circ(-90, -130, 24) + circ(110, 70, 18)} fill="#c9bfa6" /> : null}</g>; };
  return {
    m: 'void', cam: [[s0, {z: 1.0, y: 480}], [s1 + 10, {z: 1.1, y: 500}]], sh: [[s, 12], [m, 12]], pc: '#ffd36b', L: [{x: 560, y: 500, r: 560, c: '#ffb04a', k: 0.9}, {x: 1360, y: 500, r: 560, c: '#a8c0f0', k: 0.9 * ramp(f, m - 6, m)}],
    el: <><Stars f={f} n={70} /><path d={poly([[-200, 780], [2100, 780], [2100, 840], [-200, 840]])} fill="#8a4a22" filter="url(#p1)" />{w(560, s, false)}{w(1360, m, true)}<path d={ribbon([[560, 520], [1360, 520]], 26, 26)} fill="#a8762a" opacity={ramp(f, m + 4, m + 12)} /><Ring x={560} y={520} r={560} k={lin(f, s, s + 24)} col="#ffb04a" /><Ring x={1360} y={520} r={560} k={lin(f, m, m + 24)} col="#c9d8ff" /></>,
  };
});
// 102 the Vedas are its horses
const C3 = sc(102, null, (f, s0, s1) => {
  const v = c(102, 'vedas'), h = c(102, 'horses');
  return {
    m: 'heaven', cam: [[s0, {z: 1.1, x: 1000, y: 480}], [s1 + 10, {z: 1.24, x: 1120, y: 560}]], sh: [[h, 10]], pc: '#ffd77a', L: [{x: 1160, y: 540, r: 640, k: 0.95}],
    el: <><Hills y={820} amp={70} col="#835c2c" f={f} seed={3} />{[0, 1, 2, 3].map((i) => { const u = lin(f, v - 8 + i * 3, h + i * 3); return u < 1 ? <Manuscript key={i} x={mix(500 + i * 300, 1130 + i * 60, u)} y={mix(200, 640, u * u)} s={0.62 * (1 - 0.45 * u)} glow={1} /> : null; })}<Gnd y={895} col="#5f411f" /><CosmicCar x={600} y={905} s={0.98} f={f} build={1} roll={0.2} horses={lin(f, v - 6, h + 14)} /></>,
  };
});
// 103 Brahma takes the reins
const C4 = sc(103, null, (f, s0, s1) => {
  const b = c(103, 'brahma'), r = c(103, 'reins'), k = out(f, b - 10, b + 8);
  return {
    m: 'heaven', cam: [[s0, {z: 1.25, x: 860, y: 500}], [s1 + 10, {z: 1.4, x: 960, y: 520}]], sh: [[r, 8]], pc: '#ffd77a', L: [{x: 960, y: 460, r: 640, k: 0.95}],
    el: <><Hills y={820} amp={70} col="#835c2c" f={f} seed={3} /><Gnd y={895} col="#5f411f" /><CosmicCar x={700} y={905} s={0.98} f={f} build={1} roll={0.2} horses={1} sit={<Brahma x={130} y={mix(-760, -236, k)} s={0.68} f={f} aL={[66, 30]} aR={[mix(30, 78, ramp(f, r - 8, r)), 12]} />} /><Glow x={900} y={480} r={60} k={0.4 * pulse(f, r)} /></>,
  };
});
// 104 Vishnu, who made the lie, becomes the arrow
const C5 = sc(104, null, (f, s0, s1) => {
  const v = c(104, 'vishnu'), l = c(104, 'lie'), b = c(104, 'becomes'), a = c(104, 'arrow'), k = ramp(f, b - 4, a);
  return {
    m: 'void', cam: [[s0, {z: 1.15, y: 480}], [b, {z: 1.1, y: 480}], [s1 + 10, {z: 1.3, y: 470}]], sh: [[l, 8], [a, 18]], pc: '#9fc4ff', pn: 36, L: [{x: 960, y: 460, r: 680, c: '#8ab0ff', k: 0.95}], front: <Flash f={f} t={a} k={0.45} col="#cfe0ff" />,
    el: <><Stars f={f} /><g opacity={1 - ramp(k, 0.55, 0.95)} transform={`translate(960 480) scale(${mix(1, 1.4, k)} ${mix(1, 0.12, k)}) translate(-960 -480)`}><Vishnu x={960} y={920} s={1.08} f={f} halo={1 - k} aR={[14, 10]} />{f > l - 10 && <g opacity={0.8 * ramp(f, l - 10, l) * (1 - ramp(f, b - 10, b))}><Teacher x={1420} y={920} s={0.86} f={f} skin="#8a90b8" cloth="#5a6a9a" /><Manuscript x={500} y={560} s={0.7} /></g>}</g><ArrowT x={960 - 360 * 1.0} y={480} f={f} s={1.75} vish={1} o={ramp(k, 0.5, 0.95)} glow={1} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const u = lin(f, b + i, a + 16 + i); return <path key={i} d={circ(960 + 700 * Math.cos(i * 0.8) * (1 - u), 480 + 400 * Math.sin(i * 0.8) * (1 - u), 12)} fill="#bcd2ff" opacity={u > 0 && u < 1 ? 0.9 : 0} />; })}<Ring x={960} y={480} r={820} k={lin(f, a, a + 26)} col="#9fc4ff" w={22} /><Glow x={960} y={400} r={60} k={0.3 * pulse(f, v)} col="#8ab0ff" /></>,
  };
});
// 105 he steps on board, the horses fall
const D1 = sc(105, null, (f, s0, s1) => {
  const st = c(105, 'steps'), bo = c(105, 'board'), h = c(105, 'horses'), fa = c(105, 'fall'), k = out(f, st - 6, bo + 2), fl = ramp(f, h, fa + 10);
  return {
    m: 'heaven', cam: [[s0, {z: 1.05, x: 900, y: 460}], [bo, {z: 1.12, x: 860, y: 460}], [s1 + 10, {z: 1.2, x: 1100, y: 540}]], sh: [[bo, 16], [fa + 4, 22]], pc: '#ffd77a', L: [{x: 860, y: 440, r: 680, k: 0.95}],
    el: <><Hills y={830} amp={70} col="#835c2c" f={f} seed={3} /><Gnd y={895} col="#5f411f" /><CosmicCar x={720} y={905} s={0.96} f={f} build={1} roll={0} horses={1} fall={fl} press={ramp(f, bo - 3, bo + 3)} sit={<><Brahma x={170} y={-236} s={0.58} f={f} aL={[66, 30]} aR={[78, 12]} /><Shiva x={mix(-620, -80, k)} y={mix(-40, -236, k) - 130 * Math.sin(Math.PI * k)} s={0.82} f={f} halo={0.9} aR={[30, 30]} aL={[30, 20]} /></>} /><Dust x={1420} y={910} f={f} k={fl * (1 - ramp(f, fa + 20, fa + 60))} col="#c8a060" n={12} /><Ring x={650} y={880} r={900} k={lin(f, bo, bo + 24)} w={18} /></>,
  };
});
const D2 = sc(105, 'whole', (f, s0, s1) => {
  const e = c(105, 'earth'), s = c(105, 'shakes'), w = c(105, 'weight'), k = ramp(f, e - 4, w), j = 10 * Math.sin((f - s) / 2.4) * Math.exp(-Math.max(0, f - s) / 16) * (f > s - 4 ? 1 : 0);
  return {
    m: 'forge', cam: [[s0, {z: 1.15, y: 540}], [s1 + 10, {z: 1.0, y: 500}]], sh: [[s, 26], [w, 16]], pc: '#ffb060', pn: 40, L: [{x: 960, y: 480, r: 720, c: '#ffb060', k: 0.95}],
    el: <><g transform={`rotate(${j * 0.25} 960 1400)`}><path d={circ(960, 1500, 860)} fill="#3d7a6a" filter="url(#p2)" /><path d={blob([[500, 900], [720, 740], [900, 780], [860, 920], [620, 1000]]) + blob([[1020, 700], [1240, 780], [1400, 940], [1200, 980], [1060, 860]])} fill="#6a9a5a" />{[-1, 0, 1].map((i) => <path key={i} d={line(([[960 + i * 260, 660 + Math.abs(i) * 50], [940 + i * 290, 740], [985 + i * 300, 810], [950 + i * 330, 900]] as P[]).slice(0, 1 + Math.ceil(3 * k)))} fill="none" stroke="#2a1410" strokeWidth={16} opacity={k} />)}<g transform="translate(0 0)"><CosmicCar x={860} y={672} s={0.5} f={f} roll={0} fall={1} press={1} sit={<Shiva x={-80} y={-236} s={0.82} f={f} halo={0.9} />} /></g></g>{Array.from({length: 9}, (_, i) => { const u = lin(f, s + i, s + 40 + i); return <path key={i} d={blob([[-26, 10], [-10, -22], [20, -16], [28, 12], [2, 26]])} transform={`translate(${200 + i * 190} ${760 - 260 * Math.sin(Math.PI * u)}) rotate(${u * 200})`} fill="#7a4a34" opacity={u > 0 && u < 1 ? 1 : 0} />; })}<Ring x={860} y={660} r={1000} k={lin(f, s, s + 26)} col="#ffb060" w={22} /></>,
  };
});
// 106 he rides out, sets the arrow on the string
const D3 = sc(106, null, (f, s0, s1) => {
  const r = c(106, 'rides'), o = c(106, 'out');
  return {
    m: 'storm', cam: [[s0, {z: 1.0, x: 960, y: 480}], [s1 + 10, {z: 1.08, x: 1000, y: 480}]], sh: [[r, 8]], pc: '#d8ecff', L: [{x: 860, y: 440, r: 640, c: '#ffe9c0', k: 0.95}],
    el: <><Clouds f={f} y={230} col="#335266" n={9} r={120} seed={4} dir={-6} /><Ridge y={820} amp={110} col="#2a4658" off={f * 16} seed={3} /><Streaks f={f} off={(f - s0) * 40} k={0.8} n={14} /><Gnd y={895} col="#223a4a" /><CosmicCar x={mix(120, 780, out(f, s0 - 10, o + 20))} y={908 + 5 * Math.sin(f / 2.5)} s={0.92} f={f} roll={2} sit={<><Brahma x={180} y={-236} s={0.56} f={f} aL={[66, 30]} aR={[78, 12]} /><Shiva x={-80} y={-236} s={0.82} f={f} halo={0.9} aR={[62, 20]} aL={[30, 30]} /></>} /><Dust x={500} y={915} f={f} k={0.9} col="#7a96a6" n={12} /></>,
  };
});
const D4 = sc(106, 'sets', (f, s0, s1) => {
  const a = c(106, 'arrow'), st = c(106, 'string'), w = c(106, 'waits'), d = ramp(f, st - 6, w - 6);
  return {
    m: 'void', cam: [[s0, {z: 1.2, x: 940, y: 460}], [s1 + 14, {z: 1.4, x: 960, y: 420}]], sh: [[a, 8], [st, 10]], pc: '#c9b8ff', L: [{x: 940, y: 420, r: 620, k: 0.95}],
    el: <><Stars f={f} /><Ridge y={820} amp={90} col="#272044" off={300} seed={2} /><Gnd y={905} col="#2f2752" /><Archer x={860} y={930} s={1.15} f={f} draw={0.12 + 0.88 * d} aim={18 * d} hum={0.5 * d} hold={f > a - 6} /><Ring x={960} y={420} r={640} k={lin(f, w, w + 34)} /></>,
  };
});
// 107 longer than anyone can count
const D5 = sc(107, null, (f, s0, s1) => {
  const cn = c(107, 'count'), u = f - s0;
  const day = 0.5 + 0.5 * Math.cos(u / 15);
  return {
    a: 'void', b: 'dawn', k: 0.75 * day, cam: [[s0, {z: 1.0, y: 480}], [s1 + 6, {z: 1.12, y: 480}]], pc: '#ffd36b', L: [{x: 960, y: 420, r: 700, k: 0.8}],
    el: <><g opacity={1 - day}><Stars f={f} /></g>{[0, 1].map((i) => { const a = u / 15 + i * Math.PI - Math.PI / 2; return i ? <FullMoon key={i} x={960 + 820 * Math.cos(a)} y={760 + 600 * Math.sin(a)} r={56} /> : <SunD key={i} x={960 + 820 * Math.cos(a)} y={760 + 600 * Math.sin(a)} r={66} f={f} />; })}<Ridge y={830} amp={100} col={mixHex('#272044', '#b87a54', day)} off={300} seed={2} /><Gnd y={905} col={mixHex('#2f2752', '#8a5a40', day)} />{[250, 1560, 1740].map((x, i) => { const g = lin(f, s0 + i * 6, cn + 30); return <g key={i} transform={`translate(${x} 910) scale(${0.15 + 1.0 * g})`}><path d={ribbon(bez([0, 0], [-10, -90], [12, -150], [0, -230], 12), 34, 14)} fill="#5a3a26" /><path d={circ(0, -270, 92) + circ(-72, -226, 62) + circ(76, -222, 64)} fill={mixHex('#2f4a4a', '#6a8a4a', day)} filter="url(#p1)" /></g>; })}<Archer x={880} y={925} s={1.05} f={0} draw={1} aim={18} /></>,
  };
});
const D6 = sc(107, 'stands', (f, s0, s1) => {
  const e = c(107, 'eyes'), t = c(107, 'three'), k = ramp(f, e - 8, e + 8);
  return {
    m: 'dark', cam: [[s0, {z: 1.7, x: 700, y: 420}], [e - 4, {z: 1.65, x: 700, y: 420}], [t + 6, {z: 1.0, x: 960, y: 470}], [s1 + 6, {z: 1.02, x: 960, y: 470}]], pc: '#ffcf80', L: [{x: 660, y: 420, r: 560, k: 0.95}, {x: 1450, y: 360, r: 520, k: 0.8 * k}],
    el: <><Stars f={f} /><Ridge y={830} amp={90} col="#221c30" off={300} seed={2} /><Gnd y={905} col="#2c2438" /><Archer x={600} y={925} s={1.08} f={0} draw={1} aim={18} hum={0.4} /><path d={poly([[650, 330], [1900, 60], [1900, 760]])} fill="#ffe9a8" opacity={0.13 * k} /><Trio f={f} cx={1470} cy={380} R={0.5} s={0.42} /></>,
  };
});
const metal = (n: number, m: 0 | 1 | 2, mood: 'heaven' | 'storm' | 'dark') => sc(n, null, (f, s0, s1) => ({
  m: mood, cam: [[s0, {z: 1.0, y: 480}], [s1 + 14, {z: 1.28, y: 470}]], sh: [[s0 + 2, 14]], pc: MC[MATS[m]].hi, pn: 34, L: [{x: 960, y: 480, r: 700, c: MC[MATS[m]].glow, k: 1}],
  el: <>{m === 1 ? <Clouds f={f} y={860} col="#335266" n={9} r={130} seed={3} /> : <Hills y={880} amp={50} col={m ? '#2c2834' : '#704e25'} f={f} seed={m + 2} />}<City x={960} y={700} s={1.25} mat={MATS[m]} f={f} glow={0.7} /><Ring x={960} y={500} r={860} k={lin(f, s0 + 2, s0 + 28)} col={MC[MATS[m]].hi} /></>,
}));
const D7 = metal(108, 0, 'heaven');
const D8 = metal(109, 1, 'storm');
const D9 = metal(110, 2, 'dark');
// 111 slowly they begin to turn toward each other
const E1 = sc(111, null, (f, s0, s1) => {
  const t = c(111, 'turn'), k = ramp(f, t - 10, s1 + 14);
  return {
    m: 'void', cam: [[s0, {z: 1.0, y: 480}], [s1 + 10, {z: 1.1, y: 480}]], pc: '#ffd36b', L: [{x: 960, y: 480, r: 760, k: 0.95}],
    el: <><Stars f={f} n={70} />{[0, 1, 2].map((i) => <path key={i} d={ell(960, 480, 300 + i * 190, 190 + i * 90)} fill="none" stroke="#a89ae0" strokeWidth={4} strokeDasharray="26 18" strokeDashoffset={-f * (1 + i * 0.4)} opacity={0.6} />)}<Trio f={f} al={0.42 * k} cx={960} cy={470} R={1.02} s={0.6} sp={1.4} /></>,
  };
});
// 112 the moon enters its star
const E2 = sc(112, null, (f, s0, s1) => {
  const m = c(112, 'moon'), st = c(112, 'star'), u = ramp(f, s0 - 6, st + 2);
  return {
    m: 'storm', cam: [[s0, {z: 1.0, y: 440}], [s1 + 10, {z: 1.2, y: 420}]], sh: [[st, 12]], pc: '#d8ecff', L: [{x: 960, y: 400, r: 640, c: '#dfe9ff', k: 0.95}],
    el: <><Stars f={f} n={80} /><Clouds f={f} y={900} col="#223a4b" n={9} r={150} seed={7} /><FullMoon x={mix(420, 1180, u)} y={mix(520, 380, u)} r={150} /><Star x={1180} y={380} r={80 + 40 * pulse(f, st, 6, 40)} f={f} k={1} />{u > 0.96 && <Star x={1180} y={380} r={90} f={f} k={ramp(f, st - 2, st + 8)} />}<Ring x={1180} y={380} r={720} k={lin(f, st, st + 28)} col="#e8f0ff" /><Glow x={mix(420, 1180, u)} y={mix(520, 380, u)} r={80} k={0.3 * pulse(f, m)} col="#dfe9ff" /></>,
  };
});
// 113 the sun climbs to the top
const E3 = sc(113, null, (f, s0, s1) => {
  const cl = c(113, 'climbs'), t = c(113, 'top'), u = ramp(f, s0 - 4, t + 6);
  return {
    a: 'forge', b: 'dawn', k: u, cam: [[s0, {z: 1.05, y: 560}], [s1 + 10, {z: 1.0, y: 440}]], sh: [[t, 10]], pc: '#ffe9a8', L: [{x: 960, y: mix(800, 220, u), r: 660, c: '#ffd77a', k: 0.95}],
    el: <><path d={ribbon(Array.from({length: 22}, (_, i) => { const a = Math.PI * (1 - (i / 21) * 0.5); return [960 + 760 * Math.cos(a), 860 - 640 * Math.sin(a)] as P; }).slice(0, 2 + Math.floor(20 * u)), 6, 6)} fill="#ffe9a8" opacity={0.7} /><SunD x={960 + 760 * Math.cos(Math.PI * (1 - 0.5 * u))} y={860 - 640 * Math.sin(Math.PI * (1 - 0.5 * u))} r={105} f={f} /><Ridge y={840} amp={90} col={mixHex('#4a2024', '#c88a60', u)} off={300} seed={2} /><Gnd y={905} col={mixHex('#3a1a1e', '#a86a4a', u)} /><Trio f={f} al={0.6} cx={1330} cy={560} R={0.42} s={0.32} /><Archer x={520} y={925} s={0.78} f={0} draw={1} aim={24} hum={0.6} /><Glow x={960} y={500} r={40} k={0.2 * pulse(f, cl)} /></>,
  };
});
// 114 the three cities become one
const E4 = sc(114, null, (f, s0, s1) => {
  const y = c(114, 'years'), one = c(114, 'one', 1), k = ramp(f, s0, one), y0 = c(114, 'thousand');
  return {
    m: 'void', cam: [[s0, {z: 1.0, y: 480}], [one, {z: 1.05, y: 480}], [s1 + 14, {z: 1.18, y: 480}]], sh: [[one, 24]], pc: '#ffd36b', pn: 40, L: [{x: 960, y: 480, r: 780, k: 1}], front: <Flash f={f} t={one} k={0.4} />,
    el: <><Stars f={f} n={80} />{Array.from({length: 24}, (_, i) => <path key={i} d={ribbon([[960 + 720 * Math.cos(i * 0.2618 + f / 120), 480 + 400 * Math.sin(i * 0.2618 + f / 120)], [960 + 770 * Math.cos(i * 0.2618 + f / 120), 480 + 430 * Math.sin(i * 0.2618 + f / 120)]], 8, 8)} fill="#ffe9a8" opacity={0.25 + 0.6 * ramp(f, y0 - 10 + i, y0 + i)} />)}<path d={poly([[880, -300], [1040, -300], [1100, 1300], [820, 1300]])} fill="#ffe9a8" opacity={0.4 * ramp(f, one - 6, one + 4)} /><Trio f={f} al={mix(0.42, 1, k)} cx={960} cy={500} R={0.78} s={mix(0.56, 0.5, k)} glow={0.4 + 0.6 * ramp(f, one - 6, one + 4)} />{[0, 1].map((i) => <Ring key={i} x={960} y={480} r={980} k={lin(f, one + i * 7, one + 30 + i * 7)} w={22} />)}<Glow x={960} y={480} r={60} k={0.2 * pulse(f, y)} /></>,
  };
});
// 115 now, the gods shout; 116 now, before they part
const E5 = sc(115, null, (f, s0, s1) => {
  const n = c(115, 'now'), sh = c(115, 'shout');
  return {
    m: 'forge', cam: [[s0, {z: 1.2, y: 470}], [s1 + 10, {z: 1.05, y: 480}]], sh: [[n, 18], [sh, 10]], pc: '#ffb060', L: [{x: 960, y: 420, r: 720, c: '#ffb060', k: 0.95}],
    el: <><path d={rays(960, 500, 160, 1600, 22, f / 90, 0.06)} fill="#ff9a4a" opacity={0.3} /><Ridge y={840} amp={90} col="#4a2024" off={300} seed={2} /><Gnd y={905} col="#3a1a1e" />{[0, 1, 2, 3, 4].map((i) => <God key={i} i={i} x={250 + i * 355} y={930 - 12 * Math.abs(Math.sin(f / 4 + i))} s={0.95} f={f + i * 9} tilt={-10} aL={[136 + 16 * Math.sin(f / 4 + i), 16]} aR={[136 + 16 * Math.cos(f / 4 + i), 16]} />)}{[0, 1, 2].map((i) => <Ring key={i} x={960} y={520} r={1000} k={lin(f, n + i * 6, n + 28 + i * 6)} col="#ffb060" />)}</>,
  };
});
const E6 = sc(116, null, (f, s0, s1) => {
  const n = c(116, 'now'), p = c(116, 'part'), k = ramp(f, p - 8, s1 + 20);
  return {
    m: 'blood', cam: [[s0, {z: 1.1, x: 960, y: 470}], [s1 + 10, {z: 1.3, x: 900, y: 440}]], sh: [[n, 18]], pc: '#ff8a4a', L: [{x: 700, y: 420, r: 560, c: '#ffb060', k: 0.95}, {x: 1420, y: 420, r: 480, k: 0.8}],
    el: <><Ridge y={830} amp={100} col="#541d1b" off={300} seed={3} /><Gnd y={905} col="#3a1412" /><Trio f={f} al={1 - 0.16 * k} cx={1400} cy={470} R={0.6} s={0.38} /><Archer x={640} y={925} s={1.12} f={f} draw={1} aim={20} hum={1.4} /><Ring x={700} y={420} r={700} k={lin(f, n, n + 26)} col="#ff9a5a" w={20} /></>,
  };
});
// 117 he lets go
const E7 = sc(117, null, (f, s0, s1) => {
  const g = c(117, 'go'), t = g, u = lin(f, t, t + 22);
  return {
    m: 'void', cam: [[s0, {z: 1.6, x: 900, y: 400}], [t, {z: 1.7, x: 900, y: 400}], [t + 10, {z: 1.0, x: 960, y: 470}], [s1 + 20, {z: 1.0, x: 980, y: 460}]], sh: [[t, 30]], pc: '#ffd36b', L: [{x: 760, y: 420, r: 700, k: 1}], front: <Flash f={f} t={t} k={0.9} />,
    el: <><Stars f={f} /><Ridge y={830} amp={100} col="#272044" off={300} seed={2} /><Gnd y={905} col="#2f2752" /><Trio f={f} al={1} cx={1560} cy={350} R={0.5} s={0.34} /><Archer x={700} y={925} s={1.15} f={f} draw={1} loose={f > t ? (f - t) / 30 : 0} aim={20} hum={ramp(f, s0, t)} />{f > t && u < 1 && <ArrowT x={mix(980, 1960, u)} y={mix(410, 60, u)} r={-20} s={1.2} f={f} fire={1} vish={1} />}{[0, 1].map((i) => <Ring key={i} x={1020} y={360} r={900} k={lin(f, t + i * 6, t + 26 + i * 6)} w={26} />)}</>,
  };
});
export const TR3: SceneDef[] = [G1, G2, G3, G4, G5, G6, G7, G8, G9, G10, G11, G12, B0, B1, B2, B3, B4, B5, B6, B7, C1, C2a, C2b, C3, C4, C5, D1, D2, D3, D4, D5, D6, D7, D8, D9, E1, E2, E3, E4, E5, E6, E7];
void Shrine; void Lotus; void Bolt; void Shatter; void hash;
