import React from 'react';
import {P, poly, ribbon, circ, ell, bez, rot, rays, line} from './geo';
import {L} from './Stage';

export const C = {
  gold: '#e8b23a', goldHi: '#ffd36b', bone: '#f3e6cc', saffron: '#e9873a', white: '#efe6d6', ink: '#1a1416',
  indra: '#4a3f8f', sage: '#8a4f3a', sageDk: '#5e3226', beard: '#b9aa98', vishnu: '#3c62b8', shiva: '#8a9aa8',
  brahma: '#c9773a', demon: '#3f5a3a', tvashta: '#7a4630', woman: '#9a5a44', red: '#b8342a', maroon: '#6e2228',
};

type Arm = [number, number];
export type FigProps = {
  x: number; y: number; s?: number; flip?: boolean; o?: number; d?: 0 | 1 | 2 | 3; f?: number;
  pose?: 'stand' | 'sit' | 'kneel'; bend?: number; tilt?: number;
  skin?: string; cloth?: string; cloth2?: string; gown?: boolean;
  head?: 'none' | 'crown' | 'tiara' | 'bun' | 'jata' | 'veil' | 'horns' | 'brahma' | 'horse' | 'turban';
  headless?: boolean; noLegs?: boolean; beard?: string | false; heads?: number; halo?: number; haloCol?: string;
  aL?: Arm; aR?: Arm; holdL?: React.ReactNode; holdR?: React.ReactNode; holdL2?: React.ReactNode; holdR2?: React.ReactNode; arms4?: boolean; collar?: boolean;
  xray?: number; glowCore?: number;
};

const UP = 118, FORE = 112;
export function armPts(sh: P, a: Arm, side: 1 | -1) {
  const d1 = rot([0, 1], side * (a[0] * Math.PI) / 180);
  const el: P = [sh[0] + d1[0] * UP, sh[1] + d1[1] * UP];
  const ang2 = side * ((a[0] + a[1]) * Math.PI) / 180;
  const d2 = rot([0, 1], ang2);
  const hd: P = [el[0] + d2[0] * FORE, el[1] + d2[1] * FORE];
  return {el, hd, ang: (ang2 * 180) / Math.PI};
}

export const Halo: React.FC<{x: number; y: number; r: number; k: number; f: number; col?: string}> = ({x, y, r, k, f, col = C.goldHi}) =>
  k <= 0.01 ? null : (
    <g opacity={k}>
      <path d={rays(x, y, r * 1.08, r * (1.5 + 0.1 * k), 18, f / 300)} fill={col} opacity={0.75} />
      <path d={circ(x, y, r * (0.85 + 0.15 * k))} fill={col} opacity={0.92} />
      <path d={circ(x, y, r * 0.78)} fill="#fff4d0" opacity={0.25} />
    </g>
  );

