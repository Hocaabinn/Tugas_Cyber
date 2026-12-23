import React from 'react';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import { fade } from '@remotion/transitions/fade';
import { LayoutChrome } from './components/LayoutChrome';
import { SfxCue } from './components/EditorFX';
import { Scene1Intro } from './scenes/Scene1Intro';
import { Scene2CryptoVsStego } from './scenes/Scene2CryptoVsStego';
import { Scene3FilmAnalysis } from './scenes/Scene3FilmAnalysis';
import { Scene4ModernStego } from './scenes/Scene4ModernStego';
import { Scene5Conclusion } from './scenes/Scene5Conclusion';
import { COLORS, SCENES, VideoProps } from './theme';

const TRANSITION_FRAMES = 20;

export const ImitationGameReview: React.FC<VideoProps> = (props) => {
  return (
    <>
      {/* Transition Whoosh SFX at each chapter boundary */}
      <SfxCue src="sfx/whoosh.wav" from={SCENES.cryptoVsStego.start - 10} durationInFrames={25} volume={0.38} />
      <SfxCue src="sfx/whoosh.wav" from={SCENES.filmAnalysis.start - 10} durationInFrames={25} volume={0.38} />
      <SfxCue src="sfx/whoosh.wav" from={SCENES.modernStego.start - 10} durationInFrames={25} volume={0.38} />
      <SfxCue src="sfx/whoosh.wav" from={SCENES.conclusion.start - 10} durationInFrames={25} volume={0.38} />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENES.intro.duration}>
          <LayoutChrome
            sectionLabel={SCENES.intro.label}
            accentColor={COLORS.amber}
            showPipGuide={props.showPipGuide}
            onCamCueText="0:00-0:15 Fullscreen On-Cam, lalu PiP"
            globalOffsetFrames={SCENES.intro.start}
          >
            <Scene1Intro {...props} />
          </LayoutChrome>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENES.cryptoVsStego.duration + TRANSITION_FRAMES}>
          <LayoutChrome
            sectionLabel={SCENES.cryptoVsStego.label}
            accentColor={COLORS.cyan}
            showPipGuide={props.showPipGuide}
            globalOffsetFrames={SCENES.cryptoVsStego.start}
          >
            <Scene2CryptoVsStego />
          </LayoutChrome>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-left' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENES.filmAnalysis.duration + TRANSITION_FRAMES}>
          <LayoutChrome
            sectionLabel={SCENES.filmAnalysis.label}
            accentColor={COLORS.amber}
            showPipGuide={props.showPipGuide}
            globalOffsetFrames={SCENES.filmAnalysis.start}
          >
            <Scene3FilmAnalysis />
          </LayoutChrome>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENES.modernStego.duration + TRANSITION_FRAMES}>
          <LayoutChrome
            sectionLabel={SCENES.modernStego.label}
            accentColor={COLORS.emerald}
            showPipGuide={props.showPipGuide}
            globalOffsetFrames={SCENES.modernStego.start}
          >
            <Scene4ModernStego />
          </LayoutChrome>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENES.conclusion.duration + TRANSITION_FRAMES}>
          <LayoutChrome
            sectionLabel={SCENES.conclusion.label}
            accentColor={COLORS.emerald}
            showPipGuide={props.showPipGuide}
            onCamCueText="4:35-5:00 Fullscreen On-Cam Penutup"
            globalOffsetFrames={SCENES.conclusion.start}
          >
            <Scene5Conclusion {...props} />
          </LayoutChrome>
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </>
  );
};
