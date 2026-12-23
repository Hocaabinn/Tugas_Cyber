import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, VideoProps, monoFont } from '../theme';
import { AnimatedLine, Highlighter, SfxCue, StampBadge } from '../components/EditorFX';

export const Scene5Conclusion: React.FC<VideoProps> = ({
  studentName,
  studentNim,
  courseName,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isClosing = frame >= 750;
  const enter1 = spring({ frame, fps, config: { damping: 16 } });
  const enter2 = spring({ frame: frame - 750, fps, config: { damping: 16 } });

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <SfxCue src="sfx/whoosh.wav" from={745} durationInFrames={25} volume={0.3} />
      {!isClosing ? (
        <div style={{ opacity: interpolate(enter1, [0, 1], [0, 1]), maxWidth: 1380 }}>
          <h2 style={{ fontSize: 46, fontWeight: 800, margin: '0 0 12px 0' }}>
            Kesimpulan &{' '}
            <Highlighter color={COLORS.amber} delay={15}>
              Refleksi Keamanan Siber
            </Highlighter>
          </h2>
          <p style={{ fontSize: 21, color: COLORS.textMuted, margin: '0 0 36px 0' }}>
            Relevansi pelajaran dari The Imitation Game di era digital saat ini
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 26, maxWidth: 1120 }}>
            {[
              {
                num: '01',
                color: COLORS.amber,
                title: 'Faktor Manusia & Pola Berulang',
                desc: 'Algoritma enkripsi sekuat Enigma pun dapat ditembus jika pengguna mengulang pola yang mudah ditebak.',
              },
              {
                num: '02',
                color: COLORS.cyan,
                title: 'Operational Security',
                desc: 'Keamanan bukan hanya soal kriptografi, tetapi juga menyembunyikan kapabilitas & menjaga kerahasiaan strategi.',
              },
              {
                num: '03',
                color: COLORS.emerald,
                title: 'Relevansi di Dunia Modern',
                desc: 'Dari enkripsi end-to-end hingga perang antara stegomalware dan steganalisis di dunia siber modern.',
              },
            ].map((item, i) => {
              const s = spring({ frame: frame - (18 + i * 18), fps, config: { damping: 15 } });
              return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 28,
                    borderLeft: `3px solid ${item.color}`,
                    paddingLeft: 24,
                    opacity: interpolate(s, [0, 1], [0, 1]),
                    transform: `translateX(${interpolate(s, [0, 1], [30, 0])}px)`,
                  }}
                >
                  <div style={{ fontFamily: monoFont, fontSize: 28, fontWeight: 800, color: item.color }}>
                    {item.num}
                  </div>
                  <div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.text, marginBottom: 6 }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 19, color: COLORS.textMuted, lineHeight: 1.5 }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div
          style={{
            opacity: interpolate(enter2, [0, 1], [0, 1]),
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            maxWidth: 1120,
          }}
        >
          <div style={{ marginBottom: 22 }}>
            <StampBadge text="TERIMA KASIH SUDAH MENONTON" color={COLORS.emerald} delay={760} rotate={0} />
          </div>

          <h1 style={{ fontSize: 60, fontWeight: 800, margin: '0 0 16px 0', lineHeight: 1.12 }}>
            Review Film <span style={{ color: COLORS.amber }}>“The Imitation Game”</span>
          </h1>
          <p style={{ fontSize: 23, color: COLORS.textMuted, margin: '0 0 28px 0' }}>
            Kriptografi, Steganografi, dan Keamanan Informasi Modern
          </p>

          <AnimatedLine color={COLORS.emerald} delay={775} width={640} />

          <div
            style={{
              marginTop: 28,
              display: 'flex',
              gap: 44,
              fontFamily: monoFont,
            }}
          >
            <div>
              <div style={{ fontSize: 12, color: COLORS.textMuted }}>NAMA</div>
              <div style={{ fontSize: 21, fontWeight: 700, color: COLORS.text, marginTop: 4 }}>
                {studentName}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: COLORS.textMuted }}>NIM</div>
              <div style={{ fontSize: 21, fontWeight: 700, color: COLORS.amber, marginTop: 4 }}>
                {studentNim}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: COLORS.textMuted }}>MATA KULIAH</div>
              <div style={{ fontSize: 21, fontWeight: 700, color: COLORS.cyan, marginTop: 4 }}>
                {courseName}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
