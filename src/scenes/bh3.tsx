import React from 'react';
import {Stage} from '../kit/Stage';
import {MStage} from './bh';
import {Figure, C} from '../kit/chars';
import {Particles, Ring, Clouds, Hills, Palace, Sword, Flame} from '../kit/props';
import {Jackal, Maw} from '../kit/rkkit';
import {poly, circ, ell, ribbon, bez, rays} from '../kit/geo';
import {cue} from '../lib/time';
import {ramp, out, pop, mix, lin, clamp, hash, lerpColor} from '../lib/anim';
import {SceneDef, ck, Stream} from './common';
import {Runner, Hand, Ridge, shake, addShake, Dust, Snags, Streaks} from './bh';
import {COL, Shiva, Vrika, Vishnu, Brahma, Indra, God, Parvati, handAt, headAt, Altar, Peaks, Snake, Axe, Sun} from '../kit/bhkit';

const GROUND = (y: number, col: string) => <path d={poly([[-900, y], [2900, y], [2900, 2600], [-900, 2600]])} fill={col} filter="url(#p1)" />;
const flashOf = (f: number, t: number, len = 30) => ramp(f, t - 2, t + 3) * (1 - ramp(f, t + 6, t + len));
const Glow: React.FC<{x: number; y: number; r: number; k: number; col?: string}> = ({x, y, r, k, col = '#ffd36b'}) =>
  k <= 0.01 ? null : (
    <g style={{mixBlendMode: 'screen'}} opacity={clamp(k)}>
      <path d={circ(x, y, r)} fill={col} filter="url(#soft)" />
      <path d={circ(x, y, r * 0.3)} fill="#fff4d0" filter="url(#glow)" />
    </g>
  );
const Smoke: React.FC<{x: number; y: number; f: number; k?: number; w?: number}> = ({x, y, f, k = 1, w = 1}) => {
  let d = '';
  for (let i = 0; i < 14; i++) {
    const per = 90, age = ((f + (i * per) / 14) % per) / per;
    d += circ(x + 60 * Math.sin(age * 5 + i) * w * age, y - age * 700, (30 + 90 * age) * w);
  }
  return <path d={d} fill="#5a5258" opacity={0.35 * k} filter="url(#p1)" />;
};

// 36: he goes north to Kedarnath, high in the mountains, and lights a sacred fire
const D1: SceneDef = {a: 36, render: (f, s0, s1) => {
  const no = cue(36, 'north'), ke = cue(36, 'kedarnath'), mo = cue(36, 'mountains'), li = cue(36, 'lights'), fi = cue(36, 'fire');
  const climb = lin(f, s0, li);
  const fire = out(f, fi - 6, fi + 20);
  const cam = ck(f, [[s0, {z: 0.85, x: 960, y: 460}], [mo, {z: 0.9, x: 960, y: 480}], [li, {z: 1.1, x: 1000, y: 620}], [s1 + 10, {z: 1.2, x: 1000, y: 640}]]);
  return (
    <MStage f={f} mood="storm" cam={cam} rings={{x: 960, y: 380}} lights={[{x: 1100, y: 800, r: 420, c: '#ff8a2a', k: 0.8 * fire}, {x: 960, y: 200, r: 600, c: '#d8ecff', k: 0.3}]}>
      <Peaks y={760} col="#335266" seed={1} h={600} />
      <Peaks y={900} col="#223a4b" seed={2} h={420} />
      {GROUND(960, '#1b2f3e')}
      <Altar x={1100} y={960} s={0.7} f={f} fire={fire} />
      <Vrika x={mix(300, 840, climb)} y={960 - 6 * Math.abs(Math.sin(f / 6)) * (1 - fire)} f={f} s={0.9} aR={[mix(20, 70, ramp(f, li - 6, li + 6)), 20]} />
      <Ring x={1100} y={800} r={300} k={lin(f, fi, fi + 24)} col="#ffb060" />
      <Particles f={f} col="#e8f4ff" n={40} o={0.5} up={false} speed={14} size={3} seed={84} />
      {void no}{void ke}
    </MStage>
  );
}};

