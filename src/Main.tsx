import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, spring, interpolate,
  useCurrentFrame, useVideoConfig} from 'remotion';
import {icons} from 'lucide-react';
import {loadFont} from '@remotion/google-fonts/Cairo';

const {fontFamily} = loadFont('normal', {weights: ['700'], subsets: ['arabic', 'latin']});

const Scene: React.FC<any> = ({scene, rtl}) => {
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  const [c1, c2] = scene.colors || ['#0f172a', '#1d4ed8'];
  const pop = spring({frame, fps, config: {damping: 12}});
  const textIn = spring({frame: frame - 8, fps, config: {damping: 200}});
  const Icon = (icons as any)[scene.icon || 'Sparkles'] || icons.Sparkles;
  const angle = interpolate(frame, [0, scene.frames], [135, 200]);
  const progress = interpolate(frame, [0, scene.frames], [0, 100]);

  return (
    <AbsoluteFill style={{background: `linear-gradient(${angle}deg, ${c1}, ${c2})`,
      fontFamily, justifyContent: 'center', alignItems: 'center', padding: 80}}>
      <div style={{position: 'absolute', width: 700, height: 700, borderRadius: '50%',
        background: 'rgba(255,255,255,0.06)', top: -150 + Math.sin(frame / 30) * 40, right: -200}} />
      <div style={{transform: `scale(${pop})`, marginBottom: 90, padding: 50,
        borderRadius: 60, background: 'rgba(255,255,255,0.12)'}}>
        <Icon size={260} color="#fff" strokeWidth={1.6} />
      </div>
      <div style={{direction: rtl ? 'rtl' : 'ltr', textAlign: 'center', color: '#fff',
        fontSize: 82, lineHeight: 1.5, opacity: textIn,
        transform: `translateY(${(1 - textIn) * 60}px)`}}>
        {scene.text}
      </div>
      <div style={{position: 'absolute', bottom: 120, left: 80, width: width - 160, height: 10,
        borderRadius: 5, background: 'rgba(255,255,255,0.2)'}}>
        <div style={{width: `${progress}%`, height: '100%', borderRadius: 5, background: '#fff'}} />
      </div>
      <Audio src={staticFile(scene.audio)} />
    </AbsoluteFill>
  );
};

export const Main: React.FC<any> = ({scenes, rtl}) => (
  <AbsoluteFill>
    {scenes.map((s: any, i: number) => (
      <Sequence key={i} from={s.start} durationInFrames={s.frames}>
        <Scene scene={s} rtl={rtl} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
