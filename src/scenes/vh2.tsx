/** part 2: the ants, the snap, the grief, the Goddess is called (sentences 34-72) */
import React from 'react';
import {sc, Gnd, Glow, pulse} from './vhelp';
import {Gods} from './vh1';
import {cue as c, sS} from '../lib/time';
import {ramp, out, pop, mix, lin, hash} from '../lib/anim';
import {SleepV, VHead, GreatBow, Vishnu, Shiva, Brahma, God, Ant, AntLine, DemonH, Lakshmi, Goddess, Lion, Brihaspati, Flash, Meteors, Tear, V, mixHex, blob} from '../kit/vhkit';
import {Altar, Peaks, handAt} from '../kit/bhkit';
import {Ring, Clouds, Hills, Sword, Lotus, Bolt} from '../kit/props';
import {Halo, C} from '../kit/chars';
import {Ridge, Dust, Shatter} from './bh';
import {poly, circ, ell, ribbon, bez, P} from '../kit/geo';
import {SceneDef} from './common';

/** a butter pot that tips and pours */
const Ghee: React.FC<{x: number; y: number; s?: number; tip: number; pour: number; f: number; len?: number}> = ({x, y, s = 1, tip, pour, f, len = 300}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {pour > 0.01 && <path d={ribbon(bez([-78, 10], [-96, 60], [-100 + 4 * Math.sin(f / 5), len * 0.5 * pour], [-100, len * pour], 14), 22, 13)} fill="#ffd36b" filter="url(#p0)" />}
    <g transform={`rotate(${-62 * tip})`} filter="url(#p2)"><path d={blob([[-60, -50], [-92, 10], [-60, 78], [0, 92], [60, 78], [92, 10], [60, -50]])} fill="#b8622e" /><path d={ell(0, -52, 66, 16)} fill="#8a4422" /><path d={ell(0, -52, 50, 10)} fill="#ffd36b" /><path d={ribbon([[-84, 6], [84, 6]], 12, 12)} fill={C.gold} /></g>
  </g>
);
/** close view of the bow's foot on the ground. eat 0..1: how much wood is gone */
const BowFoot: React.FC<{x: number; y: number; s?: number; eat: number; f: number; glow?: number; hum?: number}> = ({x, y, s = 1, eat, f, glow = 0, hum = 0}) => {
  const w = 74, n = 62 * eat, h = hum * 4 * Math.sin(f * 1.9);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow > 0 && <g style={{mixBlendMode: 'screen'}}><path d={ell(-30, -260, 170, 340)} fill="#ff9a3a" opacity={0.5 * glow} filter="url(#soft)" /></g>}
      <path d={ribbon([[30, -40], [70 + h, -900]], 9, 9)} fill="#fff2d0" />
      <g filter="url(#p2)">
        <path d={poly([[-w / 2, 0], [w / 2, 0], [w / 2 - n * 0.55, -34], [w / 2 - n, -62], [w / 2 - n * 0.8, -88], [w / 2 - n * 0.3, -116], [w / 2 - 6, -150], [-40, -420], [-190, -900], [-290, -900], [-150, -420], [-w / 2 - 30, -150]])} fill={V.wood} />
        <path d={ribbon(bez([-60, -160], [-90, -300], [-140, -500], [-236, -900], 16), 12, 14)} fill={V.woodHi} />
        <path d={poly([[-78, -170], [30, -170], [16, -216], [-92, -216]])} fill={C.gold} />
        <path d={ell(0, 2, 60, 16)} fill="#3a2418" />
      </g>
      {eat > 0.05 && [0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={circ(50 + 40 * hash(i, 1) + 14 * i, 4 - 6 * hash(i, 2), 4 + 5 * hash(i, 3))} fill="#d8a868" opacity={Math.min(1, eat * 3)} />)}
    </g>
  );
};