// 37: takes a blade and begins to cut pieces from his own body, and feeds his flesh into the flames
const D2: SceneDef = {a: 37, render: (f, s0, s1) => {
  const bl = cue(37, 'blade'), cu = cue(37, 'cut'), fe = cue(37, 'feeds'), fl = cue(37, 'flames');
  const raise = out(f, bl - 6, bl + 8);
  const slash = flashOf(f, cu, 14);
  const surge = ramp(f, fl - 6, fl + 4) * (1 - ramp(f, fl + 10, fl + 50));
  const cam = addShake(ck(f, [[s0, {z: 1.1, x: 900, y: 600}], [cu, {z: 1.25, x: 860, y: 600}], [fe, {z: 1.05, x: 960, y: 640}], [s1 + 10, {z: 1.0, x: 1000, y: 620}]]), shake(f, cu, 10, 12), shake(f, fl, 8, 12));
  return (
    <MStage f={f} mood="forge" cam={cam} rings={{x: 1100, y: 500}} lights={[{x: 1160, y: 700, r: 520, c: '#ff8a2a', k: 0.7 + 0.6 * surge}]}>
      {GROUND(980, '#2a1418')}
      <Altar x={1180} y={980} s={0.8} f={f} fire={1 + 0.6 * surge} />
      <Vrika x={760} y={980} f={f} pose="kneel" aR={[mix(20, 150, raise) - 90 * ramp(f, cu - 2, cu + 3), 20]} aL={[mix(20, 70, ramp(f, fe - 6, fe + 6)), 10]} holdR={<Sword s={0.9} />} />
      {slash > 0.01 && <path d={ribbon(bez([680, 520], [780, 580], [820, 660], [800, 760], 20), 4, 20)} fill="#fff0c0" opacity={slash} filter="url(#glow)" />}
      {/* pieces thrown into the fire */}
      {[0, 1, 2].map((i) => {
        const t0 = fe + i * 8, u = lin(f, t0, t0 + 18);
        if (u <= 0 || u >= 1) return null;
        return <path key={i} d={ell(mix(840, 1170, u), mix(640, 700, u) - 160 * Math.sin(Math.PI * u), 18, 12)} fill="#8e1116" filter="url(#p0)" />;
      })}
      <Ring x={1180} y={720} r={380} k={lin(f, fl, fl + 26)} col="#ffb060" w={12} />
      <Particles f={f} col="#ff9a4a" n={30} o={0.6 + 0.3 * surge} speed={40} size={3} seed={85} />
    </MStage>
  );
}};

// 38: the text calls that fire Shiva's mouth
const D3: SceneDef = {a: 38, render: (f, s0, s1) => {
  const te = cue(38, 'text'), fi = cue(38, 'fire'), sh = cue(38, 'shiva'), mo = cue(38, 'mouth');
  const open = out(f, sh - 6, mo + 10);
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 560}], [mo, {z: 1.1, x: 960, y: 560}], [s1 + 10, {z: 1.2, x: 960, y: 560}]]);
  return (
    <MStage f={f} mood="forge" cam={cam} rings={{x: 960, y: 520}} lights={[{x: 960, y: 560, r: 600, c: '#ff8a2a', k: 0.7}]}>
      <g opacity={open}>
        <Maw x={960} y={560} open={0.4 + 0.5 * open} f={f} s={0.9}>
          <Flame x={960} y={820} w={600} h={600} f={f} />
          <Flame x={760} y={820} w={300} h={360} f={f + 30} seed={2} />
          <Flame x={1160} y={820} w={300} h={380} f={f + 60} seed={3} />
        </Maw>
      </g>
      <g opacity={1 - open}><Altar x={960} y={900} s={1.1} f={f} fire={1.2} /></g>
      {void te}{void fi}
      <Particles f={f} col="#ff9a4a" n={34} o={0.6} speed={40} size={3} seed={86} />
    </MStage>
  );
}};

// 39-43: one day. Two. Six. No god appears. Nothing but smoke and the smell of his own burning.
const D4: SceneDef = {a: 39, render: (f, s0, s1) => {
  const on = cue(39, 'one'), tw = cue(40, 'two'), si = cue(41, 'six'), no = cue(42, 'no'), sm = cue(43, 'smoke'), bu = cue(43, 'burning');
  const day = (t: number) => out(f, t - 6, t + 8);
  const n = (f >= si ? 6 : f >= tw ? 2 : f >= on ? 1 : 0);
  const sunA = ((f - s0) / 40) % (Math.PI * 2);
  const cam = ck(f, [[s0, {z: 0.95, x: 960, y: 520}], [no, {z: 0.9, x: 960, y: 480}], [s1 + 10, {z: 1.05, x: 960, y: 560}]]);
  return (
    <MStage f={f} mood={undefined} a="forge" b="void" k={clamp(0.5 + 2 * Math.sin(sunA))} cam={cam} rings={{x: 960, y: 420}} lights={[{x: 960, y: 760, r: 420, c: '#ff8a2a', k: 0.6}]}>
      <Sun x={960 + 700 * Math.cos(sunA + Math.PI)} y={700 - 520 * Math.abs(Math.sin(sunA))} r={70} f={f} col={Math.sin(sunA) > 0 ? '#e8eef2' : '#ffc86a'} />
      <Peaks y={820} col="#3a2a32" seed={3} h={400} />
      {GROUND(960, '#2a1418')}
      <Altar x={960} y={960} s={0.75} f={f} fire={0.8} />
      <Smoke x={960} y={720} f={f} k={0.6 + 0.6 * ramp(f, sm - 6, sm + 6)} w={1.2} />
      <Vrika x={660} y={960} f={f} pose="sit" s={0.85} aL={[40, 100]} aR={[40, 100]} bend={6 + 4 * ramp(f, si, bu)} />
      {/* the days counted as notches of light */}
      {Array.from({length: 6}, (_, i) => i < n ? <g key={i} opacity={day(i === 0 ? on : i === 1 ? tw : si)}><path d={ribbon([[700 + i * 104, 210], [700 + i * 104, 300]], 16, 16)} fill="#ffd36b" filter="url(#glow)" /></g> : null)}
      {/* the empty sky where a god should be */}
      <Ring x={960} y={320} r={340} k={lin(f, no, no + 30)} col="#c9b8ff" />
      <Particles f={f} col="#ff9a4a" n={22} o={0.5} speed={30} size={3} seed={87} />
    </MStage>
  );
}};