export const Figure: React.FC<FigProps> = (p) => {
  const {x, y, s = 1, flip = false, o = 1, d = 1, f = 0, pose = 'stand', bend = 0, tilt = 0, skin = C.sage, cloth = C.white, cloth2 = C.saffron,
    head = 'none', beard = false, heads = 1, halo = 0, haloCol, aL = [12, 8], aR = [12, 8], holdL, holdR, arms4, collar, gown, xray = 0, glowCore = 0, headless, noLegs} = p;
  const br = 1 + 0.012 * Math.sin(f / 22);
  const hipY = pose === 'stand' ? -300 : pose === 'sit' ? -120 : -190;
  const shY = hipY - 165;
  const hY = shY - 70;
  const shL: P = [-82, shY + 10], shR: P = [82, shY + 10];
  const A = armPts(shL, aL, 1), B = armPts(shR, aR, -1);
  const legs =
    pose === 'stand' ? (
      gown ? (
        <path d={poly([[-70, hipY - 150], [70, hipY - 150], [105, 0], [-105, 0]])} fill={cloth} />
      ) : (
        <>
          <path d={poly([[-58, hipY], [58, hipY], [80, -20], [10, -20], [0, hipY + 60], [-10, -20], [-80, -20]])} fill={cloth} />
          <path d={ell(-46, -10, 34, 12) + ell(46, -10, 34, 12)} fill={skin} />
        </>
      )
    ) : pose === 'sit' ? (
      <path d={poly([[-180, -20], [-150, -80], [-60, -118], [60, -118], [150, -80], [180, -20], [140, 10], [0, 22], [-140, 10]])} fill={cloth} />
    ) : (
      <path d={poly([[-60, hipY], [60, hipY], [110, -30], [120, 0], [-90, 0], [-70, -40]])} fill={cloth} />
    );
  const arm = (sh: P, a: {el: P; hd: P}, hold: React.ReactNode, angle: number, key: string) => (
    <g key={key}>
      <path d={circ(sh[0], sh[1], 27) + ribbon([sh, a.el], 46, 38) + circ(a.el[0], a.el[1], 19) + ribbon([a.el, a.hd], 38, 30)} fill={skin} />
      <g transform={`translate(${a.hd[0]} ${a.hd[1]}) rotate(${angle})`}>
        <path d={ell(0, 16, 21, 29) + ribbon([[12, 2], [26, 18], [24, 34]], 12, 8)} fill={skin} />
        <path d={ribbon([[-17, -2], [17, -2]], 7, 7)} fill={cloth2} opacity={0.85} />
      </g>
      {hold && <g transform={`translate(${a.hd[0]} ${a.hd[1]}) rotate(${angle - 180})`}>{hold}</g>}
    </g>
  );
  const A2 = arms4 ? armPts([-74, shY + 30], [aL[0] + 40, aL[1] + 20], 1) : null;
  const B2 = arms4 ? armPts([74, shY + 30], [aR[0] + 40, aR[1] + 20], -1) : null;
  const headG = headless ? null : (
    <g transform={`rotate(${tilt} 0 ${hY + 40})`}>
      {head === 'veil' && <path d={poly([[-62, hY - 30], [0, hY - 66], [62, hY - 30], [80, hY + 140], [-80, hY + 140]])} fill={cloth2} />}
      {head === 'horse' ? (
        <>
        <path d={poly([[-30, hY + 40], [-36, hY - 20], [-20, hY - 70], [6, hY - 92], [14, hY - 118], [22, hY - 92], [70, hY - 40], [104, hY + 6], [96, hY + 30], [60, hY + 28], [26, hY + 44]])} fill="#c8b8a0" />
          <path d={poly([[-36, hY - 20], [-20, hY - 70], [6, hY - 92], [-4, hY - 60], [-22, hY - 10], [-30, hY + 40]])} fill="#6b4a32" />
          <path d={circ(40, hY - 46, 6)} fill="#2a1a14" />
        </>
      ) : headless ? null : (
        <>
          {heads >= 3 && <path d={circ(-78, hY + 6, 40)} fill={skin} />}
          {heads >= 2 && <path d={circ(78, hY + 6, 40)} fill={skin} />}
          {head === 'brahma' && [-1, 1].map((q) => (
            <g key={q} filter="url(#p0)">
              <path d={circ(q * 58, hY + 6, 36)} fill="#a85c2a" />
              <path d={poly([[q * 40, hY + 24], [q * 88, hY + 14], [q * 84, hY + 74]])} fill="#d8ccb8" />
              <path d={poly([[q * 26, hY - 22], [q * 30, hY - 66], [q * 58, hY - 96], [q * 84, hY - 60], [q * 92, hY - 14]])} fill="#c8922a" />
            </g>
          ))}
          <path d={circ(0, hY, 44)} fill={skin} />
          <rect x={-18} y={hY + 36} width={36} height={34} fill={skin} />
        </>
      )}
      {beard && !headless && head !== 'horse' && <path d={poly([[-30, hY + 18], [30, hY + 18], [24, hY + 62], [0, hY + 92], [-24, hY + 62]])} fill={beard as string} />}
      {head === 'bun' && <path d={circ(0, hY - 58, 24) + circ(0, hY - 76, 16)} fill={C.sageDk} />}
      {head === 'jata' && (
        <>
          <path d={poly([[-30, hY - 30], [-22, hY - 110], [0, hY - 130], [22, hY - 110], [30, hY - 30]])} fill="#3a2a2a" />
          <path d="M-18,-0 a26,26 0 1,0 36,0 a20,20 0 1,1 -36,0Z" transform={`translate(0 ${hY - 92})`} fill="#f4ecd0" />
        </>
      )}
      {(head === 'crown' || head === 'brahma') && (
        <>
          <path d={poly([[-50, hY - 32], [-56, hY - 62], [-42, hY - 80], [-38, hY - 110], [-24, hY - 130], [-20, hY - 158], [0, hY - 210], [20, hY - 158], [24, hY - 130], [38, hY - 110], [42, hY - 80], [56, hY - 62], [50, hY - 32]])} fill={C.gold} />
          {head === 'crown' && <path d={circ(-46, hY + 14, 9) + circ(46, hY + 14, 9)} fill={C.gold} />}
        </>
      )}
      {head === 'tiara' && <path d={poly([[-44, hY - 30], [-40, hY - 62], [-20, hY - 50], [0, hY - 84], [20, hY - 50], [40, hY - 62], [44, hY - 30]])} fill={C.gold} />}
      {head === 'turban' && <path d={ell(0, hY - 34, 50, 30)} fill={cloth2} />}
      {head === 'horns' && <path d={ribbon(bez([-30, hY - 30], [-60, hY - 70], [-80, hY - 90], [-50, hY - 130], 12), 18, 3) + ribbon(bez([30, hY - 30], [60, hY - 70], [80, hY - 90], [50, hY - 130], 12), 18, 3)} fill="#d8c8a8" />}
    </g>
  );
  const torso = gown
    ? poly([[-80, shY], [80, shY], [70, hipY - 140], [-70, hipY - 140]])
    : poly([[-84, shY], [84, shY], [70, shY + 80], [58, hipY], [-58, hipY], [-70, shY + 80]]);
  const upper = (
    <g transform={`rotate(${bend} 0 ${hipY})`}>
      {A2 && arm([-74, shY + 30], A2, p.holdL2, A2.ang, 'a2')}
      {B2 && arm([74, shY + 30], B2, p.holdR2, B2.ang, 'b2')}
      <path d={torso} fill={gown ? cloth : skin} />
      {!gown && <path d={ribbon([[-70, shY + 8], [56, hipY - 10]], 22, 22)} fill={cloth2} />}
      {collar && <path d={ribbon(bez([-60, shY + 4], [-30, shY + 46], [30, shY + 46], [60, shY + 4], 14), 12, 12)} fill={C.gold} />}
      {headG}
      {arm(shL, A, holdL, A.ang, 'a')}
      {arm(shR, B, holdR, B.ang, "b")}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s * br})`} opacity={o}>
      {halo > 0 && <g transform={`rotate(${bend} 0 ${hipY})`}><Halo x={0} y={hY} r={110} k={halo} f={f} col={haloCol} /></g>}
      <g filter={`url(#p${d})`}>
        {!noLegs && legs}
        {upper}
      </g>
      {xray > 0 && <Bones y0={hipY} shY={shY} hY={hY} k={xray} bend={bend} />}
      {glowCore > 0 && (
        <g style={{mixBlendMode: 'screen'}} opacity={glowCore}>
          <path d={ell(0, (hipY + shY) / 2, 46, 120)} fill="#ffd36b" filter="url(#soft)" />
        </g>
      )}
    </g>
  );
};

