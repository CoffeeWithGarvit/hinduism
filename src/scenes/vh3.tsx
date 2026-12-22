/** part 3: the voice, the laugh, Lakshmi's curse (73-102), the demon and his boon (103-119), the pieces fit (120-126) */
import React from 'react';
import {sc, Gnd, Glow, pulse} from './vhelp';
import {Gods} from './vh1';
import {cue as c, sS} from '../lib/time';
import {ramp, out, pop, mix, lin, hash, clamp} from '../lib/anim';
import {SleepV, VHead, HorseHead, GreatBow, Vishnu, Shiva, Brahma, God, Sage, Ant, AntLine, DemonH, Lakshmi, Goddess, Lion, Mirror, Laugh, Seat, Flash, V, mixHex, blob, HorseBody} from '../kit/vhkit';
import {Altar} from '../kit/bhkit';
import {Ring, Clouds, Hills, Sword, Lotus, Manuscript, River, Palace, Tree, Tag} from '../kit/props';
import {Halo, C} from '../kit/chars';
import {Ridge, Shatter} from './bh';
import {poly, circ, ell, ribbon, bez, P} from '../kit/geo';
import {SceneDef} from './common';

const Rays: React.FC<{x: number; y: number; k: number; f: number; col?: string}> = ({x, y, k, f, col = '#fff4d0'}) => (
  <g>{Array.from({length: 9}, (_, i) => { const a = Math.PI * (0.12 + 0.095 * i) + Math.sin(f / 80 + i) * 0.02; return <path key={i} d={ribbon([[x, y], [x + 1500 * Math.cos(a), y + 1500 * Math.sin(a)]], 12, 130)} fill={col} opacity={0.26 * k} />; })}</g>
);
/** curse words: a dark ribbon with red heart that flies along a path */
const Word: React.FC<{p: P; q: P; k: number; f: number; w?: number; o?: number}> = ({p, q, k, f, w = 26, o = 1}) => {
  if (k <= 0.01 || o <= 0.01) return null;
  const pts = bez(p, [mix(p[0], q[0], 0.3), p[1] - 170 + 30 * Math.sin(f / 7)], [mix(p[0], q[0], 0.7), q[1] + 170 - 30 * Math.sin(f / 8)], q, 44, k), n = pts.length;
  const t = pts.slice(Math.max(0, n - 26)).map(([a, b], i) => [a, b + 9 * Math.sin(i / 2 - f / 3)] as P);
  return <g opacity={o}><path d={ribbon(t, 3, w)} fill="#3a1026" filter="url(#p1)" /><path d={ribbon(t, 1, w * 0.4)} fill="#ff5a4a" filter="url(#glow)" /></g>;
};
/** Lakshmi's profile-free close portrait: head and shoulders filling the frame */
const Close = (p: {f: number; x?: number; y?: number; s?: number; tilt?: number; halo?: number; dim?: number; children?: React.ReactNode; aL?: [number, number]; aR?: [number, number]}) => (
  <Lakshmi x={p.x ?? 960} y={p.y ?? 1700} s={p.s ?? 2.3} f={p.f} tilt={p.tilt ?? 0} halo={p.halo ?? 0.6} skin={mixHex('#d8a070', '#4a2c4c', p.dim ?? 0)} cloth={mixHex('#d8486a', '#5a1f42', p.dim ?? 0)} aL={p.aL} aR={p.aR} />
);

