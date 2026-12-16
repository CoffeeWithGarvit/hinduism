import React from 'react';
import {Stage} from '../kit/Stage';
import {Figure, C} from '../kit/chars';
import {Particles, Ground, Ring, Hills, Clouds, Bolt, World, Discus, Sword, Trident, Moon} from '../kit/props';
import {poly, circ, ell, ribbon, bez, P, rays, line} from '../kit/geo';
import {cue} from '../lib/time';
import {ramp, out, pop, mix, lin, sway, clamp, hash} from '../lib/anim';
import {SceneDef, ck, God, Shiva} from './common';
import {R, Demon, Goddess, Kali, Maw, Mother, Leaf, Spear, Axe, Vajra, mixC} from '../kit/rkkit';
import {Horde, Splat, shake, addShake, Drop} from './rk';
import {Dust, Shock, BloodField} from './rkA';

// 85-92: who gave him this power? Not the Devi Mahatmya; the Devi Bhagavata: Shiva. Heaven built this monster.
const D1: SceneDef = {a: 85, render: (f, s0, s1) => {
  const po = cue(85, 'power'), ma = cue(86, 'mahatmya'), sa = cue(86, 'say'), la = cue(87, 'later'), bh = cue(87, 'bhagavata'), li = cue(87, 'line');
  const sh = cue(88, 'shiva'), ca = cue(89, 'carried'), th = cue(89, 'threat'), ab = cue(90, 'about'), un = cue(91, 'unkillable'), si = cue(91, 'side'), bu = cue(92, 'built'), bl = cue(92, 'blessing');
  const leaves = 1 - ramp(f, sh - 6, sh + 6);
  const bless = ramp(f, sh - 2, sh + 14);
  const cam = ck(f, [[s0, {z: 1.0}], [bh, {z: 1.1, y: 480}], [sh, {z: 1.0, y: 520}], [ca, {z: 0.9, x: 900}], [un, {z: 1.0, x: 960}], [bu, {z: 1.2, y: 480}], [s1, {z: 1.3, y: 460}]]);
  return (
    <Stage f={f} mood="storm" cam={cam} rings={{x: 960, y: 440}} lights={[{x: 960, y: 380, r: 520, c: '#d8ecff', k: 0.5 + 0.4 * bless}]}>
      <Clouds f={f} y={760} col="#223a4b" n={10} r={180} />
      <Ground y={990} col="#1b2f3e" />
      <g opacity={leaves}>
        <Leaf x={mix(960, 600, ramp(f, la - 6, la + 10))} y={420} s={mix(1, 0.7, ramp(f, la - 6, la + 10))} o={out(f, s0, ma)} title="Devi Mahatmya" r={-3} />
        <path d={ribbon([[mix(260, 260, 1), 420], [mix(260, 940, ramp(f, sa - 4, sa + 8)), 420]], 8, 8)} fill={R.bloodHi} opacity={ramp(f, sa - 4, sa)} transform="translate(0 0)" />
        <Leaf x={1320} y={mix(-200, 560, out(f, la - 6, bh + 8))} s={0.75} title="Devi Bhagavata" r={3} />
        <g style={{mixBlendMode: 'screen'}} opacity={ramp(f, li - 4, li + 6)}><path d={ribbon([[1080, 600], [1560, 600]], 10, 10)} fill="#ffc85a" filter="url(#glow)" /></g>
      </g>
      {/* Shiva blesses the kneeling demon; later walks to deliver the threat, standing on the Goddess's side */}
      <g opacity={bless}>
        <Shiva x={mix(760, 600, ramp(f, ca - 4, ca + 20))} y={990} f={f} s={0.95} aR={[mix(30, 110, ramp(f, sh, sh + 10)) - 60 * ramp(f, ca, ca + 10), 30]} />
        <g style={{mixBlendMode: 'screen'}} opacity={ramp(f, sh, sh + 10) * (1 - ramp(f, ca, ca + 10))}><path d={ell(980, 520, 120, 40)} fill="#d8ecff" filter="url(#soft)" /></g>
        <Figure x={mix(1100, 1500, ramp(f, ca - 4, ca + 20))} y={990} f={f} s={0.85} pose={f < ca ? 'kneel' : 'stand'} skin={R.skin} cloth={R.cloth} cloth2={R.cloth2} head="horns" flip />
        <g opacity={ramp(f, un - 10, si)}><Goddess x={300} y={990} f={f} s={0.85} /></g>
      </g>
      {/* heaven built this monster: gold light outlines the demon */}
      <g style={{mixBlendMode: 'screen'}} opacity={ramp(f, bu - 4, bl + 6)} filter="url(#glow)"><path d={rays(1500, 600, 80, 600, 22, f / 200, 0.025)} fill="#ffd36b" /></g>
      <Shock x={1500} y={600} f={f} t={bl} col="#ffd36b" r={600} />
      <Particles f={f} col="#d8ecff" n={22} o={0.45} speed={25} size={3} seed={81} />
    </Stage>
  );
}};

