/** Vishnu loses his head, part 1: hook, questions, the version people know, the tired god, the sacrifice (sentences 1-33) */
import React from 'react';
import {sc, Gnd, Glow, pulse} from './vhelp';
import {cue as c, sS} from '../lib/time';
import {ramp, out, pop, mix, lin, hash} from '../lib/anim';
import {SleepV, VHead, HorseHead, HGod, GreatBow, Lakshmi, Vishnu, Shiva, Brahma, God, Seat, Sea, Laugh, AntLine, DemonH, Flash, V, mixHex} from '../kit/vhkit';
import {Altar, Peaks, Army, Road} from '../kit/bhkit';
import {Manuscript, Ring, Clouds, Hills, Palace, Tag, Moon, Sword, Lamp, Tree} from '../kit/props';
import {Ridge, Dust} from './bh';
import {poly, circ, ell, ribbon, bez, P, line} from '../kit/geo';
import {SceneDef} from './common';

/** gods that rise into place one after another */
export const Gods: React.FC<{xs: number[]; y: number; s?: number; f: number; t: number; gap?: number; tilt?: number; dim?: number; aL?: [number, number]; aR?: [number, number]; halo?: number; bend?: number}> = ({xs, y, s = 0.6, f, t, gap = 4, tilt = 0, dim = 0, aL, aR, halo = 0.4, bend = 0}) => (
  <g>{xs.map((x, i) => {
    const k = out(f, t + i * gap, t + i * gap + 14);
    return k <= 0.01 ? null : <God key={i} i={i} x={x} y={y + 90 * (1 - k)} s={s} f={f + i * 17} o={k * (1 - dim)} halo={halo} tilt={tilt * (x < 960 ? 1 : -1)} bend={bend * (x < 960 ? 1 : -1)} aL={aL ?? [12 + 4 * Math.sin(f / 30 + i), 10]} aR={aR ?? [12 + 4 * Math.cos(f / 33 + i), 10]} />;
  })}</g>
);

