/** Raktabija cast and props: demons, the Goddess, Kali, the Mothers and their mounts */
import React from 'react';
import {Figure, C, Halo, FigProps, Elephant, Horse} from './chars';
import {Sword, Trident, Discus, Conch} from './props';
import {poly, circ, ell, ribbon, bez, P, rays, line} from './geo';
import {mix, clamp, hash} from '../lib/anim';

export const R = {
  skin: '#4a3c3e', skinDk: '#33282b', cloth: '#1f1416', cloth2: '#6e1a18', horn: '#cdbb9c',
  blood: '#8e1116', bloodHi: '#c9261d', bloodDk: '#4a0a0d', ground: '#2a0d0f', groundHi: '#3a1214',
  kali: '#262a44', kaliHi: '#3a3f62', gold: '#e0a23a', ash: '#8a7a70',
};
type FP = Partial<FigProps> & {x: number; y: number; f: number};

/** head centre of a standing Figure (local units) */
export const HEAD_Y = -535;

/** a spiked iron mace */
export const Mace: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d={poly([[-8, 40], [8, 40], [9, -150], [-9, -150]])} fill="#3a2a22" />
    <path d={poly(Array.from({length: 16}, (_, i) => { const a = (i / 16) * Math.PI * 2; const r = i % 2 ? 40 : 60; return [r * Math.cos(a), -185 + r * Math.sin(a)] as P; }))} fill="#5e5250" />
    <path d={circ(-10, -195, 14)} fill="#8a7a74" opacity={0.6} />
  </g>
);
export const Spear: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d={poly([[-6, 60], [6, 60], [6, -300], [-6, -300]])} fill="#6b4a2a" />
    <path d={poly([[-20, -300], [0, -400], [20, -300], [0, -285]])} fill="#cfd3d8" />
  </g>
);
export const Axe: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d={poly([[-6, 60], [6, 60], [6, -240], [-6, -240]])} fill="#6b4a2a" />
    <path d={`M6,-250 Q90,-270 100,-190 Q60,-200 6,-180Z`} fill="#cfd3d8" />
  </g>
);
export const Noose: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}><path d={circ(0, -60, 44)} fill="none" stroke="#b89a6a" strokeWidth={9} /><path d={ribbon([[0, -16], [0, 40]], 9, 9)} fill="#b89a6a" /></g>
);
export const Vajra: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d={poly([[-8, -40], [8, -40], [8, 40], [-8, 40]])} fill={C.gold} />
    {[-1, 1].map((d) => <path key={d} d={poly([[0, d * 40], [-30, d * 90], [-12, d * 140], [0, d * 110], [12, d * 140], [30, d * 90]])} fill={C.goldHi} />)}
  </g>
);

/** Raktabija and every copy of him: ash-grey, horned, a spiked mace */
export const Demon = ({s = 1, ...p}: FP) => (
  <Figure s={s} d={p.d ?? 2} skin={R.skin} cloth={R.cloth} cloth2={R.cloth2} head="horns" collar {...p} aR={p.aR ?? [24, 30]} holdR={p.holdR ?? <Mace s={1.05} />} />
);
/** generic demon soldier (smaller, darker), and the demon lords */
export const Soldier = ({s = 0.6, i = 0, ...p}: FP & {i?: number}) => (
  <Figure s={s} d={1} skin={['#3a2e30', '#2f3a30', '#3a3040'][i % 3]} cloth="#1a1214" cloth2="#4a1a18" head={i % 2 ? 'horns' : 'turban'} {...p} holdR={p.holdR ?? <Spear s={0.8} />} />
);
export const Shumbha = (p: FP) => <Figure s={1.1} d={2} skin="#3a3552" cloth="#1c1428" cloth2="#7a2a8a" head="crown" collar {...p} holdR={p.holdR ?? <Sword s={1.2} />} />;
export const Nishumbha = (p: FP) => <Figure s={1.05} d={2} skin="#3c4a3a" cloth="#18201a" cloth2="#2a6a4a" head="crown" collar {...p} holdR={p.holdR ?? <Mace s={1} />} />;
export const General = ({i = 0, ...p}: FP & {i?: number}) => <Figure s={0.95} d={2} skin={['#5a3a2e', '#3a4a5a', '#4a4a3a'][i % 3]} cloth="#1a1214" cloth2={['#8a3a1a', '#1a4a6a', '#5a5a1a'][i % 3]} head="horns" collar {...p} holdR={p.holdR ?? <Sword s={1.1} />} />;

