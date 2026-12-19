import React from 'react';
import {Stage} from '../kit/Stage';
import {Figure, C, Halo, armPts} from '../kit/chars';
import {Particles, Ring, Flame, Clouds} from '../kit/props';
import {poly, circ, ell, ribbon, bez, superE, P} from '../kit/geo';
import {cue, sS} from '../lib/time';
import {ramp, out, pop, mix, lin, clamp, hash} from '../lib/anim';
import {SceneDef, ck} from './common';

// ---------- Bhasmasura demo: the hook (sentences 1-4)
export const SH = {skin: '#8a9aa8', skinDk: '#64727e', tiger: '#c8842a', tigerDk: '#7a4a1e', hair: '#3a2a2a', throat: '#3c62b8'};
export const DM = {skin: '#3a2c2e', skinDk: '#2a1e20', cloth: '#1f1416', cloth2: '#6e1a18', ember: '#ff5a1e'};

/** one hard jolt that eases out (never jitter) */
export const shake = (f: number, t: number, amp = 10, dur = 15) => {
  if (f < t || f > t + dur) return {x: 0, y: 0};
  const k = 1 - (f - t) / dur;
  const e = k * k * k, w = (f - t) * 0.42;
  return {x: amp * e * Math.cos(w), y: amp * 1.2 * e * Math.cos(w * 0.8)};
};
export const addShake = (c: any, ...ss: {x: number; y: number}[]) => ({...c, x: c.x + ss.reduce((a, s) => a + s.x, 0), y: c.y + ss.reduce((a, s) => a + s.y, 0)});
const dir = (deg: number): P => [Math.sin((deg * Math.PI) / 180), Math.cos((deg * Math.PI) / 180)];
const add = (a: P, d: P, l: number): P => [a[0] + d[0] * l, a[1] + d[1] * l];

/** Shiva running, side view, facing right. ph = stride phase (radians) */
export const Runner: React.FC<{x: number; y: number; s?: number; f: number; ph: number; lean?: number; halo?: number; o?: number; fly?: number}> = ({x, y, s = 1, f, ph, lean = 16, halo = 0.7, o = 1, fly = 0}) => {
  const bob = -16 * Math.abs(Math.cos(ph)) * (1 - fly);
  const hip: P = [0, -310 + bob];
  const leg = (k: number, col: string) => {
    const q = ph + k * Math.PI;
    const th = mix(42 * Math.sin(q), k ? -35 : 30, fly);
    const bend = mix(10 + 85 * Math.max(0, Math.cos(q)), k ? 70 : 20, fly);
    const knee = add(hip, dir(th), 155);
    const foot = add(knee, dir(th - bend), 160);
    return (
      <g key={'l' + k}>
        <path d={ribbon([hip, knee, foot], 50, 30)} fill={col} />
        <path d={ell(foot[0] + 18, foot[1] + 4, 30, 11)} fill={col} />
      </g>
    );
  };
  const sh: P = [0, hip[1] - 165];
  const arm = (k: number, col: string) => {
    const q = ph + k * Math.PI;
    const u = mix(-50 * Math.sin(q), k ? 60 : -70, fly);
    const el = add(sh, dir(u), 112);
    const hd = add(el, dir(u + 85), 100);
    return (
      <g key={'a' + k}>
        <path d={ribbon([sh, el, hd], 34, 24)} fill={col} />
        <path d={circ(hd[0], hd[1], 15)} fill={col} />
      </g>
    );
  };
  const hY = sh[1] - 72;
  // jata streaming behind
  const hair = [0, 1, 2, 3].map((i) => {
    const w = 18 * Math.sin(f / 4 + i * 1.3);
    return ribbon(bez([-20, hY - 20 + i * 14], [-120, hY - 40 + i * 20 + w], [-220, hY - 10 + i * 26 - w], [-300 - 20 * i, hY + 10 + i * 30 + w], 14), 30 - 4 * i, 4);
  }).join('');
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <g filter="url(#p2)">
        {leg(1, SH.skinDk)}
        <g transform={`rotate(${lean} ${hip[0]} ${hip[1]})`}>{arm(1, SH.skinDk)}</g>
      </g>
      <g transform={`rotate(${lean} ${hip[0]} ${hip[1]})`}>
        <Halo x={8} y={hY} r={74} k={halo} f={f} />
      </g>
      <g filter="url(#p2)">
        <g transform={`rotate(${lean} ${hip[0]} ${hip[1]})`}>
          <path d={hair} fill={SH.hair} />
          <path d={poly([[-52, sh[1]], [54, sh[1]], [44, hip[1] - 10], [-40, hip[1] - 10]])} fill={SH.skin} />
          <rect x={-16} y={hY + 34} width={32} height={40} fill={SH.throat} />
          <path d={circ(0, hY, 44)} fill={SH.skin} />
          <path d={poly([[-34, hY - 26], [-22, hY - 100], [4, hY - 118], [26, hY - 96], [30, hY - 28]])} fill={SH.hair} />
          <path d="M-18,0 a26,26 0 1,0 36,0 a20,20 0 1,1 -36,0Z" transform={`translate(4 ${hY - 84})`} fill="#f4ecd0" />
        </g>
        {/* tiger-skin wrap, flapping behind */}
        <path d={poly([[-46, hip[1] - 26], [52, hip[1] - 26], [62, hip[1] + 70], [-70 - 14 * Math.sin(f / 3), hip[1] + 92], [-90 - 10 * Math.sin(f / 3), hip[1] + 40]])} fill={SH.tiger} />
        <path d={ribbon([[-20, hip[1] - 14], [-34, hip[1] + 50]], 10, 4) + ribbon([[14, hip[1] - 14], [6, hip[1] + 60]], 10, 4) + ribbon([[40, hip[1] - 6], [40, hip[1] + 46]], 8, 3)} fill={SH.tigerDk} />
        {leg(0, SH.skin)}
        <g transform={`rotate(${lean} ${hip[0]} ${hip[1]})`}>{arm(0, SH.skin)}</g>
      </g>
    </g>
  );
};

