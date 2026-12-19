/** Bhasmasura cast and props */
import React from 'react';
import {Figure, C, FigProps, armPts} from './chars';
import {Discus, Conch, Trident, Flame} from './props';
import {Axe} from './rkkit';
import {poly, circ, ell, ribbon, bez, P, rays} from './geo';
import {mix, clamp, hash, lin, out} from '../lib/anim';

type FP = Partial<FigProps> & {x: number; y: number; f: number};
export const COL = {
  shiva: '#8a9aa8', tiger: '#c8842a', hair: '#3a2a2a', demon: '#3a2c2e', demonDk: '#2a1e20', dCloth: '#1f1416', dCloth2: '#6e1a18',
  boy: '#c08050', deer: '#8a6a3a', grass: '#7a9a3a', fire: '#ffb43a', mohini: '#e0506a', ash: '#8a7a74',
};
/** where a standing Figure's hand is, in world coords. side 'R' | 'L' */
export const handAt = (x: number, y: number, s: number, a: [number, number], side: 'R' | 'L' = 'R', pose: 'stand' | 'sit' | 'kneel' = 'stand', flip = false): P => {
  const hipY = pose === 'stand' ? -300 : pose === 'sit' ? -120 : -190;
  const shY = hipY - 165;
  const hd = side === 'R' ? armPts([82, shY + 10], a, -1).hd : armPts([-82, shY + 10], a, 1).hd;
  return [x + (flip ? -1 : 1) * s * hd[0], y + s * hd[1]];
};
export const headAt = (x: number, y: number, s: number, pose: 'stand' | 'sit' | 'kneel' = 'stand'): P => [x, y + s * (pose === 'stand' ? -535 : pose === 'sit' ? -355 : -425)];

export const Staff: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d={ribbon([[0, 60], [0, -330]], 12, 9)} fill="#8a5a32" /></g>;
export const Veena: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d={ribbon([[0, 80], [0, -280]], 12, 10)} fill="#8a5a32" />
    <path d={circ(0, 70, 40) + circ(0, -250, 30)} fill="#c88a3a" />
  </g>
);
export const Beads: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>{Array.from({length: 9}, (_, i) => <path key={i} d={circ(10 * Math.sin(i / 1.4), 8 + i * 11, 6)} fill="#7a3a22" />)}</g>
);

export const Shiva = (p: FP) => <Figure s={1} d={2} skin={COL.shiva} cloth={COL.tiger} cloth2={COL.hair} head="jata" collar halo={0.8} {...p} />;
export const Vrika = (p: FP) => <Figure s={1.05} d={2} skin={COL.demon} cloth={COL.dCloth} cloth2={COL.dCloth2} head="horns" collar {...p} />;
export const Narada = (p: FP) => <Figure s={0.92} d={2} skin="#c9773a" cloth="#efe6d6" cloth2={C.saffron} head="bun" beard="#efe6d6" halo={0.35} haloCol="#f4ecd0" holdL={<Veena s={0.8} />} aL={[20, 40]} {...p} />;
export const Vishnu = (p: FP) => <Figure s={1} d={2} skin={C.vishnu} cloth="#e8b23a" cloth2={C.red} head="crown" collar arms4 halo={0.9} holdR2={<Discus s={0.8} f={p.f} />} holdL2={<Conch s={0.9} />} {...p} />;
export const Brahma = (p: FP) => <Figure s={1} d={2} skin={C.brahma} cloth="#efe6d6" cloth2={C.gold} head="brahma" beard="#efe6d6" collar halo={0.6} {...p} />;
export const Indra = (p: FP) => <Figure s={1} d={2} skin={C.indra} cloth="#e9dfcf" cloth2={C.gold} head="crown" collar halo={0.4} {...p} />;
export const Parvati = (p: FP) => <Figure s={0.95} d={2} gown skin="#c08050" cloth="#c8342a" cloth2="#e8b23a" head="veil" halo={0.5} {...p} />;
export const Mohini = (p: FP) => <Figure s={0.95} d={2} gown skin="#c8906a" cloth={COL.mohini} cloth2="#e8b23a" head="veil" halo={0.5} haloCol="#ffb0c0" {...p} />;
export const Boy = ({glow = 1, ...p}: FP & {glow?: number}) => (
  <Figure s={0.66} d={2} skin={COL.boy} cloth={COL.deer} cloth2={COL.grass} head="bun" halo={0.9 * glow} haloCol={COL.fire} holdR={<Staff />} aR={[16, 10]} holdL={<Beads s={1.2} />} {...p} />
);
export const God = (p: FP & {i: number}) => <Figure s={0.6} d={1} skin={['#c9773a', '#4a3f8f', '#3c62b8', '#8a4f3a', '#9a5a44', '#6a7f4a'][((p.i % 6) + 6) % 6]} cloth="#e9dfcf" cloth2={C.gold} head="tiara" collar halo={0.4} {...p} />;
export const Sage = (p: FP & {i: number}) => <Figure s={0.6} d={1} skin={['#8a4f3a', '#a8683e', '#9a5a44'][p.i % 3]} cloth="#efe6d6" cloth2={C.saffron} head="bun" beard="#d8ccb8" {...p} />;
export const Ravana = (p: FP) => <Figure s={1.05} d={2} skin="#5a3a4a" cloth="#2a1a2a" cloth2={C.gold} head="crown" heads={3} collar {...p} />;
export const Bana = (p: FP) => <Figure s={1.05} d={2} skin="#3a4a5a" cloth="#1a2a3a" cloth2={C.gold} head="crown" collar arms4 {...p} />;
export const Daksha = (p: FP) => <Figure s={1} d={2} skin="#9a6a4a" cloth="#5a2a2a" cloth2={C.gold} head="horse" collar {...p} />;
export {Axe};

