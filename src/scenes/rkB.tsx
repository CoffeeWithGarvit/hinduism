import React from 'react';
import {Stage} from '../kit/Stage';
import {Figure, C, Elephant, Horse} from '../kit/chars';
import {Particles, Ground, Ring, Hills, Clouds, Flame, Palace, World, Discus, Sword} from '../kit/props';
import {Ashes} from '../kit/yprops';
import {poly, circ, ell, ribbon, bez, P, rays} from '../kit/geo';
import {cue} from '../lib/time';
import {ramp, out, pop, mix, lin, sway, clamp, hash} from '../lib/anim';
import {SceneDef, ck, God, Indra, Parvati, Stream} from './common';
import {R, Demon, Goddess, Lion, Kali, Maw, Mother, Soldier, Shumbha, Nishumbha, General, Chariot, Spear, skull, skullHoles, mixC} from '../kit/rkkit';
import {Horde, Splat, shake, addShake, Drop} from './rk';
import {Dust, Shock} from './rkA';

// 17-18: two demon brothers stole the three worlds, sit in Indra's seat, eat the offerings
const B1: SceneDef = {a: 17, render: (f, s0, s1) => {
  const tw = cue(17, 'two'), sh = cue(17, 'shumbha'), ni = cue(17, 'nishumbha'), st = cue(17, 'stolen'), th = cue(17, 'three'), si = cue(18, 'sit'), in_ = cue(18, 'indra'), ea = cue(18, 'eat'), of = cue(18, 'offerings'), go = cue(18, 'gods');
  const grab = ramp(f, st - 4, st + 16);
  const cam = ck(f, [[s0, {z: 0.9, y: 470}], [th + 10, {z: 0.95, y: 480}], [si, {z: 1.05, y: 560}], [ea, {z: 1.15, y: 560}], [s1, {z: 1.2, x: 1000, y: 560}]]);
  return (
    <Stage f={f} mood="heaven" cam={cam} rings={{x: 960, y: 460}} lights={[{x: 960, y: 420, r: 560, c: '#c9a0ff', k: 0.55}, {x: 960, y: 900, r: 240, c: '#ff8a2a', k: 0.6 * ramp(f, ea - 6, ea + 6)}]}>
      <Palace x={960} y={990} s={1.1} o={0.85} />
      <path d={poly([[760, 990], [760, 640], [1160, 640], [1160, 990]])} fill="#704e25" filter="url(#p1)" opacity={ramp(f, si - 8, si + 8)} />
      <Ground y={990} col="#4e351a" />
      {/* three worlds pulled into their hands */}
      {[0, 1, 2].map((i) => {
        const k = out(f, th - 6 + i * 4, th + 10 + i * 4);
        const tx = i < 2 ? 640 : 1300, ty = 520;
        return <World key={i} x={mix(560 + i * 400, tx + i * 20, grab)} y={mix(240, ty, grab)} r={mix(110, 46, grab)} f={f} o={k} col={['#3d7a8a', '#7a5a3a', '#4a3a6a'][i]} />;
      })}
      <Shumbha x={mix(640, 860, ramp(f, si - 8, si + 10))} y={990} f={f} o={out(f, tw - 6, sh + 8)} aL={[mix(70, 120, grab), 30]} />
      <Nishumbha x={mix(1300, 1080, ramp(f, si - 8, si + 10))} y={990} f={f + 20} flip o={out(f, ni - 6, ni + 8)} aL={[mix(70, 120, grab), 30]} />
      {/* Indra's crown left on the empty seat */}
      <g opacity={ramp(f, in_ - 6, in_ + 6)} transform={`translate(960 ${600 + 6 * Math.sin(f / 9)})`} filter="url(#p1)">
        <path d={poly([[-50, 0], [-56, -30], [-40, -50], [-24, -80], [0, -130], [24, -80], [40, -50], [56, -30], [50, 0]])} fill={C.gold} />
      </g>
      {/* offerings fly from the fire into their mouths */}
      <Flame x={960} y={990} w={80} h={160 * ramp(f, ea - 10, ea + 4)} f={f} seed={8} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const u = ((f - of + i * 9) % 54) / 54;
        if (f < of) return null;
        const tx = i % 2 ? 1080 : 860;
        return <path key={i} d={circ(mix(960, tx, u), mix(900, 470, u) - 120 * Math.sin(Math.PI * u), 12)} fill="#ffd36b" opacity={1 - u} />;
      })}
      {/* the gods, cast out, leave at the edges */}
      {[0, 1, 2].map((i) => <God key={i} i={i} x={mix(200 + i * 110, -200 + i * 110, ramp(f, go - 4, go + 30))} y={990} f={f + i * 7} o={0.7 * ramp(f, of - 10, go)} />)}
      <Particles f={f} col="#ffd77a" n={18} o={0.5} speed={25} size={3} seed={31} />
    </Stage>
  );
}};

