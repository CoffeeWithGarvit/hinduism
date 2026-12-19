import React from 'react';
import {Stage} from '../kit/Stage';
import {MStage} from './bh';
import {Figure, C, Halo} from '../kit/chars';
import {Particles, Ring, Sword, Mace, Clouds, Hills, Ground, Manuscript, Tree} from '../kit/props';
import {Jackal} from '../kit/rkkit';
import {poly, circ, ell, ribbon, bez, P} from '../kit/geo';
import {cue} from '../lib/time';
import {ramp, out, pop, mix, lin, clamp, hash, lerpColor} from '../lib/anim';
import {SceneDef, ck, Stream} from './common';
import {Runner, Hand, Ridge, shake, addShake, Dust, Snags} from './bh';
import {COL, Shiva, Vrika, Narada, Vishnu, Brahma, Mohini, God, Ravana, Bana, handAt, headAt, AshFlow, Puff, FilmStrip, Road} from '../kit/bhkit';

const GROUND = (y: number, col: string) => <path d={poly([[-900, y], [2900, y], [2900, 2600], [-900, 2600]])} fill={col} filter="url(#p1)" />;
const flashOf = (f: number, t: number, len = 30) => ramp(f, t - 2, t + 3) * (1 - ramp(f, t + 6, t + len));
/** glow spot drawn in world space */
const Glow: React.FC<{x: number; y: number; r: number; k: number; col?: string}> = ({x, y, r, k, col = '#ffd36b'}) =>
  k <= 0.01 ? null : (
    <g style={{mixBlendMode: 'screen'}} opacity={clamp(k)}>
      <path d={circ(x, y, r)} fill={col} filter="url(#soft)" />
      <path d={circ(x, y, r * 0.3)} fill="#fff4d0" filter="url(#glow)" />
    </g>
  );

// 5: the power in that hand was given to him by Shiva himself, only moments before
const A1: SceneDef = {a: 5, render: (f, s0, s1) => {
  const po = cue(5, 'power'), gi = cue(5, 'given'), sh = cue(5, 'shiva'), hi = cue(5, 'himself'), mo = cue(5, 'moments');
  const aS: [number, number] = [mix(14, 120, out(f, gi - 10, gi + 8)), -10];
  const sp = handAt(560, 960, 0.95, aS, 'R');
  const aD: [number, number] = [mix(20, 110, out(f, s0, po + 10)), 10];
  const dp = handAt(1380, 960, 1.05, aD, 'R', 'stand', true);
  const k = out(f, gi, hi + 10);
  const cam = ck(f, [[s0, {z: 1.15, x: 1300, y: 520}], [gi, {z: 0.95, x: 960, y: 540}], [mo, {z: 1.0, x: 980, y: 520}], [s1 + 10, {z: 1.08, x: 1100, y: 500}]]);
  return (
    <MStage f={f} mood="heaven" cam={cam} rings={{x: 960, y: 420}} lights={[{x: 560, y: 420, r: 420, c: '#ffd77a', k: 0.4 + 0.6 * ramp(f, sh - 6, sh + 6)}, {x: dp[0], y: dp[1], r: 300, c: '#ff5a1e', k: 0.2 + 0.8 * k}]}>
      <Hills y={800} amp={100} col="#5f411f" f={f} seed={2} />
      {GROUND(960, '#3e2a14')}
      <Shiva x={560} y={960} s={0.95} f={f} aR={aS} halo={0.6 + 0.4 * ramp(f, sh - 6, sh + 6)} />
      <Vrika x={1380} y={960} f={f} flip aR={aD} />
      <Stream p={sp} q={dp} f={f} k={k} col="#ffd36b" arc={-220} />
      <Glow x={dp[0]} y={dp[1]} r={80} k={k * (0.8 + 0.2 * Math.sin(f / 4))} col="#ff7a2a" />
      <Ring x={dp[0]} y={dp[1]} r={260} k={lin(f, hi, hi + 24)} col="#ffb060" />
      <Particles f={f} col="#ffd36b" n={22} o={0.5} speed={20} size={3} seed={61} />
    </MStage>
  );
}};

// 6-7: not a cartoon or a folk joke. It is in the Bhagavata Purana, in its tenth book.
const A2: SceneDef = {a: 6, render: (f, s0, s1) => {
  const ca = cue(6, 'cartoon'), fo = cue(6, 'folk'), bh = cue(7, 'bhagavata'), te = cue(7, 'tenth');
  const tear = (t: number) => out(f, t + 12, t + 34);
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 520}], [bh, {z: 1.05, x: 960, y: 540}], [s1 + 10, {z: 1.25, x: 960, y: 560}]]);
  const card = (x: number, t: number, kid: React.ReactNode, i: number) => {
    const inK = out(f, t - 8, t + 6), tk = out(f, t + 30, t + 60);
    if (inK <= 0.01 || tk >= 0.99) return null;
    return (
      <g key={i} opacity={1 - tk} transform={`translate(${x + 120 * tk * (i ? 1 : -1)} ${380 + 600 * tk * tk}) rotate(${(i ? 1 : -1) * (6 + 40 * tk)}) scale(${pop(f, t - 8, 12)})`}>
        <g filter="url(#p2)"><path d={poly([[-180, -150], [180, -140], [175, 150], [-185, 140]])} fill="#e8d8b8" /></g>
        {kid}
      </g>
    );
  };
  return (
    <MStage f={f} mood="dawn" cam={cam} rings={{x: 960, y: 480}} lights={[{x: 960, y: 640, r: 460, c: '#fff0c0', k: 0.3 + 0.8 * ramp(f, bh - 6, bh + 10)}]}>
      {card(620, ca, <g><path d={circ(0, -20, 70)} fill="#e86a5a" /><path d={circ(-24, -34, 14) + circ(24, -34, 14)} fill="#2a2020" /><path d={ribbon(bez([-36, 10], [-10, 40], [10, 40], [36, 10], 10), 10, 10)} fill="#2a2020" /></g>, 0)}
      {card(1300, fo, <g><path d={ell(0, 10, 90, 60)} fill="#c8902e" /><path d={poly([[-20, -50], [0, -110], [20, -50]])} fill="#e9873a" /><path d={circ(-30, 0, 10) + circ(30, 0, 10)} fill="#3a2020" /></g>, 1)}
      <g opacity={0.3 + 0.7 * out(f, bh - 12, bh + 6)}>
        <Manuscript x={960} y={640} s={1.5} glow={0.6 + 0.4 * ramp(f, te - 4, te + 8)} label="Bhagavata Purana, Book 10" />
      </g>
      <Ring x={960} y={640} r={600} k={lin(f, te, te + 26)} col="#fff0c0" w={12} />
      <Particles f={f} col="#fff0c0" n={20} o={0.5} speed={16} size={3} seed={62} />
    </MStage>
  );
}};