/** endless ridge for scrolling parallax (off = world scroll in px) */
export const Ridge: React.FC<{y: number; amp: number; col: string; off: number; seed?: number; d?: number; o?: number}> = ({y, amp, col, off, seed = 0, d = 1, o = 1}) => {
  const pts: P[] = [];
  for (let xx = -900; xx <= 2900; xx += 40) {
    const X = xx + off;
    pts.push([xx, y - amp * (0.55 + 0.45 * Math.sin(X / (230 + 70 * seed) + seed)) * Math.abs(Math.sin(X / (410 + 50 * seed) + seed * 2)) - 22 * Math.sin(X / 83 + seed)]);
  }
  pts.push([2900, 2600], [-900, 2600]);
  return <path d={poly(pts)} fill={col} opacity={o} filter={`url(#p${d})`} />;
};
/** dead trees and rocks rushing past in front */
export const Snags: React.FC<{y: number; off: number; col: string; per?: number; s?: number; seed?: number}> = ({y, off, col, per = 900, s = 1, seed = 0}) => {
  let d = '';
  for (let i = -2; i < 5; i++) {
    const n = Math.floor(off / per) + i;
    const x = n * per - off + 300 * hash(seed, n, 1);
    const h = (260 + 200 * hash(seed, n, 2)) * s;
    if (hash(seed, n, 3) < 0.5) {
      d += ribbon([[x, y + 20], [x + 10, y - h]], 34 * s, 10 * s);
      d += ribbon(bez([x + 6, y - h * 0.55], [x + 60 * s, y - h * 0.7], [x + 90 * s, y - h * 0.8], [x + 130 * s, y - h * 0.95], 10), 14 * s, 3);
      d += ribbon(bez([x + 8, y - h * 0.75], [x - 50 * s, y - h * 0.85], [x - 70 * s, y - h], [x - 100 * s, y - h * 1.1], 10), 12 * s, 3);
    } else {
      d += poly([[x - 120 * s, y + 20], [x - 90 * s, y - 70 * s], [x - 20 * s, y - 110 * s], [x + 70 * s, y - 80 * s], [x + 130 * s, y + 20]]);
    }
  }
  return <path d={d} fill={col} filter="url(#p3)" />;
};
/** speed streaks: torn paper strips flying left */
export const Streaks: React.FC<{f: number; off: number; k: number; col?: string; n?: number; seed?: number}> = ({f, off, k, col = '#f0e0c8', n = 12, seed = 4}) => {
  if (k <= 0.01) return null;
  let d = '';
  for (let i = 0; i < n; i++) {
    const L = 160 + 260 * hash(seed, i, 1);
    const x = 2400 - ((off * (1.4 + hash(seed, i, 2)) + 2600 * hash(seed, i, 3)) % 3000);
    const y = 120 + 840 * hash(seed, i, 4) + 6 * Math.sin(f / 5 + i);
    d += ribbon([[x, y], [x + L, y + 2]], 6, 1);
  }
  return <path d={d} fill={col} opacity={0.35 * k} />;
};
/** dust kicked up behind running feet */
export const Dust: React.FC<{x: number; y: number; f: number; k: number; col?: string; n?: number}> = ({x, y, f, k, col = '#8a7a8a', n = 7}) => {
  if (k <= 0.01) return null;
  let d = '';
  for (let i = 0; i < n; i++) {
    const per = 22;
    const age = ((f + (i * per) / n) % per) / per;
    d += circ(x - 40 - age * 260, y - 10 - age * 50 + 8 * hash(1, i, 1), 10 + 34 * age);
  }
  return <path d={d} fill={col} opacity={0.4 * k} filter="url(#p0)" />;
};

