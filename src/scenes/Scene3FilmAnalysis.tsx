import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, monoFont } from '../theme';
import { AnimatedLine, Highlighter, SfxCue, StampBadge } from '../components/EditorFX';

export const Scene3FilmAnalysis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase = frame < 750 ? 1 : frame < 1450 ? 2 : 3;
  const enter1 = spring({ frame, fps, config: { damping: 16 } });
  const enter2 = spring({ frame: frame - 750, fps, config: { damping: 16 } });
  const enter3 = spring({ frame: frame - 1450, fps, config: { damping: 16 } });

  const rotorAngle = (frame * 1.8) % 360;
  const wireDash = -(frame * 2) % 24;

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <SfxCue src="sfx/whoosh.wav" from={745} durationInFrames={25} volume={0.3} />
      <SfxCue src="sfx/whoosh.wav" from={1445} durationInFrames={25} volume={0.3} />
      {phase === 1 && (
        <div style={{ opacity: interpolate(enter1, [0, 1], [0, 1]), maxWidth: 1400 }}>
          <h2 style={{ fontSize: 44, fontWeight: 800, margin: '0 0 10px 0' }}>
            Enigma, <Highlighter color={COLORS.amber} delay={15}>Crib</Highlighter>, dan Mesin Bombe
          </h2>
          <p style={{ fontSize: 21, color: COLORS.textMuted, margin: '0 0 32px 0' }}>
            Bagaimana pola manusia yang berulang meruntuhkan enkripsi 159 kuintilion kombinasi
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.35fr', gap: 44, alignItems: 'center' }}>
            {/* Enigma Rotor + Animated Signal Wire SVG */}
            <div
              style={{
                borderTop: `2px solid ${COLORS.amber}`,
                borderBottom: `2px solid ${COLORS.amber}`,
                padding: '32px 24px',
                backgroundColor: 'rgba(15, 23, 42, 0.45)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', gap: 22, marginBottom: 24 }}>
                {[0, 1, 2].map((idx) => (
                  <div
                    key={idx}
                    style={{
                      width: 88,
                      height: 88,
                      borderRadius: '50%',
                      border: `3px dashed ${COLORS.amber}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transform: `rotate(${rotorAngle * (idx === 0 ? 1 : idx === 1 ? -0.6 : 0.3)}deg)`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: monoFont,
                        fontSize: 22,
                        fontWeight: 800,
                        color: COLORS.amber,
                        transform: `rotate(${-rotorAngle * (idx === 0 ? 1 : idx === 1 ? -0.6 : 0.3)}deg)`,
                      }}
                    >
                      R{idx + 1}
                    </span>
                  </div>
                ))}
              </div>

              <svg width="100%" height="54" viewBox="0 0 360 54">
                <path
                  d="M 20 12 C 110 12, 130 42, 220 42 C 280 42, 300 16, 340 16"
                  fill="none"
                  stroke={COLORS.emerald}
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeDashoffset={wireDash}
                />
                <text x="16" y="42" fill={COLORS.textMuted} fontSize="13" fontFamily={monoFont}>
                  INPUT: H
                </text>
                <text x="275" y="42" fill={COLORS.amber} fontSize="13" fontFamily={monoFont}>
                  CIPHER: X
                </text>
              </svg>
            </div>

            {/* Editorial Analysis Points */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
              <div style={{ borderLeft: `3px solid ${COLORS.emerald}`, paddingLeft: 22 }}>
                <div style={{ fontFamily: monoFont, fontSize: 14, color: COLORS.emerald, marginBottom: 6 }}>
                  KNOWN-PLAINTEXT ATTACK (CRIB)
                </div>
                <div style={{ fontSize: 21, color: COLORS.textMuted, lineHeight: 1.55 }}>
                  Operator Jerman selalu mengirim <strong style={{ color: COLORS.text }}>laporan cuaca pagi</strong> dan
                  menutup pesan dengan frasa <strong style={{ color: COLORS.amber }}>"HEIL HITLER"</strong>.
                  Pola berulang ini menjadi celah utama untuk memangkas ruang pencarian.
                </div>
              </div>

              <AnimatedLine delay={35} />

              <div style={{ borderLeft: `3px solid ${COLORS.cyan}`, paddingLeft: 22 }}>
                <div style={{ fontFamily: monoFont, fontSize: 14, color: COLORS.cyan, marginBottom: 6 }}>
                  MESIN BOMBE (“CHRISTOPHER”)
                </div>
                <div style={{ fontSize: 21, color: COLORS.textMuted, lineHeight: 1.55 }}>
                  Mesin elektromekanis rancangan Alan Turing yang menguji ribuan setelan rotor secara
                  paralel hingga menemukan kontradiksi dan mengunci setelan harian Enigma.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {phase === 2 && (
        <div style={{ opacity: interpolate(enter2, [0, 1], [0, 1]), maxWidth: 1360 }}>
          <h2 style={{ fontSize: 44, fontWeight: 800, margin: '0 0 10px 0' }}>
            Rekrutmen via <Highlighter color={COLORS.cyan} delay={765}>Teka-Teki Silang</Highlighter>
          </h2>
          <p style={{ fontSize: 21, color: COLORS.textMuted, margin: '0 0 32px 0' }}>
            Menyisipkan pesan seleksi rahasia di media publik (Koran The Daily Telegraph)
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 48, alignItems: 'center' }}>
            {/* Archival Newspaper Cutout Style */}
            <div
              style={{
                backgroundColor: '#EAE4D3',
                color: '#18181B',
                padding: '24px 28px',
                borderRadius: 4,
                transform: 'rotate(-1.5deg)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.55)',
              }}
            >
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  borderBottom: '2px solid #18181B',
                  paddingBottom: 6,
                  marginBottom: 14,
                }}
              >
                THE DAILY TELEGRAPH • 1942
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 44px)', gap: 3 }}>
                {'BLETCHLEY_PARKT_U_R_I_N_G'.split('').slice(0, 25).map((ch, i) => {
                  const isDark = ch === '_';
                  const tileSpring = spring({ frame: frame - (765 + i * 3), fps, config: { damping: 12 } });
                  return (
                    <div
                      key={i}
                      style={{
                        width: 44,
                        height: 44,
                        backgroundColor: isDark ? '#18181B' : '#FAF7F0',
                        border: '1px solid #18181B',
                        color: '#18181B',
                        fontFamily: monoFont,
                        fontWeight: 800,
                        fontSize: 18,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transform: `scale(${interpolate(tileSpring, [0, 1], [0.4, 1])})`,
                        opacity: interpolate(tileSpring, [0, 1], [0, 1]),
                      }}
                    >
                      {isDark ? '' : ch}
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <StampBadge text="PUBLIC COVER OBJECT" color={COLORS.cyan} delay={775} rotate={0} />
              <div style={{ fontSize: 28, fontWeight: 700, color: COLORS.text }}>
                Prinsip Steganografi di Media Publik
              </div>
              <div style={{ fontSize: 21, color: COLORS.textMuted, lineHeight: 1.6 }}>
                Bagi pembaca koran biasa, teka-teki silang terlihat seperti hiburan harian yang normal.
                Namun bagi kandidat yang mampu menyelesaikannya dalam waktu singkat (seperti{' '}
                <strong style={{ color: COLORS.cyan }}>Joan Clarke</strong>), itu adalah pintu masuk
                menuju proyek rahasia Bletchley Park.
              </div>
            </div>
          </div>
        </div>
      )}

      {phase === 3 && (
        <div style={{ opacity: interpolate(enter3, [0, 1], [0, 1]), maxWidth: 1380 }}>
          <h2 style={{ fontSize: 44, fontWeight: 800, margin: '0 0 10px 0' }}>
            Steganografi Strategis:{' '}
            <Highlighter color={COLORS.emerald} delay={1465}>
              Menyembunyikan Kemampuan
            </Highlighter>
          </h2>
          <p style={{ fontSize: 21, color: COLORS.textMuted, margin: '0 0 36px 0' }}>
            Tantangan terbesar setelah Enigma pecah bukan lagi dekripsi — melainkan menjaga rahasianya
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 36 }}>
            {[
              {
                num: '01',
                title: 'Enigma Dipecahkan',
                desc: 'Tim Turing mampu membaca pergerakan kapal & serangan Jerman secara real-time.',
                color: COLORS.amber,
              },
              {
                num: '02',
                title: 'Dilema Keamanan',
                desc: 'Jika semua serangan langsung digagalkan, Jerman akan curiga dan mengganti mesin Enigma.',
                color: COLORS.rose,
              },
              {
                num: '03',
                title: 'Penyamaran Statistik',
                desc: 'Hanya menindaklanjuti sebagian intelijen agar eksistensi dekripsi tetap tersembunyi.',
                color: COLORS.emerald,
              },
            ].map((box, i) => {
              const s = spring({ frame: frame - (1465 + i * 18), fps, config: { damping: 14 } });
              return (
                <div
                  key={i}
                  style={{
                    borderTop: `3px solid ${box.color}`,
                    paddingTop: 20,
                    opacity: interpolate(s, [0, 1], [0, 1]),
                    transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
                  }}
                >
                  <div style={{ fontFamily: monoFont, fontSize: 14, color: box.color, marginBottom: 8 }}>
                    STEP {box.num}
                  </div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.text, marginBottom: 10 }}>
                    {box.title}
                  </div>
                  <div style={{ fontSize: 19, color: COLORS.textMuted, lineHeight: 1.55 }}>
                    {box.desc}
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
