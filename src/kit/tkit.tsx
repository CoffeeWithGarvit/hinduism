/** Tripura (Shiva and the three cities): cast and props */
import React from 'react';
import {Figure, C, FigProps, Halo, Horse, armPts} from './chars';
import {Flame, Trident, Manuscript, Lamp} from './props';
import {poly, circ, ell, ribbon, bez, P, line, rays} from './geo';
import {mix, clamp, hash, lin, out, ramp, sway} from '../lib/anim';
import {Shiva, Vishnu, Brahma, God, Narada, Indra} from './bhkit';
import {blob, mixHex, Tear, Flash, Sea} from './vhkit';
import {Spear} from './rkkit';
export {Shiva, Vishnu, Brahma, God, Narada, Indra, blob, mixHex, Tear, Flash, Sea, Spear};

type FP = Partial<FigProps> & {x: number; y: number; f: number};
/** palms joined at the chest */
export const NAM: [number, number] = [14, 231];
export type Mat = 'gold' | 'silver' | 'iron';
export const MATS: Mat[] = ['gold', 'silver', 'iron'];
export const MC: Record<Mat, {a: string; b: string; hi: string; dk: string; glow: string}> = {
  gold: {a: '#e3a730', b: '#b87c1e', hi: '#ffdc80', dk: '#7a4a14', glow: '#ffc84a'},
  silver: {a: '#c9d2dc', b: '#94a2b2', hi: '#f4f8fc', dk: '#566274', glow: '#d8ecff'},
  iron: {a: '#7b7886', b: '#575462', hi: '#aaa6b6', dk: '#2f2c38', glow: '#ff9a5a'},
};

/** night sky */
export const Stars: React.FC<{f: number; k?: number; n?: number; h?: number; seed?: number}> = ({f, k = 1, n = 46, h = 640, seed = 9}) =>
  k <= 0.01 ? null : <g opacity={k}>{Array.from({length: n}, (_, i) => <path key={i} d={circ(-100 + 2120 * hash(seed, i, 1), -60 + h * hash(seed, i, 2), 2.5 + 3.5 * hash(seed, i, 3) * (1 + 0.6 * Math.sin(f / 9 + i * 2)))} fill="#f6ecd2" />)}</g>;

/** Pushya: the one star, four long points */
export const Star: React.FC<{x: number; y: number; r: number; f: number; k?: number}> = ({x, y, r, f, k = 1}) =>
  k <= 0.01 ? null : (
    <g opacity={clamp(k)}>
      <g style={{mixBlendMode: 'screen'}}><path d={circ(x, y, r * 1.3)} fill="#fff0c0" opacity={0.45} filter="url(#soft)" /></g>
      <path d={rays(x, y, r * 0.2, r * (1.5 + 0.12 * Math.sin(f / 7)), 8, f / 240, 0.38)} fill="#fff4d0" filter="url(#p0)" />
      <path d={circ(x, y, r * 0.36)} fill="#ffffff" />
    </g>
  );
/** a round moon with craters */
export const FullMoon: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) => (
  <g opacity={o}><path d={circ(x, y, r)} fill="#f2ead6" filter="url(#p1)" /><path d={circ(x - r * 0.35, y - r * 0.25, r * 0.17) + circ(x + r * 0.4, y + r * 0.3, r * 0.13) + circ(x + r * 0.25, y - r * 0.45, r * 0.09)} fill="#d9ceb4" /></g>
);
export const SunD: React.FC<{x: number; y: number; r: number; f: number; o?: number}> = ({x, y, r, f, o = 1}) => (
  <g opacity={o}><path d={rays(x, y, r * 1.12, r * 1.75, 18, f / 260, 0.07)} fill="#ffc64a" opacity={0.8} /><path d={circ(x, y, r)} fill="#ffd36b" filter="url(#p1)" /><path d={circ(x, y, r * 0.72)} fill="#fff0b8" opacity={0.6} /></g>
);

/** small trident finial, foot at (x, y) */
const tri = (x: number, y: number, h: number) =>
  ribbon([[x, y], [x, y - h]], h * 0.08, h * 0.05) + ribbon(bez([x - h * 0.24, y - h * 1.02], [x - h * 0.26, y - h * 0.5], [x + h * 0.26, y - h * 0.5], [x + h * 0.24, y - h * 1.02], 14), h * 0.07, h * 0.07) + poly([[x - h * 0.07, y - h], [x, y - h * 1.22], [x + h * 0.07, y - h]]);

/** a flying city on its own cut of rock. origin = middle of the ground plate, about 620 wide and 480 tall at s=1.
 * lit: lamps and windows; burn 0..1: on fire; flag: Shiva's banner; o */
