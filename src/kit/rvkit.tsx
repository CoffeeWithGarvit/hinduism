/** Ravana lifts Kailash: cast and props */
import React from 'react';
import {Figure, C, FigProps, Halo, armPts} from './chars';
import {Flame, Trident, Bow, Tree} from './props';
import {poly, circ, ell, ribbon, bez, P, line, rays} from './geo';
import {mix, clamp, hash, out, ramp} from '../lib/anim';
import {Shiva, Parvati, Brahma, God, Snake} from './bhkit';
import {blob, mixHex, Flash, Sea, Tear, Laugh, Seat} from './vhkit';
import {Stars, FullMoon, SunD, City, FireRow, NAM, Folk} from './tkit';
import {Spear, Mace} from './rkkit';
export {Shiva, Parvati, Brahma, God, Snake, blob, mixHex, Flash, Sea, Tear, Laugh, Seat, Stars, FullMoon, SunD, City, FireRow, NAM, Folk, Spear, Mace, Halo};

type FP = Partial<FigProps> & {x: number; y: number; f: number};
type Arm = [number, number];
export const RV = {skin: '#6a4256', dk: '#4c2d40', cloth: '#7a1f2a', cloth2: '#ffc64a', crown: '#e8b23a', mouth: '#5a0f14'};
const hipOf = (pose?: string) => (pose === 'sit' ? -120 : pose === 'kneel' ? -190 : -300);

/** one head: skin disc, crown or black hair, an open mouth (m 0..1), red eyes (eye 0..1). origin = centre of the face, radius 44 */
export const RHead: React.FC<{x: number; y: number; s?: number; r?: number; m?: number; eye?: number; crown?: boolean; col?: string; teeth?: boolean; o?: number; f?: number; neck?: boolean}> = ({x, y, s = 1, r = 0, m = 0, eye = 0, crown = true, col = RV.skin, o = 1, neck = true}) =>
  o <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
      {neck && <path d={ribbon([[0, 20], [0, 78]], 36, 42)} fill={RV.dk} />}
      <path d={blob([[-44, -6], [-38, -34], [0, -47], [38, -34], [44, -6], [36, 28 + 8 * m], [0, 48 + 16 * m], [-36, 28 + 8 * m]])} fill={col} />
      {crown ? (
        <><path d={poly([[-48, -20], [-54, -52], [-36, -42], [-30, -82], [-14, -66], [0, -112], [14, -66], [30, -82], [36, -42], [54, -52], [48, -20]])} fill={RV.crown} /><path d={ribbon([[-48, -24], [48, -24]], 10, 10)} fill="#ffe08a" /><path d={circ(0, -56, 9)} fill="#c8342a" /></>
      ) : (
        <path d={blob([[-48, 6], [-52, -26], [-30, -54], [0, -62], [30, -54], [52, -26], [48, 6], [34, -20], [0, -30], [-34, -20]])} fill="#a8431e" />
      )}
      <path d={circ(-45, 16, 8) + circ(45, 16, 8)} fill={RV.crown} />
      {eye > 0.02 && <g opacity={eye}><path d={ell(-17, -4, 9, 5) + ell(17, -4, 9, 5)} fill="#ff4a2a" /><path d={circ(-17, -4, 3) + circ(17, -4, 3)} fill="#ffe08a" /></g>}
      {m > 0.02 && <g><path d={ell(0, 24 + 6 * m, 12 + 13 * m, 3 + 20 * m)} fill={RV.mouth} /><path d={poly([[-9 - 8 * m, 14 + 2 * m], [9 + 8 * m, 14 + 2 * m], [7 + 7 * m, 17 + 6 * m], [-7 - 7 * m, 17 + 6 * m]])} fill="#f6ead2" opacity={clamp(m * 2)} /></g>}
    </g>
  );