/** a paper lion: the Goddess's mount */
export const Lion: React.FC<{x: number; y: number; s?: number; f: number; o?: number; flip?: boolean; roar?: number}> = ({x, y, s = 1, f, o = 1, flip, roar = 0}) => {
  const br = 1 + 0.02 * Math.sin(f / 9);
  let mane = '';
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + 0.04 * Math.sin(f / 7 + i);
    const r0 = 70, r1 = 120 + 14 * Math.sin(i * 1.7) + 20 * roar;
    mane += poly([[Math.cos(a - 0.17) * r0, Math.sin(a - 0.17) * r0], [Math.cos(a) * r1, Math.sin(a) * r1], [Math.cos(a + 0.17) * r0, Math.sin(a + 0.17) * r0]]);
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o} filter="url(#p2)">
      <path d={ribbon(bez([-300, -170], [-380, -230], [-400, -300 + 20 * Math.sin(f / 8)], [-360, -340], 14), 20, 8)} fill="#a8742e" />
      <path d={poly([[-260, -40], [-250, 0], [-200, 0], [-190, -90]]) + poly([[120, -60], [110, 0], [170, 0], [180, -90]])} fill="#b07a32" />
      <path d={ell(-60, -150, 250 * br, 95)} fill="#c88a38" />
      <g transform={`translate(190 -230) rotate(${4 * Math.sin(f / 11) - 10 * roar})`}>
        <path d={mane} fill="#7a4a1e" />
        <path d={circ(0, 0, 78)} fill="#d39a44" />
        <path d={poly([[30, 20], [100, 34 - 10 * roar], [96, 60 + 30 * roar], [30, 52 + 10 * roar]])} fill="#5a1e14" />
        <path d={poly([[40, 30], [52, 46], [62, 30]]) + poly([[70, 32 - 6 * roar], [80, 48], [88, 33 - 6 * roar]])} fill="#f3e6cc" />
      </g>
    </g>
  );
};

/** Ambika: gold gown, crimson veil, four arms with weapons, sun halo, a third eye */
export const Goddess = ({sw = 0, dark = 0, big = 1, ...p}: FP & {sw?: number; dark?: number; big?: number}) => {
  const s = (p.s ?? 1.05) * big;
  return (
    <g opacity={p.o ?? 1}>
      <Halo x={p.x} y={p.y + s * HEAD_Y} r={180 * s} k={0.75 * (1 - 0.6 * dark)} f={p.f} col={dark > 0.5 ? '#ff5a2a' : '#ffb43a'} />
      <Figure d={2} gown skin={dark > 0.01 ? mixC('#c08050', '#15121e', dark) : '#c08050'} cloth="#e0a23a" cloth2="#a8261e" head="crown" collar arms4 halo={1} haloCol={dark > 0.5 ? '#ff7a3a' : undefined}
        aL={p.aL ?? [mix(40, 70, sw), 40]} aR={p.aR ?? [mix(170, 60, sw), mix(10, 20, sw)]} holdR={p.holdR ?? <Sword s={1.4} />} holdL={p.holdL ?? <Discus s={0.9} f={p.f} />}
        holdL2={<Trident s={0.75} />} holdR2={<Conch s={1} />} {...p} s={s} o={1} />
      <g style={{mixBlendMode: 'screen'}} filter="url(#glow)"><path d={ell(p.x, p.y + s * HEAD_Y - 8 * s, 7 * s, 12 * s)} fill="#ff5a2a" /></g>
    </g>
  );
};
export function mixC(a: string, b: string, u: number) {
  const q = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const A = q(a), B = q(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(u)).toString(16).padStart(2, '0')).join('');
}