export const City: React.FC<{x: number; y: number; s?: number; mat: Mat; f: number; lit?: number; burn?: number; o?: number; r?: number; build?: number; bob?: number; glow?: number}> = ({x, y, s = 1, mat, f, lit = 1, burn = 0, o = 1, r = 0, build = 1, bob = 1, glow = 0.35}) => {
  if (o <= 0.01) return null;
  const M = MC[mat], q = burn * 0.55, a = mixHex(M.a, '#5a2416', q), b = mixHex(M.b, '#3a1510', q), hi = mixHex(M.hi, '#ff9a4a', q), dk = mixHex(M.dk, '#1e0c0a', q);
  const g = (i: number) => clamp(build * 6 - i); // parts rise one after another
  const w = lit > 0.5 ? '#fff0b0' : dk, by = 9 * bob * Math.sin(f / 34 + x / 300);
  const tower = (cx: number, h: number, ww: number, k: number, col: string, dome: boolean) => k <= 0 ? null : (
    <g key={cx} transform={`translate(0 ${(1 - out(k, 0, 1)) * (h + 60)})`} opacity={k}>
      <path d={poly([[cx - ww / 2, 0], [cx + ww / 2, 0], [cx + ww * 0.44, -h], [cx - ww * 0.44, -h]])} fill={col} />
      {dome ? <path d={blob([[cx - ww * 0.58, -h], [cx - ww * 0.6, -h - ww * 0.45], [cx, -h - ww * 1.15], [cx + ww * 0.6, -h - ww * 0.45], [cx + ww * 0.58, -h]])} fill={hi} /> : <path d={poly([[cx - ww * 0.62, -h], [cx, -h - ww * 1.5], [cx + ww * 0.62, -h]])} fill={hi} />}
      <path d={ell(cx, -h * 0.72, ww * 0.12, ww * 0.2) + ell(cx, -h * 0.42, ww * 0.12, ww * 0.2)} fill={w} />
    </g>);
  return (
    <g transform={`translate(${x} ${y + by * s}) rotate(${r}) scale(${s})`} opacity={o}>
      {glow > 0.01 && <g style={{mixBlendMode: 'screen'}} opacity={glow}><path d={ell(0, -160, 420, 330)} fill={burn > 0.3 ? '#ff6a1a' : M.glow} opacity={0.6} filter="url(#soft)" /></g>}
      {burn > 0.02 && <><Flame x={-190} y={-60} w={170 * burn} h={430 * burn} f={f} seed={2} /><Flame x={200} y={-60} w={180 * burn} h={470 * burn} f={f + 30} seed={6} /></>}
      <g filter="url(#p2)">
        <path d={poly([[-310, 0], [310, 0], [250, 58], [180, 74], [120, 138], [40, 170], [-20, 206], [-90, 142], [-170, 100], [-250, 62]])} fill={b} />
        <path d={poly([[-180, 40], [-60, 34], [-20, 150], [-90, 110]]) + poly([[90, 40], [190, 36], [90, 110]])} fill={dk} opacity={0.45} />
        {tower(-232, 200, 74, g(1), b, true)}{tower(232, 200, 74, g(1.4), b, true)}
        {tower(-150, 250, 62, g(2), a, false)}{tower(150, 250, 62, g(2.4), a, false)}
        {g(3) > 0 && <g transform={`translate(0 ${(1 - out(g(3), 0, 1)) * 400})`} opacity={g(3)}>
          <path d={blob([[-88, 0], [-92, -130], [-74, -240], [-38, -330], [0, -372], [38, -330], [74, -240], [92, -130], [88, 0]])} fill={a} />
          {[-1, 0, 1].map((i) => <path key={i} d={ribbon(bez([i * 46, -10], [i * 50, -160], [i * 36, -270], [i * 6, -356], 12), 9, 4)} fill={b} />)}
          <path d={ell(0, -366, 34, 13)} fill={hi} /><path d={tri(0, -370, 78)} fill={hi} />
          <path d={poly([[6, -440], [80 + 6 * Math.sin(f / 6), -428 + 5 * Math.sin(f / 5)], [6, -408]])} fill="#e9873a" />
        </g>}
        {g(0) > 0 && <g transform={`translate(0 ${(1 - out(g(0), 0, 1)) * 110})`}>
          <path d={poly([[-282, 4], [282, 4], [276, -88], ...Array.from({length: 23}, (_, i) => [264 - i * 24, i % 2 ? -88 : -106] as P), [-276, -88]])} fill={a} />
          <path d={ribbon([[-278, -64], [278, -64]], 9, 9)} fill={hi} />
          <path d={`M-46,4 L-46,-52 Q0,-116 46,-52 L46,4Z`} fill={dk} /><path d={`M-32,4 L-32,-46 Q0,-90 32,-46 L32,4Z`} fill={lit > 0.5 ? '#ffd98a' : mixHex(dk, '#000000', 0.3)} />
          {[-220, -160, -100, 100, 160, 220].map((q2) => <path key={q2} d={ell(q2, -34, 9, 14)} fill={w} />)}
        </g>}
      </g>
      {burn > 0.02 && <><Flame x={0} y={20} w={200 * burn} h={400 * burn} f={f + 60} seed={3} /><Flame x={-250} y={20} w={130 * burn} h={260 * burn} f={f + 11} seed={9} /><Flame x={252} y={20} w={130 * burn} h={280 * burn} f={f + 47} seed={5} /></>}
    </g>
  );
};
/** the three cities. al 0: apart (heaven, sky, earth); 1: in one line. orbit keeps them drifting */
export const trioAt = (f: number, al: number, cx = 960, cy = 520, R = 1, sp = 1): P[] => {
  const A: P[] = [[cx - 540 * R, cy - 130 * R], [cx + 40 * R, cy - 10 * R], [cx + 540 * R, cy + 220 * R]];
  const B: P[] = [[cx, cy - 330 * R], [cx, cy - 20 * R], [cx, cy + 290 * R]];
  return A.map((p, i) => [mix(p[0] + 60 * R * Math.sin((f * sp) / 60 + i * 2.1), B[i][0], al), mix(p[1] + 34 * R * Math.cos((f * sp) / 47 + i * 1.7), B[i][1], al)] as P);
};
export const Trio: React.FC<{f: number; al?: number; cx?: number; cy?: number; R?: number; s?: number; lit?: number; burn?: number; sp?: number; k?: (i: number) => number; glow?: number}> = ({f, al = 0, cx, cy, R = 1, s = 0.55, lit = 1, burn = 0, sp = 1, k, glow}) => (
  <g>{trioAt(f, al, cx, cy, R, sp).map((p, i) => <City key={i} x={p[0]} y={p[1]} s={s} mat={MATS[i]} f={f + i * 23} lit={lit} burn={burn} bob={1 - al} o={k ? k(i) : 1} glow={glow} />)}</g>
);

