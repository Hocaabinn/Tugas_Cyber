import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, VideoProps, monoFont } from '../theme';
import { AnimatedLine, Highlighter, SfxCue, StampBadge } from '../components/EditorFX';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

const useCipherText = (target: string, startFrame: number, durationFrames: number) => {
  const frame = useCurrentFrame();
  if (frame <= startFrame) return target.replace(/[^\s]/g, '•');
  const progress = Math.min(1, (frame - startFrame) / durationFrames);
  const revealedCount = Math.floor(progress * target.length);

  return target
    .split('')
    .map((char, idx) => {
      if (char === ' ') return ' ';
      if (idx < revealedCount) return char;
      const seed = (frame * 7 + idx * 13) % SCRAMBLE_CHARS.length;
      return SCRAMBLE_CHARS[seed];
    })
    .join('');
};

export const Scene1Intro: React.FC<VideoProps> = ({
  studentName,
  studentNim,
  courseName,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isOverview = frame >= 450;
  const overviewOpacity = interpolate(frame, [435, 470], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleOpacity = interpolate(frame, [420, 455], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const titleZoom = interpolate(frame, [0, 450], [1, 1.035], {
    extrapolateRight: 'clamp',
  });

  const decodedTitle = useCipherText('THE IMITATION GAME', 15, 50);
  const subtitleSpring = spring({ frame: frame - 50, fps, config: { damping: 16 } });
  const metaSpring = spring({ frame: frame - 75, fps, config: { damping: 16 } });

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {[16, 23, 30, 37, 44, 51, 58].map((f) => (
        <SfxCue key={f} src="sfx/tick.wav" from={f} durationInFrames={8} volume={0.18} />
      ))}
      <SfxCue src="sfx/whoosh.wav" from={442} durationInFrames={25} volume={0.3} />
      {/* Part 1: Opening Title Card (0:00 - 0:15) */}
      {!isOverview && (
        <div
          style={{
            opacity: titleOpacity,
            transform: `scale(${titleZoom})`,
            transformOrigin: 'left center',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            maxWidth: 1180,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 26 }}>
            <StampBadge text="DECLASSIFIED // 1940–1945" color={COLORS.amber} delay={8} rotate={-2} />
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 15,
                color: COLORS.textMuted,
                letterSpacing: '0.1em',
              }}
            >
              REVIEW FILM — {courseName.toUpperCase()}
            </span>
          </div>

          <div
            style={{
              fontFamily: monoFont,
              fontSize: 82,
              fontWeight: 800,
              letterSpacing: '0.03em',
              lineHeight: 1.05,
              color: COLORS.text,
              marginBottom: 20,
            }}
          >
            {decodedTitle}
          </div>

          <AnimatedLine color={COLORS.amber} delay={35} width={680} />

          <p
            style={{
              fontSize: 29,
              lineHeight: 1.55,
              color: COLORS.textMuted,
              maxWidth: 940,
              margin: '24px 0 0 0',
              opacity: interpolate(subtitleSpring, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(subtitleSpring, [0, 1], [20, 0])}px)`,
            }}
          >
            “<Highlighter color={COLORS.amber} delay={80}>158.962.555.217.826.360.000</Highlighter> kemungkinan
            kombinasi mesin Enigma — bagaimana kriptografi & steganografi mengubah jalannya sejarah.”
          </p>

          <div
            style={{
              marginTop: 48,
              display: 'flex',
              gap: 20,
              alignItems: 'center',
              fontFamily: monoFont,
              fontSize: 17,
              color: COLORS.cyan,
              opacity: interpolate(metaSpring, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(metaSpring, [0, 1], [14, 0])}px)`,
            }}
          >
            <span style={{ color: COLORS.text, fontWeight: 700 }}>{studentName}</span>
            <span style={{ color: COLORS.textMuted }}>//</span>
            <span>NIM {studentNim}</span>
          </div>
        </div>
      )}

      {/* Part 2: Editorial Split-Screen Overview (0:15 - 0:45) */}
      {isOverview && (
        <div
          style={{
            opacity: overviewOpacity,
            height: '100%',
            display: 'grid',
            gridTemplateColumns: '1fr 1.15fr',
            gap: 56,
            alignItems: 'center',
            maxWidth: 1420,
          }}
        >
          {/* Left: Editorial Thesis */}
          <div>
            <StampBadge text="BLETCHLEY PARK, UK" color={COLORS.cyan} delay={465} rotate={-1.5} />
            <h2
              style={{
                fontSize: 52,
                fontWeight: 800,
                margin: '20px 0 18px 0',
                lineHeight: 1.15,
              }}
            >
              Lebih dari Sekadar{' '}
              <Highlighter color={COLORS.amber} delay={485}>
                Memecahkan Kode
              </Highlighter>
            </h2>
            <p
              style={{
                fontSize: 22,
                color: COLORS.textMuted,
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              Kisah nyata <strong style={{ color: COLORS.text }}>Alan Turing</strong> di Perang Dunia II:
              bukan hanya soal menembus enkripsi <strong style={{ color: COLORS.amber }}>Enigma</strong>,
              tetapi juga menjaga agar pihak musuh tidak pernah sadar bahwa sandi mereka telah terbaca.
            </p>
          </div>

          {/* Right: Documentary Numbered Vertical List (non-card) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {[
              {
                num: '01',
                color: COLORS.amber,
                title: 'Kriptografi',
                desc: 'Menembus substitusi rotor polialfabetik Enigma yang di-reset setiap tengah malam.',
              },
              {
                num: '02',
                color: COLORS.cyan,
                title: 'Steganografi & Penyamaran',
                desc: 'Menyembunyikan fakta bahwa pesan telah berhasil didekripsi agar Jerman tidak mengganti sistemnya.',
              },
              {
                num: '03',
                color: COLORS.emerald,
                title: 'Operational Security',
                desc: 'Menyeimbangkan probabilitas statistik, intelijen, dan keamanan operasional di dunia nyata.',
              },
            ].map((item, i) => {
              const s = spring({ frame: frame - (470 + i * 16), fps, config: { damping: 16 } });
              return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    gap: 24,
                    alignItems: 'flex-start',
                    paddingLeft: 20,
                    borderLeft: `3px solid ${item.color}`,
                    opacity: interpolate(s, [0, 1], [0, 1]),
                    transform: `translateX(${interpolate(s, [0, 1], [36, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: monoFont,
                      fontSize: 28,
                      fontWeight: 800,
                      color: item.color,
                      lineHeight: 1,
                    }}
                  >
                    {item.num}
                  </div>
                  <div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.text, marginBottom: 6 }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 18, lineHeight: 1.5, color: COLORS.textMuted }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