// 73 the Vedas take form and sing to her
const G8 = sc(73, null, (f, s0, s1) => {
  const v = c(73, 'vedas'), fo = c(73, 'form'), si = c(73, 'sing'), xs = [330, 740, 1180, 1590], k = out(f, fo - 8, fo + 18);
  return {
    m: 'dawn', cam: [[s0, {z: 1.08, y: 640}], [fo, {z: 1.0, y: 540}], [s1 + 10, {z: 1.0, y: 480}]], pc: '#fff0c0', pn: 36, L: [{x: 960, y: 200, r: 700, c: '#fff4d0', k: 0.3 + 0.6 * ramp(f, si, s1)}],
    el: <><Rays x={960} y={-300} k={ramp(f, si - 6, si + 20)} f={f} /><Hills y={840} amp={70} col="#d89a6a" f={f} seed={4} /><Gnd y={905} col="#b87a54" />
      {xs.map((x, i) => <g key={i}>
        {k > 0.02 && <g transform={`translate(0 ${120 * (1 - k)})`}><Sage i={i} x={x} y={880} s={0.95} f={f} o={k} skin={['#b8703a', '#8a4f3a', '#a8683e', '#9a5a44'][i]} cloth="#f3e6cc" cloth2={['#e9873a', '#c8342a', '#3f8298', '#6a7f4a'][i]} halo={0.6} haloCol="#fff0c0" tilt={0} aL={[mix(14, 140, ramp(f, si - 8, si + 10 + i * 4)), 14]} aR={[mix(14, 140, ramp(f, si - 8, si + 10 + i * 4)), 14]} /></g>}
        <Manuscript x={x} y={892} s={0.62 * (f < v - 8 + i * 3 ? 0.01 : pop(f, v - 8 + i * 3, 14))} glow={0.5 * (1 - k) + 0.4} />
        {f > si && [0, 1, 2].map((j) => { const u = ((f - si + j * 16 + i * 6) % 48) / 48; return <path key={j} d={ribbon(bez([x - 50, 330 - 260 * u], [x - 20, 300 - 260 * u], [x + 20, 360 - 260 * u], [x + 50, 330 - 260 * u], 10), 8, 8)} fill="#e9873a" opacity={Math.sin(Math.PI * u) * 0.85} />; })}
      </g>)}
    </>,
  };
});
// 74-75 Mother, why?
const G9 = sc(74, null, (f, s0, s1) => {
  const w = c(75, 'why');
  return {
    m: 'heaven', cam: [[s0, {z: 1.1, y: 600}], [sS(75), {z: 1.0, y: 440}], [s1 + 10, {z: 1.12, y: 380}]], sh: [[w, 8]], pc: '#fff0c0', L: [{x: 960, y: -40, r: 760, c: '#fff4d0', k: 0.6 + 0.4 * ramp(f, w - 4, w + 8)}],
    el: <><Rays x={960} y={-330} k={0.9} f={f} /><Clouds f={f} y={60} col="#966b34" n={8} r={110} seed={3} /><Gnd y={905} col="#5f411f" />
      <SleepV x={960} y={905} s={0.8} f={f} headless bow={false} />
      {[180, 420, 660, 1260, 1500, 1740].map((x, i) => { const k = ramp(f, w - 12 + i, w + 4 + i); return <God key={i} i={i} x={x} y={920} s={0.88} f={f + i * 7} tilt={(x < 960 ? 1 : -1) * 6} aL={[mix(14, 146, k), 10]} aR={[mix(14, 146, k), 10]} halo={0.45} />; })}
      <Ring x={960} y={0} r={900} k={lin(f, w, w + 28)} w={16} />
    </>,
  };
});
// 76-78 was he proud? were you angry? did Lakshmi do this?
const G10 = sc(76, null, (f, s0, s1) => {
  const pr = c(76, 'proud'), an = c(77, 'angry'), la = c(78, 'lakshmi'), x = [440, 960, 1480], t = [pr, an, la];
  const card = (i: number, kid: React.ReactNode, col: string) => f < t[i] - 8 ? null : (
    <g transform={`translate(${x[i]} 480) rotate(${[-3, 1, 3][i]}) scale(${pop(f, t[i] - 8, 14)})`}><g filter="url(#p2)"><path d={poly([[-220, -300], [220, -294], [216, 300], [-224, 294]])} fill={col} /></g>{kid}</g>);
  return {
    m: 'void', cam: [[s0, {z: 1.15, x: 620, y: 500}], [an, {z: 1.1, x: 900, y: 500}], [la, {z: 1.1, x: 1240, y: 500}], [s1 + 10, {z: 1.0, x: 1060, y: 490}]], sh: [[la, 8]], pc: '#c9b8ff', L: t.map((q, i) => ({x: x[i], y: 480, r: 380, c: ['#ffd77a', '#ff6a3a', '#ff9ab0'][i], k: 0.7 * ramp(f, q - 6, q + 6)})),
    el: <><Clouds f={f} y={940} col="#302852" n={9} r={120} seed={5} />
      {card(0, <g transform="translate(0 280)"><Vishnu x={0} y={0} s={0.72} f={f} tilt={-8} halo={1} /></g>, '#6b4a1e')}
      {card(1, <g transform="translate(0 290)"><Goddess x={0} y={0} s={0.72} f={f} dark={0.7} /></g>, '#5a1a16')}
      {card(2, <g transform="translate(0 280)"><Lakshmi x={0} y={0} s={0.82} f={f} tilt={-10} halo={0.5} /></g>, '#4a1f3a')}
    </>,
  };
});
// 79-80 a voice out of the empty sky: do not be afraid
const G11 = sc(79, null, (f, s0, s1) => {
  const v = c(79, 'voice'), e = c(79, 'empty'), af = c(80, 'afraid');
  return {
    m: 'dawn', cam: [[s0, {z: 1.0, y: 560}], [e, {z: 1.05, y: 380}], [s1 + 10, {z: 1.0, y: 460}]], pc: '#fff0c0', L: [{x: 960, y: 240, r: 760, c: '#fff4d0', k: 0.5 + 0.4 * ramp(f, v, e)}],
    el: <><Rays x={960} y={240} k={ramp(f, af - 6, af + 14)} f={f} />
      {[0, 1, 2, 3, 4].map((i) => { const u = ((f - v + i * 18 + 900) % 90) / 90; return f > v ? <path key={i} d={circ(960, 240, 60 + 700 * u)} fill="none" stroke="#fffaf0" strokeWidth={16 * (1 - u) + 2} opacity={0.85 * (1 - u) * ramp(f, v, v + 12)} /> : null; })}
      <Clouds f={f} y={70} col="#fbe4c4" n={8} r={90} seed={2} /><Clouds f={f} y={760} col="#f0c090" n={9} r={100} seed={6} />
      <Glow x={960} y={240} r={130} k={0.9 * ramp(f, v - 4, v + 10)} col="#fff4d0" />
      <Gnd y={910} col="#c88a60" />
      <Gods xs={[240, 480, 720, 1200, 1440, 1680]} y={925} s={0.72} f={f} t={s0 - 30} aL={[mix(40, 14, ramp(f, af, af + 14)), mix(120, 10, ramp(f, af, af + 14))]} aR={[mix(40, 14, ramp(f, af, af + 14)), mix(120, 10, ramp(f, af, af + 14))]} />
    </>,
  };
});
// 81 nothing happens without a cause
const G12 = sc(81, null, (f, s0, s1) => {
  const no = c(81, 'nothing'), ha = c(81, 'happens'), ca = c(81, 'cause'), n = 9;
  return {
    m: 'heaven', cam: [[s0, {z: 1.1, x: 640, y: 540}], [ca, {z: 1.1, x: 1240, y: 540}], [s1 + 10, {z: 1.0, x: 1060, y: 540}]], sh: [[ca, 12]], pc: '#ffd77a', L: [{x: mix(400, 1500, ramp(f, no, ca)), y: 640, r: 420, k: 0.9}],
    el: <><Hills y={820} amp={90} col="#704e25" f={f} seed={8} /><Gnd y={890} col="#5f411f" />
      {Array.from({length: n}, (_, i) => { const a = 72 * ramp(f, no + i * ((ca - no) / n), no + 12 + i * ((ca - no) / n)), x = 260 + i * 150; return <g key={i} transform={`translate(${x} 892) rotate(${a})`} filter="url(#p1)"><path d={poly([[-24, 0], [24, 0], [24, -330 - 14 * i], [-24, -330 - 14 * i]])} fill={['#c8743a', '#e0a23a', '#a8543a'][i % 3]} /><path d={circ(0, -170 - 7 * i, 13)} fill="#f3e6cc" /></g>; })}
      <g transform={`translate(1690 ${890}) rotate(${10 * ramp(f, ca, ca + 14)})`}><g transform="translate(0 -110)"><VHead x={0} y={-90} s={1.4} f={f} halo={0.5} /></g><path d={poly([[-110, 0], [110, 0], [80, -130], [-80, -130]])} fill="#a07637" filter="url(#p1)" /></g>
      <Ring x={1690} y={700} r={480} k={lin(f, ca, ca + 26)} w={14} /><Glow x={260} y={600} r={90} k={pulse(f, ha, 6, 30) * 0.4} />
    </>,
  };
});
// 82-83 the secret: it was never only the ants
const L1 = sc(82, null, (f, s0, s1) => {
  const se = c(82, 'secret'), an = c(83, 'ants'), k = ramp(f, sS(83), an + 10), op = out(f, se - 8, se + 24);
  return {
    m: 'void', cam: [[s0, {z: 1.0, y: 540}], [se, {z: 1.15, y: 520}], [s1 + 10, {z: 1.35, y: 500}]], pc: '#ffd36b', L: [{x: 960, y: 480, r: 620, c: '#ffd9a0', k: 0.4 + 0.5 * op}],
    el: <><Gnd y={905} col="#2f2752" />
      <g opacity={1 - 0.75 * k}><AntLine x0={-100} x1={2020} y={925} n={14} s={0.5} f={f} speed={2} /></g>
      <g transform="translate(960 500)"><path d={circ(0, 0, 260 * op)} fill="#8a4a5a" filter="url(#p1)" /><g opacity={op}><g transform="translate(-86 300) scale(0.62)"><Vishnu x={0} y={0} f={f} arms4={false} halo={0.7} /></g><g transform="translate(96 300) scale(0.6)"><Lakshmi x={0} y={0} f={f} /></g></g>
        <g filter="url(#p2)">{[-1, 1].map((q) => <path key={q} d={poly([[q * (4 + 290 * op), -350], [q * 1600, -350], [q * 1600, 390], [q * (4 + 330 * op), 390], [q * (4 + 280 * op), 20]])} fill={q < 0 ? '#6e2228' : '#7a2a30'} />)}</g>
      </g>
    </>,
  };
});
// 84 one day, before the bow, Vishnu was with Lakshmi
const L2 = sc(84, null, (f, s0, s1) => {
  const be = c(84, 'before'), v = c(84, 'vishnu'), la = c(84, 'lakshmi');
  return {
    m: 'dawn', cam: [[s0, {z: 0.98, y: 500}], [v, {z: 1.05, y: 530}], [s1 + 10, {z: 1.18, y: 520}]], pc: '#f0a0a8', leaf: true, pdown: true, L: [{x: 960, y: 420, r: 640, c: '#fff0c0', k: 0.7}],
    el: <><Clouds f={f} y={180} col="#fbe4c4" n={8} r={90} seed={2} /><Palace x={960} y={760} s={0.95} o={0.75} /><Hills y={830} amp={50} col="#e0a878" f={f} seed={5} /><Gnd y={900} col="#c88a60" />
      <River y={940} f={f} col="#8fc0c8" w={70} />
      {[250, 520, 1420, 1680].map((x, i) => <Lotus key={x} x={x} y={930 + (i % 2) * 14} s={0.8 * (f < be + i * 4 ? 0.02 : pop(f, be + i * 4, 16))} />)}
      <Vishnu x={780} y={905} s={1.0} f={f} o={ramp(f, v - 14, v)} tilt={6} arms4 />
      <Lakshmi x={1150} y={905} f={f} o={ramp(f, la - 12, la + 2)} tilt={-6} holdL={<Lotus x={0} y={0} s={0.45} />} aL={[34, 100]} />
    </>,
  };
});
// 85 he looked at her beautiful face, and he laughed
const L3 = sc(85, null, (f, s0, s1) => {
  const lo = c(85, 'looked'), fa = c(85, 'face'), l = c(85, 'laughed'), j = pulse(f, l + 10, 8, 50);
  return {
    m: 'dawn', cam: [[s0, {z: 1.1, x: 960, y: 420}], [fa, {z: 1.4, x: 1130, y: 390}], [l, {z: 1.35, x: 800, y: 390}], [s1 + 10, {z: 1.3, x: 820, y: 400}]], pc: '#f0a0a8', leaf: true, pdown: true, L: [{x: 1170, y: 380, r: 380, c: '#fff4d0', k: 0.9 * pulse(f, fa, 14, 60)}, {x: 760, y: 400, r: 420, c: '#ffd77a', k: 0.4 + 0.5 * j}],
    el: <><Clouds f={f} y={150} col="#fbe4c4" n={8} r={100} seed={2} /><Hills y={850} amp={60} col="#e0a878" f={f} seed={5} />
      <Vishnu x={760} y={1080} s={1.25} f={f} tilt={mix(6, 16, ramp(f, lo - 6, lo + 8)) - 26 * ramp(f, l - 8, l + 2)} bend={-4 * ramp(f, l - 6, l + 4) + 1.8 * Math.sin(f / 2.3) * j} arms4 />
      <Lakshmi x={1190} y={1080} s={1.22} f={f} tilt={-8} halo={0.75} />
      <Laugh x={760} y={400} t={l - 1} f={f} r={780} n={6} col="#e9873a" />
    </>,
  };
});
// 86-88 that is all; he never said why
const L4 = sc(86, null, (f, s0, s1) => {
  const al = c(86, 'all'), nv = c(87, 'never'), tx = c(88, 'text'), k = ramp(f, sS(88) - 10, sS(88) + 6);
  return {
    m: 'dawn', cam: [[s0, {z: 1.2, y: 480}], [tx, {z: 1.05, y: 540}], [s1 + 10, {z: 1.25, y: 560}]], pc: '#fff0c0', L: [{x: 960, y: 520, r: 640, c: '#fff0c0', k: 0.8}],
    el: <><g opacity={1 - k}><Hills y={850} amp={60} col="#e0a878" f={f} seed={5} /><Gnd y={920} col="#c88a60" />
        <Vishnu x={mix(760, 560, ramp(f, nv, tx))} y={930} f={f} flip={false} tilt={-14 * ramp(f, al, nv)} />
        <Lakshmi x={1200} y={930} f={f} tilt={-10} aL={[mix(14, 74, ramp(f, nv - 6, nv + 12)), 10]} /></g>
      <g opacity={k}><Manuscript x={960} y={560} s={2.1} glow={0.4} />
        <path d={poly([[560, 500], [1370, 500], [1372, 612], [558, 612]])} fill="#e4c48c" /><path d={poly([[600, 520], [1330, 520], [1332, 594], [598, 594]])} fill="none" stroke="#8a4a2a" strokeWidth={5} strokeDasharray="22 18" strokeDashoffset={f} opacity={ramp(f, tx, tx + 16)} /></g>
      <Glow x={960} y={440} r={60} k={0.3 * pulse(f, al, 4, 20)} />
    </>,
  };
});
// 89 a small cold thought opens inside her
const L5 = sc(89, null, (f, s0, s1) => {
  const la = c(89, 'laugh'), co = c(89, 'cold'), op = c(89, 'opens'), k = ramp(f, co - 8, op + 24);
  return {
    a: 'dawn', b: 'void', k: ramp(f, la, op + 10), cam: [[s0, {z: 1.0, y: 480}], [la, {z: 1.05, y: 480}], [s1 + 10, {z: 1.45, y: 560}]], pc: '#bfd8ff', L: [{x: 960, y: 420, r: 620, c: mixHex('#fff0c0', '#a8c8ff', k), k: 0.7}],
    el: <><Laugh x={-40} y={420} t={la - 6} f={f} r={1500} n={5} col="#e9873a" />
      <Close f={f} tilt={-8 * k} dim={0.45 * k} halo={0.7 - 0.45 * k} />
      <g transform={`translate(960 760) scale(${k})`}>
        {Array.from({length: 9}, (_, i) => { const a = (i / 9) * Math.PI * 2 + 0.3; return <path key={i} d={poly([[Math.cos(a - 0.3) * 20, Math.sin(a - 0.3) * 20], [Math.cos(a) * (120 + 40 * hash(i, 3)), Math.sin(a) * (120 + 40 * hash(i, 3))], [Math.cos(a + 0.3) * 20, Math.sin(a + 0.3) * 20]])} fill="#1c2a4e" filter="url(#p0)" />; })}
        <path d={circ(0, 0, 44)} fill="#8fb4f0" /><path d={circ(0, 0, 22)} fill="#e8f2ff" />
      </g>
      <Glow x={960} y={760} r={150} k={0.55 * k} col="#8fb4ff" />
    </>,
  };
});
// 90-92 what did he see? is there something ugly in my face?
const L6 = sc(90, null, (f, s0, s1) => {
  const se = c(90, 'see'), ug = c(91, 'ugly'), fa = c(91, 'face'), af = c(92, 'after'), nw = c(92, 'now'), k = ramp(f, ug - 6, fa + 10);
  return {
    m: 'void', cam: [[s0, {z: 1.05, x: 900, y: 500}], [ug, {z: 1.35, x: 1180, y: 470}], [af, {z: 1.0, x: 960, y: 500}], [s1 + 10, {z: 1.1, x: 960, y: 480}]], sh: [[nw, 8]], pc: '#bfd8ff', L: [{x: 600, y: 420, r: 460, c: '#ffb0c0', k: 0.6}, {x: 1260, y: 440, r: 420, c: '#d8ecff', k: 0.7}],
    el: <><Ridge y={830} amp={80} col="#272044" off={200} seed={2} /><Gnd y={920} col="#2f2752" />
      <Lakshmi x={620} y={1080} s={1.4} f={f} tilt={8 + 6 * k} halo={0.4} aR={[mix(60, 82, ramp(f, s0, se)), 14]} skin={mixHex('#d8a070', '#8a6474', 0.5 * k)} />
      <Mirror x={1260} y={430 + 6 * Math.sin(f / 20)} s={1.35} r={4} dark={k} crack={ramp(f, nw - 4, nw + 14)}>
        <g transform={`translate(0 ${490 + 6 * Math.sin(f / 15)}) skewX(${10 * k * Math.sin(f / 17)}) scale(${1 + 0.12 * k} 1)`}><Lakshmi x={0} y={0} s={0.95} f={f} halo={0.5 * (1 - k)} skin={mixHex('#d8a070', '#5a4a5a', k)} cloth={mixHex('#d8486a', '#3a2038', k)} /></g>
      </Mirror>
      <Ring x={1260} y={430} r={460} k={lin(f, ug, ug + 26)} col="#8fb4ff" w={14} />
    </>,
  };
});
// 93-94 is there someone else?
const L7 = sc(93, null, (f, s0, s1) => {
  const wo = c(93, 'worse'), so = c(94, 'someone'), el = c(94, 'else'), k = out(f, so - 8, el + 10);
  return {
    m: 'void', cam: [[s0, {z: 1.05, y: 520}], [so, {z: 1.0, x: 1000, y: 500}], [s1 + 10, {z: 1.15, x: 1060, y: 480}]], sh: [[el, 12]], pc: '#bfd8ff', L: [{x: 500, y: 460, r: 420, c: '#8fb4ff', k: 0.6}, {x: 1320, y: 420, r: 520, c: '#ff6a8a', k: 0.7 * k}, {x: 960, y: 500, r: 900, k: 0.3}],
    el: <><Ridge y={830} amp={80} col="#272044" off={200} seed={2} /><Gnd y={905} col="#2f2752" />
      <Vishnu x={1210} y={910} s={1.0} f={f} halo={0.4} tilt={10 * k} skin="#33508c" o={0.35 + 0.6 * ramp(f, wo, so)} />
      <g opacity={0.92 * k} transform={`translate(${160 * (1 - k)} 0)`}><Lakshmi x={1540} y={910} s={0.98} f={f} skin="#1a1430" cloth="#1a1430" cloth2="#1a1430" head="veil" collar={false} halo={0.55} haloCol="#ff6a8a" tilt={-10} /></g>
      <Lakshmi x={460} y={910} s={1.05} f={f} halo={0.3} tilt={6} bend={-3 * k} aR={[34, 126]} />
    </>,
  };
});
// 95 nobody answers, because she does not ask
const L8 = sc(95, null, (f, s0, s1) => {
  const no = c(95, 'nobody'), as = c(95, 'ask');
  return {
    m: 'storm', cam: [[s0, {z: 1.15, y: 520}], [s1 + 10, {z: 0.86, y: 480}]], pc: '#d8ecff', pdown: true, L: [{x: 960, y: 480, r: 420, c: '#ffb0c0', k: 0.55}, {x: 960, y: 200, r: 900, k: 0.35}],
    el: <>{[0, 1, 2, 3, 4].map((i) => { const x = 180 + i * 390; return <g key={i} filter="url(#p2)"><path d={poly([[x - 34, 900], [x + 34, 900], [x + 26, 40], [x - 26, 40]])} fill="#335266" /><path d={poly([[x - 60, 60], [x + 60, 60], [x + 46, 10], [x - 46, 10]])} fill="#3d5e72" /></g>; })}
      <Gnd y={890} col="#2a4252" />
      <Lakshmi x={960} y={905} s={0.95} f={f} halo={0.28} tilt={12} aL={[20, -96]} aR={[20, -96]} />
      <path d={ribbon([[930, 398], [990, 400]], 14, 14)} fill="#bfe4ff" opacity={0.75 * ramp(f, as - 10, as + 4)} />
      <path d={ell(960, 930, 260, 30)} fill="#16262f" opacity={0.6} /><Ring x={960} y={905} r={700} k={lin(f, no, no + 40)} col="#d8ecff" w={6} />
    </>,
  };
});
// 96 hurt to anger, anger to darkness
const L9 = sc(96, null, (f, s0, s1) => {
  const hu = c(96, 'hurt'), a1 = c(96, 'anger'), da = c(96, 'darkness'), a = ramp(f, a1 - 10, a1 + 14), d = ramp(f, da - 16, da + 14);
  return {
    a: a > 0.99 && d > 0 ? 'blood' : 'storm', b: a > 0.99 && d > 0 ? 'dark' : 'blood', k: a > 0.99 && d > 0 ? d : a, cam: [[s0, {z: 1.0, y: 470}], [a1, {z: 1.12, y: 470}], [s1 + 10, {z: 1.3, y: 470}]], sh: [[a1, 12], [da, 16]], pc: '#ff8a5a', pn: 34,
    L: [{x: 960, y: 520, r: 620, c: mixHex('#bfd8ff', '#ff4a2a', a), k: 0.8 - 0.2 * d}, {x: 960, y: 300, r: 900, c: '#a86aa8', k: 0.5 * d}],
    el: <>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const x = 960 + (i - 3.5) * 190, h = 620 * a * (0.7 + 0.4 * hash(i, 2)); return <path key={i} d={ribbon(bez([x, 1100], [x - 60, 1100 - h * 0.4], [x + 60 * Math.sin(f / 9 + i), 1100 - h * 0.8], [x + 90 * Math.sin(f / 11 + i), 1080 - h * 1.25], 16), 170, 4)} fill={mixHex('#e0451e', '#3a1a4a', d)} opacity={0.85} filter="url(#p1)" />; })}
      <Close f={f} dim={0.3 + 0.5 * d} halo={0.4 + 0.2 * a - 0.3 * d} tilt={8 * (1 - a)} />
      {[-1, 1].map((q) => <g key={q} opacity={d}>{[0, 1, 2].map((i) => <path key={i} d={blob([[960 + q * mix(1250, 700 - i * 60, d), 1200], [960 + q * mix(1150, 520 + i * 30, d), 820 - i * 120], [960 + q * mix(1200, 430 + i * 60, d) + 20 * Math.sin(f / 14 + i), 420 - i * 60], [960 + q * mix(1300, 640, d), 60], [960 + q * 1500, -100], [960 + q * 1500, 1200]])} fill={['#33204a', '#2a1a40', '#221636'][i]} filter="url(#p2)" />)}</g>)}
      <Glow x={960} y={760} r={150} k={0.6 * pulse(f, hu, 6, 40)} col="#8fb4ff" />
    </>,
  };
});
// 97-98 let your head fall off
const L10 = sc(97, null, (f, s0, s1) => {
  const qu = c(97, 'quietly'), le = c(98, 'let'), hd = c(98, 'head'), of = c(98, 'off'), k = ramp(f, le - 4, of + 26);
  return {
    a: 'void', b: 'gore', k: ramp(f, le, hd) * 0.8, cam: [[s0, {z: 1.6, x: 700, y: 390}], [qu, {z: 1.75, x: 690, y: 380}], [hd, {z: 1.0, x: 960, y: 480}], [s1 + 10, {z: 1.05, x: 1000, y: 470}]], sh: [[hd, 22]], pc: '#ff7a5a', L: [{x: 660, y: 400, r: 420, c: '#ff8aa0', k: 0.7}, {x: 1300, y: 420, r: 460, c: '#ffcf80', k: 0.7}, {x: 960, y: 500, r: 900, c: '#b86a8a', k: 0.4}],
    el: <><Ridge y={830} amp={80} col="#33203c" off={200} seed={2} /><Gnd y={905} col="#3a2038" />
      <Lakshmi x={660} y={910} s={1.1} f={f} halo={0.35} tilt={8} aR={[mix(16, 74, ramp(f, le - 6, hd)), 8]} cloth="#9a2a52" />
      <Vishnu x={1330} y={910} s={1.02} f={f} flip={false} halo={0.6} />
      <Word p={[710, 330]} q={[1330, 392]} k={k} f={f} w={44} />
      <path d={ell(1330, 420, 62, 17)} fill="none" stroke="#ff5a4a" strokeWidth={9} strokeDasharray="20 12" strokeDashoffset={f * 2} opacity={ramp(f, hd, of + 10)} filter="url(#glow)" />
      <Ring x={1330} y={400} r={600} k={lin(f, hd, hd + 30)} col="#ff7a5a" w={20} />
    </>,
  };
});
// 99-100 she did not want him dead
const L11 = sc(99, null, (f, s0, s1) => {
  const de = c(99, 'dead'), st = c(100, 'stopped'), we = c(100, 'weigh'), k = ramp(f, sS(100) - 10, sS(100) + 6);
  return {
    m: 'void', cam: [[s0, {z: 1.15, y: 460}], [de, {z: 1.25, y: 440}], [we, {z: 1.0, y: 520}], [s1 + 10, {z: 1.08, y: 520}]], pc: '#c9b8ff', L: [{x: 960, y: 420, r: 620, c: '#ffb0c0', k: 0.7}],
    el: <><Gnd y={920} col="#2f2752" />
      <g opacity={1 - k}><Lakshmi x={960} y={1080} s={1.4} f={f} halo={0.4} tilt={10 * Math.sin((f - s0) / 14) * (1 - ramp(f, de, de + 20))} aL={[mix(20, 36, ramp(f, de - 10, de + 6)), mix(20, 132, ramp(f, de - 10, de + 6))]} aR={[mix(20, 36, ramp(f, de - 10, de + 6)), mix(20, 132, ramp(f, de - 10, de + 6))]} /></g>
      <g opacity={k}>{(() => { const a = 17 * ramp(f, we - 6, we + 14); const pan = (q: number) => { const x = 960 + q * 380 * Math.cos((a * Math.PI) / 180), y = 330 + q * 380 * Math.sin((a * Math.PI) / 180); return [x, y] as P; }; const A = pan(-1), B = pan(1); return <g>
        <g filter="url(#p2)"><path d={poly([[944, 300], [976, 300], [986, 890], [934, 890]])} fill="#a07637" /><path d={poly([[800, 890], [1120, 890], [1160, 925], [760, 925]])} fill="#a07637" /><path d={ribbon([A, B], 22, 22)} fill={C.gold} /><path d={circ(960, 330, 30)} fill={C.goldHi} /></g>
        {[A, B].map((q, i) => <g key={i}><path d={ribbon([q, [q[0] - 110, q[1] + 260]], 5, 5) + ribbon([q, [q[0] + 110, q[1] + 260]], 5, 5)} fill="#f3e6cc" /><path d={blob([[q[0] - 140, q[1] + 256], [q[0] - 90, q[1] + 310], [q[0], q[1] + 326], [q[0] + 90, q[1] + 310], [q[0] + 140, q[1] + 256]])} fill={C.gold} filter="url(#p1)" /></g>)}
        <VHead x={B[0]} y={B[1] + 200} s={1.15} f={f} halo={0.5} />
        <Word p={[A[0] - 90, A[1] + 220]} q={[A[0] + 90, A[1] + 200]} k={1} f={f} w={20} o={ramp(f, st - 6, st + 6)} />
      </g>; })()}</g>
    </>,
  };
});
// 101-102 the words were loose in the world, waiting for a bow
const L12 = sc(101, null, (f, s0, s1) => {
  const go = c(101, 'goddess'), lo = c(101, 'loose'), wo = c(101, 'world'), wa = c(102, 'waiting'), b = c(102, 'bow'), k = ramp(f, go + 6, b + 6);
  const px = mix(500, 1240, k), py = 420 + 90 * Math.sin(k * 7);
  return {
    m: 'void', cam: [[s0, {z: 1.2, x: 560, y: 480}], [wo, {z: 0.95, x: 900, y: 500}], [wa, {z: 1.05, x: 1150, y: 540}], [s1 + 10, {z: 1.35, x: 1360, y: 610}]], sh: [[b, 12]], pc: '#c9b8ff', L: [{x: px, y: py, r: 360, c: '#ff6a5a', k: 0.7}, {x: 1430, y: 640, r: 420, c: '#ffb060', k: ramp(f, wa, b)}, {x: 960, y: 400, r: 900, k: 0.35}],
    el: <><Clouds f={f} y={240} col="#302852" n={9} r={110} seed={2} /><Ridge y={820} amp={120} col="#272044" off={f} seed={2} /><Gnd y={900} col="#2f2752" />
      <Lakshmi x={mix(480, 260, k)} y={910} s={1.0} f={f} halo={0.35 + 0.5 * pulse(f, go, 5, 40)} tilt={-8} o={1 - 0.6 * k} />
      <Word p={[480, 390]} q={[1330, 560]} k={k} f={f} w={34} />
      <g opacity={ramp(f, wa - 8, b)}><SleepV x={1430} y={905} s={1.1} f={f} halo={0.3} glow={pulse(f, b, 6, 60)} hum={0.8} /></g>
      <Ring x={1430} y={640} r={460} k={lin(f, b, b + 28)} col="#ff7a5a" w={16} />
    </>,
  };
});
// 103-104 that should be the end of the answer, but the voice is not finished
const D1 = sc(103, null, (f, s0, s1) => {
  const en = c(103, 'end'), no = c(104, 'not'), sh = ramp(f, sS(103), en + 8) * (1 - ramp(f, no - 6, no + 10));
  return {
    m: 'heaven', cam: [[s0, {z: 1.0, y: 500}], [en, {z: 1.08, y: 520}], [s1 + 10, {z: 1.0, y: 440}]], sh: [[no, 14]], pc: '#ffd77a', L: [{x: 960, y: 220, r: 700, c: '#fff4d0', k: 0.35 + 0.65 * ramp(f, no - 4, no + 10)}],
    el: <><Rays x={960} y={-260} k={0.3 + ramp(f, no - 4, no + 12)} f={f} /><Clouds f={f} y={90} col="#966b34" n={8} r={110} seed={3} /><Gnd y={905} col="#5f411f" />
      <Gods xs={[240, 520, 1400, 1680]} y={920} s={0.9} f={f} t={s0 - 30} tilt={mix(0, -6, sh)} />
      <SleepV x={960} y={905} s={0.85} f={f} headless bow={false} />
      <g filter="url(#p3)">{[-1, 1].map((q) => <path key={q} d={poly([[960 + q * mix(1150, 6, sh), -700], [960 + q * 2200, -700], [960 + q * 2200, 1500], [960 + q * mix(1150, 6, sh), 1500]])} fill={q < 0 ? '#6e2228' : '#7a2a30'} />)}{[-1, 1].map((q) => [0, 1, 2, 3].map((i) => <path key={q + '-' + i} d={ribbon([[960 + q * (mix(1150, 6, sh) + 120 + i * 220), -700], [960 + q * (mix(1150, 6, sh) + 130 + i * 220), 1500]], 26, 26)} fill="#4e161c" opacity={0.6} />))}</g>
      {[0, 1, 2].map((i) => { const v = c(104, 'voice'), u = ((f - v + i * 12) % 36) / 36; return f > v - 4 ? <path key={i} d={circ(960, 420, 40 + 420 * u)} fill="none" stroke="#ffd36b" strokeWidth={14 * (1 - u) + 2} opacity={(1 - u) * ramp(f, v - 4, v + 6)} /> : null; })}
      <Glow x={960} y={420} r={220} k={0.9 * ramp(f, c(104, 'but') - 6, c(104, 'voice') + 6)} />
      <Ring x={960} y={160} r={1000} k={lin(f, no, no + 30)} w={20} />
    </>,
  };
});
// 105-107 a second cause, his name is Hayagriva, he was a demon
const D2 = sc(105, null, (f, s0, s1) => {
  const se = c(105, 'second'), nm = c(106, 'name'), ha = c(106, 'hayagriva'), de = c(107, 'demon'), k = ramp(f, ha - 6, ha + 14);
  return {
    a: 'heaven', b: 'gore', k: ramp(f, se, ha), cam: [[s0, {z: 1.0, y: 500}], [ha, {z: 1.15, y: 470}], [s1 + 10, {z: 1.4, y: 430}]], sh: [[ha, 14], [de, 18]], pc: '#ff8a4a', L: [{x: 960, y: 440, r: 620, c: '#ff8a4a', k: 0.75 + 0.2 * k}, {x: 960, y: 700, r: 900, c: '#a8d08a', k: 0.25 * k}],
    el: <><Ridge y={820} amp={120} col="#3a1a16" off={300} seed={5} /><Gnd y={905} col="#3a1614" />
      <DemonH x={960} y={mix(1130, 920, out(f, s0 - 6, nm))} s={1.22} f={f} skin={mixHex('#1c0e10', '#4a6a44', k)} cloth={mixHex('#1c0e10', '#2a1a1e', k)} cloth2={mixHex('#1c0e10', '#8a2a1e', k)} aL={[mix(20, 60, ramp(f, de - 6, de + 6)), mix(10, 70, ramp(f, de - 6, de + 6))]} aR={[mix(20, 60, ramp(f, de - 6, de + 6)), mix(10, 70, ramp(f, de - 6, de + 6))]} halo={0.5 * k} haloCol="#ff7a3a" o={ramp(f, s0 - 8, s0 + 10)} />
      {[0, 1].map((i) => <path key={i} d={circ(960, 420, 250 + i * 70)} fill="none" stroke={i ? '#ff8a4a' : '#ffd36b'} strokeWidth={14} strokeDasharray="60 26" strokeDashoffset={(i ? -3 : 3) * f} opacity={(i ? ramp(f, se - 4, se + 8) : ramp(f, s0, s0 + 10)) * (1 - ramp(f, ha - 8, ha + 6))} />)}
      <g opacity={ramp(f, ha, ha + 10)}><Tag x={960} y={745} text="Hayagriva" size={56} /></g>
      <Ring x={960} y={420} r={760} k={lin(f, de, de + 28)} col="#ff8a4a" w={18} />
    </>,
  };
});
// 108 a thousand years on the Sarasvati, one syllable
const D3 = sc(108, null, (f, s0, s1) => {
  const th = c(108, 'thousand'), ba = c(108, 'bank'), ea = c(108, 'eating'), re = c(108, 'repeating'), sy = c(108, 'syllable'), g = c(108, 'goddess'), day = (f - s0) / 26;
  const thin = ramp(f, ea - 10, sy);
  return {
    a: 'dawn', b: 'storm', k: 0.5 + 0.5 * Math.sin(day * Math.PI), cam: [[s0, {z: 1.0, y: 520}], [ba, {z: 1.05, x: 900, y: 560}], [ea, {z: 1.25, x: 860, y: 560}], [s1 + 10, {z: 1.1, x: 900, y: 500}]], pc: '#ffd77a', L: [{x: 820, y: 560, r: 460, c: '#ffcf80', k: 0.7}],
    el: <><g transform={`rotate(${day * 90} 960 860)`}><path d={circ(960, 80, 70)} fill="#ffcf6a" filter="url(#p1)" /><path d={circ(960, 1640, 60)} fill="#f4ecd0" filter="url(#p1)" /></g>
      <Hills y={760} amp={90} col="#8a6a5a" f={f} seed={3} /><River y={800} f={f} col="#6fb0c0" w={130} /><River y={840} f={f + 60} col="#8fc8d4" w={30} />
      <Gnd y={900} col="#7a5a44" /><Tree x={370} y={905} h={440} f={f} col="#6a7f4a" /><Tree x={1560} y={760} h={220} f={f} col="#7a8a50" />
      <g transform={`translate(820 925) scale(${mix(1.45, 1.22, thin)} 1.45)`}><DemonH x={0} y={0} s={1} f={f} pose="sit" aL={[24, -100]} aR={[24, -100]} skin={mixHex('#4a6a44', '#7a7a5a', thin)} /></g>
      {[0, 1, 2, 3].map((i) => <path key={i} d={ribbon(bez([690 + i * 80, 926], [680 + i * 80, 926 - 120 * thin], [720 + i * 70, 926 - 200 * thin], [700 + i * 76, 926 - 260 * thin], 10), 12, 4)} fill="#5a7a3a" opacity={thin} />)}
      {f > re && [0, 1, 2, 3].map((i) => { const u = ((f - re + i * 14) % 56) / 56; return <g key={i} opacity={Math.sin(Math.PI * u)}><path d={circ(820, 300 - 330 * u, 26 + 40 * u)} fill="none" stroke="#ffd36b" strokeWidth={9} /><path d={circ(820, 300 - 330 * u, 9)} fill="#ffd36b" /></g>; })}
      <Glow x={820} y={-40} r={260} k={0.8 * ramp(f, g - 8, g + 14)} col="#fff4d0" /><Glow x={820} y={420} r={90} k={0.4 * pulse(f, th, 6, 40)} />
    </>,
  };
});
// 109 she came, riding a lion, and offered a gift
const D4 = sc(109, null, (f, s0, s1) => {
  const ca = c(109, 'came'), li = c(109, 'lion'), gi = c(109, 'gift'), k = out(f, s0, li + 10), x = mix(1900, 1260, k), g = ramp(f, gi - 14, gi + 6);
  return {
    m: 'heaven', cam: [[s0, {z: 1.0, y: 520}], [li, {z: 1.08, x: 1080, y: 520}], [s1 + 10, {z: 1.12, x: 940, y: 520}]], sh: [[li, 12]], pc: '#ffd77a', pn: 34, L: [{x, y: 400, r: 560, c: '#fff0c0', k: 0.8}, {x: 860, y: 520, r: 240, c: '#fff4d0', k: g}],
    el: <><Hills y={800} amp={90} col="#704e25" f={f} seed={3} /><Gnd y={905} col="#5f411f" />
      <g transform={`translate(${x} ${10 * Math.sin(f / 5) * (1 - k)})`}><Goddess x={20} y={905} s={0.98} f={f} aL={[mix(40, 84, g), mix(40, 0, g)]} holdL={g > 0.5 ? null : undefined} /><g><Lion x={0} y={910} s={1.25} f={f} flip roar={pulse(f, li, 6, 40)} /></g></g>
      <DemonH x={520} y={925} s={1.15} f={f} pose="kneel" aL={[40, 100]} aR={[60, 60]} tilt={8} />
      <g opacity={g}><Glow x={840} y={540} r={90} k={0.8 * g} /><path d={circ(840, 540, 30 + 4 * Math.sin(f / 5))} fill="#fff4d0" filter="url(#glow)" /></g>
      <Glow x={x} y={350} r={60} k={0.3 * pulse(f, ca, 6, 30)} />
    </>,
  };
});
// 110-112 make me immortal; whatever is born must die
const D5 = sc(110, null, (f, s0, s1) => {
  const im = c(110, 'immortal'), re = c(111, 'refused'), bo = c(112, 'born'), di = c(112, 'die'), k = ramp(f, sS(112) - 12, sS(112) + 4), w = ramp(f, bo + 6, di + 14);
  return {
    a: 'heaven', b: 'blood', k: ramp(f, re, sS(112)) * 0.8, cam: [[s0, {z: 1.0, y: 520}], [im, {z: 1.15, x: 780, y: 480}], [re, {z: 1.15, x: 1130, y: 480}], [sS(112), {z: 1.0, y: 520}], [s1 + 10, {z: 1.15, y: 560}]], sh: [[re, 10], [di, 16]], pc: '#ffb060', L: [{x: 1240, y: 420, r: 520, c: '#fff0c0', k: 0.7 * (1 - k)}, {x: 960, y: 640, r: 560, c: '#ffd77a', k: 0.8 * k}],
    el: <><Hills y={820} amp={90} col="#5a3426" f={f} seed={3} /><Gnd y={905} col="#4a2a20" />
      <g opacity={1 - k}><DemonH x={560} y={920} s={1.2} f={f} aL={[mix(20, 140, out(f, im - 8, im + 6)), 10]} aR={[mix(20, 140, out(f, im - 8, im + 6)), 10]} halo={0.6 * pulse(f, im, 6, 40)} haloCol="#ffd36b" />
        <Goddess x={1280} y={915} s={1.08} f={f} aL={[mix(30, 76, ramp(f, re - 6, re + 6)), mix(20, 50, ramp(f, re - 6, re + 6))]} holdL={null} /></g>
      <g opacity={k}><g transform={`translate(960 905) rotate(${10 * w * Math.sin(w * 3)})`} filter="url(#p1)">
        <path d={ribbon(bez([0, 0], [-20, -160], [20, -300], [40 * w, -420 + 120 * w], 20, Math.max(0.05, 0.25 + 0.75 * out(f, sS(112) - 6, bo + 4))), 26, 14)} fill={mixHex('#6a8a3a', '#6a4a2a', w)} />
        {ramp(f, bo - 2, bo + 8) > 0.02 && Array.from({length: 9}, (_, i) => { const a = -Math.PI / 2 + (i - 4) * (0.34 + 0.3 * w), q = pop(f, bo - 4, 16) * (1 - 0.3 * w); return <path key={i} d={ribbon([[40 * w, -420 + 120 * w], [40 * w + Math.cos(a) * 170 * q, -420 + 120 * w + Math.sin(a) * 170 * q + 90 * w]], 20, 74 * (1 - 0.5 * w))} fill={mixHex(i % 2 ? '#f0a0a8' : '#e0708a', '#5a3a34', w)} />; })}
      </g>{f > di && Array.from({length: 9}, (_, i) => { const u = lin(f, di + i * 3, di + 50 + i * 3); return <path key={i} d={ell(1000 + (i - 4) * (26 + 60 * u) + 40 * Math.sin(u * 6 + i), 560 + 70 * hash(i, 7) + 330 * u * u, 22, 12)} fill="#8a5a50" opacity={1 - ramp(u, 0.8, 1)} filter="url(#p0)" />; })}</g>
    </>,
  };
});
// 113-114 only at the hands of someone with the head of a horse
const D6 = sc(113, null, (f, s0, s1) => {
  const th = c(113, 'thought'), di = c(114, 'die'), on = c(114, 'only'), so = c(114, 'someone'), hd = c(114, 'head'), ho = c(114, 'horse'), k = ramp(f, so - 6, so + 14), h = out(f, hd - 6, ho + 4);
  return {
    m: 'blood', cam: [[s0, {z: 1.2, x: 640, y: 480}], [on, {z: 1.0, x: 960, y: 500}], [ho, {z: 1.15, x: 1180, y: 440}], [s1 + 10, {z: 1.2, x: 1200, y: 430}]], sh: [[ho, 14]], pc: '#ffb060', L: [{x: 600, y: 440, r: 440, c: '#ffb060', k: 0.7}, {x: 1320, y: 400, r: 460, c: '#f3e6cc', k: 0.8 * k}],
    el: <><Ridge y={820} amp={110} col="#541d1b" off={100} seed={5} /><Gnd y={905} col="#451818" />
      <DemonH x={600} y={920} s={1.15} f={f} aR={[mix(34, 78, ramp(f, so - 8, so + 6)), mix(128, 14, ramp(f, so - 8, so + 6))]} tilt={mix(-8, 6, ramp(f, di - 10, di))} />
      {[0, 1, 2].map((i) => <path key={i} d={circ(740 + i * 110, 300 - i * 24, 14 + 14 * i)} fill="#ead6ae" opacity={ramp(f, th + i * 6, th + 10 + i * 6)} filter="url(#p0)" />)}
      <g transform={`translate(1330 440) scale(${f < so - 14 ? 0.01 : pop(f, so - 14, 16)})`}><path d={blob(Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2; return [430 * Math.cos(a) * (i % 2 ? 1 : 0.9), 370 * Math.sin(a) * (i % 2 ? 1 : 0.9)] as P; }))} fill="#ead6ae" filter="url(#p2)" />
        <g transform="translate(-30 330) scale(0.92)"><DemonH x={0} y={0} s={1} f={f} headless skin="#7a5a44" cloth="#5a3a2a" cloth2="#8a5a3a" beard={false} collar={false} aR={[mix(40, 80, k), 30]} holdR={<Sword s={1.1} />} /><HorseHead x={0} y={-455 - 260 * (1 - h)} s={1.3} f={f} o={h} /></g></g>
      <Ring x={1330} y={340} r={560} k={lin(f, ho, ho + 28)} w={16} />
    </>,
  };
});
// 115-116 a clever wish: where would such a being come from?
const D7 = sc(115, null, (f, s0, s1) => {
  const cl = c(115, 'clever'), w = c(116, 'where'), ev = c(116, 'ever');
  return {
    m: 'blood', cam: [[s0, {z: 1.3, y: 420}], [w, {z: 1.0, y: 500}], [s1 + 10, {z: 0.95, y: 500}]], pc: '#ffb060', L: [{x: 960, y: 420, r: 560, c: '#ffb060', k: 0.8}],
    el: <><Ridge y={820} amp={110} col="#541d1b" off={100 + f} seed={5} /><Gnd y={905} col="#451818" />
      {[250, 530, 1390, 1670].map((x, i) => <g key={i} opacity={ramp(f, w - 6 + i * 4, w + 8 + i * 4)}>{i % 2 ? <God i={i} x={x} y={920} s={0.85} f={f} halo={0.3} /> : <HorseBody x={x} y={920} s={0.62} f={f} />}<path d={ribbon([[x - 90, 520], [x + 90, 900]], 20, 20)} fill="#b8342a" opacity={ramp(f, ev - 8 + i * 5, ev + 6 + i * 5)} filter="url(#p0)" /><path d={ribbon([[x + 90, 520], [x - 90, 900]], 20, 20)} fill="#b8342a" opacity={ramp(f, ev - 8 + i * 5, ev + 6 + i * 5)} filter="url(#p0)" /></g>)}
      <DemonH x={960} y={925} s={1.25} f={f} tilt={-10 * ramp(f, cl - 6, cl + 6)} bend={1.6 * Math.sin(f / 3) * pulse(f, cl + 10, 6, 40)} aL={[mix(20, 40, ramp(f, w, w + 10)), mix(10, -120, ramp(f, w, w + 10))]} aR={[mix(20, 40, ramp(f, w, w + 10)), mix(10, -120, ramp(f, w, w + 10))]} />
    </>,
  };
});
// 117-119 the Goddess agreed; nothing could stop him
const D8 = sc(117, null, (f, s0, s1) => {
  const ag = c(117, 'agreed'), no = c(118, 'nothing'), su = c(119, 'suffered'), en = c(119, 'end'), k = out(f, no - 14, no + 12);
  return {
    a: 'heaven', b: 'gore', k: ramp(f, ag + 6, no), cam: [[s0, {z: 1.05, y: 460}], [no, {z: 1.0, y: 500}], [su, {z: 0.95, y: 500}], [s1 + 10, {z: 1.1, y: 480}]], sh: [[no, 18], [su, 14]], pc: '#ff7a3a', pn: 40, L: [{x: 960, y: 420, r: 700, c: '#ff8a4a', k: 0.75}, {x: 960, y: 900, r: 900, c: '#ff5a2a', k: 0.6 * k}],
    el: <><g opacity={1 - k}><Goddess x={960} y={900} s={1.05} f={f} aL={[mix(40, 100, ramp(f, ag - 6, ag + 6)), 30]} /></g>
      <g opacity={k}><Palace x={360} y={860} s={0.6} crack={ramp(f, su, su + 20)} /><Palace x={1580} y={860} s={0.6} crack={ramp(f, su, su + 20)} /></g>
      <DemonH x={960} y={mix(1500, 1010, k)} s={1.42} f={f} aL={[mix(30, 100, k), 30 + 10 * Math.sin(f / 9)]} aR={[mix(30, 96, k), 24 + 14 * Math.sin(f / 7)]} holdR={<Sword s={1.4} />} halo={0.5} haloCol="#ff5a2a" o={k} />
      <Gnd y={905} col="#3a1614" />
      <g opacity={k}><Altar x={360} y={925} s={0.55} f={f} fire={1.4} /><Altar x={1580} y={925} s={0.55} f={f} fire={1.4} /></g>
      {[180, 560, 1330, 1740].map((x, i) => { const q = ramp(f, su - 6 + i * 4, su + 14 + i * 4), sd = x < 960 ? -1 : 1; return <g key={i} opacity={ramp(f, no + 4, no + 14)}>{i % 2 ? <Sage i={i} x={x + sd * 60 * q} y={940 + 40 * q} s={0.75} f={f} bend={sd * 34 * q} tilt={sd * 12 * q} /> : <God i={i} x={x + sd * 60 * q} y={940 + 40 * q} s={0.75} f={f} bend={sd * 34 * q} halo={0.3 * (1 - q)} aL={[80, 60]} aR={[80, 60]} />}</g>; })}
      <Ring x={960} y={480} r={900} k={lin(f, en, en + 30)} col="#ff8a4a" w={14} />
    </>,
  };
});
// 120 now look again at that headless body
const E1 = sc(120, null, (f, s0, s1) => {
  const ag = c(120, 'again'), he = c(120, 'headless');
  return {
    m: 'void', cam: [[s0, {z: 0.9, y: 500}], [s1 + 10, {z: 1.55, y: 530}]], sh: [[he, 10]], pc: '#c9b8ff', L: [{x: 960, y: 470, r: 600, k: 0.8}, {x: 960, y: 420, r: 240, c: '#ff9a4a', k: 0.7 * ramp(f, he - 4, he + 8)}],
    el: <><Ridge y={810} amp={110} col="#272044" off={300} seed={2} /><Gnd y={890} col="#2f2752" /><SleepV x={960} y={900} s={1.4} f={f} headless bow={false} /><Ring x={960} y={480} r={560} k={lin(f, he, he + 28)} /><Glow x={960} y={480} r={120} k={0.4 * pulse(f, ag, 6, 24)} /></>,
  };
});
// 121-125 the pieces: laugh, curse, bow, ants, and they lock together
const E2 = sc(121, null, (f, s0, s1) => {
  const la = c(121, 'laugh'), cu = c(122, 'curse'), bo = c(123, 'bow'), an = c(123, 'ants'), di = c(124, 'disaster'), to = c(125, 'together'), th = c(125, 'thing'), j = ramp(f, to - 6, to + 18);
  const T = [la, cu, bo, an], P0: P[] = [[430, 320], [1490, 320], [430, 740], [1490, 740]], P1: P[] = [[765, 335], [1155, 335], [765, 695], [1155, 695]];
  const kid = [
    <g key="a"><g transform="translate(-10 168) scale(0.45)"><Vishnu x={0} y={0} f={f} arms4={false} tilt={-10} halo={0.6} /></g><Laugh x={-8} y={-72} t={la} f={f} r={210} n={3} col="#c8541e" /></g>,
    <g key="b"><g transform="translate(-40 166) scale(0.52)"><Lakshmi x={0} y={0} f={f} tilt={8} halo={0.3} /></g><Word p={[-10, -110]} q={[150, 60]} k={1} f={f} w={18} /></g>,
    <g key="c"><GreatBow x={40} y={150} s={0.92} f={f} hum={1} glow={0.5} /></g>,
    <g key="d"><Ant x={0} y={70} s={1.15} f={f} chew={1} /><Ant x={-60} y={140} s={0.6} f={f} walk={0.6} /><Ant x={80} y={140} s={0.6} f={f} walk={0.6} ph={2} /></g>];
  return {
    a: 'forge', b: 'dawn', k: 0.9 * ramp(f, to, th + 10), cam: [[s0, {z: 1.2, x: 520, y: 380}], [cu - 14, {z: 1.3, x: 500, y: 380}], [cu + 6, {z: 1.2, x: 1400, y: 380}], [bo - 14, {z: 1.3, x: 1420, y: 380}], [bo + 6, {z: 1.15, x: 540, y: 680}], [an - 14, {z: 1.2, x: 520, y: 680}], [an + 6, {z: 1.15, x: 1380, y: 680}], [di - 12, {z: 1.2, x: 1400, y: 680}], [di + 6, {z: 0.96, x: 960, y: 520}], [to, {z: 1.0, y: 510}], [s1 + 10, {z: 1.15, y: 510}]], sh: [[di, 16], [to + 14, 20]], pc: '#ffd36b', L: [{x: 960, y: 520, r: 700, c: '#ffcf80', k: 0.5 + 0.5 * j}],
    el: <><Hills y={900} amp={60} col="#5c2a26" f={f} seed={4} />
      {kid.map((q, i) => { if (f < T[i] - 8) return null; const x = mix(P0[i][0], P1[i][0], j), y = mix(P0[i][1], P1[i][1], j), sx = i % 2 ? -1 : 1, sy = i < 2 ? 1 : -1; const r = (1 - j) * (i % 2 ? 4 : -4) + 9 * pulse(f, di, 4, 40) * (i % 2 ? 1 : -1);
        return <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${pop(f, T[i] - 8, 14)})`}><g filter="url(#p2)"><path d={poly([[-195, -180], [195, -180], [195, 180], [-195, 180]])} fill={['#e8c48a', '#e0a0a0', '#c8b088', '#b8c090'][i]} /><path d={circ(sx * 195, 0, i % 2 ? 0.1 : 46)} fill={['#e8c48a', '#e0a0a0', '#c8b088', '#b8c090'][i]} /><path d={circ(0, sy * 180, i < 2 ? 46 : 0.1)} fill={['#e8c48a', '#e0a0a0', '#c8b088', '#b8c090'][i]} /></g>{q}</g>; })}
      <Ring x={960} y={515} r={900} k={lin(f, to + 14, to + 42)} w={22} />
      <path d={poly([[570, 150], [1350, 150], [1350, 880], [570, 880]])} fill="none" stroke="#fff4d0" strokeWidth={12} opacity={ramp(f, to + 14, to + 22)} filter="url(#glow)" />
    </>,
  };
});
// 126 an empty place on the shoulders of Vishnu, exactly where a horse's head could go
const E3 = sc(126, null, (f, s0, s1) => {
  const em = c(126, 'empty'), sh = c(126, 'shoulders'), ex = c(126, 'exactly'), ho = c(126, 'horse'), g = ramp(f, ex - 8, ho + 6);
  return {
    m: 'void', cam: [[s0, {z: 1.1, y: 560}], [em, {z: 1.3, y: 520}], [ho, {z: 1.15, y: 430}], [s1 + 10, {z: 1.3, y: 430}]], sh: [[ho, 14]], pc: '#ffd77a', L: [{x: 960, y: 420, r: 560, c: '#ffe9c0', k: 0.5 + 0.5 * g}],
    el: <><Ridge y={810} amp={110} col="#272044" off={300} seed={2} /><Gnd y={890} col="#2f2752" /><SleepV x={960} y={900} s={1.4} f={f} headless bow={false} stub={1 - g} />
      <path d={ell(960, 500, 90 + 8 * Math.sin(f / 8), 26)} fill="none" stroke="#ffd36b" strokeWidth={7} strokeDasharray="22 16" strokeDashoffset={f} opacity={ramp(f, em - 6, em + 6)} />
      {[-1, 1].map((q) => <Glow key={q} x={960 + q * 116} y={520} r={60} k={0.5 * pulse(f, sh, 6, 40)} />)}
      <g opacity={0.25 + 0.3 * pulse(f, ho, 6, 60)} transform={`translate(0 ${-26 * (1 - g)})`}>{g > 0.02 && <HorseHead x={960} y={519} s={1.43} f={f} o={g} />}</g>
      <g style={{mixBlendMode: 'screen'}} opacity={0.55 * g}><HorseHead x={960} y={519} s={1.43} f={f} col="#ffd36b" mane="#ffb040" /></g>
      <Ring x={960} y={400} r={620} k={lin(f, ho, ho + 28)} w={16} />
    </>,
  };
});
export const VH3: SceneDef[] = [G8, G9, G10, G11, G12, L1, L2, L3, L4, L5, L6, L7, L8, L9, L10, L11, L12, D1, D2, D3, D4, D5, D6, D7, D8, E1, E2, E3];
void Brahma; void Shiva; void Seat; void Flash; void Halo; void Shatter; void clamp; void V;
