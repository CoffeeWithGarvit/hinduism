import React from 'react';
import {Stage} from '../kit/Stage';
import {MStage} from './bh';
import {Figure, C} from '../kit/chars';
import {Particles, Ring, Clouds, Hills, Sword, Mace, Discus, Bolt, Manuscript, Flame} from '../kit/props';
import {Jackal} from '../kit/rkkit';
import {poly, circ, ell, ribbon, bez} from '../kit/geo';
import {cue} from '../lib/time';
import {ramp, out, pop, mix, lin, clamp, hash, lerpColor} from '../lib/anim';
import {SceneDef, ck, Stream} from './common';
import {Runner, Hand, Ridge, shake, addShake, Dust, Snags, Shatter, Streaks} from './bh';
import {COL, Shiva, Vrika, Vishnu, Mohini, Boy, God, Sage, Daksha, handAt, headAt, Altar, Road, Army, Spires, Canopy, Pyre, Ghost, Axe, Puff, Staff, Beads} from '../kit/bhkit';

const GROUND = (y: number, col: string) => <path d={poly([[-900, y], [2900, y], [2900, 2600], [-900, 2600]])} fill={col} filter="url(#p1)" />;
const flashOf = (f: number, t: number, len = 30) => ramp(f, t - 2, t + 3) * (1 - ramp(f, t + 6, t + len));
const Glow: React.FC<{x: number; y: number; r: number; k: number; col?: string}> = ({x, y, r, k, col = '#ffd36b'}) =>
  k <= 0.01 ? null : (
    <g style={{mixBlendMode: 'screen'}} opacity={clamp(k)}>
      <path d={circ(x, y, r)} fill={col} filter="url(#soft)" />
      <path d={circ(x, y, r * 0.3)} fill="#fff4d0" filter="url(#glow)" />
    </g>
  );
