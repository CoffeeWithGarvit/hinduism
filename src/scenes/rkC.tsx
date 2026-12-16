import React from 'react';
import {Stage} from '../kit/Stage';
import {Figure, C, Elephant} from '../kit/chars';
import {Particles, Ground, Ring, Hills, Clouds, Bolt, Palace, Gate, Pot} from '../kit/props';
import {poly, circ, ell, ribbon, bez, P, rays} from '../kit/geo';
import {cue} from '../lib/time';
import {ramp, out, pop, mix, lin, sway, clamp, hash} from '../lib/anim';
import {SceneDef, ck, God, Indra, Shiva, Stream} from './common';
import {R, Demon, Goddess, Lion, Kali, Mother, Mount, MOTHERS, Soldier, Shumbha, Jackal, Vajra, Spear} from '../kit/rkkit';
import {Horde, Splat, shake, addShake, Drop} from './rk';
import {Dust, Shock} from './rkA';

const MX = (i: number) => 260 + i * 233; // a slot for each of the seven Mothers across the frame

// 51-53: Shumbha empties his kingdom; whole demon clans march out; how do you face an army that big?
const C1: SceneDef = {a: 51, render: (f, s0, s1) => {
  const em = cue(51, 'empties'), cl = cue(52, 'clans'), ma = cue(52, 'march'), bi = cue(53, 'big');
  const open = ramp(f, em - 6, em + 14);
  const pull = ramp(f, ma, bi + 10);
  const cam = ck(f, [[s0, {z: 1.3, y: 520}], [ma, {z: 1.0, y: 540}], [bi, {z: 0.7, y: 520}], [s1, {z: 0.66, y: 520}]]);
  return (
    <Stage f={f} mood="gore" cam={cam} rings={{x: 960, y: 420}} lights={[{x: 960, y: 520, r: 600, c: '#ff4a1a', k: 0.5}]}>
      <Gate x={960} y={990} s={1} open={open} o={1 - 0.6 * pull} />
      <Horde y={760} s={0.22} n={40} f={f} k={ramp(f, bi - 30, bi + 10)} seed={61} col="#2a1c20" x0={-1200} x1={3100} />
      <Horde y={830} s={0.3} n={34} f={f} k={ramp(f, ma - 10, bi)} seed={62} col="#2a1e22" x0={-1000} x1={2900} />
      <Ground y={990} col={R.ground} />
      <Horde y={930} s={0.42} n={26} f={f} k={ramp(f, cl - 10, ma + 20)} seed={63} col="#30242a" x0={-700} x1={2600} />
      <Horde y={1040} s={0.6} n={16} f={f} k={ramp(f, em, cl + 10)} seed={64} col={R.skinDk} x0={-400} x1={2300} />
      <Particles f={f} col="#8a7a70" n={36} o={0.5} speed={30} size={5} seed={65} />
    </Stage>
  );
}};