// 93-98: heaven's weapons make more of him: discus, thousands, spear, sword, trident; every wound a fountain; the world covered; gods lose hope
const D2: SceneDef = {a: 93, render: (f, s0, s1) => {
  const we = cue(93, 'weapons'), di = cue(94, 'discus'), th = cue(95, 'thousands'), sp = cue(96, 'spear'), sw = cue(96, 'sword'), tr = cue(96, 'trident');
  const fo = cue(97, 'fountain'), ar = cue(97, 'army'), wo = cue(98, 'world'), co = cue(98, 'covered'), ho = cue(98, 'hope');
  const world = ramp(f, wo - 10, wo + 10);
  const weapons: [number, React.ReactNode, number][] = [[di, <Discus s={1.2} f={f} />, -1], [sp, <Spear s={1} />, 1], [sw, <Sword s={1.4} />, -1], [tr, <Trident s={1} />, 1]];
  const cam = ck(f, [[s0, {z: 1.0}], [th, {z: 0.85}], [fo, {z: 1.0, y: 560}], [wo, {z: 0.8, y: 480}], [s1, {z: 0.75, y: 480}]]);
  return (
    <Stage f={f} mood="gore" cam={addShake(cam, ...weapons.map(([t]) => shake(f, t + 8, 10, 10)))} rings={{x: 960, y: 440}} lights={[{x: 960, y: 500, r: 600, c: '#ff3a1a', k: 0.5}]}>
      <g opacity={1 - world}>
        <Ground y={990} col={R.ground} />
        <Horde y={880} s={0.36} n={24} f={f} k={ramp(f, th - 10, ar + 20)} seed={82} col="#2a1e22" />
        <Horde y={990} s={0.55} n={14} f={f} k={0.3 + 0.7 * ramp(f, di, ar)} seed={83} col={R.skinDk} />
        {/* the Mothers on the left keep throwing: a steady rain of weapons from the start */}
        {[0, 1, 2, 3].map((i) => <g key={'m' + i} opacity={ramp(f, s0 + i * 3, s0 + 14 + i * 3)}><Mother i={i} x={120 + i * 110} y={995} f={f + i * 7} s={0.5} aR={[100 + 40 * Math.sin(f / 6 + i * 1.7), 20]} /></g>)}
        {Array.from({length: 9}, (_, i) => {
          const u = ((f - s0) / 22 + i / 9) % 1;
          const y0 = 560 + (i % 3) * 60;
          return <path key={'r' + i} d={ribbon([[mix(380, 900, u) - 50, y0 + 60 * u], [mix(380, 900, u), y0 + 60 * u]], 3, 3) + poly([[mix(380, 900, u), y0 + 60 * u - 7], [mix(380, 900, u) + 18, y0 + 60 * u], [mix(380, 900, u), y0 + 60 * u + 7]])} fill="#d8cfc0" opacity={0.8 * (1 - u)} />;
        })}
        {Array.from({length: 9}, (_, i) => { const t = s0 + 11 + i * 22; return <Splat key={'h' + i} x={900 + 40 * Math.sin(i * 2.3)} y={640 + 50 * Math.cos(i * 1.7)} k={out(f, t, t + 8) * (1 - ramp(f, t + 10, t + 24))} s={0.35} seed={300 + i} f={f} />; })}
        <Demon x={960} y={995} f={f} s={0.95} bend={-5 * Math.sin(((f - s0) / 22) * Math.PI * 2)} />
        {weapons.map(([t, w, d], i) => {
          const u = lin(f, t - 10, t + 8);
          if (u <= 0 || u >= 1) return null;
          return <g key={i} transform={`translate(${960 + d * 1000 * (1 - u)} ${600 - 200 * Math.sin(Math.PI * u)}) rotate(${d * (i === 0 ? f * 10 : -90)})`}>{w}</g>;
        })}
        {/* fountains of blood, each becoming an army */}
        {[0, 1, 2, 3, 4].map((i) => {
          const k = ramp(f, fo - 6 + i * 3, fo + 10 + i * 3) * (1 - ramp(f, ar + 4, ar + 20));
          const x = 520 + i * 220;
          return k > 0.01 ? <path key={i} d={ribbon(bez([x, 990], [x, 800], [x + 30, 700], [x + 60 * Math.sin(f / 5 + i), 600], 12), 30 * k, 6)} fill={R.bloodHi} filter="url(#p0)" /> : null;
        })}
      </g>
      {/* the whole world covered with him */}
      <g opacity={world}>
        <World x={960} y={520} r={340} f={f} col="#3a2a2a" />
        {Array.from({length: 46}, (_, i) => {
          const a = (i / 46) * Math.PI * 2 + f / 300, k = out(f, co - 10 + (i % 12) * 2, co + 10 + (i % 12) * 2);
          return k > 0 ? <g key={i} transform={`rotate(${(a * 180) / Math.PI + 90} 960 520)`}><Demon x={960} y={520 - 336} f={f + i} s={0.16 * k} /></g> : null;
        })}
        {[0, 1, 2].map((i) => <God key={i} i={i} x={260 + i * 1400 / 2} y={1080} f={f} s={0.5} bend={mix(0, 30, ramp(f, ho - 6, ho + 10))} o={ramp(f, co, ho)} />)}
      </g>
      <Particles f={f} col="#ff7a3a" n={24} o={0.5} speed={30} size={3} seed={84} />
    </Stage>
  );
}};