/** a cobra: rise 0..1, hood 0..1 */
export const Snake: React.FC<{x: number; y: number; s?: number; f: number; rise: number; hood: number; o?: number}> = ({x, y, s = 1, f, rise, hood, o = 1}) => {
  const h = 60 + 300 * rise;
  const sw = 20 * Math.sin(f / 10);
  const body = bez([-160, 0], [-40, 20], [60 + sw, -h * 0.4], [sw * 0.5, -h], 24);
  const hx = sw * 0.5, hy = -h;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} filter="url(#p2)">
      <path d={ell(-90, 4, 120, 26)} fill="#2a3a2a" />
      <path d={ribbon(body, 40, 50)} fill="#3a5a3a" />
      <path d={ell(hx, hy - 20, 30 + 60 * hood, 70)} fill="#3a5a3a" />
      <path d={ell(hx, hy - 10, 14 + 36 * hood, 46)} fill="#c8b070" opacity={0.6} />
      <path d={ell(hx, hy - 70, 26, 34)} fill="#2e4a2e" />
      {hood > 0.6 && <path d={poly([[hx - 8, hy - 44], [hx - 4, hy - 20], [hx, hy - 44]]) + poly([[hx + 2, hy - 44], [hx + 6, hy - 20], [hx + 10, hy - 44]])} fill="#f3e6cc" />}
    </g>
  );
};
/** a square fire altar (kunda); fire 0..1 */
export const Altar: React.FC<{x: number; y: number; s?: number; f: number; fire: number; o?: number}> = ({x, y, s = 1, f, fire, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <g filter="url(#p2)">
      <path d={poly([[-240, 0], [240, 0], [210, -90], [-210, -90]])} fill="#8a4a2e" />
      <path d={poly([[-200, -90], [200, -90], [180, -110], [-180, -110]])} fill="#5a2a1a" />
      {[0, 1, 2].map((r) => Array.from({length: 6}, (_, i) => <path key={r + '-' + i} d={ribbon([[-230 + i * 80 + (r % 2) * 40, -14 - r * 28], [-178 + i * 80 + (r % 2) * 40, -14 - r * 28]], 3, 3)} fill="#5a2a1a" opacity={0.5} />))}
    </g>
    {fire > 0.01 && <Flame x={0} y={-96} w={300 * Math.min(1, fire)} h={420 * fire} f={f} />}
    {fire > 0.01 && <Flame x={-90} y={-96} w={160 * Math.min(1, fire)} h={250 * fire} f={f + 40} seed={4} />}
    {fire > 0.01 && <Flame x={90} y={-96} w={160 * Math.min(1, fire)} h={270 * fire} f={f + 80} seed={7} />}
  </g>
);
/** a road running into the distance */
export const Road: React.FC<{y: number; col?: string; x?: number}> = ({y, col = '#6a4a3a', x = 960}) => (
  <path d={poly([[x - 60, y], [x + 60, y], [x + 1300, 1300], [x - 1300, 1300]])} fill={col} filter="url(#p1)" />
);
/** snowy peaks */
export const Peaks: React.FC<{y: number; col: string; snow?: string; seed?: number; h?: number}> = ({y, col, snow = '#e8eef2', seed = 0, h = 520}) => {
  let d = '', sn = '';
  for (let i = 0; i < 7; i++) {
    const cx = -300 + i * 420 + 120 * hash(seed, i, 1), hh = h * (0.55 + 0.45 * hash(seed, i, 2)), w = 300 + 140 * hash(seed, i, 3);
    d += poly([[cx - w, y], [cx - w * 0.3, y - hh * 0.7], [cx, y - hh], [cx + w * 0.4, y - hh * 0.6], [cx + w, y]]);
    sn += poly([[cx - w * 0.3 * 0.5, y - hh * 0.82], [cx, y - hh], [cx + w * 0.4 * 0.45, y - hh * 0.8], [cx + 10, y - hh * 0.86], [cx - 14, y - hh * 0.78]]);
  }
  return <g filter="url(#p2)"><path d={d} fill={col} /><path d={sn} fill={snow} /></g>;
};
/** two black rock peaks of Yana */
export const Spires: React.FC<{x: number; y: number; s?: number; rise?: number; litL?: number; litR?: number}> = ({x, y, s = 1, rise = 1, litL = 0, litR = 0}) => {
  const sp = (cx: number, h: number, w: number) => poly([[cx - w, 0], [cx - w * 0.7, -h * 0.4], [cx - w * 0.45, -h * 0.75], [cx - w * 0.2, -h], [cx + w * 0.15, -h * 0.96], [cx + w * 0.4, -h * 0.7], [cx + w * 0.65, -h * 0.35], [cx + w, 0]]);
  return (
    <g transform={`translate(${x} ${y + 900 * (1 - rise)}) scale(${s})`}>
      <g filter="url(#p3)">
        <path d={sp(-260, 820, 190)} fill="#1c1818" />
        <path d={sp(240, 640, 170)} fill="#221c1c" />
      </g>
      {litL > 0 && <path d={ribbon([[-300, -780], [-250, -500], [-290, -200]], 14 * litL, 4)} fill="#ffd36b" opacity={0.7 * litL} filter="url(#glow)" />}
      {litR > 0 && <path d={ribbon([[200, -600], [250, -380], [215, -150]], 14 * litR, 4)} fill="#ff9ab0" opacity={0.7 * litR} filter="url(#glow)" />}
    </g>
  );
};
/** treetops of a forest band */
export const Canopy: React.FC<{y: number; col: string; seed?: number; r?: number}> = ({y, col, seed = 0, r = 90}) => {
  let d = '';
  for (let i = 0; i < 26; i++) d += circ(-300 + i * 100 + 30 * hash(seed, i, 1), y - 40 * hash(seed, i, 2), r * (0.7 + 0.6 * hash(seed, i, 3)));
  d += poly([[-400, y], [2400, y], [2400, 1400], [-400, 1400]]);
  return <path d={d} fill={col} filter="url(#p2)" />;
};
/** a funeral pyre */
export const Pyre: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#p1)">{[0, 1, 2].map((i) => <path key={i} d={ribbon([[-120, -20 - i * 26], [120, -10 - i * 26]], 22, 22)} fill={['#5a3a22', '#6a4a2a', '#4a2e1a'][i]} />)}</g>
    <Flame x={0} y={-80} w={200} h={260} f={f} seed={x} />
  </g>
);
/** a wispy ghost */
export const Ghost: React.FC<{x: number; y: number; s?: number; f: number; o?: number}> = ({x, y, s = 1, f, o = 0.7}) => {
  const w = Math.sin(f / 8 + x) * 20;
  return (
    <g transform={`translate(${x} ${y + 14 * Math.sin(f / 13 + x)}) scale(${s})`} opacity={o} filter="url(#p1)">
      <path d={`M-60,0 C-70,-120 -50,-220 0,-230 C50,-220 70,-120 60,0 C40,${-20 + w} 20,${20 - w} 0,0 C-20,${-20 - w} -40,${20 + w} -60,0Z`} fill="#c8d0d8" />
      <path d={circ(-18, -170, 9) + circ(18, -170, 9)} fill="#2a2a34" />
    </g>
  );
};
/** an army of tiny soldiers in rows */
export const Army: React.FC<{y: number; f: number; k: number; n?: number; s?: number; col?: string}> = ({y, f, k, n = 14, s = 0.35, col = '#6a5a4a'}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const kk = clamp(k * 1.4 - hash(5, i, 1) * 0.4);
      return kk > 0 ? <Figure key={i} x={80 + (i * 1760) / (n - 1)} y={y + 200 * (1 - out(kk, 0, 1)) - 6 * Math.abs(Math.sin(f / 6 + i))} s={s} d={1} f={f + i * 9} skin={col} cloth="#3a3030" cloth2="#8a6a2a" head="turban" o={kk} aR={[30, 20]} holdR={<g><path d={ribbon([[0, 60], [0, -300]], 10, 8)} fill="#6b4a2a" /><path d={poly([[-16, -300], [0, -380], [16, -300]])} fill="#cfd3d8" /></g>} /> : null;
    })}
  </g>
);
/** a film strip with frames sliding left */
export const FilmStrip: React.FC<{y: number; f: number; o?: number; children?: (i: number) => React.ReactNode}> = ({y, f, o = 1, children}) => {
  const off = (f * 3) % 420;
  return (
    <g opacity={o}>
      <g filter="url(#p2)"><path d={poly([[-400, y - 230], [2400, y - 230], [2400, y + 230], [-400, y + 230]])} fill="#2a1e18" /></g>
      {Array.from({length: 8}, (_, i) => {
        const x = -300 + i * 420 - off;
        return (
          <g key={i}>
            <path d={poly([[x, y - 170], [x + 380, y - 170], [x + 380, y + 170], [x, y + 170]])} fill="#d8b888" />
            <g transform={`translate(${x + 190} ${y + 150})`}>{children?.(i)}</g>
            {Array.from({length: 6}, (_, j) => <path key={j} d={poly([[x + j * 70 + 10, y - 215], [x + j * 70 + 40, y - 215], [x + j * 70 + 40, y - 190], [x + j * 70 + 10, y - 190]]) + poly([[x + j * 70 + 10, y + 190], [x + j * 70 + 40, y + 190], [x + j * 70 + 40, y + 215], [x + j * 70 + 10, y + 215]])} fill="#e8d8b8" />)}
          </g>
        );
      })}
    </g>
  );
};
/** a stream of ash motes flowing from p to q */
export const AshFlow: React.FC<{p: P; q: P; f: number; k: number; o?: number; n?: number; col?: string}> = ({p, q, f, k, o = 1, n = 40, col = '#a89a90'}) => {
  if (k <= 0.01 || o <= 0.01) return null;
  let d = '';
  for (let i = 0; i < n; i++) {
    const u = ((f / 50 + hash(4, i, 1)) % 1) * k;
    const x = mix(p[0], q[0], u) + 40 * Math.sin(f / 9 + i) * Math.sin(Math.PI * u);
    const y = mix(p[1], q[1], u) - 120 * Math.sin(Math.PI * u) + 30 * Math.cos(f / 11 + i);
    d += circ(x, y, 5 + 7 * hash(4, i, 2));
  }
  return <path d={d} fill={col} opacity={o} filter="url(#p0)" />;
};
/** a puff of ash expanding from (x, y) starting at frame t */
export const Puff: React.FC<{x: number; y: number; t: number; f: number; s?: number; col?: string}> = ({x, y, t, f, s = 1, col = '#9a8c84'}) => {
  if (f < t) return null;
  const u = lin(f, t, t + 50);
  let d = '';
  for (let i = 0; i < 26; i++) {
    const a = hash(2, i, 1) * Math.PI * 2, rr = (40 + 260 * hash(2, i, 2)) * out(u, 0, 1) * s;
    d += circ(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.8 - 160 * u * s, (30 + 50 * hash(2, i, 3)) * s * (0.5 + u));
  }
  return <path d={d} fill={col} opacity={0.85 * (1 - u)} filter="url(#p1)" />;
};
/** a sun disc with rays */
export const Sun: React.FC<{x: number; y: number; r: number; f: number; o?: number; col?: string}> = ({x, y, r, f, o = 1, col = '#ffc86a'}) => (
  <g opacity={o}>
    <path d={rays(x, y, r * 1.1, r * 1.6, 16, f / 300)} fill={col} opacity={0.6} />
    <path d={circ(x, y, r)} fill={col} filter="url(#p1)" />
  </g>
);
export {Discus, Conch, Trident};
