/** Vishnu loses his head: cast and props */
import React from 'react';
import {Figure, C, FigProps, Halo} from './chars';
import {Discus, Conch, Lotus} from './props';
import {poly, circ, ell, ribbon, bez, P, line} from './geo';
import {mix, clamp, hash, lin, out, ramp} from '../lib/anim';
import {Vishnu, Shiva, Brahma, God, Sage} from './bhkit';
import {Goddess} from './rkkit';
export {Vishnu, Shiva, Brahma, God, Sage, Goddess};

type FP = Partial<FigProps> & {x: number; y: number; f: number};
export const V = {blue: '#3f69c4', cloth: '#e8b23a', red: '#b8342a', wood: '#8a4a22', woodHi: '#c07a3a', white: '#ece8ea', mane: '#c9a24a', gold: C.gold, demon: '#3f5a3a'};

/** a curved closed shape through points (soft paper cut) */
export const blob = (pts: P[]) => {
  const n = pts.length;
  let d = '';
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!i) d += `M${p1[0]},${p1[1]}`;
    d += `C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`;
  }
  return d + 'Z';
};

/** Vishnu's own head with its crown. origin = centre of the face, same size as a Figure's head */
export const VHead: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; f: number; halo?: number; col?: string}> = ({x, y, s = 1, r = 0, o = 1, f, halo = 0, col = V.blue}) =>
  o <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
      <Halo x={0} y={0} r={110} k={halo} f={f} />
      <g filter="url(#p2)">
        <path d={circ(0, 0, 44)} fill={col} />
        <path d={poly([[-18, 34], [18, 34], [15, 58], [-15, 58]])} fill={col} />
        <path d={poly([[-50, -32], [-56, -62], [-42, -80], [-38, -110], [-24, -130], [-20, -158], [0, -210], [20, -158], [24, -130], [38, -110], [42, -80], [56, -62], [50, -32]])} fill={C.gold} />
        <path d={circ(-46, 14, 9)} fill={C.gold} />
        <path d={circ(46, 14, 9)} fill={C.gold} />
        <path d={circ(0, -66, 11)} fill="#b8342a" />
      </g>
    </g>
  );

