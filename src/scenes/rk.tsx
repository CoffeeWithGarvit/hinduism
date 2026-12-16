import React from 'react';
import {Stage} from '../kit/Stage';
import {Figure, C, Halo} from '../kit/chars';
import {Particles, Ground, Ring, Sword, Hills, Trident, Discus, Conch} from '../kit/props';
import {poly, circ, ell, ribbon, bez, P} from '../kit/geo';
import {cue} from '../lib/time';
import {ramp, out, pop, mix, lin, sway, clamp, hash} from '../lib/anim';
import {SceneDef, ck, MoodBg} from './common';

// ---------- Raktabija palette: blood mood, ash-grey demons, a gold goddess
const R = {
  skin: '#4a3c3e', skinDk: '#33282b', cloth: '#1f1416', cloth2: '#6e1a18', horn: '#cdbb9c',
  blood: '#8e1116', bloodHi: '#c9261d', bloodDk: '#4a0a0d', ground: '#2a0d0f', groundHi: '#3a1214',
};
type FP = {x: number; y: number; f: number; s?: number; o?: number; flip?: boolean; aL?: [number, number]; aR?: [number, number]; d?: 0 | 1 | 2 | 3; bend?: number; tilt?: number};
/** a spiked iron mace */
const Mace: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d={poly([[-8, 40], [8, 40], [9, -150], [-9, -150]])} fill="#3a2a22" />
    <path d={poly(Array.from({length: 16}, (_, i) => { const a = (i / 16) * Math.PI * 2; const r = i % 2 ? 40 : 60; return [r * Math.cos(a), -185 + r * Math.sin(a)] as P; }))} fill="#5e5250" />
    <path d={circ(-10, -195, 14)} fill="#8a7a74" opacity={0.6} />
  </g>
);
/** Raktabija and every copy of him: the same ash-grey horned body with a mace */
export const Demon = ({s = 1, ...p}: FP) => (
  <Figure s={s} d={p.d ?? 2} skin={R.skin} cloth={R.cloth} cloth2={R.cloth2} head="horns" collar {...p}
    aR={p.aR ?? [24, 30]} holdR={<Mace s={1.05} />} />
);
/** Ambika: gold gown, crimson veil, four arms, a sun halo, sword raised */
/** a paper lion: the Goddess's mount, crouched and snarling */
const Lion: React.FC<{x: number; y: number; s?: number; f: number; o?: number}> = ({x, y, s = 1, f, o = 1}) => {
  const br = 1 + 0.02 * Math.sin(f / 9);
  let mane = '';
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + 0.04 * Math.sin(f / 7 + i);
    const r0 = 70, r1 = 120 + 14 * Math.sin(i * 1.7);
    mane += poly([[Math.cos(a - 0.17) * r0, Math.sin(a - 0.17) * r0], [Math.cos(a) * r1, Math.sin(a) * r1], [Math.cos(a + 0.17) * r0, Math.sin(a + 0.17) * r0]]);
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} filter="url(#p2)">
      <path d={ribbon(bez([-300, -170], [-380, -230], [-400, -300 + 20 * Math.sin(f / 8)], [-360, -340], 14), 20, 8)} fill="#a8742e" />
      <path d={poly([[-260, -40], [-250, 0], [-200, 0], [-190, -90]]) + poly([[120, -60], [110, 0], [170, 0], [180, -90]])} fill="#b07a32" />
      <path d={ell(-60, -150, 250 * br, 95)} fill="#c88a38" />
      <g transform={`translate(190 -230) rotate(${4 * Math.sin(f / 11)})`}>
        <path d={mane} fill="#7a4a1e" />
        <path d={circ(0, 0, 78)} fill="#d39a44" />
        <path d={poly([[30, 20], [100, 34], [96, 60], [30, 52]])} fill="#5a1e14" />
        <path d={poly([[40, 30], [52, 46], [62, 30]]) + poly([[70, 32], [80, 48], [88, 33]])} fill="#f3e6cc" />
      </g>
    </g>
  );
};
const Goddess = ({sw = 0, ...p}: FP & {sw?: number}) => (
  <g>
    <Halo x={p.x} y={p.y - 560} r={190} k={0.75} f={p.f} col="#ffb43a" />
    <Figure s={1.05} d={2} gown skin="#c08050" cloth="#e0a23a" cloth2="#a8261e" head="crown" collar arms4 halo={1} f={p.f}
      aL={[mix(40, 70, sw), 40]} aR={[mix(170, 60, sw), mix(10, 20, sw)]} holdR={<Sword s={1.4} />} holdL={<Discus s={0.9} f={p.f} />}
      holdL2={<Trident s={0.75} />} holdR2={<Conch s={1} />} {...p} />
    {/* third eye: the only mark on her face */}
    <g style={{mixBlendMode: 'screen'}} filter="url(#glow)"><path d={ell(p.x, p.y - 1.05 * 535 - 8, 7, 12)} fill="#ff5a2a" /></g>
  </g>
);

