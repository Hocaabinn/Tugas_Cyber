import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, monoFont } from '../theme';
import { AnimatedLine, Highlighter, SfxCue, StampBadge } from '../components/EditorFX';

const CIPHER_POOL = 'X9#kP2!qL7z$M4vR';

export const Scene2CryptoVsStego: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase = frame < 900 ? 1 : frame < 1800 ? 2 : 3;
  const enter1 = spring({ frame, fps, config: { damping: 16 } });
  const enter2 = spring({ frame: frame - 900, fps, config: { damping: 16 } });
  const enter3 = spring({ frame: frame - 1800, fps, config: { damping: 16 } });

  const animatedCipher = 'X9#kP2!qL7z'
    .split('')
    .map((c, i) => (frame % 45 < 6 ? CIPHER_POOL[(frame + i * 3) % CIPHER_POOL.length] : c))
    .join('');

  // Animated SVG dash offset for pipeline flow in Phase 2
  const dashOffset = -(frame * 2.5) % 40;

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <SfxCue src="sfx/whoosh.wav" from={895} durationInFrames={25} volume={0.3} />
      <SfxCue src="sfx/whoosh.wav" from={1795} durationInFrames={25} volume={0.3} />
      {phase === 1 && (
        <div style={{ opacity: interpolate(enter1, [0, 1], [0, 1]), maxWidth: 1420 }}>
          <h2 style={{ fontSize: 44, fontWeight: 800, margin: '0 0 28px 0' }}>
            Kriptografi <span style={{ color: COLORS.textMuted, fontWeight: 400 }}>vs</span>{' '}
            <Highlighter color={COLORS.cyan} delay={15}>
              Steganografi
            </Highlighter>
          </h2>

          {/* Split-Screen Editorial Comparison (No generic cards) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 2px 1fr',
              gap: 44,
              alignItems: 'start',
            }}
          >
            {/* Left: Kriptografi */}
            <div style={{ paddingTop: 12 }}>
              <StampBadge text="KRIPTOGRAFI // ENKRIPSI" color={COLORS.amber} delay={10} rotate={0} />
              <div style={{ fontFamily: monoFont, fontSize: 15, color: COLORS.textMuted, marginTop: 14 }}>
                kryptos (tersembunyi) + graphein (menulis)
              </div>
              <p style={{ fontSize: 22, color: COLORS.text, lineHeight: 1.55, margin: '18px 0 26px 0' }}>
                Mengacak isi pesan (<span style={{ color: COLORS.emerald }}>Plaintext</span>) menjadi{' '}
                <span style={{ color: COLORS.amber, fontWeight: 700 }}>Ciphertext</span>. Orang lain tahu
                ada pesan rahasia, tapi tidak bisa membacanya tanpa kunci.
              </p>

              <div
                style={{
                  borderLeft: `3px solid ${COLORS.amber}`,
                  paddingLeft: 18,
                  fontFamily: monoFont,
                  fontSize: 17,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ color: COLORS.textMuted }}>
                  INPUT &nbsp;: <span style={{ color: COLORS.emerald }}>"SERANG BESOK"</span>
                </div>
                <div style={{ color: COLORS.textMuted }}>
                  OUTPUT : <span style={{ color: COLORS.amber }}>"{animatedCipher}"</span>
                </div>
              </div>
            </div>

            {/* Vertical Divider */}
            <div style={{ height: 340, backgroundColor: 'rgba(148,163,184,0.2)' }} />

            {/* Right: Steganografi */}
            <div style={{ paddingTop: 12 }}>
              <StampBadge text="STEGANOGRAFI // KAMUFLASE" color={COLORS.cyan} delay={22} rotate={0} />
              <div style={{ fontFamily: monoFont, fontSize: 15, color: COLORS.textMuted, marginTop: 14 }}>
                steganos (tertutup) + graphein (menulis)
              </div>
              <p style={{ fontSize: 22, color: COLORS.text, lineHeight: 1.55, margin: '18px 0 26px 0' }}>
                Menyembunyikan <span style={{ color: COLORS.cyan, fontWeight: 700 }}>keberadaan pesan</span>{' '}
                di dalam media biasa (<span style={{ color: COLORS.cyan }}>Cover Object</span>) seperti gambar,
                audio, atau video agar tidak ada yang curiga.
              </p>

              <div
                style={{
                  borderLeft: `3px solid ${COLORS.cyan}`,
                  paddingLeft: 18,
                  fontFamily: monoFont,
                  fontSize: 17,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ color: COLORS.textMuted }}>
                  MEDIA &nbsp;: <span style={{ color: COLORS.cyan }}>foto_liburan.png</span>
                </div>
                <div style={{ color: COLORS.textMuted }}>
                  VISUAL : <span style={{ color: COLORS.emerald }}>100% tampak normal di mata</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {phase === 2 && (
        <div style={{ opacity: interpolate(enter2, [0, 1], [0, 1]), maxWidth: 1400 }}>
          <h2 style={{ fontSize: 44, fontWeight: 800, margin: '0 0 10px 0' }}>
            Arsitektur <Highlighter color={COLORS.cyan} delay={915}>Steganografi</Highlighter>
          </h2>
          <p style={{ fontSize: 21, color: COLORS.textMuted, margin: '0 0 36px 0' }}>
            Menyisipkan pesan rahasia ke dalam media penampung dengan prinsip{' '}
            <strong style={{ color: COLORS.text }}>Imperceptibility</strong>
          </p>

          {/* Animated SVG Signal Pipeline */}
          <div style={{ position: 'relative', padding: '24px 0' }}>
            <svg
              width="1360"
              height="60"
              style={{ position: 'absolute', top: 64, left: 20, zIndex: 0 }}
            >
              <line
                x1="80"
                y1="30"
                x2="1220"
                y2="30"
                stroke={COLORS.cyan}
                strokeWidth="2"
                strokeDasharray="10 10"
                strokeDashoffset={dashOffset}
                opacity={0.6}
              />
            </svg>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 28, position: 'relative', zIndex: 1 }}>
              {[
                { num: '01', label: 'Cover Object', sub: 'Gambar / Audio / Teks', color: COLORS.text },
                { num: '02', label: 'Secret Message', sub: 'Teks / File Rahasia', color: COLORS.amber },
                { num: '03', label: 'Stego Key', sub: 'Algoritma Penyisipan', color: COLORS.violet },
                { num: '04', label: 'Stego Object', sub: 'Media Output Normal', color: COLORS.cyan },
              ].map((step, i) => {
                const s = spring({ frame: frame - (910 + i * 16), fps, config: { damping: 14 } });
                return (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      backgroundColor: '#0A101D',
                      borderTop: `3px solid ${step.color}`,
                      padding: '24px 22px',
                      opacity: interpolate(s, [0, 1], [0, 1]),
                      transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
                    }}
                  >
                    <div style={{ fontFamily: monoFont, fontSize: 13, color: step.color, marginBottom: 8 }}>
                      STAGE {step.num}
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.text }}>{step.label}</div>
                    <div style={{ fontSize: 16, color: COLORS.textMuted, marginTop: 6 }}>{step.sub}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <AnimatedLine color={COLORS.emerald} delay={960} />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, marginTop: 28 }}>
            <div>
              <div style={{ fontFamily: monoFont, fontSize: 14, color: COLORS.cyan, marginBottom: 6 }}>
                PRINSIP UTAMA
              </div>
              <div style={{ fontSize: 20, color: COLORS.textMuted, lineHeight: 1.55 }}>
                Perubahan pada media penampung tidak boleh menimbulkan anomali yang terdeteksi indra manusia.
              </div>
            </div>
            <div>
              <div style={{ fontFamily: monoFont, fontSize: 14, color: COLORS.emerald, marginBottom: 6 }}>
                PERAN KEAMANAN DATA
              </div>
              <div style={{ fontSize: 20, color: COLORS.textMuted, lineHeight: 1.55 }}>
                Melindungi komunikasi sensitif di jaringan yang diawasi serta mendukung hak cipta & forensik digital.
              </div>
            </div>
          </div>
        </div>
      )}

      {phase === 3 && (
        <div style={{ opacity: interpolate(enter3, [0, 1], [0, 1]), maxWidth: 1380 }}>
          <h2 style={{ fontSize: 42, fontWeight: 800, margin: '0 0 28px 0' }}>
            Ringkasan & <Highlighter color={COLORS.emerald} delay={1815}>Defense in Depth</Highlighter>
          </h2>

          {/* Minimalist Editorial Hairline Table */}
          <div style={{ marginBottom: 32 }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1.4fr 1.4fr',
                padding: '14px 0',
                borderBottom: '2px solid rgba(255,255,255,0.15)',
                fontFamily: monoFont,
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              <span style={{ color: COLORS.textMuted }}>ASPEK</span>
              <span style={{ color: COLORS.amber }}>KRIPTOGRAFI</span>
              <span style={{ color: COLORS.cyan }}>STEGANOGRAFI</span>
            </div>

            {[
              ['Tujuan Utama', 'Menyembunyikan isi / arti pesan', 'Menyembunyikan keberadaan pesan'],
              ['Tampilan Output', 'Acak & mencurigakan (Ciphertext)', 'Normal seperti media biasa (Stego Object)'],
              ['Fokus Serangan', 'Kriptoanalisis (memecahkan kunci)', 'Steganalisis (mendeteksi anomali file)'],
            ].map(([aspek, crypto, stego], idx) => {
              const rowSpring = spring({ frame: frame - (1820 + idx * 14), fps, config: { damping: 16 } });
              return (
                <div
                  key={idx}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1.4fr 1.4fr',
                    padding: '20px 0',
                    borderBottom: `1px solid ${COLORS.cardBorder}`,
                    fontSize: 21,
                    opacity: interpolate(rowSpring, [0, 1], [0, 1]),
                    transform: `translateX(${interpolate(rowSpring, [0, 1], [-20, 0])}px)`,
                  }}
                >
                  <span style={{ fontWeight: 700, color: COLORS.text }}>{aspek}</span>
                  <span style={{ color: COLORS.textMuted }}>{crypto}</span>
                  <span style={{ color: COLORS.textMuted }}>{stego}</span>
                </div>
              );
            })}
          </div>

          <div
            style={{
              borderLeft: `4px solid ${COLORS.emerald}`,
              paddingLeft: 24,
              fontSize: 22,
              lineHeight: 1.5,
              color: COLORS.text,
            }}
          >
            <strong style={{ color: COLORS.emerald }}>Best Practice Keamanan Data:</strong>{' '}
            Enkripsi pesan dengan <strong>Kriptografi</strong> terlebih dahulu, lalu sembunyikan dengan{' '}
            <strong>Steganografi</strong> untuk perlindungan berlapis ganda.
          </div>
        </div>
      )}
    </div>
  );
};
