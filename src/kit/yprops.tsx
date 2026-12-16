import React from 'react';
import {P, poly, ribbon, circ, ell, bez, rot, superE} from './geo';
import {C} from './chars';
import {hash, sway, clamp, mix} from '../lib/anim';

/** a dry stone well seen from the side-front. x,y = centre of the rim */
export const Well: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} filter="url(#p2)">
    <path d={poly([[-230, 0], [230, 0], [210, 260], [-210, 260]])} fill="#8a6a50" />
    {[0, 1, 2].map((r) => (
      <path key={r} d={Array.from({length: 5}, (_, i) => superE(-170 + i * 85 + (r % 2) * 40, 50 + r * 80, 36, 30, 3)).join('')} fill="#6e523e" />
    ))}
    <path d={ell(0, 0, 240, 54)} fill="#a8865e" />
    <path d={ell(0, 4, 196, 38)} fill="#1a1014" />
  </g>
);

/** looking down into the well: a dark circle with stone ring */
export const WellTop: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) => (
  <g opacity={o}>
    <path d={circ(x, y, r * 1.25)} fill="#8a6a50" filter="url(#p2)" />
    <path d={circ(x, y, r)} fill="#160c10" />
    <path d={circ(x, y, r * 0.7)} fill="#0f080b" />
  </g>
);

export const Lake: React.FC<{x: number; y: number; w: number; h: number; f: number; o?: number; col?: string}> = ({x, y, w, h, f, o = 1, col = '#4f8a9a'}) => (
  <g opacity={o}>
    <path d={ell(x, y, w, h)} fill={col} filter="url(#p1)" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={ribbon([[x - w * 0.5 + i * w * 0.28 + sway(f, 0.6, 20, i), y - h * 0.3 + i * h * 0.18], [x - w * 0.3 + i * w * 0.28 + sway(f, 0.6, 20, i), y - h * 0.3 + i * h * 0.18]], 5, 5)} fill="#bfe0e6" opacity={0.45} />
    ))}
  </g>
);

/** a folded garment lying or flying. col fill, k flutter */
export const Cloth: React.FC<{x: number; y: number; s?: number; r?: number; col: string; col2?: string; f: number; k?: number; o?: number}> = ({x, y, s = 1, r = 0, col, col2 = C.gold, f, k = 0, o = 1}) => {
  const w = (i: number) => 18 * k * Math.sin(f / 4 + i);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o} filter="url(#p1)">
      <path d={poly([[-110, -30 + w(0)], [-40, -46 + w(1)], [40, -40 + w(2)], [110, -26 + w(3)], [100, 30 + w(4)], [30, 40 + w(5)], [-40, 34 + w(6)], [-104, 26 + w(7)]])} fill={col} />
      <path d={ribbon([[-104, 18 + w(7)], [-40, 26 + w(6)], [30, 32 + w(5)], [100, 22 + w(4)]], 10, 10)} fill={col2} />
    </g>
  );
};

export const Cup: React.FC<{x: number; y: number; s?: number; o?: number; r?: number; fill?: string}> = ({x, y, s = 1, o = 1, r = 0, fill = '#7a1a2a'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o} filter="url(#p1)">
    <path d={poly([[-70, -110], [70, -110], [50, -30], [12, -10], [12, 40], [50, 60], [-50, 60], [-12, 40], [-12, -10], [-50, -30]])} fill={C.gold} />
    <path d={ell(0, -108, 66, 14)} fill={fill} />
  </g>
);

/** ash/ember dust drawn as small flecks spiralling to a point */
export const Ashes: React.FC<{x: number; y: number; k: number; f: number; to?: P; col?: string; n?: number; o?: number}> = ({x, y, k, f, to = [x, y], col = '#8a7a70', n = 40, o = 1}) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = hash(7, i, 1) * Math.PI * 2, rr = 120 + 160 * hash(7, i, 2);
    const u = clamp(k * 1.3 - hash(7, i, 3) * 0.3);
    const px = mix(x + Math.cos(a + f / 30) * rr, to[0], u), py = mix(y + Math.sin(a + f / 30) * rr * 0.5, to[1], u);
    d += circ(px, py, 5 + 4 * hash(7, i, 4));
  }
  return <path d={d} fill={col} opacity={o * clamp(1.2 - k)} />;
};