/** a skull */
export const skull = (x: number, y: number, r: number) =>
  circ(x, y, r) + poly([[x - r * 0.6, y + r * 0.5], [x + r * 0.6, y + r * 0.5], [x + r * 0.45, y + r * 1.1], [x - r * 0.45, y + r * 1.1]]);
export const skullHoles = (x: number, y: number, r: number) => circ(x - r * 0.38, y + r * 0.05, r * 0.26) + circ(x + r * 0.38, y + r * 0.05, r * 0.26);

/** Kali: gaunt, blue-black, wild hair, tiger skin, skull garland, sword and noose, red eyes, tongue out.
 * parts: 0..1 reveals each feature in order (gaunt, tiger, skulls, sword/noose, eyes, mouth) */
export const Kali = ({parts = 1, mouth = 0.4, ...p}: FP & {parts?: number; mouth?: number}) => {
  const s = p.s ?? 1.05, x = p.x, y = p.y, f = p.f;
  const k = (i: number) => clamp(parts * 6 - i);
  const hy = y + s * HEAD_Y;
  let hair = '';
  for (let i = 0; i < 22; i++) {
    const a = Math.PI * (0.95 + (i / 21) * 1.1) + 0.06 * Math.sin(f / 6 + i);
    const len = (150 + 70 * hash(5, i, 1)) * s;
    hair += poly([[x + Math.cos(a - 0.1) * 40 * s, hy + Math.sin(a - 0.1) * 40 * s], [x + Math.cos(a) * len, hy + Math.sin(a) * len + 120 * s * (a > Math.PI * 1.5 ? 0 : 0.2)], [x + Math.cos(a + 0.1) * 40 * s, hy + Math.sin(a + 0.1) * 40 * s]]);
  }
  return (
    <g opacity={p.o ?? 1}>
      <path d={hair} fill="#120e18" filter="url(#p2)" />
      <Figure s={s} d={2} skin={R.kali} cloth={k(1) > 0.5 ? '#c8782a' : '#1a1622'} cloth2="#2a1a12" head="none" arms4
        bend={p.bend} tilt={p.tilt} flip={p.flip} f={f} x={x} y={y}
        aL={p.aL ?? [60, 50]} aR={p.aR ?? [150, 20]} holdR={k(3) > 0.3 ? <Sword s={1.4} /> : undefined} holdL={k(3) > 0.3 ? <Noose s={1} /> : undefined}
        holdL2={k(3) > 0.3 ? <g><path d={skull(0, -40, 26)} fill={C.bone} /></g> : undefined} />
      {/* gaunt ribs */}
      <g opacity={0.5 * k(0)}>
        {[0, 1, 2, 3].map((i) => <path key={i} d={ribbon(bez([x - 50 * s, y + s * (-430 + i * 26)], [x - 20 * s, y + s * (-445 + i * 26)], [x + 20 * s, y + s * (-445 + i * 26)], [x + 50 * s, y + s * (-430 + i * 26)], 8), 5 * s, 5 * s)} fill={R.kaliHi} />)}
      </g>
      {/* tiger stripes */}
      {k(1) > 0.01 && <g opacity={k(1)}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={poly([[x + s * (-50 + i * 24), y + s * -300], [x + s * (-40 + i * 24), y + s * -250], [x + s * (-46 + i * 24), y + s * -200]])} fill="#2a1a12" />)}</g>}
      {/* skull garland */}
      {k(2) > 0.01 && (
        <g opacity={k(2)} filter="url(#p0)">
          {Array.from({length: 9}, (_, i) => {
            const u = i / 8, xx = x + s * mix(-80, 80, u), yy = y + s * (-470 + 120 * Math.sin(Math.PI * u) + 4 * Math.sin(f / 9 + i));
            return <g key={i}><path d={skull(xx, yy, 16 * s)} fill={C.bone} /><path d={skullHoles(xx, yy, 16 * s)} fill="#1a1012" /></g>;
          })}
        </g>
      )}
      {/* head: sunken red eyes, wide mouth, tongue */}
      <path d={circ(x, hy, 46 * s)} fill={R.kali} filter="url(#p1)" />
      {k(4) > 0.01 && <g style={{mixBlendMode: 'screen'}} opacity={k(4)} filter="url(#glow)"><path d={circ(x - 16 * s, hy - 8 * s, 7 * s) + circ(x + 16 * s, hy - 8 * s, 7 * s) + ell(x, hy - 30 * s, 5 * s, 8 * s)} fill="#ff2a1a" /></g>}
      {k(5) > 0.01 && (
        <g opacity={k(5)}>
          <path d={ell(x, hy + 22 * s, 22 * s, (8 + 18 * mouth) * s)} fill="#3a0608" />
          <path d={ribbon(bez([x, hy + 26 * s], [x + 4 * s, hy + 60 * s], [x - 4 * s, hy + (80 + 40 * mouth) * s], [x + 2 * s, hy + (96 + 50 * mouth) * s], 10), 22 * s, 14 * s)} fill="#c8262a" />
          <path d={poly([[x - 16 * s, hy + 14 * s], [x - 10 * s, hy + 24 * s], [x - 4 * s, hy + 14 * s]]) + poly([[x + 4 * s, hy + 14 * s], [x + 10 * s, hy + 24 * s], [x + 16 * s, hy + 14 * s]])} fill={C.bone} />
        </g>
      )}
    </g>
  );
};