/** armPts with a length factor */
const armL = (sh: P, a: Arm, side: 1 | -1, k: number) => {
  const A = armPts([0, 0], a, side), el: P = [sh[0] + A.el[0] * k, sh[1] + A.el[1] * k], hd: P = [sh[0] + A.hd[0] * k, sh[1] + A.hd[1] * k];
  return {el, hd, ang: A.ang};
};
/** side heads: offsets from the middle one, nearest first */
const SIDE: [number, number, number, number][] = [[-86, 2, 0.9, -4], [86, 2, 0.9, 4], [-160, 9, 0.82, -8], [160, 9, 0.82, 8], [-226, 20, 0.74, -12], [226, 20, 0.74, 12], [-284, 36, 0.67, -16], [284, 36, 0.67, 16], [-335, 55, 0.6, -20]];
export type RavP = FP & {
  n?: number; m?: number | ((i: number) => number); eye?: number; crown?: boolean; arms?: 'rest' | 'lift' | 'push' | 'wide' | 'sing'; ak?: number; pin?: number; shaky?: number; k20?: number; skin?: string; young?: boolean; headO?: (i: number) => number;
};
/** Ravana. n heads (1..10), ak: how far the twenty arms have gone into their pose, k20: how many of the back arms show */
export const Ravana = ({n = 10, m = 0, eye = 0, crown = true, arms = 'rest', ak = 1, shaky = 0, k20 = 1, young, headO, ...p}: RavP) => {
  const {x, y, f} = p, s = p.s ?? 1, hip = hipOf(p.pose), shY = hip - 165, hY = shY - 70, skin = p.skin ?? RV.skin, dk = mixHex(skin, '#1c0f18', 0.3);
  const M = (i: number) => (typeof m === 'function' ? m(i) : m);
  const jit = (i: number) => (shaky ? shaky * 5 * Math.sin(f * 1.3 + i * 2.1) : 0);
  const pose = (i: number): Arm => { // i 0 = lowest
    const u = i / 9, sw = 2.2 * Math.sin(f / 17 + i * 0.8);
    const rest: Arm = [14 + 86 * u + sw, 22 + 34 * u + sw];
    const to: Arm = arms === 'lift' ? [96 + 74 * u + sw * 0.3 + jit(i), 34 - 24 * u] : arms === 'push' ? [70 + 26 * u + jit(i), 4 + 8 * u] : arms === 'wide' ? [36 + 110 * u + sw * 2, 12 + 18 * u] : arms === 'sing' ? [30 + 100 * u + sw * 2, 60 + 20 * u] : rest;
    return [mix(rest[0], to[0], ak), mix(rest[1], to[1], ak)];
  };
  const back = k20 <= 0 ? null : [8, 7, 6, 5, 4, 3, 2, 1, 0].map((i) => { // nine a side behind the body
    const o = clamp(k20 * 9 - i); if (o <= 0) return null;
    const a = pose(i + 0.6);
    return [-1, 1].map((q) => {
      const sh: P = [q * 72, shY + 24 + i * 3], A = armL(sh, a, q === -1 ? 1 : -1, arms === 'lift' || arms === 'push' ? 1 + 0.42 * ak : 1);
      return (
        <g key={q + '-' + i} opacity={o}>
          <path d={ribbon([sh, A.el], 40, 32) + circ(A.el[0], A.el[1], 16) + ribbon([A.el, A.hd], 32, 24)} fill={i % 2 ? skin : dk} />
          <path d={ribbon([[A.hd[0] - 14 * Math.cos((A.ang * Math.PI) / 180), A.hd[1] - 14 * Math.sin((A.ang * Math.PI) / 180)], [A.hd[0] + 14 * Math.cos((A.ang * Math.PI) / 180), A.hd[1] + 14 * Math.sin((A.ang * Math.PI) / 180)]], 9, 9)} fill={RV.cloth2} />
          <path d={ell(A.hd[0] - Math.sin((A.ang * Math.PI) / 180) * 15, A.hd[1] + Math.cos((A.ang * Math.PI) / 180) * 15, 17, 21)} fill={i % 2 ? skin : dk} />
        </g>
      );
    });
  });
  const a0 = p.aL ?? pose(0), b0 = p.aR ?? pose(0);
  const heads = SIDE.slice(0, Math.max(0, n - 1));
  return (
    <g opacity={p.o ?? 1}>
      <g transform={`translate(${x} ${y}) scale(${p.flip ? -s : s} ${s})`}>
        {(p.halo ?? 0) > 0 && <Halo x={0} y={hY} r={150} k={p.halo!} f={f} col={p.haloCol} />}
        <g filter="url(#p2)" transform={`rotate(${p.bend ?? 0} 0 ${hip})`}>{back}</g>
      </g>
      <Figure d={2} cloth={RV.cloth} cloth2={RV.cloth2} collar={!young} headless {...p} skin={skin} halo={0} o={1} s={s} aL={a0} aR={b0} />
      <g transform={`translate(${x} ${y}) scale(${p.flip ? -s : s} ${s})`}>
        <g filter="url(#p1)" transform={`rotate(${p.bend ?? 0} 0 ${hip}) rotate(${p.tilt ?? 0} 0 ${hY + 40})`}>
          <path d={ribbon([[-54, shY + 2], [54, shY + 2]], 26, 26)} fill={dk} opacity={n > 2 ? 1 : 0} />
          {heads.map((h, i) => <RHead key={i} x={h[0] + jit(i) * 0.4} y={hY + h[1] + 3 * Math.sin(f / 19 + i)} s={h[2]} r={h[3] + 2 * Math.sin(f / 23 + i * 1.7)} m={M(i + 1)} eye={eye} crown={crown} col={i % 2 ? skin : mixHex(skin, '#1c0f18', 0.24)} o={headO ? headO(i + 1) : 1} />).reverse()}
          <RHead x={jit(9) * 0.4} y={hY - 4} s={1.14} m={M(0)} eye={eye} crown={crown} col={skin} o={headO ? headO(0) : 1} />
        </g>
      </g>
    </g>
  );
};

