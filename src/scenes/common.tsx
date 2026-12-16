import React from 'react';
import {Mood, Cam, camAt} from '../kit/Stage';
import {mix, lerpColor, clamp} from '../lib/anim';

/** a: sentence where the scene starts; w/n: optionally start on the n-th word starting with w inside that sentence */
export type SceneDef = {a: number; w?: string; n?: number; render: (f: number, s0: number, s1: number) => React.ReactNode};

/** camera that eases from c0 to c1 across the scene window */
export const cm = (f: number, s0: number, s1: number, c0: Partial<Cam>, c1: Partial<Cam>) =>
  camAt(f, s0, s1, {x: 960, y: 540, z: 1, ...c0}, {x: 960, y: 540, z: 1, ...c1});

/** multi-key camera: keys of [frame, cam] */
export const ck = (f: number, keys: [number, Partial<Cam>][]) => {
  const K = keys.map(([t, c]) => [t, {x: 960, y: 540, z: 1, r: 0, ...c}] as [number, Cam]);
  for (let i = 0; i < K.length - 1; i++) if (f <= K[i + 1][0]) return camAt(f, K[i][0], K[i + 1][0], K[i][1], K[i + 1][1]);
  const last = K[K.length - 1][1];
  return camAt(f, 0, 1, last, last);
};
export type {Mood};

import {Figure, C, FigProps} from '../kit/chars';
type FP = Partial<FigProps> & {x: number; y: number; f: number};
export const Y = {
  king: '#b0703f', old: '#9c8a7c', dev: '#b77a52', sharm: '#7a4a5a', asura: '#3f5a3a', shukra: '#8a4f3a', kacha: '#a8683e',
  devCloth: '#d9a441', devCloth2: '#c8342a', sharmCloth: '#3f6a8a', sharmCloth2: '#8a3a6a', royal: '#8a2a3a',
};
/** Yayati. age 0 young king, 1 bent old man with white beard and a staff */
export const Yayati = ({age = 0, ...p}: FP & {age?: number}) => {
  const a = clamp(age);
  return (
    <Figure s={1} d={2} skin={lerpColor(Y.king, Y.old, a)} cloth={lerpColor('#e9dfcf', '#b8aa98', a)} cloth2={lerpColor(Y.royal, '#6a5a50', a)} head="crown" collar
      beard={a > 0.25 ? lerpColor('#c8bca8', '#f0e8dc', a) : false} bend={mix(0, 22, a)}
      holdR={a > 0.55 ? <path d="M-8,0 L8,0 L10,330 L-10,330 Z" fill="#6b4a32" opacity={clamp((a - 0.55) * 3)} /> : undefined}
      aR={a > 0.55 ? [mix(12, 28, a), mix(8, -30, a)] : p.aR} {...p} />
  );
};
export const Devayani = (p: FP) => <Figure s={0.95} d={2} gown skin={Y.dev} cloth={Y.devCloth} cloth2={Y.devCloth2} head="veil" {...p} />;
export const Sharmishtha = (p: FP) => <Figure s={0.95} d={2} gown skin={Y.sharm} cloth={Y.sharmCloth} cloth2={Y.sharmCloth2} head="tiara" {...p} />;
export const Shukra = (p: FP) => <Figure s={1} d={2} skin={Y.shukra} cloth="#efe6d6" cloth2={C.saffron} head="bun" beard="#efe6d6" halo={0.5} haloCol="#f4ecd0" {...p} />;
export const Kacha = (p: FP) => <Figure s={0.9} d={2} skin={Y.kacha} cloth="#e9dfcf" cloth2={C.saffron} head="bun" {...p} />;
export const AsuraKing = (p: FP) => <Figure s={1.05} d={2} skin={Y.asura} cloth="#2a3a2a" cloth2={C.gold} head="horns" collar {...p} />;
export const Asura = (p: FP) => <Figure s={0.8} d={1} skin={Y.asura} cloth="#2a2a30" cloth2="#541d1b" head="horns" {...p} />;
export const God = (p: FP & {i: number}) => <Figure s={0.6} d={1} skin={['#c9773a', '#4a3f8f', '#3c62b8', '#8a4f3a', '#9a5a44', '#6a7f4a'][((p.i % 6) + 6) % 6]} cloth="#e9dfcf" cloth2={C.gold} head="tiara" collar {...p} />;
export const Indra = (p: FP) => <Figure s={1} d={2} skin={C.indra} cloth="#e9dfcf" cloth2={C.gold} head="crown" collar {...p} />;
export const Shiva = (p: FP) => <Figure s={1} d={2} skin={C.shiva} cloth="#6b4a32" cloth2="#3a2a24" head="jata" halo={0.5} {...p} />;
export const Parvati = (p: FP) => <Figure s={0.95} d={2} gown skin="#c08050" cloth="#c8342a" cloth2="#e8b23a" head="veil" halo={0.4} {...p} />;
export const Apsara = (p: FP) => <Figure s={0.95} d={2} gown skin="#d0a070" cloth="#f0d8a8" cloth2="#e8b23a" head="tiara" halo={0.5} {...p} />;
export const Krishna = (p: FP) => <Figure s={0.9} d={2} skin="#3c62b8" cloth="#e8b23a" cloth2="#c8342a" head="tiara" collar halo={0.6} {...p} />;
/** the five sons: 0 Yadu, 1 Turvasu (Devayani's), 2 Druhyu, 3 Anu, 4 Puru (Sharmishtha's) */
export const SON_SKIN = ['#b77a52', '#a8703e', '#8a5a5a', '#946060', '#9a6450'];
export const SON_CLOTH = ['#d9a441', '#c89a3a', '#3f6a8a', '#4a7290', '#5a86a8'];
export const Son = ({i, ...p}: FP & {i: number}) => <Figure s={0.82} d={2} skin={SON_SKIN[i]} cloth="#e9dfcf" cloth2={SON_CLOTH[i]} head="tiara" {...p} />;
export const Child = ({i, ...p}: FP & {i: number}) => <Figure s={0.5} d={1} skin={SON_SKIN[2 + i]} cloth="#e9dfcf" cloth2={SON_CLOTH[2 + i]} {...p} />;

