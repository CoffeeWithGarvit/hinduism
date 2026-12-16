import React from 'react';
import {P, poly, ribbon, circ, ell, bez, rot, flamePath, rays, line, superE} from './geo';
import {C} from './chars';
import {hash, sway, clamp} from '../lib/anim';

/** the vajra, vertical, centred at origin, half-length 300. grow 0..1 draws the prongs */
export const Vajra: React.FC<{x: number; y: number; s?: number; r?: number; grow?: number; o?: number; col?: string; hi?: string; glow?: number}> = ({x, y, s = 1, r = 0, grow = 1, o = 1, col = C.gold, hi = C.goldHi, glow = 0}) => {
  const parts: [string, string][] = [];
  parts.push([circ(0, 0, 30), col]);
  for (const [yy, rx, ry] of [[44, 22, 9], [66, 18, 8], [-44, 22, 9], [-66, 18, 8]]) parts.push([ell(0, yy, rx, ry), Math.abs(yy) === 44 ? hi : col]);
  for (const sg of [-1, 1]) {
    const cup: P[] = [[14, 82 * sg]];
    for (let k = 0; k <= 6; k++) cup.push([38 - (76 * k) / 6, (112 - 7 * (k % 2)) * sg]);
    cup.push([-14, 82 * sg]);
    parts.push([poly(cup), col]);
    if (grow > 0) {
      const g = grow;
      parts.push([ribbon([[0, 108 * sg], [0, 300 * (0.4 + 0.6 * g) * sg]], 14, 4), hi]);
      for (const side of [-1, 1])
        for (const [x0, c1x, c1y, c2x, c2y, x3, y3, w0] of [[46, 118, 160, 108, 248, 10, 290, 12], [26, 62, 175, 56, 250, 5, 286, 9]]) {
          const cv = bez([side * x0, 108 * sg], [side * c1x, c1y * sg], [side * c2x, c2y * sg], [side * x3, y3 * sg], 20, g);
          parts.push([ribbon(cv, w0, 3 + (w0 - 3) * (1 - g)), col]);
        }
    }
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
      {glow > 0 && (
        <g style={{mixBlendMode: 'screen'}} opacity={glow}>
          <path d={ell(0, 0, 160, 360)} fill="#ffcf6a" filter="url(#soft)" />
        </g>
      )}
      <g filter="url(#p1)">
        {parts.map(([d, c], i) => (
          <path key={i} d={d} fill={c} />
        ))}
      </g>
    </g>
  );
};

export const vertebra = (cx: number, cy: number, s: number, a = 0) => {
  const T = (p: P[]) => poly(p.map((q) => rot([q[0] * s, q[1] * s], a)).map((q) => [q[0] + cx, q[1] + cy] as P));
  const body: P[] = [];
  for (let i = 0; i < 24; i++) {
    const t = (i / 24) * Math.PI * 2, c = Math.cos(t), sn = Math.sin(t);
    body.push([36 * Math.sign(c) * Math.pow(Math.abs(c), 0.62), 15 * Math.sign(sn) * Math.pow(Math.abs(sn), 0.62)]);
  }
  const wing: P[] = [[-30, -9], [-62, -16], [-78, -10], [-80, -2], [-64, 6], [-30, 9]];
  return T(body) + T(wing) + T(wing.map(([a1, b]) => [-a1, b] as P));
};

/** spine of n vertebrae from y0 (bottom) upward. k = how many have arrived (fractional), from point (fx,fy) */
export const Spine: React.FC<{x: number; y0: number; gap?: number; s?: number; k?: number; from?: P; f: number; o?: number; n?: number; glow?: number}> = ({x, y0, gap = 49, s = 1, k = 12, from = [x, y0], f, o = 1, n = 12, glow = 0}) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const u = clamp(k - i);
    if (u <= 0) continue;
    const e = 1 - Math.pow(1 - u, 3);
    const tx = x + 9 * Math.sin(f / 23 + i * 0.35), ty = y0 - i * gap * s;
    const px = from[0] + (tx - from[0]) * e, py = from[1] + (ty - from[1]) * e;
    d += vertebra(px, py, s * (1 - i * 0.032) * (0.3 + 0.7 * e), (1 - e) * (i % 2 ? 1.2 : -1.2));
  }
  return (
    <g opacity={o}>
      {glow > 0 && (
        <g style={{mixBlendMode: 'screen'}} opacity={glow}>
          <path d={ell(x, y0 - ((n - 1) * gap * s) / 2, 140 * s, (n * gap * s) / 1.6)} fill="#ffe2a8" filter="url(#soft)" />
        </g>
      )}
      <path d={d} fill={C.bone} filter="url(#p1)" />
    </g>
  );
};

