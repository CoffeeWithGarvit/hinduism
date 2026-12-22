/** part 4: the horse's head, god against demon, the older version, the sun (sentences 127-149) */
import React from 'react';
import {sc, Gnd, Glow, pulse} from './vhelp';
import {Gods} from './vh1';
import {cue as c, sS} from '../lib/time';
import {ramp, out, pop, mix, lin, hash} from '../lib/anim';
import {SleepV, VHead, HorseHead, HGod, GreatBow, Vishnu, Goddess, God, Ant, AntLine, DemonH, Lakshmi, Vishvakarma, HorseBody, HeadSun, Laugh, Sea, Flash, V, mixHex} from '../kit/vhkit';
import {Axe} from '../kit/rkkit';
import {Ring, Clouds, Hills, Sword, Palace, Manuscript, Lotus, Tree} from '../kit/props';
import {Halo, C} from '../kit/chars';
import {Ridge, Shatter} from './bh';
import {poly, circ, ell, ribbon, bez, P, rays} from '../kit/geo';
import {SceneDef} from './common';

const Stars: React.FC<{f: number; k?: number}> = ({f, k = 1}) => <g opacity={k}>{Array.from({length: 34}, (_, i) => <path key={i} d={circ(1920 * hash(i, 1), 620 * hash(i, 2), 2 + 3 * hash(i, 3) * (1 + Math.sin(f / 9 + i)))} fill="#f4ecd0" />)}</g>;