/** Kali's mouth, huge, filling the frame: open 0..1. children go inside the dark of the mouth */
export const Maw: React.FC<{x: number; y: number; open: number; f: number; s?: number; children?: React.ReactNode}> = ({x, y, open, f, s = 1, children}) => {
  const h = 30 + 320 * open, w = 520;
  const id = 'maw' + Math.round(x) + Math.round(y);
  const teeth = (top: boolean) => {
    let d = '';
    for (let i = 0; i < 12; i++) {
      const u = (i + 0.5) / 12, xx = x + s * mix(-w * 0.82, w * 0.82, u);
      const yy = y + s * (top ? -h * Math.sin(Math.PI * u) * 0.92 : h * Math.sin(Math.PI * u) * 0.92);
      const len = (i % 3 === 1 ? 70 : 34) * s * (top ? 1 : -1);
      d += poly([[xx - 18 * s, yy], [xx, yy + len], [xx + 18 * s, yy]]);
    }
    return d;
  };
  const shape = `M${x - w * s},${y} Q${x},${y - 2 * h * s} ${x + w * s},${y} Q${x},${y + 2 * h * s} ${x - w * s},${y}Z`;
  return (
    <g>
      <path d={`M${x - w * 1.5 * s},${y} Q${x},${y - (2 * h + 260) * s} ${x + w * 1.5 * s},${y} Q${x},${y + (2 * h + 260) * s} ${x - w * 1.5 * s},${y}Z`} fill={R.kali} filter="url(#p2)" />
      <path d={shape} fill="#2a0406" />
      <clipPath id={id}><path d={shape} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <path d={teeth(true) + teeth(false)} fill={C.bone} filter="url(#p0)" />
      <path d={ribbon(bez([x - 80 * s, y + h * 0.6 * s], [x, y + (h * 1.1 + 120) * s], [x + 20 * s, y + (h + 300) * s], [x - 10 * s, y + (h + 520 + 20 * Math.sin(f / 7)) * s], 14), 130 * s, 70 * s)} fill="#c8262a" filter="url(#p1)" />
    </g>
  );
};

/** a jackal silhouette */
export const Jackal: React.FC<{x: number; y: number; s?: number; f: number; o?: number; flip?: boolean; howl?: number}> = ({x, y, s = 1, f, o = 1, flip, howl = 0}) => {
  const ph = f / 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o} filter="url(#p1)">
      <path d={poly([[-70, -70], [-60, 0], [-48, 0], [-50, -60]]) + poly([[50, -70], [60, 0], [72, 0], [64, -60]])} fill="#3a2a22" />
      <path d={ell(0, -80, 90, 32)} fill="#5a4030" />
      <path d={ribbon(bez([-86, -86], [-130, -100], [-150, -80 + 10 * Math.sin(ph)], [-170, -60], 8), 26, 6)} fill="#5a4030" />
      <g transform={`translate(80 -100) rotate(${-40 * howl})`}>
        <path d={poly([[0, 10], [20, -50], [40, -34], [50, -70], [60, -30], [110, -10], [100, 10], [20, 30]])} fill="#5a4030" />
      </g>
    </g>
  );
};