export const Flame: React.FC<{x: number; y: number; w: number; h: number; f: number; o?: number; seed?: number}> = ({x, y, w, h, f, o = 1, seed = 0}) =>
  h < 2 ? null : (
    <g opacity={o}>
      <g style={{mixBlendMode: 'screen'}}>
        <path d={ell(x, y - h * 0.45, w * 1.3, h * 0.8)} fill="#ff8a2a" opacity={0.35} filter="url(#soft)" />
      </g>
      <g filter="url(#p0)">
        <path d={flamePath(x - w * 0.25, y, w * 0.6, h * 0.62, f / 30, seed + 1)} fill="#f26b1d" />
        <path d={flamePath(x + w * 0.27, y, w * 0.62, h * 0.66, f / 30, seed + 2)} fill="#f26b1d" />
        <path d={flamePath(x, y, w, h, f / 30, seed)} fill="#f58a24" />
        <path d={flamePath(x, y, w * 0.55, h * 0.58, f / 30, seed + 3)} fill="#ffd166" />
      </g>
    </g>
  );

export const Lamp: React.FC<{x: number; y: number; s?: number; f: number; o?: number; lit?: number}> = ({x, y, s = 1, f, o = 1, lit = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {lit > 0 && <Flame x={0} y={-30} w={28 * lit} h={70 * lit} f={f} seed={x} />}
    <path d={poly([[-60, -30], [60, -30], [40, 0], [-40, 0]]) + ell(0, -30, 60, 12)} fill="#b8622e" filter="url(#p0)" />
  </g>
);

export const Lotus: React.FC<{x: number; y: number; s?: number; o?: number; open?: number; col?: string}> = ({x, y, s = 1, o = 1, open = 1, col = '#f0a0a8'}) => {
  const petals: string[] = [];
  for (let i = -3; i <= 3; i++) {
    const a = i * 0.32 * open;
    petals.push(poly([[0, 0], ...[0.2, 0.5, 0.8, 1].map((t) => rot([Math.sin(t * Math.PI) * 26, -t * 120], a) as P)]));
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} filter="url(#p1)">
      <path d={ell(0, 6, 120, 22)} fill="#3f6a3a" />
      <path d={petals.join('')} fill={col} />
    </g>
  );
};

export const Manuscript: React.FC<{x: number; y: number; s?: number; o?: number; label?: string; glow?: number; r?: number}> = ({x, y, s = 1, o = 1, label, glow = 0, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {glow > 0 && (
      <g style={{mixBlendMode: 'screen'}} opacity={glow}>
        <path d={ell(0, 0, 340, 130)} fill="#ffd27a" filter="url(#soft)" />
      </g>
    )}
    <g filter="url(#p1)">
      {[16, 8, 0].map((o2, i) => (
        <path key={i} d={superE(o2 * 0.6, -o2, 280, 44, 8)} fill={['#c9a46a', '#d6b27a', '#e4c48c'][i]} />
      ))}
      <path d={ribbon([[-200, -60], [-200, 50]], 10, 10) + ribbon([[200, -60], [200, 50]], 10, 10)} fill="#7a3a22" />
      {[-110, -50, 10, 70, 130].map((xx, i) => (
        <path key={'l' + i} d={ribbon([[xx - 40, -6], [xx + 30, -6]], 3, 3) + ribbon([[xx - 40, 8], [xx + 22, 8]], 3, 3)} fill="#7a5a3a" opacity={0.55} />
      ))}
    </g>
    {label && <Tag x={0} y={70} text={label} />}
  </g>
);

/** small paper name tag: rendered in SVG text so it rides the camera */
export const Tag: React.FC<{x: number; y: number; text: string; o?: number; size?: number}> = ({x, y, text, o = 1, size = 34}) => {
  const w = text.length * size * 0.56 + 44;
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <g filter="url(#p0)">
        <path d={poly([[-w / 2, -size * 0.85], [w / 2, -size * 0.85], [w / 2 + 6, size * 0.55], [-w / 2 - 4, size * 0.6]])} fill="#f3e6cc" />
      </g>
      <text x={0} y={size * 0.22} textAnchor="middle" fontFamily="'Palatino Linotype', Palatino, Georgia, serif" fontWeight={700} fontSize={size} fill="#5c1e1c" letterSpacing={1}>
        {text}
      </text>
    </g>
  );
};

