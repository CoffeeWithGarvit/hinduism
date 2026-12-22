/** short form for Vishnu scenes: one object describes mood, camera keys, jolts, lights and the drawing */
import React from 'react';
import {Mood, Cam, Light} from '../kit/Stage';
import {Particles} from '../kit/props';
import {poly} from '../kit/geo';
import {ramp} from '../lib/anim';
import {SceneDef, ck} from './common';
import {MStage, shake, addShake} from './bh';
export type Shot = {
  m?: Mood; a?: Mood; b?: Mood; k?: number; cam: [number, Partial<Cam>][]; sh?: [number, number][];
  L?: {x: number; y: number; r: number; c?: string; k?: number}[]; rings?: {x: number; y: number}; pc?: string; pn?: number; pdown?: boolean; leaf?: boolean; front?: React.ReactNode; el: React.ReactNode;
};
export const sc = (a: number, w: string | null, fn: (f: number, s0: number, s1: number) => Shot): SceneDef => ({
  a, ...(w ? {w} : {}),
  render: (f, s0, s1) => {
    const q = fn(f, s0, s1);
    const cam = addShake(ck(f, q.cam), ...(q.sh ?? []).map(([t, amp]) => shake(f, t, amp, 15)));
    return (
      <MStage f={f} mood={q.m} a={q.a} b={q.b} k={q.k} cam={cam} rings={q.rings ?? {x: 960, y: 460}} lights={q.L ?? []} front={q.front}>
        {q.el}
        <Particles f={f} col={q.pc ?? '#ffd36b'} n={q.pn ?? 22} o={0.5} speed={20} size={q.leaf ? 6 : 3} up={!q.pdown} kind={q.leaf ? 'leaf' : 'dot'} seed={a * 3 + 1} />
      </MStage>
    );
  },
});
export const Gnd: React.FC<{y: number; col: string}> = ({y, col}) => <path d={poly([[-900, y], [2900, y], [2900, 2600], [-900, 2600]])} fill={col} filter="url(#p1)" />;
export const Glow: React.FC<{x: number; y: number; r: number; k: number; col?: string}> = ({x, y, r, k, col = '#ffd36b'}) =>
  k <= 0.01 ? null : <Light x={x} y={y} r={r * 1.9} c={col} k={k} />;
/** 0→1→0 pulse around t */
export const pulse = (f: number, t: number, up = 5, down = 26) => ramp(f, t - up, t) * (1 - ramp(f, t + 4, t + down));