// 44: on the seventh day, he bathes, wets his hair, and lifts an axe to his own neck
const D5: SceneDef = {a: 44, render: (f, s0, s1) => {
  const se = cue(44, 'seventh'), ba = cue(44, 'bathes'), we = cue(44, 'wets'), li = cue(44, 'lifts'), ax = cue(44, 'axe'), ne = cue(44, 'neck');
  const pour = ramp(f, ba - 4, ba + 6) * (1 - ramp(f, li - 10, li));
  const lift = out(f, li - 4, ne + 4);
  const cam = addShake(ck(f, [[s0, {z: 1.0, x: 960, y: 540}], [ba, {z: 1.05, x: 860, y: 520}], [li, {z: 1.2, x: 860, y: 480}], [s1 + 10, {z: 1.45, x: 860, y: 430}]]), shake(f, ne, 6, 10));
  const hp = headAt(860, 980, 1.05);
  return (
    <MStage f={f} mood="dawn" cam={cam} rings={{x: 860, y: 420}} lights={[{x: 1260, y: 760, r: 360, c: '#ff8a2a', k: 0.5}, {x: hp[0], y: hp[1], r: 300, c: '#fff0c0', k: 0.3 + 0.4 * lift}]}>
      <Sun x={1500} y={260} r={90} f={f} />
      <Peaks y={800} col="#e8a070" seed={4} h={420} />
      {GROUND(980, '#a8603a')}
      <Altar x={1300} y={980} s={0.6} f={f} fire={0.7} />
      <Vrika x={860} y={980} f={f} aR={[mix(20, 160, Math.max(pour, lift)), mix(10, -120, Math.max(pour, lift))]} holdR={lift > 0.05 ? <Axe s={1.1} /> : undefined} tilt={8 * lift} />
      {/* water poured over the head */}
      {pour > 0.01 && Array.from({length: 14}, (_, i) => {
        const y = hp[1] - 80 + ((f * 9 + i * 23) % 180);
        return <path key={i} d={ell(hp[0] - 30 + (i % 5) * 15, y, 5, 12)} fill="#9ad0ff" opacity={pour * 0.9} />;
      })}
      <Ring x={hp[0]} y={hp[1]} r={200} k={lin(f, ne, ne + 20)} col="#fff0c0" />
      {void se}{void we}{void ax}
      <Particles f={f} col="#fff4d8" n={20} o={0.4} speed={12} size={3} seed={88} />
    </MStage>
  );
}};

// 45-46: now the fire splits open. Shiva rises out of it and catches both of the demon's arms before the blade can fall.
const E1: SceneDef = {a: 45, render: (f, s0, s1) => {
  const sp = cue(45, 'splits'), sh = cue(46, 'shiva'), ri = cue(46, 'rises'), ca = cue(46, 'catches'), ar = cue(46, 'arms'), fa = cue(46, 'fall');
  const split = out(f, sp - 4, sp + 14);
  const rise = out(f, ri - 8, ri + 20);
  const catchK = out(f, ca - 6, ar + 4);
  const flash = flashOf(f, sp, 40);
  const sx = mix(1200, 1020, catchK);
  const cam = addShake(ck(f, [[s0, {z: 1.05, x: 1100, y: 560}], [ri, {z: 0.95, x: 1050, y: 520}], [ca, {z: 1.05, x: 960, y: 500}], [s1 + 10, {z: 1.15, x: 940, y: 480}]]), shake(f, sp, 14, 16), shake(f, ar, 8, 12));
  return (
    <MStage f={f} mood="heaven" cam={cam} rings={{x: 1100, y: 440}} lights={[{x: 1200, y: 600, r: 640, c: '#fff0c0', k: 0.4 + 1.2 * flash}, {x: sx, y: 500, r: 420, c: '#ffd77a', k: 0.6 * rise}]}>
      {GROUND(990, '#3e2a14')}
      {/* the fire torn in two halves */}
      <g transform={`translate(${-220 * split} 0)`}><Altar x={1200} y={990} s={0.7} f={f} fire={1.1} /></g>
      <g transform={`translate(${220 * split} 0)`}><Altar x={1200} y={990} s={0.7} f={f + 50} fire={1.1} /></g>
      <g opacity={rise} transform={`translate(0 ${400 * (1 - rise)})`}>
        <Shiva x={sx} y={990} f={f} s={1.05} halo={1} aR={[mix(30, 95, catchK), 0]} aL={[mix(30, 95, catchK), 0]} flip />
      </g>
      <Vrika x={700} y={990} f={f} aR={[160, -120 + 40 * catchK]} aL={[mix(20, 120, catchK), -40 * catchK]} holdR={<Axe s={1.1} />} tilt={8} />
      <Ring x={1200} y={700} r={700} k={lin(f, sp, sp + 30)} col="#fff0c0" w={20} />
      {void sh}{void fa}
      <Particles f={f} col="#ffd36b" n={34} o={0.6} speed={30} size={3} seed={89} />
    </MStage>
  );
}};