/** the demon's hand, fingers pointing down, claw tips at (x, y). One connected paper silhouette. */
export const Hand: React.FC<{x: number; y: number; s?: number; f: number; glow: number; r?: number; curl?: number}> = ({x, y, s = 1, f, glow, r = 0, curl = 0}) => {
  // [base x, tip x, tip y] - tips near y=0, bases hidden inside the palm
  const fingers: [number, number, number][] = [[-90, -118, -70], [-30, -36, -6], [30, 34, -20], [90, 112, -88]];
  const fpath = (i: number) => {
    const [bx, tx, ty] = fingers[i];
    const w = 0.04 * Math.sin(f / 9 + i) + 0.25 * curl;
    const p0: P = [bx, -250], p3: P = [tx + 40 * w * Math.sign(bx), ty - 60 * w];
    return bez(p0, [bx * 1.05, -170], [tx, ty - 90], p3, 14);
  };
  const tips = fingers.map((_, i) => fpath(i)[13]);
  const claws = tips.map(([cx, cy], i) => poly([[cx - 15, cy - 14], [cx + 15, cy - 14], [cx + 2 * Math.sign(fingers[i][0]), cy + 40]])).join('');
  const veins = ribbon(bez([0, -420], [-18, -360], [12, -320], [-4, -260], 12), 11, 5) + ribbon(bez([-4, -280], [-40, -250], [-62, -220], [-80, -180], 10), 8, 3) +
    ribbon(bez([-2, -280], [34, -250], [58, -220], [78, -190], 10), 8, 3) + ribbon(bez([-4, -260], [-10, -220], [-24, -190], [-32, -150], 8), 7, 3);
  const pulse = 0.75 + 0.25 * Math.sin(f / 4);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}>
      <g filter="url(#p3)">
        <path d={ribbon([[0, -1900], [0, -400]], 190, 160) + superE(0, -300, 138, 150, 3.2) + fingers.map((_, i) => ribbon(fpath(i), 74, 40)).join('') +
          ribbon(bez([112, -330], [176, -290], [196, -220], [172, -160], 12), 60, 36)} fill={DM.skin} />
        <path d={claws} fill="#e8dcc4" />
        <path d={ribbon([[-40, -1900], [-40, -420]], 50, 40)} fill={DM.skinDk} opacity={0.7} />
      </g>
      {glow > 0.01 && (
        <g style={{mixBlendMode: 'screen'}} opacity={clamp(glow)}>
          <path d={ell(0, -260, 210, 220)} fill="#ff3a14" opacity={0.5 * pulse} filter="url(#soft)" />
          <g filter="url(#glow)"><path d={veins} fill="#ff8a3a" opacity={pulse} /></g>
          {tips.map(([cx, cy], i) => <path key={i} d={circ(cx, cy + 10, 18)} fill="#ffb060" opacity={0.7 * pulse} filter="url(#glow)" />)}
        </g>
      )}
    </g>
  );
};

/** a shattered head: paper shards flung from (x, y) at frame t */
export const Shatter: React.FC<{x: number; y: number; t: number; f: number; col: string; n?: number; s?: number}> = ({x, y, t, f, col, n = 16, s = 1}) => {
  if (f < t) return null;
  const T = (f - t) / 30;
  let d = '', ash = '';
  for (let i = 0; i < n; i++) {
    const a = hash(9, i, 1) * Math.PI * 2;
    const v = (500 + 900 * hash(9, i, 2)) * s;
    const px = x + Math.cos(a) * v * T, py = y + Math.sin(a) * v * T * 0.8 - 300 * T + 900 * T * T;
    const sz = (14 + 22 * hash(9, i, 3)) * s * (1 - 0.3 * T);
    const ro = a + T * (6 + 8 * hash(9, i, 4));
    d += poly([0, 1, 2].map((j) => [px + sz * Math.cos(ro + j * 2.2 + hash(9, i, j)), py + sz * Math.sin(ro + j * 2.2)] as P));
  }
  for (let i = 0; i < 30; i++) {
    const a = hash(8, i, 1) * Math.PI * 2, rr = (60 + 260 * hash(8, i, 2)) * out(T, 0, 1.2) * s;
    ash += circ(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.7 - 120 * T, (6 + 14 * hash(8, i, 3)) * (1 + T));
  }
  return (
    <g>
      <path d={ash} fill="#8a7a74" opacity={0.6 * (1 - clamp(T / 1.4))} filter="url(#p0)" />
      <path d={d} fill={col} filter="url(#p1)" opacity={1 - clamp((T - 0.6) / 0.8)} />
    </g>
  );
};