/** glowing skeleton inside a figure */
export const Bones: React.FC<{y0: number; shY: number; hY: number; k: number; bend?: number}> = ({y0, shY, hY, k, bend = 0}) => {
  const vs: string[] = [];
  const n = 9;
  for (let i = 0; i < n; i++) {
    const yy = y0 - 6 - i * ((y0 - shY - 10) / (n - 1));
    const s = 0.55 - i * 0.015;
    vs.push(poly([[-30 * s, yy - 10 * s], [30 * s, yy - 10 * s], [36 * s, yy], [30 * s, yy + 10 * s], [-30 * s, yy + 10 * s], [-36 * s, yy]]));
    vs.push(poly([[-30 * s, yy - 5], [-66 * s, yy - 9], [-66 * s, yy + 3], [-30 * s, yy + 6]]) + poly([[30 * s, yy - 5], [66 * s, yy - 9], [66 * s, yy + 3], [30 * s, yy + 6]]));
  }
  const ribs = [0, 1, 2, 3, 4].map((i) => {
    const yy = shY + 30 + i * 22;
    return ribbon(bez([12, yy], [60, yy - 14], [74 - 4 * i, yy + 14], [56 - 4 * i, yy + 40], 12, Math.min(1, k * 1.3)), 6, 4) +
      ribbon(bez([-12, yy], [-60, yy - 14], [-74 + 4 * i, yy + 14], [-56 + 4 * i, yy + 40], 12, Math.min(1, k * 1.3)), 6, 4);
  });
  return (
    <g transform={`rotate(${bend} 0 ${y0})`} opacity={k}>
      <g filter="url(#glow)">
        <path d={vs.join('')} fill={C.bone} />
        <path d={ribs.join('')} fill={C.bone} />
        <path d={circ(0, hY, 32)} fill="none" stroke={C.bone} strokeWidth={5} />
        <path d={line(bez([-40, y0 - 4], [-56, y0 - 40], [56, y0 - 40], [40, y0 - 4], 16))} fill="none" stroke={C.bone} strokeWidth={6} />
      </g>
    </g>
  );
};

