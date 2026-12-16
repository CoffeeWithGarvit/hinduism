import React from 'react';
import {Stage} from '../kit/Stage';
import {Figure, C} from '../kit/chars';
import {Particles, Ground, Ring, Hills, Clouds, Lamp, Flame, Moon} from '../kit/props';
import {poly, circ, ell, ribbon, bez, P, rays} from '../kit/geo';
import {cue, sS} from '../lib/time';
import {ramp, out, pop, mix, lin, sway, clamp, hash, inOut} from '../lib/anim';
import {SceneDef, ck, MoodBg, Shiva} from './common';
import {R, Demon, Goddess, Lion, Kali, Maw, Mother, Leaf, Spear, Mace, Chariot, skull} from '../kit/rkkit';
import {Horde, Splat, shake, addShake, Drop} from './rk';
import {Sword} from '../kit/props';

/** dust that blows outward from a point as k goes 0..1 */
export const Dust: React.FC<{x: number; y: number; k: number; col?: string; n?: number; r?: number; seed?: number}> = ({x, y, k, col = '#8a7a70', n = 50, r = 400, seed = 3}) => {
  if (k <= 0.01 || k >= 0.999) return null;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = hash(seed, i, 1) * Math.PI * 2, rr = r * (0.3 + 0.7 * hash(seed, i, 2)) * out(k, 0, 1);
    d += circ(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.6 - 120 * k * hash(seed, i, 3), (4 + 8 * hash(seed, i, 4)) * (1 - k * 0.6));
  }
  return <path d={d} fill={col} opacity={1 - k} />;
};
/** expanding sound/shock rings from a point, starting at frame t */
export const Shock: React.FC<{x: number; y: number; f: number; t: number; col?: string; r?: number; n?: number}> = ({x, y, f, t, col = '#ffc85a', r = 700, n = 3}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {Array.from({length: n}, (_, i) => <Ring key={i} x={x} y={y} r={r} k={lin(f, t + i * 5, t + i * 5 + 30)} col={col} w={14} />)}
  </g>
);
/** a field of blood (ground) with a moving sheen */
export const BloodField: React.FC<{y: number; f: number; k?: number}> = ({y, f, k = 1}) => {
  const top: P[] = [];
  for (let i = 0; i <= 40; i++) { const xx = -800 + i * 90; top.push([xx, y + 8 * Math.sin(xx / 140 + f / 12) * k]); }
  return (
    <g>
      <path d={poly([...top, [2800, 2400], [-800, 2400]])} fill={mixRed(k)} filter="url(#p1)" />
      <path d={ell(960 + 300 * Math.sin(f / 80), y + 60, 500, 12)} fill={R.bloodHi} opacity={0.25 * k} />
    </g>
  );
};
const mixRed = (k: number) => (k > 0.5 ? R.blood : R.ground);

// 3: against him, a goddess who has split herself into an army of goddesses
const A1: SceneDef = {a: 3, render: (f, s0, s1) => {
  const ag = cue(3, 'against'), go = cue(3, 'goddess'), sp = cue(3, 'split'), ar = cue(3, 'army'), gs = cue(3, 'goddesses');
  const cam = ck(f, [[s0, {z: 1.25, x: 1500, y: 560}], [go, {z: 1.15, x: 760, y: 560}], [sp, {z: 1.0, x: 760, y: 540}], [ar, {z: 0.82, x: 900, y: 520}], [s1, {z: 0.8, x: 920, y: 520}]]);
  const split = (i: number) => out(f, sp - 4 + i * 3, sp + 24 + i * 3);
  return (
    <Stage f={f} mood="gore" cam={cam} rings={{x: 700, y: 500}} lights={[{x: 700, y: 420, r: 520, c: '#ffd77a', k: 0.6}, {x: 1600, y: 560, r: 420, c: '#ff3a1a', k: 0.5}]}>
      <Hills y={800} amp={100} col="#3a1214" f={f} seed={6} />
      <Horde y={900} s={0.4} n={12} f={f} k={1} seed={41} col="#2a1e22" x0={1300} x1={2400} />
      <Ground y={990} col={R.ground} />
      <Demon x={1560} y={995} f={f} flip s={0.95} aR={[150, 20]} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const k = split(i);
        const side = i % 2 ? 1 : -1, slot = Math.floor(i / 2) + 1;
        return k > 0.01 ? <Mother key={i} i={i} x={700 + side * slot * 150 * k - (i === 6 ? 0 : 0)} y={995 - 20 * slot} f={f + i * 7} s={0.62} o={0.4 + 0.6 * k} /> : null;
      })}
      <Goddess x={700} y={995} f={f} sw={0} />
      <Shock x={700} y={460} f={f} t={sp} col="#ffd36b" r={900} />
      <Particles f={f} col="#ffb43a" n={18} o={0.6} speed={30} size={3} seed={12} />
      <Particles f={f} col="#6a5a58" n={18} o={0.4} up={false} speed={20} size={4} seed={13} kind="leaf" />
    </Stage>
  );
}};