// 19: the gods pray, and from Parvati's body steps a radiant goddess, Ambika
const B2: SceneDef = {a: 19, render: (f, s0, s1) => {
  const pr = cue(19, 'pray'), pa = cue(19, 'parvati'), st = cue(19, 'steps'), ra = cue(19, 'radiant'), am = cue(19, 'ambika');
  const step = out(f, st - 6, ra + 10);
  const cam = ck(f, [[s0, {z: 0.95, y: 560}], [pa, {z: 1.05, x: 900, y: 520}], [ra, {z: 1.2, x: 1060, y: 480}], [s1, {z: 1.3, x: 1080, y: 470}]]);
  return (
    <Stage f={f} mood="storm" cam={cam} rings={{x: 1060, y: 440}} lights={[{x: 1060, y: 420, r: 300 + 300 * step, c: '#ffd77a', k: 0.3 + 0.8 * step}]}>
      <Clouds f={f} y={760} col="#223a4b" n={10} r={180} />
      <Ground y={990} col="#1b2f3e" />
      {[0, 1, 2, 3, 4].map((i) => <God key={i} i={i} x={180 + i * 130} y={990} f={f + i * 9} pose="kneel" aL={[mix(20, 150, ramp(f, pr - 6 + i * 2, pr + 8 + i * 2)), 30]} aR={[mix(20, 150, ramp(f, pr - 6 + i * 2, pr + 8 + i * 2)), 30]} />)}
      <Parvati x={900} y={990} f={f} o={out(f, pa - 8, pa + 8)} />
      <g opacity={step}><Goddess x={mix(900, 1100, step)} y={990} f={f} big={mix(0.8, 1, step)} /></g>
      <Shock x={1100} y={440} f={f} t={ra} col="#ffd36b" r={800} n={4} />
      <g style={{mixBlendMode: 'screen'}} opacity={0.5 * ramp(f, am - 4, am + 10)}><path d={rays(1100, 440, 200, 900, 24, f / 200, 0.03)} fill="#ffe6a8" /></g>
      <Particles f={f} col="#ffe6a8" n={24} o={0.6} speed={30} size={3} seed={32} />
    </Stage>
  );
}};

// 20-22: Shumbha wants her; she vows: whoever beats me in battle will be my husband
const B3: SceneDef = {a: 20, render: (f, s0, s1) => {
  const wa = cue(20, 'wants'), pl = cue(20, 'palace'), vo = cue(21, 'vow'), wh = cue(22, 'whoever'), be = cue(22, 'beats'), ba = cue(22, 'battle'), hu = cue(22, 'husband');
  const reach = ramp(f, wa - 4, wa + 14) * (1 - ramp(f, vo - 6, vo + 6));
  const cam = ck(f, [[s0, {z: 1.0, x: 760, y: 540}], [pl, {z: 1.05, x: 800, y: 540}], [vo, {z: 1.15, x: 1200, y: 500}], [ba, {z: 1.0, x: 960, y: 540}], [s1, {z: 0.95, x: 960, y: 540}]]);
  return (
    <Stage f={f} mood="gore" cam={addShake(cam, shake(f, ba, 10, 14))} rings={{x: 960, y: 460}} lights={[{x: 1300, y: 420, r: 420, c: '#ffd77a', k: 0.6}, {x: 600, y: 460, r: 380, c: '#a06aff', k: 0.4}]}>
      <Palace x={520} y={990} s={0.8} o={0.6 * ramp(f, pl - 10, pl + 6) + 0.2} />
      <Ground y={990} col={R.ground} />
      <Shumbha x={600} y={990} f={f} aL={[mix(20, 85, reach), mix(10, 0, reach)]} />
      {/* a golden chain reaching for her, snapping on 'vow' */}
      <path d={ribbon([[720, 560], [mix(720, 1180, reach), 560 + 20 * Math.sin(f / 6)]], 10, 6)} fill={C.gold} opacity={reach} strokeDasharray="20 10" />
      <Goddess x={1300} y={990} f={f} sw={ramp(f, be - 6, be + 6)} />
      <Lion x={1530} y={995} s={0.6} f={f} flip roar={ramp(f, ba - 4, ba + 8)} />
      {/* the vow: her sword planted in the ground, a ring of fire */}
      <g opacity={ramp(f, wh - 6, wh + 8)}>
        <g transform={`translate(960 ${mix(400, 990, out(f, be - 6, be + 4))}) rotate(180)`}><Sword s={1.6} /></g>
        <Splat x={960} y={995} k={out(f, be + 2, be + 12)} s={0.5} seed={81} f={f} />
      </g>
      <g style={{mixBlendMode: 'screen'}} opacity={ramp(f, hu - 6, hu + 8)}><path d={ell(960, 990, 260 * ramp(f, hu - 6, hu + 20), 40)} fill="none" stroke="#ffc85a" strokeWidth={10} filter="url(#glow)" /></g>
      <Particles f={f} col="#ff7a3a" n={18} o={0.5} speed={30} size={3} seed={33} />
    </Stage>
  );
}};

