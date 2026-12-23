import React from 'react';
import { Composition } from 'remotion';
import { ImitationGameReview } from './Video';
import { FPS, TOTAL_DURATION_FRAMES, VideoProps } from './theme';

const defaultProps: VideoProps = {
  studentName: 'Bintang [Nama Lengkap]',
  studentNim: '[NIM Kamu]',
  courseName: 'Pengantar Cryptography',
  showPipGuide: false,
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ImitationGameReview"
      component={ImitationGameReview}
      durationInFrames={TOTAL_DURATION_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={defaultProps}
    />
  );
};