// 4: and then she laughs, turns to Kali, and says four words
const A2: SceneDef = {a: 4, render: (f, s0, s1) => {
  const la = cue(4, 'laughs'), tu = cue(4, 'turns'), ka = cue(4, 'kali'), fo = cue(4, 'four'), wo = cue(4, 'words');
  const cam = ck(f, [[s0, {z: 1.6, x: 620, y: 420}], [la + 8, {z: 1.7, x: 620, y: 400}], [tu, {z: 1.4, x: 760, y: 470}], [ka + 6, {z: 1.2, x: 1100, y: 520}], [s1, {z: 1.05, x: 980, y: 540}]]);
  return (
    <Stage f={f} mood="gore" cam={addShake(cam, shake(f, la, 8, 12))} rings={{x: 620, y: 420}} lights={[{x: 620, y: 400, r: 420, c: '#ffd77a', k: 0.7}, {x: 1400, y: 500, r: 380, c: '#8a6aff', k: 0.25 + 0.5 * ramp(f, ka - 6, ka + 8)}]}>
      <Ground y={990} col={R.ground} />
      <g transform={`rotate(${4 * ramp(f, tu - 4, tu + 10)} 620 990)`}><Goddess x={620} y={990} f={f} aL={[mix(40, 80, ramp(f, tu, tu + 12)), 40]} /></g>
      <Shock x={620} y={440} f={f} t={la} col="#ffd36b" r={600} n={4} />
      <Kali x={1400} y={990 + 300 * (1 - out(f, tu - 6, ka + 10))} f={f} s={1} parts={1} mouth={0.3} />
      {[0, 1, 2, 3].map((i) => {
        const k = pop(f, fo + i * 4, 10);
        return f >= fo + i * 4 ? <g key={i} style={{mixBlendMode: 'screen'}} filter="url(#glow)"><path d={circ(860 + i * 110, 260, 18 * clamp(k))} fill="#ffc85a" /></g> : null;
      })}
      <Particles f={f} col="#ffb43a" n={14} o={0.5} speed={30} size={3} seed={14} />
    </Stage>
  );
}};