/** the arrow, flying right, nock at the origin, 420 long. fire: burning tail; vish: Vishnu's blue light in it */
export const ArrowT: React.FC<{x: number; y: number; r?: number; s?: number; f: number; fire?: number; vish?: number; o?: number; glow?: number}> = ({x, y, r = 0, s = 1, f, fire = 0, vish = 0, o = 1, glow = 0.6}) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {glow > 0 && <g style={{mixBlendMode: 'screen'}} opacity={glow}><path d={ell(370, 0, 150, 70)} fill="#ffb04a" filter="url(#soft)" />{vish > 0 && <path d={ell(180, 0, 260, 60)} fill="#5a8aff" opacity={vish} filter="url(#soft)" />}</g>}
    {fire > 0.01 && [0, 1, 2].map((i) => <path key={i} d={ribbon(Array.from({length: 16}, (_, j) => [340 - j * 62 * fire, (j / 15) * (30 - 12 * i) * Math.sin(f / 2.2 - j * 0.7 + i * 2)] as P), [54, 34, 16][i], 2)} fill={['#f26b1d', '#ff9a3a', '#ffe08a'][i]} opacity={0.9} />)}
    <g filter="url(#p1)">
      <path d={ribbon([[0, 0], [350, 0]], 13, 13)} fill={mixHex('#8a5a2a', '#3f69c4', vish)} />
      <path d={ribbon([[70, 0], [120, 0]], 22, 22) + ribbon([[230, 0], [262, 0]], 20, 20)} fill={C.gold} />
      <path d={poly([[4, -4], [-44, -34], [40, -34], [78, -5]]) + poly([[4, 4], [-44, 34], [40, 34], [78, 5]])} fill={vish > 0.5 ? '#6a92e8' : '#c8342a'} />
      <path d={poly([[336, -9], [322, -40], [440, 0], [322, 40], [336, 9]])} fill={C.goldHi} />
      <path d={poly([[350, -4], [345, -20], [418, 0]])} fill="#fff4d0" />
    </g>
  </g>
);

/** Shiva with his bow. draw 0..1; loose >0 the arrow has gone; aim in degrees above level; hold: an arrow on the string */
export const Archer: React.FC<{x: number; y: number; s?: number; f: number; draw?: number; loose?: number; aim?: number; flip?: boolean; halo?: number; hold?: boolean; vish?: number; o?: number; hum?: number; noLegs?: boolean}> = ({x, y, s = 1, f, draw = 1, loose = 0, aim = 20, flip, halo = 0.85, hold = true, vish = 1, o = 1, hum = 0, noLegs}) => {
  const d = clamp(draw) * (1 - clamp(loose * 6));
  const aL: [number, number] = loose > 0 ? [mix(93, 118, clamp(loose * 3)), mix(-183, -120, clamp(loose * 3))] : [mix(-70, 93, draw), mix(-20, -183, draw)];
  const nx = mix(214, -90, d), Y = -457, hx = 312, wb = Math.sin(f * 1.7) * hum * 4 + (loose > 0 ? 26 * Math.sin(f * 1.9) * Math.exp(-loose * 5) : 0);
  const B = mix(98, 150, d), Hh = mix(300, 268, d), tipU: P = [hx - B, Y - Hh], tipD: P = [hx - B, Y + Hh];
  const lim = (sg: number) => bez([hx, Y], [hx + 34, Y - sg * Hh * 0.35], [hx - B * 0.35, Y - sg * Hh * 0.72], [hx - B, Y - sg * Hh], 18);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
      {halo > 0 && <g transform={`rotate(${-aim} 0 -300)`}><Halo x={0} y={-535} r={110} k={halo} f={f} /></g>}
      <g transform={`rotate(${-aim} 0 -300)`}><path d={line([tipU, [(d > 0.02 ? nx : hx - B) + wb, Y], tipD])} fill="none" stroke="#fff2d0" strokeWidth={5} strokeLinejoin="round" /></g>
      <Shiva x={0} y={0} f={f} aR={[90, 0]} aL={aL} bend={-aim} tilt={aim * 0.5} halo={0} noLegs={noLegs} />
      <g transform={`rotate(${-aim} 0 -300)`}>
        <g filter="url(#p1)">
          <path d={ribbon(lim(1), 30, 12)} fill="#a8762a" /><path d={ribbon(lim(-1), 30, 12)} fill="#a8762a" />
          <path d={ribbon(lim(1).slice(2, 16), 8, 5)} fill="#ffd97a" /><path d={ribbon(lim(-1).slice(2, 16), 8, 5)} fill="#ffd97a" />
          <path d={ribbon([[hx, Y - 40], [hx, Y + 40]], 36, 36)} fill="#7a1f1c" />
          <path d={circ(tipU[0], tipU[1], 12) + circ(tipD[0], tipD[1], 12)} fill={C.goldHi} />
        </g>
        {hold && loose <= 0 && <ArrowT x={d > 0.02 ? nx : hx - B} y={Y} f={f} s={1.12} vish={vish} glow={0.4 + 0.6 * d} />}
      </g>
    </g>
  );
};

