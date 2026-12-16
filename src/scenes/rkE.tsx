import React from 'react';
import {Stage} from '../kit/Stage';
import {Figure, C} from '../kit/chars';
import {Particles, Ground, Ring, Hills} from '../kit/props';
import {poly, circ, ell, ribbon, bez, P, rays} from '../kit/geo';
import {cue} from '../lib/time';
import {ramp, out, pop, mix, lin, sway, clamp, hash} from '../lib/anim';
import {SceneDef, ck, God} from './common';
import {Cup} from '../kit/yprops';
import {R, Demon, Goddess, Lion, Kali, Mother, Shumbha, Nishumbha, Spear} from '../kit/rkkit';
import {Horde, Splat, shake, addShake, Drop} from './rk';
import {Dust, Shock, BloodField} from './rkA';

const MX = (i: number) => 260 + i * 233;

// 121-125: the gods rejoice; the Mothers dance, drunk on his blood. Not grief. Not mercy. Drunk.
const E1: SceneDef = {a: 121, render: (f, s0, s1) => {
  const re = cue(121, 'rejoice'), mo = cue(122, 'mothers'), da = cue(122, 'dance'), dr = cue(122, 'drunk'), gr = cue(123, 'grief'), me = cue(124, 'mercy'), dk = cue(125, 'drunk');
  const dance = ramp(f, da - 6, da + 10);
  const cam = ck(f, [[s0, {z: 0.95, y: 420}], [mo, {z: 0.9, y: 560}], [gr, {z: 1.2, x: MX(2), y: 560}], [me, {z: 1.2, x: MX(4), y: 560}], [dk, {z: 1.45, x: 960, y: 520}], [s1, {z: 1.5, x: 960, y: 520}]]);
  return (
    <Stage f={f} mood="blood" cam={addShake(cam, shake(f, dk, 12, 14))} rings={{x: 960, y: 420}} lights={[{x: 960, y: 300, r: 600, c: '#ffd77a', k: 0.45}, {x: 960, y: 700, r: 520, c: '#ff3a1a', k: 0.6}]}>
      <BloodField y={990} f={f} k={1} />
      <g transform={`translate(0 ${mix(-520, -170, out(f, s0, re + 6))})`}>
        {[0, 1, 2, 3, 4].map((i) => <God key={i} i={i} x={360 + i * 300} y={560} f={f + i * 9} s={0.45} aL={[mix(20, 160, ramp(f, re - 4 + i * 2, re + 8 + i * 2)), 20]} aR={[mix(20, 160, ramp(f, re - 4 + i * 2, re + 8 + i * 2)), 20]} />)}
      </g>
      <Particles f={f} col="#ffd36b" n={30} o={0.7 * ramp(f, re - 4, re + 10)} up={false} speed={30} size={6} seed={101} kind="leaf" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const sw = dance * (14 * Math.sin(f / 6 + i * 1.3));
        return (
          <g key={i} transform={`rotate(${sw} ${MX(i)} 990) translate(0 ${-14 * dance * Math.abs(Math.sin(f / 5 + i))})`} opacity={0.35 * ramp(f, s0 + i * 2, s0 + 12 + i * 2) + 0.65 * out(f, mo - 10 + i * 2, mo + 6 + i * 2)}>
            <Mother i={i} x={MX(i)} y={990} f={f + i * 9} s={0.62} aL={[mix(30, 150 + 20 * Math.sin(f / 4 + i), dance), 40]} aR={[mix(30, 140 + 20 * Math.cos(f / 5 + i), dance), 30]} />
            <Cup x={MX(i) + 70} y={mix(990, 560, dance)} s={0.6} r={20 * Math.sin(f / 5 + i)} o={ramp(f, dr - 6, dr + 6)} />
          </g>
        );
      })}
      <Particles f={f} col="#ff7a3a" n={20} o={0.5} speed={30} size={3} seed={102} />
    </Stage>
  );
}};