/** quote card on paper */
export const Quote: React.FC<{x: number; y: number; lines: string[]; o?: number; size?: number; w?: number}> = ({x, y, lines, o = 1, size = 52, w = 1100}) => {
  const h = lines.length * size * 1.3 + 90;
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <g filter="url(#p2)">
        <path d={poly([[-w / 2, -h / 2], [w / 2, -h / 2 + 6], [w / 2 - 6, h / 2], [-w / 2 + 4, h / 2 - 4]])} fill="#f3e6cc" />
        <path d={poly([[-w / 2 + 22, -h / 2 + 22], [w / 2 - 22, -h / 2 + 26], [w / 2 - 26, h / 2 - 22], [-w / 2 + 24, h / 2 - 24]])} fill="none" stroke="#b8622e" strokeWidth={3} />
      </g>
      {lines.map((t, i) => (
        <text key={i} x={0} y={-h / 2 + 45 + size * 1.05 + i * size * 1.3} textAnchor="middle" fontFamily="'Palatino Linotype', Palatino, Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={size} fill="#4a1a18">
          {t}
        </text>
      ))}
    </g>
  );
};

export const Scroll: React.FC<{x: number; y: number; w: number; open: number; o?: number; s?: number}> = ({x, y, w, open, o = 1, s = 1}) => {
  const ww = Math.max(20, w * open);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} filter="url(#p1)">
      <path d={poly([[-ww / 2, -110], [ww / 2, -110], [ww / 2, 110], [-ww / 2, 110]])} fill="#ead6ae" />
      {open > 0.2 &&
        [-60, -20, 20, 60].map((yy, i) => (
          <path key={i} d={ribbon([[-ww / 2 + 40, yy], [-ww / 2 + 40 + (ww - 80) * (0.6 + 0.3 * hash(i, 3)), yy]], 4, 4)} fill="#8a6a4a" opacity={0.5} />
        ))}
      <path d={superE(-ww / 2, 0, 22, 128, 6) + superE(ww / 2, 0, 22, 128, 6)} fill="#a8743e" />
    </g>
  );
};

export const Anvil: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => {
  const A: P[] = [[596, 708], [650, 700], [720, 696], [1180, 696], [1204, 708], [1196, 738], [1120, 748], [1066, 760], [1044, 800], [1052, 846], [1124, 858], [1134, 892], [786, 892], [796, 858], [868, 846], [876, 800], [854, 760], [760, 746], [676, 730]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-960 -696)`} opacity={o} filter="url(#p2)">
      <path d={poly(A)} fill="#1a1416" />
      <path d={poly([[720, 696], [1180, 696], [1172, 708], [728, 708]])} fill="#4a3a3e" />
    </g>
  );
};

export const Hammer: React.FC<{x: number; y: number; ang: number; o?: number}> = ({x, y, ang, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${ang})`} opacity={o} filter="url(#p2)">
    <path d={poly([[-10, 0], [10, 0], [9, 540], [-9, 540]])} fill="#6b4226" />
    <path d={poly([[-70, 500], [70, 500], [70, 568], [-70, 568]])} fill="#3b3f46" />
  </g>
);