// 23-24: his first general tries to drag her by the hair; "hum" and he is ash
const B4: SceneDef = {a: 23, render: (f, s0, s1) => {
  const ge = cue(23, 'general'), dr = cue(23, 'drag'), ha = cue(23, 'hair'), so = cue(24, 'single'), hm = cue(24, 'hum'), as = cue(24, 'ash');
  const run = ramp(f, ge - 6, ha + 6);
  const ash = ramp(f, hm + 2, as + 14);
  const cam = ck(f, [[s0, {z: 1.0, x: 900}], [ha, {z: 1.15, x: 1100, y: 500}], [hm, {z: 1.3, x: 1150, y: 470}], [s1, {z: 1.1, x: 1100, y: 520}]]);
  return (
    <Stage f={f} mood="gore" cam={addShake(cam, shake(f, hm, 18, 18))} rings={{x: 1300, y: 440}} lights={[{x: 1300, y: 420, r: 460, c: '#ffd77a', k: 0.6 + 0.8 * ramp(f, hm - 2, hm + 3) * (1 - ramp(f, hm + 6, hm + 30))}]}>
      <Ground y={990} col={R.ground} />
      <Horde y={990} s={0.45} n={8} f={f} k={1} seed={51} col="#2a1e22" x0={-300} x1={500} />
      <g opacity={1 - ash}>
        <General x={mix(300, 1080, run)} y={990} f={f} i={0} aR={[mix(30, 100, ramp(f, dr - 6, ha)), 10]} bend={8 * run} />
      </g>
      <Dust x={1080} y={700} k={ash} col="#8a7a70" n={90} r={500} seed={9} />
      <Goddess x={1320} y={990} f={f} />
      <Shock x={1320} y={440} f={f} t={hm} col="#fff0c0" r={1100} n={4} />
      <Particles f={f} col="#ffb43a" n={18} o={0.5} speed={30} size={3} seed={34} />
    </Stage>
  );
}};

// 25-26: somewhere in Shumbha's army stands a demon called Raktabija. "blood seed". Remember it.
const B5: SceneDef = {a: 25, render: (f, s0, s1) => {
  const ar = cue(25, 'army'), st = cue(25, 'stands'), ra = cue(25, 'raktabija'), me = cue(26, 'means'), bl = cue(26, 'blood'), se = cue(26, 'seed'), re = cue(26, 'remember');
  const cam = ck(f, [[s0, {z: 0.8, y: 520}], [st, {z: 0.9, y: 540}], [ra, {z: 1.3, y: 520}], [se, {z: 1.6, x: 1000, y: 820}], [re, {z: 1.3, y: 560}], [s1, {z: 1.4, y: 540}]]);
  const spot = ramp(f, st - 6, ra + 4);
  const sprout = out(f, se - 2, se + 20);
  return (
    <Stage f={f} mood="gore" cam={cam} rings={{x: 960, y: 480}} lights={[{x: 960, y: 520, r: 360, c: '#ff3a1a', k: 0.3 + 0.8 * spot}]}>
      <Horde y={850} s={0.32} n={24} f={f} k={1} seed={52} col="#2a1e22" />
      <Horde y={920} s={0.45} n={14} f={f} k={1} seed={53} col="#30242a" />
      <Ground y={990} col={R.ground} />
      <g opacity={1 - 0.6 * spot}><Horde y={1010} s={0.62} n={8} f={f} k={1} seed={54} col={R.skinDk} /></g>
      <Demon x={960} y={995} f={f} s={0.9} />
      {/* the name made literal: a drop of blood falls and sprouts */}
      <Drop p={[1060, 640]} q={[1040, 990]} t0={bl - 14} t1={bl + 4} f={f} r={14} arc={0} />
      <g opacity={ramp(f, bl + 2, bl + 8)} filter="url(#p0)">
        <path d={ell(1040, 990, 30, 8)} fill={R.blood} />
        <path d={ribbon(bez([1040, 990], [1040, 960], [1030, 940], [1040, 990 - 90 * sprout], 10), 10, 4)} fill="#5a2a24" />
        {sprout > 0.5 && <path d={ell(1020, 990 - 80 * sprout, 22 * sprout, 10) + ell(1062, 990 - 70 * sprout, 22 * sprout, 10)} fill={R.bloodHi} />}
      </g>
      <Ring x={960} y={700} r={360} k={lin(f, re - 2, re + 26)} col="#ff6a3a" w={12} />
      <Ring x={960} y={700} r={360} k={lin(f, re + 8, re + 34)} col="#ff6a3a" w={12} />
      <Particles f={f} col="#ff7a3a" n={20} o={0.5} speed={30} size={3} seed={35} />
    </Stage>
  );
}};