// 126-129: remember the army of goddesses? Nishumbha is dead, Shumbha alone. He sneers: you only fight with the strength of others.
const E2: SceneDef = {a: 126, render: (f, s0, s1) => {
  const ar = cue(126, 'army'), ch = cue(127, 'chapters'), ni = cue(127, 'nishumbha'), de = cue(127, 'dead'), al = cue(127, 'alone'), sn = cue(128, 'sneers'), pr = cue(129, 'proud'), st = cue(129, 'strength'), ot = cue(129, 'others');
  const dead = ramp(f, de - 4, de + 16);
  const cam = ck(f, [[s0, {z: 0.9, x: 760}], [ni, {z: 1.0, x: 1300, y: 600}], [al, {z: 1.1, x: 1450, y: 520}], [sn, {z: 1.4, x: 1450, y: 440}], [st, {z: 0.9, x: 960, y: 540}], [s1, {z: 0.88, x: 960, y: 540}]]);
  return (
    <Stage f={f} mood="gore" cam={cam} rings={{x: 960, y: 440}} lights={[{x: 560, y: 440, r: 500, c: '#ffd77a', k: 0.5}, {x: 1450, y: 460, r: 360, c: '#a06aff', k: 0.4}]}>
      <Ground y={990} col={R.ground} />
      <Goddess x={560} y={990} f={f} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <Mother key={i} i={i} x={160 + (i % 4) * 150 + (i > 3 ? 70 : 0)} y={990 - (i > 3 ? 40 : 0)} f={f + i * 9} s={0.5} o={out(f, ar - 10 + i * 2, ar + 6 + i * 2)} halo={0.4 + 0.6 * ramp(f, ot - 4, ot + 8)} />)}
      <g transform={`rotate(${-80 * dead} 1250 990)`} opacity={1 - 0.3 * dead}><Nishumbha x={1200} y={990} f={f} flip /></g>
      {dead > 0.5 && <Splat x={1100} y={995} k={dead} s={0.9} seed={151} f={f} />}
      <Shumbha x={1480} y={990} f={f} flip aL={[mix(20, 80, ramp(f, st - 4, st + 8)), 0]} tilt={-6 * ramp(f, sn - 4, sn + 8)} />
      <Shock x={1480} y={420} f={f} t={sn} col="#c9a0ff" r={400} />
      <Particles f={f} col="#ff7a3a" n={20} o={0.5} speed={30} size={3} seed={103} />
    </Stage>
  );
}};

// 130-136: "I am alone in this world. Who else is there besides me? Look." The Mothers flow back into her. Her spear through his chest; the earth shakes.
const E3: SceneDef = {a: 130, render: (f, s0, s1) => {
  const an = cue(131, 'answers'), al = cue(132, 'alone'), wo = cue(132, 'world'), be = cue(133, 'besides'), lo = cue(134, 'look'), fl = cue(135, 'flows'), bo = cue(135, 'body'), on = cue(135, 'one');
  const sp = cue(136, 'spear'), ch = cue(136, 'chest'), sh = cue(136, 'shakes'), fa = cue(136, 'falls');
  const merge = (i: number) => ramp(f, fl - 10 + i * 4, bo + 6 + i * 3);
  const stab = out(f, sp - 6, sp + 4);
  const fall = ramp(f, fa - 4, fa + 20);
  const cam = ck(f, [[s0, {z: 1.0, x: 900}], [al, {z: 1.3, x: 700, y: 440}], [lo, {z: 0.95, x: 800, y: 540}], [on, {z: 1.2, x: 700, y: 460}], [sp, {z: 1.0, x: 960, y: 540}], [s1, {z: 0.95, x: 960, y: 560}]]);
  return (
    <Stage f={f} mood="gore" cam={addShake(cam, shake(f, sp, 16, 12), shake(f, sh, 26, 24))} rings={{x: 700, y: 440}} lights={[{x: 700, y: 420, r: 420 + 300 * ramp(f, fl, on), c: '#ffd77a', k: 0.5 + 0.6 * ramp(f, fl, on)}]}>
      <Ground y={990} col={R.ground} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const m = merge(i);
        const x0 = 160 + (i % 4) * 150 + (i > 3 ? 70 : 0) - 100, y0 = 990 - (i > 3 ? 40 : 0);
        return m < 0.99 ? <g key={i} opacity={1 - m * 0.8}><Mother i={i} x={mix(x0, 700, m)} y={mix(y0, 990, m)} f={f + i * 9} s={mix(0.5, 0.3, m)} /></g> : null;
      })}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const m = merge(i);
        return m > 0.02 && m < 0.98 ? <g key={'l' + i} style={{mixBlendMode: 'screen'}}><path d={circ(mix(200 + i * 80, 700, m), mix(700, 420, m), 20 * (1 - m))} fill="#ffd36b" filter="url(#glow)" /></g> : null;
      })}
      <Goddess x={700} y={990} f={f} big={1 + 0.08 * ramp(f, fl, on)} aR={[mix(150, 85, stab), 0]} holdR={<Spear s={1.6} />} />
      <Shock x={700} y={420} f={f} t={on} col="#ffd36b" r={900} n={4} />
      <g transform={`rotate(${80 * fall} 1420 990)`}><Shumbha x={1360} y={990} f={f} flip bend={-10 * stab} /></g>
      {stab > 0.5 && <Splat x={1360} y={995} k={out(f, ch, ch + 14)} s={0.9} seed={161} f={f} />}
      <Dust x={1450} y={990} k={ramp(f, sh - 2, sh + 30)} col="#5a3a30" n={70} r={800} seed={13} />
      <Particles f={f} col="#ffb43a" n={24} o={0.55} speed={30} size={3} seed={104} />
    </Stage>
  );
}};