/** Vritra: a mountain of a demon. mouth 0..1, arms flags, hair copper, sun eyes */
export const Vritra: React.FC<{x: number; y: number; s?: number; f: number; o?: number; mouth?: number; armL?: number; armR?: number; eyes?: number; hair?: number; club?: number; calm?: number; tilt?: number}> = ({x, y, s = 1, f, o = 1, mouth = 0, armL = 1, armR = 1, eyes = 1, hair = 1, club = 0, calm = 0, tilt = 0}) => {
  const body: P[] = [];
  const N = 40;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const xx = -620 + 1240 * u;
    const yy = -40 - 760 * Math.pow(Math.sin(Math.PI * u), 1.4) - 30 * Math.sin(u * 23 + 1) - 18 * Math.sin(u * 51);
    body.push([xx, yy]);
  }
  body.push([660, 400], [-660, 400]);
  const hairD = Array.from({length: 13}, (_, i) => {
    const a = -Math.PI / 2 + (i - 6) * 0.2;
    const sw = Math.sin(f / 18 + i) * 0.06;
    const c: P = [0, -700];
    const L = (260 + 60 * Math.sin(i * 2.1)) * hair;
    return ribbon(bez(c, [c[0] + Math.cos(a + sw) * L * 0.4, c[1] + Math.sin(a + sw) * L * 0.4], [c[0] + Math.cos(a + sw * 2) * L * 0.8, c[1] + Math.sin(a + sw * 2) * L * 0.8], [c[0] + Math.cos(a + sw * 3) * L, c[1] + Math.sin(a + sw * 3) * L], 12), 46, 4);
  }).join('');
  const armPath = (side: number, k: number) => {
    const sh: P = [side * 420, -420];
    const lift = Math.sin(f / 26 + side) * 20;
    return ribbon(bez(sh, [side * 620, -360 + lift], [side * 700, -120 + lift], [side * 640, 60], 16), 170 * k, 120 * k) + circ(side * 640, 60, 80 * k);
  };
  const m = mouth;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`} opacity={o}>
      <g filter="url(#p3)">
        {hair > 0 && <path d={hairD} fill="#b5562c" />}
        {armL > 0 && <path d={armPath(-1, armL)} fill="#231a22" />}
        {armR > 0 && <path d={armPath(1, armR)} fill="#231a22" />}
        {club > 0 && (
          <g transform={`translate(640 60) rotate(${-40 + club * 70})`}>
            <path d={poly([[-18, 0], [18, 0], [40, -420], [-40, -420]])} fill="#3a3640" />
            <path d={circ(0, -440, 70)} fill="#4a4650" />
          </g>
        )}
        <path d={poly(body)} fill="#1c161e" />
        <path d={poly(body.slice(4, 37).map(([a, b]) => [a * 0.7, b * 0.75 + 60] as P).concat([[440, 300], [-440, 300]]))} fill="#271e28" />
      </g>
      {eyes > 0 && (
        <g opacity={eyes} filter="url(#glow)">
          <path d={calm > 0 ? ribbon([[-200, -470], [-110, -462]], 22, 22) + ribbon([[110, -462], [200, -470]], 22, 22) : circ(-150, -470, 46) + circ(150, -470, 46)} fill="#ffcf4a" />
          {calm <= 0 && <path d={circ(-150, -470, 20) + circ(150, -470, 20)} fill="#fff6d0" />}
        </g>
      )}
      {m > 0.01 && (
        <g>
          <path d={ell(0, -300 + 60 * m, 260 * (0.4 + 0.6 * m), 30 + 230 * m)} fill="#5a1418" />
          <path d={ell(0, -290 + 60 * m, 220 * (0.4 + 0.6 * m), 18 + 200 * m)} fill="#0a0406" />
        </g>
      )}
    </g>
  );
};

export const Elephant: React.FC<{x: number; y: number; s?: number; f: number; o?: number; walk?: number}> = ({x, y, s = 1, f, o = 1, walk = 0}) => {
  const leg = (lx: number, ph: number) => {
    const sw = Math.sin(f / 8 + ph) * 18 * walk;
    return poly([[lx - 34, -150], [lx + 34, -150], [lx + 30 + sw, 0], [lx - 30 + sw, 0]]);
  };
  const trunk = ribbon(bez([-250, -260], [-330, -200], [-320 + Math.sin(f / 20) * 20, -90], [-280, -20], 16), 70, 28);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} filter="url(#p2)">
      <path d={leg(-170, 0) + leg(-60, 2) + leg(80, 1) + leg(180, 3)} fill="#d9d2c6" />
      <path d={ell(0, -250, 260, 150)} fill="#ece6da" />
      <path d={circ(-230, -290, 96)} fill="#ece6da" />
      <path d={trunk} fill="#ece6da" />
      <path d={ell(-180, -280, 70, 100)} fill="#d9d2c6" />
      <path d={ribbon(bez([-280, -230], [-330, -220], [-370, -250], [-380, -290], 10), 14, 4) + ribbon(bez([-260, -220], [-300, -200], [-340, -210], [-360, -240], 10), 12, 3)} fill="#fff8ea" />
      <path d={poly([[-120, -390], [120, -390], [140, -300], [-140, -300]])} fill={C.red} />
      <path d={ribbon([[-130, -300], [130, -300]], 14, 14)} fill={C.gold} />
    </g>
  );
};

export const Horse: React.FC<{x: number; y: number; s?: number; f: number; o?: number; gallop?: number; col?: string}> = ({x, y, s = 1, f, o = 1, gallop = 1, col = '#d8c8a8'}) => {
  const ph = f / 4;
  const leg = (lx: number, p: number) => {
    const a = Math.sin(ph + p) * 0.5 * gallop;
    const k: P = rot([0, 80], a);
    const ft: P = rot([0, 80], a * 1.6 - 0.3 * gallop);
    return ribbon([[lx, -150], [lx + k[0], -150 + k[1]], [lx + k[0] + ft[0], -150 + k[1] + ft[1]]], 26, 14);
  };
  return (
    <g transform={`translate(${x} ${y + Math.abs(Math.sin(ph)) * -10 * gallop}) scale(${s})`} opacity={o} filter="url(#p2)">
      <path d={leg(-110, 0) + leg(-80, 1.4) + leg(90, 2.6) + leg(120, 4)} fill={col} />
      <path d={ell(0, -190, 160, 62)} fill={col} />
      <path d={poly([[110, -220], [150, -300], [190, -330], [230, -320], [250, -290], [210, -280], [170, -200]])} fill={col} />
      <path d={ribbon(bez([-150, -200], [-210, -200 + Math.sin(f / 6) * 20], [-230, -150], [-240, -110], 12), 30, 6)} fill="#6a4a30" />
      <path d={ribbon(bez([150, -300], [170, -330], [190, -340], [206, -336], 10), 26, 10)} fill="#6a4a30" />
    </g>
  );
};

export const Deer: React.FC<{x: number; y: number; s?: number; f: number; o?: number; flip?: boolean}> = ({x, y, s = 1, f, o = 1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o} filter="url(#p1)">
    <path d={poly([[-80, -120], [-70, 0], [-60, 0], [-56, -110]]) + poly([[60, -120], [70, 0], [80, 0], [74, -110]])} fill="#a06a3e" />
    <path d={ell(0, -130, 100, 40)} fill="#b87a48" />
    <g transform={`rotate(${Math.sin(f / 30) * 6} 80 -150)`}>
      <path d={poly([[70, -150], [96, -220], [130, -236], [146, -222], [110, -200], [96, -140]])} fill="#b87a48" />
      <path d={ribbon([[110, -228], [100, -290], [80, -310]], 6, 3) + ribbon([[100, -270], [126, -296]], 5, 3)} fill="#6a4a30" />
    </g>
  </g>
);

export const Bird: React.FC<{x: number; y: number; s?: number; f: number; o?: number; col?: string}> = ({x, y, s = 1, f, o = 1, col = '#f0e4cc'}) => {
  const w = Math.sin(f / 3) * 30;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <path d={poly([[-40, w], [-10, 0], [0, 6], [10, 0], [40, w], [12, 8], [0, 16], [-12, 8]])} fill={col} />
    </g>
  );
};