import {Stage} from '../kit/Stage';
import {ribbon, bez, circ, P} from '../kit/geo';
import {hash} from '../lib/anim';
/** background of mood a crossfading to mood b by k (rings included); draw the scene on a bg={false} rings={false} Stage after it */
export const MoodBg: React.FC<{f: number; cam: Cam; a: Mood; b?: Mood; k?: number; rings?: {x: number; y: number}}> = ({f, cam, a, b, k = 0, rings}) => (
  <>
    <Stage f={f} mood={a} cam={cam} rings={rings} />
    {b && k > 0.002 && (
      <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, k)}}>
        <Stage f={f} mood={b} cam={cam} rings={rings} />
      </div>
    )}
  </>
);
/** a stream of light motes flowing from p to q. k 0..1 how far the stream has travelled, o opacity */
export const Stream: React.FC<{p: P; q: P; f: number; k: number; o?: number; col?: string; n?: number; arc?: number}> = ({p, q, f, k, o = 1, col = '#ffd36b', n = 26, arc = -160}) => {
  if (o <= 0.01 || k <= 0.01) return null;
  const c1: P = [p[0] + (q[0] - p[0]) * 0.3, Math.min(p[1], q[1]) + arc];
  const c2: P = [p[0] + (q[0] - p[0]) * 0.7, Math.min(p[1], q[1]) + arc];
  let d = '';
  for (let i = 0; i < n; i++) {
    const u = ((f / 40 + hash(3, i, 1)) % 1) * k;
    const t = u, v = 1 - t;
    const x = v * v * v * p[0] + 3 * v * v * t * c1[0] + 3 * v * t * t * c2[0] + t * t * t * q[0] + 14 * Math.sin(f / 9 + i);
    const y = v * v * v * p[1] + 3 * v * v * t * c1[1] + 3 * v * t * t * c2[1] + t * t * t * q[1] + 14 * Math.cos(f / 11 + i);
    d += circ(x, y, 5 + 5 * hash(3, i, 2));
  }
  return (
    <g style={{mixBlendMode: 'screen'}} opacity={o} filter="url(#glow)">
      <path d={ribbon(bez(p, c1, c2, q, 30, k), 10, 4)} fill={col} opacity={0.35} />
      <path d={d} fill={col} />
    </g>
  );
};
/** curse: a red flicking ribbon from p to q */
export const Curse: React.FC<{p: P; q: P; k: number; o?: number; f: number; col?: string}> = ({p, q, k, o = 1, f, col = '#ff5a2a'}) =>
  k <= 0.01 || o <= 0.01 ? null : (
    <g opacity={o} filter="url(#glow)">
      <path d={ribbon(bez(p, [p[0] + (q[0] - p[0]) * 0.3, p[1] - 160 + 30 * Math.sin(f / 5)], [p[0] + (q[0] - p[0]) * 0.7, q[1] - 160 - 30 * Math.sin(f / 6)], q, 26, k), 12, 4)} fill={col} />
    </g>
  );