// ---------- 1: the god of destruction is running for his life
const S1: SceneDef = {a: 1, render: (f, s0, s1) => {
  const de = cue(1, 'destruction'), ru = cue(1, 'running'), li = cue(1, 'life');
  const speed = mix(10, 26, ramp(f, ru - 10, ru + 10));
  const off = f * 14 + 12 * Math.max(0, f - ru) ;
  const cam = addShake(ck(f, [[0, {z: 1.4, x: 990, y: 600}], [de + 6, {z: 1.28, x: 980, y: 610}], [ru + 4, {z: 1.04, x: 960, y: 590}], [s1 + 10, {z: 0.96, x: 960, y: 580}]]), shake(f, de, 9, 14));
  const flash = ramp(f, de - 2, de + 3) * (1 - ramp(f, de + 6, de + 30));
  return (
    <Stage f={f} mood="void" cam={cam} rings={{x: 960, y: 470}} lights={[{x: 960, y: 460, r: 420, c: '#c9b8ff', k: 0.35 + 0.8 * flash}, {x: -60, y: 700, r: 760, c: '#ff3a1a', k: 0.75 * ramp(f, ru, s1)}]}>
      <Ridge y={760} amp={170} col="#2a2248" off={off * 0.25} seed={1} />
      <Ridge y={860} amp={110} col="#221b3c" off={off * 0.55} seed={2} d={2} />
      <path d={poly([[-900, 900], [2900, 900], [2900, 2600], [-900, 2600]])} fill="#1a1530" filter="url(#p1)" />
      <Dust x={960 - 20} y={905} f={f} k={ramp(f, ru - 8, ru + 6)} col="#5a4e78" />
      <Runner x={960} y={905} s={0.88} f={f} ph={(f * speed) / 60} halo={0.6 + 0.4 * flash} />
      <Ring x={968} y={905 - 0.88 * 560} r={360} k={lin(f, de - 1, de + 26)} col="#e8dcff" w={12} />
      <Snags y={960} off={off * 1.6} col="#110d22" per={1100} s={1.1} />
      <Streaks f={f} off={off * 1.3} k={ramp(f, ru - 6, ru + 12)} col="#d8ccff" />
      <Particles f={f} col="#b8a8e8" n={20} o={0.4} speed={24} size={3} seed={21} />
    </Stage>
  );
}};