// 99-101: how do you kill something every wound makes stronger? You don't wound it. You empty it.
const D3: SceneDef = {a: 99, render: (f, s0, s1) => {
  const ki = cue(99, 'kill'), st = cue(99, 'stronger'), wo = cue(100, 'wound'), em = cue(101, 'empty');
  const level = 1 - ramp(f, em - 4, em + 40);
  const crossed = ramp(f, wo - 4, wo + 8);
  return (
    <Stage f={f} mood="dark" cam={ck(f, [[s0, {z: 1.0}], [em, {z: 1.15, y: 560}], [s1, {z: 1.2, y: 580}]])} rings={{x: 960, y: 480}} lights={[{x: 960, y: 500, r: 460, c: '#ff3a1a', k: 0.5}]}>
      <Ground y={990} col="#17141f" />
      {/* the demon as a vessel of blood */}
      <defs><clipPath id="d3body" clipPathUnits="userSpaceOnUse"><rect x={0} y={mix(990, 440, level)} width={1920} height={1080} /></clipPath></defs>
      <g opacity={0.5}><Demon x={960} y={995} f={f} s={1} /></g>
      <g clipPath="url(#d3body)"><Figure x={960} y={995} f={f} s={1} skin={R.bloodHi} cloth={R.blood} cloth2={R.bloodHi} head="horns" aR={[24, 30]} /></g>
      {[[-1, ki], [1, st]].map(([d, t], i) => <g key={i} opacity={ramp(f, (t as number) - 4, (t as number) + 6) * (1 - crossed)} transform={`translate(${960 + (d as number) * 260} 600) rotate(${(d as number) * 30})`}><Sword s={1.2} /></g>)}
      <g opacity={crossed * (1 - ramp(f, em - 6, em + 4))} filter="url(#glow)"><path d={ribbon([[700, 360], [1220, 860]], 14, 14) + ribbon([[1220, 360], [700, 860]], 14, 14)} fill="#ff4a2a" /></g>
      {/* draining from the feet */}
      {Array.from({length: 10}, (_, i) => <Drop key={i} p={[940 + (i % 3) * 20, 990]} q={[940 + (i % 3) * 20, 1080]} t0={em + i * 4} t1={em + 10 + i * 4} f={f} r={10} arc={0} />)}
      <Particles f={f} col="#ff5a2a" n={18} o={0.45} speed={25} size={3} seed={85} />
    </Stage>
  );
}};