// 8: why would Shiva hand a killer a weapon like that?
const A3: SceneDef = {a: 8, render: (f, s0, s1) => {
  const sh = cue(8, 'shiva'), ki = cue(8, 'killer'), we = cue(8, 'weapon');
  const aS: [number, number] = [mix(20, 95, out(f, sh - 4, sh + 14)), 0];
  const sp = handAt(700, 980, 1.0, aS, 'R');
  const gx = mix(sp[0] + 40, 1220, out(f, sh + 6, we + 4)), gy = sp[1] - 40 * Math.sin(Math.PI * lin(f, sh + 6, we + 4));
  const cam = addShake(ck(f, [[s0, {z: 1.0, x: 900, y: 520}], [ki, {z: 1.1, x: 1080, y: 520}], [s1 + 10, {z: 1.25, x: 1200, y: 480}]]), shake(f, we, 8, 12));
  return (
    <MStage f={f} mood="blood" cam={cam} rings={{x: 960, y: 420}} lights={[{x: 700, y: 380, r: 360, c: '#ffd77a', k: 0.4}, {x: 1300, y: 600, r: 520, c: '#ff3a1a', k: 0.3 + 0.6 * ramp(f, ki - 6, ki + 6)}]}>
      <Ridge y={820} amp={90} col="#541d1b" off={200} seed={3} />
      {GROUND(980, '#2a0f10')}
      <Shiva x={700} y={980} f={f} aR={aS} />
      {/* the killer: just a shadow with a glint of a blade */}
      <g opacity={0.4 + 0.6 * ramp(f, ki - 8, ki + 6)}>
        <Vrika x={1360} y={980} f={f} flip aR={[mix(20, 80, ramp(f, we - 4, we + 8)), 20]} holdR={<Sword s={1.3} />} />
      </g>
      <Glow x={gx} y={gy} r={70} k={ramp(f, sh, sh + 8)} col="#ffb060" />
      <Ring x={1260} y={560} r={420} k={lin(f, we, we + 24)} col="#ff8a5a" />
      <Particles f={f} col="#ff6a3a" n={22} o={0.5} speed={26} size={3} seed={63} />
    </MStage>
  );
}};

// 9: why was the first head the demon reached for the head of the god who blessed him?
const A4: SceneDef = {a: 9, render: (f, s0, s1) => {
  const fi = cue(9, 'first'), re = cue(9, 'reached'), go = cue(9, 'god'), bl = cue(9, 'blessed');
  const reach = out(f, re - 10, go + 6);
  const aD: [number, number] = [mix(30, 100, reach), mix(30, 0, reach)];
  const dx = mix(1500, 1180, reach);
  const hp = handAt(dx, 980, 1.05, aD, 'R', 'stand', true);
  const shy = headAt(760, 980, 1.0);
  const lean = ramp(f, go - 6, bl + 6);
  const cam = addShake(ck(f, [[s0, {z: 1.0, x: 1060, y: 520}], [re, {z: 1.15, x: 1000, y: 470}], [s1 + 10, {z: 1.35, x: 900, y: 430}]]), shake(f, go, 7, 12));
  return (
    <MStage f={f} mood="blood" cam={cam} rings={{x: 900, y: 420}} lights={[{x: shy[0], y: shy[1], r: 300, c: '#ffd77a', k: 0.5}, {x: hp[0], y: hp[1], r: 260, c: '#ff3a1a', k: 0.4 + 0.6 * reach}]}>
      <Ridge y={830} amp={90} col="#541d1b" off={600} seed={4} />
      {GROUND(980, '#2a0f10')}
      <Shiva x={760} y={980} f={f} tilt={-10 * lean} bend={-6 * lean} aR={[mix(14, 60, lean), 60]} />
      <Ring x={shy[0]} y={shy[1]} r={240} k={lin(f, bl, bl + 24)} col="#ffd36b" />
      <Vrika x={dx} y={980} f={f} flip aR={aD} />
      <Glow x={hp[0]} y={hp[1]} r={70} k={0.6 + 0.4 * reach} col="#ff6a2a" />
      <Particles f={f} col="#ff6a3a" n={20} o={0.5} speed={26} size={3} seed={64} />
    </MStage>
  );
}};

// 10: where does the Destroyer run when every other god goes silent?
const A5: SceneDef = {a: 10, render: (f, s0, s1) => {
  const de = cue(10, 'destroyer'), ev = cue(10, 'every'), si = cue(10, 'silent');
  const dim = ramp(f, si - 4, si + 16);
  const off = (f - s0) * 22;
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 520}], [ev, {z: 0.92, x: 960, y: 480}], [s1 + 10, {z: 0.98, x: 960, y: 500}]]);
  return (
    <MStage f={f} mood="void" cam={cam} rings={{x: 960, y: 360}} lights={[{x: 960, y: 260, r: 700, c: '#c9b8ff', k: 0.5 * (1 - dim) + 0.1}]}>
      <Clouds f={f} y={430} col="#302852" n={9} r={150} seed={2} />
      {Array.from({length: 7}, (_, i) => {
        const x = 260 + i * 233, k = out(f, ev - 20 + i * 3, ev + i * 3);
        return (
          <g key={i} opacity={k * (1 - 0.55 * dim)}>
            <God i={i} x={x} y={440 + 30 * (1 - k)} f={f + i * 13} s={0.42} halo={0.5 * (1 - dim)} tilt={-14 * dim} aL={[12, 8]} aR={[12, 8]} />
          </g>
        );
      })}
      <Ridge y={900} amp={90} col="#221b3c" off={off * 0.5} seed={2} />
      {GROUND(990, '#1a1530')}
      <Dust x={980} y={990} f={f} k={1} col="#5a4e78" />
      <Runner x={1000} y={990} s={0.5} f={f} ph={(f * 26) / 60} halo={0.8} />
      <Ring x={1000} y={720} r={260} k={lin(f, de, de + 24)} col="#e8dcff" />
      <Snags y={1040} off={off * 1.5} col="#110d22" per={1000} s={0.9} />
      <Particles f={f} col="#b8a8e8" n={20} o={0.4} speed={18} size={3} seed={65} />
    </MStage>
  );
}};