// ---------- 2: Shiva, who ends whole universes with a dance
const S2: SceneDef = {a: 2, render: (f, s0, s1) => {
  const sv = cue(2, 'shiva'), en = cue(2, 'ends'), un = cue(2, 'universes'), dn = cue(2, 'dance');
  const cx = 960, cy = 600;
  const cam = addShake(ck(f, [[s0, {z: 1.3, x: 960, y: 470}], [en, {z: 1.0, x: 960, y: 520}], [dn, {z: 0.92, x: 960, y: 540}], [s1 + 10, {z: 0.98, x: 960, y: 540}]]), shake(f, dn, 12, 16));
  const fl = pop(f, dn - 2, 14);
  const flare = ramp(f, dn - 3, dn + 3) * (1 - ramp(f, dn + 8, dn + 40));
  const ringK = out(f, s0, sv + 16);
  const R = 440 * ringK * (dn <= f ? 0.96 + 0.08 * fl : 1);
  const N = 18;
  const step = Math.sin(f / 7);
  const snap = ramp(f, dn - 4, dn + 4);
  const T = (i: number) => en + i * ((un + 18 - en) / 4); // each world breaks in turn
  const world = (i: number) => {
    const a = (i / 5) * Math.PI * 2 + f / 70;
    const x = cx + 690 * Math.cos(a), y = cy - 40 + 200 * Math.sin(a);
    const t = T(i);
    const cols = ['#3d7a8a', '#8a5a3a', '#5a4a8a', '#3a7a5a', '#8a3a4a'];
    const r = 62 + 10 * (i % 2);
    if (f < t + 2) {
      const cr = ramp(f, t - 8, t);
      return (
        <g key={i}>
          <g filter="url(#p1)">
            <path d={circ(x, y, r)} fill={cols[i]} />
            <path d={ell(x - r * 0.2, y - r * 0.25, r * 0.45, r * 0.22) + ell(x + r * 0.3, y + r * 0.3, r * 0.3, r * 0.15)} fill="#d8c89a" opacity={0.5} />
          </g>
          {cr > 0 && <path d={ribbon([[x - r * 0.8, y - r * 0.3], [x - r * 0.2, y + r * 0.1], [x + r * 0.1, y - r * 0.2], [x + r * 0.8 * cr, y + r * 0.35]], 6, 3)} fill="#ffd36b" filter="url(#glow)" />}
        </g>
      );
    }
    const u = lin(f, t, t + 30);
    let d = '';
    for (let j = 0; j < 9; j++) {
      const aa = (j / 9) * Math.PI * 2 + hash(i, j, 1);
      const rr = r * 0.4 + 220 * out(u, 0, 1) * (0.5 + hash(i, j, 2));
      const sz = r * 0.45 * (1 - 0.5 * u);
      d += poly([0, 1, 2].map((k) => [x + rr * Math.cos(aa) + sz * Math.cos(aa + k * 2.1 + u * 4), y + rr * Math.sin(aa) + sz * Math.sin(aa + k * 2.1 + u * 4)] as P));
    }
    return (
      <g key={i}>
        <path d={d} fill={cols[i]} opacity={1 - u} filter="url(#p1)" />
        <Ring x={x} y={y} r={200} k={lin(f, t, t + 20)} col="#ffd36b" w={10} />
      </g>
    );
  };
  const order = [0, 1, 2, 3, 4].sort((a, b) => Math.sin((a / 5) * Math.PI * 2 + f / 70) - Math.sin((b / 5) * Math.PI * 2 + f / 70));
  const back = order.filter((i) => Math.sin((i / 5) * Math.PI * 2 + f / 70) < 0);
  const front = order.filter((i) => Math.sin((i / 5) * Math.PI * 2 + f / 70) >= 0);
  return (
    <Stage f={f} mood="forge" cam={cam} rings={{x: cx, y: cy - 60}} lights={[{x: cx, y: cy, r: 620, c: '#ff8a2a', k: 0.55 + 0.9 * flare}, {x: cx, y: cy - 160, r: 300, c: '#ffd77a', k: 0.4}]}>
      {back.map(world)}
      {/* ring of fire: the circle of the dance */}
      {ringK > 0.01 && (
        <g>
          <path d={circ(cx, cy, R)} fill="none" stroke="#e9873a" strokeWidth={26} filter="url(#p2)" />
          <path d={circ(cx, cy, R)} fill="none" stroke="#ffd36b" strokeWidth={6} opacity={0.8} />
          {Array.from({length: N}, (_, i) => {
            const a = (i / N) * Math.PI * 2 + f / 120;
            const h = (80 + 30 * Math.sin(f / 5 + i * 2)) * ringK * (1 + 0.6 * flare);
            return (
              <g key={i} transform={`translate(${cx + R * Math.cos(a)} ${cy + R * Math.sin(a)}) rotate(${(a * 180) / Math.PI + 90})`}>
                <Flame x={0} y={0} w={54} h={h} f={f + i * 7} seed={i} />
              </g>
            );
          })}
        </g>
      )}
      {/* Nataraja: four arms, standing on one bent leg, the other lifted and swung across */}
      <g transform={`rotate(${4 * step * (1 - snap) + 5 * snap} ${cx} 960)`}>
        {(() => {
          const S = 0.86, X = (u: number) => cx + S * u, Yy = (v: number) => 960 + S * v;
          const lift = 0.75 + 0.25 * snap;
          const hipL: P = [X(-34), Yy(-300)], hipR: P = [X(34), Yy(-300)];
          const kneeR: P = [X(52), Yy(-150)], footR: P = [X(30), Yy(-14)];
          const kneeL: P = [X(-34 - 170 * lift), Yy(-300 + 20 - 40 * lift)], footL: P = [X(-60 - 70 * lift), Yy(-120 - 40 * lift)];
          return (
            <g filter="url(#p2)">
              <path d={ribbon([hipR, kneeR], 66, 52) + circ(kneeR[0], kneeR[1], 24)} fill={SH.tiger} />
              <path d={ribbon([kneeR, footR], 44, 34) + ell(footR[0] + 18, footR[1] + 4, 34, 13)} fill={SH.skin} />
              <path d={ribbon([hipL, kneeL], 66, 52) + circ(kneeL[0], kneeL[1], 24)} fill={SH.tiger} />
              <path d={ribbon([kneeL, footL], 44, 34) + ell(footL[0] - 10, footL[1] + 6, 32, 13)} fill={SH.skin} />
              <path d={poly([[X(-70), Yy(-330)], [X(70), Yy(-330)], [X(80), Yy(-250)], [X(-80), Yy(-250)]])} fill={SH.tiger} />
            </g>
          );
        })()}
        <Figure x={cx} y={960} s={0.86} d={2} f={f} skin={SH.skin} cloth={SH.tiger} cloth2={SH.hair} head="jata" collar arms4 halo={0.8 + 0.2 * flare} noLegs
          bend={6 * step} tilt={-6 * step}
          aL={[mix(70 + 20 * step, 100, snap), mix(30, 40, snap)]} aR={[mix(140 - 20 * step, 165, snap), mix(-20, -40, snap)]} />
      </g>
      {front.map(world)}
      <Ring x={cx} y={cy} r={760} k={lin(f, dn - 1, dn + 30)} col="#ffd36b" w={18} />
      <Particles f={f} col="#ff9a4a" n={30} o={0.55 + 0.4 * flare} speed={40} size={3} seed={22} />
    </Stage>
  );
}};