// 102-106: the Goddess laughs: "Chamunda, open your mouth wide. Catch the blood, swallow every demon born from it. Roam and eat. Drained, he will die."
const D4: SceneDef = {a: 102, render: (f, s0, s1) => {
  const la = cue(102, 'laughs'), ch = cue(103, 'chamunda'), op = cue(103, 'open'), wi = cue(103, 'wide'), ca = cue(104, 'catch'), sw = cue(104, 'swallow'), ro = cue(105, 'roam'), ea = cue(105, 'eat'), dr = cue(106, 'drained'), di = cue(106, 'die');
  const open = ramp(f, op - 4, wi + 8);
  const phase = f < ro - 6 ? 0 : 1;
  const cam = ck(f, [[s0, {z: 1.4, x: 700, y: 440}], [ch, {z: 1.1, x: 1000, y: 500}], [op, {z: 2.0, x: 1250, y: 430}], [wi + 10, {z: 2.4, x: 1250, y: 440}], [ca, {z: 1.0, x: 960, y: 540}], [ro, {z: 0.85, x: 960, y: 540}], [dr, {z: 1.1, x: 1300, y: 540}], [s1, {z: 1.2, x: 1300, y: 540}]]);
  return (
    <Stage f={f} mood="gore" cam={addShake(cam, shake(f, la, 10, 12), shake(f, wi, 14, 14))} rings={{x: 960, y: 460}} lights={[{x: 700, y: 420, r: 420, c: '#ffd77a', k: 0.6}, {x: 1250, y: 440, r: 360, c: '#ff2a1a', k: 0.3 + 0.6 * open}]}>
      <Ground y={990} col={R.ground} />
      <Horde y={900} s={0.38} n={18} f={f} k={ramp(f, sw - 10, sw + 10) * (1 - ramp(f, ea, di))} seed={86} col="#2a1e22" />
      <Goddess x={700} y={990} f={f} aR={[mix(150, 90, ramp(f, ch - 4, ch + 8)), 10]} />
      <Shock x={700} y={440} f={f} t={la} col="#ffd36b" r={600} />
      <Kali x={phase ? mix(1250, 1550, ramp(f, ro, di)) : 1250} y={990} f={f} parts={1} mouth={mix(0.3, 1.6, open)} flip={phase === 1} aR={[mix(150, 60, ramp(f, ro, ro + 10)), 20]} />
      {/* blood drawn into her mouth */}
      {Array.from({length: 12}, (_, i) => {
        const u = ((f - ca) / 28 + i / 12) % 1;
        if (f < ca || f > ea + 20) return null;
        return <path key={i} d={circ(mix(400 + i * 90, 1250, u), mix(900, 990 - 1.05 * 535 + 20, u) - 140 * Math.sin(Math.PI * u), 9)} fill={R.bloodHi} />;
      })}
      <Ring x={1300} y={500} r={500} k={lin(f, di - 2, di + 26)} col="#ff6a3a" w={14} />
      <Particles f={f} col="#ff7a3a" n={22} o={0.5} speed={30} size={3} seed={87} />
    </Stage>
  );
}};