// 5: "Open your mouth wide." This is not a horror film.
const A3: SceneDef = {a: 5, render: (f, s0, s1) => {
  const op = cue(5, 'open'), wi = cue(5, 'wide'), no = cue(5, 'not'), ho = cue(5, 'horror'), fi = cue(5, 'film');
  const open = ramp(f, op - 4, wi + 10) * (1 - 0.7 * ramp(f, no, ho));
  const strip = ramp(f, no - 6, no + 10), burn = ramp(f, fi - 2, fi + 24);
  const z = mix(1.0, 0.6, ramp(f, no - 6, ho + 10));
  return (
    <>
      <Stage f={f} mood="void" cam={addShake({x: 960, y: 540, z, r: 0}, shake(f, wi, 10, 14))} rings={false} lights={[{x: 960, y: 560, r: 600, c: '#ff2a1a', k: 0.4 + 0.5 * open}]}>
        <Maw x={960} y={560} open={open} f={f} s={1.4}>
          <path d={circ(960, 560, 300 * open)} fill="#4a0a0d" />
          <Particles f={f} col="#ff5a2a" n={30} o={0.6} speed={50} size={4} seed={15} />
        </Maw>
      </Stage>
      {/* film strip frame: sprockets top and bottom, burning away on 'film' */}
      {strip > 0.01 && (
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}} opacity={strip * (1 - burn)}>
          <rect x={0} y={0} width={1920} height={110} fill="#120808" />
          <rect x={0} y={970} width={1920} height={110} fill="#120808" />
          {Array.from({length: 16}, (_, i) => <g key={i}><rect x={((i * 130 + f * 6) % 2080) - 80} y={30} width={60} height={50} rx={8} fill="#3a2a24" /><rect x={((i * 130 + f * 6) % 2080) - 80} y={1000} width={60} height={50} rx={8} fill="#3a2a24" /></g>)}
          {burn > 0 && <rect x={0} y={0} width={1920 * burn} height={1080} fill="#1c0a0b" />}
        </svg>
      )}
    </>
  );
}};

// 6: it is in the Devi Mahatmya, the verses read aloud in temples every Navaratri
const A4: SceneDef = {a: 6, render: (f, s0, s1) => {
  const de = cue(6, 'devi'), ve = cue(6, 'verses'), te = cue(6, 'temples'), na = cue(6, 'navaratri');
  const cam = ck(f, [[s0, {z: 1.2, y: 480}], [te, {z: 1.0, y: 520}], [s1, {z: 0.92, y: 560}]]);
  return (
    <Stage f={f} mood="heaven" cam={cam} rings={{x: 960, y: 440}} lights={[{x: 960, y: 420, r: 520, k: 0.7}]}>
      <path d={poly([[560, 990], [560, 600], [700, 600], [760, 420], [880, 300], [960, 160], [1040, 300], [1160, 420], [1220, 600], [1360, 600], [1360, 990]])} fill="#5a3a1e" filter="url(#p2)" opacity={ramp(f, te - 10, te + 10)} transform={`translate(0 ${200 * (1 - out(f, te - 10, te + 16))})`} />
      <path d={poly([[900, 990], [900, 780], [960, 720], [1020, 780], [1020, 990]])} fill="#2a1a0e" opacity={ramp(f, te, te + 16)} />
      <Ground y={990} col="#3e2a14" />
      <Leaf x={960} y={mix(420, 300, ramp(f, te - 6, te + 16))} s={mix(1, 0.7, ramp(f, te - 6, te + 16))} o={out(f, s0, de + 6)} title="Devi Mahatmya" />
      {/* verses rising as light */}
      {Array.from({length: 8}, (_, i) => {
        const u = ((f - ve) / 50 + i / 8) % 1;
        return f > ve ? <path key={i} d={ribbon([[700 + i * 70, 330 - u * 260], [760 + i * 70, 330 - u * 260]], 6, 6)} fill="#ffe6a8" opacity={0.6 * (1 - u)} /> : null;
      })}
      {Array.from({length: 11}, (_, i) => <Lamp key={i} x={260 + i * 140} y={1040} s={0.8} f={f + i * 5} lit={out(f, na - 8 + i * 2, na + 6 + i * 2)} />)}
      <Particles f={f} col="#ffd77a" n={20} o={0.5} speed={25} size={3} seed={16} />
    </Stage>
  );
}};

