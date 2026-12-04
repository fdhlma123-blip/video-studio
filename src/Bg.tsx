import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';

export const Bg: React.FC<{kind: string; c1: string; c2: string}> = ({kind, c1, c2}) => {
  const frame = useCurrentFrame();
  const {width: W, height: H} = useVideoConfig();
  const grad = `linear-gradient(${135 + frame * 0.25}deg, ${c1}, ${c2})`;
  const wave = (amp: number, ph: number, y: number) => {
    let d = `M0 ${y}`;
    for (let x = 0; x <= W; x += 30) d += ` L${x} ${y + Math.sin((x / W) * Math.PI * 2 + ph) * amp}`;
    return `${d} L${W} ${H} L0 ${H}Z`;
  };
  return (
    <AbsoluteFill style={{background: grad}}>
      {kind === 'dots' && <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 3px, transparent 3px)', backgroundSize: '60px 60px', backgroundPosition: `${frame}px ${frame}px`}} />}
      {kind === 'grid' && <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.1) 2px, transparent 2px)', backgroundSize: '90px 90px', backgroundPosition: `0 ${frame * 1.2}px`}} />}
      {kind === 'rays' && <AbsoluteFill style={{background: `repeating-conic-gradient(from ${frame * 0.8}deg at 50% 45%, rgba(255,255,255,0.10) 0deg 12deg, transparent 12deg 30deg)`}} />}
      {kind === 'waves' && (
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <path d={wave(50, frame / 18, H * 0.78)} fill="rgba(255,255,255,0.10)" />
          <path d={wave(40, -frame / 14 + 2, H * 0.84)} fill="rgba(255,255,255,0.14)" />
          <path d={wave(30, frame / 10 + 4, H * 0.9)} fill="rgba(255,255,255,0.18)" />
        </svg>
      )}
      {kind === 'particles' && Array.from({length: 26}).map((_, i) => {
        const r = (k: string) => random(`${k}${i}`);
        const size = 10 + r('s') * 34;
        const speed = 0.6 + r('v') * 1.6;
        const y = H + 60 - ((frame * speed * 2 + r('y') * (H + 120)) % (H + 120));
        const x = r('x') * W + Math.sin(frame / 25 + i) * 24;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: size, height: size, borderRadius: '50%', background: 'rgba(255,255,255,0.22)'}} />;
      })}
    </AbsoluteFill>
  );
};