/** paper vignette bubble that pops on cue */
const Bubble: React.FC<{x: number; y: number; t: number; f: number; r?: number; children: React.ReactNode}> = ({x, y, t, f, r = 120, children}) => {
  const k = pop(f, t - 4, 14) * (f >= t - 4 ? 1 : 0);
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y + 6 * Math.sin(f / 12 + x)}) scale(${k})`}>
      <g filter="url(#p2)"><path d={circ(0, 0, r)} fill="#f3e6cc" /></g>
      {children}
    </g>
  );
};
/** the dusty road where the boy meets the demon */
const RoadSet: React.FC<{f: number}> = ({f}) => (
  <>
    <Hills y={740} amp={120} col="#e8a070" f={f} seed={12} />
    <Hills y={820} amp={70} col="#c8784a" f={f} seed={13} />
    {GROUND(900, '#a8603a')}
    <Road y={880} col="#d8a070" />
  </>
);

// 73-76: what weapon would you send against a hand like that? A discus? An army? Any warrior close enough to strike is close enough to be touched.
const G1: SceneDef = {a: 73, render: (f, s0, s1) => {
  const we = cue(73, 'weapon'), di = cue(74, 'discus'), ar = cue(75, 'army'), wa = cue(76, 'warrior'), st = cue(76, 'strike'), to = cue(76, 'touched');
  const dk = out(f, di - 6, di + 8) * (1 - ramp(f, ar - 6, ar + 4));
  const ak = out(f, ar - 4, ar + 20) * (1 - ramp(f, wa - 6, wa + 4));
  const wk = ramp(f, wa - 6, wa + 4);
  const charge = out(f, wa, st + 4);
  const dead = ramp(f, to, to + 14);
  const wx = mix(1500, 1080, charge);
  const cam = addShake(ck(f, [[s0, {z: 1.0, x: 960, y: 520}], [wa, {z: 1.0, x: 960, y: 520}], [to, {z: 1.15, x: 960, y: 520}], [s1 + 10, {z: 1.15, x: 960, y: 540}]]), shake(f, to, 10, 14));
  return (
    <MStage f={f} mood="blood" cam={cam} rings={{x: 960, y: 420}} lights={[{x: 960, y: 420, r: 300, c: '#ffd77a', k: dk}, {x: 780, y: 500, r: 300, c: '#ff4a1e', k: 0.5 * wk}]}>
      {GROUND(990, '#2a0f10')}
      {dk > 0.01 && <g transform={`translate(960 430) scale(${2.4 * dk}) rotate(${f * 12})`} opacity={dk}><Discus s={1} f={f} /></g>}
      <g opacity={ak}><Army y={990} f={f} k={ak} n={11} s={0.62} /></g>
      <g opacity={1 - ramp(f, di - 8, di)}><Hand x={960} y={620} s={0.8} f={f} glow={1} /></g>
      <g opacity={wk}>
        <Vrika x={760} y={990} f={f} aR={[mix(30, 95, ramp(f, st, to)), 0]} />
        <g transform={`rotate(${80 * dead} ${wx} 990)`} opacity={1 - 0.6 * dead}>
          <Figure x={wx} y={990} s={0.9} d={2} f={f} flip skin="#a8703e" cloth="#3a3030" cloth2="#8a6a2a" head="turban" aR={[mix(40, 160, charge) - 90 * ramp(f, st - 2, st + 4), 0]} holdR={<Sword s={1.2} />} />
        </g>
      </g>
      <Ring x={960} y={480} r={300} k={lin(f, to, to + 24)} col="#ff8a5a" />
      {void we}
      <Particles f={f} col="#ff6a3a" n={24} o={0.5} speed={24} size={3} seed={101} />
    </MStage>
  );
}};

// 77-78: Vishnu sends no weapon. He sends a boy.
const G2: SceneDef = {a: 77, render: (f, s0, s1) => {
  const no = cue(77, 'no'), we = cue(77, 'weapon'), bo = cue(78, 'boy');
  const fall = ramp(f, no - 4, we + 14);
  const bk = out(f, bo - 8, bo + 12);
  const cam = ck(f, [[s0, {z: 0.95, x: 960, y: 500}], [bo, {z: 1.1, x: 1100, y: 600}], [s1 + 10, {z: 1.25, x: 1100, y: 640}]]);
  return (
    <MStage f={f} mood="heaven" cam={cam} rings={{x: 960, y: 400}} lights={[{x: 1100, y: 640, r: 360, c: COL.fire, k: 0.8 * bk}]}>
      {GROUND(990, '#3e2a14')}
      <Vishnu x={600} y={990} f={f} s={0.95} aR={[mix(20, 70, bk), 20]} />
      {[[860, 360, <Sword s={1.2} />], [1000, 300, <Mace s={1.1} />], [1140, 380, <Sword s={1.0} />]].map(([x, y, w], i) => (
        <g key={i} opacity={1 - fall} transform={`translate(${x as number} ${(y as number) + 600 * fall * fall}) rotate(${30 + 120 * fall * (i - 1)})`}><g filter="url(#p2)">{w as any}</g></g>
      ))}
      <g opacity={bk} transform={`translate(0 ${100 * (1 - bk)})`}><Boy x={1100} y={990} f={f} /></g>
      <Ring x={1100} y={700} r={300} k={lin(f, bo, bo + 26)} col={COL.fire} />
      <Particles f={f} col="#ffd36b" n={26} o={0.5} speed={14} size={3} seed={102} />
    </MStage>
  );
}};

// 79-81: a young student, a brahmachari. A belt of grass, a deerskin, a staff, prayer beads. He glows like fire.
const G3: SceneDef = {a: 79, render: (f, s0, s1) => {
  const st = cue(79, 'student'), br = cue(79, 'brahmachari'), gr = cue(80, 'grass'), de = cue(80, 'deerskin'), sf = cue(80, 'staff'), pr = cue(80, 'prayer'), gl = cue(81, 'glows'), fi = cue(81, 'fire');
  const hp = headAt(960, 990, 1.25);
  const glow = ramp(f, gl - 4, fi + 6);
  const pt = (t: number) => out(f, t - 4, t + 8);
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 560}], [gr, {z: 1.35, x: 960, y: 760}], [de, {z: 1.25, x: 960, y: 700}], [sf, {z: 1.1, x: 1060, y: 620}], [pr, {z: 1.25, x: 860, y: 700}], [gl, {z: 0.95, x: 960, y: 560}], [s1 + 10, {z: 1.0, x: 960, y: 540}]]);
  return (
    <MStage f={f} mood={undefined} a="dawn" b="forge" k={glow} cam={cam} rings={{x: 960, y: 420}} lights={[{x: 960, y: 560, r: 500, c: COL.fire, k: 0.3 + 1.0 * glow}]}>
      {GROUND(990, lerpColor('#a8603a', '#2a1418', glow))}
      {glow > 0.01 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Flame key={i} x={960 + 330 * Math.cos(Math.PI + (i * Math.PI) / 7)} y={640 + 330 * Math.sin(Math.PI + (i * Math.PI) / 7) + 200} w={90} h={170 * glow} f={f + i * 9} seed={i} o={glow * 0.85} />)}
      <Figure x={960} y={990} s={1.25} d={2} f={f} skin={COL.boy} cloth={pt(de) > 0.5 ? COL.deer : '#e9dfcf'} cloth2={pt(gr) > 0.1 ? COL.grass : '#e9dfcf'} head="bun"
        halo={glow} haloCol={COL.fire} holdR={pt(sf) > 0.05 ? <g opacity={pt(sf)}><Staff /></g> : undefined} aR={[16, 10]} holdL={pt(pr) > 0.05 ? <g opacity={pt(pr)}><Beads s={1.2} /></g> : undefined} />
      {[gr, de, sf, pr].map((t, i) => <Ring key={i} x={[960, 960, 1130, 800][i]} y={[640, 760, 600, 760][i]} r={160} k={lin(f, t, t + 20)} col="#fff0c0" />)}
      {void st}{void br}
      <Particles f={f} col="#ffb43a" n={30} o={0.4 + 0.4 * glow} speed={30} size={3} seed={103} />
    </MStage>
  );
}};

// 82: he walks out onto the road, right into the demon's path, and bows to him
const G4: SceneDef = {a: 82, render: (f, s0, s1) => {
  const wa = cue(82, 'walks'), ro = cue(82, 'road'), pa = cue(82, 'path'), bo = cue(82, 'bows');
  const bx = mix(1500, 1180, out(f, wa - 6, pa + 4));
  const vx = mix(200, 720, out(f, s0, bo));
  const bow = out(f, bo - 4, bo + 12);
  const cam = ck(f, [[s0, {z: 0.95, x: 1100, y: 560}], [pa, {z: 0.95, x: 960, y: 560}], [bo, {z: 1.15, x: 960, y: 600}], [s1 + 10, {z: 1.2, x: 980, y: 600}]]);
  return (
    <MStage f={f} mood="dawn" cam={cam} rings={{x: 960, y: 420}} lights={[{x: bx, y: 700, r: 280, c: COL.fire, k: 0.6}]}>
      <RoadSet f={f} />
      <Vrika x={vx} y={990 - 8 * Math.abs(Math.sin(f / 6)) * (1 - bow)} f={f} />
      <Boy x={bx} y={990 - 5 * Math.abs(Math.sin(f / 6)) * (1 - bow)} f={f} flip bend={30 * bow} aL={[mix(20, 60, bow), 60]} />
      <Ring x={bx} y={800} r={200} k={lin(f, bo, bo + 22)} col="#fff0c0" />
      {void ro}
      <Particles f={f} col="#fff4d8" n={20} o={0.4} speed={10} size={3} seed={104} />
    </MStage>
  );
}};

// 83-86: You look exhausted, friend. You have come a long way. Rest a moment. Tell me, what are you trying to do?
const H1: SceneDef = {a: 83, render: (f, s0, s1) => {
  const ex = cue(83, 'exhausted'), lo = cue(84, 'long'), re = cue(85, 'rest'), wh = cue(86, 'what');
  const tired = ramp(f, ex - 6, ex + 10);
  const sit = out(f, re - 4, re + 14);
  const cam = ck(f, [[s0, {z: 1.1, x: 860, y: 520}], [lo, {z: 0.95, x: 960, y: 540}], [re, {z: 1.0, x: 900, y: 580}], [wh, {z: 1.15, x: 1100, y: 600}], [s1 + 10, {z: 1.2, x: 1120, y: 600}]]);
  return (
    <MStage f={f} mood="dawn" cam={cam} rings={{x: 960, y: 420}} lights={[{x: 1220, y: 700, r: 260, c: COL.fire, k: 0.5}]}>
      <RoadSet f={f} />
      <path d={ell(760, 990, 150, 40) + ell(760, 960, 120, 60)} fill="#8a6a5a" filter="url(#p2)" />
      <Vrika x={760} y={sit > 0.5 ? 940 : 990} f={f} pose={sit > 0.5 ? 'sit' : 'stand'} bend={10 * tired + 4 * Math.sin(f / 5) * tired} aL={[20, 20]} aR={[20, 20]} />
      <Boy x={1220} y={990} f={f} flip aL={[mix(20, 70, ramp(f, wh - 6, wh + 6)), 50]} />
      <Ring x={760} y={700} r={260} k={lin(f, lo, lo + 22)} col="#fff0c0" />
      <Particles f={f} col="#fff4d8" n={20} o={0.4} speed={10} size={3} seed={105} />
    </MStage>
  );
}};

// 87-88: Picture it. A demon who has just chased the god of destruction across the universe, and a boy who wants to hear all about it.
const H2: SceneDef = {a: 87, render: (f, s0, s1) => {
  const pi = cue(87, 'picture'), ch = cue(88, 'chased'), un = cue(88, 'universe'), bo = cue(88, 'boy'), he = cue(88, 'hear');
  const mem = out(f, ch - 10, un + 10) * (1 - 0.6 * ramp(f, bo - 4, bo + 10));
  const cam = ck(f, [[s0, {z: 0.85, x: 960, y: 520}], [un, {z: 0.8, x: 960, y: 480}], [bo, {z: 1.2, x: 1200, y: 720}], [s1 + 10, {z: 1.3, x: 1200, y: 740}]]);
  return (
    <MStage f={f} mood="void" cam={cam} rings={{x: 960, y: 360}} lights={[{x: 1200, y: 800, r: 240, c: COL.fire, k: 0.7}]}>
      <Particles f={f} col="#e8dcff" n={50} o={0.5} speed={5} size={2.5} seed={106} />
      {/* the chase painted across the sky */}
      <g opacity={mem}>
        <Runner x={mix(200, 1700, ((f - s0) / 220) % 1)} y={420} s={0.3} f={f} ph={(f * 28) / 60} />
        <Jackal x={mix(-100, 1400, ((f - s0) / 220) % 1)} y={430} s={0.8} f={f} />
      </g>
      {GROUND(990, '#1a1530')}
      <Vrika x={700} y={990} f={f} s={1.5} />
      <Boy x={1200} y={990} f={f} s={0.5} flip aL={[40, 60]} />
      <Ring x={1200} y={820} r={180} k={lin(f, he, he + 22)} col={COL.fire} />
      {void pi}
    </MStage>
  );
}};

// 89-93: Vrika is tired, and flattered, and he tells him everything. The fire. The axe. The boon. The chase.
const H3: SceneDef = {a: 89, render: (f, s0, s1) => {
  const fl = cue(89, 'flattered'), ev = cue(89, 'everything'), fi = cue(90, 'fire'), ax = cue(91, 'axe'), bo = cue(92, 'boon'), ch = cue(93, 'chase');
  const talk = Math.sin(f / 5) * ramp(f, ev - 6, ev + 6);
  const cam = ck(f, [[s0, {z: 1.0, x: 900, y: 560}], [fi, {z: 0.95, x: 960, y: 480}], [s1 + 10, {z: 1.0, x: 960, y: 460}]]);
  return (
    <MStage f={f} mood="dawn" cam={cam} rings={{x: 900, y: 420}} lights={[{x: 900, y: 360, r: 500, c: '#fff0c0', k: 0.4}]}>
      <RoadSet f={f} />
      <Vrika x={620} y={990} f={f} aR={[60 + 40 * talk, 20 + 20 * talk]} aL={[30 - 20 * talk, 40]} tilt={4 * talk} bend={-4 * ramp(f, fl - 6, fl + 6)} />
      <Boy x={1340} y={990} f={f} flip />
      <Bubble x={560} y={260} t={fi} f={f}><Flame x={0} y={60} w={110} h={150} f={f} /></Bubble>
      <Bubble x={840} y={200} t={ax} f={f}><g transform="rotate(-30)"><Axe s={0.45} /></g></Bubble>
      <Bubble x={1120} y={240} t={bo} f={f}><Hand x={0} y={70} s={0.3} f={f} glow={1} /></Bubble>
      <Bubble x={1400} y={300} t={ch} f={f}><Runner x={10} y={80} s={0.22} f={f} ph={(f * 28) / 60} /></Bubble>
      <Particles f={f} col="#fff4d8" n={20} o={0.4} speed={10} size={3} seed={107} />
    </MStage>
  );
}};

// 94-95: the boy listens. Then he frowns.
const H4: SceneDef = {a: 94, render: (f, s0, s1) => {
  const li = cue(94, 'listens'), fr = cue(95, 'frowns');
  const frown = ramp(f, fr - 4, fr + 10);
  const cam = ck(f, [[s0, {z: 1.3, x: 1100, y: 560}], [fr, {z: 1.6, x: 1100, y: 520}], [s1 + 10, {z: 1.7, x: 1100, y: 520}]]);
  return (
    <MStage f={f} mood={undefined} a="dawn" b="storm" k={frown} cam={cam} rings={{x: 1100, y: 420}} lights={[{x: 1100, y: 560, r: 300, c: COL.fire, k: 0.6 * (1 - 0.6 * frown)}]}>
      <RoadSet f={f} />
      <Boy x={1100} y={990} f={f} s={0.9} flip tilt={8 * Math.sin(f / 30) * (1 - frown) - 10 * frown} glow={1 - 0.6 * frown} aL={[mix(20, 120, frown), mix(40, 120, frown)]} />
      <Ring x={1100} y={500} r={200} k={lin(f, fr, fr + 20)} col="#d8ecff" />
      {void li}
    </MStage>
  );
}};

// 96-98: You believed him? Shiva? Don't you know what he is?
const H5: SceneDef = {a: 96, render: (f, s0, s1) => {
  const be = cue(96, 'believed'), sh = cue(97, 'shiva'), kn = cue(98, 'know'), wh = cue(98, 'he');
  const doubt = ramp(f, sh - 6, sh + 10);
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 520}], [sh, {z: 0.95, x: 960, y: 460}], [s1 + 10, {z: 1.05, x: 900, y: 500}]]);
  return (
    <MStage f={f} mood="storm" cam={cam} rings={{x: 960, y: 300}} lights={[{x: 960, y: 260, r: 400, c: '#d8ecff', k: 0.4 * doubt}]}>
      <RoadSet f={f} />
      {/* Shiva's image above them, cracking */}
      <g opacity={doubt * (0.8 - 0.3 * ramp(f, kn, wh + 10))}>
        <Shiva x={960} y={520} s={0.45} f={f} halo={0.6 - 0.4 * ramp(f, kn, wh + 10)} />
        <path d={ribbon([[960, 260], [980, 320], [950, 380], [975, 450]], 6 * ramp(f, kn - 4, wh + 6), 2)} fill="#142430" />
      </g>
      <Vrika x={660} y={990} f={f} tilt={-6 * doubt} />
      <Boy x={1300} y={990} f={f} flip aL={[mix(30, 95, ramp(f, be - 6, be + 6)), 0]} />
      <Particles f={f} col="#d8ecff" n={20} o={0.4} up={false} speed={10} size={3} seed={108} />
    </MStage>
  );
}};

// 99-101: Daksha cursed him long ago. He lives with ghosts and goblins in the burning grounds. Why would anything he says be true?
const H6: SceneDef = {a: 99, render: (f, s0, s1) => {
  const da = cue(99, 'daksha'), cu = cue(99, 'cursed'), gh = cue(100, 'ghosts'), bu = cue(100, 'burning'), tr = cue(101, 'true');
  const curseK = out(f, cu - 4, cu + 10) * (1 - ramp(f, gh - 10, gh));
  const grounds = ramp(f, gh - 10, gh + 4);
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 520}], [gh, {z: 0.95, x: 960, y: 540}], [tr, {z: 1.1, x: 960, y: 520}], [s1 + 10, {z: 1.15, x: 960, y: 520}]]);
  return (
    <MStage f={f} mood={undefined} a="blood" b="dark" k={grounds} cam={cam} rings={{x: 960, y: 420}} lights={[{x: 960, y: 760, r: 600, c: '#ff8a2a', k: 0.5 * grounds}, {x: 1300, y: 520, r: 300, c: '#ff3a1a', k: curseK}]}>
      {GROUND(990, '#1c1418')}
      <g opacity={1 - grounds}>
        <Daksha x={560} y={990} f={f} o={out(f, da - 10, da + 4)} aR={[mix(20, 95, curseK), 0]} />
        <Shiva x={1360} y={990} f={f} flip />
        {curseK > 0.01 && <path d={ribbon(bez([760, 520], [960, 380 + 30 * Math.sin(f / 4)], [1120, 420 - 30 * Math.sin(f / 5)], [1320, 470], 26, curseK), 14, 4)} fill="#ff5a2a" filter="url(#glow)" />}
      </g>
      <g opacity={grounds}>
        <Pyre x={460} y={990} f={f} s={1.0} />
        <Pyre x={1480} y={990} f={f + 30} s={0.9} />
        {[0, 1, 2, 3, 4].map((i) => <Ghost key={i} x={[300, 700, 1200, 1620, 960][i]} y={[760, 640, 700, 780, 560][i]} f={f} s={[0.9, 0.7, 0.8, 0.7, 0.6][i]} o={0.6 * out(f, gh - 8 + i * 4, gh + 8 + i * 4)} />)}
        <Shiva x={960} y={990} f={f} s={0.8} halo={0.4} pose="sit" aL={[40, 100]} aR={[40, 100]} />
      </g>
      <Ring x={960} y={560} r={360} k={lin(f, tr, tr + 24)} col="#d8ccc0" />
      {void bu}
      <Particles f={f} col="#a89a90" n={30} o={0.5} up={false} speed={10} size={4} seed={109} />
    </MStage>
  );
}};

// 102-105: the trap closes, gently. If you trust him, test it. Put your hand on your own head. If his word is a lie, you can go back and kill the liar.
const I1: SceneDef = {a: 102, render: (f, s0, s1) => {
  const tr = cue(102, 'trap'), ge = cue(102, 'gently'), te = cue(103, 'test'), pu = cue(104, 'put'), he = cue(104, 'head'), li = cue(105, 'lie'), ki = cue(105, 'kill'), lr = cue(105, 'liar');
  const ring = out(f, tr - 4, ge + 20);
  const show = out(f, pu - 6, he + 4) * (1 - ramp(f, li, li + 14));
  const look = ramp(f, he, he + 20);
  const cam = ck(f, [[s0, {z: 0.95, x: 960, y: 520}], [pu, {z: 1.0, x: 1100, y: 520}], [li, {z: 1.15, x: 760, y: 480}], [s1 + 10, {z: 1.2, x: 760, y: 470}]]);
  const rr = 700 - 380 * ring;
  return (
    <MStage f={f} mood="storm" cam={cam} rings={{x: 760, y: 420}} lights={[{x: 1240, y: 640, r: 300, c: COL.fire, k: 0.5}, {x: 760, y: 500, r: 400, c: '#ff4a1e', k: 0.3 * look}]}>
      <RoadSet f={f} />
      {/* the noose of light tightening slowly around the demon */}
      {ring > 0.01 && <path d={ell(760, 640, rr, rr * 0.9)} fill="none" stroke="#ffd36b" strokeWidth={8} opacity={0.6 * ring} filter="url(#glow)" />}
      <Vrika x={760} y={990} f={f} aR={[mix(20, 60, look), mix(20, 90, look)]} tilt={8 * look} />
      <Boy x={1240} y={990} f={f} flip aL={show > 0.01 ? [mix(20, 165, show), mix(40, -150, show)] : [20, 40]} />
      <Glow x={handAt(760, 990, 1.05, [mix(20, 60, look), mix(20, 90, look)])[0]} y={handAt(760, 990, 1.05, [mix(20, 60, look), mix(20, 90, look)])[1]} r={60} k={0.5 + 0.3 * look} col="#ff6a2a" />
      <Ring x={760} y={460} r={300} k={lin(f, lr, lr + 22)} col="#ff8a5a" />
      {void te}{void ki}
      <Particles f={f} col="#d8ecff" n={20} o={0.3} up={false} speed={10} size={3} seed={110} />
    </MStage>
  );
}};

// 106-109: Think about what the boy has done. He has not fought. He has not touched him. He has only planted one small doubt, and given the demon's own pride a job to do.
const I2: SceneDef = {a: 106, render: (f, s0, s1) => {
  const th = cue(106, 'think'), fo = cue(107, 'fought'), to = cue(108, 'touched'), pl = cue(109, 'planted'), do_ = cue(109, 'doubt'), pr = cue(109, 'pride'), jo = cue(109, 'job');
  const vine = out(f, do_ - 4, jo + 20);
  const cross = (t: number) => out(f, t - 2, t + 10);
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 520}], [pl, {z: 1.1, x: 960, y: 640}], [pr, {z: 0.95, x: 860, y: 520}], [s1 + 10, {z: 1.05, x: 800, y: 480}]]);
  const vp = bez([980, 990], [900, 800], [700, 700], [760, 470], 30, vine);
  return (
    <MStage f={f} mood="dawn" cam={cam} rings={{x: 960, y: 420}} lights={[{x: 980, y: 960, r: 200, c: '#ffd36b', k: flashOf(f, pl, 40)}]}>
      <RoadSet f={f} />
      <Vrika x={760} y={990} f={f} tilt={6 * vine} />
      <Boy x={1260} y={990} f={f} flip aL={[mix(20, 50, ramp(f, pl - 6, pl + 4)), 40]} />
      {/* not fought: a sword struck out; not touched: a hand struck out */}
      <g opacity={out(f, fo - 6, fo + 4) * (1 - ramp(f, pl - 10, pl))} transform="translate(1000 300)">
        <g transform="rotate(30)"><Sword s={0.8} /></g>
        <path d={ribbon([[-90, -90], [90, 90]], 14 * cross(fo), 14)} fill="#c8342a" />
      </g>
      <g opacity={out(f, to - 6, to + 4) * (1 - ramp(f, pl - 10, pl))} transform="translate(1300 300)">
        <path d={circ(0, 0, 50)} fill="#c08050" />
        <path d={ribbon([[-90, -90], [90, 90]], 14 * cross(to), 14)} fill="#c8342a" />
      </g>
      {/* the seed and the dark vine climbing to his head */}
      <path d={circ(980, 985, 10 * out(f, pl - 4, pl + 6))} fill="#5a3a22" />
      {vine > 0.01 && <path d={ribbon(vp, 18, 6)} fill="#2a3a2a" filter="url(#p1)" />}
      <Ring x={760} y={470} r={200} k={lin(f, pr, pr + 22)} col="#ff8a5a" />
      {void th}
      <Particles f={f} col="#fff4d8" n={18} o={0.4} speed={10} size={3} seed={111} />
    </MStage>
  );
}};

// 110-112: Vrika stands on the road. The god he hunted is gone. The boy is waiting.
const I3: SceneDef = {a: 110, render: (f, s0, s1) => {
  const st = cue(110, 'stands'), go = cue(111, 'gone'), bo = cue(112, 'boy'), wa = cue(112, 'waiting');
  const gone = ramp(f, go - 8, go + 10);
  const cam = ck(f, [[s0, {z: 0.8, x: 960, y: 520}], [go, {z: 0.85, x: 960, y: 500}], [bo, {z: 1.0, x: 1100, y: 560}], [s1 + 10, {z: 1.05, x: 1000, y: 540}]]);
  return (
    <MStage f={f} mood="storm" cam={cam} rings={{x: 960, y: 420}} lights={[{x: 1300, y: 700, r: 260, c: COL.fire, k: 0.6}]}>
      <Hills y={740} amp={120} col="#335266" f={f} seed={12} />
      {GROUND(900, '#1b2f3e')}
      <Road y={880} col="#3d5e72" />
      <g opacity={0.6 * (1 - gone)}><Shiva x={1500} y={700} s={0.3} f={f} /></g>
      <Vrika x={760} y={990} f={f} />
      <Boy x={1300} y={990} f={f} flip o={out(f, bo - 10, bo + 6)} />
      {void st}{void wa}
      <Particles f={f} col="#d8ecff" n={30} o={0.4} up={false} speed={14} size={3} seed={112} />
    </MStage>
  );
}};

// 113: slowly, the wolf lifts the hand that could kill anything in creation, and places it on his own head
const I4: SceneDef = {a: 113, render: (f, s0, s1) => {
  const sl = cue(113, 'slowly'), li = cue(113, 'lifts'), ki = cue(113, 'kill'), cr = cue(113, 'creation'), pl = cue(113, 'places'), he = cue(113, 'head');
  const lift = ramp(f, li - 4, he + 6);
  const aR: [number, number] = [mix(20, 165, lift), mix(20, -150, lift)];
  const hp = handAt(900, 990, 1.2, aR, 'R');
  const hd = headAt(900, 990, 1.2);
  const beat = Math.pow(Math.max(0, Math.sin(f / 6)), 8);
  const cam = ck(f, [[s0, {z: 1.0, x: 900, y: 560}], [li, {z: 1.0, x: 900, y: 540}], [he, {z: 1.5, x: 900, y: hd[1] + 60}], [s1 + 10, {z: 1.6, x: 900, y: hd[1] + 50}]]);
  return (
    <MStage f={f} mood="blood" cam={cam} rings={{x: 900, y: 380}} lights={[{x: hp[0], y: hp[1], r: 360, c: '#ff4a1e', k: 0.6 + 0.3 * beat}, {x: 900, y: 600, r: 900, c: '#ff6a3a', k: 0.35}]}>
      {GROUND(990, '#200a0b')}
      <Vrika x={900} y={990} f={f} s={1.2} aR={aR} tilt={4 * lift} />
      <Glow x={hp[0]} y={hp[1]} r={90} k={0.8 + 0.2 * beat} col="#ff6a2a" />
      <Ring x={hd[0]} y={hd[1]} r={160} k={lin(f, pl, pl + 22)} col="#ff8a5a" />
      {void sl}{void ki}{void cr}
      <Particles f={f} col="#ff6a3a" n={20} o={0.5} speed={20} size={3} seed={113} />
    </MStage>
  );
}};

// 114-115: his head bursts apart, as if a thunderbolt had struck it. His body falls in the road.
const I5: SceneDef = {a: 114, render: (f, s0, s1) => {
  const bu = cue(114, 'bursts'), th = cue(114, 'thunderbolt'), fa = cue(115, 'falls'), ro = cue(115, 'road');
  const hd = headAt(900, 990, 1.2);
  const dead = f >= bu;
  const fall = ramp(f, fa - 6, fa + 10);
  const cam = addShake(ck(f, [[s0, {z: 1.5, x: 900, y: hd[1] + 60}], [bu, {z: 1.4, x: 900, y: hd[1] + 80}], [fa, {z: 1.0, x: 960, y: 600}], [s1 + 10, {z: 0.95, x: 960, y: 620}]]), shake(f, bu, 24, 20), shake(f, th, 12, 14), shake(f, fa + 8, 10, 14));
  const flash = flashOf(f, bu, 40);
  return (
    <MStage f={f} mood="blood" cam={cam} rings={{x: 900, y: 380}} lights={[{x: hd[0], y: hd[1], r: 500, c: '#fff0c0', k: 2 * flash}, {x: hd[0], y: hd[1], r: 400, c: '#ff4a1e', k: 0.5}, {x: 900, y: 600, r: 900, c: '#ff6a3a', k: 0.35}]}>
      {GROUND(990, '#200a0b')}
      <Bolt x={hd[0] + 80} y={-400} ang={Math.PI / 2 + 0.1} len={hd[1] + 400} f={f} k={flashOf(f, bu - 1, 12)} seed={3} />
      <Bolt x={hd[0] - 200} y={-300} ang={Math.PI / 2 - 0.3} len={500} f={f} k={flashOf(f, th, 12)} seed={5} />
      <g transform={`rotate(${-82 * fall} ${900} 990)`}>
        <Vrika x={900} y={990} f={f} s={1.2} aR={dead ? [60, 20] : [165, -150]} headless={dead} />
      </g>
      <Shatter x={hd[0]} y={hd[1]} t={bu} f={f} col={COL.demon} n={24} s={1.6} />
      <Ring x={hd[0]} y={hd[1]} r={900} k={lin(f, bu, bu + 30)} col="#fff0c0" w={22} />
      <Ring x={900} y={990} r={600} k={lin(f, fa + 8, fa + 34)} col="#ff8a5a" w={12} />
      {void ro}
      <Particles f={f} col="#ff6a3a" n={30} o={0.6} speed={30} size={3} seed={114} />
    </MStage>
  );
}};

// 116-117: from the sky, the gods who had stood silent the whole time cry out victory. Sages and ancestors shower the road with flowers.
const I6: SceneDef = {a: 116, render: (f, s0, s1) => {
  const sk = cue(116, 'sky'), go = cue(116, 'gods'), si = cue(116, 'silent'), vi = cue(116, 'victory'), sa = cue(117, 'sages'), fl = cue(117, 'flowers');
  const cheer = ramp(f, vi - 4, vi + 8);
  const petals = ramp(f, sa - 10, fl + 10);
  const cam = ck(f, [[s0, {z: 0.9, x: 960, y: 420}], [vi, {z: 0.95, x: 960, y: 400}], [sa, {z: 0.9, x: 960, y: 520}], [s1 + 10, {z: 0.95, x: 960, y: 560}]]);
  return (
    <MStage f={f} mood="heaven" cam={cam} rings={{x: 960, y: 300}} lights={[{x: 960, y: 260, r: 800, c: '#ffe8a0', k: 0.4 + 0.6 * cheer}]}>
      <Clouds f={f} y={480} col="#835c2c" n={10} r={160} seed={8} />
      {Array.from({length: 7}, (_, i) => (
        <g key={i} opacity={out(f, go - 10 + i * 3, go + 6 + i * 3)}>
          <God i={i} x={260 + i * 233} y={470 - 20 * cheer * Math.abs(Math.sin(f / 5 + i))} s={0.42} f={f + i * 7} aR={[mix(12, 160, cheer), mix(8, -20, cheer)]} aL={[mix(12, 160, cheer), mix(8, -20, cheer)]} />
        </g>
      ))}
      <g opacity={out(f, sa - 8, sa + 8)}>{[0, 1, 2, 3].map((i) => <Sage key={i} i={i} x={[180, 520, 1400, 1740][i]} y={700} s={0.36} f={f + i * 5} aR={[140, -30]} />)}</g>
      <Hills y={900} amp={60} col="#5f411f" f={f} seed={14} />
      {GROUND(990, '#3e2a14')}
      <g opacity={0.6}><Figure x={960} y={990} s={1.0} d={1} f={0} skin={COL.demon} cloth={COL.dCloth} cloth2={COL.dCloth2} headless collar aR={[60, 20]} /></g>
      <Particles f={f} col="#f0a0a8" n={60} o={petals} up={false} speed={26} size={6} seed={115} kind="leaf" />
      <Particles f={f} col="#ffd36b" n={40} o={petals} up={false} speed={20} size={5} seed={116} kind="leaf" />
      <Ring x={960} y={400} r={800} k={lin(f, vi, vi + 30)} col="#fff0c0" w={18} />
      {void sk}{void si}
    </MStage>
  );
}};

// 118-121: Vishnu turns to Shiva. This wicked man was killed by his own sins. Whoever offends the great never comes to good. And whoever offends the lord of the universe, how could he?
const J1: SceneDef = {a: 118, render: (f, s0, s1) => {
  const vi = cue(118, 'vishnu'), tu = cue(118, 'turns'), wi = cue(119, 'wicked'), si = cue(119, 'sins'), gr = cue(120, 'great'), lo = cue(121, 'lord'), un = cue(121, 'universe');
  const vk = out(f, s0, vi + 10);
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 520}], [wi, {z: 1.1, x: 760, y: 480}], [gr, {z: 1.0, x: 960, y: 500}], [lo, {z: 1.15, x: 1200, y: 460}], [s1 + 10, {z: 0.95, x: 960, y: 500}]]);
  return (
    <MStage f={f} mood="dawn" cam={cam} rings={{x: 960, y: 400}} lights={[{x: 700, y: 440, r: 360, c: '#9ab8ff', k: 0.5}, {x: 1240, y: 440, r: 360, c: '#ffd77a', k: 0.5 + 0.5 * flashOf(f, lo, 40)}]}>
      <Hills y={760} amp={110} col="#e8a070" f={f} seed={15} />
      {GROUND(990, '#a8603a')}
      <g opacity={vk}><Vishnu x={700} y={990} f={f} aR={[mix(20, 70, ramp(f, wi - 6, wi + 6)), 30]} /></g>
      <Shiva x={1240} y={990} f={f} flip />
      <Particles f={f} col="#f0a0a8" n={30} o={0.5} up={false} speed={14} size={5} seed={117} kind="leaf" />
      <Ring x={1240} y={460} r={360} k={lin(f, un, un + 26)} col="#fff0c0" />
      {void tu}{void si}
    </MStage>
  );
}};

// 122-123: the Bhagavata ends the chapter with a promise. Whoever hears this story is freed from their enemies.
const J2: SceneDef = {a: 122, render: (f, s0, s1) => {
  const bh = cue(122, 'bhagavata'), pr = cue(122, 'promise'), he = cue(123, 'hears'), fr = cue(123, 'freed'), en = cue(123, 'enemies');
  const brk = ramp(f, fr - 2, fr + 16);
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 560}], [he, {z: 0.95, x: 960, y: 520}], [s1 + 10, {z: 1.05, x: 960, y: 500}]]);
  return (
    <MStage f={f} mood="heaven" cam={cam} rings={{x: 960, y: 420}} lights={[{x: 960, y: 700, r: 520, c: '#fff0c0', k: 0.4 + 0.5 * ramp(f, pr - 6, pr + 6)}]}>
      <Manuscript x={960} y={760} s={1.4} glow={0.6 + 0.4 * ramp(f, pr, pr + 10)} />
      {/* a chain above the page: it breaks on 'freed' */}
      {Array.from({length: 9}, (_, i) => {
        const x = 560 + i * 100, side = i < 4.5 ? -1 : 1;
        return <path key={i} d={ell(x + side * 300 * brk * brk, 380 + 500 * brk * brk * (0.5 + hash(1, i, 1)), 46, 26)} fill="none" stroke="#7a6a5a" strokeWidth={14} opacity={1 - ramp(f, fr + 10, fr + 30)} transform={`rotate(${(i % 2 ? 80 : 0) + 200 * brk * side} ${x} 380)`} />;
      })}
      <Ring x={960} y={380} r={600} k={lin(f, fr, fr + 28)} col="#fff0c0" w={16} />
      {void bh}{void en}
      <Particles f={f} col="#ffd36b" n={30} o={0.5} speed={16} size={3} seed={118} />
    </MStage>
  );
}};

// 124-126: Over the centuries, the story kept moving. The boy became Mohini. The shattered head became a pile of ash.
const K1: SceneDef = {a: 124, render: (f, s0, s1) => {
  const ce = cue(124, 'centuries'), mo = cue(124, 'moving'), bo = cue(125, 'boy'), mh = cue(125, 'mohini'), sh = cue(126, 'shattered'), as = cue(126, 'ash');
  const m = ramp(f, bo + 4, mh + 4);
  const spin = Math.abs(Math.cos(Math.PI * m));
  const a = ramp(f, sh + 4, as + 6);
  const cam = ck(f, [[s0, {z: 0.95, x: 960, y: 520}], [bo, {z: 1.1, x: 700, y: 560}], [sh, {z: 1.1, x: 1240, y: 640}], [s1 + 10, {z: 1.15, x: 1240, y: 660}]]);
  return (
    <MStage f={f} mood="dawn" cam={cam} rings={{x: 960, y: 420}} lights={[{x: 700, y: 600, r: 300, c: m > 0.5 ? '#ffb0c0' : COL.fire, k: 0.6}]}>
      <Particles f={f} col="#fff4d8" n={30} o={0.5} speed={8} size={3} seed={119} />
      {/* the turning wheel of the years */}
      <path d={ribbon(bez([200, 260], [700, 180], [1200, 180], [1720, 260], 30, out(f, ce - 6, mo + 10)), 8, 8)} fill="#c8784a" opacity={0.7} />
      {GROUND(990, '#a8603a')}
      <g transform={`translate(700 0) scale(${Math.max(0.04, spin)} 1) translate(-700 0)`}>
        {m < 0.5 ? <Boy x={700} y={990} f={f} s={0.9} /> : <Mohini x={700} y={990} f={f} aR={[120, -40]} />}
      </g>
      <g opacity={1 - a}>
        {Array.from({length: 10}, (_, i) => <path key={i} d={poly([[1240 + 140 * (hash(2, i, 1) - 0.5) * 2, 960], [1260 + 140 * (hash(2, i, 2) - 0.5) * 2, 930], [1230 + 140 * (hash(2, i, 3) - 0.5) * 2, 940]])} fill={COL.demon} filter="url(#p0)" />)}
      </g>
      <g opacity={a}><path d={ell(1240, 985, 200, 40) + ell(1240, 960, 140, 50) + ell(1240, 930, 80, 40)} fill="#8a7e78" filter="url(#p1)" /></g>
      <Puff x={1240} y={900} t={as - 2} f={f} s={0.8} />
    </MStage>
  );
}};

// 127-128: in Karnataka, near Gokarna, the people of Yana will show you two black rock peaks rising out of the forest. One is named for Shiva, one for Mohini.
const K2: SceneDef = {a: 127, render: (f, s0, s1) => {
  const ka = cue(127, 'karnataka'), ya = cue(127, 'yana'), tw = cue(127, 'two'), ri = cue(127, 'rising'), fo = cue(127, 'forest'), sh = cue(128, 'shiva'), mo = cue(128, 'mohini');
  const rise = 0.62 + 0.38 * out(f, tw - 6, fo + 10);
  const cam = ck(f, [[s0, {z: 0.85, x: 960, y: 480}], [ri, {z: 0.85, x: 960, y: 440}], [sh, {z: 1.1, x: 760, y: 420}], [mo, {z: 1.1, x: 1200, y: 480}], [s1 + 10, {z: 0.9, x: 960, y: 460}]]);
  return (
    <MStage f={f} mood="forest" cam={cam} rings={{x: 960, y: 360}} lights={[{x: 700, y: 300, r: 300, c: '#ffd36b', k: 0.8 * ramp(f, sh - 4, sh + 8)}, {x: 1200, y: 460, r: 300, c: '#ff9ab0', k: 0.8 * ramp(f, mo - 4, mo + 8)}]}>
      <Hills y={720} amp={120} col="#304833" f={f} seed={16} />
      <Spires x={960} y={900} s={1} rise={rise} litL={ramp(f, sh - 4, sh + 8)} litR={ramp(f, mo - 4, mo + 8)} />
      <Canopy y={900} col="#223326" seed={2} />
      <Canopy y={1000} col="#1a2a1c" seed={3} r={110} />
      {void ka}{void ya}
      <Particles f={f} col="#ffe6a8" n={24} o={0.4} speed={10} size={3} seed={120} />
    </MStage>
  );
}};

// 129-130: they say that is where Shiva hid. And they say the dark soil at their feet is the ash of the demon who burned there.
const K3: SceneDef = {a: 129, render: (f, s0, s1) => {
  const hi = cue(129, 'hid'), so = cue(130, 'soil'), fe = cue(130, 'feet'), as = cue(130, 'ash'), bu = cue(130, 'burned');
  const down = ramp(f, so - 10, fe + 10);
  const cam = ck(f, [[s0, {z: 1.0, x: 760, y: 440}], [hi, {z: 1.3, x: 740, y: 500}], [so, {z: 1.0, x: 960, y: 700}], [s1 + 10, {z: 1.2, x: 960, y: 860}]]);
  return (
    <MStage f={f} mood="forest" cam={cam} rings={{x: 760, y: 420}} lights={[{x: 740, y: 580, r: 200, c: '#ffd36b', k: 0.8 * ramp(f, hi - 6, hi + 6)}, {x: 960, y: 960, r: 400, c: '#ff8a4a', k: 0.4 + 0.4 * ramp(f, bu - 6, bu + 8)}, {x: 960, y: 540, r: 900, c: '#ffe6a8', k: 0.3}]}>
      <Spires x={960} y={900} s={1} litL={0.4} litR={0.3} />
      {/* a cave mouth in the Shiva peak, a halo glowing inside */}
      <path d={ell(740, 600, 60, 80)} fill="#0a0808" />
      <g opacity={ramp(f, hi - 6, hi + 6)}><Shiva x={740} y={680} s={0.2} f={f} /></g>
      <Canopy y={880} col="#223326" seed={2} />
      <path d={poly([[-900, 960], [2900, 960], [2900, 2600], [-900, 2600]])} fill="#3a3028" filter="url(#p1)" />
      {/* ash rising from the dark soil */}
      <Particles f={f} col="#8a7e78" n={40} o={0.6 * down} speed={12} size={5} seed={121} />
      {void as}
    </MStage>
  );
}};

// 131-132: so go back to that chase. The god of destruction running, and a hand that could kill him behind him.
const L1: SceneDef = {a: 131, render: (f, s0, s1) => {
  const ch = cue(131, 'chase'), ru = cue(132, 'running'), ha = cue(132, 'hand'), be = cue(132, 'behind');
  const hk = out(f, ha - 8, be + 6);
  const off = (f - s0) * 22;
  const cam = ck(f, [[s0, {z: 1.0, x: 1060, y: 560}], [ha, {z: 0.9, x: 900, y: 520}], [s1 + 10, {z: 0.95, x: 900, y: 520}]]);
  return (
    <MStage f={f} mood="void" cam={cam} rings={{x: 960, y: 420}} lights={[{x: 420, y: 520, r: 500, c: '#ff3a1a', k: 0.6 * hk}]}>
      <Ridge y={760} amp={170} col="#2a2248" off={off * 0.25} seed={1} />
      <Ridge y={860} amp={110} col="#221b3c" off={off * 0.55} seed={2} d={2} />
      {GROUND(940, '#1a1530')}
      <Dust x={1180} y={940} f={f} k={1} col="#5a4e78" />
      <Runner x={1200} y={940} s={0.8} f={f} ph={(f * 26) / 60} />
      <g transform={`translate(${-300 * (1 - hk)} 0)`}><Hand x={480} y={620} s={0.7} f={f} glow={0.9} r={-60} /></g>
      <Snags y={1000} off={off * 1.6} col="#110d22" per={1100} s={1.1} />
      <Streaks f={f} off={off * 1.3} k={1} col="#d8ccff" />
      {void ch}{void ru}
    </MStage>
  );
}};

// 133-135: the demon held the most dangerous power in the universe. No god could fight it. No weapon could reach it.
const L2: SceneDef = {a: 133, render: (f, s0, s1) => {
  const da = cue(133, 'dangerous'), un = cue(133, 'universe'), go = cue(134, 'god'), we = cue(135, 'weapon'), re = cue(135, 'reach');
  const bounce = (i: number) => { const t = we - 4 + i * 4; const u = lin(f, t, t + 20); return u <= 0 ? 0 : u; };
  const cam = ck(f, [[s0, {z: 1.0, x: 960, y: 560}], [un, {z: 0.85, x: 960, y: 520}], [s1 + 10, {z: 0.9, x: 960, y: 540}]]);
  return (
    <MStage f={f} mood="void" cam={cam} rings={{x: 960, y: 480}} lights={[{x: 960, y: 420, r: 500, c: '#ff4a1e', k: 0.7}]}>
      <Particles f={f} col="#e8dcff" n={60} o={0.5} speed={5} size={2.5} seed={122} />
      <Hand x={960} y={620} s={0.9} f={f} glow={1} />
      {/* the gods turn away */}
      {[0, 1, 2, 3].map((i) => <g key={i} opacity={out(f, go - 10 + i * 3, go + 4 + i * 3) * 0.7}><God i={i} x={[300, 560, 1360, 1620][i]} y={980} s={0.5} f={f} flip={i > 1} tilt={-10} halo={0.2} /></g>)}
      {/* weapons flung at it bounce off a shell of light */}
      {[0, 1, 2].map((i) => {
        const u = bounce(i);
        if (u <= 0 || u >= 1) return null;
        const a = [-0.6, 0, 0.6][i];
        const r = u < 0.5 ? mix(900, 380, u * 2) : mix(380, 1100, (u - 0.5) * 2);
        return <g key={i} transform={`translate(${960 + r * Math.sin(a)} ${420 + r * Math.cos(a) * (u < 0.5 ? 1 : 1)}) rotate(${f * 20})`}><g filter="url(#p1)">{i === 1 ? <Mace s={0.8} /> : <Sword s={0.9} />}</g></g>;
      })}
      <path d={circ(960, 420, 380)} fill="none" stroke="#ff9a6a" strokeWidth={6} opacity={0.5 * ramp(f, we - 6, we + 4)} />
      <Ring x={960} y={420} r={500} k={lin(f, re, re + 24)} col="#ff9a6a" />
      {void da}
    </MStage>
  );
}};

// 136-137: he was given the power to destroy the Destroyer. All it took to destroy him was a question.
const L3: SceneDef = {a: 136, render: (f, s0, s1) => {
  const po = cue(136, 'power'), de = cue(136, 'destroy'), dr = cue(136, 'destroyer'), al = cue(137, 'all'), d2 = cue(137, 'destroy'), qu = cue(137, 'question');
  const crumble = ramp(f, d2 - 4, qu + 10);
  const cam = ck(f, [[s0, {z: 0.95, x: 960, y: 520}], [al, {z: 1.0, x: 960, y: 540}], [qu, {z: 1.15, x: 1100, y: 640}], [s1 + 60, {z: 1.3, x: 1100, y: 680}]]);
  return (
    <MStage f={f} mood={undefined} a="void" b="dawn" k={crumble} cam={cam} rings={{x: 960, y: 440}} lights={[{x: 1100, y: 760, r: 260, c: COL.fire, k: 0.4 + 0.6 * ramp(f, qu - 6, qu + 8)}, {x: 760, y: 420, r: 400, c: '#ff4a1e', k: 0.6 * (1 - crumble)}]}>
      {GROUND(990, lerpColor('#1a1530', '#a8603a', crumble))}
      <g opacity={1 - crumble}>
        <Shiva x={1340} y={990} s={0.7} f={f} flip o={out(f, dr - 8, dr + 6)} />
        <Hand x={760} y={560} s={0.75} f={f} glow={0.9} r={-20} />
      </g>
      <Puff x={760} y={420} t={d2} f={f} s={1.6} />
      <g opacity={ramp(f, al - 6, d2)}><Boy x={1100} y={990} f={f} s={0.8} /></g>
      <Ring x={1100} y={760} r={300} k={lin(f, qu + 6, qu + 32)} col="#fff0c0" />
      {void po}{void de}
      <Particles f={f} col="#a89a90" n={30} o={0.5 * crumble} up={false} speed={10} size={4} seed={123} />
    </MStage>
  );
}};

export const BH4: SceneDef[] = [G1, G2, G3, G4, H1, H2, H3, H4, H5, H6, I1, I2, I3, I4, I5, I6, J1, J2, K1, K2, K3, L1, L2, L3];
void C; void Altar; void Stream; void Flame;

void Stage; void lerpColor;