export const Mace: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d={poly([[-8, 40], [8, 40], [8, -150], [-8, -150]])} fill="#6b4a2a" />
    <path d={circ(0, -180, 46)} fill={C.gold} />
  </g>
);
export const Discus: React.FC<{s?: number; f?: number}> = ({s = 1, f = 0}) => (
  <g transform={`scale(${s}) rotate(${f * 6})`}>
    <path d={rays(0, 0, 40, 70, 16, 0, 0.14)} fill={C.goldHi} />
    <path d={circ(0, 0, 44)} fill={C.gold} />
    <path d={circ(0, 0, 16)} fill="#7a3a22" />
  </g>
);
export const Bow: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d={ribbon(bez([0, -200], [90, -120], [90, 120], [0, 200], 20), 12, 12)} fill="#7a4a26" />
    <path d={line([[0, -200], [0, 200]])} stroke="#efe6d6" strokeWidth={3} />
  </g>
);
export const Sword: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d={poly([[-10, -10], [10, -10], [8, -230], [0, -260], [-8, -230]])} fill="#cfd3d8" />
    <path d={ribbon([[-34, -10], [34, -10]], 14, 14) + poly([[-8, -10], [8, -10], [8, 50], [-8, 50]])} fill={C.gold} />
  </g>
);
export const Conch: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d={poly([[-30, 30], [0, -60], [36, -20], [30, 30], [0, 44]])} fill="#f4ecdc" />
  </g>
);
export const Trident: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d={poly([[-6, 60], [6, 60], [6, -260], [-6, -260]])} fill="#5a4a3a" />
    <path d={ribbon(bez([-60, -230], [-60, -280], [-40, -300], [-40, -330], 10), 12, 3) + ribbon([[0, -260], [0, -350]], 14, 3) + ribbon(bez([60, -230], [60, -280], [40, -300], [40, -330], 10), 12, 3) + ribbon([[-60, -232], [60, -232]], 12, 12)} fill="#cfd3d8" />
  </g>
);
export const Pot: React.FC<{x: number; y: number; s?: number; o?: number; glow?: number}> = ({x, y, s = 1, o = 1, glow = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {glow > 0 && (
      <g style={{mixBlendMode: 'screen'}} opacity={glow}>
        <path d={ell(0, -90, 120, 90)} fill="#9fe0ff" filter="url(#soft)" />
      </g>
    )}
    <g filter="url(#p1)">
      <path d={ell(0, -70, 80, 72) + poly([[-34, -150], [34, -150], [44, -130], [-44, -130]])} fill="#b8622e" />
      <path d={ell(0, -150, 46, 10)} fill="#5aa0c8" />
    </g>
  </g>
);

export const Casket: React.FC<{x: number; y: number; s?: number; o?: number; open?: number; glow?: number}> = ({x, y, s = 1, o = 1, open = 0, glow = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {glow > 0 && (
      <g style={{mixBlendMode: 'screen'}} opacity={glow}>
        <path d={ell(0, -130, 160, 150)} fill="#ffd27a" filter="url(#soft)" />
      </g>
    )}
    <g filter="url(#p1)">
      <path d={poly([[-110, -100], [110, -100], [110, 0], [-110, 0]])} fill="#7a3a22" />
      <path d={ribbon([[-110, -50], [110, -50]], 12, 12)} fill={C.gold} />
      <g transform={`rotate(${-open * 70} -110 -100)`}>
        <path d={poly([[-116, -100], [116, -100], [100, -150], [-100, -150]])} fill="#8e4628" />
      </g>
      {open < 0.5 && <path d={ribbon([[0, -150], [0, 0]], 14, 14)} fill="#c8342a" />}
    </g>
  </g>
);

export const Tree: React.FC<{x: number; y: number; h?: number; f: number; o?: number; col?: string; trunk?: string; fig?: boolean}> = ({x, y, h = 300, f, o = 1, col = '#5a3a36', trunk, fig}) => {
  const sw = sway(f, 0.9, 6, x);
  return (
    <g opacity={o} filter="url(#p1)">
      <path d={poly([[x - h * 0.03, y], [x + h * 0.03, y], [x + h * 0.02 + sw * 0.3, y - h * 0.55], [x - h * 0.02 + sw * 0.3, y - h * 0.55]])} fill={trunk ?? col} />
      {fig ? (
        <path d={ell(x + sw, y - h * 0.8, h * 0.55, h * 0.36) + ell(x - h * 0.35 + sw, y - h * 0.62, h * 0.3, h * 0.24) + ell(x + h * 0.38 + sw, y - h * 0.64, h * 0.3, h * 0.24)} fill={col} />
      ) : (
        <path d={ell(x + sw, y - h * 0.75, h * 0.32, h * 0.37)} fill={col} />
      )}
    </g>
  );
};

export const Hut: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} filter="url(#p1)">
    <path d={poly([[-140, 0], [140, 0], [140, -150], [-140, -150]])} fill="#a8743e" />
    <path d={poly([[-50, 0], [50, 0], [50, -100], [-50, -100]])} fill="#3a2418" />
    <path d={poly([[-200, -130], [0, -300], [200, -130]])} fill="#c9a46a" />
  </g>
);

export const Hills: React.FC<{y: number; amp: number; col: string; f: number; seed?: number; z?: number}> = ({y, amp, col, seed = 0}) => {
  const pts: P[] = [];
  for (let i = 0; i <= 60; i++) {
    const xx = -600 + i * 52;
    pts.push([xx, y - amp * Math.abs(Math.sin(xx / (260 + 90 * seed) + seed * 1.3)) - 30 * Math.sin(xx / 97 + seed)]);
  }
  pts.push([2600, 2000], [-600, 2000]);
  return <path d={poly(pts)} fill={col} filter="url(#p1)" />;
};

