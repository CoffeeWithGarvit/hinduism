import React from 'react';
import {mix, sway, ramp, clamp} from '../lib/anim';

export type Mood = 'forge' | 'void' | 'storm' | 'dawn' | 'heaven' | 'forest' | 'blood' | 'dark' | 'gore';
export const PAL: Record<Mood, {sky: string; rings: string[]; light: string; ink: string}> = {
  forge: {sky: '#2a1418', rings: ['#3a1a1e', '#4a2024', '#5c2a26', '#6e3428', '#7e3f2a'], light: '#ff8a2a', ink: '#1a1012'},
  void: {sky: '#161228', rings: ['#1e1836', '#272044', '#302852', '#3a3060', '#443a6c'], light: '#c9b8ff', ink: '#0e0b1c'},
  storm: {sky: '#142430', rings: ['#1b2f3e', '#223a4b', '#2a4658', '#335266', '#3d5e72'], light: '#d8ecff', ink: '#0b161e'},
  dawn: {sky: '#f2b880', rings: ['#f4c08a', '#f6c996', '#f7d2a3', '#f8dbb2', '#f9e3c0'], light: '#fff0c0', ink: '#5a3a36'},
  heaven: {sky: '#3e2a14', rings: ['#4e351a', '#5f411f', '#704e25', '#835c2c', '#966b34'], light: '#ffd77a', ink: '#24170a'},
  forest: {sky: '#1c2a1e', rings: ['#223326', '#293d2c', '#304833', '#38533a', '#415f42'], light: '#ffe6a8', ink: '#0f1810'},
  blood: {sky: '#2a0f10', rings: ['#371314', '#451818', '#541d1b', '#63231e', '#722a21'], light: '#ff6a2a', ink: '#150707'},
  gore: {sky: '#1c0a0b', rings: ['#250d0e', '#2e1010', '#391312', '#451714', '#521b16'], light: '#ff4a1e', ink: '#0a0304'},
  dark: {sky: '#0c0a10', rings: ['#121018', '#17141f', '#1c1826', '#211c2d', '#262034'], light: '#ffcf80', ink: '#050407'},
};

/** shared SVG defs: paper shadow filters and glow */
export const PaperDefs: React.FC = () => (
  <defs>
    {[
      ['p1', 7, 10, 5, 0.42],
      ['p2', 10, 14, 8, 0.45],
      ['p3', 14, 20, 12, 0.5],
      ['p0', 4, 6, 3, 0.35],
    ].map(([id, dx, dy, sd, op]) => (
      <filter key={id as string} id={id as string} x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
        <feOffset in="SourceAlpha" dx="2" dy="2" result="o" />
        <feComposite in="SourceAlpha" in2="o" operator="out" result="rim" />
        <feFlood floodColor="#fff6e6" floodOpacity="0.28" />
        <feComposite in2="rim" operator="in" result="rimc" />
        <feGaussianBlur in="SourceAlpha" stdDeviation={sd as number} result="b" />
        <feOffset in="b" dx={dx as number} dy={dy as number} result="sh" />
        <feFlood floodColor="#12050a" floodOpacity={op as number} />
        <feComposite in2="sh" operator="in" result="shc" />
        <feMerge>
          <feMergeNode in="shc" />
          <feMergeNode in="SourceGraphic" />
          <feMergeNode in="rimc" />
        </feMerge>
      </filter>
    ))}
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="10" result="b" />
      <feMerge>
        <feMergeNode in="b" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="22" />
    </filter>
    <radialGradient id="lg">
      <stop offset="0" stopColor="#fff" stopOpacity="1" />
      <stop offset="0.35" stopColor="#fff" stopOpacity="0.45" />
      <stop offset="1" stopColor="#fff" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/** a paper layer: everything inside casts one soft shadow. depth 0..3 */
export const L: React.FC<{d?: 0 | 1 | 2 | 3; o?: number; t?: string; children: React.ReactNode}> = ({d = 1, o = 1, t, children}) =>
  o <= 0.002 ? null : (
    <g filter={`url(#p${d})`} opacity={o} transform={t}>
      {children}
    </g>
  );

function ringPath(cx: number, cy: number, r: number, n: number, depth: number, rot: number) {
  const pts: string[] = [];
  const N = n * 12;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const rr = r + depth * Math.abs(Math.sin((a * n) / 2 + rot));
    pts.push(`${(cx + rr * Math.cos(a + rot * 0.02)).toFixed(1)},${(cy + rr * Math.sin(a + rot * 0.02)).toFixed(1)}`);
  }
  return 'M' + pts.join('L') + 'Z';
}