/** short decaying shake on an impact frame t */
export const shake = (f: number, t: number, amp = 10, dur = 14) => {
  if (f < t || f > t + dur) return {x: 0, y: 0};
  const k = 1 - (f - t) / dur;
  const e = k * k * k, w = (f - t) * 0.42;
  return {x: amp * e * Math.cos(w), y: amp * 1.2 * e * Math.cos(w * 0.8)};
};
export const addShake = (c: any, ...ss: {x: number; y: number}[]) => ({...c, x: c.x + ss.reduce((a, s) => a + s.x, 0), y: c.y + ss.reduce((a, s) => a + s.y, 0)});

/** blood pool / splat on the ground */
export const Splat: React.FC<{x: number; y: number; k: number; s?: number; seed?: number; f: number}> = ({x, y, k, s = 1, seed = 0, f}) => {
  if (k <= 0.01) return null;
  const pts: P[] = [];
  const N = 28;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const rr = (60 + 34 * hash(seed, i, 1) + (i % 3 === 0 ? 30 * hash(seed, i, 2) : 0)) * k * s * (1 + 0.02 * Math.sin(f / 9 + i));
    pts.push([x + rr * Math.cos(a), y + rr * 0.26 * Math.sin(a)]);
  }
  let dots = '';
  for (let i = 0; i < 6; i++) {
    const a = hash(seed, i, 5) * Math.PI * 2;
    const rr = (120 + 70 * hash(seed, i, 6)) * k * s;
    dots += ell(x + rr * Math.cos(a), y + rr * 0.26 * Math.sin(a), 9 * s * k, 4 * s * k);
  }
  return (
    <g filter="url(#p0)">
      <path d={poly(pts) + dots} fill={R.blood} />
      <path d={ell(x - 14 * s, y - 5 * s, 30 * s * k, 6 * s * k)} fill={R.bloodHi} opacity={0.6} />
    </g>
  );
};

/** a drop in flight along a parabola from p, released at frame t0, landing at frame t1 on point q */
export const Drop: React.FC<{p: P; q: P; t0: number; t1: number; f: number; r?: number; arc?: number}> = ({p, q, t0, t1, f, r = 12, arc = 220}) => {
  if (f < t0 || f > t1 + 1) return null;
  const u = lin(f, t0, t1);
  const x = mix(p[0], q[0], u);
  const y = mix(p[1], q[1], u) - arc * 4 * u * (1 - u);
  const vy = (q[1] - p[1]) - arc * 4 * (1 - 2 * u);
  const ang = Math.atan2(vy, q[0] - p[0]);
  return (
    <g transform={`translate(${x} ${y}) rotate(${(ang * 180) / Math.PI - 90})`} filter="url(#p0)">
      <path d={`M0,${-r * 2.2} C${r * 0.9},${-r * 0.6} ${r},${r * 0.2} 0,${r} C${-r},${r * 0.2} ${-r * 0.9},${-r * 0.6} 0,${-r * 2.2}Z`} fill={R.bloodHi} />
    </g>
  );
};