// ---------- 3: is fleeing across the earth and the sky
const S3: SceneDef = {a: 2, w: 'fleeing', render: (f, s0, s1) => {
  const fe = cue(2, 'fleeing'), ea = cue(2, 'earth'), sk = cue(2, 'sky');
  const off = (f - s0) * 32;
  const up = out(f, sk - 12, sk + 22);
  const drop = 620 * ramp(f, sk - 14, s1 + 12);
  const yS = 930 - 300 * up;
  const cam = addShake(ck(f, [[s0, {z: 1.1, x: 900, y: 600}], [ea, {z: 1.0, x: 960, y: 600}], [sk, {z: 0.98, x: 960, y: 560}], [s1 + 10, {z: 1.02, x: 980, y: 480}]]), shake(f, ea, 9, 14));
  return (
    <Stage f={f} mood="storm" cam={cam} rings={{x: 960, y: 420}} lights={[{x: 960, y: 380, r: 520, c: '#d8ecff', k: 0.3 + 0.4 * up}, {x: -80, y: 760, r: 700, c: '#ff3a1a', k: 0.55}]}>
      <Particles f={f} col="#e8f2ff" n={24} o={0.3 + 0.5 * up} speed={8} size={2.5} seed={31} />
      <g transform={`translate(0 ${drop})`}>
        <Ridge y={760} amp={190} col="#274050" off={off * 0.3} seed={3} />
        <Ridge y={850} amp={120} col="#1e3340" off={off * 0.6} seed={4} d={2} />
        <path d={poly([[-900, 935], [2900, 935], [2900, 2600], [-900, 2600]])} fill="#172833" filter="url(#p1)" />
        <Dust x={940} y={935} f={f} k={1 - up} col="#5a7080" />
        {/* the earth answers the step on "earth" */}
        <Ring x={980} y={935} r={300} k={lin(f, ea, ea + 22)} col="#d8ecff" w={10} />
      </g>
      <Clouds f={f * 4} y={1500 - 560 * up} col="#3d5e72" n={9} r={170} seed={3} />
      <Runner x={960} y={yS} s={0.8} f={f} ph={(f * 30) / 60} fly={up} lean={mix(18, 26, up)} />
      <Clouds f={f * 6} y={1700 - 640 * up} col="#4c6e84" n={8} r={150} seed={5} />
      <g transform={`translate(0 ${drop})`}>
        <Snags y={1000} off={off * 1.7} col="#0e1a22" per={950} s={1.15} seed={2} />
      </g>
      <Streaks f={f} off={off * 1.2 + f * 10} k={ramp(f, fe - 8, fe + 8)} col="#e8f2ff" n={16} />
    </Stage>
  );
}};