/** monkey face, front on. origin = centre, about 110 wide */
export const MFace: React.FC<{x: number; y: number; s?: number; r?: number; fur?: string; face?: string; o?: number; crown?: boolean; mouth?: number; glow?: number; mark?: boolean; f?: number}> = ({x, y, s = 1, r = 0, fur = '#a8703a', face = '#e8c49a', o = 1, crown, mouth = 0, glow = 0, mark}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d={circ(-52, -2, 19) + circ(52, -2, 19)} fill={fur} /><path d={circ(-52, -2, 11) + circ(52, -2, 11)} fill={face} />
    <path d={blob([[-50, 6], [-48, -28], [-24, -52], [0, -58], [24, -52], [48, -28], [50, 6], [36, 40], [0, 54], [-36, 40]])} fill={fur} />
    <path d={blob([[0, -18], [18, -30], [36, -20], [36, 2], [28, 16], [34, 32], [18, 46], [0, 50], [-18, 46], [-34, 32], [-28, 16], [-36, 2], [-36, -20], [-18, -30]])} fill={face} />
    <path d={circ(-16, -8, 6) + circ(16, -8, 6)} fill={glow > 0 ? mixHex('#2a1612', '#ffb040', glow) : '#2a1612'} />
    <path d={ell(-5, 13, 3, 4) + ell(5, 13, 3, 4)} fill="#5a3420" />
    {mouth > 0.02 ? <path d={ell(0, 32, 12 + 4 * mouth, 2 + 11 * mouth)} fill="#4a1614" /> : <path d={ribbon(bez([-17, 28], [-8, 36], [8, 36], [17, 28], 10), 4, 4)} fill="#5a3420" />}
    {mark && <path d={[0, 1, 2].map((i) => ribbon([[-18, -46 + i * 7], [18, -46 + i * 7]], 4, 4)).join('')} fill="#fbf4e4" />}
    {crown && <><path d={poly([[-44, -38], [-46, -72], [-26, -58], [0, -104], [26, -58], [46, -72], [44, -38]])} fill={C.gold} /><path d={ribbon([[-44, -42], [44, -42]], 9, 9)} fill={C.goldHi} /></>}
  </g>
);
/** a trident whose three points burn */
export const FireTrident: React.FC<{s?: number; f: number; k?: number}> = ({s = 1, f, k = 1}) => (
  <g transform={`scale(${s})`}><g opacity={k}><Flame x={-42} y={-300} w={44} h={110} f={f} seed={1} /><Flame x={42} y={-300} w={44} h={110} f={f + 9} seed={2} /><Flame x={0} y={-310} w={56} h={150} f={f + 20} seed={3} /></g><Trident s={1} /></g>
);
/** Nandi as this story has him: a broad gatekeeper with a monkey's face, ash marks, a burning trident */
export const NandiM = ({mouth = 0, glow = 0, fire = 1, tri = true, ...p}: FP & {mouth?: number; glow?: number; fire?: number; tri?: boolean}) => {
  const s = p.s ?? 1, hip = hipOf(p.pose);
  return (
    <g opacity={p.o ?? 1}>
      {(p.halo ?? 0.55) > 0 && <g transform={`translate(${p.x} ${p.y}) scale(${s}) rotate(${(p.flip ? -1 : 1) * (p.bend ?? 0)} 0 ${hip})`}><Halo x={0} y={hip - 235} r={112} k={p.halo ?? 0.55} f={p.f} col="#ffd9a0" /></g>}
      <Figure d={2} skin="#b88a5a" cloth="#d8862a" cloth2="#5a3a2a" headless collar aR={[52, 126]} holdR={tri ? <FireTrident s={1.15} f={p.f} k={fire} /> : undefined} {...p} s={s} halo={0} o={1} />
      <g transform={`translate(${p.x} ${p.y}) scale(${p.flip ? -s : s} ${s}) rotate(${p.bend ?? 0} 0 ${hip})`} filter="url(#p1)">
        <path d={ribbon([[0, hip - 150], [0, hip - 200]], 48, 44)} fill="#8a5a34" />
        <MFace x={0} y={hip - 236} s={1.12} r={p.tilt ?? 0} fur="#8a5a34" face="#e6c096" mouth={mouth} glow={glow} mark />
      </g>
    </g>
  );
};
/** a monkey warrior with a long tail; Hanuman wears a crown. tail curl phase from f; burn: tail on fire */
export const Vanara = ({i = 0, crown, mouth = 0, burn = 0, tail = 1, ropes = 0, fur, ...p}: FP & {i?: number; crown?: boolean; mouth?: number; burn?: number; tail?: number; ropes?: number; fur?: string}) => {
  const s = p.s ?? 0.7, hip = hipOf(p.pose), F = fur ?? ['#a8703a', '#8a5a34', '#c08a4a', '#7a5a4a', '#b0603a'][((i % 5) + 5) % 5], sw = Math.sin(p.f / 13 + i * 1.7);
  const T = bez([30, hip + 10], [170, hip + 40], [230 + 20 * sw, hip - 150], [150 + 40 * sw, hip - 290], 22), e = T[21];
  return (
    <g opacity={p.o ?? 1}>
      <g transform={`translate(${p.x} ${p.y}) scale(${p.flip ? -s : s} ${s})`}>
        {(p.halo ?? 0) > 0 && <Halo x={0} y={hip - 235} r={112} k={p.halo!} f={p.f} />}
        {tail > 0 && <path d={ribbon(T, 26, 13) + circ(e[0], e[1], 13)} fill={F} filter="url(#p1)" />}
        {burn > 0.01 && <Flame x={e[0]} y={e[1] + 22} w={110 * burn} h={230 * burn} f={p.f} seed={i} />}
      </g>
      <Figure d={1} cloth={['#b8342a', '#3f6a5a', '#c8783a', '#4a5a8a', '#8a3a4a'][((i % 5) + 5) % 5]} cloth2={crown ? C.goldHi : '#e8b23a'} headless collar={crown} {...p} skin={F} s={s} halo={0} o={1} />
      <g transform={`translate(${p.x} ${p.y}) scale(${p.flip ? -s : s} ${s}) rotate(${p.bend ?? 0} 0 ${hip})`} filter="url(#p1)">
        <path d={ribbon([[0, hip - 150], [0, hip - 200]], 44, 40)} fill={F} />
        <MFace x={0} y={hip - 236} s={1.05} r={p.tilt ?? 0} fur={F} mouth={mouth} crown={crown} />
        {ropes > 0 && [0, 1, 2, 3].map((q) => <path key={q} d={ribbon([[-104, hip - 128 + q * 34], [104, hip - 116 + q * 34]], 13, 13)} fill={q % 2 ? '#c8a878' : '#a88858'} opacity={clamp(ropes * 4 - q)} />)}
      </g>
    </g>
  );
};
export const Hanuman = (p: Parameters<typeof Vanara>[0]) => <Vanara s={0.95} crown fur="#c0703a" i={0} {...p} />;
/** Kubera: round, gold, one yellow eye not needed; carries a mace */
export const Kubera = ({mace, ...p}: FP & {mace?: boolean}) => {
  const s = p.s ?? 1, hip = hipOf(p.pose);
  return (
    <g>
      <Figure s={1} d={2} skin="#d09a5a" cloth="#3f7a5a" cloth2="#ffd36b" head="crown" collar halo={0.5} holdR={mace ? <Mace s={1} /> : undefined} {...p} />
      <g transform={`translate(${p.x} ${p.y}) scale(${p.flip ? -s : s} ${s}) rotate(${p.bend ?? 0} 0 ${hip})`} opacity={p.o ?? 1}><path d={ell(0, hip - 44, 82, 74)} fill="#d09a5a" filter="url(#p0)" /><path d={ribbon(bez([-70, hip - 82], [-30, hip - 20], [30, hip - 20], [70, hip - 82], 14), 13, 13)} fill={C.gold} /><path d={circ(0, hip - 34, 12)} fill="#c8342a" /></g>
    </g>
  );
};
export const Father = (p: FP) => <Figure s={1} d={2} skin="#a8683e" cloth="#efe6d6" cloth2={C.saffron} head="bun" beard="#e8dcc8" halo={0.3} haloCol="#f4ecd0" {...p} />;
export const Mother = (p: FP) => <Figure s={0.98} d={2} gown skin="#7a4a5a" cloth="#7a1f3a" cloth2="#c88a2a" head="veil" collar {...p} />;
export const Minister = ({i, ...p}: FP & {i: number}) => <Figure s={0.7} d={1} skin={['#5a4a3a', '#4a5a4a', '#5a3a4a', '#4a4a5e'][i % 4]} cloth={['#8a4a1e', '#5a2a4a', '#2a5a5a', '#8a2a2a'][i % 4]} cloth2={C.gold} head={i % 2 ? 'horns' : 'turban'} collar {...p} />;
export const Rama = (p: FP) => <Figure s={1} d={2} skin="#3f7a9a" cloth="#e8a23a" cloth2="#c8642a" head="tiara" collar halo={0.9} holdL={<g transform="rotate(95)"><Bow s={1.25} /></g>} aL={[62, 14]} {...p} />;
export const Sita = (p: FP) => <Figure s={0.9} d={2} gown skin="#d09a6a" cloth="#e8a23a" cloth2="#d84a3a" head="veil" halo={0.45} {...p} />;
/** Shiva's attendants: short, wild-haired */
export const Gana = ({i, ...p}: FP & {i: number}) => <Figure s={0.42} d={1} skin={['#7a8a9a', '#9a7a5a', '#6a7a6a', '#8a6a7a'][i % 4]} cloth={['#c8783a', '#8a3a3a', '#5a5a8a', '#c8a83a'][i % 4]} cloth2="#3a2a24" head={(['jata', 'horns', 'bun', 'turban'] as const)[i % 4]} {...p} />;