// 27: Shumbha sends Chanda and Munda with an army
const B6: SceneDef = {a: 27, render: (f, s0, s1) => {
  const se = cue(27, 'sends'), ch = cue(27, 'chanda'), mu = cue(27, 'munda'), ar = cue(27, 'army');
  const cam = ck(f, [[s0, {z: 1.0, x: 700}], [mu, {z: 1.05, x: 960}], [s1, {z: 0.9, x: 1160}]]);
  const march = (f - s0) * 3;
  return (
    <Stage f={f} mood="gore" cam={cam} rings={{x: 960, y: 460}} lights={[{x: 960, y: 480, r: 520, c: '#ff4a1a', k: 0.5}]}>
      <Hills y={820} amp={90} col="#3a1214" f={f} seed={7} />
      <Horde y={880} s={0.38} n={22} f={f} k={ramp(f, ar - 20, ar + 10) * 0.7 + 0.3} seed={55} col="#2a1e22" x0={-400 + march * 0.3} x1={2200 + march * 0.3} />
      <Ground y={990} col={R.ground} />
      <Chariot x={300 + march * 0.6} y={990} s={0.8} f={f} />
      <Horse x={560 + march * 0.6} y={990} s={0.7} f={f} col="#5a4a40" />
      <General x={760 + march * 0.4} y={990} f={f} i={1} o={out(f, ch - 8, ch + 6)} />
      <General x={1160 + march * 0.4} y={990} f={f + 13} i={2} o={out(f, mu - 8, mu + 6)} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${200 + i * 600 + march * 0.5} 600)`} opacity={ramp(f, ar - 6, ar + 8)} filter="url(#p1)"><path d={ribbon([[0, 0], [0, 390]], 8, 8)} fill="#3a2a22" /><path d={poly([[0, 0], [140, 20 + 10 * Math.sin(f / 5 + i)], [130, 60], [0, 80]])} fill={R.cloth2} /></g>)}
      <Particles f={f} col="#8a7a70" n={30} o={0.5} speed={30} size={5} seed={36} />
    </Stage>
  );
}};

// 28: what does anger look like when it gets a body?
const B7: SceneDef = {a: 28, render: (f, s0, s1) => {
  const an = cue(28, 'anger'), bo = cue(28, 'body');
  const red = ramp(f, an - 4, bo + 10);
  return (
    <Stage f={f} mood="gore" cam={ck(f, [[s0, {z: 1.6, x: 960, y: 420}], [s1, {z: 2.0, x: 960, y: 400}]])} rings={{x: 960, y: 420}} lights={[{x: 960, y: 420, r: 500, c: red > 0.5 ? '#ff3a1a' : '#ffd77a', k: 0.7}]}>
      <Ground y={990} col={R.ground} />
      <Goddess x={960} y={990} f={f} dark={0.25 * red} />
      <Flame x={960} y={420} w={200 * red} h={360 * red} f={f} seed={11} o={0.5} />
      <Particles f={f} col="#ff5a2a" n={26} o={0.6} speed={40} size={4} seed={37} />
    </Stage>
  );
}};

// 29-31: her face turns black as ink; from the furrow between her eyebrows something tears out. Kali.
const B8: SceneDef = {a: 29, render: (f, s0, s1) => {
  const cl = cue(29, 'close'), fa = cue(29, 'face'), bl = cue(29, 'black'), fu = cue(30, 'furrow'), te = cue(30, 'tears'), ka = cue(31, 'kali');
  const dark = ramp(f, fa - 4, bl + 10);
  const tear = ramp(f, te - 4, te + 10);
  const birth = out(f, ka - 6, ka + 30);
  const cam = ck(f, [[s0, {z: 1.6, y: 440}], [fu, {z: 2.2, y: 420}], [te + 6, {z: 2.4, y: 410}], [ka, {z: 1.0, y: 520}], [s1, {z: 0.95, y: 540}]]);
  return (
    <Stage f={f} mood="gore" cam={addShake(cam, shake(f, ka, 24, 20))} rings={{x: 960, y: 420}} lights={[{x: 960, y: 420, r: 500, c: '#ff3a1a', k: 0.4 + 0.8 * tear}]}>
      <Ground y={990} col={R.ground} />
      <Horde y={990} s={0.5} n={10} f={f} k={ramp(f, s0, cl + 10)} seed={56} col="#2a1e22" x0={-300} x1={400} />
      <Goddess x={960} y={990} f={f} dark={dark} o={1 - 0.5 * birth} />
      {/* the furrow splits with light */}
      {tear > 0.01 && <g style={{mixBlendMode: 'screen'}} filter="url(#glow)"><path d={poly([[960, 990 - 1.05 * 535 - 50 - 60 * tear], [966, 990 - 1.05 * 535 - 30], [960, 990 - 1.05 * 535 + 10], [954, 990 - 1.05 * 535 - 30]])} fill="#ff6a2a" /></g>}
      {birth > 0.01 && <Kali x={mix(960, 1300, birth)} y={mix(400, 990, birth)} f={f} s={mix(0.1, 1.05, birth)} parts={0.5 + 0.5 * birth} mouth={0.8} />}
      <Shock x={960} y={400} f={f} t={ka} col="#ff6a3a" r={1200} n={4} />
      <Particles f={f} col="#ff5a2a" n={30} o={0.6} speed={45} size={4} seed={38} />
    </Stage>
  );
}};

// 32-35: gaunt; tiger skin, skulls, sword and noose; red eyes; mouth wide, tongue out
const B9: SceneDef = {a: 32, render: (f, s0, s1) => {
  const ga = cue(32, 'gaunt'), sk = cue(32, 'skeleton'), ti = cue(33, 'tiger'), ga2 = cue(33, 'garland'), sw = cue(33, 'sword'), no = cue(33, 'noose'), re = cue(34, 'red'), mo = cue(35, 'mouth'), to = cue(35, 'tongue');
  const parts = 0.05 + (ramp(f, ga - 4, sk + 6) + ramp(f, ti - 4, ti + 6) + ramp(f, ga2 - 4, ga2 + 6) + ramp(f, sw - 4, no + 6) + ramp(f, re - 4, re + 6) + ramp(f, mo - 4, mo + 6)) / 6;
  const cam = ck(f, [[s0, {z: 1.0, y: 540}], [ti, {z: 1.3, y: 700}], [ga2, {z: 1.4, y: 560}], [sw, {z: 1.0, y: 520}], [re, {z: 2.2, y: 420}], [to, {z: 2.0, y: 460}], [s1, {z: 1.6, y: 480}]]);
  return (
    <Stage f={f} mood="void" cam={cam} rings={{x: 960, y: 430}} lights={[{x: 960, y: 430, r: 460, c: '#8a6aff', k: 0.6}, {x: 960, y: 430, r: 200, c: '#ff2a1a', k: 0.8 * ramp(f, re - 4, re + 6)}]}>
      <Ground y={990} col="#120f22" />
      <Kali x={960} y={990} f={f} parts={parts} mouth={mix(0.3, 1, ramp(f, mo - 4, mo + 8))} />
      <Particles f={f} col="#c9b8ff" n={24} o={0.5} speed={30} size={3} seed={39} />
    </Stage>
  );
}};

// 36-38: she does not fight the army. She eats it. Elephants, riders, bells, into her mouth.
const B10: SceneDef = {a: 36, render: (f, s0, s1) => {
  const fi = cue(36, 'fight'), ea = cue(37, 'eats'), el = cue(38, 'elephants'), ri = cue(38, 'riders'), be = cue(38, 'bells'), st = cue(38, 'stuffs'), mo = cue(38, 'mouth');
  const open = ramp(f, ea - 6, ea + 6);
  const cam = ck(f, [[s0, {z: 0.9, y: 540}], [ea, {z: 1.0, y: 540}], [s1, {z: 1.05, y: 540}]]);
  const fly = (t: number, i: number) => clamp((f - t - i * 6) / 26);
  return (
    <Stage f={f} mood="void" cam={addShake(cam, shake(f, ea, 14, 14))} rings={{x: 960, y: 480}} lights={[{x: 960, y: 480, r: 520, c: '#ff3a1a', k: 0.3 + 0.5 * open}]}>
      <Ground y={1000} col="#120f22" />
      {open < 0.02 ? (
        <>
          <Horde y={1000} s={0.55} n={14} f={f} k={1} seed={57} col="#30242a" />
          <Kali x={960} y={1000} f={f} s={0.9} parts={1} aR={[mix(150, 30, ramp(f, fi - 6, fi + 10)), 20]} />
        </>
      ) : (
        <Maw x={960} y={520} open={open * (0.8 + 0.2 * Math.sin(f / 4))} f={f} s={1.3}>
          <path d={circ(960, 520, 400)} fill="#3a0608" />
        </Maw>
      )}
      {/* elephants, riders and bells flying into the mouth */}
      {[0, 1, 2].map((i) => {
        const u = fly(el, i);
        if (u <= 0 || u >= 1) return null;
        const sx = i % 2 ? 1900 : 20;
        return <g key={i} transform={`translate(${mix(sx, 960, u)} ${mix(900, 520, u)}) rotate(${(i % 2 ? -1 : 1) * 160 * u}) scale(${mix(0.5, 0.05, u)})`}><Elephant x={0} y={0} f={f} /></g>;
      })}
      {[0, 1, 2, 3].map((i) => {
        const u = fly(ri, i);
        if (u <= 0 || u >= 1) return null;
        return <g key={'r' + i} transform={`translate(${mix(i % 2 ? 1800 : 120, 960, u)} ${mix(300, 520, u)}) rotate(${300 * u}) scale(${mix(0.5, 0.05, u)})`}><Soldier x={0} y={0} f={f} i={i} s={1} /></g>;
      })}
      {[0, 1, 2, 3, 4].map((i) => {
        const u = fly(be, i * 0.6);
        if (u <= 0 || u >= 1) return null;
        return <path key={'b' + i} d={poly([[-20, 0], [20, 0], [14, -36], [-14, -36]]).replace(/M/, 'M')} transform={`translate(${mix(400 + i * 280, 960, u)} ${mix(150, 520, u)}) scale(${1 - u})`} fill={C.gold} />;
      })}
      <Particles f={f} col="#ff5a2a" n={24} o={0.5} speed={40} size={4} seed={40} />
    </Stage>
  );
}};

// 39-41: chariots, horses, drivers ground between her teeth; she grabs warriors, kicks, crushes
const B11: SceneDef = {a: 39, render: (f, s0, s1) => {
  const ch = cue(39, 'chariots'), ho = cue(39, 'horses'), dr = cue(39, 'drivers'), gr = cue(39, 'ground'), te = cue(39, 'teeth');
  const g1 = cue(40, 'grabs'), ha = cue(40, 'hair'), th = cue(40, 'throat'), ki = cue(41, 'kicks'), cr = cue(41, 'crushes'), che = cue(41, 'chest');
  const mawK = 1 - ramp(f, te + 10, g1 - 2);
  const chew = 0.55 + 0.35 * Math.abs(Math.sin(f / 3.2));
  const thrown = (t: number) => ramp(f, t, t + 16);
  return (
    <Stage f={f} mood="void" cam={addShake(ck(f, [[s0, {z: 1.0}], [g1, {z: 1.0, y: 540}], [s1, {z: 1.1, x: 1000, y: 540}]]), shake(f, gr, 10, 10), shake(f, ki, 14, 14), shake(f, cr, 14, 14))} rings={{x: 960, y: 480}} lights={[{x: 960, y: 480, r: 520, c: '#ff3a1a', k: 0.5}]}>
      <Ground y={1000} col="#120f22" />
      {mawK > 0.02 ? (
        <g opacity={mawK}>
          <Maw x={960} y={520} open={chew} f={f} s={1.3}><path d={circ(960, 520, 400)} fill="#3a0608" /></Maw>
          {[[ch, 'c'], [ho, 'h'], [dr, 'd']].map(([t, k], i) => {
            const u = clamp((f - (t as number) + 6) / 22);
            if (u <= 0 || u >= 1) return null;
            const sx = i === 1 ? 1900 : 20;
            return <g key={i} transform={`translate(${mix(sx, 960, u)} ${mix(820, 520, u)}) rotate(${200 * u}) scale(${mix(0.7, 0.05, u)})`}>{k === 'c' ? <Chariot x={0} y={0} f={f} /> : k === 'h' ? <Horse x={0} y={0} f={f} col="#5a4a40" /> : <Soldier x={0} y={0} f={f} s={1} />}</g>;
          })}
        </g>
      ) : (
        <>
          <Horde y={1000} s={0.5} n={10} f={f} k={1} seed={58} col="#30242a" />
          <Kali x={960} y={1000} f={f} parts={1} mouth={0.8} aR={[mix(150, 60, thrown(ha)), 20]} aL={[mix(60, 120, thrown(th)), 20]} bend={-12 * ramp(f, ki - 4, ki + 6) * (1 - ramp(f, ki + 8, ki + 20))} />
          {[ha, th, ki, cr].map((t, i) => {
            const u = thrown(t);
            if (u <= 0.01 || u >= 0.99) return null;
            const dir = i % 2 ? 1 : -1;
            return <g key={i} transform={`translate(${960 + dir * 900 * u} ${700 - 500 * Math.sin(Math.PI * u)}) rotate(${dir * 400 * u})`}><Soldier x={0} y={0} f={f} s={0.6} i={i} /></g>;
          })}
          <Shock x={960} y={600} f={f} t={che} col="#ff6a3a" r={500} />
        </>
      )}
      <Particles f={f} col="#ff5a2a" n={22} o={0.5} speed={40} size={4} seed={41} />
    </Stage>
  );
}};

// 42: Munda fires thousands of spinning discs; they vanish into her mouth like suns into a storm cloud
const B12: SceneDef = {a: 42, render: (f, s0, s1) => {
  const mu = cue(42, 'munda'), fi = cue(42, 'fires'), th = cue(42, 'thousands'), va = cue(42, 'vanish'), su = cue(42, 'suns'), cl = cue(42, 'cloud');
  return (
    <Stage f={f} mood="storm" cam={ck(f, [[s0, {z: 1.0, x: 700}], [th, {z: 0.9, x: 960}], [va, {z: 1.0, x: 1200, y: 520}], [s1, {z: 1.1, x: 1250, y: 520}]])} rings={{x: 1300, y: 460}} lights={[{x: 700, y: 520, r: 400, c: '#ffd77a', k: 0.6 * ramp(f, fi - 4, fi + 8)}]}>
      <Clouds f={f} y={360} col="#142430" n={9} r={240} o={0.9} />
      <Ground y={990} col="#142430" />
      <General x={420} y={990} f={f} i={2} aR={[mix(30, 95, ramp(f, fi - 6, fi + 4)), 0]} holdR={<Discus s={0.8} f={f} />} />
      <Kali x={1450} y={990} f={f} parts={1} mouth={1} flip />
      {Array.from({length: 26}, (_, i) => {
        const t0 = fi + i * 2.2;
        const u = clamp((f - t0) / 28);
        if (u <= 0 || u >= 1) return null;
        const p: P = [mix(560, 1450, u), mix(500 + 200 * hash(9, i, 1) - 100, 990 - 1.05 * 535 + 22, u) - 160 * Math.sin(Math.PI * u) * hash(9, i, 2)];
        return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${mix(0.6, 0.1, u)})`} style={{mixBlendMode: 'screen'}}><Discus s={1} f={f + i} /></g>;
      })}
      <g style={{mixBlendMode: 'screen'}} opacity={ramp(f, su - 4, su + 8) * (1 - ramp(f, cl + 6, cl + 20))}><path d={circ(1450, 990 - 1.05 * 535 + 22, 60)} fill="#ffd36b" filter="url(#soft)" /></g>
      <Particles f={f} col="#d8ecff" n={22} o={0.4} speed={30} size={3} seed={42} />
    </Stage>
  );
}};