/** three lines of ash on the forehead: the mark of a devotee. k 0..1 */
const Mark: React.FC<{p: FP; k: number}> = ({p, k}) => {
  if (k <= 0.01) return null;
  const s = p.s ?? 1, pose = p.pose ?? 'stand', hipY = pose === 'stand' ? -300 : pose === 'sit' ? -120 : -190, hY = hipY - 235;
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${p.flip ? -s : s} ${s}) rotate(${p.bend ?? 0} 0 ${hipY}) rotate(${p.tilt ?? 0} 0 ${hY + 40})`} opacity={k * (p.o ?? 1)}>
      <path d={[0, 1, 2].map((i) => ribbon([[-24, hY - 18 + i * 9], [24, hY - 18 + i * 9]], 5, 5)).join('')} fill="#fbf4e4" /><path d={circ(0, hY - 9, 5)} fill="#c8342a" />
    </g>
  );
};
export const BRO = [
  {skin: '#8a4030', cloth: '#d99a2a', cloth2: '#ffd36b'}, {skin: '#46607a', cloth: '#b8c4d0', cloth2: '#eef4fa'}, {skin: '#4d4658', cloth: '#5e5a6a', cloth2: '#a8542e'},
];
/** the sons of Taraka: 0 Tarakaksha (gold), 1 (silver), 2 (iron) */
export const Bro = ({i, mark = 1, crown, ...p}: FP & {i: number; mark?: number; crown?: boolean}) => (
  <g><Figure s={1} d={2} {...BRO[i]} head={crown ? 'crown' : 'horns'} collar {...p} /><Mark p={p} k={mark} /></g>
);
export const FOLK = [['#7a5a3a', '#c8783a', '#f0c86a'], ['#5a6a4a', '#8a3a4a', '#f3d8b0'], ['#6a4a5a', '#3f7a78', '#f0c86a'], ['#8a5a48', '#d8a848', '#a8342a'], ['#4a5a6a', '#b85a3a', '#e8d8b0'], ['#7a4a3a', '#5a4a8a', '#f0c86a']];
/** people of the cities; i picks the look (odd = women) */
export const Folk = ({i, mark = 1, ...p}: FP & {i: number; mark?: number}) => {
  const c = FOLK[((i % 6) + 6) % 6];
  return <g><Figure s={0.6} d={1} skin={c[0]} cloth={c[1]} cloth2={c[2]} gown={i % 2 === 1} head={i % 2 ? 'veil' : 'horns'} {...p} /><Mark p={{s: 0.6, ...p}} k={mark} /></g>;
};
export const Taraka = (p: FP) => <Figure s={1} d={2} skin="#4a2a2e" cloth="#2a1418" cloth2="#b8342a" head="crown" collar {...p} />;
/** Skanda: a youth in red and gold with his spear */
export const Skanda = (p: FP) => <Figure s={0.92} d={2} skin="#d08a50" cloth="#c8342a" cloth2="#ffd36b" head="tiara" collar halo={0.8} haloCol="#ffc070" holdR={<Spear s={1.1} />} aR={[50, 128]} {...p} />;
/** Maya the builder: teal skin, white beard, orange turban, a measuring rod */
export const Rod: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d={ribbon([[0, 70], [0, -330]], 15, 15)} fill="#c89a4a" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={ribbon([[-12, 40 - i * 62], [12, 40 - i * 62]], 7, 7)} fill="#7a3a1e" />)}<path d={circ(0, -340, 18)} fill={C.goldHi} /></g>;
export const Maya = ({mark = 1, ...p}: FP & {mark?: number}) => <g><Figure s={1} d={2} skin="#3f8480" cloth="#e6d6b4" cloth2="#e07a2e" head="turban" beard="#f3ead8" collar {...p} /><Mark p={{...p, y: p.y + 10 * (p.s ?? 1)}} k={mark} /></g>;
/** the stranger Vishnu makes: an ordinary man in plain clothes, dark hair. No sect's dress. */
export const Teacher = (p: FP) => {
  const s = p.s ?? 1, hY = -535;
  return (
    <g>
      <Figure s={1} d={2} skin="#b87a50" cloth="#7d93a8" cloth2="#dfe6ea" gown {...p} />
      <g transform={`translate(${p.x} ${p.y}) scale(${p.flip ? -s : s} ${s}) rotate(${p.bend ?? 0} 0 -300) rotate(${p.tilt ?? 0} 0 ${hY + 40})`} opacity={p.o ?? 1}>
        <path d={blob([[-46, hY + 22], [-54, hY - 16], [-34, hY - 50], [4, hY - 60], [40, hY - 46], [53, hY - 12], [46, hY + 20], [36, hY - 14], [2, hY - 28], [-36, hY - 12]])} fill="#3a2620" filter="url(#p0)" />
      </g>
    </g>
  );
};

/** Nandi's head: a white bull, front on. origin = centre of the face */
export const BullHead: React.FC<{x: number; y: number; s?: number; r?: number; f?: number}> = ({x, y, s = 1, r = 0, f = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={ribbon(bez([-34, -40], [-84, -58], [-104, -96], [-74, -136], 14), 24, 4) + ribbon(bez([34, -40], [84, -58], [104, -96], [74, -136], 14), 24, 4)} fill="#c9a24a" />
    <path d={ell(-68, -18 + 3 * Math.sin(f / 13), 32, 14) + ell(68, -18 + 3 * Math.sin(f / 11), 32, 14)} fill="#d8cdbb" />
    <path d={blob([[-48, -46], [-54, -8], [-36, 34], [-32, 66], [0, 80], [32, 66], [36, 34], [54, -8], [48, -46], [0, -62]])} fill="#f3ecdf" />
    <path d={blob([[-34, 44], [-36, 66], [0, 84], [36, 66], [34, 44], [0, 36]])} fill="#d9b9a4" />
    <path d={ell(-14, 60, 6, 8) + ell(14, 60, 6, 8) + circ(-26, -8, 7) + circ(26, -8, 7)} fill="#3a2620" />
    <path d={[0, 1, 2].map((i) => ribbon([[-20, -44 + i * 9], [20, -44 + i * 9]], 4, 4)).join('')} fill="#c8783a" />
  </g>
);
export const Nandi = (p: FP) => {
  const s = p.s ?? 1, pose = p.pose ?? 'stand', hipY = pose === 'stand' ? -300 : pose === 'sit' ? -120 : -190;
  return (
    <g opacity={p.o ?? 1}>
      <Figure d={2} skin="#e6ddd0" cloth="#b8442a" cloth2="#e8b23a" headless collar {...p} s={s} o={1} />
      <g transform={`translate(${p.x} ${p.y}) scale(${p.flip ? -s : s} ${s}) rotate(${p.bend ?? 0} 0 ${hipY})`} filter="url(#p1)"><path d={ribbon([[0, hipY - 150], [0, hipY - 200]], 50, 46)} fill="#e6ddd0" /><BullHead x={0} y={hipY - 236} r={p.tilt ?? 0} f={p.f} /></g>
    </g>
  );
};
const dir = (a: number): P => [Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180)];
const add = (p: P, d: P, l: number): P => [p[0] + d[0] * l, p[1] + d[1] * l];
/** Nandi running to the right; ph = stride phase */
export const NandiRun: React.FC<{x: number; y: number; s?: number; f: number; ph: number; lean?: number; o?: number; flip?: boolean}> = ({x, y, s = 1, f, ph, lean = 20, o = 1, flip}) => {
  const bob = -20 * Math.abs(Math.cos(ph)), hip: P = [0, -310 + bob], sh: P = [0, hip[1] - 165];
  const leg = (k: number, col: string) => { const q = ph + k * Math.PI, th = 46 * Math.sin(q), kn = add(hip, dir(th), 155), ft = add(kn, dir(th - 10 - 88 * Math.max(0, Math.cos(q))), 160); return <g key={'l' + k}><path d={ribbon([hip, kn, ft], 54, 30) + circ(kn[0], kn[1], 20)} fill={col} /><path d={ell(ft[0] + 16, ft[1] + 4, 28, 12)} fill="#8a6a4a" /></g>; };
  const arm = (k: number, col: string) => { const q = ph + k * Math.PI, u = -56 * Math.sin(q), el = add(sh, dir(u), 112), hd = add(el, dir(u + 85), 100); return <path key={'a' + k} d={ribbon([sh, el, hd], 42, 28) + circ(el[0], el[1], 18) + circ(hd[0], hd[1], 19)} fill={col} />; };
  const fl = 14 * Math.sin(f / 3);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
      <g filter="url(#p2)">{leg(1, '#bfb2a0')}<g transform={`rotate(${lean} ${hip[0]} ${hip[1]})`}>{arm(1, '#bfb2a0')}</g></g>
      <g filter="url(#p2)">
        <g transform={`rotate(${lean} ${hip[0]} ${hip[1]})`}>
          <path d={ribbon(bez([-30, sh[1] + 20], [-120, sh[1] + 10 + fl], [-190, sh[1] + 60 - fl], [-280, sh[1] + 40 + fl], 14), 54, 14)} fill="#e8b23a" />
          <path d={poly([[-60, sh[1] - 4], [62, sh[1] - 4], [48, hip[1]], [-44, hip[1]]])} fill="#e6ddd0" />
          <path d={ribbon([[0, sh[1] + 6], [10, sh[1] - 50]], 54, 48)} fill="#e6ddd0" />
          <path d={ribbon(bez([-50, sh[1] + 4], [-20, sh[1] + 44], [30, sh[1] + 44], [54, sh[1] + 4], 12), 12, 12)} fill={C.gold} />
          <BullHead x={20} y={sh[1] - 82} r={-10} f={f} />
        </g>
        <path d={poly([[-50, hip[1] - 26], [54, hip[1] - 26], [66, hip[1] + 76], [-74 - fl, hip[1] + 96], [-90 - fl, hip[1] + 40]])} fill="#b8442a" />
        {leg(0, '#e6ddd0')}
        <g transform={`rotate(${lean} ${hip[0]} ${hip[1]})`}>{arm(0, '#f3ecdf')}</g>
      </g>
    </g>
  );
};

/** a linga on its base, with a garland and an oil lamp. lit 0..1 */
export const Linga: React.FC<{x: number; y: number; s?: number; f: number; lit?: number; o?: number}> = ({x, y, s = 1, f, lit = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {lit > 0.01 && <g style={{mixBlendMode: 'screen'}} opacity={0.7 * lit}><path d={ell(0, -130, 210, 190)} fill="#ffb84a" filter="url(#soft)" /></g>}
    <g filter="url(#p1)">
      <path d={poly([[-130, 0], [130, 0], [110, -36], [-110, -36]])} fill="#5a5260" /><path d={poly([[-90, -36], [90, -36], [170, -62], [160, -84], [-120, -84], [-130, -60]])} fill="#6e6676" />
      <path d={blob([[-58, -80], [-60, -170], [-42, -222], [0, -240], [42, -222], [60, -170], [58, -80]])} fill="#3f3a48" />
      <path d={[0, 1, 2].map((i) => ribbon([[-38, -186 + i * 15], [38, -186 + i * 15]], 8, 8)).join('')} fill="#fbf4e4" /><path d={circ(0, -171, 9)} fill="#c8342a" />
      <path d={Array.from({length: 11}, (_, i) => { const u = i / 10; return circ(mix(-62, 62, u), -112 + 26 * Math.sin(Math.PI * u), 9); }).join('')} fill={mixHex('#6a5a4a', '#ff9a3a', lit)} />
    </g>
    <Lamp x={-190} y={0} s={0.7} f={f} lit={lit} /><Lamp x={190} y={0} s={0.7} f={f + 20} lit={lit} />
  </g>
);
/** a small temple of Shiva, linga seen in its doorway */
export const Shrine: React.FC<{x: number; y: number; s?: number; f: number; lit?: number; o?: number; mat?: Mat}> = ({x, y, s = 1, f, lit = 1, o = 1, mat = 'gold'}) => {
  const M = MC[mat];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <g filter="url(#p2)">
        <path d={blob([[-120, -210], [-104, -330], [-58, -440], [0, -500], [58, -440], [104, -330], [120, -210]])} fill={M.a} />
        {[-1, 0, 1].map((i) => <path key={i} d={ribbon(bez([i * 60, -220], [i * 58, -330], [i * 36, -420], [i * 5, -480], 10), 11, 4)} fill={M.b} />)}
        <path d={poly([[-170, 0], [170, 0], [160, -200], [-160, -200]])} fill={M.b} /><path d={poly([[-185, -196], [185, -196], [170, -226], [-170, -226]])} fill={M.hi} /><path d={poly([[-200, 0], [200, 0], [214, 26], [-214, 26]])} fill={M.dk} />
        <path d={tri(0, -494, 74)} fill={M.hi} />
        <path d={poly([[6, -560], [84 + 6 * Math.sin(f / 6 + x), -548 + 5 * Math.sin(f / 5)], [6, -526]])} fill="#e9873a" />
        <path d={`M-84,0 L-84,-110 Q0,-210 84,-110 L84,0Z`} fill={mixHex('#1c1420', '#a8541e', lit)} />
      </g>
      <Linga x={0} y={0} s={0.42} f={f} lit={lit} />
    </g>
  );
};

/** the chariot made of the universe. origin = ground under the middle. build 0..1 brings the parts in, fall: horses down */
export const CosmicCar: React.FC<{x: number; y: number; s?: number; f: number; build?: number; roll?: number; fall?: number; horses?: number; sit?: React.ReactNode; driver?: React.ReactNode; press?: number}> = ({x, y, s = 1, f, build = 1, roll = 1, fall = 0, horses = 1, sit, driver, press = 0}) => {
  const g = (i: number) => clamp(build * 5 - i), from = (i: number, dx: number, dy: number) => { const u = 1 - out(g(i), 0, 1); return `translate(${dx * u} ${dy * u})`; };
  const wheel = (cx: number, moon: boolean) => (
    <g transform={`translate(${cx} -132) rotate(${f * 3 * roll})`} filter="url(#p1)">
      <path d={circ(0, 0, 132)} fill={moon ? '#eee6d2' : '#ffc64a'} /><path d={circ(0, 0, 104)} fill={moon ? '#6a7690' : '#b8541e'} />
      <path d={rays(0, 0, 14, 122, 12, 0, 0.05)} fill={moon ? '#eee6d2' : '#ffd97a'} /><path d={circ(0, 0, 30)} fill={moon ? '#c9d2dc' : '#ffe9a8'} />
      {moon && <path d={circ(-40, -60, 14) + circ(58, 34, 10)} fill="#c9bfa6" />}
    </g>);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`translate(0 ${26 * press})`}>
        {horses > 0 && <g opacity={clamp(horses * 2)}>
          {[0, 1, 2, 3].map((i) => { const k = out(clamp(horses * 4 - i), 0, 1), fl = clamp(fall * 1.6 - i * 0.16); return (
            <g key={i} transform={`translate(${520 + i * 66 + 500 * (1 - k)} ${-26 * (3 - i) + 6}) translate(0 ${70 * fl}) rotate(${14 * fl})`} opacity={k}>
              <Horse x={0} y={0} s={1.02} f={f + i * 5} gallop={roll * (1 - fl)} col={['#f3ecdf', '#e6c890', '#d8a878', '#c9d2dc'][i]} />
              <Manuscript x={0} y={-262} s={0.36} glow={0.6} />
            </g>); })}
          <path d={ribbon(bez([240, -250], [380, -300], [520, -260], [700, -250], 16), 9, 6)} fill="#7a3a1e" opacity={clamp(horses * 2 - 1)} />
        </g>}
        <g transform={from(1, -500, -260)} opacity={g(1)}>
          <g filter="url(#p2)"><path d={poly([[-300, -330], [-250, -470], [-196, -400], [-120, -590], [-40, -440], [20, -520], [90, -400], [150, -470], [230, -330]])} fill="#4d6a80" /><path d={poly([[-150, -518], [-120, -590], [-84, -522], [-112, -500]]) + poly([[-268, -420], [-250, -470], [-226, -438], [-246, -412]]) + poly([[4, -492], [20, -520], [46, -478], [22, -468]])} fill="#f2f6fa" /></g>
        </g>
        <g transform={from(3, 0, -600)} opacity={g(3)}>
          <g filter="url(#p1)"><path d={ribbon([[-150, -300], [-150, -900]], 14, 14)} fill="#a8762a" /><path d={blob([[-330, -880], [-300, -960], [-150, -1030], [0, -960], [30, -880], [-150, -905]])} fill="#2c2450" /><path d={ribbon([[-326, -878], [-150, -902], [26, -878]], 12, 12)} fill={C.goldHi} /></g>
          <path d={Array.from({length: 12}, (_, i) => circ(-300 + 300 * hash(4, i, 1), -925 - 50 * hash(4, i, 2), 4)).join('')} fill="#fff4d0" />
        </g>
        {sit}
        <g transform={from(0, 0, 300)} opacity={g(0)}>
          <g filter="url(#p2)"><path d={poly([[-320, -236], [320, -236], [290, -176], [-290, -176]])} fill="#8a4a22" /><path d={poly([[-316, -236], [250, -236], [262, -340], [150, -322], [-40, -350], [-220, -322], [-330, -372]])} fill="#b87c1e" /><path d={ribbon(bez([-330, -372], [-220, -312], [-40, -342], [262, -340], 20), 14, 14)} fill={C.goldHi} />
            <path d={Array.from({length: 6}, (_, i) => circ(-250 + i * 90, -278, 17)).join('')} fill="#c8342a" /><path d={Array.from({length: 6}, (_, i) => circ(-250 + i * 90, -278, 7)).join('')} fill="#ffe9a8" /></g>
        </g>
        {driver}
        <g transform={from(2, -700, 0)} opacity={g(2)}>{wheel(-190, false)}</g>
        <g transform={from(2.4, 700, 0)} opacity={g(2.4)}>{wheel(170, true)}</g>
      </g>
    </g>
  );
};
/** a moth, wings beating; burn 0..1 chars it */
export const Moth: React.FC<{x: number; y: number; s?: number; r?: number; f: number; burn?: number; o?: number; col?: string}> = ({x, y, s = 1, r = 0, f, burn = 0, o = 1, col = '#d8c4a0'}) => {
  const w = 0.55 + 0.45 * Math.sin(f / 1.7 + x), c = mixHex(col, '#2a1410', burn);
  return o <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o} filter="url(#p0)">
      {[-1, 1].map((q) => <g key={q} transform={`scale(${q * w} 1)`}><path d={blob([[4, -8], [50, -56], [92, -40], [70, 2], [6, 10]])} fill={c} /><path d={blob([[4, 6], [58, 8], [60, 50], [20, 48]])} fill={mixHex('#b89868', '#1e0e0a', burn)} /><path d={circ(62, -28, 9)} fill="#7a4a2a" /></g>)}
      <path d={ell(0, 6, 8, 34)} fill="#5a3a26" /><path d={ribbon(bez([0, -26], [-6, -46], [-18, -54], [-28, -52], 8), 3, 2) + ribbon(bez([0, -26], [6, -46], [18, -54], [28, -52], 8), 3, 2)} fill="#5a3a26" />
    </g>
  );
};
/** a spirit called out of the fire: smoke body, trident */
export const Spirit = ({i = 0, ...p}: FP & {i?: number}) => (
  <Figure s={0.7} d={1} skin={['#7a2f22', '#8a4a22', '#5e2430'][i % 3]} cloth="#3a1216" cloth2="#ff9a3a" head={i % 2 ? 'horns' : 'jata'} {...p} aR={p.aR ?? [60, 100]} holdR={p.holdR ?? (i % 3 === 1 ? <g><path d={poly([[-8, 40], [8, 40], [20, -190], [-20, -190]])} fill="#8a5a32" /></g> : <Trident s={0.9} />)} />
);
/** a cup folded from one leaf, held by a thorn. burn 0..1 */
export const LeafCup: React.FC<{x: number; y: number; s?: number; f: number; burn?: number; o?: number}> = ({x, y, s = 1, f, burn = 0, o = 1}) => {
  const c = (h: string) => mixHex(h, '#1e0e0a', burn), sh = 1 - 0.35 * burn;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <Flame x={0} y={-60} w={300 * Math.min(1, burn * 2)} h={420 * Math.min(1, burn * 2)} f={f} seed={4} />
      <g filter="url(#p2)" transform={`scale(${sh} ${mix(1, 0.8, burn)})`}>
        <path d={blob([[-240, -190], [-120, -230], [0, -210], [120, -230], [250, -196], [190, -60], [90, 0], [-90, 0], [-190, -60]])} fill={c('#4a7a3a')} />
        <path d={blob([[-240, -190], [-80, -160], [30, -60], [60, 0], [-90, 0], [-190, -60]])} fill={c('#6a9a46')} />
        <path d={ribbon(bez([-236, -188], [-120, -120], [-20, -60], [50, -4], 12), 8, 5)} fill={c('#a8c878')} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={ribbon([[-190 + i * 56, -158 + i * 36], [-170 + i * 40, -80 + i * 22]], 4, 2)} fill={c('#a8c878')} />)}
        <path d={ribbon([[20, -110], [120, -70]], 9, 3)} fill={c('#7a5a3a')} />
      </g>
      {burn > 0.02 && <><Flame x={-130} y={-30} w={130 * burn} h={260 * burn} f={f + 9} seed={7} /><Flame x={130} y={-30} w={140 * burn} h={280 * burn} f={f + 33} seed={8} /></>}
    </g>
  );
};
/** a mother holding her little boy up. lift 0..1 */
export const MotherChild: React.FC<{x: number; y: number; s?: number; f: number; lift?: number; mark?: number}> = ({x, y, s = 1, f, lift = 1, mark = 0}) => {
  const a = mix(38, 142, lift), b = mix(-112, 34, lift), hd = armPts([82, -455], [a, b], -1).hd;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Figure x={0} y={0} f={f} d={2} gown skin="#a86a4a" cloth="#b8445a" cloth2="#f0c070" head="veil" collar aL={[a, b]} aR={[a, b]} tilt={-3} />
      <Figure x={0} y={hd[1] + 118} s={0.44} f={f + 9} d={1} skin="#b87a54" cloth="#f0c86a" cloth2="#c8342a" aL={[34 + 10 * Math.sin(f / 7), 20]} aR={[34 + 10 * Math.cos(f / 8), 20]} head="none" />
      <path d={blob([[-22, 0], [-18, -20], [0, -26], [18, -20], [22, 0], [0, -10]])} transform={`translate(0 ${hd[1] + 118 - 235})`} fill="#3a2620" />
      {mark > 0 && null}
    </g>
  );
};
/** Maya's own house, small and fine, on a slip of rock */
export const House: React.FC<{x: number; y: number; s?: number; f: number; lit?: number; o?: number; r?: number; fly?: number}> = ({x, y, s = 1, f, lit = 1, o = 1, r = 0, fly = 0}) => (
  <g transform={`translate(${x} ${y + 6 * fly * Math.sin(f / 16)}) rotate(${r}) scale(${s})`} opacity={o}>
    <g style={{mixBlendMode: 'screen'}} opacity={0.6 * lit}><path d={ell(0, -120, 300, 220)} fill="#ffc86a" filter="url(#soft)" /></g>
    <g filter="url(#p2)">
      <path d={poly([[-210, 0], [210, 0], [150, 46], [60, 60], [10, 96], [-60, 56], [-160, 40]])} fill="#6a4a3a" opacity={fly > 0 ? 1 : 0} />
      <path d={poly([[-160, 0], [160, 0], [152, -150], [-152, -150]])} fill="#d8a458" /><path d={poly([[-200, -140], [200, -140], [120, -226], [-120, -226]])} fill="#a83e2a" /><path d={poly([[-90, -222], [90, -222], [84, -270], [-84, -270]])} fill="#e6bc74" /><path d={poly([[-124, -264], [124, -264], [0, -356]])} fill="#c8502e" />
      <path d={circ(0, -362, 12)} fill={C.goldHi} /><path d={`M-32,0 L-32,-76 Q0,-118 32,-76 L32,0Z`} fill="#5a2a1a" />
      <path d={[-104, 104].map((q) => poly([[q - 24, -52], [q + 24, -52], [q + 24, -108], [q - 24, -108]])).join('') + poly([[-20, -230], [20, -230], [20, -258], [-20, -258]])} fill={lit > 0.5 ? '#fff0b0' : '#4a2a1a'} />
      <path d={ribbon([[-104, -108], [-104, -52]], 5, 5) + ribbon([[104, -108], [104, -52]], 5, 5)} fill="#a8622e" />
    </g>
  </g>
);
/** flames all along the ground */
export const FireRow: React.FC<{y: number; f: number; k: number; h?: number; n?: number; x0?: number; x1?: number; seed?: number}> = ({y, f, k, h = 300, n = 11, x0 = -100, x1 = 2020, seed = 1}) =>
  k <= 0.01 ? null : <g>{Array.from({length: n}, (_, i) => <Flame key={i} x={mix(x0, x1, i / (n - 1)) + 40 * hash(seed, i, 1)} y={y} w={(150 + 90 * hash(seed, i, 2)) * Math.min(1, k * 1.5)} h={h * k * (0.6 + 0.7 * hash(seed, i, 3))} f={f + i * 13} seed={seed + i} />)}</g>;
/** the lock on the fortress door, its keyhole a crescent; open 0..1 */
export const Lock: React.FC<{x: number; y: number; s?: number; f: number; open?: number; glow?: number}> = ({x, y, s = 1, f, open = 0, glow = 0.6}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g style={{mixBlendMode: 'screen'}} opacity={glow}><path d={circ(0, 0, 230)} fill="#9fc4ff" filter="url(#soft)" /></g>
    <g filter="url(#p2)">
      <g transform={`translate(0 ${-60 * open}) rotate(${-24 * open} 80 -80)`}><path d={ribbon(bez([-82, -70], [-90, -270], [90, -270], [82, -70], 24), 34, 34)} fill="#c9d2dc" /></g>
      <path d={blob([[-140, -90], [140, -90], [150, 30], [90, 130], [0, 156], [-90, 130], [-150, 30]])} fill="#c8902e" /><path d={blob([[-112, -66], [112, -66], [120, 26], [70, 106], [0, 126], [-70, 106], [-120, 26]])} fill="#e8b23a" />
      <path d="M-50,-6 a56,56 0 1,0 100,0 a46,46 0 1,1 -100,0Z" fill="#fbf4e4" /><path d={circ(0, -4, 13) + poly([[-7, 0], [7, 0], [12, 40], [-12, 40]])} fill="#5a2a1a" />
    </g>
    <path d={circ(0, 20, 190 + 6 * Math.sin(f / 10))} fill="none" stroke="#d8ecff" strokeWidth={4} strokeDasharray="14 18" strokeDashoffset={f} opacity={0.7} />
  </g>
);
/** a wishing tree hung with lights and jewels */
export const WishTree: React.FC<{x: number; y: number; s?: number; f: number; o?: number; lit?: number}> = ({x, y, s = 1, f, o = 1, lit = 1}) => {
  const w = sway(f, 0.8, 5, x);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <g filter="url(#p2)">
        <path d={ribbon(bez([0, 0], [-24, -90], [18, -170], [w, -250], 14), 48, 22) + ribbon(bez([0, -140], [60, -190], [110, -210], [150 + w, -260], 10), 22, 10) + ribbon(bez([-4, -130], [-60, -190], [-110, -200], [-150 + w, -250], 10), 22, 10)} fill="#7a4a2a" />
        <path d={circ(w, -330, 120) + circ(-140 + w, -280, 92) + circ(144 + w, -290, 96) + circ(-70 + w, -400, 84) + circ(80 + w, -400, 84)} fill="#3f7a52" /><path d={circ(-40 + w, -350, 70) + circ(110 + w, -330, 54) + circ(-150 + w, -300, 50)} fill="#5a9a62" />
      </g>
      {Array.from({length: 13}, (_, i) => { const xx = -210 + i * 35 + w, yy = -270 - 130 * hash(3, i, 1) + 60 * Math.abs(i - 6) / 6; return <g key={i}><path d={ribbon([[xx, yy - 20], [xx + 2 * Math.sin(f / 12 + i), yy]], 3, 2)} fill="#d8c48a" /><path d={circ(xx + 2 * Math.sin(f / 12 + i), yy + 8, 10 + 2 * Math.sin(f / 8 + i))} fill={['#ffd36b', '#ff9a6a', '#9fe0ff', '#f0a0c8'][i % 4]} opacity={0.3 + 0.7 * lit} /></g>; })}
    </g>
  );
};
/** a stone slab with words cut into it */
export const Slab: React.FC<{x: number; y: number; s?: number; lines: string[]; k: (i: number) => number; crack?: number; size?: number}> = ({x, y, s = 1, lines, k, crack = 0, size = 56}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#p3)"><path d={poly([[-560, -210], [-300, -232], [120, -222], [548, -206], [566, 40], [540, 214], [200, 226], [-240, 216], [-556, 204], [-570, 10]])} fill="#8a8290" /><path d={poly([[-530, -184], [518, -180], [530, 186], [-528, 178]])} fill="#a29aa8" /></g>
    {lines.map((t, i) => <text key={i} x={0} y={-(lines.length - 1) * size * 0.68 + i * size * 1.36 + size * 0.32} textAnchor="middle" fontFamily="'Palatino Linotype', Palatino, Georgia, serif" fontWeight={700} fontSize={size} fill="#3a2a34" opacity={k(i)}>{t}</text>)}
    {crack > 0.01 && <path d={line(([[-60, -226], [-20, -140], [-70, -40], [10, 60], [-30, 150], [20, 222]] as P[]).slice(0, 1 + Math.ceil(5 * crack)))} fill="none" stroke="#2a1a24" strokeWidth={12} strokeLinejoin="round" />}
  </g>
);
export const lerpP = (a: P, b: P, u: number): P => [mix(a[0], b[0], u), mix(a[1], b[1], u)];
export {Halo, ramp, lin};