// 1-2 the bowstring snaps
const H1 = sc(1, null, (f, s0) => {
  const t = c(1, 'snaps'), g = c(1, 'gone'), to = c(2, 'torn'), sl = c(2, 'slept');
  const u = lin(f, t, t + 46), fly = f > t;
  return {
    m: 'void', cam: [[s0, {z: 1.35, y: 480}], [t, {z: 1.5, y: 470}], [t + 14, {z: 0.95, y: 420}], [to, {z: 1.05, y: 470}], [sS(3), {z: 1.35, y: 560}]], sh: [[t, 24], [to, 12]], pc: '#c9b8ff',
    L: [{x: 960, y: 420, r: 620, k: 0.7}, {x: 960, y: 380, r: 420, c: '#ff9a4a', k: 0.8 * pulse(f, t, 3, 60)}],
    front: <Flash f={f} t={t} k={0.85} />,
    el: <>
      <Ridge y={820} amp={120} col="#272044" off={300} seed={2} />
      <Gnd y={900} col="#2f2752" />
      <SleepV x={960} y={900} s={1.5} f={f} headless={fly} k={1 - out(f, t, t + 5)} t={Math.max(0, f - t) / 30} rise={fly ? 760 * out(f, t, t + 40) : 0} bow={f < t + 44} hum={ramp(f, s0, t)} glow={0.4 * ramp(f, s0, t)} />
      {fly && u < 1 && <VHead x={960 + 760 * u} y={372 - 520 * out(u, 0, 1) + 240 * u * u} s={1.5 * (1 - 0.65 * u)} r={420 * u} f={f} halo={0.5 * (1 - u)} />}
      {f > to - 14 && (() => { const q = lin(f, to - 14, to + 4), b = lin(f, to + 4, to + 22); return <GreatBow x={mix(1500, 1420, q)} y={mix(-300, 830, q * q) - 70 * Math.sin(Math.PI * b)} s={1.35} r={mix(260, 98, q) - 12 * Math.sin(Math.PI * b)} k={0} t={3} f={f} />; })()}
      <Ring x={960} y={440} r={900} k={lin(f, t, t + 26)} col="#fff0c0" w={26} />
      <Ring x={960} y={440} r={420} k={lin(f, to, to + 24)} col="#c9b8ff" w={16} />
      <Glow x={960} y={440} r={120} k={0.5 * pulse(f, g, 6, 50) + 0.35 * pulse(f, sl, 6, 40)} col="#ff9a4a" />
    </>,
  };
});
// 3 the earth shakes
const H2 = sc(3, null, (f, s0, s1) => {
  const t = c(3, 'shakes'), k = out(f, t, t + 10);
  return {
    m: 'forge', cam: [[s0, {z: 1.05}], [s1 + 10, {z: 1.18, y: 560}]], sh: [[t, 30], [t + 16, 18]], pc: '#ff8a2a', L: [{x: 960, y: 900, r: 700, c: '#ff6a2a', k: 0.4 + 0.5 * k}],
    el: <>
      <Peaks y={860} col="#6e3428" h={520} seed={3} />
      <g transform={`rotate(${-7 * k} 420 900) translate(0 ${26 * k})`}><Palace x={420} y={880} s={0.72} crack={k} /></g>
      <g transform={`rotate(${8 * k} 1480 900) translate(0 ${34 * k})`}><Palace x={1480} y={880} s={0.72} crack={k} /></g>
      <Gnd y={880} col="#4a2024" />
      <path d={poly([[960 - 8 - 60 * k, 1300], [920, 1020], [975, 950], [955, 880], [965 + 26 * k, 880], [1000, 950], [955 + 30 * k, 1020], [1030 + 90 * k, 1300]])} fill="#ff8a2a" opacity={k} filter="url(#glow)" />
      {Array.from({length: 14}, (_, i) => { const q = lin(f, t + hash(i, 1) * 12, t + 44); return q > 0 ? <path key={i} d={circ(200 + 1520 * hash(i, 2), 880 - 380 * hash(i, 3) * Math.sin(Math.PI * q), 8 + 16 * hash(i, 4))} fill="#7e3f2a" filter="url(#p0)" /> : null; })}
    </>,
  };
});
// 4 the sea climbs
const H3 = sc(4, null, (f, s0, s1) => {
  const cl = c(4, 'climbs'), sh = c(4, 'shores'), k = ramp(f, s0, sh + 14);
  return {
    m: 'storm', cam: [[s0, {z: 1.02}], [s1 + 10, {z: 1.12, y: 500}]], sh: [[sh, 12]], pc: '#d8ecff', L: [{x: 960, y: 240, r: 700, k: 0.6}],
    el: <>
      <Clouds f={f} y={150} col="#335266" n={9} r={130} seed={4} />
      <Sea y={mix(760, 420, k)} f={f} col="#2f6a80" amp={90} seed={1} />
      <g transform={`translate(0 ${mix(0, 40, k)})`}><Palace x={1430} y={830} s={0.6} /><Tree x={1150} y={850} h={240} f={f * 4} /><Tree x={1720} y={850} h={280} f={f * 4 + 50} /></g>
      <path d={poly([[700, 1300], [980, 860], [1200, 830], [2900, 820], [2900, 1300]])} fill="#a8804a" filter="url(#p1)" />
      <Sea y={mix(900, 560, k)} f={f} col="#3f8298" amp={120} sp={1.5} seed={2} />
      <Sea y={mix(1040, 760, k)} f={f} col="#25566c" amp={90} sp={2} seed={5} />
      <Glow x={1300} y={620} r={90} k={pulse(f, cl, 5, 30) * 0.4} col="#d8ecff" />
    </>,
  };
});
// 5 the sun drops
const H4 = sc(5, null, (f, s0, s1) => {
  const d = c(5, 'drops'), sk = c(5, 'sky'), u = lin(f, d, sk + 10), y = mix(270, 930, u * u), dk = ramp(f, sk - 6, sk + 20);
  return {
    a: 'dawn', b: 'dark', k: dk, cam: [[s0, {z: 1.0}], [d, {z: 1.05, y: 480}], [s1 + 10, {z: 1.1, y: 580}]], sh: [[sk + 8, 16]], pc: '#ffd36b', L: [{x: 960, y, r: 560, c: '#ffb43a', k: 0.8 * (1 - 0.3 * dk)}, {x: 960, y: 420, r: 800, c: '#8a78b0', k: 0.6 * dk}],
    el: <>
      <g opacity={0.9}><path d={ribbon([[960, 200], [960, y]], 30, 170)} fill="#ffcf80" opacity={0.35 * u * (1 - dk)} /></g>
      <Glow x={960} y={y} r={230} k={0.7 * (1 - dk * 0.7)} col="#ff9a3a" />
      <path d={circ(960, y, 130)} fill={mixHex('#ffd36b', '#c84a1e', u)} filter="url(#p2)" />
      <path d={ell(960, y, 180, 180)} fill="none" stroke="#ffd36b" strokeWidth={8} strokeDasharray="30 26" strokeDashoffset={f} opacity={0.8 * (1 - dk)} />
      <Hills y={860} amp={120} col={mixHex('#c88a60', '#2e2634', dk)} f={f} seed={1} />
      <Hills y={940} amp={70} col={mixHex('#a86a4a', '#251e2c', dk)} f={f} seed={3} />
    </>,
  };
});
// 6 the darkness lifts: headless, exactly where they left him
const H5 = sc(6, null, (f, s0, s1) => {
  const li = c(6, 'lifts'), go = c(6, 'gods'), pr = c(6, 'preserver'), sit = c(6, 'sitting'), ex = c(6, 'exactly'), no = c(6, 'nothing'), ne = c(6, 'neck');
  const k = ramp(f, li - 10, li + 24);
  return {
    a: 'dark', b: 'void', k, cam: [[s0, {z: 0.95, y: 520}], [pr, {z: 1.0, y: 520}], [ex, {z: 1.25, y: 560}], [no, {z: 1.4, y: 520}], [ne + 6, {z: 1.95, y: 480}], [s1 + 10, {z: 2.0, y: 480}]], sh: [[no, 10]], pc: '#c9b8ff',
    L: [{x: 960, y: 470, r: 640, k: 0.6 + 0.25 * k}, {x: 960, y: 470, r: 260, c: '#ff9a4a', k: 0.7 * ramp(f, no - 4, ne)}],
    el: <>
      <Ridge y={800} amp={110} col="#272044" off={300} seed={2} />
      <Gnd y={880} col="#2f2752" />
      <Gods xs={[180, 420, 1500, 1740]} y={880} s={0.62} f={f} t={go - 4} gap={7} tilt={10} />
      <g opacity={0.25 + 0.75 * ramp(f, pr - 10, sit)}><SleepV x={960} y={900} s={1.35} f={f} headless bow={false} stub={ramp(f, no - 10, no + 6)} /></g>
      <path d={circ(960, 420, 84)} fill="none" stroke="#c9b8ff" strokeWidth={5} strokeDasharray="18 16" strokeDashoffset={-f} opacity={0.9 * ramp(f, no - 4, no + 10)} />
      <Ring x={960} y={510} r={520} k={lin(f, no, no + 30)} col="#ffd36b" w={14} />
    </>,
  };
});
// 7 the source
const H6 = sc(7, null, (f, s0, s1) => {
  const de = c(7, 'devi'), pu = c(7, 'purana'), fi = c(7, 'first');
  return {
    m: 'dawn', cam: [[s0, {z: 1.0, y: 520}], [fi, {z: 1.15, y: 540}], [s1 + 10, {z: 1.3, y: 540}]], pc: '#fff0c0', L: [{x: 960, y: 560, r: 560, c: '#fff0c0', k: 0.4 + 0.5 * ramp(f, de, pu)}],
    el: <>
      {Array.from({length: 12}, (_, i) => { const k = pop(f, s0 - 6 + i * 4, 14); return f < s0 - 6 + i * 4 ? null : <g key={i} opacity={i ? 0.55 : 1}><Manuscript x={960 + (i % 2 ? 1 : -1) * (i ? 330 + 70 * (i % 3) : 0)} y={i ? 880 - 58 * i : 560} s={(i ? 0.7 : 1.5) * k} glow={i ? 0 : 0.8} /></g>; })}
      <g opacity={ramp(f, de - 4, de + 10)}><Tag x={960} y={730} text="Devi Bhagavata Purana" size={44} /></g>
      <g opacity={ramp(f, fi - 4, fi + 8)} transform={`translate(960 330) scale(${f < fi - 4 ? 0.01 : pop(f, fi - 4, 14)})`}><Tag x={0} y={0} text="Book 1, Chapter 5" size={46} /></g>
      <Ring x={960} y={560} r={640} k={lin(f, fi, fi + 28)} />
    </>,
  };
});
// 8 so who could do that to Vishnu?
const Q1 = sc(8, null, (f, s0, s1) => {
  const w = c(8, 'who'), v = c(8, 'vishnu'), k = out(f, w, w + 24);
  return {
    m: 'blood', cam: [[s0, {z: 1.0}], [s1 + 10, {z: 1.18, y: 500}]], sh: [[v, 8]], pc: '#ff8a4a', L: [{x: 960, y: 420, r: 480, c: '#ffd77a', k: 0.7}, {x: 960, y: 800, r: 900, c: '#ff5a2a', k: 0.4}],
    el: <>
      {[[330, 1.75, 0], [1590, 1.75, 1], [960, 2.2, 2]].map(([x, s, i]) => <g key={i} opacity={0.75 * k} transform={`translate(${(x < 960 ? -1 : x > 960 ? 1 : 0) * 160 * (1 - k)} ${i === 2 ? 120 * (1 - k) : 0})`}><DemonH x={x} y={1080} s={s} f={f + i * 20} skin="#4a1614" cloth="#4a1614" cloth2="#4a1614" beard={false} collar={false} aL={[70 + 8 * Math.sin(f / 12), 60]} aR={[70 + 8 * Math.sin(f / 13), 60]} /></g>)}
      <Gnd y={910} col="#371314" />
      <Vishnu x={960} y={920} s={0.95} f={f} halo={0.9} />
      <Ring x={960} y={420} r={420} k={lin(f, v, v + 26)} />
    </>,
  };
});
// 9 a single laugh
const Q2 = sc(9, null, (f, s0, s1) => {
  const be = c(9, 'begin'), si = c(9, 'single'), l = c(9, 'laugh');
  return {
    m: 'heaven', cam: [[s0, {z: 1.05, x: 1000}], [l, {z: 1.3, x: 820, y: 460}], [s1 + 10, {z: 1.4, x: 800, y: 440}]], pc: '#ffd77a', L: [{x: 760, y: 420, r: 460, k: 0.5 + 0.5 * pulse(f, l, 6, 50)}],
    el: <>
      <Hills y={820} amp={90} col="#704e25" f={f} seed={2} />
      <Gnd y={910} col="#5f411f" />
      <Vishnu x={760} y={920} f={f} tilt={-9 * ramp(f, l - 8, l)} bend={-3 * ramp(f, l - 8, l) + 1.4 * Math.sin(f / 2.4) * pulse(f, l + 6, 6, 40)} aL={[14, 12]} />
      <g opacity={ramp(f, be - 6, be + 12)}><Lakshmi x={1200} y={920} f={f} tilt={-6 * ramp(f, l, l + 14)} /></g>
      <Laugh x={760} y={392} t={l - 2} f={f} r={640} n={5} />
      <Glow x={760} y={392} r={90} k={0.6 * pulse(f, si, 5, 24)} />
    </>,
  };
});
// 10 the gods sent the killers
const Q3 = sc(10, null, (f, s0, s1) => {
  const go = c(10, 'gods'), se = c(10, 'send'), ki = c(10, 'killers');
  return {
    m: 'storm', cam: [[s0, {z: 1.0, y: 500}], [se, {z: 1.1, y: 620}], [ki + 4, {z: 1.75, y: 820, x: 1000}], [s1 + 10, {z: 1.85, y: 820, x: 1040}]], pc: '#d8ecff', L: [{x: 960, y: 380, r: 700, k: 0.6}, {x: 1000, y: 860, r: 420, c: '#ffcf80', k: 0.8 * ramp(f, se, ki)}],
    el: <>
      <Clouds f={f} y={760} col="#2a4658" n={9} r={120} seed={6} />
      <Gods xs={[430, 690, 960, 1230, 1490]} y={820} s={0.95} f={f} t={s0 - 16} gap={3} aR={[mix(12, 70, out(f, se - 4, se + 10)), 0]} />
      <Gnd y={820} col="#4a5a5a" />
      <g opacity={ramp(f, se, se + 14)}><AntLine x0={400} x1={1700} y={900} n={11} s={0.55} f={f} speed={2.4} /></g>
    </>,
  };
});
// 11 the head belonged to a horse
const Q4 = sc(11, null, (f, s0, s1) => {
  const he = c(11, 'head'), gv = c(11, 'gave'), ho = c(11, 'horse'), d = ramp(f, he, ho + 2);
  return {
    m: 'void', cam: [[s0, {z: 1.0, y: 540}], [gv, {z: 1.15, y: 500}], [ho, {z: 1.4, y: 470}], [s1 + 10, {z: 1.55, y: 450}]], sh: [[ho, 16]], pc: '#c9b8ff',
    L: [{x: 960, y: 420, r: 560, k: 0.7}, {x: 960, y: 360, r: 420, c: '#ffd77a', k: ramp(f, ho - 4, ho + 6)}], front: <Flash f={f} t={ho} k={0.5} />,
    el: <>
      <Ridge y={820} amp={120} col="#272044" off={500} seed={2} />
      <Gnd y={900} col="#2f2752" />
      <SleepV x={960} y={900} s={1.4} f={f} headless bow={false} horse={0} />
      <g opacity={ramp(f, he - 4, he + 12)}>
        <HorseHead x={960} y={mix(130, 519, d)} s={1.43} r={12 * (1 - d) * Math.sin(f / 12)} f={f} halo={0.3 + 0.6 * d} col={mixHex('#3a3060', V.white, ramp(f, gv, ho))} mane={mixHex('#272044', V.mane, ramp(f, gv, ho))} eye={ramp(f, ho, ho + 8)} />
      </g>
      <Ring x={960} y={420} r={800} k={lin(f, ho, ho + 28)} w={18} />
    </>,
  };
});
// 12-13 Hayagriva, white as the moon
const F1 = sc(12, null, (f, s0, s1) => {
  const ha = c(13, 'hayagriva'), wh = c(13, 'white'), mo = c(13, 'moon'), lo = c(13, 'lord'), kn = c(13, 'knowledge');
  return {
    m: 'void', cam: [[s0, {z: 1.0, y: 540}], [ha, {z: 1.05, y: 500}], [mo, {z: 1.3, y: 420}], [lo, {z: 1.05, y: 520}], [s1 + 10, {z: 1.0, y: 520}]], pc: '#f4ecd0', pn: 34, L: [{x: 960, y: 380, r: 640, c: '#e8e2ff', k: 0.7}],
    el: <>
      <g opacity={ramp(f, wh - 10, mo + 4)}><Glow x={960} y={360} r={330} k={0.5} col="#e8e2ff" /><path d={circ(960, 360, 290)} fill="#f4ecd8" filter="url(#p2)" /><path d={circ(860, 290, 44)} fill="#e2d8c4" /><path d={circ(1080, 450, 32)} fill="#e2d8c4" /><path d={circ(1090, 250, 22)} fill="#e2d8c4" /></g>
      <Clouds f={f} y={900} col="#3a3060" n={9} r={120} seed={2} />
      <HGod x={960} y={930} s={1.02} f={f} halo={0.8 * (1 - ramp(f, wh, mo))} o={0.3 + 0.7 * ramp(f, s0, ha)} />
      {[0, 1, 2, 3, 4, 5].map((i) => { const k = out(f, lo + i * 5, lo + 22 + i * 5), a = -2.75 + i * 0.47 + f / 900; return k > 0.01 ? <Manuscript key={i} x={960 + 680 * Math.cos(a) * k} y={620 + 420 * Math.sin(a) * k} s={0.52} o={k} glow={0.7} r={8 * Math.sin(f / 40 + i)} /> : null; })}
      <Clouds f={f} y={1010} col="#302852" n={9} r={110} seed={8} dir={-1} />
      <Ring x={960} y={420} r={700} k={lin(f, ha, ha + 30)} col="#e8e2ff" w={16} /><Ring x={960} y={420} r={700} k={lin(f, kn, kn + 30)} w={12} />
    </>,
  };
});
// 14 two demons steal the Vedas; he brings them back
const F2a = sc(14, null, (f, s0, s1) => {
  const tw = c(14, 'two'), st = c(14, 'steal'), ve = c(14, 'vedas'), dive = ramp(f, st, ve + 26);
  return {
    m: 'storm', cam: [[s0, {z: 1.0, y: 480}], [st, {z: 1.08, y: 520}], [s1 + 10, {z: 1.12, y: 620}]], pc: '#bfe4ff', L: [{x: 960, y: 420, r: 620, k: 0.6}, {x: 960, y: 480 + 360 * dive, r: 340, c: '#ffd36b', k: 0.8}],
    el: <>
      <Clouds f={f} y={170} col="#335266" n={8} r={120} seed={4} />
      <Sea y={690} f={f} col="#2f6a80" amp={46} seed={1} />
      {[-1, 1].map((q) => { const k = out(f, tw + (q > 0 ? 6 : 0), tw + 20); return <DemonH key={q} x={960 + q * mix(700, 250, k)} y={920 + 260 * dive} s={0.9} f={f} flip={q > 0} skin={q > 0 ? '#5a3a5a' : '#4a6a44'} aR={[70, 26]} aL={[24, 14]} o={k} />; })}
      {[0, 1, 2, 3].map((i) => <Manuscript key={i} x={960 + (i % 2 ? 26 : -20)} y={(i * 44) + mix(330, 430, ramp(f, st - 6, st + 8)) + 340 * dive} s={0.62} glow={0.6} r={(i % 2 ? 4 : -4)} />)}
      <Sea y={800} f={f} col="#25566c" amp={50} sp={1.4} seed={3} o={0.92} />
      <Sea y={900} f={f} col="#1f4a5e" amp={40} sp={1.8} seed={7} />
    </>,
  };
});
const F2b = sc(14, 'vishnu', (f, s0, s1) => {
  const fo = c(14, 'form'), ho = c(14, 'horse'), br = c(14, 'bring'), ba = c(14, 'back'), k = ramp(f, fo, ho + 8), up = ramp(f, br - 6, ba + 20);
  return {
    a: 'storm', b: 'dawn', k: 0.75 * up, cam: [[s0, {z: 1.0, y: 520}], [ho, {z: 1.2, y: 430}], [br, {z: 1.05, y: 500}], [s1 + 10, {z: 1.0, y: 500}]], sh: [[ho, 10]], pc: '#ffe9a8', L: [{x: 960, y: 400, r: 600, c: '#ffd77a', k: 0.4 + 0.6 * k}],
    el: <>
      <Sea y={720} f={f} col="#3f8298" amp={46} seed={1} />
      {k < 0.98 && <Vishnu x={960} y={940 - 60 * up} s={0.98} f={f} o={1 - k} />}
      <HGod x={960} y={940 - 60 * up} s={0.98} f={f} o={k} body={mixHex(V.blue, V.white, k)} aL={[mix(12, 120, up), 20]} aR={[mix(12, 120, up), 20]} />
      {[0, 1, 2, 3].map((i) => { const a = -2.5 + i * 0.62; return <Manuscript key={i} x={960 + 520 * Math.cos(a) * up} y={mix(980, 560 + 420 * Math.sin(a), up)} s={0.6} o={ramp(f, br - 8, br + 6)} glow={0.9} r={6 * Math.sin(f / 30 + i)} />; })}
      <Sea y={860} f={f} col="#2f6a80" amp={44} sp={1.4} seed={3} />
      <Ring x={960} y={420} r={700} k={lin(f, ho, ho + 28)} w={16} />
    </>,
  };
});
// 15 the Mahabharata tells it too
const F3 = sc(15, null, (f, s0, s1) => {
  const m = c(15, 'mahabharata');
  return {
    m: 'heaven', cam: [[s0, {z: 1.05, y: 540}], [s1 + 10, {z: 1.2, y: 540}]], pc: '#ffd77a', L: [{x: 960, y: 560, r: 600, k: 0.8}],
    el: <>
      <Army y={880} f={f} k={ramp(f, s0, m + 24)} n={13} s={0.55} col="#8a5a34" />
      <Gnd y={890} col="#5f411f" />
      <Manuscript x={960} y={560} s={1.7 * (f < s0 - 8 ? 0.01 : pop(f, s0 - 8, 18))} glow={0.9} />
      <g opacity={ramp(f, m, m + 10)}><Tag x={960} y={745} text="Mahabharata" size={46} /></g>
    </>,
  };
});
// 16 it never explains the horse, or his own head
const F4 = sc(16, null, (f, s0, s1) => {
  const nv = c(16, 'never'), ho = c(16, 'horse'), wh = c(16, 'happened'), hd = c(16, 'head');
  const card = (x: number, t: number, kid: React.ReactNode, dash: number) => f < t - 8 ? null : (
    <g transform={`translate(${x} 500) scale(${pop(f, t - 8, 14)}) rotate(${x < 960 ? -3 : 3})`}>
      <g filter="url(#p2)"><path d={poly([[-250, -290], [250, -284], [244, 290], [-254, 284]])} fill="#ead6ae" /></g>
      <path d={poly([[-226, -264], [226, -260], [220, 264], [-230, 260]])} fill="none" stroke="#b8622e" strokeWidth={4} strokeDasharray={dash ? '16 14' : undefined} strokeDashoffset={f} />{kid}
    </g>);
  return {
    m: 'forge', cam: [[s0, {z: 1.0, y: 510}], [ho, {z: 1.08, x: 860, y: 500}], [hd, {z: 1.12, x: 1080, y: 500}], [s1 + 10, {z: 1.2, x: 1120, y: 490}]], sh: [[hd, 8]], pc: '#ffb060', L: [{x: 620, y: 500, r: 440, k: 0.6}, {x: 1300, y: 500, r: 440, k: 0.7 * ramp(f, wh, hd)}],
    el: <>
      <Hills y={900} amp={70} col="#5c2a26" f={f} seed={4} />
      {card(620, s0, <HorseHead x={-30} y={210} s={1.9} f={f} />, 0)}
      {card(1300, wh, <g opacity={ramp(f, wh, hd)}><VHead x={0} y={110} s={1.75} f={f} col="#cdb68c" o={0.35} /><path d={circ(0, 100, 118)} fill="none" stroke="#8a3a22" strokeWidth={9} strokeDasharray="26 20" strokeDashoffset={-f} /></g>, 1)}
      <Ring x={1300} y={500} r={520} k={lin(f, hd, hd + 26)} col="#ffb060" />
    </>,
  };
});
// 17 the Devi Bhagavata does
const F5 = sc(17, null, (f, s0, s1) => {
  const d = c(17, 'devi'), o2 = ramp(f, d, s1 + 4);
  return {
    m: 'dawn', cam: [[s0, {z: 1.2, y: 560}], [s1 + 10, {z: 1.7, y: 540}]], pc: '#fff0c0', L: [{x: 960, y: 560, r: 640, c: '#fff0c0', k: 0.9}],
    el: <><Manuscript x={960} y={560} s={1.7} glow={0.6 + 0.4 * o2} label="Devi Bhagavata Purana" />
      {Array.from({length: 10}, (_, i) => <path key={i} d={ribbon([[960, 540], [960 + 900 * Math.cos(-0.3 - i * 0.28 + f / 400), 540 + 700 * Math.sin(-0.3 - i * 0.28 + f / 400)]], 6, 60)} fill="#fff4d0" opacity={0.28 * o2} />)}
      <Ring x={960} y={560} r={700} k={lin(f, d, d + 28)} /></>,
  };
});
// 18 a god who is simply tired
const T1 = sc(18, null, (f, s0, s1) => {
  const go = c(18, 'god'), ti = c(18, 'tired'), k = ramp(f, ti - 24, ti + 12), x = mix(700, 960, lin(f, s0, s1));
  return {
    m: 'storm', cam: [[s0, {z: 1.0, x: 900, y: 520}], [ti, {z: 1.2, y: 520}], [s1 + 10, {z: 1.3, y: 520}]], pc: '#d8ecff', L: [{x, y: 420, r: 460, c: '#ffd77a', k: 0.7 - 0.3 * k}, {x: 960, y: 200, r: 900, k: 0.4}],
    el: <>
      <Ridge y={800} amp={130} col="#2a4658" off={f * 1.5} seed={2} />
      <Gnd y={900} col="#2a4252" />
      {[300, 1420, 1650, 520].map((q, i) => <g key={i} transform={`translate(${q} 920) rotate(${[24, -30, 12, -14][i]})`} filter="url(#p1)"><path d={ribbon([[0, 30], [0, -210]], 10, 8)} fill="#6b4a2a" /><path d={poly([[-16, -210], [0, -280], [16, -210]])} fill="#aab4bc" /></g>)}
      <g opacity={0.3 + 0.7 * ramp(f, s0, go)}>
        <Vishnu x={x} y={915 + 5 * Math.abs(Math.sin(f / 9))} s={1} f={f} bend={14 * k + 1.5 * Math.sin(f / 14)} tilt={16 * k} halo={0.9 - 0.45 * k} aL={[6, 4]} aR={[20, -14]} arms4={false} holdR={<GreatBow x={0} y={150} s={1} r={0} f={f} side={1} />} />
      </g>
      <Dust x={x - 60} y={915} f={f} k={0.7} col="#5e7a8a" />
    </>,
  };
});
// 19 ten thousand years of war
const T2 = sc(19, null, (f, s0, s1) => {
  const fi = c(19, 'fighting'), te = c(19, 'ten'), ye = c(19, 'years'), a = (f - s0) / 9;
  return {
    m: 'blood', cam: [[s0, {z: 1.05, y: 520}], [s1 + 10, {z: 1.18, y: 500}]], sh: [[fi, 10], [te, 12]], pc: '#ff8a4a', pn: 34, L: [{x: 960, y: 420, r: 620, c: '#ffb060', k: 0.7}],
    el: <>
      {[0, 1].map((i) => { const q = a * 0.55 + i * Math.PI, xx = 960 + 860 * Math.cos(q), yy = 760 + 620 * Math.sin(q); return <g key={i}>{i ? <Moon x={xx} y={yy} r={60} /> : <><Glow x={xx} y={yy} r={150} k={0.6} col="#ff9a3a" /><path d={circ(xx, yy, 74)} fill="#ffcf6a" filter="url(#p1)" /></>}</g>; })}
      <Ridge y={800} amp={90} col="#541d1b" off={200} seed={3} />
      <Gnd y={900} col="#451818" />
      {[0, 1, 2, 3, 4, 5].map((i) => { const cy = ((f + i * 14) % 84) / 84, sd = i % 2 ? 1 : -1; return <DemonH key={i} x={960 + sd * mix(900, 280, ramp(cy, 0, 0.55))} y={910 + 420 * ramp(cy, 0.6, 1)} s={0.72} f={f} flip={sd > 0} aR={[mix(40, 110, ramp(cy, 0.3, 0.6)), 20]} holdR={<Sword s={1.1} />} bend={-30 * ramp(cy, 0.6, 1)} skin={['#4a6a44', '#5a3a5a', '#6a3a2a'][i % 3]} />; })}
      <Vishnu x={960} y={920} f={f} aR={[mix(60, 130, 0.5 + 0.5 * Math.sin(f / 6)), 10]} aL={[mix(60, 120, 0.5 + 0.5 * Math.cos(f / 6)), 10]} holdR={<Sword s={1.4} />} />
      <Ring x={960} y={560} r={760} k={lin(f, te, te + 26)} col="#ffb060" w={16} /><Ring x={960} y={560} r={760} k={lin(f, ye, ye + 26)} col="#ffb060" w={12} />
    </>,
  };
});
// 20 he does not go home
const T3 = sc(20, null, (f, s0, s1) => {
  const en = c(20, 'ends'), no = c(20, 'not'), ho = c(20, 'home');
  return {
    m: 'heaven', cam: [[s0, {z: 1.05, y: 520}], [ho, {z: 0.98, y: 500}], [s1 + 10, {z: 1.08, x: 860, y: 540}]], pc: '#ffd77a', L: [{x: 1450, y: 300, r: 420, k: 0.9 * (1 - 0.7 * ramp(f, no, ho + 20))}, {x: 700, y: 560, r: 420, k: 0.5}],
    el: <>
      <Clouds f={f} y={420} col="#835c2c" n={9} r={90} seed={3} o={0.9} />
      <g opacity={1 - 0.65 * ramp(f, no, ho + 20)}><Palace x={1450} y={360} s={0.55} /></g>
      <path d={ribbon(bez([1450, 390], [1300, 560], [1100, 640], [860, 900], 24), 30, 170)} fill="#a07637" filter="url(#p1)" opacity={1 - 0.6 * ramp(f, no, ho + 20)} />
      <Hills y={860} amp={60} col="#5f411f" f={f} seed={2} />
      <Gnd y={910} col="#4e351a" />
      <Vishnu x={mix(760, 640, ramp(f, no, s1))} y={920} s={0.95} f={f} flip={f > no} bend={10} tilt={12} arms4={false} halo={0.6} aR={[20, -14]} holdR={<GreatBow x={0} y={150} f={f} side={1} />} o={ramp(f, s0 - 10, en)} />
    </>,
  };
});
// 21 sits, crosses his legs, stands the bow upright
const T4 = sc(21, null, (f, s0, s1) => {
  const si = c(21, 'sits'), ba = c(21, 'bare'), cr = c(21, 'crosses'), st = c(21, 'stands'), up = c(21, 'upright'), k = ramp(f, si - 4, ba), b = out(f, st, up + 4);
  return {
    m: 'storm', cam: [[s0, {z: 1.0, y: 520}], [cr, {z: 1.15, y: 640}], [st, {z: 1.15, y: 560}], [s1 + 10, {z: 1.3, y: 580}]], sh: [[up + 2, 10]], pc: '#d8ecff', L: [{x: 960, y: 480, r: 560, k: 0.6}, {x: 960, y: 700, r: 360, c: '#ffcf80', k: 0.6 * b}],
    el: <>
      <Ridge y={800} amp={130} col="#2a4658" off={700} seed={2} />
      <Gnd y={890} col="#2a4252" />
      {k < 0.99 && <Vishnu x={960} y={mix(900, 1000, k)} s={1.25} f={f} arms4={false} o={1 - ramp(k, 0.4, 0.9)} halo={0.5} bend={8} />}
      <g opacity={ramp(k, 0.4, 0.9)} transform={`translate(0 ${-70 * (1 - k)})`}><SleepV x={960} y={900} s={1.5} f={f} lean={0} bow={false} halo={0.6} /></g>
      <Dust x={960} y={910} f={f} k={pulse(f, cr, 10, 40)} col="#5e7a8a" n={9} />
      <g opacity={ramp(f, st - 6, st + 4)}><GreatBow x={mix(1330, 960, b)} y={mix(700, 924, b)} s={1.5} r={mix(60, 0, b)} f={f} /></g>
      <Ring x={960} y={924} r={380} k={lin(f, up, up + 22)} col="#ffcf80" />
    </>,
  };
});
// 22-23 still strung, still bent tight
const T5 = sc(22, null, (f, s0, s1) => {
  const st = c(22, 'strung'), be = c(23, 'bent'), al = c(23, 'force'), k = ramp(f, be, al + 10);
  return {
    m: 'forge', cam: [[s0, {z: 1.0, x: 960, y: 520}], [be, {z: 1.15, x: 900, y: 520}], [s1 + 10, {z: 1.4, x: 940, y: 520}]], sh: [[al, 12]], pc: '#ff8a2a', pn: 34, L: [{x: 880, y: 480, r: 600, k: 0.5 + 0.5 * k}],
    el: <>
      <Hills y={900} amp={60} col="#4a2024" f={f} seed={1} />
      <Gnd y={940} col="#3a1a1e" />
      {[0, 1, 2, 3].map((i) => { const u = ((f + i * 12) % 48) / 48; return <g key={i} opacity={k * (1 - u)}><path d={ribbon(bez([900 - 60 - 150 * u, 200], [560 - 150 * u, 360], [560 - 150 * u, 700], [900 - 60 - 150 * u, 860], 20), 10, 10)} fill="#ff9a3a" /></g>; })}
      <GreatBow x={1010} y={920} s={2.45} f={f} glow={0.3 + 0.7 * k} hum={pulse(f, st, 3, 40) * 2 + k} />
      <Glow x={1010} y={520} r={50 + 40 * k} k={0.5 * pulse(f, st, 3, 30) + 0.4 * k} col="#fff0c0" />
      {[-1, 1].map((q) => <path key={q} d={poly([[1010 + 40, 520 + q * 200], [1010 + 90, 520 + q * 200], [1010 + 90, 520 + q * 260], [1010 + 130, 520 + q * 260], [1010 + 65, 520 + q * (330 + 14 * Math.sin(f / 5))], [1010, 520 + q * 260], [1010 + 40, 520 + q * 260]])} fill="#ffd36b" opacity={ramp(f, be - 4, be + 8)} filter="url(#p0)" />)}
    </>,
  };
});
// 24 rests his head on the tip, falls asleep
const T6 = sc(24, null, (f, s0, s1) => {
  const re = c(24, 'rests'), ti = c(24, 'tip'), as = c(24, 'asleep'), k = ramp(f, re - 4, ti + 14), z = ramp(f, as - 20, as + 20);
  return {
    a: 'storm', b: 'void', k: z, cam: [[s0, {z: 1.3, y: 560}], [ti, {z: 1.75, y: 420}], [s1 + 10, {z: 1.25, y: 520}]], pc: '#c9b8ff', L: [{x: 960, y: 400, r: 520, c: '#ffe9c0', k: 0.8 - 0.4 * z}],
    el: <>
      <g opacity={z}>{Array.from({length: 26}, (_, i) => <path key={i} d={circ(1920 * hash(i, 1), 520 * hash(i, 2), 3 + 3 * hash(i, 3) * (1 + Math.sin(f / 9 + i)))} fill="#f4ecd0" />)}<Moon x={1500} y={230} r={80} /></g>
      <Ridge y={800} amp={130} col="#28405a" off={700} seed={2} />
      <Gnd y={890} col="#2b3858" />
      <SleepV x={960} y={900} s={1.5} f={f} lean={k} halo={0.75 - 0.35 * z} />
      {[0, 1, 2].map((i) => { const u = ((f + i * 24) % 72) / 72; return <path key={i} d={ell(1040 + 90 * u, 400 - 170 * u, 16 + 22 * u, 11 + 16 * u)} fill="#d8ccff" opacity={0.7 * z * Math.sin(Math.PI * u)} filter="url(#p0)" />; })}
    </>,
  };
});
// 25 remember that bow
const T7 = sc(25, null, (f, s0, s1) => {
  const b = c(25, 'bow');
  return {
    m: 'dark', cam: [[s0, {z: 1.6, y: 560}], [b, {z: 2.0, y: 640}], [s1 + 10, {z: 2.15, y: 650}]], sh: [[b, 12]], pc: '#ffcf80', L: [{x: 920, y: 640, r: 520, c: '#ff9a3a', k: 0.7 + 0.3 * ramp(f, b - 4, b + 4)}, {x: 960, y: 500, r: 800, c: '#8a6aa8', k: 0.6}],
    el: <><Gnd y={890} col="#3a2f42" /><SleepV x={960} y={900} s={1.5} f={f} halo={0.35} glow={0.4 + 0.6 * ramp(f, b - 4, b + 6)} hum={0.6} /><Ring x={960} y={660} r={420} k={lin(f, b, b + 26)} col="#ffb060" w={16} /></>,
  };
});
// 26 the great sacrifice
const Y1 = sc(26, null, (f, s0, s1) => {
  const go = c(26, 'gods'), gr = c(26, 'great'), sa = c(26, 'sacrifice'), k = out(f, gr - 6, sa + 16);
  return {
    m: 'heaven', cam: [[s0, {z: 1.0, y: 500}], [s1 + 10, {z: 1.15, y: 560}]], pc: '#ff9a3a', pn: 34, L: [{x: 960, y: 600, r: 600, c: '#ff9a3a', k: 0.4 + 0.6 * k}],
    el: <>
      <Palace x={960} y={760} s={0.9} />
      <Clouds f={f} y={800} col="#704e25" n={9} r={90} seed={3} />
      <Gods xs={[210, 430, 1490, 1710]} y={890} s={0.78} f={f} t={go - 14} gap={5} aR={[60, 40]} aL={[60, 40]} />
      <Gnd y={890} col="#5f411f" />
      <Altar x={960} y={920} s={1.15} f={f} fire={0.15 + 0.85 * k} />
    </>,
  };
});
// 27 it needs Vishnu, and he is not at home
const Y2 = sc(27, null, (f, s0, s1) => {
  const v = c(27, 'vishnu'), l = c(27, 'lord'), n = c(27, 'not'), h = c(27, 'home');
  return {
    m: 'heaven', cam: [[s0, {z: 1.0, y: 520}], [n, {z: 1.15, y: 560}], [s1 + 10, {z: 1.35, y: 600}]], sh: [[h, 6]], pc: '#ffd77a', L: [{x: 960, y: 500, r: 520, k: 0.9 - 0.5 * ramp(f, n, h)}],
    el: <>
      <Hills y={800} amp={70} col="#704e25" f={f} seed={2} />
      <Gnd y={900} col="#5f411f" />
      {[330, 1590].map((x) => <Lamp key={x} x={x} y={900} s={1.7} f={f} />)}
      <Seat x={960} y={910} s={1.25} />
      <g opacity={ramp(f, v - 10, v + 4) * (1 - ramp(f, n - 4, h))}><Vishnu x={960} y={770} s={1.1} f={f} pose="sit" halo={0.8} /></g>
      <path d={ell(960, 480, 180, 250)} fill="none" stroke="#ffd36b" strokeWidth={6} strokeDasharray="22 18" strokeDashoffset={f} opacity={ramp(f, h - 8, h + 6)} />
      <Ring x={960} y={480} r={560} k={lin(f, l, l + 28)} />
    </>,
  };
});
// 28 they search, and find him asleep
const Y3 = sc(28, null, (f, s0, s1) => {
  const se = c(28, 'search'), fi = c(28, 'find'), al = c(28, 'alone'), sl = c(28, 'sleep'), pan = ramp(f, s0, fi);
  return {
    m: 'void', cam: [[s0, {z: 1.0, x: 300, y: 500}], [fi - 6, {z: 1.0, x: 1500, y: 520}], [al, {z: 1.25, x: 1960, y: 600}], [s1 + 10, {z: 1.5, x: 1960, y: 600}]], pc: '#c9b8ff', rings: {x: 960, y: 460},
    L: [{x: mix(300, 1560, pan), y: 460, r: 460, c: '#ffd77a', k: 0.8}, {x: 1960, y: 500, r: 520, c: '#ffe9c0', k: 0.7 * ramp(f, fi, al)}],
    el: <>
      <g transform="translate(600 0)"><Ridge y={780} amp={170} col="#272044" off={0} seed={2} /></g><g transform="translate(600 0)"><Ridge y={870} amp={100} col="#302852" off={400} seed={3} /></g>
      <path d={poly([[-900, 900], [4000, 900], [4000, 2000], [-900, 2000]])} fill="#2f2752" filter="url(#p1)" />
      <SleepV x={1960} y={910} s={1.1} f={f} halo={0.35 + 0.3 * ramp(f, al, sl)} />
      {[0, 1, 2].map((i) => { const x = mix(60, 1120, ramp(f, s0 + i * 5, fi + i * 4)) + i * 190, y = 640 + 40 * Math.sin(f / 14 + i * 2) + i * 26; return <g key={i}><Glow x={x + 90} y={y - 210} r={110} k={0.7} col="#ffcf80" /><God i={i} x={x} y={y} s={0.55} f={f} bend={14} halo={0.5} aR={[100, 10]} holdR={<Lamp x={0} y={0} s={0.9} f={f} />} /></g>; })}
      <Glow x={1960} y={520} r={150} k={0.35 * pulse(f, se, 4, 30) + 0.3 * pulse(f, sl, 6, 40)} />
    </>,
  };
});
// 29-30 a problem: who wakes Vishnu?
const Y4 = sc(29, null, (f, s0, s1) => {
  const p = c(29, 'problem'), w = c(30, 'who'), wa = c(30, 'wakes');
  const steps = [w, w + 7, wa, wa + 7];
  return {
    m: 'void', cam: [[s0, {z: 1.0, y: 540}], [w, {z: 1.0, y: 540}], [s1 + 10, {z: 1.15, y: 560}]], sh: [[wa, 6]], pc: '#c9b8ff', L: [{x: 960, y: 480, r: 600, k: 0.7}],
    el: <>
      <Ridge y={800} amp={110} col="#272044" off={300} seed={2} />
      <Gnd y={890} col="#2f2752" />
      <SleepV x={960} y={900} s={1.25} f={f} halo={0.5} />
      {[250, 470, 1450, 1670].map((x, i) => { const back = out(f, steps[i], steps[i] + 16); return <God key={i} i={i} x={x + (x < 960 ? -1 : 1) * 70 * back} y={900} s={0.82} f={f + i * 11} tilt={(x < 960 ? 1 : -1) * mix(8, -14, back)} aL={[mix(14, 70, back), mix(10, 70, back)]} aR={[mix(14, 70, back), mix(10, 70, back)]} />; })}
      <g opacity={0.8 * ramp(f, p - 4, p + 8)}>{[250, 470, 1450, 1670].map((x, i) => <path key={i} d={ribbon([[x - 18 + (i % 2) * 36, 360], [x - 24 + (i % 2) * 48, 318]], 9, 5)} fill="#ffd36b" />)}</g>
    </>,
  };
});
// 31-32 Shiva warns them
const Y5 = sc(31, null, (f, s0, s1) => {
  const sh = c(31, 'shiva'), br = c(32, 'break'), an = c(32, 'anger'), k = out(f, br - 4, br + 14), a = ramp(f, an - 10, an + 10);
  return {
    a: 'void', b: 'blood', k: a, cam: [[s0, {z: 1.0, y: 520}], [br, {z: 1.15, x: 820, y: 480}], [an, {z: 1.0, y: 480}], [s1 + 10, {z: 1.08, y: 470}]], sh: [[an, 14]], pc: '#ff9a4a',
    L: [{x: 640, y: 420, r: 420, c: '#d8ecff', k: 0.6}, {x: 1300, y: 420, r: 620, c: '#ff5a2a', k: a}],
    el: <>
      <Ridge y={800} amp={110} col={mixHex('#272044', '#541d1b', a)} off={300} seed={2} />
      <g opacity={a} style={{mixBlendMode: 'screen'}}><g transform={`translate(1330 ${1030 - 60 * a}) scale(2.1)`}><SleepV x={0} y={0} f={f} lean={0} bow={false} halo={1} /></g></g>
      <Gnd y={890} col={mixHex('#2f2752', '#451818', a)} />
      <SleepV x={1330} y={900} s={0.85} f={f} halo={0.4} />
      <Shiva x={640} y={910} s={1.1} f={f} aR={[mix(16, 125, k), mix(10, 30, k)]} aL={[18, 12]} halo={0.6 + 0.4 * ramp(f, sh, sh + 8)} />
      <Gods xs={[180, 350]} y={905} s={0.66} f={f} t={s0 - 20} tilt={-10 * k} />
      {[0, 1, 2].map((i) => <path key={i} d={ribbon(bez([1330 - 200 + i * 200, 700], [1330 - 260 + i * 260, 560], [1330 - 220 + i * 220 + 30 * Math.sin(f / 6 + i), 400], [1330 - 300 + i * 300, 260], 14), 40 * a, 4)} fill="#ff8a2a" opacity={0.5 * a} />)}
    </>,
  };
});
// 33 whispering around a sleeping god
const Y6 = sc(33, null, (f, s0, s1) => {
  const st = c(33, 'stand'), mo = c(33, 'most'), wh = c(33, 'whispering'), sl = c(33, 'sleeping');
  const xs = [150, 360, 560, 1360, 1560, 1770];
  return {
    m: 'void', cam: [[s0, {z: 1.0, y: 540}], [mo, {z: 1.2, x: 700, y: 560}], [wh, {z: 1.2, x: 1220, y: 560}], [sl, {z: 1.0, y: 540}], [s1 + 10, {z: 1.05, y: 540}]], pc: '#c9b8ff', L: [{x: 960, y: 480, r: 640, k: 0.7}],
    el: <>
      <Ridge y={800} amp={110} col="#272044" off={300} seed={2} />
      <Gnd y={890} col="#2f2752" />
      <SleepV x={960} y={900} s={1.15} f={f} halo={0.45 + 0.35 * ramp(f, sl - 6, sl + 8)} />
      {xs.map((x, i) => { const dir = i % 2 ? -1 : 1; return <God key={i} i={i} x={x} y={905} s={0.85} f={f + i * 9} halo={0.35 + 0.5 * pulse(f, mo + i * 4, 6, 30)} tilt={dir * (10 + 5 * Math.sin(f / 11 + i))} bend={dir * 5} aL={dir > 0 ? [12, 8] : [40, 110]} aR={dir > 0 ? [40, 110] : [12, 8]} />; })}
      {xs.map((x, i) => { const u = ((f + i * 13) % 40) / 40; return <path key={'w' + i} d={ribbon(bez([x + 40, 420], [x + 60, 400], [x + 74, 440], [x + 92, 418], 9), 5, 3)} transform={`translate(${26 * u * (i % 2 ? -1 : 1)} ${-26 * u})`} fill="#e8dcff" opacity={ramp(f, st, st + 14) * Math.sin(Math.PI * u)} />; })}
    </>,
  };
});
export const VH1: SceneDef[] = [H1, H2, H3, H4, H5, H6, Q1, Q2, Q3, Q4, F1, F2a, F2b, F3, F4, F5, T1, T2, T3, T4, T5, T6, T7, Y1, Y2, Y3, Y4, Y5, Y6];
void line; void Brahma; void Road; void ({} as P);