// 47-50: Stop, he says. You did not need to do this. A handful of water would have been enough for me. Ask for anything.
const E2: SceneDef = {a: 47, render: (f, s0, s1) => {
  const st = cue(47, 'stop'), ne = cue(48, 'need'), ha = cue(49, 'handful'), wa = cue(49, 'water'), en = cue(49, 'enough'), as = cue(50, 'ask'), an = cue(50, 'anything');
  const cup = out(f, ha - 6, wa + 6) * (1 - ramp(f, as - 6, as + 4));
  const wide = out(f, an - 6, an + 16);
  const hp = handAt(1000, 990, 1.05, [mix(20, 60, cup), mix(30, 80, cup)], 'R', 'stand', true);
  const cam = ck(f, [[s0, {z: 1.15, x: 1000, y: 470}], [ha, {z: 1.2, x: 900, y: 520}], [as, {z: 1.0, x: 960, y: 500}], [s1 + 10, {z: 0.9, x: 960, y: 500}]]);
  return (
    <MStage f={f} mood="heaven" cam={cam} rings={{x: 1000, y: 420}} lights={[{x: 1000, y: 460, r: 460, c: '#ffd77a', k: 0.5 + 0.6 * flashOf(f, st)}]}>
      {GROUND(990, '#3e2a14')}
      <Shiva x={1000} y={990} f={f} s={1.05} flip halo={1} aR={[mix(20, 60, cup) + 80 * wide, mix(30, 80, cup) - 60 * wide]} aL={[20 + 80 * wide, 10]} />
      <Vrika x={620} y={990} f={f} pose="kneel" aR={[30, 40]} aL={[30, 40]} bend={10} />
      {/* water cupped in his palm */}
      {cup > 0.01 && <g opacity={cup}><path d={ell(hp[0], hp[1] - 6, 34, 14)} fill="#9ad0ff" filter="url(#glow)" />{[0, 1, 2].map((i) => <path key={i} d={ell(hp[0] - 10 + i * 10, hp[1] + 14 + ((f * 4 + i * 20) % 60), 4, 9)} fill="#9ad0ff" />)}</g>}
      {/* anything: the gifts of the world circle around */}
      {wide > 0.01 && Array.from({length: 10}, (_, i) => {
        const a = (i / 10) * Math.PI * 2 + f / 80;
        const r = 500 * wide;
        return <path key={i} d={i % 2 ? circ(1000 + r * Math.cos(a), 520 + r * 0.45 * Math.sin(a), 26) : poly([[1000 + r * Math.cos(a) - 30, 520 + r * 0.45 * Math.sin(a) + 14], [1000 + r * Math.cos(a), 520 + r * 0.45 * Math.sin(a) - 34], [1000 + r * Math.cos(a) + 30, 520 + r * 0.45 * Math.sin(a) + 14]])} fill={C.gold} opacity={wide} filter="url(#p0)" />;
      })}
      <Ring x={1000} y={520} r={600} k={lin(f, an, an + 26)} col="#fff0c0" w={14} />
      {void ne}{void en}
      <Particles f={f} col="#ffd36b" n={28} o={0.5} speed={16} size={3} seed={90} />
    </MStage>
  );
}};

// 51-52: and Vrika asks. Whoever's head I touch with my hand, let him die.
const E3: SceneDef = {a: 51, render: (f, s0, s1) => {
  const as = cue(51, 'asks'), he = cue(52, 'head'), to = cue(52, 'touch'), ha = cue(52, 'hand'), di = cue(52, 'die');
  const raise = out(f, he - 6, ha + 4);
  const aR: [number, number] = [mix(30, 160, raise), mix(30, -20, raise)];
  const hp = handAt(760, 990, 1.1, aR, 'R');
  const cam = addShake(ck(f, [[s0, {z: 1.0, x: 960, y: 520}], [he, {z: 1.05, x: 860, y: 480}], [di, {z: 1.3, x: hp[0], y: hp[1] + 100}], [s1 + 10, {z: 1.35, x: hp[0], y: hp[1] + 100}]]), shake(f, di, 12, 14));
  return (
    <MStage f={f} mood="blood" cam={cam} rings={{x: 760, y: 400}} lights={[{x: hp[0], y: hp[1], r: 360, c: '#ff4a1e', k: 0.3 + 0.7 * raise + 0.6 * flashOf(f, di)}, {x: 1300, y: 480, r: 360, c: '#ffd77a', k: 0.4}]}>
      {GROUND(990, '#2a0f10')}
      <Vrika x={760} y={990} f={f} s={1.1} aR={aR} />
      <Shiva x={1320} y={990} f={f} flip o={0.9} />
      <Glow x={hp[0]} y={hp[1]} r={90} k={raise} col="#ff6a2a" />
      <Ring x={hp[0]} y={hp[1]} r={420} k={lin(f, di, di + 26)} col="#ff8a5a" w={14} />
      {void as}{void to}
      <Particles f={f} col="#ff6a3a" n={28} o={0.5} speed={26} size={3} seed={91} />
    </MStage>
  );
}};