// 107-110: spear into Raktabija, Kali's mouth under the wound; his mace can't hurt her; Chamunda drinks; new demons born in her mouth, chewed
const D5: SceneDef = {a: 107, render: (f, s0, s1) => {
  const dv = cue(107, 'drives'), sp = cue(107, 'spear'), mo = cue(107, 'mouth'), wo = cue(107, 'wound'), sw = cue(108, 'swings'), fe = cue(108, 'feel');
  const po = cue(109, 'pours'), dr = cue(109, 'drinks'), bo = cue(110, 'born'), in_ = cue(110, 'inside'), ch = cue(110, 'chews'), st = cue(110, 'stand');
  const stab = out(f, sp - 6, sp + 4);
  const maw = ramp(f, po - 6, po + 6);
  const cam = ck(f, [[s0, {z: 1.0, x: 960}], [sp, {z: 1.15, x: 1060, y: 520}], [sw, {z: 1.0, x: 900, y: 520}], [fe, {z: 1.05, x: 860, y: 500}], [po, {z: 1.0, x: 960, y: 540}], [s1, {z: 1.05, x: 960, y: 540}]]);
  return (
    <Stage f={f} mood="gore" cam={addShake(cam, shake(f, sp, 20, 16), shake(f, sw + 8, 12, 12))} rings={{x: 960, y: 460}} lights={[{x: 700, y: 420, r: 420, c: '#ffd77a', k: 0.5}, {x: 1200, y: 620, r: 380, c: '#ff2a1a', k: 0.6}]}>
      <Ground y={990} col={R.ground} />
      {maw < 0.98 && (
        <g opacity={1 - maw}>
          <Goddess x={640} y={990} f={f} aR={[mix(150, 85, stab), 0]} holdR={<Spear s={1.4} />} />
          <Demon x={1200} y={995} f={f} flip aR={[mix(150, 70, ramp(f, sw - 4, sw + 8)), 20]} bend={-8 * stab} />
          <Kali x={1290} y={990 + 340} f={f} s={0.85} parts={1} mouth={1.6} o={ramp(f, mo - 8, mo + 4)} />
          {f > sw + 6 && f < sw + 20 && <g style={{mixBlendMode: 'screen'}}><Ring x={700} y={420} r={200} k={lin(f, sw + 6, sw + 20)} col="#fff0c0" /></g>}
          {[0, 1, 2, 3].map((i) => <Drop key={i} p={[1200, 640]} q={[1290, 990 + 340 - 1.05 * 0.85 * 535 + 30]} t0={wo + i * 4} t1={wo + 12 + i * 4} f={f} r={12} arc={40} />)}
        </g>
      )}
      {maw > 0.02 && (
        <g opacity={maw}>
          <Maw x={960} y={560} open={0.75 + 0.25 * Math.abs(Math.sin(f / 3.4)) * ramp(f, ch - 6, ch)} f={f} s={1.3}>
            <path d={circ(960, 560, 400)} fill="#3a0608" />
            {/* blood pouring in from above */}
            <path d={ribbon([[960, 0], [960 + 20 * Math.sin(f / 5), 560]], 40, 26)} fill={R.bloodHi} opacity={ramp(f, po, dr)} />
            {/* tiny demons born inside, crushed */}
            {[0, 1, 2, 3].map((i) => {
              const k = out(f, bo - 6 + i * 6, bo + 8 + i * 6) * (1 - ramp(f, ch + i * 4, ch + 8 + i * 4));
              return k > 0.02 ? <Demon key={i} x={760 + i * 130} y={720} f={f + i * 9} s={0.3 * k} /> : null;
            })}
          </Maw>
        </g>
      )}
      <Particles f={f} col="#ff7a3a" n={22} o={0.5} speed={30} size={3} seed={88} />
    </Stage>
  );
}};