// 34-36 Brahma has an idea, and makes something very small
const A1 = sc(34, null, (f, s0, s1) => {
  const br = c(34, 'brahma'), id = c(34, 'idea'), nm = c(35, 'name'), cr = c(36, 'creates'), sm = c(36, 'small'), k = out(f, cr - 8, cr + 14);
  const [hx, h0] = handAt(960, 920, 1.12, [40, 40], 'R'), hy = h0 - 6;
  return {
    m: 'heaven', cam: [[s0, {z: 1.0, y: 520}], [id, {z: 1.15, y: 460}], [cr, {z: 1.2, x: 1000, y: 520}], [s1 + 10, {z: 2.3, x: hx, y: hy - 20}]], pc: '#ffd77a', L: [{x: 960, y: 400, r: 460, k: 0.6}, {x: hx, y: hy - 40, r: 260, c: '#fff0c0', k}],
    el: <>
      <Hills y={820} amp={80} col="#704e25" f={f} seed={2} />
      <Gnd y={905} col="#5f411f" />
      <Gods xs={[260, 480, 1500, 1700]} y={905} s={0.7} f={f} t={s0 - 30} tilt={8} />
      <Brahma x={960} y={920} s={1.12} f={f} halo={0.6 + 0.4 * ramp(f, br, id)} aR={[mix(14, 40, k), mix(10, 40, k)]} aL={[mix(14, 24, pulse(f, nm, 14, 40)), mix(10, 130, pulse(f, nm, 14, 40))]} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={ribbon([[960 + 170 * Math.cos(-2.8 + i * 0.42), 150 + 0 * i + 170 * Math.sin(-2.8 + i * 0.42) + 80], [960 + 240 * Math.cos(-2.8 + i * 0.42), 230 + 240 * Math.sin(-2.8 + i * 0.42)]], 12, 5)} fill="#ffd36b" opacity={pulse(f, id, 5, 34)} />)}
      <Glow x={hx} y={hy - 30} r={46 * k + 10} k={0.7 * k * (1 - ramp(f, sm, sm + 14) * 0.7)} />
      {f > cr && <Ant x={hx} y={hy - 6} s={0.2 * pop(f, sm - 6, 14)} f={f} walk={0.3} />}
    </>,
  };
});
// 37-38 the vamri, white ants
const A2 = sc(37, null, (f, s0, s1) => {
  const v = c(37, 'vamri'), w = c(38, 'white');
  return {
    m: 'forge', cam: [[s0, {z: 1.0, y: 560}], [w, {z: 1.05, y: 560}], [s1 + 10, {z: 0.95, y: 560}]], pc: '#ffd36b', L: [{x: 960, y: 560, r: 620, c: '#ffcf80', k: 0.85}],
    el: <>
      <Hills y={800} amp={60} col="#5c2a26" f={f} seed={5} />
      <Gnd y={860} col="#4a2024" />
      <g transform={`translate(960 860) scale(${mix(0.16, 1, pop(f, v - 6, 14) * (f < v - 6 ? 0 : 1))})`}><Ant x={-20} y={0} s={3.6} f={f} chew={0.6} walk={0.15} /></g>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const k = out(f, w + i * 2 - 4, w + 14 + i * 2), sd = i % 2 ? 1 : -1; return k > 0.01 ? <Ant key={i} x={960 + sd * mix(1200, 420 + 90 * (i >> 1) + 30 * i, k)} y={905 + 24 * (i % 3)} s={0.9 + 0.12 * (i % 3)} f={f} walk={1 - 0.8 * k} flip={sd > 0} ph={i} /> : null; })}
    </>,
  };
});
// 39-40 the plan: eat the end, the string slips, the bow springs, he wakes
const A3 = sc(39, null, (f, s0, s1) => {
  const ea = c(39, 'eat'), en = c(39, 'end'), gr = c(39, 'ground'), st = c(40, 'slip'), sp = c(40, 'spring'), wa = c(40, 'wake');
  const spk = out(f, sp - 2, sp + 10), wk = out(f, wa - 6, wa + 10);
  return {
    m: 'dawn', cam: [[s0, {z: 1.0, y: 540}], [gr, {z: 1.35, x: 820, y: 700}], [st, {z: 1.05, y: 540}], [s1 + 10, {z: 1.1, x: 1000, y: 520}]], pc: '#ffd36b', L: [{x: 960, y: 500, r: 640, c: '#fff0c0', k: 0.6}],
    el: <>
      <g filter="url(#p2)"><path d={poly([[180, 90], [1740, 80], [1750, 900], [170, 908]])} fill="#ead6ae" /></g>
      <path d={poly([[210, 120], [1710, 112], [1718, 872], [202, 878]])} fill="none" stroke="#b8622e" strokeWidth={4} />
      <path d={ribbon([[300, 800], [1640, 800]], 8, 8)} fill="#7a4a2a" />
      <GreatBow x={760} y={800 - 210 * spk} s={1.65} f={f} k={1 - spk} t={(f - sp) / 30} r={10 * spk} gnaw={ramp(f, ea, gr)} hum={pulse(f, st, 4, 30) * 2} />
      <Ant x={mix(300, 640, ramp(f, s0, ea))} y={800} s={0.75} f={f} walk={1 - ramp(f, ea - 10, ea)} chew={ramp(f, ea, ea + 6) * (1 - spk)} />
      <path d={circ(760, 785, 74)} fill="none" stroke="#b8342a" strokeWidth={9} strokeDasharray="34 14" strokeDashoffset={f} opacity={ramp(f, en - 6, en + 6) * (1 - ramp(f, st, sp))} />
      <path d={poly([[830, 620], [860, 620], [860, 420], [900, 420], [845, 330], [790, 420], [830, 420]])} transform="translate(90 0)" fill="#e9873a" opacity={spk} filter="url(#p0)" />
      <g opacity={0.35 + 0.65 * wk} transform={`translate(1360 ${800 - 24 * wk})`}><SleepV x={0} y={0} s={1.25} f={f} lean={1 - wk} bow={false} halo={0.8 * wk} /></g>
      <Ring x={1360} y={370} r={360} k={lin(f, wa, wa + 24)} col="#e9873a" w={14} />
    </>,
  };
});
// 41 no one takes the blame
const A4 = sc(41, null, (f, s0, s1) => {
  const no = c(41, 'one'), bl = c(41, 'blame'), xs = [330, 640, 960, 1280, 1590];
  return {
    m: 'heaven', cam: [[s0, {z: 1.05, y: 540}], [s1 + 10, {z: 1.2, y: 480}]], pc: '#ffd77a', L: [{x: 960, y: 430, r: 700, k: 0.6}],
    el: <><Hills y={820} amp={80} col="#704e25" f={f} seed={1} /><Gnd y={910} col="#5f411f" />
      {xs.map((x, i) => { const k = out(f, no + i * 4, no + 16 + i * 4), t2 = out(f, bl - 4 + i * 2, bl + 10 + i * 2), dir = i < 2 ? 1 : i > 2 ? -1 : 0; return <God key={i} i={i} x={x} y={920} s={1.05} f={f + i * 8} tilt={mix(0, 14 * (dir || 1), t2)} aL={[mix(14, dir < 0 ? 84 : 34, k), mix(8, dir < 0 ? 6 : 110, k)]} aR={[mix(14, dir > 0 ? 84 : 34, k), mix(8, dir > 0 ? 6 : 110, k)]} />; })}
    </>,
  };
});
// 42-43 the strange part: the ants refuse
const A5 = sc(42, null, (f, s0, s1) => {
  const st = c(42, 'strange'), re = c(43, 'refuse'), k = ramp(f, re - 2, re + 10);
  return {
    m: 'forge', cam: [[s0, {z: 1.0, y: 540}], [re, {z: 1.15, x: 1060, y: 620}], [s1 + 10, {z: 1.3, x: 1120, y: 660}]], sh: [[re, 12]], pc: '#ffb060', L: [{x: 1120, y: 700, r: 520, c: '#ffcf80', k: 0.8}, {x: 440, y: 360, r: 420, k: 0.4}],
    el: <>
      <Hills y={800} amp={70} col="#5c2a26" f={f} seed={2} />
      <Brahma x={430} y={1080} s={1.7} f={f} aR={[mix(60, 74, pulse(f, st, 5, 30)), 6]} halo={0.6} tilt={6} />
      <Gnd y={900} col="#4a2024" />
      {[0, 1, 2, 3, 4].map((i) => <Ant key={i} x={900 + i * 190 - (i % 2) * 40} y={900 + (i % 2) * 34} s={1.15 - 0.1 * (i % 2)} f={f} flip={f < re + 2 + i * 2} r={0} no={i === 0 ? k : 0.7 * k} walk={k * (1 - ramp(f, re + 14, re + 24))} ph={i * 2} />)}
      {f > re && <g transform={`translate(1180 560) scale(${pop(f, re, 12)}) rotate(${-8})`}><path d={ribbon([[-70, -70], [70, 70]], 30, 30)} fill="#b8342a" filter="url(#p1)" /><path d={ribbon([[70, -70], [-70, 70]], 30, 30)} fill="#b8342a" filter="url(#p1)" /></g>}
    </>,
  };
});
// 44-45 as terrible as parting a mother from her child
const A6 = sc(44, null, (f, s0, s1) => {
  const sl = c(44, 'sleep'), si = c(44, 'sin'), pa = c(45, 'parting'), mo = c(45, 'mother'), ch = c(45, 'child'), k = ramp(f, pa, ch + 14), show = ramp(f, sS(45) - 12, sS(45) + 4);
  return {
    a: 'void', b: 'storm', k: show, cam: [[s0, {z: 1.15, y: 560}], [si, {z: 1.3, y: 540}], [sS(45), {z: 1.05, y: 540}], [s1 + 10, {z: 1.0, y: 540}]], sh: [[si, 10]], pc: '#d8ecff', L: [{x: 960, y: 480, r: 560, c: mixHex('#c9b8ff', '#ffe0b0', show), k: 0.7}, {x: 960, y: 420, r: 620, c: '#ff5a3a', k: 0.9 * ramp(f, si - 26, si) * (1 - show)}],
    el: <>
      <Ridge y={810} amp={110} col={mixHex('#272044', '#2a4658', show)} off={300} seed={2} />
      <Gnd y={900} col={mixHex('#2f2752', '#2a4252', show)} />
      {show < 0.99 && <g opacity={1 - show}>{ramp(f, si - 30, si) > 0.01 && <g opacity={0.4 * ramp(f, si - 30, si)} transform="translate(960 1010) scale(2)"><SleepV x={0} y={0} f={f} lean={0} bow={false} halo={1} /></g>}<SleepV x={960} y={910} s={1.3} f={f} halo={0.4 + 0.4 * pulse(f, sl, 6, 30)} /><Ant x={420} y={905} s={1.2} f={f} no={0.6} /><Ant x={1500} y={905} s={1.2} f={f} flip no={0.6} ph={3} /><Ring x={960} y={440} r={560} k={lin(f, si, si + 26)} col="#ff8a5a" w={16} /></g>}
      <g opacity={show}>
        <path d={poly([[960 - 6 - 210 * k, 1400], [960 - 6 - 190 * k, 900], [960 + 6 + 190 * k, 900], [960 + 6 + 210 * k, 1400]])} fill="#0f2028" />
        <Lakshmi x={820 - 260 * k} y={910} s={1.0} f={f} cloth="#c8743a" cloth2="#e8b23a" head="veil" halo={0.3} aR={[mix(40, 84, k), 0]} bend={5 * k} o={ramp(f, sS(45) - 8, mo)} />
        <God i={3} x={1040 + 240 * k} y={910} s={0.5} f={f} head="none" halo={0} collar={false} aL={[mix(60, 110, k), 0]} />
        <path d={ribbon(bez([960 - 100 * k, 620], [960, 660 + 50 * k], [960, 700], [1010 + 220 * k, 730], 12), 6, 6)} fill="#ffd36b" opacity={1 - ramp(k, 0.55, 0.8)} />
      </g>
    </>,
  };
});
// 46 why would we do it for nothing?
const A7 = sc(46, null, (f, s0, s1) => {
  const w = c(46, 'why'), n = c(46, 'nothing');
  return {
    m: 'forge', cam: [[s0, {z: 1.1, y: 580}], [s1 + 10, {z: 1.28, y: 600}]], pc: '#ffb060', L: [{x: 960, y: 620, r: 560, c: '#ffcf80', k: 0.9}],
    el: <><Hills y={800} amp={70} col="#5c2a26" f={f} seed={4} /><Gnd y={880} col="#4a2024" />
      <Ant x={760} y={885} s={2.4} f={f} no={pulse(f, w, 5, 40)} r={-9 * ramp(f, w - 6, w + 10)} chew={0.8} />
      <g transform="translate(1390 640)" opacity={ramp(f, w, n)}><path d={ell(0, 60, 190, 44)} fill="#a8743e" filter="url(#p1)" /><path d={ell(0, 50, 158, 30)} fill="#6e3f22" /><path d={ell(0, 20, 120, 60)} fill="none" stroke="#ffd36b" strokeWidth={6} strokeDasharray="18 16" strokeDashoffset={f} opacity={ramp(f, n - 4, n + 6)} /></g>
    </>,
  };
});
// 47 the smallest creatures ask if it is wrong
const A8 = sc(47, null, (f, s0, s1) => {
  const sm = c(47, 'smallest'), on = c(47, 'only'), wr = c(47, 'wrong');
  return {
    m: 'heaven', cam: [[s0, {z: 1.9, y: 820}], [on, {z: 1.05, y: 560}], [s1 + 10, {z: 1.0, y: 540}]], sh: [[wr, 7]], pc: '#ffd77a', L: [{x: 960, y: 860, r: 420, c: '#fff0c0', k: 0.9}, {x: 960, y: 300, r: 800, k: 0.4}],
    el: <>
      {[250, 620, 1300, 1670].map((x, i) => <God key={i} i={i} x={x} y={1010} s={1.75} f={f + i * 9} halo={0.35} tilt={(x < 960 ? 1 : -1) * mix(4, 16, ramp(f, wr - 6, wr + 10))} />)}
      <Gnd y={900} col="#5f411f" />
      <Glow x={960} y={850} r={200} k={0.35 + 0.3 * pulse(f, sm, 6, 40)} />
      {[0, 1, 2].map((i) => <Ant key={i} x={820 + i * 150} y={905 + (i % 2) * 14} s={0.62} f={f} r={-12 * ramp(f, wr - 10, wr)} ph={i} chew={0.5} />)}
      <Ring x={960} y={860} r={700} k={lin(f, wr, wr + 30)} w={14} />
    </>,
  };
});
// 48-49 Brahma does what the powerful have always done
const B1 = sc(48, null, (f, s0, s1) => {
  const po = c(48, 'powerful'), of = c(49, 'offers'), sh = c(49, 'share'), k = out(f, of - 6, of + 14);
  return {
    m: 'heaven', cam: [[s0, {z: 1.0, y: 500}], [po, {z: 1.15, y: 440}], [of, {z: 1.05, x: 1040, y: 560}], [s1 + 10, {z: 1.35, x: 1180, y: 680}]], pc: '#ffd77a', L: [{x: 760, y: 400, r: 460, k: 0.6 + 0.4 * pulse(f, po, 6, 40)}, {x: 1210, y: 720, r: 320, c: '#ffd36b', k}],
    el: <><Hills y={820} amp={90} col="#704e25" f={f} seed={6} /><Gnd y={910} col="#5f411f" />
      <Brahma x={760} y={920} s={1.2} f={f} bend={16 * k} halo={0.6 + 0.4 * ramp(f, po - 8, po)} aR={[mix(14, 56, k), mix(8, 6, k)]} />
      <g opacity={k}><Glow x={1190} y={770} r={110} k={0.5 * k} /><path d={blob([[1110, 780], [1130, 850], [1190, 872], [1250, 850], [1270, 780]])} fill="#b8622e" filter="url(#p1)" /><path d={ell(1190, 780, 80, 20)} fill="#ffd36b" /><path d={blob([[1140, 780], [1160, 742], [1200, 728 - 6 * pulse(f, sh, 4, 30)], [1230, 750], [1240, 782]])} fill="#ffe49a" /></g>
      {[0, 1, 2].map((i) => <Ant key={i} x={mix(1640, 1370, ramp(f, of, sh + 10)) + i * 170} y={912 + (i % 2) * 16} s={0.85} f={f} flip walk={1 - ramp(f, sh, sh + 12)} ph={i * 2} r={0} />)}
    </>,
  };
});
// 50 whatever butter spills outside the fire will be yours
const B2 = sc(50, null, (f, s0, s1) => {
  const bu = c(50, 'butter'), sp = c(50, 'spills'), ou = c(50, 'outside'), yo = c(50, 'yours'), t = ramp(f, bu - 6, bu + 12), p = ramp(f, bu + 6, sp + 10);
  return {
    m: 'forge', cam: [[s0, {z: 1.0, x: 820, y: 520}], [ou, {z: 1.15, x: 1040, y: 600}], [s1 + 10, {z: 1.4, x: 1240, y: 690}]], pc: '#ff9a3a', pn: 34, L: [{x: 740, y: 620, r: 560, c: '#ff9a3a', k: 0.9}, {x: 1300, y: 860, r: 300, c: '#ffd36b', k: ramp(f, ou, yo)}],
    el: <><Hills y={800} amp={60} col="#5c2a26" f={f} seed={3} /><Gnd y={900} col="#4a2024" />
      <Altar x={700} y={905} s={1.45} f={f} fire={1} />
      <path d={blob([[1130, 900], [1180, 880], [1300, 874], [1400, 884], [1450, 902], [1300, 922], [1180, 918]])} transform={`translate(${1250 * (1 - p)} ${900 * (1 - p)}) scale(${p})`} fill="#ffd36b" filter="url(#p0)" />
      <Ghee x={1350} y={450} s={1.25} tip={t} pour={p} f={f} len={350} />
      {[0, 1, 2, 3].map((i) => <Ant key={i} x={mix(2100, 1440, ramp(f, ou - 6, yo + 8)) + i * 150} y={912 + (i % 2) * 18} s={0.75} f={f} flip walk={1 - ramp(f, yo, yo + 12)} chew={ramp(f, yo, yo + 6)} ph={i * 1.4} />)}
    </>,
  };
});
// 51 the ants begin to eat
const B3 = sc(51, null, (f, s0, s1) => {
  const be = c(51, 'begin'), e = c(51, 'eat');
  return {
    m: 'storm', cam: [[s0, {z: 1.0, y: 560}], [s1 + 10, {z: 1.3, x: 1000, y: 700}]], sh: [[e, 6]], pc: '#ffb060', L: [{x: 1000, y: 700, r: 560, c: '#ffcf80', k: 0.8}],
    el: <><Hills y={820} amp={50} col="#2a4658" f={f} seed={7} /><Gnd y={880} col="#22384a" />
      <BowFoot x={960} y={890} s={1.15} f={f} eat={0.3 * ramp(f, be, s1)} />
      {[0, 1, 2, 3].map((i) => <Ant key={i} x={mix(1900, 1140, out(f, s0 - 10 + i * 4, e + i * 3)) + i * 190} y={895 + (i % 2) * 24} s={1.15} f={f} flip walk={1 - ramp(f, e - 4, e + 6 + i * 3)} chew={i === 0 ? ramp(f, e - 6, e) : 0} ph={i} />)}
      <Ant x={mix(-100, 760, out(f, s0, e + 6))} y={900} s={1.15} f={f} walk={1 - ramp(f, e, e + 8)} chew={ramp(f, e, e + 6)} ph={5} />
    </>,
  };
});
// 52-53 can you see it? a god asleep on a loaded weapon
const S1 = sc(52, null, (f, s0, s1) => {
  const se = c(52, 'see'), lo = c(53, 'loaded'), we = c(53, 'weapon'), k = ramp(f, lo - 6, we + 6);
  return {
    m: 'void', cam: [[s0, {z: 0.92, y: 520}], [se, {z: 1.0, y: 520}], [s1 + 10, {z: 1.3, y: 580}]], pc: '#c9b8ff', L: [{x: 960, y: 480, r: 640, k: 0.8}, {x: 900, y: 680, r: 380, c: '#ff7a2a', k}],
    el: <><Moon0 f={f} /><Ridge y={800} amp={110} col="#272044" off={300} seed={2} /><Gnd y={890} col="#2f2752" />
      <SleepV x={960} y={900} s={1.45} f={f} halo={0.5} glow={0.2 + 0.8 * k} hum={0.4 + k} />
      <AntLine x0={1080} x1={2000} y={912} n={7} s={0.26} f={f} speed={1.4} flip />
    </>,
  };
});
const Moon0: React.FC<{f: number}> = ({f}) => <g>{Array.from({length: 24}, (_, i) => <path key={i} d={circ(1920 * hash(i, 1), 460 * hash(i, 2), 2 + 3 * hash(i, 3) * (1 + Math.sin(f / 9 + i)))} fill="#f4ecd0" />)}</g>;
// 54 the gods hold their breath
const S2 = sc(54, null, (f, s0, s1) => {
  const h = c(54, 'holding'), xs = [300, 730, 1190, 1620];
  return {
    m: 'void', cam: [[s0, {z: 1.0, y: 520}], [s1 + 10, {z: 1.14, y: 480}]], pc: '#c9b8ff', L: [{x: 960, y: 380, r: 800, k: 0.8}],
    el: <><Clouds f={f} y={260} col="#302852" n={8} r={150} seed={2} />
      {xs.map((x, i) => <God key={i} i={i} x={x} y={1130 - 16 * ramp(f, h, h + 12)} s={1.45} f={0} halo={0.5} tilt={x < 960 ? 9 : -9} aL={x < 960 ? [14, 6] : [34, 128]} aR={x < 960 ? [34, 128] : [14, 6]} />)}
      <Ring x={960} y={480} r={900} k={lin(f, h, h + 34)} col="#e8dcff" />
    </>,
  };
});
// 55 down in the dust, the tiny sound of chewing
const S3 = sc(55, null, (f, s0, s1) => {
  const d = c(55, 'dust'), ti = c(55, 'tiny'), ch = c(55, 'chewing');
  return {
    m: 'storm', cam: [[s0, {z: 0.9, y: 260}], [d, {z: 1.1, y: 660}], [s1 + 10, {z: 1.4, x: 1040, y: 730}]], pc: '#ffb060', L: [{x: 1040, y: 760, r: 520, c: '#ffcf80', k: 0.85}],
    el: <><Hills y={820} amp={50} col="#2a4658" f={f} seed={7} /><Gnd y={880} col="#22384a" />
      <BowFoot x={960} y={890} s={1.3} f={f} eat={mix(0.3, 0.75, ramp(f, d, s1))} hum={0.5} />
      <Ant x={1200} y={898} s={1.5} f={f} flip chew={1} /><Ant x={1500} y={930} s={1.3} f={f} flip walk={0.5} ph={2} /><Ant x={690} y={905} s={1.4} f={f} chew={1} ph={4} />
      {[0, 1, 2, 3].map((i) => { const u = lin((f - ti + i * 8) % 32, 0, 32); return f > ti ? <path key={i} d={circ(1050, 800, 40 + 230 * u)} fill="none" stroke="#ffd36b" strokeWidth={7 * (1 - u)} opacity={(1 - u) * ramp(f, ti, ch)} /> : null; })}
      {Array.from({length: 10}, (_, i) => { const u = ((f + i * 7) % 30) / 30; return <path key={i} d={circ(1030 + 130 * (hash(i, 1) - 0.4) * u, 830 - 90 * Math.sin(Math.PI * u) * hash(i, 2) + 60 * u, 5)} fill="#e0b070" opacity={1 - u} />; })}
    </>,
  };
});
// 56 the wood gives way
const S4 = sc(56, null, (f, s0, s1) => {
  const g = c(56, 'gives'), k = ramp(f, g - 4, g + 12);
  return {
    m: 'gore', cam: [[s0, {z: 1.5, x: 980, y: 780}], [s1 + 10, {z: 2.0, x: 985, y: 800}]], sh: [[g, 14]], pc: '#ff8a4a', L: [{x: 980, y: 800, r: 420, c: '#ff8a3a', k: 0.7 + 0.3 * k}, {x: 960, y: 500, r: 900, c: '#ff9a6a', k: 0.5}],
    el: <><Gnd y={880} col="#45201a" />
      <g transform={`rotate(${-5 * k} 960 890)`}><BowFoot x={960} y={890} s={1.3} f={f} eat={mix(0.75, 1, k)} glow={0.4 + 0.6 * k} hum={1.4} /></g>
      <path d={ribbon([[930, 806], [956, 790], [968, 812], [1000, 798]], 3 + 9 * k, 2)} fill="#fff0c0" opacity={k} filter="url(#glow)" />
      <Shatter x={1000} y={810} t={g} f={f} col="#c07a3a" n={14} s={0.45} />
      <Ant x={1230} y={900} s={1.3} f={f} flip walk={k} />
    </>,
  };
});
// 57 ten thousand years of war could not
const S5 = sc(57, null, (f, s0, s1) => {
  const w = c(57, 'war'), no = c(57, 'not'), k = ramp(f, no - 4, no + 12);
  return {
    m: 'blood', cam: [[s0, {z: 0.95, y: 520}], [s1 + 10, {z: 1.12, y: 500}]], sh: [[w, 12]], pc: '#ff8a4a', pn: 34, L: [{x: 960, y: 420, r: 560, c: '#ffd77a', k: 0.7 + 0.3 * k}],
    el: <><Ridge y={800} amp={90} col="#541d1b" off={200} seed={3} /><Gnd y={905} col="#451818" />
      {[-3, -2, -1, 1, 2, 3].map((q, i) => { const sd = Math.sign(q); return <DemonH key={q} x={960 + q * 235 + sd * mix(0, 170, k)} y={920 + 10 * (i % 2)} s={0.85} f={f + i * 11} flip={sd > 0} bend={-sd * sd * 24 * k} aR={[mix(110, 40, k), 20]} holdR={<Sword s={1.2} />} skin={['#4a6a44', '#5a3a5a', '#6a3a2a'][i % 3]} />; })}
      <Vishnu x={960} y={925} s={1.15} f={f} halo={0.9} />
      <Ring x={960} y={560} r={900} k={lin(f, no, no + 28)} w={18} />
    </>,
  };
});
// 58 less than a heartbeat
const S6 = sc(58, null, (f, s0, s1) => {
  const le = c(58, 'less'), h = c(58, 'heartbeat'), b = pulse(f, le, 4, 14) + pulse(f, le + 9, 4, 14) * 0.6 + pulse(f, h, 4, 14) + pulse(f, h + 9, 4, 14) * 0.6;
  return {
    m: 'dark', cam: [[s0, {z: 1.5, y: 470}], [s1 + 10, {z: 1.95, y: 430}]], pc: '#ffcf80', L: [{x: 960, y: 420, r: 560, c: '#ffb060', k: 0.75 + 0.25 * b}, {x: 960, y: 700, r: 900, c: '#8a6aa8', k: 0.6}],
    el: <><Gnd y={890} col="#3a2f42" /><SleepV x={960} y={900} s={1.5} f={f} halo={0.45 + 0.3 * b} glow={0.7} hum={1.6} /><Glow x={960} y={640} r={80 + 40 * b} k={0.5 * b} col="#ff6a4a" /></>,
  };
});
// 59 the string tears loose
const S7 = sc(59, null, (f, s0, s1) => {
  const lo = c(59, 'loose'), le = c(59, 'leaps'), sp = c(59, 'splits'), sk = c(59, 'sky'), hd = c(59, 'head'), cr = c(59, 'crown'), va = c(59, 'vanishes'), dk = c(59, 'dark');
  const t = lo, fly = f >= t, hx = mix(960, 1010, ramp(f, t, hd)), up = out(f, t, hd + 20), away = ramp(f, cr + 8, dk + 14);
  const x = hx + 620 * away, y = 372 - 330 * up - 260 * away, z = mix(1.5, 0.12, away) * (1 + 0.55 * ramp(f, hd - 10, hd + 8) * (1 - away));
  const crk = ramp(f, sp - 3, sp + 8) * (1 - ramp(f, hd, va));
  return {
    a: 'storm', b: 'dark', k: ramp(f, cr, dk), cam: [[s0, {z: 1.45, y: 520}], [t, {z: 1.6, y: 500}], [t + 14, {z: 0.95, y: 440}], [sp, {z: 0.92, y: 330}], [hd, {z: 1.1, y: 200}], [cr, {z: 1.25, x: 990, y: 110}], [dk, {z: 1.0, x: 1200, y: 60}], [s1 + 10, {z: 0.95, x: 1200, y: 60}]],
    sh: [[t, 30], [le, 14], [sp, 24]], pc: '#d8ecff', pn: 30, L: [{x: 960, y: 420, r: 620, k: 0.7}, {x, y, r: 420, c: '#ffd77a', k: fly ? 0.8 * (1 - 0.6 * away) : 0}, {x: 1100, y: 200, r: 900, c: '#8a7ac8', k: 0.6 * ramp(f, cr, dk)}],
    front: <><Flash f={f} t={t} k={0.95} /><Flash f={f} t={sp} k={0.6} col="#d8ecff" /></>,
    el: <>
      <Moon0 f={f} />
      <Clouds f={f} y={60} col="#2a4658" n={9} r={140} seed={4} o={1 - ramp(f, cr, dk) * 0.6} />
      {/* the sky splits */}
      <g opacity={crk}><path d={poly([[930, -700], [990, -700], [1030 + 30 * crk, -380], [970 + 40 * crk, -160], [1040 + 30 * crk, 120], [985, 420], [1000, 110], [930 - 20 * crk, -160], [985 - 20 * crk, -390]])} fill="#fff4d0" filter="url(#glow)" /></g>
      <Bolt x={980} y={-100} ang={2.3} len={760} f={f} k={crk} seed={2} /><Bolt x={1000} y={-100} ang={0.8} len={760} f={f} k={crk} seed={5} />
      <Ridge y={810} amp={110} col="#1f3444" off={300} seed={2} /><Gnd y={890} col="#22384a" />
      <SleepV x={960} y={900} s={1.5} f={f} headless={fly} bow={!fly} halo={0.45} hum={2} glow={0.6} />
      {fly && <GreatBow x={mix(960, 640, ramp(f, t, sk))} y={924 - 900 * out(f, t, le + 22) + 560 * ramp(f, sp + 6, hd + 30)} s={1.5} r={mix(0, -230, ramp(f, t, hd + 20))} k={1 - out(f, t, t + 5)} t={(f - t) / 30} f={f} />}
      {fly && <><g opacity={0.5 * (1 - away)} style={{mixBlendMode: 'screen'}}><path d={ribbon([[960, 460], [x, y + 60 * z]], 10, 90 * z)} fill="#ffd36b" filter="url(#soft)" /></g><VHead x={x} y={y} s={z} r={mix(0, 26, up) + 200 * away * away} f={f} halo={0.7 * (1 - away)} o={1 - ramp(f, dk, dk + 16)} /></>}
      <Ring x={960} y={420} r={1100} k={lin(f, t, t + 28)} w={30} /><Ring x={x} y={y} r={160} k={lin(f, dk, dk + 24)} col="#ffd36b" />
    </>,
  };
});
// 60-61 mountains tremble, burning stones fall
const G1 = sc(60, null, (f, s0, s1) => {
  const m = c(60, 'mountains'), tr = c(60, 'tremble'), bu = c(61, 'burning');
  const w = pulse(f, tr, 4, 50);
  return {
    m: 'blood', cam: [[s0, {z: 1.0, y: 500}], [bu, {z: 1.08, y: 520}], [s1 + 10, {z: 1.15, y: 540}]], sh: [[m, 20], [tr, 26], [bu + 20, 12]], pc: '#ff8a4a', pn: 40, L: [{x: 960, y: 860, r: 800, c: '#ff6a2a', k: 0.8}],
    el: <>
      <g transform={`rotate(${1.6 * w * Math.sin((f - tr) / 5)} 960 900)`}><Peaks y={850} col="#722a21" snow="#e8c8b0" h={640} seed={3} /></g>
      <g transform={`rotate(${-1.4 * w * Math.sin((f - tr) / 5 + 1)} 960 900)`}><Peaks y={900} col="#541d1b" snow="#c89a88" h={420} seed={8} /></g>
      <Meteors f={f} t0={bu - 16} n={10} gy={900} />
      <Gnd y={900} col="#3a1414" />
      {[0, 1, 2, 3].map((i) => { const x = 330 + i * 420; return <Glow key={i} x={x} y={890} r={120} k={0.5 * ramp(f, bu + 10 + i * 8, bu + 24 + i * 8)} col="#ff7a2a" />; })}
    </>,
  };
});
// 62 the light comes back; Brahma and Shiva weep
const G2 = sc(62, null, (f, s0, s1) => {
  const li = c(62, 'light'), br = c(62, 'brahma'), sh = c(62, 'shiva'), bo = c(62, 'body'), we = c(62, 'weep'), k = ramp(f, li - 6, li + 26);
  return {
    a: 'dark', b: 'storm', k, cam: [[s0, {z: 1.05, y: 560}], [br, {z: 1.0, y: 540}], [bo, {z: 1.15, y: 560}], [s1 + 10, {z: 1.3, y: 520}]], pc: '#d8ecff', L: [{x: 960, y: 420, r: 700, c: '#ffe9c8', k: 0.25 + 0.5 * k}],
    el: <><path d={poly([[840, -300], [1080, -300], [1320, 900], [600, 900]])} fill="#fff0d0" opacity={0.14 * k} />
      <Ridge y={810} amp={110} col="#223a4b" off={300} seed={2} /><Gnd y={890} col="#2a4252" />
      <SleepV x={960} y={900} s={1.2} f={f} headless bow={false} />
      <GreatBow x={1130} y={930} s={1.1} r={82} k={0} t={3} f={f} />
      <Brahma x={mix(330, 520, ramp(f, br - 8, br + 14))} y={915} s={1.05} f={f} o={ramp(f, br - 10, br + 6)} bend={14 * ramp(f, bo, we + 10)} tilt={16 * ramp(f, bo, we)} aR={[mix(12, 44, ramp(f, we - 8, we + 8)), mix(8, 128, ramp(f, we - 8, we + 8))]} halo={0.4} />
      <Shiva x={mix(1590, 1400, ramp(f, sh - 8, sh + 14))} y={915} s={1.05} f={f} o={ramp(f, sh - 10, sh + 6)} bend={-14 * ramp(f, bo, we + 10)} tilt={-16 * ramp(f, bo, we)} aL={[mix(12, 44, ramp(f, we - 8, we + 8)), mix(8, 128, ramp(f, we - 8, we + 8))]} halo={0.4} />
      {[668, 690].map((x, i) => <Tear key={x} x={x} y={410} t={we - 2 + i * 12} f={f} gy={470} s={1.5} />)}{[1252, 1230].map((x, i) => <Tear key={x} x={x} y={410} t={we + 4 + i * 12} f={f} gy={470} s={1.5} />)}
    </>,
  };
});
// 63-65 who did this? no demon, no enemy
const G3 = sc(63, null, (f, s0, s1) => {
  const w = c(63, 'who'), d = c(64, 'demon'), h = c(64, 'here'), e = c(65, 'enemy');
  const cut = (x: number, t: number, off: number, i: number) => f < t - 10 ? null : (
    <g opacity={1 - ramp(f, off, off + 16)} transform={`translate(0 ${200 * ramp(f, off, off + 20)})`}><DemonH x={x} y={960} s={1.35} f={f} skin={i ? '#7a3a2a' : '#4a6a44'} aR={[80, 40]} aL={[60, 40]} holdR={<Sword s={1.3} />} flip={i > 0} o={0.85 * ramp(f, t - 10, t + 2)} /></g>);
  return {
    m: 'void', cam: [[s0, {z: 1.0, y: 540}], [d, {z: 1.05, x: 860, y: 520}], [e, {z: 1.05, x: 1060, y: 520}], [s1 + 10, {z: 1.0, y: 540}]], pc: '#c9b8ff', L: [{x: 960, y: 460, r: 700, k: 0.7}, {x: 960, y: 330, r: 260, c: '#ff9a4a', k: pulse(f, w, 6, 40)}],
    el: <><Ridge y={810} amp={110} col="#272044" off={300} seed={2} />
      {cut(460, d - 4, h + 2, 0)}{cut(1460, e, e + 14, 1)}
      <Gnd y={890} col="#2f2752" /><SleepV x={960} y={900} s={1.1} f={f} headless bow={false} />
      {[[460, d], [1460, e]].map(([x, t], i) => <path key={i} d={ell(x, 610, 170, 330)} fill="none" stroke="#c9b8ff" strokeWidth={6} strokeDasharray="24 20" strokeDashoffset={f} opacity={0.8 * ramp(f, t + 14, t + 26)} />)}
    </>,
  };
});
// 66-68 the worst answer there is: we did
const G4 = sc(66, null, (f, s0, s1) => {
  const wo = c(66, 'worst'), w = c(67, 'we'), sa = c(68, 'sacrifice'), th = c(68, 'this'), k = out(f, wo - 10, w), xs = [340, 660, 1260, 1580];
  return {
    a: 'void', b: 'blood', k: ramp(f, w - 6, w + 14) * 0.85, cam: [[s0, {z: 1.0, y: 540}], [wo, {z: 1.1, y: 560}], [w, {z: 1.18, y: 500}], [sa, {z: 1.0, y: 540}], [s1 + 10, {z: 1.1, y: 540}]], sh: [[w, 20]], pc: '#ff9a6a', L: [{x: 960, y: 560, r: 760, c: '#ffb088', k: 0.6 + 0.4 * ramp(f, w - 2, w + 6)}],
    el: <><Ridge y={810} amp={110} col="#3a2040" off={300} seed={2} />
      <g opacity={ramp(f, sa - 10, sa + 4)}><Altar x={960} y={905} s={0.8} f={f} fire={1 - 0.85 * ramp(f, th - 4, th + 16)} /></g>
      <Gnd y={905} col="#3a2030" />
      <g opacity={1 - ramp(f, sa - 14, sa)}><SleepV x={960} y={910} s={0.85} f={f} headless bow={false} /></g>
      {xs.map((x, i) => { const hy = 910 - 1.25 * 330; return <g key={i}><God i={i} x={x} y={920} s={1.25} f={f + i * 7} halo={0.4 * (1 - k)} tilt={(x < 960 ? 1 : -1) * 18 * k} bend={(x < 960 ? 1 : -1) * 6 * k} aL={[mix(12, 22, k), mix(8, -112, k)]} aR={[mix(12, 22, k), mix(8, -112, k)]} /><Glow x={x} y={hy} r={70} k={0.55 * ramp(f, w - 3, w + 5)} col="#ff5a2a" /></g>; })}
      <Ring x={960} y={560} r={1000} k={lin(f, w, w + 30)} col="#ff9a6a" w={22} />
    </>,
  };
});
// 69 Brihaspati: tears will not mend a body
const G5 = sc(69, null, (f, s0, s1) => {
  const b = c(69, 'brihaspati'), te = c(69, 'tears'), me = c(69, 'mend');
  return {
    m: 'dawn', cam: [[s0, {z: 1.0, y: 520}], [te, {z: 1.15, x: 1120, y: 560}], [s1 + 10, {z: 1.2, x: 1000, y: 540}]], pc: '#fff0c0', L: [{x: 700, y: 420, r: 480, c: '#fff0c0', k: 0.8}],
    el: <><Hills y={820} amp={80} col="#d89a6a" f={f} seed={4} /><Gnd y={905} col="#b87a54" />
      <Brihaspati x={700} y={920} s={1.12} f={f} aR={[mix(14, 78, out(f, te - 6, te + 10)), 14]} aL={[20, 100]} halo={0.4 + 0.5 * ramp(f, b - 4, b + 10)} />
      <g><God i={1} x={1180} y={940} s={1.0} f={f} pose="kneel" tilt={-16} aL={[34, 128]} halo={0.3} /><God i={3} x={1480} y={940} s={1.0} f={f + 9} pose="kneel" tilt={-16} aL={[34, 128]} halo={0.3} /></g>
      {[1130, 1430].map((x, i) => <Tear key={x} x={x} y={560} t={te - 20 + i * 10} f={f} gy={370} s={1.7} />)}
      {[1130, 1430].map((x, i) => <Ring key={'r' + i} x={x} y={930} r={130} k={((f + 20 - i * 10) % 34) / 34} col="#8fc0d8" w={7} />)}
      <Ring x={700} y={380} r={400} k={lin(f, me, me + 26)} col="#e9873a" />
    </>,
  };
});
// 70 Brahma, who once lost a head of his own, turns to the only power left
const G6 = sc(70, null, (f, s0, s1) => {
  const lo = c(70, 'lost'), hd = c(70, 'head'), tu = c(70, 'turns'), po = c(70, 'power'), k = ramp(f, lo - 2, hd + 24), up = ramp(f, tu, po + 8), sk = '#c9773a';
  const hY = 920 - 1.25 * 535;
  return {
    a: 'heaven', b: 'dawn', k: 0.8 * ramp(f, tu, po + 14), cam: [[s0, {z: 1.0, y: 520}], [lo, {z: 1.15, y: 290}], [tu, {z: 1.2, y: 420}], [s1 + 10, {z: 0.98, y: 480}]], sh: [[lo + 2, 12]], pc: '#ffe9a8', L: [{x: 960, y: 260, r: 460, k: 0.6}, {x: 960, y: -60, r: 900, c: '#fff4d0', k: up}],
    el: <>
      {Array.from({length: 9}, (_, i) => <path key={i} d={ribbon([[960, -260], [960 + 1500 * Math.cos(Math.PI * (0.14 + 0.09 * i) + f / 900), -260 + 1500 * Math.sin(Math.PI * (0.14 + 0.09 * i) + f / 900)]], 10, 120)} fill="#fff4d0" opacity={0.3 * up} />)}
      <Hills y={840} amp={80} col="#a8743e" f={f} seed={2} /><Gnd y={905} col="#7a5230" />
      <Brahma x={960} y={920} s={1.25} f={f} halo={0.7} tilt={0} aL={[mix(14, 130, up), mix(8, 30, up)]} aR={[mix(14, 130, up), mix(8, 30, up)]} />
      {/* the fifth head, long ago */}
      <g transform={`translate(${960 + 560 * k} ${hY - 235 - 170 * Math.sin(Math.PI * k) + 420 * k * k}) rotate(${260 * k}) scale(1.05)`} opacity={(1 - ramp(k, 0.75, 1)) * ramp(f, s0 + 14, lo - 14) }><g filter="url(#p1)"><path d={circ(0, 0, 42)} fill={sk} /><path d={poly([[-26, 18], [26, 18], [0, 78]])} fill="#efe6d6" /><path d={poly([[-44, -26], [-30, -70], [0, -110], [30, -70], [44, -26]])} fill={C.gold} /></g></g>
      <path d={ribbon([[700, hY - 330], [1230, hY - 120]], 3, 16)} fill="#fff4d0" opacity={pulse(f, lo, 3, 16)} filter="url(#glow)" />
    </>,
  };
});
// 71-72 the Goddess, Mahamaya, mother of everything
const G7 = sc(71, null, (f, s0, s1) => {
  const g = c(71, 'goddess'), m = c(72, 'mahamaya'), ev = c(72, 'everything'), k = out(f, g - 6, g + 22);
  return {
    m: 'dawn', cam: [[s0, {z: 1.25, y: 460}], [m, {z: 1.0, y: 520}], [s1 + 10, {z: 0.94, y: 520}]], sh: [[g, 10]], pc: '#fff0c0', pn: 40, L: [{x: 960, y: 420, r: 700, c: '#fff4d0', k: 0.4 + 0.5 * k}], front: <Flash f={f} t={g} k={0.45} />,
    el: <>
      <Halo x={960} y={430} r={mix(100, 330, k)} k={0.75} f={f} col="#ffc85a" />
      {Array.from({length: 11}, (_, i) => { const a = (i / 11) * Math.PI * 2 + f / 260, q = out(f, m + i * 2, ev + 10 + i * 2), rx = 660 * q, ry = 380 * q; return q > 0.02 ? <g key={i} filter="url(#p1)"><path d={circ(960 + rx * Math.cos(a), 480 + ry * Math.sin(a), 34 + 18 * hash(i, 2))} fill={['#3d7a8a', '#c8743a', '#6a7f4a', '#8a4a6a', '#d8a83a'][i % 5]} /><path d={ell(960 + rx * Math.cos(a), 480 + ry * Math.sin(a), 60, 10)} fill="none" stroke="#fff0c0" strokeWidth={4} opacity={0.6} /></g> : null; })}
      <Clouds f={f} y={980} col="#f0c090" n={9} r={130} seed={3} />
      <Goddess x={960} y={mix(1060, 960, k)} s={1.12} f={f} />
      <Lotus x={700} y={950} s={1.1} /><Lotus x={1220} y={950} s={1.1} />
      <Ring x={960} y={430} r={900} k={lin(f, m, m + 34)} w={18} />
    </>,
  };
});
export const VH2: SceneDef[] = [A1, A2, A3, A4, A5, A6, A7, A8, B1, B2, B3, S1, S2, S3, S4, S5, S6, S7, G1, G2, G3, G4, G5, G6, G7];
void Lion; void Dust; void ({} as P);
