import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig, getInputProps} from 'remotion';
const PERF: string = (getInputProps() as any).perf ?? '';
import {words, sentences, fr, cue} from './lib/time';
import {ramp} from './lib/anim';
import {SCENES} from './scenes';

export {TOTAL_FRAMES} from './lib/time';
import {TOTAL_FRAMES} from './lib/time';
const XF = 16; // crossfade frames

// ---------- scene windows: each scene starts a little before its first sentence and runs to the next scene
type Win = {start: number; end: number; i: number};
const startOf = (sc: (typeof SCENES)[number]) => (sc.w ? cue(sc.a, sc.w, sc.n ?? 0) : fr(sentences[sc.a - 1].s)) - 10;
const WINS: Win[] = SCENES.map((sc, i) => {
  const start = i === 0 ? 0 : startOf(sc);
  const next = SCENES[i + 1];
  const end = next ? startOf(next) : TOTAL_FRAMES;
  return {start, end, i};
});

// ---------- captions
const KEY = new Set(['ravana', 'dashagriva', 'shiva', 'kailash', 'nandi', 'parvati', 'kubera', 'brahma', 'lanka', 'hanuman', 'monkey', 'monkeys', 'mountain', 'toe', 'sword', 'chariot', 'curse', 'cursed', 'straw', 'scream', 'tandava']);
const norm = (w: string) => w.toLowerCase().replace(/[^a-z']/g, '').replace(/'s$/, '');
type Chunk = {ids: number[]; s: number; e: number};
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let cur: number[] = [];
  let len = 0;
  const flush = () => {
    if (cur.length) out.push({ids: cur, s: words[cur[0]].s, e: words[cur[cur.length - 1]].e});
    cur = [];
    len = 0;
  };
  words.forEach((w, i) => {
    if (!w.w) return;
    if (cur.length && (len + w.w.length > 30 || w.s - words[cur[cur.length - 1]].e > 0.45)) flush();
    cur.push(i);
    len += w.w.length + 1;
    if (/[.?!]$/.test(w.w) || (/[,;:]$/.test(w.w) && cur.length >= 2) || cur.length >= 5) flush();
  });
  flush();
  return out;
})();

const Captions: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  let k = -1;
  for (let i = 0; i < CHUNKS.length; i++) {
    const c = CHUNKS[i];
    const nextS = CHUNKS[i + 1]?.s ?? c.e + 2;
    const hold = Math.min(c.e + 0.7, nextS - 0.04);
    if (t >= c.s - 0.12 && t < hold) {
      k = i;
      break;
    }
  }
  if (k < 0) return null;
  const c = CHUNKS[k];
  const nextS = CHUNKS[k + 1]?.s ?? c.e + 2;
  const hold = Math.min(c.e + 0.7, nextS - 0.04);
  const a = ramp(t, c.s - 0.12, c.s + 0.04) * (1 - ramp(t, hold - 0.1, hold));
  const lift = 10 * (1 - ramp(t, c.s - 0.12, c.s + 0.1));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, display: 'flex', justifyContent: 'center', opacity: a, transform: `translateY(${lift}px)`}}>
      <div style={{position: 'relative', padding: '10px 34px 14px', maxWidth: 1600}}>
        <svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible', filter: 'drop-shadow(5px 8px 6px rgba(10,2,4,0.5))'}} preserveAspectRatio="none" viewBox="0 0 100 100">
          <path d="M0,4 L12,1 L30,3 L48,0 L66,3 L84,1 L100,4 L99,96 L82,99 L64,97 L46,100 L28,97 L10,99 L1,96 Z" fill="#5c1e1c" fillOpacity={0.93} />
        </svg>
        <div style={{position: 'relative', fontFamily: "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif", fontWeight: 700, fontSize: 52, lineHeight: 1.15, whiteSpace: 'nowrap', letterSpacing: 0.3}}>
          {c.ids.map((i, j) => {
            const w = words[i];
            const st = t >= w.e ? 2 : t >= w.s - 0.04 ? 1 : 0;
            const key = KEY.has(norm(w.w));
            const col = st === 1 ? '#ffc85a' : st === 2 ? (key ? '#ffbe50' : '#faeed8') : 'rgba(240,224,200,0.55)';
            const up = st === 1 ? -4 * ramp(t, w.s - 0.04, w.s + 0.06) : 0;
            return (
              <span key={i} style={{color: col, display: 'inline-block', transform: `translateY(${up}px)`, marginRight: j < c.ids.length - 1 ? 14 : 0}}>
                {w.w}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ---------- always alive: a slow camera breath on every scene, and embers/ash drifting over everything
const breathe = (f: number) => `scale(${1.025 + 0.018 * Math.sin(f / 97)}) translate(${9 * Math.sin(f / 131)}px, ${6 * Math.cos(f / 113)}px)`;
const EMB = Array.from({length: 46}, (_, i) => {
  const h = (k: number) => {
    const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  return {x: h(1) * 1920, sp: 0.6 + 1.6 * h(2), r: 3 + 8 * h(3) ** 2, ph: h(4) * 1000, sw: 20 + 50 * h(5), ash: h(6) < 0.35};
});
const Embers: React.FC<{f: number}> = ({f}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, mixBlendMode: 'screen'}}>
    <defs><filter id="emb"><feGaussianBlur stdDeviation="1.2" /></filter></defs>
    {EMB.map((e, i) => {
      const y = 1120 - ((f * e.sp + e.ph) % 1240);
      const x = e.x + e.sw * Math.sin((f + e.ph) / 40);
      const a = 0.65 + 0.35 * Math.sin((f + e.ph) / 9);
      return <circle key={i} cx={x} cy={y} r={e.r} fill={e.ash ? "#b0a498" : "#ffa04a"} opacity={a * (e.ash ? 0.55 : 1)} filter="url(#emb)" />;
    })}
  </svg>
);

export const Video: React.FC<{captions?: boolean}> = ({captions = true}) => {
  const {fps} = useVideoConfig();
  const f = (useCurrentFrame() * 30) / fps; // scenes are written in 30 fps time
  const live = WINS.filter((w) => f >= w.start - XF / 2 && f < w.end + XF / 2);
  return (
    <AbsoluteFill style={{backgroundColor: '#120a0c'}}>
      {PERF && <style>{(PERF.includes('f') ? 'svg *{filter:none !important}' : '') + (PERF.includes('b') ? '*{mix-blend-mode:normal !important}' : '') + (PERF.includes('o') ? 'img{display:none}' : '')}</style>}
      {live.map((w) => {
        const sc = SCENES[w.i];
        const o = w.i === 0 ? 1 : ramp(f, w.start - XF / 2, w.start + XF / 2);
        return (
          <AbsoluteFill key={w.i} style={{opacity: o, transform: breathe(f)}}>
            {sc.render(f, w.start, w.end)}
          </AbsoluteFill>
        );
      })}
      <Embers f={f} />
      <Img src={staticFile('paper.png')} style={{position: 'absolute', inset: 0, width: 1920, height: 1080, mixBlendMode: 'multiply', opacity: 0.9}} />
      <Img src={staticFile('vignette.png')} style={{position: 'absolute', inset: 0, width: 1920, height: 1080, mixBlendMode: 'multiply'}} />
      <AbsoluteFill style={{backgroundColor: '#000', opacity: ramp(f, TOTAL_FRAMES - 22, TOTAL_FRAMES - 2)}} />
      {captions && <Captions f={f} />}
      <Audio src={staticFile('mix.flac')} />
    </AbsoluteFill>
  );
};