// 111-116: Spear. Thunderbolt. Arrows. Swords. Wound after wound, not one drop reaches the earth. The field is soaked, nothing rises.
const D6: SceneDef = {a: 111, render: (f, s0, s1) => {
  const sp = cue(111, 'spear'), th = cue(112, 'thunderbolt'), ar = cue(113, 'arrows'), sw = cue(114, 'swords'), wo = cue(115, 'wound'), dr = cue(115, 'drop'), ea = cue(115, 'earth');
  const fi = cue(116, 'field'), so = cue(116, 'soaked'), no = cue(116, 'nothing'), ri = cue(116, 'rises');
  const strikes = [sp, th, ar, sw];
  const wide = ramp(f, fi - 6, fi + 10);
  const cam = ck(f, [[s0, {z: 1.4, x: 1100, y: 520}], [sw + 10, {z: 1.3, x: 1100, y: 540}], [wo, {z: 1.05, x: 1000, y: 540}], [fi, {z: 0.8, x: 960, y: 520}], [s1, {z: 0.75, x: 960, y: 520}]]);
  return (
    <Stage f={f} mood="gore" cam={addShake(cam, ...strikes.map((t) => shake(f, t + 2, 16, 12)))} rings={{x: 1100, y: 460}} lights={[{x: 1100, y: 560, r: 500, c: '#ff2a1a', k: 0.6}, {x: 1100, y: 400, r: 400, c: '#fff0c0', k: Math.max(...strikes.map((t) => ramp(f, t, t + 2) * (1 - ramp(f, t + 4, t + 14))))}]}>
      <BloodField y={990} f={f} k={0.4 + 0.6 * ramp(f, so - 6, so + 10)} />
      <Demon x={1100} y={995} f={f} flip bend={-6 * Math.sin(f / 3) * ramp(f, sp, wo)} />
      <Kali x={1190} y={990 + 340} f={f} s={0.85} parts={1} mouth={1.6} o={1 - wide} />
      {/* the four strikes */}
      {f >= sp && f < sp + 16 && <g transform={`translate(${mix(400, 1060, out(f, sp, sp + 6))} 600) rotate(90)`}><Spear s={1.4} /></g>}
      <Bolt x={1100} y={0} ang={Math.PI / 2} len={620} f={f} k={ramp(f, th, th + 2) * (1 - ramp(f, th + 6, th + 14))} seed={9} />
      {Array.from({length: 8}, (_, i) => { const u = lin(f, ar + i, ar + 8 + i); return u > 0 && u < 1 ? <path key={i} d={ribbon([[mix(200, 1080, u) - 60, 420 + i * 40], [mix(200, 1080, u), 420 + i * 40]], 4, 4) + poly([[mix(200, 1080, u), 412 + i * 40], [mix(200, 1080, u) + 22, 420 + i * 40], [mix(200, 1080, u), 428 + i * 40]])} fill="#d8cfc0" /> : null; })}
      {f >= sw && f < sw + 14 && <g style={{mixBlendMode: 'screen'}} opacity={1 - ramp(f, sw + 4, sw + 14)} filter="url(#glow)"><path d={ribbon(bez([900, 300], [1100, 450], [1160, 650], [1080, 880], 24, out(f, sw, sw + 4)), 4, 26) + ribbon(bez([1300, 300], [1100, 450], [1040, 650], [1120, 880], 24, out(f, sw + 3, sw + 7)), 4, 26)} fill="#fff0c0" /></g>}
      {/* every drop falls into her mouth */}
      {Array.from({length: 10}, (_, i) => <Drop key={i} p={[1100, 660]} q={[1190, 990 + 340 - 1.05 * 0.85 * 535 + 30]} t0={sp + i * 7} t1={sp + 10 + i * 7} f={f} r={11} arc={40} />)}
      {/* nothing rises: empty pools, still */}
      {wide > 0.01 && [0, 1, 2, 3, 4, 5].map((i) => <Splat key={i} x={300 + i * 280} y={1000} k={wide} s={0.8} seed={140 + i} f={0} />)}
      <Particles f={f} col="#ff7a3a" n={22} o={0.5} speed={30} size={3} seed={89} />
    </Stage>
  );
}};