// 43-46: Kali laughs, beheads Chanda, then Munda, carries the heads to Ambika; named Chamunda
const B13: SceneDef = {a: 43, render: (f, s0, s1) => {
  const la = cue(43, 'laughs'), ch = cue(44, 'chanda'), cu = cue(44, 'cuts'), he = cue(44, 'head'), mu = cue(45, 'munda'), ca = cue(46, 'carries'), am = cue(46, 'ambika'), na = cue(46, 'names'), cha = cue(46, 'chamunda');
  const cut1 = ramp(f, cu, cu + 4), cut2 = ramp(f, mu, mu + 4);
  const walk = ramp(f, ca - 4, am + 10);
  const cam = ck(f, [[s0, {z: 1.2, x: 1200, y: 480}], [cu, {z: 1.05, x: 1100, y: 520}], [ca, {z: 0.95, x: 960, y: 540}], [cha, {z: 1.15, x: 760, y: 480}], [s1, {z: 1.2, x: 760, y: 470}]]);
  const kx = mix(1200, 800, walk);
  return (
    <Stage f={f} mood="gore" cam={addShake(cam, shake(f, cu, 16, 14), shake(f, mu, 16, 14))} rings={{x: 960, y: 460}} lights={[{x: 960, y: 460, r: 520, c: '#ff3a1a', k: 0.5}, {x: 400, y: 420, r: 380, c: '#ffd77a', k: 0.6 * ramp(f, ca, am)}]}>
      <Ground y={990} col={R.ground} />
      <Goddess x={400} y={990} f={f} o={ramp(f, ca - 10, ca + 10)} />
      {/* the two generals, headless after their cuts */}
      <g opacity={1 - walk}>
        <General x={1480} y={990} f={f} i={1} headless={cut1 > 0.5} bend={cut1 > 0.5 ? 14 * ramp(f, cu + 6, cu + 30) : 0} />
        <General x={1660} y={990} f={f + 9} i={2} headless={cut2 > 0.5} bend={cut2 > 0.5 ? 14 * ramp(f, mu + 6, mu + 30) : 0} />
        {cut1 > 0.5 && <Splat x={1480} y={995} k={out(f, cu + 2, cu + 14)} s={0.7} seed={91} f={f} />}
        {cut2 > 0.5 && <Splat x={1660} y={995} k={out(f, mu + 2, mu + 14)} s={0.7} seed={92} f={f} />}
      </g>
      <Kali x={kx} y={990} f={f} parts={1} mouth={0.8 + 0.2 * Math.sin(f / 3) * ramp(f, la - 4, la + 6) * (1 - ramp(f, la + 20, la + 30))} aR={[mix(150, 60, ramp(f, cu - 4, cu + 2)), 20]} aL={[mix(60, 120, walk), 30]} />
      {/* the heads, held by the hair */}
      {[[cu, 1480], [mu, 1660]].map(([t, x0], i) => f > (t as number) ? <path key={i} d={circ(mix(x0 as number, kx - 150 - i * 60, ramp(f, (t as number) + 2, (t as number) + 16)), mix(440, 640, ramp(f, (t as number) + 2, (t as number) + 16)), 40)} fill={['#3a4a5a', '#4a4a3a'][i]} filter="url(#p1)" /> : null)}
      <Shock x={kx} y={430} f={f} t={la} col="#ff6a3a" r={500} />
      <g style={{mixBlendMode: 'screen'}} opacity={ramp(f, cha - 4, cha + 8)}><path d={rays(kx, 430, 120, 520, 20, f / 150, 0.03)} fill="#ffd36b" /></g>
      <Particles f={f} col="#ff7a3a" n={22} o={0.5} speed={30} size={3} seed={43} />
    </Stage>
  );
}};