// ---------- 4: behind him comes a demon with one hand raised
const S4: SceneDef = {a: 3, render: (f, s0, s1) => {
  const be = cue(3, 'behind'), co = cue(3, 'comes'), dm = cue(3, 'demon'), on = cue(3, 'one'), ha = cue(3, 'hand'), ra = cue(3, 'raised');
  const off = (f - s0) * 18;
  const rise = out(f, co - 14, dm + 12);
  const raise = out(f, on - 6, ra + 6);
  const dx = 560 + 60 * lin(f, s0, s1), dy = 990 + 900 * (1 - rise) - 12 * Math.abs(Math.sin(f / 9));
  const s = 1.18;
  const aR: [number, number] = [mix(28, 172, raise), mix(24, -8, raise)];
  const hd = armPts([82, -455], aR, -1).hd;
  const hx = dx + s * hd[0], hy = dy + s * hd[1];
  const glow = ramp(f, ha - 5, ha + 3) * (0.8 + 0.2 * Math.sin(f / 4)) + 0.6 * ramp(f, ha + 3, ha + 10) * (1 - ramp(f, ha + 10, ha + 30)) * 0;
  const flare = ramp(f, ha - 2, ha + 3) * (1 - ramp(f, ha + 6, ha + 30));
  const cam = addShake(ck(f, [[s0, {z: 1.0, x: 1250, y: 560}], [be + 8, {z: 0.95, x: 1080, y: 540}], [dm + 6, {z: 0.86, x: 900, y: 520}], [ha, {z: 0.92, x: 860, y: 460}], [s1 + 10, {z: 1.08, x: hx, y: hy + 120}]]), shake(f, dm, 10, 16), shake(f, ha, 7, 12));
  return (
    <Stage f={f} mood="blood" cam={cam} rings={{x: 620, y: 420}} lights={[{x: 960, y: 540, r: 900, c: '#ff6a3a', k: 0.25}, {x: dx, y: 520, r: 700, c: '#ff3a1a', k: 0.25 + 0.6 * rise}, {x: hx, y: hy, r: 360, c: '#ff5a1e', k: 0.1 + 0.9 * glow + 0.6 * flare}]}>
      <Ridge y={720} amp={160} col="#3d1616" off={off * 0.2} seed={5} />
      {/* the demon rising behind the ridge, one hand going up */}
      <g>
        <Figure x={dx} y={dy} s={s} d={3} f={f} skin={DM.skin} cloth={DM.cloth} cloth2={DM.cloth2} head="horns" collar aR={aR} aL={[20, 24]} bend={-4} />
        {glow > 0.01 && (
          <g style={{mixBlendMode: 'screen'}} opacity={glow}>
            <path d={circ(hx, hy, 70)} fill="#ff6a2a" filter="url(#soft)" />
            <path d={circ(hx, hy, 22)} fill="#ffc070" filter="url(#glow)" />
          </g>
        )}
        <Ring x={hx} y={hy} r={300} k={lin(f, ha - 1, ha + 24)} col="#ff9a5a" w={12} />
      </g>
      <Ridge y={900} amp={90} col="#2e1012" off={off * 0.6} seed={6} d={2} />
      <path d={poly([[-900, 985], [2900, 985], [2900, 2600], [-900, 2600]])} fill="#240c0e" filter="url(#p2)" />
      {/* Shiva, small and far ahead, still running */}
      <Dust x={1480} y={985} f={f} k={1} col="#5a2a2a" n={6} />
      <Runner x={1500 + 40 * lin(f, s0, s1)} y={985} s={0.42} f={f} ph={(f * 26) / 60} halo={0.8} />
      <Snags y={1040} off={off * 1.5} col="#160607" per={1000} s={1.0} seed={7} />
      <Particles f={f} col="#ff6a3a" n={26} o={0.5 + 0.3 * flare} speed={30} size={3} seed={41} />
      <Particles f={f} col="#6a5a58" n={18} o={0.4} up={false} speed={18} size={4} seed={42} kind="leaf" />
    </Stage>
  );
}};