export const Ground: React.FC<{y: number; col: string}> = ({y, col}) => <path d={poly([[-800, y], [2800, y], [2800, 2200], [-800, 2200]])} fill={col} filter="url(#p1)" />;

export const River: React.FC<{y: number; f: number; col?: string; w?: number}> = ({y, f, col = '#e9b98a', w = 60}) => {
  const top: P[] = [], bot: P[] = [];
  for (let i = 0; i <= 40; i++) {
    const xx = -600 + i * 80;
    top.push([xx, y + 24 * Math.sin(xx / 240 + f / 40)]);
    bot.push([xx, y + w + 18 * Math.sin(xx / 200 - f / 50)]);
  }
  return <path d={poly([...top, ...bot.reverse()])} fill={col} filter="url(#p0)" />;
};

export const Clouds: React.FC<{f: number; y: number; col: string; n?: number; r?: number; dir?: number; seed?: number; o?: number}> = ({f, y, col, n = 9, r = 170, dir = 1, seed = 0, o = 1}) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const rr = r * (0.75 + 0.5 * hash(seed, i, 2));
    const xx = -300 + i * (2520 / (n - 1)) + 40 * Math.sin(f / 75 + i + seed) + ((f * 0.6 * dir) % 60);
    const yy = y - 60 * hash(seed, i, 3) + 12 * Math.sin(f / 37 + i);
    d += circ(xx, yy, rr);
  }
  return <path d={d} fill={col} opacity={o} filter="url(#p2)" />;
};

export const Bolt: React.FC<{x: number; y: number; ang: number; len: number; f: number; k: number; seed?: number}> = ({x, y, ang, len, f, k, seed = 0}) => {
  if (k <= 0.01) return null;
  const fr = Math.floor(f / 2);
  const pts: P[] = [[x, y]];
  for (let i = 1; i <= 11; i++) {
    const dd = (len * i) / 11;
    const j = (hash(seed, i, fr) - 0.5) * 110;
    pts.push([x + dd * Math.cos(ang) - j * Math.sin(ang), y + dd * Math.sin(ang) + j * Math.cos(ang)]);
  }
  return (
    <g opacity={k} filter="url(#glow)">
      <path d={line(pts)} fill="none" stroke="#fff4d0" strokeWidth={8} strokeLinejoin="round" />
    </g>
  );
};

/** particles drifting upward forever (embers, motes) or falling (petals, leaves, rain) */
export const Particles: React.FC<{f: number; n?: number; col: string; up?: boolean; speed?: number; size?: number; o?: number; seed?: number; kind?: 'dot' | 'leaf' | 'rain'}> = ({f, n = 26, col, up = true, speed = 60, size = 4, o = 1, seed = 1, kind = 'dot'}) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const r1 = hash(seed, i, 1), r2 = hash(seed, i, 2), r3 = hash(seed, i, 3);
    const per = 1300 / (speed * (0.6 + r2));
    const ph = (((f / 30 + r3 * per) % per) / per);
    const yy = up ? 1200 - ph * 1400 : -150 + ph * 1400;
    const xx = -100 + 2120 * r1 + 40 * Math.sin(f / 30 * (0.8 + r2) + i);
    const sz = size * (0.6 + r2);
    if (kind === 'dot') d += circ(xx, yy, sz * (0.6 + 0.4 * Math.sin(f / 7 + i)));
    else if (kind === 'leaf') d += poly([rot([-sz * 3, 0], f / 20 + i, [0, 0]), rot([0, -sz], f / 20 + i), rot([sz * 3, 0], f / 20 + i), rot([0, sz], f / 20 + i)].map(([a, b]) => [a + xx, b + yy] as P));
    else d += ribbon([[xx, yy], [xx - 6, yy + 40]], 2, 2);
  }
  return <path d={d} fill={col} opacity={o} />;
};

export const World: React.FC<{x: number; y: number; r: number; o?: number; f: number; col?: string}> = ({x, y, r, o = 1, f, col = '#3d7a8a'}) => (
  <g opacity={o} filter="url(#p1)">
    <path d={circ(x, y, r)} fill={col} />
    <path d={ell(x + Math.sin(f / 40 + x) * r * 0.3, y - r * 0.2, r * 0.4, r * 0.22) + ell(x - r * 0.3, y + r * 0.35, r * 0.3, r * 0.16)} fill="#7aa86a" />
  </g>
);