// 11: and how did that hand finally fall, without a single weapon being raised against it?
const A6: SceneDef = {a: 11, render: (f, s0, s1) => {
  const ha = cue(11, 'hand'), fa = cue(11, 'fall'), we = cue(11, 'weapon'), ra = cue(11, 'raised');
  const drop = ramp(f, fa - 4, fa + 14);
  const tipY = mix(520, 560, ramp(f, s0, ha)) + 260 * drop * drop;
  const wk = out(f, we - 14, we + 4);
  const away = ramp(f, ra, ra + 24);
  const cam = addShake(ck(f, [[s0, {z: 1.1, x: 960, y: 480}], [fa, {z: 1.0, x: 960, y: 520}], [s1 + 10, {z: 0.95, x: 960, y: 540}]]), shake(f, fa + 10, 9, 14));
  const weap = [<Sword s={1.3} />, <Mace s={1.2} />, <Sword s={1.1} />, <Mace s={1.0} />];
  return (
    <MStage f={f} mood="gore" cam={cam} rings={{x: 960, y: 460}} lights={[{x: 960, y: tipY - 200, r: 420, c: '#ff4a1e', k: 0.7 * (1 - 0.6 * drop)}, {x: 960, y: 540, r: 900, c: '#ff6a3a', k: 0.45}]}>
      {GROUND(1000, '#200a0b')}
      {[360, 660, 1260, 1560].map((x, i) => (
        <g key={i} opacity={wk * (1 - away)} transform={`translate(${x + (x < 960 ? -1 : 1) * 200 * away} ${900 - 160 * wk + 300 * away}) rotate(${(x < 960 ? 1 : -1) * (30 - 20 * wk) + 90 * away * (x < 960 ? -1 : 1)})`}>
          <g filter="url(#p2)">{weap[i]}</g>
        </g>
      ))}
      <Hand x={960} y={tipY} s={0.85} f={f} glow={0.9 * (1 - drop) + 0.1} r={-12 * drop} />
      <Ring x={960} y={tipY} r={500} k={lin(f, fa + 8, fa + 34)} col="#ff9a6a" w={14} />
      <Particles f={f} col="#ff6a3a" n={22} o={0.5} speed={26} size={3} seed={66} />
      <Particles f={f} col="#6a5a58" n={16} o={0.4} up={false} speed={18} size={4} seed={67} kind="leaf" />
    </MStage>
  );
}};

// 12: most of us know him as Bhasmasura, the ash demon
const B1: SceneDef = {a: 12, render: (f, s0, s1) => {
  const bh = cue(12, 'bhasmasura'), as = cue(12, 'ash'), de = cue(12, 'demon');
  const form = out(f, bh - 10, as + 10);
  const cam = ck(f, [[s0, {z: 0.9, x: 960, y: 520}], [as, {z: 1.0, x: 960, y: 500}], [s1 + 10, {z: 1.12, x: 960, y: 470}]]);
  return (
    <MStage f={f} mood="void" cam={cam} rings={{x: 960, y: 440}} lights={[{x: 960, y: 520, r: 560, c: '#c8b8a8', k: 0.5 + 0.4 * form}, {x: 960, y: 540, r: 900, c: '#c9b8ff', k: 0.35}]}>
      {GROUND(990, '#1c1818')}
      <AshFlow p={[200, 1000]} q={[960, 560]} f={f} k={1} o={0.9 * (1 - form * 0.6)} n={60} />
      <AshFlow p={[1720, 1000]} q={[960, 560]} f={f + 20} k={1} o={0.9 * (1 - form * 0.6)} n={60} />
      <g opacity={form}>
        <Figure x={960} y={990} s={1.1} d={2} f={f} skin="#8a7e78" cloth="#5a5250" cloth2="#3a3230" head="horns" collar aR={[mix(20, 150, ramp(f, de - 4, de + 10)), 10]} aL={[20, 20]} />
      </g>
      <Puff x={960} y={700} t={as - 4} f={f} s={1.4} />
      <Particles f={f} col="#a89a90" n={40} o={0.6} up={false} speed={14} size={5} seed={68} />
    </MStage>
  );
}};

// 13: born from the sacred ash on Shiva's own body
const B2: SceneDef = {a: 13, render: (f, s0, s1) => {
  const gr = cue(13, 'grew'), bo = cue(13, 'born'), as = cue(13, 'ash'), bd = cue(13, 'body');
  const k = out(f, as - 6, bd + 20);
  const rise = out(f, bd - 4, bd + 30);
  const cam = ck(f, [[s0, {z: 1.2, x: 760, y: 560}], [bo, {z: 1.0, x: 900, y: 540}], [s1 + 10, {z: 0.95, x: 1000, y: 520}]]);
  return (
    <MStage f={f} mood="storm" cam={cam} rings={{x: 700, y: 420}} lights={[{x: 700, y: 500, r: 420, c: '#d8ecff', k: 0.5}]}>
      <Hills y={820} amp={140} col="#2a4658" f={f} seed={5} />
      {GROUND(990, '#1b2f3e')}
      <Shiva x={700} y={990} f={f} pose="sit" aL={[40, 100]} aR={[40, 100]} halo={0.9} />
      {/* ash dust lifting off his skin */}
      <Particles f={f} col="#e8e4e0" n={18} o={0.4 + 0.4 * ramp(f, as - 6, as + 6)} speed={12} size={4} seed={69} />
      <AshFlow p={[720, 720]} q={[1340, 760]} f={f} k={k} o={0.9} n={50} col="#c8c0b8" />
      <g opacity={rise} transform={`translate(0 ${200 * (1 - rise)})`}>
        <Figure x={1340} y={990} s={0.95 * (0.5 + 0.5 * rise)} d={2} f={f} skin="#8a7e78" cloth="#5a5250" cloth2="#3a3230" head="horns" collar />
      </g>
      <Ring x={1340} y={760} r={300} k={lin(f, bd + 10, bd + 36)} col="#e8e4e0" />
      {void gr}
    </MStage>
  );
}};

