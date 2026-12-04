import {spring, interpolate} from 'remotion';
import type {CSSProperties} from 'react';

export const motion = (el: any, frame: number, fps: number): CSSProperties => {
  const delay = Math.round((el.delay ?? 0) * fps);
  const f = Math.max(0, frame - delay);
  const s = spring({frame: f, fps, config: {damping: 200}});
  const p = spring({frame: f, fps, config: {damping: 11, stiffness: 120}});
  let o = s, tr = '', fl = '';
  switch (el.enter || 'fadeUp') {
    case 'fadeUp': tr = `translateY(${(1 - s) * 70}px)`; break;
    case 'fadeDown': tr = `translateY(${-(1 - s) * 70}px)`; break;
    case 'slideInLeft': tr = `translateX(${-(1 - s) * 500}px)`; break;
    case 'slideInRight': tr = `translateX(${(1 - s) * 500}px)`; break;
    case 'zoomIn': tr = `scale(${0.3 + 0.7 * s})`; break;
    case 'zoomOut': tr = `scale(${1.8 - 0.8 * s})`; break;
    case 'pop': tr = `scale(${p})`; o = Math.min(1, f / 4); break;
    case 'rotateIn': tr = `rotate(${-(1 - s) * 180}deg) scale(${s})`; break;
    case 'flipIn': tr = `perspective(900px) rotateY(${(1 - s) * 90}deg)`; break;
    case 'blurIn': fl = `blur(${(1 - s) * 24}px)`; break;
    case 'dropIn': tr = `translateY(${-(1 - p) * 600}px)`; o = Math.min(1, f / 3); break;
    default: o = frame >= delay ? 1 : 0;
  }
  const t = frame / fps;
  switch (el.loop) {
    case 'float': tr += ` translateY(${Math.sin(t * 2.2) * 18}px)`; break;
    case 'bounce': tr += ` translateY(${-Math.abs(Math.sin(t * 3)) * 40}px)`; break;
    case 'pulse': tr += ` scale(${1 + Math.sin(t * 3) * 0.07})`; break;
    case 'spin': tr += ` rotate(${t * 60}deg)`; break;
    case 'wiggle': tr += ` rotate(${Math.sin(t * 5) * 8}deg)`; break;
    case 'glow': fl += ` drop-shadow(0 0 ${14 + Math.sin(t * 3) * 10}px rgba(255,255,255,0.8))`; break;
  }
  if (el.until != null) {
    const u = el.until * fps;
    const out = interpolate(frame, [u, u + 10], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    o *= out;
    tr += ` scale(${0.8 + 0.2 * out})`;
  }
  return {opacity: o, transform: tr || undefined, filter: fl || undefined};
};