// 53-54: Shiva looks grave, just for a moment. Then he laughs and grants it.
const E4: SceneDef = {a: 53, render: (f, s0, s1) => {
  const gr = cue(53, 'grave'), mo = cue(53, 'moment'), la = cue(54, 'laughs'), gt = cue(54, 'grants');
  const grave = ramp(f, gr - 6, gr + 6) * (1 - ramp(f, la - 6, la + 4));
  const laugh = ramp(f, la - 4, la + 6);
  const bob = laugh * (1 - ramp(f, gt, gt + 30)) * 10 * Math.abs(Math.sin(f / 3));
  const k = out(f, gt - 4, gt + 20);
  const sp = handAt(1100, 990, 1.1, [mix(20, 90, k), 0], 'R', 'stand', true);
  const cam = ck(f, [[s0, {z: 1.4, x: 1100, y: 440}], [la, {z: 1.3, x: 1100, y: 440}], [gt, {z: 0.95, x: 960, y: 500}], [s1 + 10, {z: 0.95, x: 900, y: 500}]]);
  return (
    <MStage f={f} mood={undefined} a="heaven" b="dark" k={grave} cam={cam} rings={{x: 1100, y: 420}} lights={[{x: 1100, y: 460, r: 420, c: '#ffd77a', k: 0.2 + 0.8 * laugh * (1 - 0.6 * grave)}]}>
      {GROUND(990, '#3e2a14')}
      <Shiva x={1100} y={990 - bob} f={f} s={1.1} flip halo={1 - 0.7 * grave} haloCol={grave > 0.4 ? '#a8a0a0' : undefined} tilt={-8 * grave + 6 * laugh * Math.sin(f / 4)} aR={[mix(20, 90, k), 0]} />
      <Vrika x={560} y={990} f={f} aR={[mix(30, 80, k), 0]} />
      <Stream p={sp} q={handAt(560, 990, 1.05, [mix(30, 80, k), 0], 'R')} f={f} k={k} />
      <Ring x={1100} y={420} r={340} k={lin(f, la, la + 24)} col="#fff0c0" />
      {void mo}
      <Particles f={f} col="#ffd36b" n={24} o={0.5} speed={16} size={3} seed={92} />
    </MStage>
  );
}};

// 55-56: the text adds one bitter line of its own. It was like feeding milk to a snake.
const E5: SceneDef = {a: 55, render: (f, s0, s1) => {
  const bi = cue(55, 'bitter'), mi = cue(56, 'milk'), sn = cue(56, 'snake');
  const pour = ramp(f, mi - 8, mi + 4) * (1 - ramp(f, sn + 10, sn + 20));
  const rise = out(f, mi, sn + 6);
  const hood = out(f, sn - 2, sn + 10);
  const cam = addShake(ck(f, [[s0, {z: 1.35, x: 920, y: 720}], [mi, {z: 1.45, x: 960, y: 760}], [sn, {z: 1.6, x: 1080, y: 760}], [s1 + 10, {z: 1.65, x: 1080, y: 760}]]), shake(f, sn + 4, 9, 12));
  return (
    <MStage f={f} mood="forest" cam={cam} rings={{x: 1000, y: 500}} lights={[{x: 1060, y: 700, r: 360, c: '#ffe6a8', k: 0.5}]}>
      {GROUND(960, '#1c2a1e')}
      {/* a bowl tilting, milk pouring */}
      <g transform={`translate(820 ${700}) rotate(${-60 * pour})`}>
        <path d={`M-80,-20 Q0,90 80,-20Z`} fill="#c89a5a" filter="url(#p1)" />
        <path d={ell(0, -20, 80, 14)} fill="#f3eee6" />
      </g>
      {pour > 0.05 && <path d={ribbon([[860, 690], [900, 800], [940, 940]], 16 * pour, 10 * pour)} fill="#f3eee6" />}
      <path d={ell(960, 958, 120 * out(f, mi, mi + 20), 16)} fill="#f3eee6" opacity={0.9} />
      <Snake x={1120} y={960} s={1.3} f={f} rise={rise} hood={hood} />
      <Ring x={1120} y={600} r={300} k={lin(f, sn + 4, sn + 28)} col="#ffe6a8" />
      {void bi}
      <Particles f={f} col="#ffe6a8" n={20} o={0.4} speed={12} size={3} seed={93} />
    </MStage>
  );
}};