// 54-56: you become one. Power pours out of the gods; from Brahma, Shiva, Vishnu, Indra, Skanda step their female forces
const C2: SceneDef = {a: 54, render: (f, s0, s1) => {
  const be = cue(54, 'become'), on = cue(54, 'one'), po = cue(55, 'pouring'), go = cue(55, 'gods'), br = cue(56, 'brahma'), sh = cue(56, 'shiva'), vi = cue(56, 'vishnu'), in_ = cue(56, 'indra'), sk = cue(56, 'skanda'), fe = cue(56, 'female'), we = cue(56, 'weapon');
  const gods = [br, sh, vi, in_, sk];
  const cam = ck(f, [[s0, {z: 1.2, y: 600}], [po, {z: 0.95, y: 480}], [fe, {z: 0.9, y: 520}], [s1, {z: 0.9, y: 540}]]);
  return (
    <Stage f={f} mood="storm" cam={cam} rings={{x: 960, y: 300}} lights={[{x: 960, y: 260, r: 600, c: '#ffe6a8', k: 0.3 + 0.5 * ramp(f, po - 6, po + 10)}]}>
      <Clouds f={f} y={420} col="#2a4658" n={10} r={170} />
      <Ground y={990} col="#1b2f3e" />
      <Goddess x={960} y={990} f={f} s={0.7} o={1} />
      <Shock x={960} y={600} f={f} t={on} col="#ffd36b" r={600} />
      {gods.map((t, i) => {
        const x = 260 + i * 350, k = out(f, t - 8, t + 8);
        return (
          <g key={i}>
            <g transform={`translate(0 ${-560})`}><God i={[0, 3, 2, 1, 4][i]} x={x} y={560} f={f + i * 7} s={0.5} o={0.4 + 0.6 * ramp(f, go - 10, go + 10)} /></g>
            <Stream p={[x, 120]} q={[x + (960 - x) * 0.3, 760]} f={f + i * 11} k={k} o={0.8 * (1 - ramp(f, we + 10, we + 40))} arc={60} col="#ffe6a8" />
            <g opacity={ramp(f, fe - 6 + i * 3, fe + 10 + i * 3)}><Mother i={[0, 1, 3, 6, 2][i]} x={x + (960 - x) * 0.3} y={990} f={f + i * 9} s={0.55} /></g>
          </g>
        );
      })}
      <Particles f={f} col="#ffe6a8" n={26} o={0.6} speed={30} size={3} seed={66} />
    </Stage>
  );
}};

// 57-64: one rides a swan, a bull, a peacock, Garuda, a boar's face, half lion, Indra's elephant. The Mothers.
const C3: SceneDef = {a: 57, render: (f, s0, s1) => {
  const ts = [cue(57, 'swan'), cue(58, 'bull'), cue(59, 'peacock'), cue(60, 'garuda'), cue(61, 'boar'), cue(62, 'lion'), cue(63, 'elephant')];
  const sc = cue(62, 'scatters'), th = cue(63, 'thunderbolt'), mo = cue(64, 'mothers');
  const order = [0, 1, 2, 3, 4, 5, 6];
  // camera hops to each Mother as she arrives, then pulls back for the line-up
  const keys: [number, any][] = [[s0, {z: 1.3, x: MX(0), y: 600}]];
  ts.forEach((t, i) => keys.push([t + 8, {z: 1.3, x: MX(i), y: 600}]));
  keys.push([mo, {z: 0.92, x: 960, y: 560}], [s1, {z: 0.9, x: 960, y: 560}]);
  return (
    <Stage f={f} mood="heaven" cam={addShake(ck(f, keys), shake(f, th, 12, 12))} rings={{x: 960, y: 420}} lights={[{x: 960, y: 440, r: 700, c: '#ffd77a', k: 0.5 + 0.4 * ramp(f, mo - 4, mo + 10)}]}>
      <Ground y={990} col="#4e351a" />
      {order.map((i) => {
        const t0 = i === 0 ? Math.min(ts[0] - 8, s0 + 2) : ts[i] - 8;
        const k = out(f, t0, t0 + 18);
        const kind = MOTHERS[i].mount;
        return (
          <g key={i} opacity={k} transform={`translate(0 ${80 * (1 - k)})`}>
            <Mount kind={kind} x={MX(i) + 60} y={990} s={kind === 'elephant' || kind === 'lion' ? 0.9 : 0.6} f={f + i * 5} />
            <Mother i={i} x={MX(i)} y={960} f={f + i * 9} s={0.62} halo={0.4 + 0.5 * ramp(f, mo - 4, mo + 10)} />
          </g>
        );
      })}
      {/* the lion goddess's mane scatters the stars */}
      {Array.from({length: 14}, (_, i) => {
        const u = clamp((f - sc) / 30);
        if (u <= 0 || u >= 1) return null;
        const a = (i / 14) * Math.PI * 2;
        return <path key={i} d={circ(MX(5) + Math.cos(a) * 600 * u, 640 + Math.sin(a) * 400 * u, 8)} fill="#fff4d0" opacity={1 - u} style={{mixBlendMode: 'screen'}} />;
      })}
      <Bolt x={MX(6) + 40} y={200} ang={Math.PI / 2} len={420} f={f} k={ramp(f, th - 2, th + 2) * (1 - ramp(f, th + 6, th + 14))} seed={3} />
      <Particles f={f} col="#ffd77a" n={24} o={0.5} speed={25} size={3} seed={67} />
    </Stage>
  );
}};