/** a row of identical demons far away: the copies. k 0..1 how many have risen */
export const Horde: React.FC<{y: number; s: number; n: number; f: number; k: number; seed: number; col?: string; x0?: number; x1?: number; raise?: number}> = ({y, s, n, f, k, seed, col, x0 = -260, x1 = 2180, raise = 0}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const t = hash(seed, i, 1);
      const kk = clamp((k - t * 0.7) / 0.3);
      if (kk <= 0) return null;
      const x = x0 + ((x1 - x0) * (i + 0.5 * hash(seed, i, 2))) / n;
      const up = out(kk, 0, 1);
      return (
        <g key={i} opacity={up}>
          <Figure s={s} d={1} f={f + i * 13} x={x + 8 * Math.sin(f / 40 + i)} y={y + 300 * s * (1 - up) - 10 * s * Math.abs(Math.sin(f / 6 + i * 1.3))} skin={col ?? R.skinDk} cloth={R.cloth} cloth2={R.cloth2} head="horns"
            aR={[mix(24, 165, raise), mix(30, 10, raise)]} aL={[20, 20]} holdR={<Mace s={1.05} />} flip={i % 2 === 1} />
        </g>
      );
    })}
  </g>
);

// ---------- 1: the battlefield is drowning in copies of one demon
const S1: SceneDef = {a: 1, render: (f, s0, s1) => {
  const bf = cue(1, 'battlefield'), dr = cue(1, 'drowning'), co = cue(1, 'copies'), on = cue(1, 'one'), de = cue(1, 'demon');
  const cam = addShake(ck(f, [[0, {z: 0.86, y: 450, r: -1.5}], [dr, {z: 0.95, y: 510, r: 0}], [on, {z: 1.05, y: 560}], [s1 + 10, {z: 1.32, x: 960, y: 600}]]), shake(f, de, 12, 16));
  const flood = out(f, dr - 6, dr + 30);
  const spot = ramp(f, on - 4, de + 8);
  return (
    <Stage f={f} mood="gore" cam={cam} rings={{x: 960, y: 420}} lights={[{x: 960, y: 300, r: 380, c: '#ff3a1a', k: 0.55}, {x: 960, y: 640, r: 360, c: '#ff6a2a', k: 0.2 + 0.6 * spot}]}>
      {/* blood moon */}
      <g filter="url(#p1)">
        <path d={circ(960, 300, 150)} fill="#9a1d18" />
        <path d={circ(930, 280, 120)} fill="#b52a1e" opacity={0.6} />
      </g>
      <Hills y={760} amp={120} col="#3a1214" f={f} seed={2} />
      <Horde y={830} s={0.32} n={22} f={f} k={0.35 + 0.65 * ramp(f, 0, co + 10)} seed={11} col="#2a1e22" />
      <Horde y={900} s={0.45} n={14} f={f} k={0.2 + 0.8 * ramp(f, 0, co + 16)} seed={12} col="#30242a" />
      <Ground y={960} col={R.ground} />
      {/* the flood of blood rising across the field */}
      <path d={(() => {
        const top: P[] = [];
        for (let i = 0; i <= 40; i++) {
          const xx = -800 + i * 90;
          top.push([xx, 1070 - 170 * flood + 14 * Math.sin(xx / 140 + f / 9) + 6 * Math.sin(xx / 47 - f / 5)]);
        }
        return poly([...top, [2800, 2200], [-800, 2200]]);
      })()} fill={R.blood} filter="url(#p1)" opacity={0.92} />
      <Horde y={1010} s={0.62} n={9} f={f} k={ramp(f, dr - 10, co + 6)} seed={13} col={R.skinDk} x0={-120} x1={2040} />
      {/* the one demon, front and centre */}
      <g opacity={0.45 + 0.55 * spot}>
        <Demon x={960} y={1060 + 120 * (1 - out(f, 0, on + 10))} f={f} s={0.92} aR={[mix(24, 150, ramp(f, de - 4, de + 14)), 20]} />
      </g>
      <Ring x={960} y={640} r={520} k={lin(f, de - 2, de + 30)} col="#ff8a5a" />
      <Particles f={f} col="#ff7a3a" n={22} o={0.55} speed={30} size={3} seed={2} />
      <Particles f={f} col="#6a5a58" n={26} o={0.5} up={false} speed={20} size={4} seed={3} kind="leaf" />
    </Stage>
  );
}};