// 14: power to turn anyone to ash with a touch, and he chases Shiva
const B3: SceneDef = {a: 14, render: (f, s0, s1) => {
  const po = cue(14, 'power'), as = cue(14, 'ash'), to = cue(14, 'touch'), ch = cue(14, 'chases'), sh = cue(14, 'shiva');
  const chase = ramp(f, ch - 6, ch + 10);
  const hp = handAt(820, 990, 1.0, [mix(30, 85, out(f, po, to)), 0], 'R');
  const off = Math.max(0, f - ch) * 26;
  const cam = ck(f, [[s0, {z: 1.15, x: 1000, y: 520}], [to, {z: 1.15, x: 1000, y: 520}], [ch, {z: 0.95, x: 1000, y: 540}], [s1 + 10, {z: 0.9, x: 1100, y: 540}]]);
  return (
    <MStage f={f} mood="void" cam={cam} rings={{x: 1000, y: 420}} lights={[{x: 1080, y: 600, r: 360, c: '#ff8a4a', k: 0.4 + 0.5 * flashOf(f, to + 4)}, {x: 960, y: 500, r: 900, c: '#c9b8ff', k: 0.35}]}>
      <Ridge y={830} amp={110} col="#211c2d" off={off * 0.4} seed={7} />
      {GROUND(990, '#17141f')}
      {/* the tree that turns to ash at the touch */}
      <g opacity={1 - ramp(f, to + 4, to + 16)} transform={`translate(${-off} 0)`}><Tree x={1130} y={990} h={420} f={f} col="#4a5a3a" /></g>
      <Puff x={1130 - off} y={760} t={to + 4} f={f} s={1.2} />
      <g transform={`translate(${-chase * 300} 0)`} opacity={1}>
        <Figure x={820} y={990 - 8 * chase * Math.abs(Math.sin(f / 5))} s={1.0} d={2} f={f} skin="#8a7e78" cloth="#5a5250" cloth2="#3a3230" head="horns" collar aR={[mix(30, 85, out(f, po, to)), 0]} bend={10 * chase} />
      </g>
      <g style={{mixBlendMode: 'screen'}}><path d={circ(hp[0] - chase * 300, hp[1], 30)} fill="#ffc070" opacity={0.6} filter="url(#glow)" /></g>
      <g opacity={chase}><Runner x={1500 + 60 * lin(f, ch, s1)} y={990} s={0.7} f={f} ph={(f * 26) / 60} halo={0.4 + 0.5 * ramp(f, sh - 4, sh + 6)} /></g>
      <Particles f={f} col="#a89a90" n={30} o={0.5} up={false} speed={14} size={4} seed={70} />
    </MStage>
  );
}};

// 15: then Vishnu appears as Mohini, the most beautiful woman in the three worlds
const B4: SceneDef = {a: 15, render: (f, s0, s1) => {
  const vi = cue(15, 'vishnu'), ap = cue(15, 'appears'), mo = cue(15, 'mohini'), th = cue(15, 'three'), wo = cue(15, 'worlds');
  const turn = ramp(f, ap, mo + 6);
  const spin = Math.cos(Math.PI * turn);
  const cam = ck(f, [[s0, {z: 1.1, x: 960, y: 480}], [mo, {z: 1.15, x: 960, y: 470}], [th, {z: 0.95, x: 960, y: 500}], [s1 + 10, {z: 0.9, x: 960, y: 500}]]);
  return (
    <MStage f={f} mood="heaven" cam={cam} rings={{x: 960, y: 440}} lights={[{x: 960, y: 460, r: 520, c: turn > 0.5 ? '#ffb0c0' : '#9ab8ff', k: 0.5 + 0.8 * flashOf(f, mo - 2)}]}>
      {[0, 1, 2].map((i) => (
        <g key={i} opacity={out(f, th - 6 + i * 5, wo + i * 5)}>
          <path d={ell(960, 560, 520 + i * 160, 90 + i * 30)} fill="none" stroke={['#ffd36b', '#ffb0c0', '#9ab8ff'][i]} strokeWidth={8} opacity={0.6} transform={`rotate(${(i - 1) * 8} 960 560)`} />
        </g>
      ))}
      <g transform={`translate(960 0) scale(${Math.max(0.04, Math.abs(spin))} 1) translate(-960 0)`}>
        {turn < 0.5 ? <Vishnu x={960} y={980} f={f} o={out(f, s0, vi + 6)} /> : <Mohini x={960} y={980} f={f} aL={[60, 60]} aR={[120, -20]} />}
      </g>
      <Ring x={960} y={560} r={560} k={lin(f, mo - 2, mo + 26)} col="#ffe0e8" w={14} />
      <Particles f={f} col="#ffc0d0" n={30} o={0.6} up={false} speed={14} size={5} seed={71} kind="leaf" />
    </MStage>
  );
}};