// 65-68: the Goddess's own power bursts out howling like jackals; she sends Shiva as messenger: give heaven back, or my jackals feast
const C4: SceneDef = {a: 65, render: (f, s0, s1) => {
  const bu = cue(65, 'bursts'), ho = cue(65, 'howling'), ja = cue(65, 'jackals'), se = cue(66, 'sends'), sh = cue(66, 'shiva'), me = cue(66, 'messenger');
  const gi = cue(67, 'give'), he = cue(67, 'heaven'), cr = cue(67, 'crawl'), un = cue(67, 'underworld'), fi = cue(68, 'fight'), fe = cue(68, 'feast'), fl = cue(68, 'flesh');
  const walk = ramp(f, se, gi);
  const cam = ck(f, [[s0, {z: 1.1, x: 700, y: 500}], [ja + 10, {z: 0.95, x: 800, y: 540}], [gi, {z: 1.1, x: 1300, y: 520}], [un, {z: 1.05, x: 1300, y: 600}], [fe, {z: 0.95, x: 1100, y: 540}], [s1, {z: 0.9, x: 1000, y: 540}]]);
  return (
    <Stage f={f} mood="gore" cam={addShake(cam, shake(f, fe, 12, 14))} rings={{x: 960, y: 460}} lights={[{x: 600, y: 460, r: 420, c: '#ffd77a', k: 0.5}, {x: 1500, y: 500, r: 400, c: '#a06aff', k: 0.4}]}>
      <Palace x={1620} y={990} s={0.8} o={0.8} />
      <Ground y={990} col={R.ground} />
      <Goddess x={500} y={990} f={f} />
      <Shock x={500} y={460} f={f} t={bu} col="#ff8a5a" r={800} n={4} />
      {Array.from({length: 7}, (_, i) => {
        const k = out(f, ho - 6 + i * 3, ho + 10 + i * 3);
        const run = ramp(f, fe - 6, fl + 20);
        return <Jackal key={i} x={mix(500, 300 + i * 120, k) + 900 * run} y={990 - 10 * (i % 2)} s={0.8} f={f + i * 7} o={k} howl={Math.abs(Math.sin(f / 8 + i)) * (1 - run)} />;
      })}
      <g opacity={out(f, sh - 8, sh + 6)}><Shiva x={mix(700, 1320, walk)} y={990} f={f} s={0.9} aR={[mix(20, 100, ramp(f, gi - 4, gi + 8)), 10]} /></g>
      <Shumbha x={1640} y={990} f={f} flip o={ramp(f, gi - 10, gi)} aL={[mix(20, 60, ramp(f, fi - 4, fi + 8)), 30]} />
      <g opacity={ramp(f, cr - 4, un + 4) * (1 - ramp(f, fi, fi + 10))}><path d={ell(1500, 1010, 260 * ramp(f, cr - 4, un + 4), 30)} fill="#0a0304" /></g>
      <Particles f={f} col="#ff7a3a" n={22} o={0.5} speed={30} size={3} seed={68} />
    </Stage>
  );
}};