// 57-59: what does a man do with a gift like that? He tests it. And the first head he reaches for is Shiva's.
const E6: SceneDef = {a: 57, render: (f, s0, s1) => {
  const gi = cue(57, 'gift'), te = cue(58, 'tests'), fi = cue(59, 'first'), re = cue(59, 'reaches'), sh = cue(59, 'shiva');
  const look = out(f, gi - 10, gi + 10);
  const reach = out(f, re - 6, sh + 6);
  const vx = mix(760, 1060, reach);
  const aR: [number, number] = reach > 0 ? [mix(60, 95, reach), mix(80, 0, reach)] : [mix(20, 60, look), mix(20, 80, look)];
  const hp = handAt(vx, 990, 1.05, aR, 'R');
  const cam = addShake(ck(f, [[s0, {z: 1.1, x: 1000, y: 500}], [te, {z: 1.15, x: 900, y: 500}], [re, {z: 1.0, x: 1060, y: 500}], [s1 + 10, {z: 1.15, x: 1200, y: 460}]]), shake(f, sh, 12, 14));
  return (
    <MStage f={f} mood="blood" cam={cam} rings={{x: 1000, y: 420}} lights={[{x: hp[0], y: hp[1], r: 300, c: '#ff4a1e', k: 0.6}, {x: 1460, y: 450, r: 340, c: '#ffd77a', k: 0.4}]}>
      {GROUND(990, '#2a0f10')}
      <Vrika x={vx} y={990} f={f} aR={aR} />
      <Shiva x={1460} y={990} f={f} flip tilt={-14 * reach} bend={-8 * reach} aR={[mix(14, 80, reach), 50]} />
      <Glow x={hp[0]} y={hp[1]} r={80} k={0.7 + 0.3 * Math.sin(f / 4)} col="#ff6a2a" />
      <Ring x={hp[0]} y={hp[1]} r={200} k={lin(f, te, te + 20)} col="#ff8a5a" />
      <Ring x={1460} y={460} r={400} k={lin(f, sh, sh + 26)} col="#ffd36b" w={14} />
      {void fi}
      <Particles f={f} col="#ff6a3a" n={26} o={0.5} speed={26} size={3} seed={94} />
    </MStage>
  );
}};

// 60-62: some translations give the reason. He wanted Parvati. Kill the husband with his own blessing, and take the wife.
const E7: SceneDef = {a: 60, render: (f, s0, s1) => {
  const tr = cue(60, 'translations'), pa = cue(61, 'parvati'), ki = cue(62, 'kill'), hu = cue(62, 'husband'), ta = cue(62, 'take'), wi = cue(62, 'wife');
  const pk = out(f, pa - 8, pa + 8);
  const shadow = out(f, ki - 6, wi + 10);
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 520}], [pa, {z: 1.1, x: 1200, y: 500}], [ki, {z: 0.95, x: 960, y: 520}], [s1 + 10, {z: 1.05, x: 1100, y: 500}]]);
  return (
    <MStage f={f} mood="blood" cam={cam} rings={{x: 1200, y: 420}} lights={[{x: 1240, y: 480, r: 360, c: '#ffb0a0', k: 0.6 * pk}, {x: 600, y: 600, r: 500, c: '#ff3a1a', k: 0.4 + 0.4 * shadow}]}>
      {GROUND(990, '#2a0f10')}
      <g opacity={out(f, s0, tr) * (1 - pk)} transform="translate(960 560)">
        <g filter="url(#p2)"><path d={poly([[-380, -100], [380, -96], [384, 100], [-384, 96]])} fill="#d8b878" /></g>
        {[0, 1, 2, 3].map((i) => <path key={i} d={ribbon([[-300, -50 + i * 34], [300 - (i === 3 ? 160 : 0), -50 + i * 34]], 6, 6)} fill="#7a5a3a" opacity={0.5} />)}
      </g>
      <g opacity={pk}>
        <Shiva x={1460} y={990} f={f} flip s={0.95} o={0.9} tilt={-6 * shadow} />
        <Parvati x={1220} y={990} f={f} flip aR={[mix(20, 40, shadow), 40]} />
      </g>
      {/* his shadow reaching across them */}
      <g opacity={0.3 + 0.7 * shadow}>
        <Vrika x={mix(300, 620, shadow)} y={990} f={f} s={1.3} aR={[mix(30, 95, shadow), 0]} />
      </g>
      <Ring x={1220} y={500} r={280} k={lin(f, wi, wi + 24)} col="#ffb0a0" />
      {void hu}{void ta}
      <Particles f={f} col="#ff6a3a" n={22} o={0.5} speed={20} size={3} seed={95} />
    </MStage>
  );
}};