/** the seven Mothers: each a goddess with her god's colour, weapon and mount */
export const MOTHERS = [
  {name: 'Brahmani', skin: '#d8a060', cloth: '#f0e0b0', cloth2: '#c89a3a', mount: 'swan'},
  {name: 'Maheshvari', skin: '#c8c8d8', cloth: '#f0f0f0', cloth2: '#6a6a8a', mount: 'bull'},
  {name: 'Kaumari', skin: '#d0804a', cloth: '#c83a2a', cloth2: '#2a8a6a', mount: 'peacock'},
  {name: 'Vaishnavi', skin: '#3c62b8', cloth: '#e8b23a', cloth2: '#c8342a', mount: 'garuda'},
  {name: 'Varahi', skin: '#6a4a5a', cloth: '#4a2a3a', cloth2: '#c89a3a', mount: 'boar'},
  {name: 'Narasimhi', skin: '#c88a38', cloth: '#8a2a1a', cloth2: '#e8b23a', mount: 'lion'},
  {name: 'Aindri', skin: '#6a5aa8', cloth: '#e8d8a8', cloth2: '#e8b23a', mount: 'elephant'},
] as const;
export const Mount: React.FC<{kind: string; x: number; y: number; s?: number; f: number; o?: number}> = ({kind, x, y, s = 1, f, o = 1}) => {
  const fl = Math.sin(f / 5);
  if (kind === 'elephant') return <Elephant x={x} y={y} s={0.5 * s} f={f} o={o} />;
  if (kind === 'lion') return <Lion x={x} y={y} s={0.45 * s} f={f} o={o} />;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} filter="url(#p1)">
      {kind === 'swan' && <><path d={ell(0, -60, 110, 50)} fill="#f4ecdc" /><path d={ribbon(bez([80, -80], [120, -160], [90, -220], [130, -240], 12), 22, 14)} fill="#f4ecdc" /><path d={poly([[130, -250], [170, -236], [130, -228]])} fill="#e9873a" /></>}
      {kind === 'bull' && <><path d={ell(0, -90, 140, 60)} fill="#efe6d6" /><path d={poly([[-110, -60], [-100, 0], [-80, 0], [-80, -60]]) + poly([[80, -60], [80, 0], [100, 0], [110, -60]])} fill="#d8cfc0" /><path d={circ(140, -130, 44)} fill="#efe6d6" /><path d={ribbon(bez([120, -170], [100, -210], [130, -230], [150, -220], 8), 10, 3) + ribbon(bez([160, -170], [180, -210], [160, -230], [140, -226], 8), 10, 3)} fill="#d8c8a8" /></>}
      {kind === 'peacock' && <><path d={rays(-40, -120, 30, 170, 13, -0.6 + 0.05 * fl, 0.1)} fill="#2a8a6a" /><path d={Array.from({length: 13}, (_, i) => { const a = -0.6 + (i / 13) * Math.PI * 2 * 0 + i * 0.16 - 1.2; return circ(-40 + Math.cos(a) * 150, -120 + Math.sin(a) * 150, 12); }).join('')} fill="#2a4aa8" /><path d={ell(20, -60, 60, 36)} fill="#2a6aa8" /><path d={ribbon(bez([50, -80], [70, -130], [60, -160], [80, -180], 8), 18, 10)} fill="#2a6aa8" /></>}
      {kind === 'garuda' && <><path d={poly([[0, -90], [-220, -200 + 40 * fl], [-160, -100], [-200, -60], [0, -50]]) + poly([[0, -90], [220, -200 + 40 * fl], [160, -100], [200, -60], [0, -50]])} fill="#c8782a" /><path d={ell(0, -80, 50, 60)} fill="#e8b23a" /><path d={poly([[0, -150], [40, -130], [10, -110]])} fill="#c8342a" /></>}
      {kind === 'boar' && <><path d={ell(0, -70, 120, 56)} fill="#4a3a3a" /><path d={poly([[100, -100], [170, -80], [170, -50], [100, -40]])} fill="#4a3a3a" /><path d={ribbon(bez([150, -60], [175, -80], [180, -110], [170, -130], 8), 10, 3)} fill={C.bone} /><path d={poly([[-90, -30], [-80, 0], [-60, 0], [-60, -30]]) + poly([[60, -30], [60, 0], [80, 0], [90, -30]])} fill="#3a2a2a" /></>}
    </g>
  );
};
export const Mother = ({i, ...p}: FP & {i: number}) => {
  const M = MOTHERS[i % 7];
  const s = p.s ?? 0.75;
  const hy = p.y + s * HEAD_Y;
  return (
    <g opacity={p.o ?? 1}>
      <Figure d={2} gown skin={M.skin} cloth={M.cloth} cloth2={M.cloth2} head={i === 4 || i === 5 ? 'none' : 'tiara'} collar halo={0.7} {...p} s={s} o={1}
        holdR={p.holdR ?? [<Conch key={0} s={0.8} />, <Trident key={1} s={0.6} />, <Spear key={2} s={0.6} />, <Discus key={3} s={0.7} f={p.f} />, <Sword key={4} s={1} />, <Sword key={5} s={1} />, <Vajra key={6} s={0.9} />][i % 7]} />
      {i === 4 && <g filter="url(#p1)"><path d={ell(p.x + 14 * s, hy, 56 * s, 42 * s) + poly([[p.x + 40 * s, hy - 10 * s], [p.x + 96 * s, hy + 4 * s], [p.x + 90 * s, hy + 30 * s], [p.x + 40 * s, hy + 34 * s]])} fill={M.skin} /><path d={ribbon(bez([p.x + 80 * s, hy + 26 * s], [p.x + 96 * s, hy + 10 * s], [p.x + 100 * s, hy - 14 * s], [p.x + 90 * s, hy - 30 * s], 8), 12 * s, 3 * s)} fill={C.bone} /></g>}
      {i === 5 && <g filter="url(#p1)"><path d={rays(p.x, hy, 40 * s, (96 + 10 * Math.sin(p.f / 4)) * s, 16, p.f / 60, 0.09)} fill="#7a4a1e" /><path d={circ(p.x, hy, 48 * s)} fill={M.skin} /></g>}
    </g>
  );
};