// 69-74: the demons come: water drains them; boar tusks; lion claws; jackal laughter; they break and run
const C5: SceneDef = {a: 69, render: (f, s0, s1) => {
  const co = cue(69, 'come'), wa = cue(70, 'water'), dr = cue(70, 'drains'), tu = cue(71, 'tusks'), cl = cue(72, 'claws'), la = cue(73, 'laughs'), fe = cue(73, 'fear'), ru = cue(74, 'run');
  const charge = ramp(f, co - 10, wa);
  const flee = ramp(f, ru - 6, ru + 30);
  const keys: [number, any][] = [[s0, {z: 0.9, x: 960}], [wa, {z: 1.2, x: MX(0) + 200, y: 540}], [tu, {z: 1.2, x: MX(2) + 200, y: 540}], [cl, {z: 1.2, x: MX(4) + 200, y: 540}], [la, {z: 1.0, x: 960}], [s1, {z: 0.85, x: 1100}]];
  return (
    <Stage f={f} mood="gore" cam={addShake(ck(f, keys), shake(f, tu, 12, 12), shake(f, cl, 12, 12))} rings={{x: 960, y: 460}} lights={[{x: 960, y: 480, r: 600, c: '#ff4a1a', k: 0.5}]}>
      <Ground y={990} col={R.ground} />
      {[0, 4, 5].map((i) => <Mother key={i} i={i} x={MX([0, 4, 5].indexOf(i) * 2) - 120} y={990} f={f + i * 9} s={0.72} aR={[mix(30, 120, ramp(f, [wa, tu, cl][[0, 4, 5].indexOf(i)] - 6, [wa, tu, cl][[0, 4, 5].indexOf(i)] + 6)), 20]} />)}
      {/* water from Brahmani's pot */}
      {Array.from({length: 18}, (_, i) => {
        const u = ((f - wa) / 26 + i / 18) % 1;
        if (f < wa || f > dr + 30) return null;
        return <path key={i} d={circ(MX(0) + 80 + 700 * u, 520 - 220 * Math.sin(Math.PI * u) + 300 * u, 7)} fill="#8ad0ff" opacity={0.8} />;
      })}
      {Array.from({length: 12}, (_, i) => {
        const x = mix(2100, 900 + (i % 6) * 190, charge) + 1400 * flee * (1 + hash(4, i, 1));
        const wilt = ramp(f, dr - 4 + i, dr + 20 + i) * (i < 4 ? 1 : 0);
        const hit = i >= 4 && i < 8 ? ramp(f, (i < 6 ? tu : cl) + (i % 2) * 4, (i < 6 ? tu : cl) + 16) : 0;
        const fear = i >= 8 ? ramp(f, fe - 4, fe + 10) : 0;
        return (
          <g key={i} opacity={1 - 0.7 * Math.max(wilt, hit)}>
            <Soldier x={x} y={990 + (i >= 6 ? 30 : 0)} f={f + i * 7} i={i} s={0.62} flip={flee < 0.5} bend={30 * wilt + 40 * hit + 20 * fear} />
            {hit > 0.1 && <Splat x={x} y={995} k={hit} s={0.5} seed={100 + i} f={f} />}
          </g>
        );
      })}
      {[0, 1, 2].map((i) => <Jackal key={i} x={MX(3) + i * 120} y={990} s={0.7} f={f} howl={ramp(f, la - 4, la + 6)} o={ramp(f, la - 10, la)} />)}
      <Shock x={MX(3)} y={800} f={f} t={la} col="#ff8a5a" r={600} />
      <Particles f={f} col="#8a7a70" n={30} o={0.5} speed={40} size={5} seed={69} />
    </Stage>
  );
}};

// 75-76: all but one. Raktabija.
const C6: SceneDef = {a: 75, render: (f, s0, s1) => {
  const on = cue(75, 'one'), ra = cue(76, 'raktabija');
  return (
    <Stage f={f} mood="gore" cam={ck(f, [[s0, {z: 0.8, y: 520}], [ra, {z: 1.3, y: 560}], [s1, {z: 1.5, y: 540}]])} rings={{x: 960, y: 460}} lights={[{x: 960, y: 500, r: 360, c: '#ff3a1a', k: 0.4 + 0.8 * ramp(f, on - 4, ra + 6)}]}>
      <Ground y={990} col={R.ground} />
      <Horde y={990} s={0.5} n={12} f={f} k={1 - ramp(f, s0, on + 10)} seed={71} col="#2a1e22" x0={1300} x1={2900} />
      <Demon x={960} y={995} f={f} s={1} aR={[mix(24, 150, ramp(f, ra - 2, ra + 10)), 20]} />
      <Shock x={960} y={600} f={f} t={ra} col="#ff6a3a" r={700} />
      <Particles f={f} col="#8a7a70" n={30} o={0.5} speed={20} size={5} seed={72} />
    </Stage>
  );
}};

