import React from 'react';
import {Composition} from 'remotion';
import {Video, TOTAL_FRAMES} from './Video';
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Bhasmasura" component={Video} durationInFrames={TOTAL_FRAMES} fps={30} width={1920} height={1080} />
    {/* 4K 60fps master: scenes are written in 30 fps time, Video maps frame*30/fps */}
    <Composition id="Bhasmasura60" component={Video} durationInFrames={TOTAL_FRAMES * 2} fps={60} width={1920} height={1080} />
  </>
);