/** ashoka tree: dark leaves with red-orange flower clusters */
export const Ashoka: React.FC<{x: number; y: number; h?: number; f: number; o?: number}> = ({x, y, h = 420, f, o = 1}) => {
  const sw = sway(f, 0.8, 5, x);
  let fl = '';
  for (let i = 0; i < 14; i++) fl += circ(x + sw + (hash(x, i, 1) - 0.5) * h * 0.5, y - h * 0.5 - hash(x, i, 2) * h * 0.45, 10 + 8 * hash(x, i, 3));
  return (
    <g opacity={o} filter="url(#p1)">
      <path d={poly([[x - 12, y], [x + 12, y], [x + 8 + sw * 0.3, y - h * 0.5], [x - 8 + sw * 0.3, y - h * 0.5]])} fill="#4a3226" />
      <path d={ell(x + sw, y - h * 0.62, h * 0.2, h * 0.42)} fill="#2f4a2e" />
      <path d={fl} fill="#e8572a" />
    </g>
  );
};

/** hourglass of years. sand 0..1 run */
export const Hourglass: React.FC<{x: number; y: number; s?: number; sand: number; o?: number; r?: number}> = ({x, y, s = 1, sand, o = 1, r = 0}) => {
  const top = 1 - sand;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
      <g filter="url(#p2)">
        <path d={poly([[-130, -250], [130, -250], [130, -220], [-130, -220]]) + poly([[-130, 220], [130, 220], [130, 250], [-130, 250]])} fill="#6b4a32" />
        <path d={poly([[-100, -220], [100, -220], [14, -10], [14, 10], [100, 220], [-100, 220], [-14, 10], [-14, -10]])} fill="#f3e6cc" opacity={0.35} />
      </g>
      {top > 0.01 && <path d={poly([[-100 * top, -10 - 200 * top], [100 * top, -10 - 200 * top], [10, -10], [-10, -10]])} fill={C.goldHi} />}
      <path d={poly([[-100, 220], [100, 220], [100 * (1 - sand * 0.9), 220 - 160 * sand], [-100 * (1 - sand * 0.9), 220 - 160 * sand]])} fill={C.goldHi} />
      {sand > 0 && sand < 1 && <path d={ribbon([[0, -10], [0, 220 - 160 * sand]], 4, 4)} fill={C.goldHi} />}
    </g>
  );
};

/** a bowl of ghee poured onto a flame: pour 0..1 */
export const GheePot: React.FC<{x: number; y: number; s?: number; tilt: number; pour: number; o?: number}> = ({x, y, s = 1, tilt, pour, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <g transform={`rotate(${-tilt})`} filter="url(#p1)">
      <path d={poly([[-80, -40], [80, -40], [60, 40], [-60, 40]]) + ell(0, -40, 80, 16)} fill="#b8622e" />
    </g>
    {pour > 0 && <path d={ribbon(bez([-70, -40], [-100, 0], [-110, 80], [-110, 80 + 260 * pour], 14), 18, 10)} fill="#ffd36b" opacity={0.9} />}
  </g>
);

/** a growing family tree trunk with branches; k 0..1 */
export const Lineage: React.FC<{x: number; y: number; k: number; col?: string; h?: number; w?: number}> = ({x, y, k, col = C.gold, h = 700, w = 10}) => (
  <path d={ribbon(bez([x, y], [x, y - h * 0.3], [x + 10, y - h * 0.6], [x, y - h], 30, clamp(k)), w * 1.6, w * 0.6)} fill={col} filter="url(#p1)" />
);

export const Crown: React.FC<{x: number; y: number; s?: number; o?: number; glow?: number}> = ({x, y, s = 1, o = 1, glow = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {glow > 0 && (
      <g style={{mixBlendMode: 'screen'}} opacity={glow}>
        <path d={ell(0, -80, 200, 160)} fill="#ffcf6a" filter="url(#soft)" />
      </g>
    )}
    <path d={poly([[-100, 0], [-110, -60], [-80, -90], [-70, -150], [-40, -180], [-30, -230], [0, -300], [30, -230], [40, -180], [70, -150], [80, -90], [110, -60], [100, 0]])} fill={C.gold} filter="url(#p1)" />
    <path d={circ(0, -110, 18)} fill="#c8342a" />
  </g>
);

/** a road-less wild land: broken rocks */
export const Rocks: React.FC<{y: number; col: string; seed?: number}> = ({y, col, seed = 3}) => (
  <path d={Array.from({length: 14}, (_, i) => superE(-200 + i * 170 + 60 * hash(seed, i, 1), y - 30 * hash(seed, i, 2), 60 + 50 * hash(seed, i, 3), 40 + 40 * hash(seed, i, 4), 3)).join('')} fill={col} filter="url(#p1)" />
);

/** peacock feather for Krishna */
export const Feather: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o} filter="url(#p0)">
    <path d={ribbon([[0, 0], [0, -150]], 4, 2)} fill="#3a6a3a" />
    <path d={ell(0, -170, 34, 50)} fill="#2a8a6a" />
    <path d={ell(0, -170, 20, 30)} fill="#e8b23a" />
    <path d={ell(0, -170, 10, 15)} fill="#2a3a8a" />
  </g>
);