// 137-141: back to the battlefield, copies of one demon. A war of thousands against thousands. It never was. He could make a thousand of himself. She only ever needed to be one.
const E4: SceneDef = {a: 137, render: (f, s0, s1) => {
  const ba = cue(137, 'battlefield'), co = cue(137, 'copies'), th = cue(138, 'thousands'), th2 = cue(138, 'thousands', 1), ne = cue(139, 'never'), ra = cue(140, 'raktabija'), hi = cue(140, 'himself'), ne2 = cue(141, 'needed'), one = cue(141, 'one');
  const goddessArmy = ramp(f, th2 - 6, th2 + 10) * (1 - ramp(f, ne - 4, ne + 16));
  const lonely = ramp(f, ne2 - 6, one + 10);
  const cam = ck(f, [[s0, {z: 0.8, y: 500}], [th, {z: 0.7, y: 500}], [ne, {z: 0.85, y: 520}], [hi, {z: 0.8, y: 520}], [one, {z: 1.15, x: 760, y: 480}], [s1, {z: 1.25, x: 760, y: 470}]]);
  return (
    <Stage f={f} mood="gore" cam={cam} rings={{x: 760, y: 440}} lights={[{x: 760, y: 420, r: 460, c: '#ffd77a', k: 0.4 + 0.5 * lonely}, {x: 1500, y: 560, r: 500, c: '#ff3a1a', k: 0.5}]}>
      <path d={circ(1400, 260, 150)} fill="#9a1d18" filter="url(#p1)" />
      <Hills y={780} amp={110} col="#3a1214" f={f} seed={2} />
      <Horde y={840} s={0.3} n={24} f={f} k={1} seed={171} col="#2a1e22" x0={1000} x1={3100} />
      <Horde y={920} s={0.45} n={16} f={f} k={ramp(f, s0, co + 10) * 0.6 + 0.4} seed={172} col="#30242a" x0={1050} x1={2800} />
      <BloodField y={990} f={f} k={0.8} />
      <Horde y={1030} s={0.6} n={8} f={f} k={ramp(f, hi - 10, hi + 10) * 0.5 + 0.5} seed={173} col={R.skinDk} x0={1100} x1={2400} raise={ramp(f, ra - 4, ra + 10)} />
      {/* the army of goddesses that was never an army */}
      {Array.from({length: 12}, (_, i) => {
        const k = goddessArmy * out(f, th2 - 6 + i, th2 + 10 + i);
        return k > 0.01 ? <g key={i} opacity={k}><Mother i={i % 7} x={mix(760, -200 + (i % 6) * 170, k)} y={990 - 60 * Math.floor(i / 6)} f={f + i * 7} s={0.5} /></g> : null;
      })}
      <Goddess x={760} y={990} f={f} big={1 + 0.1 * lonely} />
      <Lion x={980} y={995} s={0.62} f={f} roar={ramp(f, one - 4, one + 8)} />
      <Shock x={760} y={420} f={f} t={one} col="#ffd36b" r={1000} n={4} />
      <Particles f={f} col="#ffb43a" n={24} o={0.55} speed={30} size={3} seed={105} />
      <Particles f={f} col="#6a5a58" n={20} o={0.45} up={false} speed={20} size={4} seed={106} kind="leaf" />
    </Stage>
  );
}};

export const ACT_E: SceneDef[] = [E1, E2, E3, E4];