// 63-64: Shiva turns and runs. He runs from his home in the north.
const F1: SceneDef = {a: 63, render: (f, s0, s1) => {
  const tu = cue(63, 'turns'), ru = cue(63, 'runs'), ho = cue(64, 'home'), no = cue(64, 'north');
  const go = ramp(f, ru - 6, ru + 6);
  const sx = mix(1100, 1100 + 0, go);
  const off = Math.max(0, f - ru) * 22;
  const cam = ck(f, [[s0, {z: 1.2, x: 1100, y: 500}], [ru, {z: 1.0, x: 1100, y: 520}], [ho, {z: 0.85, x: 960, y: 480}], [s1 + 10, {z: 0.85, x: 960, y: 500}]]);
  return (
    <MStage f={f} mood="storm" cam={cam} rings={{x: 700, y: 380}} lights={[{x: 600, y: 300, r: 500, c: '#e8f4ff', k: 0.3 + 0.4 * ramp(f, ho - 6, ho + 6)}]}>
      {/* Kailash: one white peak behind, falling away */}
      <g transform={`translate(${-off * 0.25} 0)`}>
        <path d={poly([[200, 900], [560, 260], [700, 180], [840, 260], [1200, 900]])} fill="#d8e4ea" filter="url(#p3)" />
        <path d={poly([[560, 260], [700, 180], [840, 260], [760, 300], [700, 270], [640, 300]])} fill="#ffffff" opacity={0.6} />
      </g>
      <Ridge y={880} amp={90} col="#223a4b" off={off * 0.6} seed={9} />
      {GROUND(990, '#142430')}
      {go < 0.5 ? <Shiva x={sx} y={990} f={f} flip={f > tu} /> : <><Dust x={sx - 20} y={990} f={f} k={1} col="#5a7080" /><Runner x={sx} y={990} s={0.9} f={f} ph={(f * 28) / 60} /></>}
      <g opacity={ramp(f, ru, ru + 20)}><Vrika x={300 + 60 * Math.sin(f / 30)} y={990 - 10 * Math.abs(Math.sin(f / 5))} f={f} s={1.0} aR={[160, -10]} bend={12} /></g>
      <Snags y={1040} off={off * 1.6} col="#0e1a22" per={1000} s={1.0} seed={3} />
      <Streaks f={f} off={off * 1.3} k={go} col="#e8f4ff" />
      {void no}
      <Particles f={f} col="#e8f4ff" n={30} o={0.5} up={false} speed={14} size={3} seed={96} />
    </MStage>
  );
}};

// 65: he runs across the earth, through the sky, to the very ends of the directions, and the wolf follows
const F2: SceneDef = {a: 65, render: (f, s0, s1) => {
  const ea = cue(65, 'earth'), sk = cue(65, 'sky'), en = cue(65, 'ends'), di = cue(65, 'directions'), wo = cue(65, 'wolf'), fo = cue(65, 'follows');
  const up = out(f, sk - 10, sk + 14);
  const cosmos = out(f, en - 8, di + 10);
  const drop = 700 * ramp(f, sk - 12, sk + 20);
  const off = (f - s0) * 30;
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 560}], [sk, {z: 0.95, x: 960, y: 520}], [di, {z: 0.8, x: 960, y: 520}], [s1 + 10, {z: 0.85, x: 960, y: 520}]]);
  return (
    <MStage f={f} mood={undefined} a="storm" b="void" k={cosmos} cam={cam} rings={{x: 960, y: 520}} lights={[{x: 960, y: 520, r: 600, c: '#c9b8ff', k: 0.5 * cosmos}]}>
      <Particles f={f} col="#e8f2ff" n={40} o={0.3 + 0.6 * up} speed={6} size={2.5} seed={97} />
      {/* the eight directions as a compass of light */}
      {cosmos > 0.01 && <g opacity={cosmos}><path d={rays(960, 540, 120, 900, 8, f / 600, 0.02)} fill="#c9b8ff" opacity={0.4} /><path d={circ(960, 540, 880)} fill="none" stroke="#c9b8ff" strokeWidth={6} opacity={0.5} /></g>}
      <g transform={`translate(0 ${drop})`}>
        <Ridge y={800} amp={150} col="#274050" off={off * 0.3} seed={3} />
        {GROUND(940, '#172833')}
      </g>
      <Clouds f={f * 5} y={1500 - 600 * up + 300 * cosmos} col="#3d5e72" n={9} r={170} seed={3} o={1 - cosmos} />
      <Runner x={1060 + 200 * cosmos} y={940 - 300 * up} s={0.7} f={f} ph={(f * 30) / 60} fly={up} lean={mix(18, 26, up)} />
      <g opacity={out(f, wo - 8, wo + 8)}><Jackal x={mix(300, 500, lin(f, wo, s1))} y={940 - 300 * up + 20} s={1.6} f={f} /></g>
      <Streaks f={f} off={off * 1.3} k={1} col="#e8f2ff" n={14} />
      {void ea}{void fo}
    </MStage>
  );
}};

