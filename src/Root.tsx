import React from 'react';
import { Composition } from 'remotion';
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from './constants';
import { Gemini4NeonVideo } from './Gemini4NeonVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Gemini4NeonPopupBook"
        component={Gemini4NeonVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
