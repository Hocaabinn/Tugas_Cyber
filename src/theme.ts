import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadJetBrainsMono } from '@remotion/google-fonts/JetBrainsMono';

export const { fontFamily: sansFont } = loadInter('normal', {
  weights: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
});

export const { fontFamily: monoFont } = loadJetBrainsMono('normal', {
  weights: ['400', '500', '700'],
  subsets: ['latin'],
});

export const COLORS = {
  bg: '#080C14',
  bgElevated: '#0F172A',
  card: 'rgba(15, 23, 42, 0.82)',
  cardBorder: 'rgba(148, 163, 184, 0.18)',
  text: '#F8FAFC',
  textMuted: '#94A3B8',
  amber: '#F59E0B',
  amberSoft: 'rgba(245, 158, 11, 0.14)',
  emerald: '#10B981',
  emeraldSoft: 'rgba(16, 185, 129, 0.14)',
  cyan: '#38BDF8',
  cyanSoft: 'rgba(56, 189, 248, 0.14)',
  rose: '#F43F5E',
  roseSoft: 'rgba(244, 63, 94, 0.14)',
  violet: '#A78BFA',
};

export const FPS = 30;
export const TOTAL_DURATION_FRAMES = 9000; // 5 minutes @ 30fps

export const SCENES = {
  intro: { start: 0, duration: 1350, label: '01 • PENGANTAR FILM' },
  cryptoVsStego: { start: 1350, duration: 2250, label: '02 • KRIPTOGRAFI VS STEGANOGRAFI' },
  filmAnalysis: { start: 3600, duration: 2100, label: '03 • ANALISIS THE IMITATION GAME' },
  modernStego: { start: 5700, duration: 1950, label: '04 • PENERAPAN MODERN' },
  conclusion: { start: 7650, duration: 1350, label: '05 • KESIMPULAN & REFLEKSI' },
} as const;

export type VideoProps = {
  studentName: string;
  studentNim: string;
  courseName: string;
  showPipGuide: boolean;
};