// 66-68: wherever Shiva goes, the gods only watch. Brahma, Indra, all of them. None of them can stop a hand that kills with a touch...
const F3: SceneDef = {a: 66, render: (f, s0, s1) => {
  const wa = cue(66, 'watch'), br = cue(67, 'brahma'), in_ = cue(67, 'indra'), al = cue(67, 'all'), no = cue(68, 'none'), st = cue(68, 'stop'), da = cue(68, 'dares'), wy = cue(68, 'way');
  const back = ramp(f, da - 6, wy + 10);
  const off = (f - s0) * 20;
  const cam = ck(f, [[s0, {z: 0.9, x: 960, y: 480}], [br, {z: 1.1, x: 600, y: 400}], [in_, {z: 1.1, x: 1320, y: 400}], [al, {z: 0.85, x: 960, y: 460}], [s1 + 10, {z: 0.9, x: 960, y: 520}]]);
  return (
    <MStage f={f} mood="heaven" cam={cam} rings={{x: 960, y: 300}} lights={[{x: 600, y: 380, r: 300, c: '#ffd77a', k: flashOf(f, br, 40)}, {x: 1320, y: 380, r: 300, c: '#c9b8ff', k: flashOf(f, in_, 40)}]}>
      <Clouds f={f} y={560} col="#835c2c" n={10} r={150} seed={4} />
      <g opacity={out(f, s0, wa)} transform={`translate(0 ${-60 * back})`}>
        <Brahma x={600} y={540} s={0.5} f={f} />
        <Indra x={1320} y={540} s={0.5} f={f} flip />
        {[0, 1, 2, 3].map((i) => <g key={i} opacity={out(f, al - 8 + i * 3, al + 6 + i * 3)}><God i={i + 2} x={[300, 820, 1100, 1620][i]} y={540} s={0.42} f={f + i * 9} /></g>)}
      </g>
      <Ridge y={900} amp={70} col="#5f411f" off={off * 0.5} seed={11} />
      {GROUND(990, '#3e2a14')}
      <Dust x={900} y={990} f={f} k={1} col="#8a6a4a" />
      <Runner x={920} y={990} s={0.45} f={f} ph={(f * 28) / 60} />
      <g opacity={ramp(f, no - 6, no + 6)}><Hand x={500} y={700} s={0.5} f={f} glow={0.8} r={-70} /></g>
      {void st}
      <Particles f={f} col="#ffd36b" n={22} o={0.4} speed={14} size={3} seed={98} />
    </MStage>
  );
}};

// 69-70: where does the Destroyer go when there is nowhere left to run? He goes to the one place the text says no one ever returns from.
const F4: SceneDef = {a: 69, render: (f, s0, s1) => {
  const no = cue(69, 'nowhere'), ru = cue(69, 'run'), pl = cue(70, 'place'), re = cue(70, 'returns');
  const stop = ramp(f, no - 6, ru);
  const gate = out(f, pl - 10, re + 10);
  const cam = ck(f, [[s0, {z: 1.0, x: 900, y: 540}], [ru, {z: 0.95, x: 960, y: 540}], [pl, {z: 0.9, x: 1100, y: 480}], [s1 + 10, {z: 1.05, x: 1300, y: 460}]]);
  return (
    <MStage f={f} mood="void" cam={cam} rings={{x: 1300, y: 420}} lights={[{x: 1450, y: 420, r: 420, c: '#ffe8a0', k: 0.8 * gate}]}>
      {/* the edge of the world: a cliff over the void */}
      <path d={poly([[-900, 900], [1000, 900], [1040, 960], [1000, 1100], [1020, 2600], [-900, 2600]])} fill="#1a1530" filter="url(#p2)" />
      <Particles f={f} col="#c9b8ff" n={40} o={0.5} speed={6} size={2.5} seed={99} />
      {stop < 0.5 ? <Runner x={mix(500, 900, lin(f, s0, ru))} y={900} s={0.6} f={f} ph={(f * 26) / 60} /> : <Shiva x={920} y={900} s={0.6} f={f} tilt={8 * Math.sin(f / 20)} />}
      {/* far away, a gate of light */}
      <g opacity={gate}>
        <path d={ell(1450, 520, 140 * gate, 220 * gate)} fill="#ffe8a0" filter="url(#glow)" opacity={0.8} />
        <path d={ell(1450, 520, 80 * gate, 150 * gate)} fill="#fff8e0" />
      </g>
      <Ring x={1450} y={520} r={360} k={lin(f, re, re + 26)} col="#ffe8a0" />
    </MStage>
  );
}};

// 71-72: Vaikuntha. The home of Vishnu.
const F5: SceneDef = {a: 71, render: (f, s0, s1) => {
  const va = cue(71, 'vaikuntha'), ho = cue(72, 'home'), vi = cue(72, 'vishnu');
  const rise = out(f, va - 10, va + 20);
  const vk = out(f, vi - 8, vi + 12);
  const cam = ck(f, [[s0, {z: 0.9, x: 960, y: 460}], [vi, {z: 1.0, x: 960, y: 480}], [s1 + 10, {z: 1.1, x: 960, y: 470}]]);
  return (
    <MStage f={f} mood="heaven" cam={cam} rings={{x: 960, y: 380}} lights={[{x: 960, y: 380, r: 700, c: '#ffe8a0', k: 0.6 + 0.4 * rise}]}>
      <Clouds f={f} y={900} col="#966b34" n={10} r={180} seed={6} />
      <g opacity={rise} transform={`translate(0 ${200 * (1 - rise)})`}><Palace x={960} y={820} s={1.1} /></g>
      <g opacity={vk}><Vishnu x={960} y={960} s={0.75} f={f} /></g>
      <Clouds f={f * 1.5} y={1060} col="#a87a3a" n={9} r={170} seed={7} />
      <Ring x={960} y={500} r={700} k={lin(f, va, va + 30)} col="#fff0c0" w={16} />
      {void ho}
      <Particles f={f} col="#ffd36b" n={34} o={0.6} speed={12} size={3} seed={100} />
    </MStage>
  );
}};

export const BH3: SceneDef[] = [D1, D2, D3, D4, D5, E1, E2, E3, E4, E5, E6, E7, F1, F2, F3, F4, F5];
void Figure; void pop; void hash; void COL; void Sword;

void Stage; void lerpColor;