// 117-120: the demon grows pale, empty, and falls. Not cut down. Drained. The axe, and Chamunda eats the pieces.
const D7: SceneDef = {a: 117, render: (f, s0, s1) => {
  const th = cue(117, 'thousand'), pa = cue(117, 'pale'), em = cue(117, 'empty'), fa = cue(117, 'falls'), cu = cue(118, 'cut'), dr = cue(119, 'drained');
  const bh = cue(120, 'bhagavata'), ha = cue(120, 'hacks'), ax = cue(120, 'axe'), ea = cue(120, 'eats'), pi = cue(120, 'pieces');
  const pale = ramp(f, pa - 4, em + 10);
  const fall = ramp(f, fa - 2, fa + 22);
  const hack = ramp(f, ha - 4, ax + 6);
  const cam = ck(f, [[s0, {z: 1.0}], [fa, {z: 1.1, y: 600}], [dr, {z: 1.3, y: 760}], [ha, {z: 1.0, y: 560}], [s1, {z: 1.05, y: 600}]]);
  const skin = mixC(R.skin, '#c8bcb4', pale);
  return (
    <Stage f={f} mood="gore" cam={addShake(cam, shake(f, fa + 20, 18, 16), shake(f, ax, 16, 12))} rings={{x: 960, y: 480}} lights={[{x: 960, y: 560, r: 520, c: '#ff3a1a', k: 0.5}]}>
      <BloodField y={990} f={f} k={0.8} />
      {/* the copies behind him crumble */}
      <g opacity={1 - ramp(f, th, pa + 10)}><Horde y={990} s={0.5} n={12} f={f} k={1} seed={91} col="#2a1e22" /></g>
      <Dust x={960} y={800} k={ramp(f, th + 4, pa + 20)} col="#5a4a48" n={80} r={900} seed={11} />
      <g transform={`rotate(${-82 * fall} 1010 995)`} opacity={1 - ramp(f, ax + 2, ax + 10)}>
        <Figure x={960} y={995} f={f} s={1} skin={skin} cloth={R.cloth} cloth2={R.cloth2} head="horns" collar aR={[mix(24, 120, fall), 30]} />
      </g>
      {/* hacked apart: pieces, then eaten */}
      {ax > 0 && f > ax && [0, 1, 2, 3, 4].map((i) => {
        const k = 1 - ramp(f, ea + i * 4, ea + 14 + i * 4);
        return k > 0.01 ? <path key={i} d={poly([[0, 0], [90, 10], [80, 60], [-10, 50]])} transform={`translate(${620 + i * 140 + 20 * Math.sin(i)} ${960 - 20 * (i % 2)}) rotate(${i * 37})`} fill={skin} opacity={k} filter="url(#p1)" /> : null;
      })}
      <g opacity={ramp(f, bh - 6, bh + 6)}>
        <Goddess x={360} y={990} f={f} s={0.85} aR={[mix(160, 70, hack), 10]} holdR={<Axe s={1.3} />} />
        <Kali x={1550} y={990} f={f} s={0.85} parts={1} mouth={0.6 + 0.4 * Math.abs(Math.sin(f / 3)) * ramp(f, ea - 4, ea)} flip />
      </g>
      <Particles f={f} col="#8a7a70" n={24} o={0.5} speed={20} size={4} seed={92} />
    </Stage>
  );
}};

export const ACT_D: SceneDef[] = [D1, D2, D3, D4, D5, D6, D7];