// 16: she dances, he copies every step, and when she places her hand on her head, so does he
const B5: SceneDef = {a: 16, render: (f, s0, s1) => {
  const da = cue(16, 'dances'), co = cue(16, 'copies'), pl = cue(16, 'places'), he = cue(16, 'head'), so = cue(16, 'so');
  const step = Math.sin((f - s0) / 6);
  const hM = out(f, pl - 6, he + 2), hD = out(f, so - 4, so + 12);
  const aM: [number, number] = hM > 0 ? [mix(90 + 40 * step, 165, hM), mix(-30, -150, hM)] : [90 + 40 * step, -30];
  const aD: [number, number] = [mix(90 + 40 * Math.sin((f - s0 - 8) / 6), 165, hD), mix(-30, -150, hD)];
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 520}], [co, {z: 0.95, x: 960, y: 520}], [pl, {z: 1.1, x: 900, y: 480}], [so, {z: 1.15, x: 1060, y: 460}], [s1 + 10, {z: 1.2, x: 1100, y: 440}]]);
  return (
    <MStage f={f} mood="heaven" cam={cam} rings={{x: 960, y: 440}} lights={[{x: 700, y: 520, r: 420, c: '#ffb0c0', k: 0.5}, {x: 1260, y: 520, r: 380, c: '#ff8a4a', k: 0.3 + 0.5 * hD}]}>
      {GROUND(990, '#3e2a14')}
      <Mohini x={700} y={990} f={f} tilt={8 * step} bend={6 * step} aL={[60 - 30 * step, 50]} aR={aM} />
      <Figure x={1260} y={990 - 6 * Math.abs(step)} s={1.05} d={2} f={f} skin="#8a7e78" cloth="#5a5250" cloth2="#3a3230" head="horns" collar flip
        tilt={8 * Math.sin((f - s0 - 8) / 6)} bend={6 * Math.sin((f - s0 - 8) / 6)} aL={[60 - 30 * Math.sin((f - s0 - 8) / 6), 50]} aR={aD} />
      {[0, 1, 2, 3].map((i) => <Ring key={i} x={i % 2 ? 1260 : 700} y={990} r={200} k={lin(f, da + i * 22, da + i * 22 + 20)} col="#ffe0c0" w={6} />)}
      <Particles f={f} col="#ffc0d0" n={24} o={0.5} up={false} speed={12} size={5} seed={72} kind="leaf" />
    </MStage>
  );
}};

// 17: a puff of ash, and it is over
const B6: SceneDef = {a: 17, render: (f, s0, s1) => {
  const pu = cue(17, 'puff'), ov = cue(17, 'over');
  const gone = ramp(f, pu - 2, pu + 6);
  const cam = addShake(ck(f, [[s0, {z: 1.2, x: 1260, y: 480}], [s1 + 10, {z: 0.95, x: 1100, y: 520}]]), shake(f, pu, 10, 14));
  return (
    <MStage f={f} mood="heaven" cam={cam} rings={{x: 1260, y: 460}} lights={[{x: 1260, y: 560, r: 420, c: '#fff0c0', k: 0.3 + flashOf(f, pu)}]}>
      {GROUND(990, '#3e2a14')}
      <g opacity={1 - gone}><Figure x={1260} y={990} s={1.05} d={2} f={f} skin="#8a7e78" cloth="#5a5250" cloth2="#3a3230" head="horns" collar flip aR={[165, -150]} /></g>
      <Puff x={1260} y={640} t={pu - 2} f={f} s={1.8} />
      <g opacity={out(f, ov - 10, ov + 10)}><path d={ell(1260, 990, 160, 30)} fill="#9a8c84" filter="url(#p1)" /></g>
      <g opacity={0.8}><Mohini x={600} y={990} f={f} aR={[30, 20]} aL={[30, 20]} o={0.4 + 0.6 * ramp(f, pu, ov)} /></g>
      <Particles f={f} col="#a89a90" n={40} o={0.6 * gone} up={false} speed={10} size={5} seed={73} />
    </MStage>
  );
}};

// 18: in 1913 it became one of India's very first feature films
const B7: SceneDef = {a: 18, render: (f, s0, s1) => {
  const lo = cue(18, 'loved'), ni = cue(18, '1913'), fi = cue(18, 'feature');
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 540}], [fi, {z: 1.05, x: 960, y: 540}], [s1 + 10, {z: 1.12, x: 960, y: 520}]]);
  const flick = 0.85 + 0.15 * hash(1, Math.floor(f / 2), 1);
  return (
    <MStage f={f} mood="dawn" cam={cam} rings={{x: 960, y: 480}} lights={[{x: 960, y: 520, r: 700, c: '#fff0c0', k: 0.4 * flick}]}>
      <g opacity={out(f, s0, lo)}>
        <FilmStrip y={540} f={f}>{(i) => (i % 2 ? <Mohini x={0} y={0} f={f + i * 20} s={0.26} d={0} aR={[150, -60]} /> : <Figure x={0} y={0} s={0.28} d={0} f={f} skin="#6a5a50" cloth="#3a3230" cloth2="#2a2220" head="horns" aR={[150, -60]} />)}</FilmStrip>
      </g>
      <g opacity={out(f, ni - 6, ni + 8)} transform={`translate(960 260) scale(${pop(f, ni - 6, 14)})`}>
        <g filter="url(#p2)"><path d={poly([[-170, -70], [170, -64], [166, 70], [-174, 64]])} fill="#f3e6cc" /></g>
        <text x={0} y={30} textAnchor="middle" fontFamily="'Palatino Linotype', Palatino, Georgia, serif" fontWeight={700} fontSize={92} fill="#5c1e1c">1913</text>
      </g>
      <Particles f={f} col="#fff4d8" n={30} o={0.4} speed={10} size={2.5} seed={74} />
    </MStage>
  );
}};