// ---------- 2: every time a goddess cuts him, his blood hits the ground
const S2: SceneDef = {a: 2, render: (f, s0, s1) => {
  const go = cue(2, 'goddess'), cu = cue(2, 'cuts'), bl = cue(2, 'blood'), gr = cue(2, 'ground');
  const sw = out(f, cu - 4, cu + 5);
  const hit = cu + 3;
  const base = ck(f, [[s0, {z: 1.12, x: 860, y: 560}], [cu, {z: 1.05, x: 960, y: 560}], [gr, {z: 1.0, x: 1040, y: 600}], [s1 + 10, {z: 1.08, x: 1100, y: 680}]]);
  const cam = addShake(base, shake(f, hit, 22, 18), shake(f, gr, 9, 12));
  const recoil = ramp(f, hit, hit + 8) * (1 - ramp(f, hit + 14, hit + 40));
  const wound: P = [1270 + 30 * recoil, 640];
  // drops thrown at the cut, landing at 'ground'
  const landX = [1120, 1240, 1360, 1460, 1010, 1560, 1300];
  return (
    <Stage f={f} mood="gore" cam={cam} rings={{x: 1100, y: 520}} lights={[{x: 560, y: 470, r: 420, c: '#ffd77a', k: 0.5 + 0.3 * ramp(f, go - 4, go + 10)}, {x: 1300, y: 600, r: 340, c: '#ff3a1a', k: 0.3 + 0.7 * ramp(f, hit, hit + 6) * (1 - ramp(f, hit + 10, hit + 50))}]}>
      <Hills y={800} amp={90} col="#3a1214" f={f} seed={4} />
      <Ground y={980} col={R.ground} />
      <g opacity={out(f, s0, s0 + 20)}>
        <Goddess x={560 - 40 * (1 - out(f, s0, go + 10))} y={980} f={f} sw={sw} />
        <Lion x={720} y={992} s={0.72} f={f} />
      </g>
      <Demon x={1320} y={980} f={f} flip bend={-10 * recoil} tilt={-8 * recoil} aR={[mix(150, 60, recoil), 20]} />
      {/* the slash */}
      {f >= cu - 4 && f < cu + 12 && (
        <g style={{mixBlendMode: 'screen'}} opacity={1 - ramp(f, cu + 3, cu + 12)} filter="url(#glow)">
          <path d={ribbon(bez([1120, 360], [1300, 470], [1360, 640], [1290, 860], 30, out(f, cu - 4, cu + 2)), 4, 26)} fill="#fff0c0" />
        </g>
      )}
      {/* spurt from the wound */}
      {landX.map((lx, i) => (
        <Drop key={i} p={wound} q={[lx, 975]} t0={hit + i} t1={gr - 2 + (i % 3)} f={f} r={10 + 6 * hash(7, i, 1)} arc={160 + 120 * hash(7, i, 2)} />
      ))}
      {f > hit && f < hit + 26 && (
        <g filter="url(#p0)" opacity={1 - ramp(f, hit + 10, hit + 26)}>
          <path d={ribbon(bez(wound, [wound[0] + 60, wound[1] - 90], [wound[0] + 140, wound[1] - 70], [wound[0] + 200, wound[1] - 10], 16, out(f, hit, hit + 10)), 26, 6)} fill={R.bloodHi} />
        </g>
      )}
      {landX.map((lx, i) => (
        <Splat key={'s' + i} x={lx} y={985} k={out(f, gr - 2 + (i % 3), gr + 10 + (i % 3))} s={0.55 + 0.25 * hash(8, i, 1)} seed={20 + i} f={f} />
      ))}
      <Particles f={f} col="#ff7a3a" n={18} o={0.5} speed={30} size={3} seed={5} />
      <g opacity={out(f, hit + 1, hit + 6) * (1 - ramp(f, gr + 20, s1 + 10))}>
        {[[1500, 360, 1.1], [1640, 520, 0.7], [1420, 250, 0.5]].map(([x, y, s], i) => (
          <Splat key={'lens' + i} x={x} y={y} k={out(f, hit + 1 + i, hit + 7 + i)} s={s} seed={60 + i} f={0} />
        ))}
      </g>
      <Particles f={f} col="#6a5a58" n={20} o={0.45} up={false} speed={20} size={4} seed={6} kind="leaf" />
    </Stage>
  );
}};

