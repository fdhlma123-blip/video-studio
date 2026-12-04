import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';

export const Root: React.FC = () => (
  <Composition
    id="Main"
    component={Main as any}
    durationInFrames={150}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{scenes: [], rtl: true} as any}
    calculateMetadata={({props}: any) => ({
      durationInFrames: props.totalFrames || 150,
      fps: props.fps || 30,
      width: props.width || 1080,
      height: props.height || 1920,
    })}
  />
);