// ---------- 5: whatever head that hand touches will die
const S5: SceneDef = {a: 4, render: (f, s0, s1) => {
  const wh = cue(4, 'whatever'), he = cue(4, 'head'), th = cue(4, 'that'), ha = cue(4, 'hand'), to = cue(4, 'touches'), wi = cue(4, 'will'), di = cue(4, 'die');
  const touch = to + 10;
  const xs = [500, 730, 960, 1190, 1420];
  // the hand sweeps the row, comes back to the centre head, and comes down
  const hx = f < th ? mix(500, 1400, ramp(f, s0, th)) : mix(1400, 960, ramp(f, th, ha + 4));
  const hover = 560 + 20 * Math.sin(f / 8);
  const headY = (i: number) => 1000 - 0.7 * 425;
  const tipY = mix(mix(-200, hover, out(f, s0, wh + 10)), headY(2) - 26, ramp(f, to - 2, touch)) - 260 * out(f, di + 1, di + 12);
  const burst = di;
  const crack = ramp(f, touch, di);
  const flash = ramp(f, burst - 1, burst + 2) * (1 - ramp(f, burst + 5, burst + 34));
  const cower = ramp(f, burst + 2, burst + 16);
  const cam = addShake(ck(f, [[s0, {z: 0.95, x: 960, y: 560}], [he, {z: 1.0, x: 960, y: 600}], [to, {z: 1.12, x: 960, y: 640}], [di, {z: 1.3, x: 960, y: 680}], [s1 + 10, {z: 1.18, x: 960, y: 640}]]), shake(f, touch, 6, 10), shake(f, burst, 22, 18));
  const people: {skin: string; cloth: string; cloth2: string; head: any; beard?: string}[] = [
    {skin: C.sage, cloth: '#e9dfcf', cloth2: C.saffron, head: 'bun', beard: C.beard},
    {skin: '#9a6a4a', cloth: '#5a2a2a', cloth2: C.gold, head: 'crown'},
    {skin: '#a8703e', cloth: '#3a2a24', cloth2: C.red, head: 'turban'},
    {skin: '#b77a52', cloth: '#8a2a3a', cloth2: '#c8342a', head: 'veil'},
    {skin: '#6a7f9a', cloth: '#e9dfcf', cloth2: C.gold, head: 'tiara'},
  ];
  return (
    <Stage f={f} mood="gore" cam={cam} rings={{x: 960, y: 560}} lights={[{x: hx, y: tipY - 200, r: 420, c: '#ff4a1e', k: 0.6 + 0.3 * crack + 0.6 * flash}, {x: 960, y: 700, r: 380, c: '#ffe0b0', k: 2.2 * flash}]}>
      <Ridge y={820} amp={70} col="#2e1010" off={300} seed={8} />
      <path d={poly([[-900, 1000], [2900, 1000], [2900, 2600], [-900, 2600]])} fill="#200a0b" filter="url(#p1)" />
      {xs.map((x, i) => {
        const near = clamp(1 - Math.abs(hx - x) / 170) * (f < to ? 1 : 0);
        const dead = i === 2 && f >= burst;
        const away = i === 2 ? 0 : cower * (i < 2 ? -1 : 1);
        const p = people[i];
        return (
          <g key={i}>
            {near > 0.01 && <path d={ell(x, headY(i), 80, 80)} fill="#ff4a1e" opacity={0.35 * near} style={{mixBlendMode: 'screen'}} filter="url(#soft)" />}
            <Figure x={x + 30 * away} y={1000} s={0.7} d={2} f={f + i * 17} pose="kneel" skin={p.skin} cloth={p.cloth} cloth2={p.cloth2} head={p.head} beard={p.beard ?? false}
              headless={dead} flip={i > 2} bend={i === 2 ? 0 : 14 * Math.abs(away) * (i > 2 ? 1 : 1)} tilt={i === 2 ? 0 : 10 + 12 * Math.abs(away)} aL={[4, -8]} aR={[4, -8]} />
            {i === 2 && crack > 0.01 && !dead && (
              <g filter="url(#glow)" opacity={crack}>
                <path d={ribbon([[x - 4, headY(2) - 24], [x + 6, headY(2) - 4], [x - 6, headY(2) + 8], [x + 4, headY(2) + 22 * crack]], 5, 2) + ribbon([[x + 4, headY(2) - 4], [x + 18 * crack, headY(2) + 4]], 4, 2)} fill="#ff9a3a" />
              </g>
            )}
          </g>
        );
      })}
      <Shatter x={960} y={headY(2)} t={burst} f={f} col={people[2].skin} n={22} s={1.5} />
      <Ring x={960} y={headY(2)} r={140} k={lin(f, touch - 1, touch + 16)} col="#ffb060" w={8} />
      <Ring x={960} y={headY(2)} r={820} k={lin(f, burst, burst + 30)} col="#ffd0a0" w={22} />
      <Hand x={hx} y={tipY} s={0.78} curl={ramp(f, to - 4, touch)} f={f} glow={0.5 + 0.5 * ramp(f, ha - 6, touch)} r={4 * Math.sin(f / 15)} />
      <Particles f={f} col="#ff6a3a" n={24} o={0.5 + 0.4 * flash} speed={30} size={3} seed={51} />
      <Particles f={f} col="#6a5a58" n={16} o={0.4} up={false} speed={18} size={4} seed={52} kind="leaf" />
    </Stage>
  );
}};

export const BH: SceneDef[] = [S1, S2, S3, S4, S5];
void sS;

import {MoodBg} from './common';
import type {Mood} from '../kit/Stage';
type StageP = React.ComponentProps<typeof Stage>;
/** Stage whose mood crossfades from a to b by k (never a hard cut) */
export const MStage: React.FC<Omit<StageP, 'mood'> & {mood?: Mood; a?: Mood; b?: Mood; k?: number}> = ({a, b, k = 0, mood, children, ...p}) => {
  if (!a || !b) return <Stage mood={mood ?? 'dark'} {...p}>{children}</Stage>;
  const kk = clamp(k);
  return (
    <>
      <MoodBg f={p.f} cam={p.cam} a={a} b={b} k={kk} rings={p.rings || undefined} />
      <Stage {...p} mood={kk > 0.5 ? b : a} bg={false} rings={false}>{children}</Stage>
    </>
  );
};