// 47-50: Kali was the Goddess's own fury, torn out of her forehead and sent to feed. Hold on to that.
const B14: SceneDef = {a: 47, render: (f, s0, s1) => {
  const st = cue(47, 'stranger'), fu = cue(48, 'fury'), fo = cue(48, 'forehead'), fe = cue(48, 'feed'), ho = cue(49, 'hold'), ke = cue(50, 'key'), en = cue(50, 'ends');
  const thread = ramp(f, fo - 6, fo + 14);
  return (
    <Stage f={f} mood="gore" cam={ck(f, [[s0, {z: 1.0}], [fu, {z: 1.1, y: 500}], [ho, {z: 1.25, y: 460}], [s1, {z: 1.35, y: 450}]])} rings={{x: 960, y: 440}} lights={[{x: 700, y: 420, r: 400, c: '#ffd77a', k: 0.5}, {x: 1220, y: 420, r: 400, c: '#ff3a1a', k: 0.5}]}>
      <Ground y={990} col={R.ground} />
      <Goddess x={700} y={990} f={f} dark={0.3 * ramp(f, fu - 6, fu + 10)} />
      <Kali x={1220} y={990} f={f} parts={1} mouth={0.6} o={mix(0.4, 1, ramp(f, st - 6, fu))} />
      {/* the red thread from her forehead to Kali */}
      <g style={{mixBlendMode: 'screen'}} filter="url(#glow)" opacity={thread}>
        <path d={ribbon(bez([700, 990 - 1.05 * 535 - 10], [860, 300], [1060, 300], [1220, 990 - 1.05 * 535], 30, thread), 8 + 6 * ramp(f, ho, ho + 10), 8)} fill="#ff4a2a" />
      </g>
      {Array.from({length: 8}, (_, i) => {
        const u = ((f - fe) / 30 + i / 8) % 1;
        if (f < fe) return null;
        const pts = bez([700, 990 - 1.05 * 535 - 10], [860, 300], [1060, 300], [1220, 990 - 1.05 * 535], 20);
        const p = pts[Math.min(19, Math.floor(u * 20))];
        return <path key={i} d={circ(p[0], p[1], 8)} fill="#ffc85a" style={{mixBlendMode: 'screen'}} />;
      })}
      <Ring x={960} y={320} r={300} k={lin(f, ke - 2, ke + 24)} col="#ffc85a" w={10} />
      <Ring x={960} y={320} r={300} k={lin(f, en - 2, en + 24)} col="#ffc85a" w={10} />
      <Particles f={f} col="#ff7a3a" n={20} o={0.5} speed={30} size={3} seed={44} />
    </Stage>
  );
}};

export const ACT_B: SceneDef[] = [B1, B2, B3, B4, B5, B6, B7, B8, B9, B10, B11, B12, B13, B14];