export type Cam = {x: number; y: number; z: number; r?: number};
export const camAt = (f: number, a: number, b: number, c0: Cam, c1: Cam): Cam => {
  const u = ramp(f, a, b);
  return {
    x: mix(c0.x, c1.x, u) + sway(f, 0.7, 6) + sway(f, 1.9, 3),
    y: mix(c0.y, c1.y, u) + sway(f, 0.9, 4, 1),
    z: mix(c0.z, c1.z, u),
    r: mix(c0.r ?? 0, c1.r ?? 0, u),
  };
};

/** a lit light spot, drawn with screen blending */
export const Light: React.FC<{x: number; y: number; r: number; c: string; k?: number}> = ({x, y, r, c, k = 1}) => {
  const id = 'L' + React.useId().replace(/:/g, '');
  if (k <= 0.005) return null;
  return (
    <g style={{mixBlendMode: 'screen'}} opacity={clamp(k)}>
      <radialGradient id={id}>
        <stop offset="0" stopColor={c} stopOpacity="1" />
        <stop offset="0.4" stopColor={c} stopOpacity="0.4" />
        <stop offset="1" stopColor={c} stopOpacity="0" />
      </radialGradient>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
    </g>
  );
};

/** full-frame stage: mood background, turning paper rings (parallax), camera on the world */
export const Stage: React.FC<{
  f: number;
  mood: Mood;
  cam: Cam;
  rings?: {x: number; y: number} | false;
  lights?: {x: number; y: number; r: number; c?: string; k?: number}[];
  children?: React.ReactNode;
  front?: React.ReactNode;
  bg?: boolean;
}> = ({f, mood, cam, rings = {x: 960, y: 560}, lights = [], children, front, bg = true}) => {
  const P = PAL[mood];
  const world = `translate(960 470) scale(${cam.z}) rotate(${cam.r ?? 0}) translate(${-cam.x} ${-cam.y})`;
  const pz = 1 + (cam.z - 1) * 0.35;
  const px = 960 + (cam.x - 960) * 0.35, py = 540 + (cam.y - 540) * 0.35;
  const back = `translate(960 540) scale(${pz}) translate(${-px} ${-py})`;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
      <PaperDefs />
      {bg && <rect width={1920} height={1080} fill={P.sky} />}
      {rings && (
        <g transform={back}>
          {P.rings.map((c, i) => {
            const d = ringPath(rings.x, rings.y, 1050 - i * 175, 8 + i * 4, 26, (f / 30) * (i % 2 ? 0.16 : -0.12) + i);
            return (
              <g key={i}>
                <path d={d} fill="#12050a" opacity={0.16} transform="translate(12 16)" />
                <path d={d} fill="#12050a" opacity={0.16} transform="translate(6 8)" />
                <path d={d} fill={c} stroke="#fff6e6" strokeOpacity={0.12} strokeWidth={2} />
              </g>
            );
          })}
        </g>
      )}
      {lights.map((l, i) => (
        <g key={'lb' + i} transform={world}>
          <Light x={l.x} y={l.y} r={l.r * 1.4} c={l.c ?? P.light} k={(l.k ?? 1) * 0.5} />
        </g>
      ))}
      <g transform={world}>{children}</g>
      {lights.map((l, i) => (
        <g key={'lf' + i} transform={world}>
          <Light x={l.x} y={l.y} r={l.r} c={l.c ?? P.light} k={(l.k ?? 1) * 0.35} />
        </g>
      ))}
      {front}
    </svg>
  );
};