/** a horse's head and neck, facing right. origin = middle of the neck's base */
export const HorseHead: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; f: number; col?: string; mane?: string; crown?: boolean; eye?: number; halo?: number; flip?: boolean}> = ({x, y, s = 1, r = 0, o = 1, f, col = V.white, mane = V.mane, crown, eye = 1, halo = 0, flip}) => {
  const w = 5 * Math.sin(f / 14);
  return o <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${r})`} opacity={o}>
      <Halo x={6} y={-120} r={128} k={halo} f={f} />
      <g filter="url(#p2)">
        {/* mane falling behind the neck */}
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={ribbon(bez([-22 - i * 5, -176 + i * 34], [-62 - i * 3, -170 + i * 36], [-78 - w, -140 + i * 36], [-70 + w - i * 2, -108 + i * 36], 10), 30, 5)} fill={mane} />
        ))}
        <path d={blob([[-46, 6], [-48, -50], [-42, -112], [-24, -164], [6, -186], [38, -176], [62, -146], [94, -98], [122, -58], [124, -32], [106, -16], [80, -22], [58, -44], [40, -62], [36, -40], [42, 6]])} fill={col} />
        <path d={poly([[-6, -178], [0, -232], [22, -180]])} fill={col} />
        <path d={poly([[2, -186], [4, -214], [14, -184]])} fill={mane} opacity={0.6} />
        <path d={ribbon(bez([12, -186], [30, -170], [34, -150], [30, -126], 8), 22, 4)} fill={mane} />
        {/* bridle */}
        <path d={ribbon([[92, -100], [62, -40]], 7, 7)} fill={C.gold} />
        <path d={ribbon([[28, -180], [22, -70]], 6, 6)} fill={C.gold} opacity={0.9} />
        <path d={eye > 0.15 ? ell(42, -128, 8, 9 * eye) : ribbon([[33, -128], [52, -124]], 4, 3)} fill="#2a1a24" />
        <path d={ell(110, -44, 5, 7)} fill="#6a5560" />
        {crown && <path d={poly([[-34, -168], [-46, -206], [-24, -204], [-26, -250], [-4, -228], [8, -290], [22, -230], [44, -246], [42, -206], [60, -200], [46, -164], [8, -184]])} fill={C.gold} />}
      </g>
    </g>
  );
};

/** Hayagriva the god: Vishnu's body, white, horse-headed */
export const HGod = ({hh = 1, eye = 1, body = V.white, skinK, ...p}: FP & {hh?: number; eye?: number; body?: string; skinK?: number}) => {
  const s = p.s ?? 1, pose = p.pose ?? 'stand', shY = pose === 'stand' ? -465 : pose === 'sit' ? -285 : -355, fl = p.flip ? -1 : 1;
  void skinK;
  return (
    <g opacity={p.o ?? 1}>
      <Halo x={p.x} y={p.y + s * (shY - 90)} r={150 * s} k={(p.halo ?? 0.9)} f={p.f} />
      <Figure d={2} skin={body} cloth="#e8b23a" cloth2={C.red} headless collar arms4 holdR2={<Discus s={0.8} f={p.f} />} holdL2={<Conch s={0.9} />} {...p} s={s} halo={0} o={1} />
      {hh > 0 && <HorseHead x={p.x + fl * (-2) * s} y={p.y + (shY + 14) * s} s={s * 1.02} f={p.f} crown eye={eye} o={hh} flip={p.flip} />}
    </g>
  );
};
export const Lakshmi = (p: FP) => <Figure s={0.95} d={2} gown skin="#d8a070" cloth="#d8486a" cloth2="#f0b24a" head="tiara" collar halo={0.75} haloCol="#ffd9a0" {...p} />;
export const DemonH = (p: FP) => <Figure s={1.08} d={2} skin="#4a6a44" cloth="#2a1a1e" cloth2="#8a2a1e" head="horns" beard="#1f1a18" collar {...p} />;
export const Brihaspati = (p: FP) => <Figure s={1} d={2} skin="#b8703a" cloth="#f0c84a" cloth2={C.saffron} head="bun" beard="#f3ead8" halo={0.5} haloCol="#ffe9a8" {...p} />;
export const Vishvakarma = (p: FP) => <Figure s={1.05} d={2} skin="#b0683a" cloth="#7a4a2a" cloth2="#e8b23a" head="turban" beard="#e8dcc8" collar halo={0.4} {...p} />;

/** the great bow. origin = foot of the bow on the ground, 330 tall. k: 1 strung and bent, 0 sprung straight. t = seconds since it sprang (string whips).
 * gnaw 0..1 eats the lower tip away */
export const GreatBow: React.FC<{x: number; y: number; s?: number; r?: number; k?: number; t?: number; gnaw?: number; glow?: number; f: number; o?: number; side?: 1 | -1; hum?: number}> = ({x, y, s = 1, r = 0, k = 1, t = 0, gnaw = 0, glow = 0, f, o = 1, side = -1, hum = 0}) => {
  const H = mix(400, 330, k), B = mix(16, 128, k) * side;
  const pts = bez([0, 0], [B * 1.33, -H * 0.18], [B * 1.33, -H * 0.82], [0, -H], 28);
  const hu = hum * 5 * Math.sin(f * 1.9);
  const wh = (i: number) => (1 - k) * 90 * Math.sin(t * 16 - i * 0.7) * Math.exp(-t * 1.1);
  const str: P[] = k > 0.98 ? bez([0, -4], [hu, -H * 0.33], [hu, -H * 0.66], [0, -H + 4], 12) : Array.from({length: 16}, (_, i) => [-side * (wh(i) * (i / 15) + (1 - k) * 26 * (i / 15)), -H + 6 + i * (H * 0.8 / 15)] as P);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
      {glow > 0.01 && <g style={{mixBlendMode: 'screen'}} opacity={glow}><path d={ribbon(pts, 46, 46)} fill="#ff9a3a" filter="url(#soft)" /></g>}
      <path d={line(str)} fill="none" stroke="#fff2d0" strokeWidth={4.5} strokeLinejoin="round" />
      <g filter="url(#p1)">
        <path d={ribbon(pts.slice(0, 15), 12, 24)} fill={V.wood} />
        <path d={ribbon(pts.slice(13), 24, 11)} fill={V.wood} />
        <path d={ribbon(pts.slice(3, 26).map(([a, b]) => [a - side * 2, b] as P), 5, 5)} fill={V.woodHi} />
        {[4, 8, 19, 23].map((i) => <path key={i} d={ribbon([[pts[i][0] - 13, pts[i][1]], [pts[i][0] + 13, pts[i][1] + 1]], 11, 11)} fill={C.gold} />)}
        <path d={ribbon(pts.slice(12, 16), 30, 30)} fill="#6e1f1c" />
        <path d={circ(0, -H, 9)} fill={C.gold} />
        <path d={circ(0, -3, 9)} fill={C.gold} />
      </g>
      {gnaw > 0.01 && <path d={circ(side * 20, -20, 9 * gnaw) + circ(side * 6, -10, 8 * gnaw)} fill="#2a1410" />}
    </g>
  );
};
export const BOWH = 330;

/** Vishnu seated cross-legged with his bow upright before him.
 * lean 0..1: head sinks on to the bow tip; k: bow strung; headless; bow: draw the bow */
export const SleepV: React.FC<{x: number; y: number; s?: number; f: number; lean?: number; k?: number; t?: number; headless?: boolean; bow?: boolean; halo?: number; gnaw?: number; o?: number; glow?: number; hum?: number; rise?: number; stub?: number; horse?: number; eye?: number; white?: number}> = ({x, y, s = 1, f, lean = 1, k = 1, t = 0, headless, bow = true, halo = 0.7, gnaw = 0, o = 1, glow = 0, hum = 0, rise = 0, stub = 1, horse = 0, eye = 0, white = 0}) => {
  const br = 2.5 * Math.sin(f / 26) * lean;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      {!headless && <Halo x={0} y={-352 + 6 * lean + br} r={110} k={halo} f={f} />}
      <Figure x={0} y={0} f={f} d={2} pose="sit" skin={white > 0 ? mixHex(V.blue, V.white, white) : V.blue} cloth={V.cloth} cloth2={C.red} headless collar arms4={!bow} aL={bow ? [16, -112] : [18, -60]} aR={bow ? [16, -112] : [18, -60]} holdR2={<Discus s={0.7} f={0} />} holdL2={<Conch s={0.8} />} />
      {bow && <GreatBow x={0} y={16 - rise} s={1} f={f} k={k} t={t} gnaw={gnaw} glow={glow} hum={hum} r={rise * 0.05} />}
      {!headless && <VHead x={0} y={-352 + 6 * lean + br} s={1} r={7 * lean} f={f} />}
      {headless && stub > 0 && horse < 0.5 && (
        <g opacity={stub}>
          <path d={ell(0, -284, 22, 9)} fill="#6e1f1c" filter="url(#p0)" />
          <g style={{mixBlendMode: 'screen'}}><path d={ell(0, -300, 46, 40)} fill="#ff9a4a" opacity={0.5} filter="url(#soft)" /></g>
        </g>
      )}
      {horse > 0 && <HorseHead x={0} y={-271 - 500 * (1 - horse)} f={f} crown eye={eye} s={1.02} />}
    </g>
  );
};
export const mixHex = (a: string, b: string, u: number) => {
  const q = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const A = q(a), B = q(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(u)).toString(16).padStart(2, '0')).join('');
};

/** a white ant. origin = under the body, facing right, ~200 long at s=1 */
export const Ant: React.FC<{x: number; y: number; s?: number; f: number; flip?: boolean; walk?: number; chew?: number; r?: number; o?: number; ph?: number; no?: number; col?: string; d?: 0 | 1 | 2}> = ({x, y, s = 1, f, flip, walk = 0, chew = 0, r = 0, o = 1, ph = 0, no = 0, col = '#f1e6d2', d = 1}) => {
  const leg = (bx: number, i: number, back: boolean) => {
    const a = Math.sin(f / 2.6 + ph + i * 2.1 + (back ? 3.1 : 0)) * 12 * walk;
    const sp = (i - 1) * 26;
    return ribbon([[bx, -36], [bx + sp * 0.7 + a * 0.4, -62], [bx + sp * 1.5 + a, 0]], 7, 4);
  };
  const hd = no * 12 * Math.sin(f / 4), ch = chew * 7 * Math.abs(Math.sin(f / 2.2 + ph));
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${r})`} opacity={o} filter={`url(#p${d})`}>
      <path d={[0, 1, 2].map((i) => leg(4 + i * 14, i, true)).join('')} fill="#a88a68" />
      <path d={ell(-62, -44, 52, 30)} fill={col} />
      {[-88, -66, -44].map((q) => <path key={q} d={ribbon(bez([q, -68], [q + 8, -56], [q + 8, -34], [q, -20], 8), 4, 4)} fill="#c9a77c" />)}
      <path d={ell(12, -42, 28, 20)} fill={col} />
      <g transform={`rotate(${hd} 40 -46)`}>
        <path d={ell(62, -50, 26, 23)} fill="#e0b070" />
        <path d={ribbon(bez([70, -66], [84, -96], [100, -98], [116, -88 + 4 * Math.sin(f / 7 + ph)], 8), 5, 3)} fill="#a88a68" />
        <path d={ribbon(bez([60, -70], [66, -104], [82, -114], [98, -110 + 4 * Math.cos(f / 8 + ph)], 8), 5, 3)} fill="#a88a68" />
        <path d={ribbon(bez([82, -52], [98, -56 - ch], [104, -48 - ch], [102, -40], 7), 8, 3)} fill="#7a4a2a" />
        <path d={ribbon(bez([80, -40], [94, -32 + ch], [102, -34 + ch], [101, -41], 7), 8, 3)} fill="#7a4a2a" />
        <path d={circ(68, -54, 4)} fill="#2a1a14" />
      </g>
      <path d={[0, 1, 2].map((i) => leg(0 + i * 14, i, false)).join('')} fill="#c9a77c" />
    </g>
  );
};
/** a marching line of ants, k = how many have arrived */
export const AntLine: React.FC<{x0: number; x1: number; y: number; n?: number; s?: number; f: number; speed?: number; flip?: boolean}> = ({x0, x1, y, n = 10, s = 0.3, f, speed = 1.5, flip}) => {
  const W = x1 - x0;
  return <g>{Array.from({length: n}, (_, i) => {
    const u = ((i / n + (f * speed) / W) % 1 + 1) % 1, xx = flip ? x1 - u * W : x0 + u * W;
    return <Ant key={i} x={xx} y={y + 8 * hash(i, 4)} s={s * (0.85 + 0.3 * hash(i, 2))} f={f} walk={1} ph={i * 1.7} flip={flip} d={0} o={Math.min(1, u * 8, (1 - u) * 8)} />;
  })}</g>;
};
/** ocean band with crests */
export const Sea: React.FC<{y: number; f: number; col: string; amp?: number; sp?: number; seed?: number; crest?: string; o?: number}> = ({y, f, col, amp = 34, sp = 1, seed = 0, crest = '#cfe6ea', o = 1}) => {
  const top: P[] = [];
  for (let xx = -900; xx <= 2900; xx += 34) {
    const u = xx / 150 + (f * sp) / 26 + seed * 1.9;
    top.push([xx, y - amp * Math.pow(0.5 + 0.5 * Math.sin(u), 2.2) - amp * 0.3 * Math.sin(xx / 390 + f / 60 + seed)]);
  }
  return <g opacity={o}><path d={poly([...top, [2900, 2600], [-900, 2600]])} fill={col} filter="url(#p1)" /><path d={ribbon(top, 7, 7)} fill={crest} opacity={0.55} /></g>;
};
/** hand mirror; img = what shows in the glass */
export const Mirror: React.FC<{x: number; y: number; s?: number; r?: number; dark?: number; children?: React.ReactNode; crack?: number}> = ({x, y, s = 1, r = 0, dark = 0, children, crack = 0}) => {
  const id = 'm' + React.useId().replace(/:/g, '');
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g filter="url(#p2)">
        <path d={ribbon([[0, 150], [0, 330]], 30, 40)} fill={C.gold} />
        <path d={circ(0, 0, 172)} fill={C.gold} />
        {Array.from({length: 16}, (_, i) => <path key={i} d={circ(172 * Math.cos(i * 0.3927), 172 * Math.sin(i * 0.3927), 16)} fill={C.goldHi} />)}
      </g>
      <clipPath id={id}><path d={circ(0, 0, 146)} /></clipPath>
      <path d={circ(0, 0, 146)} fill={mixHex('#cfe0e6', '#3a3048', dark)} />
      <g clipPath={`url(#${id})`}>{children}<path d={poly([[-150, 40], [40, -150], [80, -150], [-150, 90]])} fill="#ffffff" opacity={0.18} /></g>
      {crack > 0 && <path d={line(([[-20, -140], [10, -60], [-24, -10], [30, 50], [0, 142]] as P[]).slice(0, 1 + Math.ceil(4 * crack)))} fill="none" stroke="#1a1020" strokeWidth={6} />}
    </g>
  );
};
/** the lost head turned sun: face disc with crown inside turning rays */
export const HeadSun: React.FC<{x: number; y: number; s?: number; f: number; k: number; o?: number}> = ({x, y, s = 1, f, k, o = 1}) => (
  <g opacity={o}>
    <Halo x={x} y={y} r={150 * s * (0.6 + 0.6 * k)} k={0.3 + 0.7 * k} f={f} col="#ffc23a" />
    <VHead x={x} y={y + 40 * s * (1 - k)} s={s} f={f} col={mixHex(V.blue, '#ffdf7a', k)} />
  </g>
);
/** a whole brown horse standing, side view, neck and head separate so the head can come away */
export const HorseBody: React.FC<{x: number; y: number; s?: number; f: number; head?: number; col?: string}> = ({x, y, s = 1, f, head = 1, col = V.white}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#p2)">
      <path d={ribbon(bez([-190, -270], [-250, -260], [-270 + 10 * Math.sin(f / 14), -160], [-250, -80], 12), 36, 8)} fill={V.mane} />
      {[-150, -100, 90, 135].map((q, i) => <path key={i} d={poly([[q - 24, -200], [q + 24, -200], [q + 14, -14], [q + 22, 0], [q - 18, 0], [q - 14, -20]])} fill={i % 2 ? col : mixHex(col, '#a89aa0', 0.35)} />)}
      <path d={blob([[-200, -250], [-120, -300], [20, -286], [130, -310], [176, -250], [150, -180], [20, -160], [-130, -164], [-196, -190]])} fill={col} />
      <path d={poly([[-60, -300], [50, -296], [56, -230], [-66, -230]])} fill={C.red} />
      <path d={ribbon([[-64, -236], [56, -236]], 10, 10)} fill={C.gold} />
    </g>
    {head > 0 && <HorseHead x={140} y={-262} s={1.05} r={8} f={f} o={head} />}
  </g>
);
/** burning stones falling */
export const Meteors: React.FC<{f: number; t0: number; n?: number; seed?: number; k?: number; gy?: number}> = ({f, t0, n = 9, seed = 3, k = 1, gy = 900}) => (
  <g opacity={k}>{Array.from({length: n}, (_, i) => {
    const st = t0 + i * 7 + 6 * hash(seed, i, 5), per = 46, u = lin((f - st) % (n * 9 + per), 0, per);
    if (f < st || u >= 1) return null;
    const x1 = 150 + 1620 * hash(seed, i, 1), x = x1 + 420 * (1 - u), y = mix(-200, gy, u * u), r = 14 + 22 * hash(seed, i, 2);
    return <g key={i}><g style={{mixBlendMode: 'screen'}}><path d={circ(x, y, r * 2.4)} fill="#ff7a2a" opacity={0.5} filter="url(#soft)" /></g><path d={ribbon([[x + 190 * (0.3 + u), y - 230 * (0.3 + u)], [x, y]], 3, r * 1.7)} fill="#ff9a3a" opacity={0.8} /><path d={poly(Array.from({length: 7}, (_, j) => [x + r * Math.cos(j * 0.9 + f / 9) * (0.8 + 0.4 * hash(i, j)), y + r * Math.sin(j * 0.9 + f / 9) * (0.8 + 0.4 * hash(i, j))] as P))} fill="#4a2018" filter="url(#p0)" /></g>;
  })}</g>
);
/** a tear that swells and falls */
export const Tear: React.FC<{x: number; y: number; t: number; f: number; per?: number; s?: number; gy?: number}> = ({x, y, t, f, per = 34, s = 1, gy = 260}) => {
  if (f < t) return null;
  const u = ((f - t) % per) / per, yy = y + gy * u * u, r = 9 * s * Math.min(1, u * 4);
  return <path d={`M${x},${yy - r * 2.2} C${x + r * 0.4},${yy - r} ${x + r},${yy - r * 0.4} ${x + r},${yy} A${r},${r} 0 1,1 ${x - r},${yy} C${x - r},${yy - r * 0.4} ${x - r * 0.4},${yy - r} ${x},${yy - r * 2.2}Z`} fill="#bfe4ff" opacity={1 - ramp(u, 0.85, 1)} filter="url(#p0)" />;
};
/** laugh: arcs of gold paper rippling out from a point */
export const Laugh: React.FC<{x: number; y: number; t: number; f: number; r?: number; col?: string; n?: number}> = ({x, y, t, f, r = 420, col = '#ffd36b', n = 4}) => (
  <g>{Array.from({length: n}, (_, i) => {
    const u = lin(f, t + i * 5, t + 40 + i * 5);
    if (u <= 0 || u >= 1) return null;
    const rr = 80 + (r - 80) * out(u, 0, 1), arc = (a0: number, a1: number) => ribbon(Array.from({length: 14}, (_, j) => { const a = a0 + (a1 - a0) * j / 13; return [x + rr * Math.cos(a), y + rr * Math.sin(a) + 6 * Math.sin(j * 1.6)] as P; }), 12 * (1 - u) + 2, 12 * (1 - u) + 2);
    return <path key={i} d={arc(-0.75, 0.75) + arc(Math.PI - 0.75, Math.PI + 0.75)} fill={col} opacity={1 - u} />;
  })}</g>
);
/** an empty lotus seat */
export const Seat: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#p2)"><path d={poly([[-220, 0], [220, 0], [190, -70], [-190, -70]])} fill="#a07637" /><path d={poly([[-190, -70], [190, -70], [210, -100], [-210, -100]])} fill={C.gold} /><path d={blob([[-150, -100], [-160, -330], [-90, -420], [0, -480], [90, -420], [160, -330], [150, -100]])} fill="#6e2228" /><path d={blob([[-120, -110], [-128, -320], [0, -430], [128, -320], [120, -110]])} fill="#8a3230" /></g>
    <Lotus x={0} y={-100} s={0.9} />
  </g>
);
/** full-frame flash */
export const Flash: React.FC<{f: number; t: number; col?: string; k?: number; len?: number}> = ({f, t, col = '#fff0d0', k = 0.75, len = 16}) => {
  const o = k * ramp(f, t - 1, t + 2) * (1 - ramp(f, t + 3, t + len));
  return o <= 0.01 ? null : <rect width={1920} height={1080} fill={col} opacity={o} />;
};
/** the Goddess's lion, standing, facing right */
export const Lion: React.FC<{x: number; y: number; s?: number; f: number; o?: number; roar?: number; flip?: boolean}> = ({x, y, s = 1, f, o = 1, roar = 0, flip}) => {
  let mane = '', mane2 = '';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + 0.03 * Math.sin(f / 9 + i), q = (R: number, w: number) => poly([[Math.cos(a - w) * 60, Math.sin(a - w) * 60], [Math.cos(a) * R, Math.sin(a) * R], [Math.cos(a + w) * 60, Math.sin(a + w) * 60]]);
    mane += q(138 + 14 * roar, 0.26); mane2 += q(112 + 10 * roar, 0.24);
  }
  const leg = (q: number, col: string, k: number) => <path key={q} d={blob([[q - 34, -150], [q + 34, -150], [q + 22, -70], [q + 24, -18], [q + 46, -8], [q + 44, 4], [q - 18, 4], [q - 20, -60]])} fill={col} transform={`translate(${k} 0)`} />;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o} filter="url(#p2)">
      <path d={ribbon(bez([-250, -190], [-350, -200], [-380, -300 + 16 * Math.sin(f / 12)], [-330, -350], 16), 20, 12)} fill="#a8742e" />
      <path d={circ(-328, -354 + 2 * Math.sin(f / 12), 24)} fill="#7a4a1e" />
      {leg(-150, '#a8742e', 0)}{leg(150, '#a8742e', 0)}
      <path d={blob([[-270, -190], [-200, -258], [-60, -240], [120, -262], [210, -200], [180, -110], [20, -104], [-120, -112], [-240, -110]])} fill="#cf9440" />
      {leg(-210, '#cf9440', 0)}{leg(90, '#cf9440', 0)}
      <g transform={`translate(205 -262) rotate(${3 * Math.sin(f / 15) - 8 * roar})`}>
        <path d={mane} fill="#6e3f1a" /><path d={mane2} fill="#94591f" />
        <path d={circ(-44, -60, 20)} fill="#cf9440" /><path d={circ(44, -60, 20)} fill="#cf9440" />
        <path d={circ(0, 0, 72)} fill="#dba550" />
        <path d={ell(22, 26, 40, 30)} fill="#f0cf90" />
        {roar > 0.05 && <path d={ell(24, 44, 26, 6 + 24 * roar)} fill="#5a1e14" />}
        <path d={poly([[8, 8], [38, 8], [23, 24]])} fill="#4a2414" />
        <path d={circ(-12, -14, 7)} fill="#2a1a14" /><path d={circ(48, -14, 7)} fill="#2a1a14" />
      </g>
    </g>
  );
};
