import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, monoFont } from '../theme';
import { AnimatedLine, Highlighter, SfxCue, StampBadge } from '../components/EditorFX';

export const Scene4ModernStego: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase = frame < 750 ? 1 : frame < 1500 ? 2 : 3;
  const enter1 = spring({ frame, fps, config: { damping: 16 } });
  const enter2 = spring({ frame: frame - 750, fps, config: { damping: 16 } });
  const enter3 = spring({ frame: frame - 1500, fps, config: { damping: 16 } });

  // Animated packet position along the network wire (Phase 2)
  const packetProgress = ((frame - 750) % 90) / 90;
  const packetX = interpolate(packetProgress, [0, 1], [60, 1180]);

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <SfxCue src="sfx/pop.wav" from={30} durationInFrames={15} volume={0.28} />
      <SfxCue src="sfx/pop.wav" from={55} durationInFrames={15} volume={0.28} />
      <SfxCue src="sfx/pop.wav" from={80} durationInFrames={15} volume={0.28} />
      <SfxCue src="sfx/whoosh.wav" from={745} durationInFrames={25} volume={0.3} />
      <SfxCue src="sfx/whoosh.wav" from={1495} durationInFrames={25} volume={0.3} />
      {phase === 1 && (
        <div style={{ opacity: interpolate(enter1, [0, 1], [0, 1]), maxWidth: 1400 }}>
          <h2 style={{ fontSize: 44, fontWeight: 800, margin: '0 0 10px 0' }}>
            Steganografi Digital:{' '}
            <Highlighter color={COLORS.cyan} delay={15}>
              Teknik LSB & Watermarking
            </Highlighter>
          </h2>
          <p style={{ fontSize: 21, color: COLORS.textMuted, margin: '0 0 32px 0' }}>
            Menyisipkan bit rahasia pada bit terkecil (Least Significant Bit) piksel gambar RGB
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'auto 1.3fr 1fr', gap: 36, alignItems: 'center' }}>
            {/* Zoomed 4x4 Pixel Grid */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 34px)', gap: 3 }}>
                {[
                  '#1D4ED8', '#2563EB', '#3B82F6', '#60A5FA',
                  '#1E40AF', '#0EA5E9', '#38BDF8', '#7DD3FC',
                  '#0369A1', '#0284C7', '#0EA5E9', '#38BDF8',
                  '#075985', '#0369A1', '#0284C7', '#0EA5E9',
                ].map((bg, i) => (
                  <div
                    key={i}
                    style={{
                      width: 34,
                      height: 34,
                      backgroundColor: bg,
                      border: i === 5 ? `2px solid ${COLORS.amber}` : '1px solid rgba(255,255,255,0.1)',
                    }}
                  />
                ))}
              </div>
              <span style={{ fontFamily: monoFont, fontSize: 12, color: COLORS.amber }}>
                1 PIKSEL DIPERBESAR
              </span>
            </div>

            {/* LSB Bit Flip Table */}
            <div style={{ borderLeft: `2px solid ${COLORS.cyan}`, paddingLeft: 26 }}>
              <div style={{ fontFamily: monoFont, fontSize: 14, color: COLORS.cyan, marginBottom: 14 }}>
                PENYISIPAN BIT RAHASIA "101"
              </div>

              {[
                { channel: 'R', before: '1101011', oldBit: '0', newBit: '1' },
                { channel: 'G', before: '1010100', oldBit: '1', newBit: '0' },
                { channel: 'B', before: '0110011', oldBit: '0', newBit: '1' },
              ].map((row, idx) => {
                const bitSpring = spring({ frame: frame - (30 + idx * 25), fps, config: { damping: 12 } });
                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 18,
                      padding: '10px 0',
                      borderBottom: idx < 2 ? `1px solid ${COLORS.cardBorder}` : 'none',
                      fontFamily: monoFont,
                      fontSize: 20,
                    }}
                  >
                    <span style={{ color: COLORS.textMuted, width: 20 }}>{row.channel}</span>
                    <span>
                      <span style={{ color: COLORS.text }}>{row.before}</span>
                      <span style={{ color: COLORS.rose, textDecoration: 'line-through', marginLeft: 2 }}>
                        {row.oldBit}
                      </span>
                    </span>
                    <span style={{ color: COLORS.textMuted }}>→</span>
                    <span>
                      <span style={{ color: COLORS.text }}>{row.before}</span>
                      <span
                        style={{
                          color: '#080C14',
                          fontWeight: 800,
                          backgroundColor: COLORS.emerald,
                          padding: '1px 7px',
                          borderRadius: 4,
                          marginLeft: 4,
                          display: 'inline-block',
                          transform: `scale(${interpolate(bitSpring, [0, 0.5, 1], [0.8, 1.28, 1])})`,
                        }}
                      >
                        {row.newBit}
                      </span>
                    </span>
                  </div>
                );
              })}
              <div style={{ fontSize: 15, color: COLORS.textMuted, marginTop: 12 }}>
                Perubahan ±1 dari 256 level warna tidak terlihat oleh mata manusia.
              </div>
            </div>

            {/* Watermarking */}
            <div style={{ borderLeft: `2px solid ${COLORS.emerald}`, paddingLeft: 26 }}>
              <StampBadge text="PENGGUNAAN POSITIF" color={COLORS.emerald} delay={40} rotate={0} />
              <div style={{ fontSize: 26, fontWeight: 700, color: COLORS.text, margin: '14px 0 10px 0' }}>
                Digital Watermarking
              </div>
              <div style={{ fontSize: 19, color: COLORS.textMuted, lineHeight: 1.55 }}>
                Menyematkan identitas pemilik hak cipta pada media digital serta melacak sumber
                kebocoran dokumen rahasia (<strong style={{ color: COLORS.text }}>Data Leak Forensics</strong>).
              </div>
            </div>
          </div>
        </div>
      )}

      {phase === 2 && (
        <div style={{ opacity: interpolate(enter2, [0, 1], [0, 1]), maxWidth: 1380 }}>
          <h2 style={{ fontSize: 44, fontWeight: 800, margin: '0 0 10px 0' }}>
            Ancaman Siber:{' '}
            <Highlighter color={COLORS.rose} textColor="#FFFFFF" delay={765}>
              Stegomalware & Eksfiltrasi
            </Highlighter>
          </h2>
          <p style={{ fontSize: 21, color: COLORS.textMuted, margin: '0 0 30px 0' }}>
            Menyelundupkan payload berbahaya atau data rahasia di balik lalu lintas gambar normal
          </p>

          {/* Animated Network Packet Bypass Diagram */}
          <div style={{ position: 'relative', padding: '26px 0 34px 0' }}>
            <svg width="1320" height="48" style={{ position: 'absolute', top: 48, left: 20 }}>
              <line x1="60" y1="24" x2="1180" y2="24" stroke="rgba(244,63,94,0.35)" strokeWidth="2" />
              <circle cx={packetX} cy="24" r="7" fill={COLORS.rose} />
            </svg>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 28, position: 'relative', zIndex: 1 }}>
              {[
                { tag: 'ATTACKER', title: 'Payload + meme.png', sub: 'Contoh: Invoke-PSImage', color: COLORS.rose },
                { tag: 'NETWORK', title: 'Firewall & DLP', sub: 'BYPASSED (Terlihat normal)', color: COLORS.amber },
                { tag: 'TARGET / C2', title: 'Eksekusi / Eksfiltrasi', sub: 'Curi data diam-diam', color: COLORS.cyan },
              ].map((node, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    backgroundColor: '#0A101D',
                    borderTop: `3px solid ${node.color}`,
                    padding: '22px 24px',
                  }}
                >
                  <div style={{ fontFamily: monoFont, fontSize: 13, color: node.color, marginBottom: 6 }}>
                    {node.tag}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.text }}>{node.title}</div>
                  <div style={{ fontSize: 16, color: COLORS.textMuted, marginTop: 6 }}>{node.sub}</div>
                </div>
              ))}
            </div>
          </div>

          <AnimatedLine color={COLORS.rose} delay={790} />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, marginTop: 24 }}>
            <div style={{ fontSize: 19, color: COLORS.textMuted, lineHeight: 1.55 }}>
              <strong style={{ color: COLORS.rose }}>Stegomalware:</strong> Perintah{' '}
              <strong style={{ color: COLORS.text }}>Command & Control (C2)</strong> disisipkan ke piksel
              gambar di media sosial sehingga tidak dicurigai sistem keamanan.
            </div>
            <div style={{ fontSize: 19, color: COLORS.textMuted, lineHeight: 1.55 }}>
              <strong style={{ color: COLORS.amber }}>Covert Exfiltration:</strong> Data sensitif
              perusahaan diselundupkan keluar lewat upload gambar biasa.
            </div>
          </div>
        </div>
      )}

      {phase === 3 && (
        <div style={{ opacity: interpolate(enter3, [0, 1], [0, 1]), maxWidth: 1360 }}>
          <h2 style={{ fontSize: 44, fontWeight: 800, margin: '0 0 10px 0' }}>
            Pertahanan:{' '}
            <Highlighter color={COLORS.emerald} delay={1515}>
              Steganalisis
            </Highlighter>
          </h2>
          <p style={{ fontSize: 21, color: COLORS.textMuted, margin: '0 0 36px 0' }}>
            Mendeteksi pesan tersembunyi di balik file yang tampak normal
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 36 }}>
            {[
              {
                num: '01',
                title: 'Analisis Statistik (Chi-Square)',
                desc: 'Mendeteksi ketidakwajaran distribusi pasangan nilai piksel akibat penyisipan LSB.',
              },
              {
                num: '02',
                title: 'Entropy & Anomaly Check',
                desc: 'Mengukur tingkat keacakan bit file; data terenkripsi yang disisipkan menaikkan entropi.',
              },
              {
                num: '03',
                title: 'Content Sanitization (CDR)',
                desc: 'Content Disarm & Reconstruction: me-rekompresi gambar di gateway untuk menghancurkan payload tersembunyi.',
              },
            ].map((item, i) => {
              const s = spring({ frame: frame - (1515 + i * 16), fps, config: { damping: 14 } });
              return (
                <div
                  key={i}
                  style={{
                    borderLeft: `3px solid ${COLORS.emerald}`,
                    paddingLeft: 22,
                    opacity: interpolate(s, [0, 1], [0, 1]),
                    transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
                  }}
                >
                  <div style={{ fontFamily: monoFont, fontSize: 26, fontWeight: 800, color: COLORS.emerald, marginBottom: 8 }}>
                    {item.num}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.text, marginBottom: 10 }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: 18, color: COLORS.textMuted, lineHeight: 1.55 }}>
                    {item.desc}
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