// ---------- 3: from each drop a new demon stands up, just as tall and just as strong
const S3: SceneDef = {a: 2, w: 'and', render: (f, s0, s1) => {
  const dp = cue(2, 'drop'), ne = cue(2, 'new'), st = cue(2, 'stands'), ta = cue(2, 'tall'), sg = cue(2, 'strong');
  const pools = [760, 1000, 1240, 520, 1480];
  const order = [0, 1, 2, 3, 4];
  const rise = (i: number) => out(f, st - 14 + order[i] * 5, st + 16 + order[i] * 5);
  const raise = pop(f, sg - 5, 12);
  const base = ck(f, [[s0, {z: 1.35, x: 1000, y: 820}], [ne, {z: 1.15, x: 1000, y: 720}], [ta, {z: 1.0, x: 980, y: 600}], [sg, {z: 0.9, x: 960, y: 560}], [s0 + 260, {z: 0.8, x: 960, y: 520}]]);
  const cam = addShake(base, shake(f, sg, 16, 16));
  const flare = ramp(f, sg - 3, sg + 4) * (1 - ramp(f, sg + 8, sg + 40));
  return (
    <Stage f={f} mood="gore" cam={cam} rings={{x: 1000, y: 520}} lights={[{x: 1000, y: 560, r: 640, c: '#ff3a1a', k: 0.5 + 0.9 * flare}, {x: 1000, y: 380, r: 900, c: '#ff5a2a', k: 0.25}, ...pools.map((x) => ({x, y: 960, r: 120, c: '#ff4a2a', k: 0.4 * ramp(f, dp - 6, dp + 6)}))]}>
      <Hills y={800} amp={90} col="#3a1214" f={f} seed={4} />
      {/* the copies keep coming in the distance */}
      <Horde y={820} s={0.26} n={26} f={f} k={0.25 + 0.75 * ramp(f, ta - 20, s0 + 230)} seed={32} col="#2a1c20" raise={raise} />
      <Horde y={860} s={0.36} n={20} f={f} k={0.15 + 0.85 * ramp(f, ne, s0 + 240)} seed={31} col="#33262a" raise={raise} />
      <Ground y={980} col={R.ground} />
      {pools.map((x, i) => (
        <Splat key={i} x={x} y={985} k={0.75 + 0.15 * ramp(f, dp - 6, dp + 10) + 0.05 * Math.sin(f / 6 + i)} s={0.7} seed={20 + i} f={f} />
      ))}
      {/* blood running between the pools, bubbling */}
      {[[520, 760], [760, 1000], [1000, 1240], [1240, 1480]].map(([a, b], i) => {
        const k = out(f, s0 + 4 + i * 6, s0 + 40 + i * 6);
        const pts: P[] = Array.from({length: 16}, (_, j) => [mix(a, b, (j / 15) * k), 990 + 6 * Math.sin(j * 1.3 + i) + 3 * Math.sin(f / 7 + j)] as P);
        return k > 0.01 ? <path key={'rv' + i} d={ribbon(pts, 12, 5)} fill={R.blood} filter="url(#p0)" /> : null;
      })}
      {pools.map((x, i) => (
        <g key={'bb' + i}>
          {[0, 1, 2].map((j) => {
            const per = 22 + 7 * j, ph = ((f + i * 9 + j * 13) % per) / per;
            return <path key={j} d={circ(x - 30 + 30 * j, 983 - 4 * ph, 3 + 9 * ph)} fill="none" stroke={R.bloodHi} strokeWidth={3 * (1 - ph)} opacity={1 - ph} />;
          })}
        </g>
      ))}
      {/* a clawed hand breaks the surface before the bodies come */}
      {(() => {
        const k = out(f, dp + 4, dp + 22) * (1 - ramp(f, st - 16, st - 8));
        if (k <= 0.01) return null;
        const x = 1000, y = 985 - 130 * k;
        return (
          <g filter="url(#p1)">
            <path d={ribbon([[x, 990], [x + 6, y + 30]], 40, 34)} fill={R.skin} />
            {[-26, -10, 8, 24].map((dx, j) => <path key={j} d={ribbon(bez([x + dx * 0.6, y + 34], [x + dx, y - 10], [x + dx * 1.4, y - 30 - 6 * Math.sin(f / 4 + j)], [x + dx * 1.6, y - 44], 8), 12, 3)} fill={R.skin} />)}
            <path d={ribbon([[x + 4, y + 60], [x + 2, 990]], 8, 3)} fill={R.blood} />
          </g>
        );
      })()}
      {pools.map((x, i) => (
        <Drop key={'fd' + i} p={[x + 20, 200]} q={[x, 980]} t0={dp - 22 + i * 3} t1={dp - 2 + i * 3} f={f} r={13} arc={0} />
      ))}
      {pools.map((x, i) => (
        <Ring key={'pr' + i} x={x} y={985} r={130} k={lin(f, dp - 2 + i * 3, dp + 22 + i * 3)} col="#ff5a3a" w={6} />
      ))}
      <defs>
        <clipPath id="above" clipPathUnits="userSpaceOnUse">
          <rect x={-1000} y={-1000} width={4000} height={1985} />
        </clipPath>
      </defs>
      <g clipPath="url(#above)">
        {pools.map((x, i) => {
          const k = rise(i);
          if (k <= 0) return null;
          return (
            <g key={'d' + i}>
              {(() => {
                const step = out(f, ta - 6 + i * 4, ta + 10 + i * 4);
                const grind = ramp(f, ta - 4, ta + 8) * (1 - raise);
                const sc = 0.78 * (1 + 0.1 * step);
                return <Demon x={x + (x - 1000) * 0.08 * step} y={985 + 30 * step + 640 * (1 - k)} f={f + i * 11} s={sc} flip={i % 2 === 0}
                  tilt={4 * grind * Math.sin(f / 5 + i)} bend={3 * grind * Math.sin(f / 7 + i)}
                  aR={[mix(24, 165, raise) + 40 * grind * (0.5 + 0.5 * Math.sin(f / 6 + i)), mix(30, 10, raise)]} />;
              })()}
              {/* blood running off the new body */}
              <path d={ribbon([[x - 30, 985 - 420 * k], [x - 26, 985]], 10 * (1 - ramp(f, st + 30, st + 70)), 4)} fill={R.blood} opacity={0.8} />
            </g>
          );
        })}
      </g>
      {pools.map((x, i) => (
        <Ring key={'r' + i} x={x} y={985} r={240} k={lin(f, st - 14 + order[i] * 5, st + 10 + order[i] * 5)} col="#ff6a3a" w={8} />
      ))}
      <Ring x={1000} y={560} r={900} k={lin(f, sg, sg + 28)} col="#ff9a6a" w={16} />
      <Particles f={f} col="#ff7a3a" n={26} o={0.55 + 0.4 * flare} speed={36} size={3} seed={7} />
      <Particles f={f} col="#6a5a58" n={22} o={0.45} up={false} speed={20} size={4} seed={8} kind="leaf" />
    </Stage>
  );
}};

export const RK: SceneDef[] = [S1, S2, S3];