// 77-84: he swings at Indra's goddess, the thunderbolt strikes, blood spills and warriors rise: his shape, strength, fury
const C7: SceneDef = {a: 77, render: (f, s0, s1) => {
  const sw = cue(77, 'swings'), st = cue(77, 'strikes'), th = cue(77, 'thunderbolt'), sp = cue(78, 'spills'), la = cue(78, 'lands'), ri = cue(78, 'rise');
  const sha = cue(79, 'shape'), str = cue(80, 'strength'), fu = cue(81, 'fury'), dr = cue(82, 'drops'), de = cue(82, 'demons'), wi = cue(83, 'win'), bl = cue(84, 'bleed');
  const hit = th;
  const cam = ck(f, [[s0, {z: 1.0, x: 900}], [hit, {z: 1.1, x: 1000, y: 520}], [ri, {z: 0.95, x: 1100, y: 540}], [fu, {z: 1.05, x: 1150, y: 520}], [de, {z: 0.8, x: 1100, y: 520}], [bl, {z: 1.4, x: 1300, y: 560}], [s1, {z: 1.5, x: 1300, y: 560}]]);
  const copies = [sha, str, fu, dr + 4, dr + 10, de, de + 6, de + 12];
  return (
    <Stage f={f} mood="gore" cam={addShake(cam, shake(f, hit, 22, 18))} rings={{x: 1100, y: 460}} lights={[{x: 700, y: 400, r: 400, c: '#d8ecff', k: 0.5 + 0.8 * ramp(f, hit - 2, hit + 2) * (1 - ramp(f, hit + 4, hit + 20))}, {x: 1300, y: 600, r: 420, c: '#ff3a1a', k: 0.6}]}>
      <Ground y={990} col={R.ground} />
      <Elephant x={600} y={990} s={0.7} f={f} />
      <Mother i={6} x={600} y={700} f={f} s={0.62} aR={[mix(30, 160, ramp(f, st - 8, st)), mix(30, 0, ramp(f, st - 8, st))]} />
      <Bolt x={720} y={200} ang={0.55} len={760} f={f} k={ramp(f, hit - 2, hit + 1) * (1 - ramp(f, hit + 6, hit + 16))} seed={7} />
      <Demon x={1320} y={995} f={f} flip aR={[mix(150, 60, ramp(f, sw - 4, sw + 6)), 20]} bend={-10 * ramp(f, hit, hit + 6) * (1 - ramp(f, hit + 10, hit + 40))} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Drop key={i} p={[1300, 640]} q={[1000 + i * 150, 990]} t0={sp + i * 2} t1={la + i * 2} f={f} r={12} arc={200 + 40 * i} />)}
      <defs><clipPath id="c7above" clipPathUnits="userSpaceOnUse"><rect x={-2000} y={-2000} width={6000} height={2990} /></clipPath></defs>
      <g clipPath="url(#c7above)">
        {copies.map((t, i) => {
          const k = out(f, t - 10, t + 14);
          if (k <= 0) return null;
          const x = 900 + ((i * 260) % 1300) + (i > 4 ? -500 : 0), sc = 0.7 + 0.15 * hash(2, i, 1);
          return <g key={i}><Splat x={x} y={992} k={0.8} s={0.6} seed={120 + i} f={f} /><Demon x={x} y={995 + 640 * sc * (1 - k)} f={f + i * 9} s={sc} flip={i % 2 === 0} aR={[mix(24, 150, ramp(f, fu - 4, fu + 8)), 20]} /></g>;
        })}
      </g>
      <Ring x={1300} y={700} r={500} k={lin(f, bl - 2, bl + 26)} col="#ff6a3a" w={12} />
      <Particles f={f} col="#ff7a3a" n={24} o={0.55} speed={30} size={3} seed={73} />
    </Stage>
  );
}};

export const ACT_C: SceneDef[] = [C1, C2, C3, C4, C5, C6, C7];