/** a chariot with a spinning wheel */
export const Chariot: React.FC<{x: number; y: number; s?: number; f: number; o?: number}> = ({x, y, s = 1, f, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} filter="url(#p1)">
    <path d={poly([[-120, -180], [120, -180], [140, -60], [-120, -60]])} fill="#6a3a22" />
    <path d={poly([[120, -120], [320, -110], [320, -96], [120, -100]])} fill="#5a3020" />
    <g transform={`translate(0 -60) rotate(${f * 6})`}><path d={circ(0, 0, 60)} fill="none" stroke="#3a2214" strokeWidth={14} /><path d={rays(0, 0, 0, 56, 8, 0, 0.06)} fill="#3a2214" /></g>
  </g>
);

/** a manuscript page with a title (for "the text says") */
export const Leaf: React.FC<{x: number; y: number; s?: number; o?: number; title?: string; r?: number}> = ({x, y, s = 1, o = 1, title, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <g filter="url(#p2)">
      <path d={poly([[-420, -110], [420, -110], [430, 110], [-430, 110]])} fill="#d8b878" />
      <path d={circ(-300, 0, 12) + circ(300, 0, 12)} fill="#5a3a22" />
    </g>
    {[0, 1, 2, 3].map((i) => <path key={i} d={ribbon([[-250, -50 + i * 34], [250 - (i === 3 ? 160 : 0), -50 + i * 34]], 6, 6)} fill="#7a5a3a" opacity={0.5} />)}
    {title && <text x={0} y={-62} textAnchor="middle" fontFamily="'Palatino Linotype', Palatino, Georgia, serif" fontWeight={700} fontSize={44} fill="#5c1e1c">{title}</text>}
  </g>
);
