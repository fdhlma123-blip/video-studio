import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {flip} from '@remotion/transitions/flip';
import {clockWipe} from '@remotion/transitions/clock-wipe';
import {iris} from '@remotion/transitions/iris';
import {loadFont as cairo} from '@remotion/google-fonts/Cairo';
import {loadFont as tajawal} from '@remotion/google-fonts/Tajawal';
import {motion} from './lib/anim';
import {Icon} from './lib/icons';
import {Shape} from './lib/shapes';
import {Illustration} from './lib/art';
import {Bg} from './Bg';

const opts: any = {weights: ['700'], subsets: ['arabic', 'latin']};
const fonts: any = {Cairo: cairo('normal', opts).fontFamily, Tajawal: tajawal('normal', opts).fontFamily};
const DEF = {font: 'Cairo', colors: ['#0f172a', '#1d4ed8'], text: '#ffffff', accent: '#fbbf24'};
const col = (v: string | undefined, th: any) => (v === 'accent' ? th.accent : !v || v === 'text' ? th.text : v);

const pres = (n: string, width: number, height: number): any => {
  switch (n) {
    case 'slideLeft': return slide({direction: 'from-right'});
    case 'slideUp': return slide({direction: 'from-bottom'});
    case 'slideDown': return slide({direction: 'from-top'});
    case 'wipe': return wipe({direction: 'from-left'});
    case 'flip': return flip();
    case 'clock': return clockWipe({width, height});
    case 'iris': return iris({width, height});
    default: return fade();
  }
};

const Words: React.FC<any> = ({text, frame, fps, delay}) => (
  <>
    {text.split(' ').map((w: string, i: number) => {
      const s = spring({frame: frame - delay - i * 4, fps, config: {damping: 200}});
      return <span key={i} style={{display: 'inline-block', opacity: s, transform: `translateY(${(1 - s) * 40}px)`, margin: '0 0.15em'}}>{w}</span>;
    })}
  </>
);

const El: React.FC<any> = ({el, th, rtl}) => {
  const frame = useCurrentFrame();
  const {fps, width: W} = useVideoConfig();
  const own = el.fx === 'words' || el.type === 'list';
  const m: any = motion(own ? {...el, enter: 'none'} : el, frame, fps);
  const delayF = Math.round((el.delay ?? 0) * fps);
  const t = spring({frame: frame - delayF, fps, config: {damping: 200}});
  const color = col(el.color, th);
  const dir = rtl ? 'rtl' : 'ltr';
  let node: React.ReactNode = null;

  switch (el.type) {
    case 'heading':
    case 'text': {
      const fs = el.size || (el.type === 'heading' ? 96 : 58);
      const txt = el.fx === 'typewriter' ? el.text.slice(0, Math.floor(Math.max(0, frame - delayF) / 2)) : el.text;
      node = (
        <div style={{fontSize: fs, color, textAlign: 'center', direction: dir, lineHeight: 1.45, maxWidth: W * 0.88, textShadow: '0 6px 30px rgba(0,0,0,0.25)'}}>
          {el.fx === 'words' ? <Words text={el.text} frame={frame} fps={fps} delay={delayF} /> : txt}
        </div>
      );
      break;
    }
    case 'icon':
    case 'emoji': {
      const s = el.size || 200;
      const ic = <Icon name={el.type === 'emoji' ? `emoji:${el.name}` : el.name} size={s} color={color} />;
      node = el.badge ? <div style={{padding: s * 0.22, borderRadius: s * 0.5, background: 'rgba(255,255,255,0.14)', display: 'flex'}}>{ic}</div> : ic;
      break;
    }
    case 'shape':
      node = <Shape shape={el.shape} size={el.size || 200} fill={col(el.fill || 'accent', th)} stroke={el.stroke ? col(el.stroke, th) : undefined} />;
      break;
    case 'illustration':
      node = <Illustration name={el.name} size={el.size || 450} c={col(el.color || 'text', th)} a={col(el.accent || 'accent', th)} t={t} f={frame} />;
      break;
    case 'list':
      node = (
        <div style={{display: 'flex', flexDirection: 'column', gap: 28, direction: dir}}>
          {(el.items || []).map((it: string, i: number) => {
            const s = spring({frame: frame - delayF - i * Math.round((el.stagger ?? 0.4) * fps), fps, config: {damping: 16}});
            return (
              <div key={i} style={{fontSize: el.size || 54, color, background: 'rgba(255,255,255,0.13)', padding: '22px 40px', borderRadius: 30, display: 'flex', alignItems: 'center', gap: 24, opacity: s, transform: `translateX(${(1 - s) * (rtl ? 300 : -300)}px)`}}>
                <span style={{color: th.accent}}>●</span>{it}
              </div>
            );
          })}
        </div>
      );
      break;
    case 'stat':
      node = (
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: el.size || 190, color: col(el.color || 'accent', th), lineHeight: 1.1, direction: 'ltr'}}>
            {el.prefix || ''}{Math.round((el.to || 0) * t).toLocaleString('en-US')}{el.suffix || ''}
          </div>
          {el.label && <div style={{fontSize: 56, color: th.text, direction: dir}}>{el.label}</div>}
        </div>
      );
      break;
    case 'badge':
      node = <div style={{fontSize: el.size || 56, color: '#0f172a', background: th.accent, padding: '16px 48px', borderRadius: 999, direction: dir}}>{el.text}</div>;
      break;
    case 'divider':
      node = <div style={{height: 8, width: (el.width || 500) * t, borderRadius: 4, background: col(el.color || 'accent', th)}} />;
      break;
    case 'progress':
      node = (
        <div style={{width: W * 0.7, direction: dir}}>
          {el.label && <div style={{fontSize: 50, color: th.text, marginBottom: 16}}>{el.label}</div>}
          <div style={{height: 36, borderRadius: 18, background: 'rgba(255,255,255,0.2)', overflow: 'hidden'}}>
            <div style={{height: '100%', width: `${(el.value || 0) * t}%`, background: th.accent, borderRadius: 18}} />
          </div>
        </div>
      );
      break;
    case 'image':
      node = <Img src={staticFile(el.src)} style={{width: el.size || 600, borderRadius: 40}} />;
      break;
  }

  const inner = <div style={{...m, opacity: (m.opacity as number) * (el.opacity ?? 1)}}>{node}</div>;
  if (el.x != null && el.y != null) {
    return <div style={{position: 'absolute', left: `${el.x}%`, top: `${el.y}%`, transform: 'translate(-50%,-50%)'}}>{inner}</div>;
  }
  return inner;
};

