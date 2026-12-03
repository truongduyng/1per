import React from 'react';
import {Audio} from '@remotion/media';
import {
  AbsoluteFill,
  Composition,
  Easing,
  Img,
  interpolate,
  registerRoot,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const defaultScreens = ['today.png', 'focus.png', 'habits.png'];
const screenWidth = 538;

const copy = {
  vi: {
    title: 'Xong việc quan trọng',
    subtitle: 'Đi ngủ nhẹ lòng.',
    download: 'Tải 1Per',
    voice: 'voice-vi.wav',
  },
  en: {
    title: 'Finish what matters',
    subtitle: 'Go to bed proud.',
    download: 'Get 1Per',
    voice: 'voice-en.wav',
  },
  busy: {
    title: 'Busy all day?',
    subtitle: 'Finish the one thing that counts.',
    download: 'Get 1Per',
    voice: 'voice-en-busy.wav',
    musicLift: 6.03,
  },
  scroll: {
    title: 'About to scroll again?',
    subtitle: 'Give your goal 25 minutes.',
    download: 'Get 1Per',
    voice: 'voice-en-scroll.wav',
    screens: ['today.png', 'habits.png', 'focus.png'],
    musicLift: 6.26,
  },
  restart: {
    title: 'Missed a day?',
    subtitle: 'See how far you’ve come.',
    download: 'Get 1Per',
    voice: 'voice-en-restart.wav',
    screens: ['habits.png', 'focus.png', 'today.png'],
    musicLift: 4.78,
  },
};

type IntroProps = {variant: keyof typeof copy};
type IntroCopy = {
  title: string;
  subtitle: string;
  download: string;
  voice: string;
  screens?: string[];
  musicLift?: number;
};

function OnePerIntro({variant}: IntroProps) {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const time = frame / fps;
  const text: IntroCopy = copy[variant];
  const screens = text.screens ?? defaultScreens;
  const musicLift = text.musicLift ?? 5.95;
  const eased = (start: number, end: number) =>
    interpolate(time, [start, end], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.25, 0.72, 0.2, 1),
    });

  const screenPosition = eased(2.10, 2.65) + eased(4.42, 4.97);
  const entrance = eased(0, 0.58);
  const downloadEntrance = eased(6.20, 6.68);

  return (
    <AbsoluteFill
      style={{
        overflow: 'hidden',
        color: '#fff6ed',
        background:
          'radial-gradient(ellipse at 50% 66%, #69311d 0%, #321e19 42%, transparent 72%), #171517',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 50% 69%, rgba(246, 121, 64, .33), transparent 68%)',
          opacity: eased(4.42, 7.2),
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'repeating-linear-gradient(122deg, transparent 0 104px, rgba(255, 200, 160, .042) 105px 106px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 545,
          left: -230,
          width: 1540,
          height: 1080,
          border: '2px solid rgba(255, 160, 104, .19)',
          borderRadius: '50%',
          boxShadow: '0 0 0 42px rgba(255, 143, 84, .042), 0 0 0 84px rgba(255, 143, 84, .027)',
          transform: 'rotate(-17deg)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 137,
          left: 0,
          width: '100%',
          textAlign: 'center',
          transform: `translateY(${14 * (1 - entrance)}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            fontWeight: 700,
            fontSize: 43,
            letterSpacing: -1,
          }}
        >
          <Img src={staticFile('logo.png')} style={{width: 62, height: 62}} />
          1Per
        </div>
        <h1
          style={{
            fontSize: 84,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.052em',
            margin: '43px 56px 0',
          }}
        >
          {text.title}
        </h1>
        <p
          style={{
            fontSize: 55,
            fontWeight: 600,
            letterSpacing: '-0.025em',
            color: '#ffab77',
            margin: '15px 56px 0',
          }}
        >
          {text.subtitle}
        </p>
      </div>

      {screens.map((screen, index) => {
        const offset = index - screenPosition;
        const distance = Math.abs(offset);
        const emphasis = Math.max(0, 1 - distance);
        const x = offset * 480;
        const y = 503 + (1 - emphasis) * 88 + (1 - entrance) * 48;
        const scale = 0.82 + 0.18 * emphasis;

        return (
          <div
            key={screen}
            style={{
              position: 'absolute',
              top: y,
              left: (1080 - screenWidth) / 2 + x,
              zIndex: Math.round(emphasis * 100),
              width: screenWidth,
              boxSizing: 'border-box',
              padding: 7,
              borderRadius: 63,
              border: `2px solid rgba(255, 182, 140, ${0.24 + emphasis * 0.36})`,
              backgroundColor: '#211b1a',
              boxShadow: '0 28px 84px rgba(12, 7, 7, .6)',
              transformOrigin: '50% 0%',
              transform: `rotate(${offset * 7}deg) scale(${scale})`,
              opacity: 0.46 + emphasis * 0.54,
            }}
          >
            <Img
              src={staticFile(screen)}
              style={{display: 'block', width: '100%', borderRadius: 53}}
            />
          </div>
        );
      })}

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'absolute',
          top: 1717,
          width: '100%',
          zIndex: 101,
          opacity: downloadEntrance,
          transform: `translateY(${14 * (1 - downloadEntrance)}px)`,
        }}
      >
        <div
          style={{
            padding: '17px 42px',
            borderRadius: 48,
            background: '#ffad79',
            color: '#291711',
            fontSize: 38,
            fontWeight: 700,
          }}
        >
          {text.download}
        </div>
      </div>

      <Audio
        src={staticFile('music.mp3')}
        volume={(musicFrame) =>
          interpolate(
            musicFrame / fps,
            [0, 0.13, 0.28, musicLift, musicLift + 0.60, 7.5, (durationInFrames - 1) / fps],
            [0, 0.46, 0.30, 0.30, 0.58, 0.58, 0],
            {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
          )
        }
      />
      <Sequence from={Math.round(0.22 * fps)}>
        <Audio src={staticFile(text.voice)} />
      </Sequence>
    </AbsoluteFill>
  );
}

function Root() {
  const compositions: Record<IntroProps['variant'], string> = {
    vi: 'OnePerIntroVi',
    en: 'OnePerIntroEn',
    busy: 'OnePerHookBusy',
    scroll: 'OnePerHookScroll',
    restart: 'OnePerHookRestart',
  };

  return (
    <>
      {(Object.keys(compositions) as Array<IntroProps['variant']>).map((variant) => (
        <Composition
          key={variant}
          id={compositions[variant]}
          component={OnePerIntro}
          defaultProps={{variant} satisfies IntroProps}
          fps={30}
          durationInFrames={255}
          width={1080}
          height={1920}
        />
      ))}
    </>
  );
}

registerRoot(Root);
