import React from 'react';
import {Composition, Still} from 'remotion';
import {Video, TOTAL_FRAMES} from './Video';
import {Thumb} from './Thumb';
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Ravana" component={Video} durationInFrames={TOTAL_FRAMES} fps={30} width={1920} height={1080} defaultProps={{captions: true}} />
    {/* 4K 60fps master: scenes are written in 30 fps time, Video maps frame*30/fps */}
    <Composition id="Ravana60" component={Video} durationInFrames={TOTAL_FRAMES * 2} fps={60} width={1920} height={1080} defaultProps={{captions: true}} />
    <Still id="RvThumb" component={Thumb} width={1920} height={1080} defaultProps={{v: 'a'}} />
  </>
);