// 19-21: but the oldest written version has no dancer. No Mohini. No ash.
const C1: SceneDef = {a: 19, render: (f, s0, s1) => {
  const ol = cue(19, 'oldest'), da = cue(19, 'dancer'), mo = cue(20, 'mohini'), as = cue(21, 'ash');
  const tornD = out(f, da, da + 20), tornM = out(f, mo, mo + 20);
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 540}], [as, {z: 1.05, x: 960, y: 540}], [s1 + 10, {z: 1.15, x: 960, y: 560}]]);
  return (
    <MStage f={f} mood="dawn" cam={cam} rings={{x: 960, y: 480}} lights={[{x: 960, y: 760, r: 520, c: '#fff0c0', k: 0.4 + 0.4 * ramp(f, ol - 6, ol + 8)}]}>
      <Manuscript x={960} y={820} s={1.4} glow={0.5 + 0.3 * ramp(f, ol, ol + 10)} />
      <g opacity={1 - tornD} transform={`translate(${-400 * tornD} ${-200 * tornD}) rotate(${-30 * tornD} 620 520)`}>
        <Mohini x={620} y={700} s={0.5} f={f} aR={[140, -60]} aL={[60, 40]} tilt={10 * Math.sin(f / 6)} />
      </g>
      <g opacity={1 - tornM} transform={`translate(${400 * tornM} ${-200 * tornM}) rotate(${30 * tornM} 1300 520)`}>
        <Mohini x={1300} y={700} s={0.5} f={f} aR={[30, 20]} aL={[30, 20]} />
      </g>
      {/* the ash blown away */}
      <g transform={`translate(${900 * ramp(f, as, as + 30)} 0)`} opacity={1 - ramp(f, as + 10, as + 30)}>
        <path d={Array.from({length: 30}, (_, i) => circ(860 + 200 * hash(9, i, 1), 300 + 120 * hash(9, i, 2), 6 + 10 * hash(9, i, 3))).join('')} fill="#9a8c84" />
      </g>
      <Particles f={f} col="#fff4d8" n={20} o={0.4} speed={12} size={3} seed={75} />
    </MStage>
  );
}};

// 22: the demon has another name, and the trick that kills him is far colder
const C2: SceneDef = {a: 22, render: (f, s0, s1) => {
  const na = cue(22, 'name'), tr = cue(22, 'trick'), co = cue(22, 'colder');
  const cold = ramp(f, co - 10, co + 20);
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 520}], [tr, {z: 1.1, x: 960, y: 480}], [s1 + 10, {z: 1.25, x: 960, y: 450}]]);
  return (
    <MStage f={f} mood={undefined} a="void" b="storm" k={cold} cam={cam} rings={{x: 960, y: 420}} lights={[{x: 960, y: 420, r: 520, c: '#bfe0ff', k: 0.3 + 0.5 * cold}]}>
      {GROUND(990, '#142430')}
      <Vrika x={960} y={990} f={f} s={1.15} o={out(f, s0, na)} />
      <Ring x={960} y={400} r={360} k={lin(f, na, na + 24)} col="#d8ecff" />
      {/* frost creeping in from the corners */}
      {[[0, 0], [1920, 0], [0, 1080], [1920, 1080]].map(([x, y], i) => (
        <path key={i} d={Array.from({length: 7}, (_, j) => ribbon([[x, y], [x + (x ? -1 : 1) * (200 + 300 * hash(i, j, 1)) * cold, y + (y ? -1 : 1) * (100 + 300 * hash(i, j, 2)) * cold]], 10, 1)).join('')} fill="#e8f4ff" opacity={0.5} />
      ))}
      <Particles f={f} col="#e8f4ff" n={40} o={0.3 + 0.5 * cold} up={false} speed={10} size={3} seed={76} />
    </MStage>
  );
}};

// 23-24: his name is Vrika. It means wolf.
const C3: SceneDef = {a: 23, render: (f, s0, s1) => {
  const vr = cue(23, 'vrika'), wo = cue(24, 'wolf');
  const wk = out(f, wo - 8, wo + 14);
  const cam = ck(f, [[s0, {z: 1.15, x: 960, y: 480}], [wo, {z: 0.98, x: 960, y: 500}], [s1 + 10, {z: 0.92, x: 960, y: 520}]]);
  return (
    <MStage f={f} mood="storm" cam={cam} rings={{x: 960, y: 420}} lights={[{x: 960, y: 300, r: 640, c: '#d8ecff', k: 0.4}]}>
      {/* moon and the wolf's shadow on it */}
      <path d={circ(960, 300, 220)} fill="#d8e4ea" filter="url(#p1)" />
      <g opacity={wk}><Jackal x={940} y={460} s={2.3} f={f} howl={ramp(f, wo + 4, wo + 20)} /></g>
      {GROUND(990, '#142430')}
      <Vrika x={960} y={990} f={f} s={1.1} halo={0} />
      <Ring x={960} y={560} r={420} k={lin(f, vr, vr + 24)} col="#d8ecff" />
      <Particles f={f} col="#e8f4ff" n={26} o={0.4} up={false} speed={10} size={3} seed={77} />
    </MStage>
  );
}};

// 25: like a wolf, he goes looking for the weakest point in the fence
const C4: SceneDef = {a: 25, render: (f, s0, s1) => {
  const lo = cue(25, 'looking'), we = cue(25, 'weakest'), fe = cue(25, 'fence');
  const wx = mix(-100, 1300, lin(f, s0, s1 + 10));
  const gap = 5;
  const cam = ck(f, [[s0, {z: 1.0, x: 900, y: 560}], [we, {z: 1.05, x: 1100, y: 580}], [s1 + 10, {z: 1.2, x: 1200, y: 620}]]);
  return (
    <MStage f={f} mood="storm" cam={cam} rings={{x: 1100, y: 440}} lights={[{x: 1240, y: 760, r: 260, c: '#d8ecff', k: 0.2 + 0.8 * ramp(f, we - 4, we + 8)}]}>
      <Hills y={760} amp={90} col="#2a4658" f={f} seed={8} />
      {GROUND(900, '#1b2f3e')}
      {/* the fence: one stake leaning and cracked */}
      {Array.from({length: 14}, (_, i) => {
        const x = 120 + i * 120 + (i === gap + 4 ? 0 : 0);
        const weak = i === 9;
        return <path key={i} d={poly([[x - 18, 920], [x + 18, 920], [x + 16, 700], [x, 670], [x - 16, 700]])} fill={weak ? '#5a6a70' : '#3a4a52'} filter="url(#p2)" transform={weak ? `rotate(${14 * ramp(f, fe - 6, fe + 10)} ${x} 920)` : undefined} />;
      })}
      <path d={ribbon([[60, 760], [1860, 760]], 12, 12) + ribbon([[60, 850], [1860, 850]], 12, 12)} fill="#3a4a52" filter="url(#p1)" />
      <Jackal x={wx} y={1000} s={1.4} f={f} flip={false} />
      <Ring x={1200} y={800} r={220} k={lin(f, we, we + 24)} col="#d8ecff" />
      {void lo}
      <Particles f={f} col="#e8f4ff" n={20} o={0.4} up={false} speed={10} size={3} seed={78} />
    </MStage>
  );
}};