const Scene: React.FC<any> = ({scene, th, rtl}) => {
  const frame = useCurrentFrame();
  const [c1, c2] = scene.colors || th.colors;
  const els = scene.elements || [];
  const flow = els.filter((e: any) => e.x == null || e.y == null);
  const abs = els.filter((e: any) => e.x != null && e.y != null);
  const k = frame / Math.max(1, scene.frames);
  const cam = scene.camera || 'zoomIn';
  const camT = cam === 'zoomIn' ? `scale(${1 + k * 0.08})`
    : cam === 'zoomOut' ? `scale(${1.1 - k * 0.08})`
    : cam === 'panLeft' ? `scale(1.1) translateX(${-k * 50}px)`
    : cam === 'panRight' ? `scale(1.1) translateX(${k * 50}px)` : undefined;
  const lay = scene.layout || 'center';
  const justify = lay === 'top' ? 'flex-start' : lay === 'bottom' ? 'flex-end' : 'center';

  return (
    <AbsoluteFill style={{fontFamily: fonts[th.font] || fonts.Cairo}}>
      <AbsoluteFill style={{transform: camT}}>
        <Bg kind={scene.bg || 'gradient'} c1={c1} c2={c2} />
        {abs.map((e: any, i: number) => <El key={`a${i}`} el={e} th={th} rtl={rtl} />)}
        <AbsoluteFill style={{justifyContent: justify, alignItems: 'center', alignContent: 'center', flexDirection: lay === 'grid' ? 'row' : 'column', flexWrap: lay === 'grid' ? 'wrap' : 'nowrap', gap: 44, padding: '160px 70px'}}>
          {flow.map((e: any, i: number) => <El key={`f${i}`} el={e} th={th} rtl={rtl} />)}
        </AbsoluteFill>
      </AbsoluteFill>
      <Audio src={staticFile(scene.audio)} />
    </AbsoluteFill>
  );
};

export const Main: React.FC<any> = ({scenes = [], rtl = true, theme = {}, transition = 15}) => {
  const {width, height} = useVideoConfig();
  const th = {...DEF, ...theme};
  const items: React.ReactNode[] = [];
  scenes.forEach((s: any, i: number) => {
    if (i > 0) {
      items.push(<TransitionSeries.Transition key={`t${i}`} presentation={pres(s.transition, width, height)} timing={linearTiming({durationInFrames: transition})} />);
    }
    items.push(
      <TransitionSeries.Sequence key={`s${i}`} durationInFrames={s.frames}>
        <Scene scene={s} th={th} rtl={rtl} />
      </TransitionSeries.Sequence>
    );
  });
  return <TransitionSeries>{items}</TransitionSeries>;
};