// 7: so who was this demon that every weapon made stronger?
const A5: SceneDef = {a: 7, render: (f, s0, s1) => {
  const wh = cue(7, 'who'), de = cue(7, 'demon'), we = cue(7, 'weapon'), st = cue(7, 'stronger');
  const grow = out(f, st - 4, st + 16);
  const cam = ck(f, [[s0, {z: 1.0, y: 560}], [st, {z: 1.15, y: 520}], [s1, {z: 1.2, y: 520}]]);
  const ws = [[-1, 0], [1, 4], [-1, 8], [1, 12]];
  return (
    <Stage f={f} mood="dark" cam={addShake(cam, shake(f, we + 8, 8))} rings={{x: 960, y: 500}} lights={[{x: 960, y: 360, r: 480, c: '#ff3a1a', k: 0.7}]}>
      <Ground y={990} col="#17141f" />
      {[-1, 1].map((d) => <g key={d} opacity={0.5 * grow}><Demon x={960 + d * 330 * grow} y={995} f={f + d * 10} s={0.8} flip={d > 0} /></g>)}
      <Demon x={960} y={995 + 260 * (1 - out(f, s0, de + 8))} f={f} s={0.95 + 0.15 * grow} aR={[mix(24, 150, grow), 20]} />
      {ws.map(([d, t], i) => {
        const u = lin(f, we - 6 + t, we + 4 + t);
        if (u <= 0 || u >= 1) return null;
        return <g key={i} transform={`translate(${960 + d * 900 * (1 - u)} ${560 - 80 * i + 40}) rotate(${d * -90})`}>{i % 2 ? <Spear s={0.9} /> : <Sword s={1.2} />}</g>;
      })}
      {ws.map(([d, t], i) => <Splat key={'s' + i} x={940 + d * 60 + i * 10} y={995} k={out(f, we + 4 + t, we + 14 + t)} s={0.5} seed={60 + i} f={f} />)}
      <Particles f={f} col="#ff5a2a" n={16} o={0.5} speed={30} size={3} seed={17} />
    </Stage>
  );
}};

// 8: where did Kali come from, and what had she already eaten?
const A6: SceneDef = {a: 8, render: (f, s0, s1) => {
  const ka = cue(8, 'kali'), co = cue(8, 'come'), ea = cue(8, 'eaten');
  const bones = out(f, ea - 10, ea + 10);
  return (
    <Stage f={f} mood="void" cam={ck(f, [[s0, {z: 1.3, y: 420}], [co, {z: 1.1, y: 480}], [s1, {z: 0.95, y: 560}]])} rings={{x: 960, y: 460}} lights={[{x: 960, y: 420, r: 460, c: '#8a6aff', k: 0.5}]}>
      <Clouds f={f} y={780} col="#1e1836" n={10} r={200} />
      <Ground y={990} col="#120f22" />
      <g opacity={0.25 + 0.6 * ramp(f, ka - 6, ka + 12)}><Kali x={960} y={990} f={f} parts={mix(0.3, 0.9, ramp(f, ka, co + 20))} mouth={0.5} /></g>
      {/* what she had eaten: tusks, a wheel, skulls at her feet */}
      <g opacity={bones} transform={`translate(0 ${60 * (1 - bones)})`} filter="url(#p1)">
        <path d={ribbon(bez([600, 990], [640, 920], [700, 880], [780, 880], 10), 30, 8) + ribbon(bez([1320, 990], [1280, 920], [1220, 880], [1140, 880], 10), 30, 8)} fill={C.bone} />
        <path d={circ(1460, 940, 60)} fill="none" stroke="#5a3a22" strokeWidth={14} />
        <path d={skull(520, 960, 24) + skull(1400, 970, 20) + skull(860, 975, 18)} fill={C.bone} />
      </g>
      <Particles f={f} col="#c9b8ff" n={18} o={0.4} speed={25} size={3} seed={18} />
    </Stage>
  );
}};