// 26: he meets the wandering sage Narada on the road and asks him one question
const C5: SceneDef = {a: 26, render: (f, s0, s1) => {
  const me = cue(26, 'meets'), na = cue(26, 'narada'), ro = cue(26, 'road'), as = cue(26, 'asks'), qu = cue(26, 'question');
  const walk = 1 - ramp(f, as - 10, as);
  const nx = mix(1500, 1180, out(f, s0, me + 20)), vx = mix(420, 760, out(f, s0, me + 20));
  const cam = ck(f, [[s0, {z: 0.95, x: 960, y: 540}], [na, {z: 1.0, x: 1100, y: 520}], [qu, {z: 1.12, x: 960, y: 480}], [s1 + 10, {z: 1.18, x: 960, y: 470}]]);
  return (
    <MStage f={f} mood="dawn" cam={cam} rings={{x: 960, y: 420}} lights={[{x: nx, y: 500, r: 300, c: '#fff0c0', k: 0.4 + 0.4 * ramp(f, na - 4, na + 8)}]}>
      <Hills y={720} amp={120} col="#e8a070" f={f} seed={9} />
      <Hills y={800} amp={80} col="#c8784a" f={f} seed={10} />
      {GROUND(900, '#a8603a')}
      <Road y={880} col="#d8a070" />
      <Vrika x={vx} y={990 - 8 * walk * Math.abs(Math.sin(f / 6))} f={f} s={0.95} aR={[mix(20, 70, ramp(f, as, qu)), 40]} />
      <Narada x={nx} y={990 - 6 * walk * Math.abs(Math.sin(f / 7))} f={f} flip />
      <Ring x={(vx + nx) / 2} y={560} r={240} k={lin(f, qu, qu + 24)} col="#fff0c0" />
      {void ro}
      <Particles f={f} col="#fff4d8" n={20} o={0.4} speed={10} size={3} seed={79} />
    </MStage>
  );
}};

// 27: of the three great gods, which one is quickest to please?
const C6: SceneDef = {a: 27, render: (f, s0, s1) => {
  const th = cue(27, 'three'), go = cue(27, 'gods'), wh = cue(27, 'which'), qu = cue(27, 'quickest');
  const sweep = mix(480, 1440, (Math.sin((f - wh) / 12) + 1) / 2) * ramp(f, wh - 6, wh + 6) + 960 * (1 - ramp(f, wh - 6, wh + 6));
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 500}], [go, {z: 0.92, x: 960, y: 480}], [s1 + 10, {z: 0.95, x: 960, y: 480}]]);
  const ped = (x: number) => <path d={poly([[x - 150, 960], [x + 150, 960], [x + 120, 900], [x - 120, 900]])} fill="#c89a5a" filter="url(#p2)" />;
  return (
    <MStage f={f} mood="heaven" cam={cam} rings={{x: 960, y: 400}} lights={[{x: sweep, y: 520, r: 300, c: '#ffe8a0', k: 0.8}]}>
      {GROUND(960, '#3e2a14')}
      {[480, 960, 1440].map((x) => <g key={x}>{ped(x)}</g>)}
      <g opacity={out(f, th - 10, th + 4)}><Brahma x={480} y={900} f={f} s={0.82} /></g>
      <g opacity={out(f, th - 4, th + 10)}><Vishnu x={960} y={900} f={f} s={0.82} /></g>
      <g opacity={out(f, th + 2, th + 16)}><Shiva x={1440} y={900} f={f} s={0.82} /></g>
      <Ring x={sweep} y={520} r={220} k={lin(f, qu, qu + 24)} col="#fff0c0" />
      <Particles f={f} col="#ffd36b" n={24} o={0.5} speed={14} size={3} seed={80} />
    </MStage>
  );
}};

// 28-30: Narada does not hesitate. Shiva. Pleased by the smallest virtue, angered by the smallest fault.
const C7: SceneDef = {a: 28, render: (f, s0, s1) => {
  const he = cue(28, 'hesitate'), sh = cue(29, 'shiva'), pl = cue(30, 'pleased'), vi = cue(30, 'virtue'), an = cue(30, 'angered'), fa = cue(30, 'fault');
  const point = out(f, he - 4, sh);
  const gold = ramp(f, vi - 6, vi + 6) * (1 - ramp(f, an - 4, an + 4));
  const red = ramp(f, fa - 4, fa + 4);
  const cam = addShake(ck(f, [[s0, {z: 1.0, x: 860, y: 520}], [sh, {z: 1.05, x: 1100, y: 500}], [pl, {z: 1.2, x: 1260, y: 470}], [s1 + 10, {z: 1.25, x: 1260, y: 460}]]), shake(f, fa, 9, 12));
  return (
    <MStage f={f} mood={undefined} a="heaven" b="blood" k={red} cam={cam} rings={{x: 1260, y: 420}} lights={[{x: 1300, y: 500, r: 460, c: red > 0.3 ? '#ff4a1e' : '#ffd77a', k: 0.4 + 0.6 * Math.max(gold, red)}]}>
      {GROUND(980, '#3e2a14')}
      <Narada x={720} y={980} f={f} aR={[mix(14, 95, point), 0]} />
      <Shiva x={1300} y={980} f={f} halo={0.6 + 0.4 * gold + 0.4 * red} haloCol={red > 0.3 ? '#ff6a3a' : undefined} aR={[mix(20, 60, gold), 40]} />
      {/* a tiny flower for virtue, a tiny thorn for fault */}
      <g opacity={out(f, vi - 8, vi + 4) * (1 - ramp(f, an - 6, an + 4))} transform={`translate(1060 ${700 - 20 * Math.sin(f / 9)})`}>
        <path d={[0, 1, 2, 3, 4].map((i) => circ(20 * Math.cos((i * 2 * Math.PI) / 5), 20 * Math.sin((i * 2 * Math.PI) / 5), 16)).join('')} fill="#f0a0a8" filter="url(#p0)" />
        <path d={circ(0, 0, 10)} fill="#ffd36b" />
      </g>
      <g opacity={out(f, fa - 8, fa + 4)} transform={`translate(1060 ${700 - 20 * Math.sin(f / 9)})`}>
        <path d={poly([[-30, 10], [0, -40], [30, 10]])} fill="#3a1a14" filter="url(#p0)" />
      </g>
      {/* the third eye opens on 'fault' */}
      <g style={{mixBlendMode: 'screen'}} opacity={red} filter="url(#glow)"><path d={ell(1300, 980 - 535 - 16, 8, 14)} fill="#ff5a2a" /></g>
      <Ring x={1300} y={560} r={320} k={lin(f, sh, sh + 24)} col="#fff0c0" />
      <Particles f={f} col={red > 0.5 ? '#ff6a3a' : '#ffd36b'} n={24} o={0.5} speed={14} size={3} seed={81} />
    </MStage>
  );
}};