/** Pushpaka, the flying golden chariot-palace. origin = middle of the deck; about 900 wide, 620 tall at s=1 */
export const Pushpaka: React.FC<{x: number; y: number; s?: number; r?: number; f: number; fly?: number; o?: number; dead?: number; children?: React.ReactNode; flip?: boolean; glow?: number}> = ({x, y, s = 1, r = 0, f, fly = 1, o = 1, dead = 0, children, flip, glow = 0.6}) => {
  const a = mixHex('#e8b23a', '#8a7a5a', dead), b = mixHex('#b87c1e', '#5e5240', dead), hi = mixHex('#ffe08a', '#b8ac8c', dead), em = mixHex('#2f9a6a', '#4a6a5a', dead), w = Math.sin(f / 5) * 9 * fly;
  const wing = (q: number) => [0, 1, 2, 3].map((i) => <path key={q + '' + i} d={blob([[q * 330, -10 + i * 10], [q * (470 - i * 20), -120 + i * 44 - w * (4 - i)], [q * (600 - i * 48), -176 + i * 62 - w * (6 - i)], [q * (520 - i * 34), -50 + i * 46 - w * 2], [q * 350, 40 + i * 6]])} fill={i % 2 ? hi : a} />);
  return o <= 0.01 ? null : (
    <g transform={`translate(${x} ${y + 9 * fly * Math.sin(f / 21)}) rotate(${r}) scale(${flip ? -s : s} ${s})`} opacity={o}>
      {glow > 0 && <g style={{mixBlendMode: 'screen'}} opacity={glow * (1 - dead)}><path d={ell(0, -150, 560, 330)} fill="#ffb43a" opacity={0.55} filter="url(#soft)" /></g>}
      <g filter="url(#p2)">{wing(-1)}{wing(1)}</g>
      <g filter="url(#p1)">
        <path d={blob([[-210, -420], [-170, -500], [-70, -560], [0, -660], [70, -560], [170, -500], [210, -420]])} fill={a} />
        <path d={poly([[-262, -400], [262, -400], [214, -442], [-214, -442]])} fill={hi} /><path d={circ(0, -668, 17)} fill={hi} />
        {[-1, 0, 1].map((i) => <path key={i} d={ribbon(bez([i * 90, -440], [i * 84, -510], [i * 40, -570], [i * 5, -640], 10), 9, 4)} fill={b} />)}
        <path d={poly([[-190, -404], [190, -404], [190, -20], [-190, -20]])} fill={mixHex('#7a3a1e', '#4a4038', dead)} />
      </g>
      <g filter="url(#p0)">
        {[-1, 1].map((q) => <path key={q} d={poly([[q * 186, -396], [q * 104, -396], [q * 90, -20], [q * 186, -20]])} fill={em} />)}
        {[-1, 1].map((q) => <path key={'l' + q} d={ribbon([[q * 145, -360], [q * 140, -60]], 6, 6) + circ(q * 112, -200, 9)} fill={hi} />)}
      </g>
      {children}
      <g filter="url(#p1)">
        {[-238, 238].map((q) => <g key={q}><path d={ribbon([[q, -400], [q, 0]], 34, 34)} fill={a} /><path d={ribbon([[q - 26, -392], [q + 26, -392]], 18, 18) + ribbon([[q - 26, -10], [q + 26, -10]], 18, 18) + ribbon([[q - 20, -200], [q + 20, -200]], 10, 10)} fill={hi} /></g>)}
        <path d={blob([[-400, -24], [-300, -34], [0, -28], [300, -34], [400, -24], [330, 60], [170, 112], [0, 126], [-170, 112], [-330, 60]])} fill={b} />
        <path d={ribbon(bez([-398, -22], [-200, 4], [200, 4], [398, -22], 20), 18, 18)} fill={hi} />
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${i * 88} ${52 - Math.abs(i) * 8})`}><path d={rays(0, 0, 8, 30, 8, f / 90, 0.32)} fill={a} /><path d={circ(0, 0, 9)} fill={i % 2 ? em : '#c8342a'} /></g>)}
      </g>
    </g>
  );
};

/** Kailash. origin = middle of its foot, about 1500 wide and 900 tall at s=1, flat seat at the top (0,-900).
 * lift: how high the block has come out of the ground, tilt in degrees; roots hang below when lifted */
export const Kailash: React.FC<{x: number; y: number; s?: number; f: number; lift?: number; tilt?: number; shaky?: number; top?: React.ReactNode; front?: React.ReactNode; crack?: number; trees?: number; col?: string; o?: number; root?: number}> = ({x, y, s = 1, f, lift = 0, tilt = 0, shaky = 0, top, front, crack = 0, trees = 1, col = '#5a7488', o = 1, root = 0}) => {
  const dk = mixHex(col, '#0e1a26', 0.32), lt = mixHex(col, '#e8f2fa', 0.22), jx = shaky * 7 * Math.sin(f * 1.9), jy = shaky * 5 * Math.cos(f * 2.3);
  return (
    <g transform={`translate(${x + jx} ${y - lift + jy}) rotate(${tilt}) scale(${s})`} opacity={o}>
      <g filter="url(#p3)">
        {root > 0 && <path d={poly([[-690, -20], [-620, 40 * root], [-520, 16], [-430, 96 * root], [-300, 30], [-190, 130 * root], [-60, 40], [70, 140 * root], [190, 34], [330, 104 * root], [440, 20], [560, 74 * root], [690, -20]])} fill="#4a3a34" />}
        <path d={poly([[-760, 0], [-650, -160], [-560, -210], [-470, -420], [-390, -470], [-310, -690], [-240, -740], [-190, -900], [190, -900], [250, -730], [330, -680], [400, -470], [500, -400], [570, -230], [670, -150], [760, 0]])} fill={col} />
      </g>
      <path d={poly([[190, -900], [250, -730], [330, -680], [400, -470], [500, -400], [570, -230], [670, -150], [760, 0], [300, 0], [240, -240], [140, -420], [150, -640]])} fill={dk} opacity={0.75} />
      <path d={poly([[-470, -420], [-390, -470], [-310, -690], [-240, -640], [-300, -420], [-420, -330]]) + poly([[-180, -560], [-60, -620], [-20, -430], [-130, -360]]) + poly([[-560, -210], [-400, -200], [-330, -60], [-600, -40]])} fill={lt} opacity={0.35} />
      <path d={poly([[-318, -676], [-240, -740], [-190, -900], [190, -900], [250, -730], [318, -686], [262, -640], [206, -700], [150, -610], [80, -720], [10, -640], [-60, -730], [-130, -620], [-200, -690], [-262, -616]])} fill="#eef4f8" filter="url(#p0)" />
      {crack > 0 && <path d={line([[-120, 0], [-70, -110], [-130, -220], [-50, -330], [-100, -440]].slice(0, 1 + Math.ceil(4 * crack)) as P[]) + line([[260, 0], [220, -120], [300, -220], [250, -340]].slice(0, 1 + Math.ceil(3 * crack)) as P[])} stroke="#16202a" strokeWidth={11} fill="none" strokeLinejoin="round" />}
      {trees > 0 && [[-600, -130, 120], [-500, -250, 100], [-420, -110, 130], [520, -230, 110], [610, -110, 130], [420, -90, 120], [-250, -60, 120], [330, -330, 90]].map(([a, b, h], i) => <g key={i} opacity={trees}><path d={poly([[a - h * 0.34, b], [a + h * 0.34, b], [a + 4 * Math.sin(f / 15 + i), b - h]]) + poly([[a - h * 0.26, b - h * 0.4], [a + h * 0.26, b - h * 0.4], [a + 6 * Math.sin(f / 15 + i), b - h * 1.3]])} fill={i % 2 ? '#2f5a4a' : '#3a6a52'} filter="url(#p0)" /></g>)}
      {top && <g transform="translate(0 -896)">{top}</g>}
      {front}
    </g>
  );
};
/** rock falling from around (x, y) */
export const Rocks: React.FC<{x: number; y: number; w?: number; f: number; k?: number; n?: number; col?: string; h?: number; seed?: number}> = ({x, y, w = 900, f, k = 1, n = 16, col = '#4a6072', h = 700, seed = 3}) => {
  if (k <= 0.01) return null;
  let d = '';
  for (let i = 0; i < n; i++) {
    const per = 34 + 26 * hash(seed, i, 1), u = ((f + per * hash(seed, i, 2)) % per) / per, r = 12 + 26 * hash(seed, i, 3), cx = x + w * (hash(seed, i, 4) - 0.5) + 40 * u, cy = y + h * u * u, a = f / 9 + i;
    d += poly([0, 1, 2, 3, 4].map((j) => [cx + r * (0.7 + 0.4 * hash(seed, i, j + 5)) * Math.cos(a + j * 1.26), cy + r * (0.7 + 0.4 * hash(seed, i, j + 5)) * Math.sin(a + j * 1.26)] as P));
  }
  return <path d={d} fill={col} opacity={k} filter="url(#p1)" />;
};
/** Shiva's foot from the side, toes to the right, big toe in front pressing at (0,0). press 0..1 */
export const Foot: React.FC<{x: number; y: number; s?: number; r?: number; press?: number; f: number; glow?: number; flip?: boolean}> = ({x, y, s = 1, r = 0, press = 0, f, glow = 0, flip}) => (
  <g transform={`translate(${x} ${y + 14 * press}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
    {glow > 0 && <g style={{mixBlendMode: 'screen'}} opacity={glow}><path d={ell(-10, -10, 200, 130)} fill="#ffe0a0" filter="url(#soft)" /></g>}
    <g filter="url(#p2)">
      {[3, 2, 1].map((i) => <path key={i} d={blob([[-150 - i * 22, -96 - i * 10], [-70 - i * 20, -92 - i * 9], [-24 - i * 24, -58 - i * 8], [-30 - i * 24, -28 - i * 8], [-90 - i * 20, -30 - i * 6], [-170, -40]])} fill={mixHex('#8a9aa8', '#5a6a7a', 0.18 * i)} />)}
      <path d={blob([[-560, -700], [-400, -700], [-392, -420], [-330, -250], [-210, -160], [-110, -112], [-44, -94], [2, -62], [6, -14], [-30, 0], [-96, -8], [-170, -22], [-300, -20], [-440, -22], [-560, -60], [-590, -190], [-560, -420]])} fill="#8a9aa8" />
      <path d={blob([[-34, -78], [-4, -58], [0, -30], [-30, -36], [-48, -58]])} fill="#dfe8ee" />
      <path d={ribbon(bez([-572, -330], [-520, -270], [-440, -270], [-384, -330], 14), 30, 30)} fill={C.gold} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={circ(-560 + i * 42, -278 - 22 * Math.abs(i - 2) * 0.5 + 2 * Math.sin(f / 9 + i), 15)} fill="#7a3a22" />)}
    </g>
  </g>
);
/** forearms gripped under rock, fingers up: n arms across. k: how far in; pain: tremble */
export const GripArms: React.FC<{x: number; y: number; w?: number; n?: number; f: number; k?: number; pain?: number; s?: number; col?: string}> = ({x, y, w = 1200, n = 10, f, k = 1, pain = 0, s = 1, col = RV.skin}) => (
  <g filter="url(#p1)">
    {Array.from({length: n}, (_, i) => {
      const u = i / (n - 1), X = x + (u - 0.5) * w, bx = x + (u - 0.5) * w * 0.55, j = pain * 7 * Math.sin(f * 1.4 + i * 1.9), up = mix(260, 0, clamp(k * 1.5 - 0.5 * hash(4, i, 1)));
      return (
        <g key={i}>
          <path d={ribbon(bez([bx, y + 760 * s], [bx, y + 420 * s], [X + j, y + 330 * s + up], [X + j, y + up], 16), 88 * s, 60 * s)} fill={i % 2 ? col : mixHex(col, '#1c0f18', 0.2)} />
          <path d={ribbon([[X + j - 38 * s, y + up + 90 * s], [X + j + 38 * s, y + up + 90 * s]], 22 * s, 22 * s)} fill={RV.cloth2} />
          {[-1.5, -0.5, 0.5, 1.5].map((q) => <path key={q} d={ribbon([[X + j + q * 17 * s, y + up + 14 * s], [X + j + q * 21 * s, y + up - 44 * s]], 17 * s, 12 * s)} fill={i % 2 ? mixHex(col, '#ffd0b0', 0.12) : col} />)}
        </g>
      );
    })}
  </g>
);
/** Chandrahasa: a curved blade like a slice of moon. origin = grip */
export const MoonSword: React.FC<{x: number; y: number; s?: number; r?: number; glow?: number; o?: number; f: number}> = ({x, y, s = 1, r = 0, glow = 1, o = 1, f}) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <g style={{mixBlendMode: 'screen'}} opacity={glow}><path d={ell(30, -250, 190, 330)} fill="#cfe4ff" opacity={0.75 + 0.1 * Math.sin(f / 6)} filter="url(#soft)" /></g>
    <g filter="url(#p1)">
      <path d={poly([...bez([-16, -30], [-30, -220], [20, -420], [140, -540], 22), ...bez([140, -540], [80, -390], [44, -220], [30, -30], 22)])} fill="#eef6ff" />
      <path d={ribbon(bez([2, -50], [-4, -220], [36, -390], [112, -500], 20), 7, 2)} fill="#a8c4e0" />
      <path d={poly([[-60, -30], [70, -30], [54, -4], [-46, -4]])} fill={C.gold} /><path d={ribbon([[6, -6], [6, 96]], 24, 22)} fill="#6a2a1e" /><path d={circ(6, 108, 20)} fill={C.goldHi} /><path d={circ(6, -17, 9)} fill="#c8342a" />
    </g>
  </g>
);
/** Lanka on its rock in the sea; burn 0..1 */
export const Lanka: React.FC<{x: number; y: number; s?: number; f: number; burn?: number; lit?: number}> = ({x, y, s = 1, f, burn = 0, lit = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#p2)"><path d={poly([[-900, 60], [-780, -60], [-640, -110], [640, -110], [780, -60], [900, 60]])} fill={mixHex('#4a5a4a', '#2a1410', burn)} /></g>
    <City x={-440} y={-110} s={0.72} mat="gold" f={f} burn={burn} lit={lit} bob={0} glow={0.2} /><City x={440} y={-110} s={0.72} mat="gold" f={f + 30} burn={burn} lit={lit} bob={0} glow={0.2} />
    <City x={0} y={-90} s={1.12} mat="gold" f={f + 10} burn={burn} lit={lit} bob={0} glow={0.35} />
    <path d={poly([[-900, 60], [-700, -20], [-300, -46], [0, -30], [300, -46], [700, -20], [900, 60]])} fill={mixHex('#5a6a50', '#321812', burn)} filter="url(#p1)" />
  </g>
);
/** golden throne, seat height 150 above the origin */
export const Throne: React.FC<{x: number; y: number; s?: number; dim?: number}> = ({x, y, s = 1, dim = 0}) => {
  const a = mixHex('#e0a62e', '#4a3420', dim), b = mixHex('#a86e1c', '#33241a', dim), h = mixHex('#ffe08a', '#7a5a34', dim);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#p2)">
      <path d={blob([[-230, -100], [-250, -460], [-150, -640], [0, -740], [150, -640], [250, -460], [230, -100]])} fill={b} /><path d={blob([[-180, -100], [-196, -440], [-110, -580], [0, -660], [110, -580], [196, -440], [180, -100]])} fill={mixHex('#7a1f2a', '#2a1216', dim)} />
      <path d={poly([[-300, 0], [300, 0], [270, -150], [-270, -150]])} fill={a} /><path d={ribbon([[-286, -150], [286, -150]], 26, 26)} fill={h} />
      {[-1, 1].map((q) => <g key={q}><path d={ribbon([[q * 262, -20], [q * 262, -300]], 44, 36)} fill={a} /><path d={circ(q * 262, -318, 32)} fill={h} /></g>)}
      <path d={rays(0, -770, 14, 52, 10, 0, 0.2) + circ(0, -770, 20)} fill={h} />
      {[-180, -90, 0, 90, 180].map((q) => <path key={q} d={circ(q, -72, 17)} fill="#c8342a" />)}
    </g>
  );
};
/** pillared hall behind the throne scenes */
export const Hall: React.FC<{f: number; col?: string; hi?: string; y?: number}> = ({f, col = '#5a2a22', hi = '#c88a2a', y = 900}) => (
  <g>
    {[0, 1, 2, 3, 4, 5].map((i) => { const X = -60 + i * 408; return <g key={i} filter="url(#p1)"><path d={ribbon([[X, -300], [X, y]], 92, 104)} fill={col} /><path d={ribbon([[X - 74, 150], [X + 74, 150]], 34, 34) + ribbon([[X - 80, y - 20], [X + 80, y - 20]], 50, 50)} fill={hi} /></g>; })}
    <path d={poly([[-400, -300], [2400, -300], [2400, 40], ...Array.from({length: 29}, (_, i) => [2400 - i * 100, i % 2 ? 40 : 96] as P), [-400, 40]])} fill={mixHex(col, '#120608', 0.3)} filter="url(#p1)" />
    {[0, 1, 2, 3, 4].map((i) => { const X = 144 + i * 408; return <g key={i}><path d={ribbon([[X, 60], [X, 210]], 5, 5)} fill={hi} /><path d={poly([[X - 34, 210], [X + 34, 210], [X + 22, 238], [X - 22, 238]])} fill={hi} /><Flame x={X} y={214} w={30} h={74} f={f + i * 17} seed={i} /></g>; })}
  </g>
);
/** sandstone relief look for the temple carving */
export const StoneFilter: React.FC = () => (
  <defs><filter id="stone" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
    <feColorMatrix type="matrix" values="0.36 0.52 0.16 0 0.17  0.30 0.44 0.13 0 0.11  0.22 0.32 0.10 0 0.07  0 0 0 1 0" />
  </filter></defs>
);
/** small roots and trees torn out, flying */
export const Uproot: React.FC<{x: number; y: number; r: number; s?: number; f: number}> = ({x, y, r, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#p1)">
    <path d={ribbon([[0, 0], [0, -150]], 26, 18)} fill="#6a4630" />
    <path d={ribbon(bez([0, -4], [-20, 30], [-60, 40], [-84, 76], 10), 15, 3) + ribbon(bez([0, -4], [6, 40], [-10, 60], [8, 104], 10), 14, 3) + ribbon(bez([0, -4], [30, 26], [60, 34], [88, 70], 10), 15, 3)} fill="#6a4630" />
    <path d={poly([[-96, -110], [96, -110], [4 * Math.sin(f / 7), -260]]) + poly([[-76, -190], [76, -190], [0, -330]]) + poly([[-52, -270], [52, -270], [0, -390]])} fill="#3a6a52" />
  </g>
);
/** scream or song made visible: paper arcs running out of (x, y) */
export const Waves: React.FC<{x: number; y: number; f: number; k: number; col?: string; r?: number; n?: number; sp?: number; w?: number}> = ({x, y, f, k, col = '#ffb48a', r = 1300, n = 6, sp = 26, w = 26}) =>
  k <= 0.01 ? null : <g opacity={k}>{Array.from({length: n}, (_, i) => { const u = ((f / sp + i) % n) / n; return <path key={i} d={circ(x, y, 60 + r * u)} fill="none" stroke={col} strokeWidth={w * (1 - 0.6 * u)} opacity={0.6 * (1 - u)} />; })}</g>;
/** blade of straw */
export const Straw: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#p0)"><path d={ribbon(bez([-120, 10], [-40, -14], [40, 12], [130, -12], 14), 11, 5)} fill="#e6c25a" /><path d={ribbon([[-20, 0], [18, -34]], 6, 2) + ribbon([[30, 0], [70, 30]], 6, 2)} fill="#c89a3a" /></g>;
/** a bundle of straw standing */
export const Sheaf: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#p1)">{Array.from({length: 13}, (_, i) => <path key={i} d={ribbon(bez([(i - 6) * 9, 0], [(i - 6) * 3, -110], [(i - 6) * 6, -170], [(i - 6) * 22 + 6 * Math.sin(f / 13 + i), -280 - 30 * (i % 3)], 12), 10, 5)} fill={i % 2 ? '#e6c25a' : '#c89a3a'} />)}<path d={ribbon([[-40, -124], [40, -124]], 22, 22)} fill="#8a4a22" /></g>;
export {Trident, Flame, Bow, Tree, armPts, ramp, out};
/** an ordinary human */
export const Man = ({i, ...p}: FP & {i: number}) => { const k = ((i % 4) + 4) % 4, w = k === 1; return <Figure d={1} gown={w} skin={['#b0703f', '#c08050', '#8a5a3a', '#a8683e'][k]} cloth={['#efe6d6', '#c8563a', '#d8b06a', '#7a8a5a'][k]} cloth2={['#c8642a', '#e8b23a', '#3f6a8a', '#e8d8b0'][k]} head={(['turban', 'veil', 'bun', 'turban'] as const)[k]} {...p} />; };
