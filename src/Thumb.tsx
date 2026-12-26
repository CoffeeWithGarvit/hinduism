/** thumbnail layouts and the character sheet (stills only): remotion still RvThumb --props='{"v":"a"}' */
import React from 'react';
import {delayRender, continueRender} from 'remotion';
import {ANTON} from './anton';
import {PaperDefs, Light} from './kit/Stage';
import {Ravana, Kailash, Shiva, NandiM, MFace, Foot, Waves, Hanuman, Parvati, MoonSword, Pushpaka, Lanka, FireRow, mixHex, RHead, RV} from './kit/rvkit';
import {SFace} from './scenes/rv3';
import {Over} from './scenes/rvh';
import {circ} from './kit/geo';
const T: React.FC<{x: number; y: number; s: number; t: string; c?: string; a?: 'start' | 'middle'}> = ({x, y, s, t, c = '#fffdf6', a = 'start'}) => <text x={x} y={y} textAnchor={a} fontFamily="Anton" fontSize={s} fill={c} stroke="#0e0610" strokeWidth={s * 0.09} strokeLinejoin="round" paintOrder="stroke">{t}</text>;
const Bg: React.FC<{c: string; hi: string; cx?: number; cy?: number}> = ({c, hi, cx = 1300, cy = 480}) => <><rect width={1920} height={1080} fill={c} />{[5, 4, 3, 2, 1].map((i) => <path key={i} d={circ(cx, cy, i * 190)} fill={mixHex(c, hi, 0.5 - i * 0.08)} opacity={0.6} />)}</>;
export const Thumb: React.FC<{v: string}> = ({v}) => {
  const [h] = React.useState(() => delayRender('font'));
  React.useEffect(() => { const f = new FontFace('Anton', `url(${ANTON})`); f.load().then((x) => { (document.fonts as any).add(x); continueRender(h); }); }, [h]);
  const f = 40;
  return <svg width={1920} height={1080} viewBox="0 0 1920 1080"><PaperDefs />
    {v === 'a' && <><Bg c="#3a1016" hi="#e0502a" /><Waves x={1290} y={700} f={f} k={0.8} col="#ff9a5a" r={900} w={40} /><Ravana x={1290} y={1640} s={1.62} f={f} arms="lift" m={(i) => (i % 2 ? 0.8 : 1)} eye={1} /><Over y={270} f={f} col="#6d7fa0" seed={3} /><Foot x={1330} y={226} s={1.05} f={f} glow={0.9} /><T x={50} y={470} s={400} t="ONE" /><T x={50} y={900} s={400} t="TOE" c="#FFD21F" /></>}
    {v === 'b' && <><Bg c="#2b1638" hi="#d88a3a" cx={1330} /><Light x={1330} y={500} r={760} c="#ffb04a" k={0.9} /><MFace x={1330} y={520} s={6.6} fur="#8a5a34" face="#e6c096" mark glow={0.9} />{[[930, 190, -14], [1740, 200, 14], [900, 860, -10], [1760, 850, 10]].map(([x, y, r], i) => <RHead key={i} x={x} y={y} r={r} s={2.7} m={0.9} neck={false} col={i % 2 ? RV.skin : '#7a4a62'} />)}<T x={50} y={470} s={330} t="HE" /><T x={50} y={850} s={240} t="LAUGHED" c="#FFD21F" /></>}
    {v === 'c' && <><Bg c="#132a3c" hi="#7ab0d0" cx={1330} /><Kailash x={1330} y={690} s={0.86} f={f} crack={1} col="#6d8aa0" /><Ravana x={1330} y={1230} s={0.98} f={f} arms="lift" m={1} eye={1} /><T x={50} y={470} s={360} t="1000" c="#FFD21F" /><T x={50} y={860} s={330} t="YEARS" /></>}
    {v === 'sheet' && <><Bg c="#2a1a34" hi="#8a6a4a" cx={960} /><Ravana x={400} y={900} s={0.95} f={f} m={0.8} eye={1} arms="wide" ak={0.5} /><NandiM x={840} y={900} s={0.85} f={f} /><Shiva x={1220} y={890} s={0.85} f={f} pose="sit" halo={1} /><clipPath id="fc"><rect x={1480} y={150} width={400} height={400} rx={20} /></clipPath><g clipPath="url(#fc)"><rect x={1480} y={150} width={400} height={400} fill="#1c3446" /><g transform="translate(1680 340) scale(0.4)"><SFace f={f} x={0} y={0} smile={1} /></g></g><clipPath id="fd"><rect x={1480} y={600} width={400} height={380} rx={20} /></clipPath><g clipPath="url(#fd)"><rect x={1480} y={600} width={400} height={380} fill="#1c3446" /><g transform="translate(1690 900) scale(0.42)"><Foot x={0} y={0} f={f} glow={0.6} /></g></g><MoonSword x={1400} y={400} s={0.3} f={f} />
      {[[400, 'RAVANA: ten heads, twenty arms'], [850, "NANDI: a man with a monkey face"], [1220, 'SHIVA'], [1660, "HIS FACE AND FOOT"]].map(([x, t]) => <text key={x} x={x} y={1040} textAnchor="middle" fontFamily="Georgia" fontWeight={700} fontSize={26} fill="#f3e6cc">{t}</text>)}
      {['#6A4256', '#E8B23A', '#7A1F2A', '#8A9AA8', '#B88A5A', '#5A7488', '#E0502A'].map((c, i) => <g key={c}><rect x={40 + i * 130} y={24} width={110} height={56} fill={c} stroke="#f3e6cc" strokeWidth={3} /><text x={95 + i * 130} y={112} textAnchor="middle" fontFamily="monospace" fontSize={22} fill="#f3e6cc">{c}</text></g>)}</>}
  </svg>;
};
void Hanuman; void Parvati; void Pushpaka; void Lanka; void FireRow;