// 9: who gave him this power?
const A7: SceneDef = {a: 9, render: (f, s0, s1) => {
  const gv = cue(9, 'gave'), po = cue(9, 'power');
  const hand = out(f, s0, gv + 10);
  return (
    <Stage f={f} mood="storm" cam={ck(f, [[s0, {z: 1.05, y: 480}], [s1, {z: 1.2, y: 440}]])} rings={{x: 960, y: 300}} lights={[{x: 960, y: 260, r: 380, c: '#d8ecff', k: 0.4 + 0.6 * ramp(f, po - 4, po + 8)}]}>
      <Clouds f={f} y={180} col="#223a4b" n={10} r={200} />
      <Moon x={960} y={130} r={50} o={0.8} />
      {/* a blessing hand from the sky, its light falling on the demon */}
      <g transform={`translate(960 ${-200 + 420 * hand})`} filter="url(#p2)">
        <path d={ribbon([[0, -400], [0, -40]], 90, 80)} fill="#8a9aa8" />
        <path d={ell(0, 20, 70, 90) + [-45, -15, 15, 45].map((dx) => ribbon([[dx, -20], [dx * 1.1, -120]], 26, 20)).join('')} fill="#8a9aa8" />
      </g>
      <g style={{mixBlendMode: 'screen'}} opacity={ramp(f, po - 4, po + 10)}><path d={poly([[900, 320], [1020, 320], [1200, 1000], [720, 1000]])} fill="#d8ecff" opacity={0.25} /></g>
      <Ground y={995} col="#142430" />
      <Figure x={960} y={995} f={f} s={0.9} pose="kneel" skin={R.skin} cloth={R.cloth} cloth2={R.cloth2} head="horns" aL={[150, 20]} aR={[150, 20]} />
      <Particles f={f} col="#d8ecff" n={18} o={0.4} speed={25} size={3} seed={19} />
    </Stage>
  );
}};

// 10: and when it was over, what did the goddesses do on that field of blood?
const A8: SceneDef = {a: 10, render: (f, s0, s1) => {
  const ov = cue(10, 'over'), go = cue(10, 'goddesses'), fi = cue(10, 'field'), bl = cue(10, 'blood');
  return (
    <Stage f={f} mood="blood" cam={ck(f, [[s0, {z: 1.1, y: 460}], [fi, {z: 0.95, y: 520}], [s1, {z: 0.9, y: 540}]])} rings={{x: 960, y: 460}} lights={[{x: 960, y: 520, r: 520, c: '#ff4a1a', k: 0.6}]}>
      <BloodField y={980} f={f} k={ramp(f, ov - 6, bl + 6) * 0.5 + 0.5} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const k = 0.3 * ramp(f, s0 + i * 3, s0 + 14 + i * 3) + 0.7 * out(f, go - 6 + i * 3, go + 12 + i * 3);
        return <g key={i} opacity={k} transform={`rotate(${8 * Math.sin(f / 9 + i)} ${400 + i * 190} 980)`}><Mother i={i} x={400 + i * 190} y={980} f={f + i * 9} s={0.55} aL={[120 + 30 * Math.sin(f / 7 + i), 40]} aR={[130 + 30 * Math.cos(f / 8 + i), 30]} /></g>;
      })}
      {[0, 1, 2, 3, 4].map((i) => <Splat key={i} x={420 + i * 280} y={1000} k={out(f, bl - 4 + i * 2, bl + 10 + i * 2)} s={0.7} seed={70 + i} f={f} />)}
      <Particles f={f} col="#ff7a3a" n={22} o={0.5} speed={30} size={3} seed={20} />
    </Stage>
  );
}};