// 31-33: a warning. Ravana and Bana both won great powers from Shiva by praising him. And both turned those powers back on him.
const C8: SceneDef = {a: 31, render: (f, s0, s1) => {
  const wa = cue(31, 'warning'), ra = cue(32, 'ravana'), ba = cue(32, 'bana'), pw = cue(32, 'powers'), pr = cue(32, 'praising'), tu = cue(33, 'turned'), ba2 = cue(33, 'back');
  const turn = out(f, tu - 4, ba2 + 6);
  const kneel = turn < 0.5 ? 'kneel' : 'stand';
  const k = out(f, pw - 4, pr + 10) * (1 - turn);
  const cam = addShake(ck(f, [[s0, {z: 1.0, x: 960, y: 520}], [ra, {z: 0.95, x: 960, y: 520}], [tu, {z: 0.95, x: 960, y: 520}], [s1 + 10, {z: 1.1, x: 960, y: 480}]]), shake(f, ba2, 10, 14));
  return (
    <MStage f={f} mood={undefined} a="heaven" b="blood" k={turn} cam={cam} rings={{x: 960, y: 420}} lights={[{x: 960, y: 460, r: 400, c: '#ffd77a', k: 0.5 * (1 - turn)}, {x: 960, y: 600, r: 700, c: '#ff3a1a', k: 0.7 * turn}]}>
      {GROUND(990, '#3e2a14')}
      <Shiva x={960} y={990} f={f} s={0.95} aR={[mix(20, 90, k), 0]} aL={[mix(20, 90, k), 0]} tilt={-6 * turn} />
      <g opacity={out(f, ra - 10, ra + 6)}><Ravana x={460} y={990} f={f} pose={kneel as any} aR={turn > 0.5 ? [100, 0] : [140, -120]} aL={turn > 0.5 ? [40, 20] : [140, -120]} holdR={turn > 0.5 ? <Sword s={1.2} /> : undefined} /></g>
      <g opacity={out(f, ba - 10, ba + 6)}><Bana x={1460} y={990} f={f} flip pose={kneel as any} aR={turn > 0.5 ? [100, 0] : [140, -120]} aL={turn > 0.5 ? [40, 20] : [140, -120]} holdR={turn > 0.5 ? <Mace s={1.1} /> : undefined} /></g>
      <Stream p={[960, 600]} q={[460, 560]} f={f} k={k} o={k} />
      <Stream p={[960, 600]} q={[1460, 560]} f={f + 10} k={k} o={k} />
      <Ring x={960} y={560} r={600} k={lin(f, ba2, ba2 + 28)} col="#ff8a5a" w={14} />
      {void wa}
      <Particles f={f} col={turn > 0.5 ? '#ff6a3a' : '#ffd36b'} n={26} o={0.5} speed={16} size={3} seed={82} />
    </MStage>
  );
}};

// 34-35: Remember that. Vrika does not.
const C9: SceneDef = {a: 34, render: (f, s0, s1) => {
  const re = cue(34, 'remember'), vr = cue(35, 'vrika'), no = cue(35, 'not');
  const away = ramp(f, vr - 4, s1 + 10);
  const cam = ck(f, [[s0, {z: 1.1, x: 960, y: 500}], [vr, {z: 1.0, x: 960, y: 520}], [s1 + 10, {z: 0.95, x: 860, y: 520}]]);
  return (
    <MStage f={f} mood="void" cam={cam} rings={{x: 960, y: 420}} lights={[{x: 960, y: 420, r: 400, c: '#ffcf80', k: 0.5 + 0.4 * flashOf(f, re)}, {x: 960, y: 540, r: 900, c: '#c9b8ff', k: 0.3}]}>
      {GROUND(990, '#17141f')}
      {/* the warning as a fading paper memory */}
      <g opacity={0.6 * (1 - away)}>
        <Ravana x={560} y={700} s={0.4} f={f} o={0.7} aR={[100, 0]} holdR={<Sword s={1.2} />} />
        <Bana x={1360} y={700} s={0.4} f={f} flip o={0.7} aR={[100, 0]} holdR={<Mace s={1.1} />} />
      </g>
      <Vrika x={960 - 500 * away} y={990 - 8 * Math.abs(Math.sin(f / 6)) * away} f={f} flip={away > 0.02} />
      <Ring x={960} y={560} r={360} k={lin(f, no, no + 24)} col="#c8b8a8" />
      <Particles f={f} col="#a89a90" n={20} o={0.4} up={false} speed={10} size={4} seed={83} />
    </MStage>
  );
}};

export const BH2: SceneDef[] = [A1, A2, A3, A4, A5, A6, B1, B2, B3, B4, B5, B6, B7, C1, C2, C3, C4, C5, C6, C7, C8, C9];
void Halo; void C; void Ground; void bez; void Road;

void Stage; void lerpColor;