export const Gate: React.FC<{x: number; y: number; s?: number; o?: number; open?: number; crack?: number}> = ({x, y, s = 1, o = 1, open = 0, crack = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <g filter="url(#p2)">
      <path d={poly([[-420, 0], [-300, 0], [-300, -560], [-420, -560]]) + poly([[300, 0], [420, 0], [420, -560], [300, -560]])} fill="#a07637" />
      <path d={poly([[-460, -560], [460, -560], [400, -640], [0, -760], [-400, -640]])} fill={C.gold} />
      <path d={poly([[-300, 0], [-300 + 300 * (1 - open), 0], [-300 + 300 * (1 - open), -500], [-300, -500]])} fill="#c8902e" />
      <path d={poly([[300, 0], [300 - 300 * (1 - open), 0], [300 - 300 * (1 - open), -500], [300, -500]])} fill="#c8902e" />
    </g>
    {crack > 0 && <path d={line([[-40, -760], [10, -640], [-30, -520], [30, -380], [-10, -240], [20, -100], [0, 0]].slice(0, 1 + Math.ceil(6 * crack)) as P[])} stroke="#1a0c08" strokeWidth={10} fill="none" />}
  </g>
);

export const Palace: React.FC<{x: number; y: number; s?: number; o?: number; crack?: number}> = ({x, y, s = 1, o = 1, crack = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <g filter="url(#p2)">
      {[-360, -180, 0, 180, 360].map((xx, i) => (
        <path key={i} d={poly([[xx - 60, 0], [xx + 60, 0], [xx + 50, -300 - (i === 2 ? 200 : i % 2 ? 60 : 0)], [xx, -380 - (i === 2 ? 260 : i % 2 ? 90 : 0)], [xx - 50, -300 - (i === 2 ? 200 : i % 2 ? 60 : 0)]])} fill={i === 2 ? C.gold : '#c8902e'} />
      ))}
      <path d={poly([[-460, 0], [460, 0], [480, 40], [-480, 40]])} fill="#a07637" />
    </g>
    {crack > 0 && <path d={line([[0, -640], [30, -520], [-20, -400], [40, -260], [-10, -120], [20, 0]].slice(0, 1 + Math.ceil(5 * crack)) as P[])} stroke="#1a0c08" strokeWidth={9} fill="none" />}
  </g>
);

export const Ring: React.FC<{x: number; y: number; r: number; k: number; col?: string; w?: number}> = ({x, y, r, k, col = '#fff0c0', w = 10}) =>
  k <= 0 || k >= 1 ? null : <path d={circ(x, y, r * k)} fill="none" stroke={col} strokeWidth={w * (1 - k)} opacity={1 - k} />;

export const Hexagon: React.FC<{x: number; y: number; r: number; o: number; rot?: number}> = ({x, y, r, o, rot: rr = 0}) => {
  const pts: P[] = Array.from({length: 6}, (_, i) => [x + r * Math.cos((i * Math.PI) / 3 + rr), y + r * Math.sin((i * Math.PI) / 3 + rr)]);
  return <path d={poly(pts)} fill="none" stroke={C.goldHi} strokeWidth={8} opacity={o} filter="url(#glow)" />;
};

export const SunDisc: React.FC<{x: number; y: number; r: number; o?: number; col?: string; f: number}> = ({x, y, r, o = 1, col = '#ffd77a', f}) => (
  <g opacity={o}>
    <path d={rays(x, y, r * 1.1, r * 1.6, 16, f / 400)} fill={col} opacity={0.6} />
    <path d={circ(x, y, r)} fill={col} filter="url(#p1)" />
  </g>
);
export const Moon: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) => (
  <g opacity={o} filter="url(#p1)">
    <path d={`M${x},${y - r} a${r},${r} 0 1,0 0,${2 * r} a${r * 0.75},${r} 0 1,1 0,${-2 * r}Z`} fill="#f4ecd0" />
  </g>
);
export const Book: React.FC<{x: number; y: number; s?: number; open?: number; o?: number; burn?: number}> = ({x, y, s = 1, open = 1, o = 1, burn = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o * (1 - burn)} filter="url(#p2)">
    <path d={poly([[-10, -160], [-10 - 220 * open, -150], [-10 - 220 * open, 150], [-10, 160]])} fill="#2a6a8a" />
    <path d={poly([[10, -160], [230, -150], [230, 150], [10, 160]])} fill="#2a6a8a" />
    <path d={poly([[20, -140], [210, -130], [210, 130], [20, 140]])} fill="#e8e2d6" transform={`scale(${open} 1)`} />
  </g>
);