// 11-13: the popular image: Kali wild, stepping on Shiva
const A9: SceneDef = {a: 11, render: (f, s0, s1) => {
  const sh = cue(11, 'short'), dr = cue(12, 'drank'), wi = cue(12, 'wild'), st = cue(12, 'stepped'), si = cue(12, 'shiva'), co = cue(13, 'control'), en = cue(13, 'ends');
  const wild = ramp(f, wi - 4, wi + 10);
  const step = out(f, st - 4, st + 10);
  const poster = ramp(f, s0, sh + 10);
  return (
    <>
      <Stage f={f} mood="dawn" cam={addShake(ck(f, [[s0, {z: 0.9, y: 520}], [st, {z: 1.0, y: 560}], [s1, {z: 1.08, y: 560}]]), shake(f, co, 10, 16))} rings={{x: 960, y: 480}} lights={[{x: 960, y: 480, r: 520, c: '#fff0c0', k: 0.5}]}>
        <Ground y={1000} col="#c88a58" />
        {/* Shiva lying, Kali's foot on his chest */}
        <g transform={`translate(${960 + 40} 1000) rotate(-90) translate(-${960 + 40} -1000)`} opacity={ramp(f, si - 10, si + 6) * 0.9 + 0.1}>
          <Shiva x={1000} y={1000} f={f} s={0.8} />
        </g>
        <g transform={`rotate(${wild * 8 * Math.sin(f / 4)} 900 1000)`}>
          <Kali x={900} y={1000 - 120 * step} f={f} s={0.95} parts={1} mouth={0.8} aL={[mix(60, 160, wild), 30]} aR={[mix(150, 170, wild), 10]} bend={-10 * step} />
        </g>
        {f > dr - 6 && <g transform={`translate(${1040} ${560})`} opacity={1 - ramp(f, wi, wi + 10)}><path d={poly([[-40, -60], [40, -60], [30, 40], [-30, 40]])} fill="#8a1a1a" filter="url(#p1)" /></g>}
      </Stage>
      {/* it is a poster: faded print, a paper border */}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply'}} opacity={0.6 * poster}>
        <rect x={0} y={0} width={1920} height={1080} fill="#d8b080" />
      </svg>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}} opacity={poster}>
        <path d="M0,0H1920V1080H0Z M70,60 L1850,72 L1840,1010 L80,1000Z" fillRule="evenodd" fill="#efe0c0" filter="url(#p1)" />
      </svg>
    </>
  );
}};

// 14-16: but that image is later tradition; the text never shows it; what it shows is darker
const A10: SceneDef = {a: 14, render: (f, s0, s1) => {
  const la = cue(14, 'later'), ne = cue(15, 'never'), sh = cue(16, 'shows'), da = cue(16, 'darker'), de = cue(16, 'deliberate');
  const burn = ramp(f, la - 6, ne + 20);
  const dark = ramp(f, sh, da + 10);
  return (
    <Stage f={f} mood={dark > 0.5 ? 'gore' : 'heaven'} cam={ck(f, [[s0, {z: 1.0}], [ne, {z: 1.1}], [da, {z: 1.25, y: 520}], [s1, {z: 1.35, y: 520}]])} rings={{x: 960, y: 500}} lights={[{x: 960, y: 500, r: 520, c: dark > 0.5 ? '#ff3a1a' : '#ffd77a', k: 0.6}]}>
      {/* the poster burning from its edges */}
      <g opacity={1 - burn}>
        <path d={poly([[560, 180], [1360, 190], [1350, 860], [570, 850]])} fill="#efe0c0" filter="url(#p2)" />
        <Kali x={960} y={820} f={f} s={0.55} parts={1} mouth={0.8} aL={[150, 30]} />
      </g>
      {burn > 0.02 && burn < 0.98 && <Flame x={960} y={860} w={420 * burn} h={500 * burn} f={f} seed={4} />}
      <Leaf x={960} y={540} s={1.1} o={ramp(f, ne - 4, ne + 12)} title="Devi Mahatmya" r={sway(f, 0.4, 2)} />
      {/* darker: the leaf is cut by a red line, blood seeps in */}
      <g opacity={dark}>
        <path d={ribbon([[540, 540], [mix(540, 1380, ramp(f, da - 4, da + 10)), 540]], 8, 8)} fill={R.bloodHi} />
        {[0, 1, 2, 3, 4, 5].map((i) => <Drop key={i} p={[600 + i * 140, 560]} q={[620 + i * 140, 1000]} t0={de - 10 + i * 3} t1={de + 10 + i * 3} f={f} r={10} arc={0} />)}
      </g>
      <Particles f={f} col={dark > 0.5 ? '#ff5a2a' : '#ffd77a'} n={22} o={0.5} speed={30} size={3} seed={21} />
    </Stage>
  );
}};

export const ACT_A: SceneDef[] = [A1, A2, A3, A4, A5, A6, A7, A8, A9, A10];
