import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, TOTAL_DURATION_FRAMES, monoFont, sansFont } from '../theme';

type LayoutChromeProps = {
  sectionLabel: string;
  accentColor?: string;
  showPipGuide?: boolean;
  onCamCueText?: string;
  globalOffsetFrames?: number;
  children: React.ReactNode;
};

export const LayoutChrome: React.FC<LayoutChromeProps> = ({
  sectionLabel,
  accentColor = COLORS.amber,
  showPipGuide = false,
  onCamCueText,
  globalOffsetFrames = 0,
  children,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = localFrame + globalOffsetFrames;
  const progressPct = Math.min(100, (globalFrame / TOTAL_DURATION_FRAMES) * 100);

  // Subtle documentary camera push-in
  const entrySpring = spring({ frame: localFrame, fps, config: { damping: 22, stiffness: 75 } });
  const cameraScale = interpolate(entrySpring, [0, 1], [1.02, 1]);

  const chapterNum = sectionLabel.split('•')[0]?.trim() || '01';

  const formatTime = (f: number) => {
    const totalSec = Math.max(0, Math.floor(f / 30));
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        fontFamily: sansFont,
        color: COLORS.text,
        overflow: 'hidden',
      }}
    >
      {/* Subtle architectural dot-grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.14) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          opacity: 0.45,
        }}
      />

      {/* Oversized editorial chapter watermark */}
      <div
        style={{
          position: 'absolute',
          right: 54,
          top: 72,
          fontFamily: monoFont,
          fontSize: 220,
          fontWeight: 800,
          lineHeight: 0.9,
          color: 'rgba(255, 255, 255, 0.025)',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        {chapterNum}
      </div>

      {/* Soft editorial warm/cool ambient light */}
      <div
        style={{
          position: 'absolute',
          top: -260,
          left: -200,
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accentColor}1E 0%, transparent 68%)`,
          filter: 'blur(50px)',
        }}
      />

      {/* Subtle SVG Film Grain Overlay (gives organic, non-AI texture) */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.045,
          pointerEvents: 'none',
          zIndex: 25,
        }}
      >
        <filter id="filmGrain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            seed={Math.floor(globalFrame / 2) % 30}
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#filmGrain)" />
      </svg>

      {/* Cinematic Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, transparent 60%, rgba(3, 5, 10, 0.7) 100%)',
          pointerEvents: 'none',
          zIndex: 26,
        }}
      />

      {/* Documentary Viewfinder Corner Crop Marks */}
      {[
        { top: 20, left: 20, borderTop: '1px solid', borderLeft: '1px solid' },
        { top: 20, right: 20, borderTop: '1px solid', borderRight: '1px solid' },
        { bottom: 20, left: 20, borderBottom: '1px solid', borderLeft: '1px solid' },
        { bottom: 20, right: 20, borderBottom: '1px solid', borderRight: '1px solid' },
      ].map((pos, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: 16,
            height: 16,
            borderColor: 'rgba(148, 163, 184, 0.35)',
            zIndex: 27,
            ...pos,
          }}
        />
      ))}

      {/* Top progress bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          backgroundColor: 'rgba(255,255,255,0.06)',
          zIndex: 30,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            backgroundColor: accentColor,
          }}
        />
      </div>

      {/* Minimalist Documentary Header */}
      <div
        style={{
          position: 'absolute',
          top: 30,
          left: 64,
          right: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 28,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 24, height: 2, backgroundColor: accentColor }} />
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: accentColor,
            }}
          >
            {sectionLabel}
          </span>
        </div>

        <div
          style={{
            fontFamily: monoFont,
            fontSize: 14,
            color: COLORS.textMuted,
            letterSpacing: '0.06em',
          }}
        >
          REC • {formatTime(globalFrame)} / 05:00
        </div>
      </div>

      {/* Main Content */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 64,
          right: 64,
          bottom: 48,
          zIndex: 10,
          transform: `scale(${cameraScale})`,
          transformOrigin: 'center center',
        }}
      >
        {children}
      </div>

      {/* Optional On-Cam PiP Safe Zone Guide */}
      {showPipGuide && (
        <div
          style={{
            position: 'absolute',
            right: 48,
            bottom: 42,
            width: 320,
            height: 180,
            borderRadius: 14,
            border: '2px dashed rgba(56, 189, 248, 0.75)',
            backgroundColor: 'rgba(56, 189, 248, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 40,
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 14,
              fontWeight: 700,
              color: COLORS.cyan,
            }}
          >
            ON-CAM PiP SAFE ZONE
          </span>
          <span style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>
            {onCamCueText || 'Taruh kamera wajah di sini'}
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};