// 127 the gods run to Vishvakarma, the builder of heaven
const A1 = sc(127, null, (f, s0, s1) => {
  const ru = c(127, 'run'), vi = c(127, 'vishvakarma'), bu = c(127, 'builder'), k = ramp(f, s0, vi + 6);
  return {
    m: 'heaven', cam: [[s0, {z: 1.0, x: 700, y: 520}], [vi, {z: 1.0, x: 1100, y: 510}], [s1 + 10, {z: 1.12, x: 1180, y: 500}]], sh: [[bu, 8]], pc: '#ff9a3a', pn: 34, L: [{x: 1380, y: 480, r: 560, c: '#ffb060', k: 0.8}, {x: 500, y: 400, r: 460, k: 0.4}],
    el: <><Palace x={1480} y={720} s={1.0} /><Hills y={850} amp={60} col="#704e25" f={f} seed={6} /><Gnd y={905} col="#5f411f" />
      <g transform="translate(1650 905)" filter="url(#p2)"><path d={poly([[-110, 0], [110, 0], [80, -90], [-80, -90]])} fill="#5a4a40" /><path d={poly([[-140, -90], [120, -90], [150, -140], [-60, -150], [-170, -130]])} fill="#3f3a40" /></g>
      <Vishvakarma x={1380} y={920} s={1.18} f={f} aR={[mix(60, 118, 0.5 + 0.5 * Math.sin(f / 6)), 14]} holdR={<Axe s={0.95} />} halo={0.5 + 0.4 * ramp(f, bu - 6, bu + 6)} />
      <Glow x={1650} y={770} r={70} k={0.7 * Math.max(0, -Math.sin(f / 6))} col="#ffb060" />
      {[0, 1, 2, 3].map((i) => { const x = mix(-260, 420, k) + i * 190, h = Math.abs(Math.sin(f / 4 + i * 1.3)) * (1 - ramp(f, vi, vi + 10)); return <God key={i} i={i} x={x} y={920 - 26 * h} s={0.85} f={f + i * 6} bend={14 * (1 - ramp(f, vi, vi + 10))} aL={[mix(16, 60, h), 50]} aR={[mix(60, 16, h), 50]} />; })}
      <Glow x={600} y={500} r={50} k={0.2 * pulse(f, ru, 5, 20)} />
    </>,
  };
});
// 128 he takes his axe, cuts the head from a horse, sets it on the body
const A2 = sc(128, null, (f, s0, s1) => {
  const ax = c(128, 'axe'), cu = c(128, 'cuts'), ho = c(128, 'horse'), se = c(128, 'sets'), bo = c(128, 'body');
  const sw = f < cu - 6 ? mix(20, 150, ramp(f, ax - 10, cu - 6)) : mix(150, 48, out(f, cu - 6, cu + 3)), up = ramp(f, cu + 6, ho + 14), go = ramp(f, ho + 10, bo - 2);
  const hx = mix(mix(724, 860, up), 1460, go), hy = mix(mix(552, 330, up), 531, go) - 170 * Math.sin(Math.PI * go), hs = mix(1.32, 1.38, go);
  return {
    a: 'forge', b: 'void', k: ramp(f, se - 20, bo), cam: [[s0, {z: 1.05, x: 640, y: 520}], [cu, {z: 1.18, x: 660, y: 500}], [ho, {z: 1.05, x: 780, y: 480}], [bo, {z: 1.12, x: 1380, y: 520}], [s1 + 10, {z: 1.3, x: 1440, y: 500}]], sh: [[cu + 1, 18], [bo, 12]], pc: '#ffd77a', pn: 34,
    L: [{x: 660, y: 480, r: 520, c: '#ffcf80', k: 0.8 * (1 - 0.6 * go)}, {x: hx, y: hy - 150, r: 380, c: '#ffe9c0', k: up}, {x: 1460, y: 480, r: 520, c: '#c9b8ff', k: 0.6}], front: <Flash f={f} t={cu} k={0.75} len={20} />,
    el: <><Hills y={840} amp={70} col="#5c2a26" f={f} seed={3} /><Gnd y={900} col="#4a2024" />
      <HorseBody x={540} y={905} s={1.3} f={f} head={f < cu ? 1 : 0} />
      {f >= cu && <g transform={`translate(${724} ${560})`} opacity={1 - 0.6 * go}><path d={ell(6, 4, 52, 22)} fill="#ffcf80" filter="url(#glow)" /></g>}
      <Vishvakarma x={1000} y={915} s={1.1} f={f} flip aR={[sw, 10]} holdR={<Axe s={1.15} />} o={1 - 0.7 * ramp(f, se - 10, bo)} />
      <SleepV x={1460} y={905} s={1.35} f={f} headless bow={false} stub={1 - ramp(f, bo - 6, bo)} white={ramp(f, bo, bo + 24)} />
      {f >= cu && <><Glow x={hx} y={hy - 130} r={150} k={0.45} col="#ffe9c0" /><HorseHead x={hx} y={hy} s={hs} r={mix(8, 0, up) + 10 * Math.sin(Math.PI * go)} f={f} eye={0.1} crown={go > 0.97} /></>}
      <Ring x={1460} y={450} r={620} k={lin(f, bo, bo + 28)} w={18} /><path d={ribbon([[560, 330], [900, 640]], 2, 18)} fill="#fff4d0" opacity={pulse(f, cu, 2, 12)} filter="url(#glow)" />
    </>,
  };
});
// 129-131 by her grace it lives; the eyes open; Hayagriva stands
const A3 = sc(129, null, (f, s0, s1) => {
  const gr = c(129, 'grace'), li = c(129, 'lives'), op = c(130, 'open'), ha = c(131, 'hayagriva'), st = c(131, 'stands'), k = ramp(f, st - 12, st + 16);
  return {
    a: 'void', b: 'dawn', k: 0.85 * ramp(f, li, st + 10), cam: [[s0, {z: 1.0, y: 500}], [li, {z: 1.15, y: 440}], [op, {z: 2.3, x: 985, y: 330}], [ha - 6, {z: 2.2, x: 985, y: 330}], [s1 + 10, {z: 0.98, y: 500}]], sh: [[li, 12], [st, 18]], pc: '#ffe9a8', pn: 40, L: [{x: 960, y: 400, r: 680, c: '#ffe9c0', k: 0.6 + 0.3 * k}], front: <Flash f={f} t={st} k={0.45} />,
    el: <><g opacity={ramp(f, gr - 14, gr + 6) * (1 - ramp(f, op - 14, op))}><g opacity={0.6}><Goddess x={960} y={690} s={0.98} f={f} halo={0.9} /></g></g>
      {Array.from({length: 10}, (_, i) => { const u = ((f + i * 9) % 60) / 60; return <path key={i} d={circ(960 + 260 * Math.sin(i * 2.4) * (1 - u), -60 + 480 * u, 9)} fill="#ffd36b" opacity={ramp(f, gr, li) * Math.sin(Math.PI * u)} filter="url(#glow)" />; })}
      <Ridge y={820} amp={110} col={mixHex('#272044', '#c88a60', ramp(f, li, st))} off={300} seed={2} /><Gnd y={905} col={mixHex('#2f2752', '#b87a54', ramp(f, li, st))} />
      {k < 0.98 && <g opacity={1 - ramp(k, 0.3, 0.9)}><SleepV x={960} y={905} s={1.35} f={f} headless bow={false} horse={1} white={1} stub={0} eye={mix(0.1, 1, ramp(f, op - 3, op + 6))} /></g>}
      {k > 0.02 && <HGod x={960} y={mix(1180, 920, k)} s={1.12} f={f} o={ramp(k, 0.3, 0.9)} aL={[mix(14, 60, k), 20]} aR={[mix(14, 60, k), 20]} />}
      <Glow x={1000} y={352} r={36} k={0.8 * pulse(f, op, 4, 40)} col="#fff0c0" />
      <Ring x={960} y={440} r={1000} k={lin(f, st, st + 32)} w={22} />
    </>,
  };
});
// 132 he meets Hayagriva, the demon
const A4 = sc(132, null, (f, s0, s1) => {
  const me = c(132, 'meets'), de = c(132, 'demon'), nv = c(132, 'never'), a = out(f, s0, me + 10), cl = Math.sin((f - de) / 5);
  const fight = ramp(f, de, de + 14);
  return {
    m: 'blood', cam: [[s0, {z: 0.95, y: 520}], [me, {z: 1.05, y: 500}], [de, {z: 1.15, x: 1060, y: 470}], [s1 + 10, {z: 1.1, x: 960, y: 480}]], sh: [[de, 14], [nv, 16]], pc: '#ff8a4a', pn: 40, L: [{x: 620, y: 420, r: 480, c: '#ffe9c0', k: 0.8}, {x: 1320, y: 440, r: 480, c: '#ff5a2a', k: 0.8}],
    el: <><Ridge y={800} amp={120} col="#541d1b" off={f * 2} seed={3} /><Gnd y={905} col="#451818" />
      <HGod x={mix(100, 680, a) + 16 * cl * fight} y={920} s={1.12} f={f} aR={[mix(30, 95, fight) + 26 * cl * fight, 10]} holdR={<Sword s={1.5} />} />
      <DemonH x={mix(1840, 1260, a) + 16 * cl * fight} y={920} s={1.2} f={f} flip aR={[mix(30, 95, fight) - 26 * cl * fight, 10]} holdR={<Sword s={1.5} />} halo={0.4} haloCol="#ff5a2a" />
      {fight > 0.5 && [0, 1].map((j) => { const u = ((f + j * 15) % 31) / 31; return <path key={j} d={rays(970, 470, 20, 60 + 170 * u, 12, j, 0.08)} fill="#ffd36b" opacity={1 - u} />; })}
      <path d={circ(1260, 480, 330)} fill="none" stroke="#ff8a4a" strokeWidth={8} strokeDasharray="30 20" strokeDashoffset={f * 2} opacity={0.6 * ramp(f, nv - 6, nv + 8)} />
    </>,
  };
});
// 133 and he kills him
const A5 = sc(133, null, (f, s0, s1) => {
  const ki = c(133, 'kills'), k = out(f, ki - 5, ki + 5), fa = ramp(f, ki + 4, ki + 34);
  return {
    m: 'gore', cam: [[s0, {z: 1.15, x: 900, y: 470}], [s1 + 10, {z: 1.3, x: 860, y: 450}]], sh: [[ki, 28]], pc: '#ffd36b', pn: 40, L: [{x: 700, y: 420, r: 560, c: '#ffe9c0', k: 0.9}, {x: 1260, y: 500, r: 520, c: '#ff7a3a', k: 0.8}], front: <Flash f={f} t={ki} k={0.9} len={22} />,
    el: <><Ridge y={800} amp={120} col="#451714" off={900} seed={3} /><Gnd y={905} col="#3a1614" />
      <g opacity={1 - fa} transform={`rotate(${26 * fa} 1260 920)`}><DemonH x={1260 + 40 * fa} y={920} s={1.2} f={f} flip bend={-20 * k} aR={[70, 60]} aL={[70, 60]} /></g>
      <Shatter x={1260} y={540} t={ki + 4} f={f} col="#4a6a44" n={26} s={1.2} />
      <HGod x={720 + 90 * k} y={920} s={1.15} f={f} bend={10 * k} aR={[mix(150, 82, k), 6]} holdR={<Sword s={1.7} />} />
      <path d={ribbon(bez([900, 130], [1250, 220], [1400, 480], [1240, 800], 22, k), 6, 34)} fill="#fff4d0" opacity={1 - ramp(f, ki + 4, ki + 22)} filter="url(#glow)" />
      <Ring x={1240} y={500} r={900} k={lin(f, ki, ki + 30)} w={24} />
    </>,
  };
});
// 134-135 one question still lying out there in the dark
const B1 = sc(134, null, (f, s0, s1) => {
  const qu = c(134, 'question'), da = c(134, 'dark'), hd = c(135, 'head'), u = (f - s0) / (s1 - s0);
  return {
    m: 'void', cam: [[s0, {z: 0.95, y: 480}], [da, {z: 1.1, y: 440}], [s1 + 10, {z: 1.35, x: 1010, y: 400}]], sh: [[hd, 6]], pc: '#c9b8ff', L: [{x: 960, y: 420, r: 620, k: 0.55}, {x: mix(700, 1080, u), y: 380, r: 320, c: '#ffd77a', k: 0.4 + 0.5 * ramp(f, qu, hd)}],
    el: <><Stars f={f} /><Clouds f={f} y={930} col="#302852" n={9} r={130} seed={5} />
      <VHead x={mix(700, 1080, u)} y={400 + 26 * Math.sin(f / 22)} s={mix(0.7, 1.7, u)} r={-30 + 60 * u + 6 * Math.sin(f / 30)} f={f} halo={0.35 + 0.45 * ramp(f, hd - 6, hd + 8)} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={circ(mix(700, 1080, u) - 70 - i * 60, 420 + 26 * Math.sin(f / 22 - i * 0.4), 9 - i * 1.5)} fill="#ffd36b" opacity={0.7 - i * 0.12} />)}
      <Ring x={mix(700, 1080, u)} y={400} r={420} k={lin(f, hd, hd + 28)} />
    </>,
  };
});
// 136 it falls into the salt ocean; no one brought it back
const B2 = sc(136, null, (f, s0, s1) => {
  const fa = c(136, 'falls'), oc = c(136, 'ocean'), ch = c(136, 'chapter'), nv = c(136, 'never'), br = c(136, 'brought'), u = lin(f, fa - 10, oc), si = ramp(f, oc, br + 30), hy = u < 1 ? mix(130 + 14 * Math.sin(f / 12) * (1 - u), 640, u * u) : mix(640, 1330, si);
  return {
    m: 'storm', cam: [[s0, {z: 1.0, y: 440}], [oc, {z: 1.08, y: 560}], [nv, {z: 1.05, y: 960}], [s1 + 10, {z: 1.2, y: 1130}]], sh: [[oc, 20]], pc: '#bfe4ff', L: [{x: 960, y: hy, r: 400, c: '#ffd77a', k: 0.85}, {x: 960, y: 260, r: 700, k: 0.5}, {x: 960, y: 1200, r: 900, c: '#5ab0c8', k: 0.5 * si}],
    el: <><Clouds f={f} y={150} col="#335266" n={9} r={120} seed={4} />
      <path d={ribbon([[960 - 150 * (1 - u), hy - 520], [960, hy]], 6, 110)} fill="#ffd36b" opacity={0.4 * (u < 1 ? 1 : 0)} filter="url(#soft)" />
      <Sea y={660} f={f} col="#2f6a80" amp={50} seed={1} />
      <path d={poly([[-900, 760], [2900, 760], [2900, 2600], [-900, 2600]])} fill="#1f5266" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={poly([[500 + i * 260, 740], [600 + i * 260, 740], [560 + i * 330 + 40 * Math.sin(f / 50), 1700], [300 + i * 330 + 40 * Math.sin(f / 50), 1700]])} fill="#8fd0e0" opacity={0.13} />)}
      <VHead x={960 + (u >= 1 ? 46 * Math.sin(si * 7) : 0)} y={hy} s={1.35} r={u < 1 ? 500 * u : -20 + 40 * Math.sin(si * 6)} f={f} halo={0.6} />
      {u >= 1 && Array.from({length: 14}, (_, i) => { const q = ((f - oc + i * 11) % 66) / 66; return <path key={i} d={circ(900 + 130 * hash(i, 1) + 14 * Math.sin(f / 6 + i), hy - 60 - 420 * q, 6 + 12 * hash(i, 2))} fill="none" stroke="#d8f2ff" strokeWidth={4} opacity={1 - q} />; })}
      <Sea y={740} f={f} col="#2a6076" amp={46} sp={1.5} seed={3} o={1 - 0.5 * ramp(f, oc, oc + 20)} />
      {f > oc && Array.from({length: 16}, (_, i) => { const q = lin(f, oc, oc + 34), a = -Math.PI / 2 + (i - 7.5) * 0.13, R = 620 * q; return <path key={i} d={circ(960 + R * Math.cos(a), 690 + R * Math.sin(a) * 0.9 + 700 * q * q, 20 * (1 - q) + 4)} fill="#d8f2ff" opacity={1 - q} />; })}
      {[[260, 1330, 0], [1660, 1210, 1], [420, 1080, 2]].map(([x, y, i]) => <g key={i} transform={`translate(${x + (i % 2 ? -1 : 1) * ((f - s0) * 1.1)} ${y + 10 * Math.sin(f / 14 + i)}) scale(${i % 2 ? -1 : 1} 1)`} filter="url(#p0)"><path d={ell(0, 0, 62, 26)} fill={['#e9873a', '#8fc8d4', '#e8b23a'][i]} /><path d={poly([[-50, 0], [-96, -30 + 8 * Math.sin(f / 4)], [-96, 30 + 8 * Math.sin(f / 4)]])} fill={['#e9873a', '#8fc8d4', '#e8b23a'][i]} /><path d={circ(34, -6, 5)} fill="#1a1416" /></g>)}
      <path d={poly([[-900, 1540], [600, 1500], [1100, 1530], [2900, 1490], [2900, 2600], [-900, 2600]])} fill="#6a5a44" filter="url(#p1)" />
      <Glow x={960} y={500} r={50} k={0.2 * pulse(f, ch, 5, 20)} />
    </>,
  };
});
// 137 a far older version, in the Shatapatha Brahmana
const B3 = sc(137, null, (f, s0, s1) => {
  const ol = c(137, 'older'), sh = c(137, 'shatapatha');
  return {
    m: 'heaven', cam: [[s0, {z: 0.95, y: 520}], [s1 + 10, {z: 1.25, y: 540}]], sh: [[sh, 6]], pc: '#ffd77a', L: [{x: 960, y: 560, r: 620, c: '#ffe0a0', k: 0.85}],
    el: <><Gnd y={905} col="#4e351a" />
      {[0, 1, 2, 3].map((i) => { const k = out(f, s0 - 14 + i * 9, s0 + 12 + i * 9), w = 860 - i * 170, h = 800 - i * 150; return <g key={i} opacity={k} filter="url(#p2)"><path d={`M${960 - w},920 L${960 - w},${920 - h * 0.6} Q${960 - w},${920 - h} 960,${920 - h - 60} Q${960 + w},${920 - h} ${960 + w},${920 - h * 0.6} L${960 + w},920 L${960 + w - 90},920 L${960 + w - 90},${920 - h * 0.58} Q${960 + w - 90},${920 - h + 80} 960,${920 - h + 40} Q${960 - w + 90},${920 - h + 80} ${960 - w + 90},${920 - h * 0.58} L${960 - w + 90},920Z`} fill={['#5f411f', '#7a5428', '#96692f', '#b07f38'][i]} /></g>; })}
      <Manuscript x={960} y={630} s={1.15 * (f < sh - 14 ? 0.01 : pop(f, sh - 14, 18))} glow={0.9} label={f > sh ? 'Shatapatha Brahmana' : undefined} />
      <Ring x={960} y={630} r={700} k={lin(f, sh, sh + 30)} />
    </>,
  };
});
// 138-140 the bow is there, the ants are there; no curse, no laugh, only pride
const B4 = sc(138, null, (f, s0, s1) => {
  const b = c(138, 'bow'), a = c(139, 'ants'), cu = c(140, 'curse'), la = c(140, 'laugh'), pr = c(140, 'pride'), gl = c(140, 'glory'), k = ramp(f, pr - 12, gl + 6);
  return {
    a: 'heaven', b: 'dawn', k: 0.7 * k, cam: [[s0, {z: 1.1, y: 620}], [a, {z: 1.15, y: 660}], [cu, {z: 1.0, y: 520}], [pr, {z: 1.1, y: 480}], [s1 + 10, {z: 1.25, y: 440}]], sh: [[pr, 10]], pc: '#ffd36b', L: [{x: 960, y: 420, r: 560, c: '#ffe0a0', k: 0.6 + 0.4 * k}],
    el: <><Halo x={960} y={440} r={mix(120, 360, k)} k={0.75 * k} f={f} col="#ffc23a" />
      <Hills y={830} amp={70} col="#7a5428" f={f} seed={2} /><Gnd y={905} col="#5f411f" />
      <g opacity={mix(0.35, 1, ramp(f, cu, pr))}><SleepV x={960} y={910} s={1.28} f={f} lean={1 - k} halo={0.6} bow={false} /></g>
      <GreatBow x={960} y={930} s={1.28} f={f} o={ramp(f, b - 12, b)} hum={pulse(f, b, 4, 40)} glow={0.5 * pulse(f, b, 6, 50)} />
      <g opacity={ramp(f, a - 8, a + 4)}><AntLine x0={1000} x1={1980} y={930} n={8} s={0.42} f={f} speed={1.8} flip /><AntLine x0={-60} x1={920} y={930} n={8} s={0.42} f={f} speed={1.8} /></g>
      {[[380, cu, 0], [1540, la, 1]].map(([x, t, i]) => f < t - 10 ? null : <g key={i} transform={`translate(${x} ${430 + 700 * ramp(f, t + 22, t + 56)}) rotate(${(i ? 1 : -1) * 30 * ramp(f, t + 22, t + 56)}) scale(${pop(f, t - 10, 14)})`}><g filter="url(#p2)"><path d={circ(0, 0, 165)} fill={i ? '#e8c48a' : '#e0a0a0'} /></g>{i ? <Laugh x={0} y={0} t={t - 8} f={f} r={170} n={4} col="#c8541e" /> : <path d={ribbon(bez([-90, -30], [-30, -90], [30, 80], [100, 20], 20).map(([p, q], j) => [p, q + 8 * Math.sin(j - f / 3)] as P), 6, 32)} fill="#6a1626" />}<path d={ribbon([[-110, -110], [110, 110]], 22, 22)} fill="#b8342a" opacity={ramp(f, t + 6, t + 14)} /></g>)}
    </>,
  };
});
// 141 the string is cut, and the head flies free
const B5 = sc(141, null, (f, s0, s1) => {
  const cu = c(141, 'cut'), fl = c(141, 'flies'), fr = c(141, 'free'), u = ramp(f, cu, s1 + 8), fly = f >= cu;
  return {
    a: 'dawn', b: 'void', k: ramp(f, cu + 6, fr + 10), cam: [[s0, {z: 1.4, y: 540}], [cu, {z: 1.5, y: 520}], [fl, {z: 1.05, y: 380}], [s1 + 10, {z: 1.05, y: 80}]], sh: [[cu, 26]], pc: '#ffd36b', pn: 34, L: [{x: 960, y: mix(460, 60, u), r: 520, c: '#ffd77a', k: 0.9}], front: <Flash f={f} t={cu} k={0.8} />,
    el: <><Stars f={f} k={u} /><Hills y={840} amp={70} col="#6a4a48" f={f} seed={2} /><Gnd y={905} col="#5a3e40" />
      <SleepV x={960} y={910} s={1.35} f={f} headless={fly} bow={!fly} lean={0} hum={1.6} halo={0.6} />
      {fly && <GreatBow x={mix(960, 1350, u)} y={mix(930, 700, Math.sin(Math.PI * Math.min(1, u * 1.2)))} s={1.35} r={150 * u} k={1 - out(f, cu, cu + 5)} t={(f - cu) / 30} f={f} />}
      {fly && <><path d={ribbon([[960, 520], [960, mix(430, 20, u)]], 8, 130)} fill="#ffd36b" opacity={0.5} filter="url(#soft)" /><HeadSun x={960} y={mix(430, 40, u)} s={mix(1.35, 1.6, u)} f={f} k={0.35 * u} /></>}
      <Ring x={960} y={430} r={900} k={lin(f, cu, cu + 28)} w={24} />
    </>,
  };
});
// 142-143 and that text says where it went: it fell, and became the sun
const B6 = sc(142, null, (f, s0, s1) => {
  const ex = c(142, 'exactly'), fe = c(143, 'fell'), be = c(143, 'became'), su = c(143, 'sun'), d = ramp(f, fe - 10, be + 2), r = ramp(f, be, su + 10), y = mix(mix(210, 720, d), 330, r), k = ramp(f, be + 2, su + 6);
  return {
    a: 'void', b: 'dawn', k: ramp(f, be, su + 14), cam: [[s0, {z: 1.15, y: 360}], [fe, {z: 1.05, y: 440}], [be, {z: 1.0, y: 560}], [s1 + 10, {z: 1.0, y: 440}]], sh: [[su, 16]], pc: '#ffd36b', pn: 44, L: [{x: 960, y, r: 700, c: '#ffc23a', k: 0.6 + 0.4 * k}], front: <Flash f={f} t={su} k={0.6} col="#fff0b0" len={26} />,
    el: <><Stars f={f} k={1 - k} />
      <g opacity={k}><path d={rays(960, y, 260, 1700, 22, f / 500, 0.035)} fill="#fff0b0" opacity={0.42} /></g>
      <path d={ribbon([[960, mix(210, 0, d)], [960, y]], 10, 170)} fill="#ffb43a" opacity={0.5 * (1 - r) * (0.3 + 0.7 * d)} filter="url(#soft)" />
      <HeadSun x={960} y={y} s={mix(1.5, 1.75, k)} f={f} k={0.35 + 0.65 * k} />
      <Glow x={960} y={y} r={90} k={0.3 * pulse(f, ex, 6, 30)} />
      <Hills y={810} amp={130} col={mixHex('#272044', '#c88a60', k)} f={f} seed={1} /><Hills y={910} amp={80} col={mixHex('#1f1938', '#a86a4a', k)} f={f} seed={3} />
      <Ring x={960} y={y} r={1300} k={lin(f, su, su + 36)} w={30} />
    </>,
  };
});
// 144-145 go back to that laugh; one careless second, a question nobody asked
const C1 = sc(144, null, (f, s0, s1) => {
  const la = c(144, 'laugh'), ca = c(145, 'careless'), lo = c(145, 'loved'), qu = c(145, 'question'), no = c(145, 'nobody'), k = ramp(f, qu - 10, no + 20);
  return {
    a: 'dawn', b: 'void', k, cam: [[s0, {z: 1.0, y: 520}], [la, {z: 1.2, y: 430}], [lo, {z: 1.1, y: 470}], [no, {z: 1.0, y: 510}], [s1 + 10, {z: 0.92, y: 520}]], pc: '#f0a0a8', leaf: true, pdown: true, L: [{x: 960, y: 420, r: 620, c: mixHex('#fff0c0', '#a8b8ff', k), k: 0.7}],
    el: <><Hills y={840} amp={60} col={mixHex('#e0a878', '#3a3060', k)} f={f} seed={5} /><Gnd y={905} col={mixHex('#c88a60', '#2f2752', k)} />
      <g filter="url(#p0)" opacity={0.95}><path d={poly([[960 - 5 - 130 * k, 1400], [960 - 3 - 100 * k, 905], [960 + 3 + 100 * k, 905], [960 + 5 + 130 * k, 1400]])} fill="#15102a" opacity={k} /></g>
      <Vishnu x={mix(780, 640, k)} y={915} s={1.05} f={f} tilt={-12 * pulse(f, la, 8, 60) + 5 * pulse(f, lo, 10, 50)} bend={1.5 * Math.sin(f / 2.4) * pulse(f, la + 8, 6, 40)} arms4={false} aR={[mix(34, 14, k), 14]} halo={0.7} />
      <Lakshmi x={mix(1110, 1270, k)} y={915} s={1.02} f={f} tilt={mix(-6, 14, k)} aL={[mix(34, 14, k), 14]} aR={[mix(14, 34, k), mix(10, 126, k)]} halo={0.6 - 0.3 * k} />
      <Laugh x={770} y={370} t={la - 2} f={f} r={620} n={5} col="#e9873a" />
      {[0, 1, 2].map((i) => <path key={i} d={circ(1170 - i * 60 * 1, 300 - i * 34, 10 + 9 * i)} fill="#d8ccff" opacity={0.8 * ramp(f, qu + i * 5, qu + 12 + i * 5) * (1 - ramp(f, no + 10, s1))} filter="url(#p0)" />)}
      <Glow x={960} y={440} r={110} k={0.5 * pulse(f, ca, 6, 30)} />
    </>,
  };
});
// 146-147 it cost Vishnu his head; it cost a demon his life
const C2 = sc(146, null, (f, s0, s1) => {
  const hd = c(146, 'head'), de = c(147, 'demon'), li = c(147, 'life');
  return {
    m: 'blood', cam: [[s0, {z: 1.15, x: 640, y: 500}], [hd, {z: 1.2, x: 620, y: 490}], [de, {z: 1.15, x: 1280, y: 510}], [s1 + 10, {z: 1.0, x: 1000, y: 500}]], sh: [[hd, 14], [li, 16]], pc: '#ffb060', L: [{x: 560, y: 460, r: 480, c: '#ffd77a', k: 0.8}, {x: 1360, y: 500, r: 480, c: '#ff6a3a', k: 0.7 * ramp(f, de - 10, de)}],
    el: <><Ridge y={810} amp={100} col="#541d1b" off={500} seed={3} /><Gnd y={905} col="#451818" />
      <SleepV x={560} y={910} s={1.15} f={f} headless={f > hd} bow={false} lean={0} halo={0.7} />
      {f > hd && <VHead x={560 + 80 * out(f, hd, hd + 40)} y={505 - 330 * out(f, hd, hd + 40)} s={1.15} r={30 * out(f, hd, hd + 40)} f={f} halo={0.7} />}
      <g opacity={ramp(f, de - 12, de) * (1 - 0.85 * ramp(f, li + 6, li + 30))} transform={`rotate(${64 * ramp(f, li, li + 20)} 1360 915)`}><DemonH x={1360} y={920} s={1.1} f={f} /></g>
      <Shatter x={1360} y={600} t={li + 4} f={f} col="#4a6a44" n={18} s={0.9} />
      <Ring x={560} y={490} r={560} k={lin(f, hd, hd + 28)} w={18} /><Ring x={1360} y={560} r={560} k={lin(f, li, li + 28)} col="#ff8a4a" w={18} />
    </>,
  };
});
// 148 if the oldest story is right, you have seen the face he lost
const C3 = sc(148, null, (f, s0, s1) => {
  const ol = c(148, 'oldest'), yo = c(148, 'you'), fa = c(148, 'face'), k = ramp(f, yo - 10, fa + 10);
  return {
    a: 'void', b: 'dawn', k: 0.75 * k, cam: [[s0, {z: 1.0, y: 520}], [yo, {z: 1.0, y: 520}], [s1 + 10, {z: 1.1, y: 500}]], sh: [[fa, 8]], pc: '#ffd36b', L: [{x: 960, y: 740, r: 760, c: '#ffc23a', k: 0.35 + 0.6 * k}],
    el: <><Stars f={f} k={1 - k} /><path d={rays(960, 800, 200, 1700, 22, f / 500, 0.035)} fill="#fff0b0" opacity={0.35 * k} />
      <HeadSun x={960} y={mix(980, 700, k)} s={1.8} f={f} k={0.8} />
      <Hills y={790} amp={110} col={mixHex('#272044', '#a86a5a', k)} f={f} seed={1} /><Hills y={880} amp={80} col={mixHex('#1f1938', '#7e4a42', k)} f={f} seed={3} />
      {/* a small family of watchers on the hill, seen from behind */}
      {[[620, 0.42], [700, 0.36], [770, 0.24]].map(([x, s], i) => <God key={i} i={i + 1} x={x} y={870} s={s} f={f} head="none" skin="#4a2a30" cloth="#3a2028" cloth2="#4a2a30" collar={false} halo={0} aR={i === 0 ? [mix(12, 120, ramp(f, fa - 10, fa + 8)), 6] : [12, 8]} />)}
      <Tree x={1500} y={880} h={330} f={f} col="#5a3a3a" />
      <Glow x={960} y={400} r={60} k={0.2 * pulse(f, ol, 6, 24)} /><Ring x={960} y={700} r={900} k={lin(f, fa, fa + 34)} w={18} />
    </>,
  };
});
// 149 it rises every morning
const C4 = sc(149, null, (f, s0, s1) => {
  const ri = c(149, 'rises'), mo = c(149, 'morning'), k = ramp(f, ri - 16, s1 + 20), y = mix(700, 330, k);
  return {
    m: 'dawn', cam: [[s0, {z: 1.1, y: 500}], [s1 + 60, {z: 1.0, y: 480}]], pc: '#ffd36b', pn: 40, L: [{x: 960, y, r: 800, c: '#fff0b0', k: 0.8}],
    el: <><path d={rays(960, y, 240, 1800, 24, f / 420, 0.04)} fill="#fff4c8" opacity={0.45} /><Glow x={960} y={y} r={260} k={0.6} col="#ffd36b" />
      <HeadSun x={960} y={y} s={1.8} f={f} k={0.8 + 0.2 * k} />
      <Clouds f={f} y={120} col="#fbe4c4" n={8} r={70} seed={2} o={0.8} />
      <Hills y={790} amp={110} col={mixHex('#a86a5a', '#d8955e', k)} f={f} seed={1} />
      <Sea y={870} f={f} col="#d8a06a" amp={18} sp={0.7} seed={2} crest="#fff0c0" /><path d={ribbon([[960, 880], [960, 1300]], 60, 420)} fill="#fff0b0" opacity={0.5} />
      {Array.from({length: 7}, (_, i) => <path key={i} d={poly([[-30, 14 * Math.sin(f / 4 + i)], [0, 0], [30, 14 * Math.sin(f / 4 + i)], [0, 9]])} transform={`translate(${300 + i * 74 + (f - s0) * 2.2} ${430 - (i % 3) * 40 - (f - s0) * 0.4})`} fill="#7e4a42" />)}
      <Lotus x={360} y={960} s={1.1 * pop(f, mo - 6, 18)} /><Lotus x={1560} y={960} s={1.1 * (f < mo ? 0.05 : pop(f, mo, 18))} />
      <Ring x={960} y={y} r={1100} k={lin(f, ri, ri + 40)} w={16} />
    </>,
  };
});
export const VH4: SceneDef[] = [A1, A2, A3, A4, A5, B1, B2, B3, B4, B5, B6, C1, C2, C3, C4];
void Gods; void Ant; void C; void V; void sS;
