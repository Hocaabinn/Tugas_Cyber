import React from 'react';
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, monoFont } from '../theme';

type SfxCueProps = {
  src: string;
  from: number;
  durationInFrames?: number;
  volume?: number;
};

export const SfxCue: React.FC<SfxCueProps> = ({
  src,
  from,
  durationInFrames = 30,
  volume = 0.35,
}) => {
  return (
    <Sequence from={Math.max(0, from)} durationInFrames={durationInFrames}>
      <Audio src={staticFile(src)} volume={volume} />
    </Sequence>
  );
};

type HighlighterProps = {
  children: React.ReactNode;
  color?: string;
  delay?: number;
  textColor?: string;
  withSound?: boolean;
};

/**
 * Vox / Documentary-style marker highlight sweep behind text.
 */
export const Highlighter: React.FC<HighlighterProps> = ({
  children,
  color = COLORS.amber,
  delay = 15,
  textColor = '#080C14',
  withSound = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - delay, fps, config: { damping: 18, stiffness: 110 } });
  const widthPct = interpolate(progress, [0, 1], [0, 100]);

  return (
    <span style={{ position: 'relative', display: 'inline-block', padding: '0 8px' }}>
      {withSound && <SfxCue src="sfx/pop.wav" from={delay} durationInFrames={15} volume={0.22} />}
      <span
        style={{
          position: 'absolute',
          left: 0,
          top: '8%',
          bottom: '4%',
          width: `${widthPct}%`,
          backgroundColor: color,
          borderRadius: 4,
          zIndex: 0,
        }}
      />
      <span
        style={{
          position: 'relative',
          zIndex: 1,
          color: widthPct > 45 ? textColor : COLORS.text,
          fontWeight: 800,
        }}
      >
        {children}
      </span>
    </span>
  );
};

type AnimatedLineProps = {
  color?: string;
  delay?: number;
  width?: string | number;
};

export const AnimatedLine: React.FC<AnimatedLineProps> = ({
  color = COLORS.cardBorder,
  delay = 8,
  width = '100%',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - delay, fps, config: { damping: 20, stiffness: 90 } });

  return (
    <div
      style={{
        width,
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.08)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${interpolate(progress, [0, 1], [0, 100])}%`,
          height: '100%',
          backgroundColor: color,
        }}
      />
    </div>
  );
};

type StampBadgeProps = {
  text: string;
  color?: string;
  delay?: number;
  rotate?: number;
  withSound?: boolean;
};

/**
 * Archival / Classified dossier stamp effect.
 */
export const StampBadge: React.FC<StampBadgeProps> = ({
  text,
  color = COLORS.rose,
  delay = 10,
  rotate = -3,
  withSound = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 160 } });
  const scale = interpolate(s, [0, 1], [1.8, 1]);
  const opacity = interpolate(s, [0, 0.4, 1], [0, 1, 0.9]);

  return (
    <div
      style={{
        display: 'inline-block',
        padding: '6px 14px',
        border: `2px solid ${color}`,
        borderRadius: 6,
        fontFamily: monoFont,
        fontSize: 13,
        fontWeight: 800,
        letterSpacing: '0.14em',
        color,
        opacity,
        transform: `rotate(${rotate}deg) scale(${scale})`,
      }}
    >
      {withSound && <SfxCue src="sfx/stamp.wav" from={delay} durationInFrames={20} volume={0.35} />}
      {text}
    </div>
  );
};
