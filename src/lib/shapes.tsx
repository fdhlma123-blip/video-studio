import React from 'react';
import {Circle, Rect, Triangle, Star, Polygon, Pie, Ellipse} from '@remotion/shapes';

export const Shape: React.FC<{shape: string; size: number; fill: string; stroke?: string}> = ({shape, size, fill, stroke}) => {
  const sw = Math.max(6, size * 0.06);
  const base: any = stroke ? {fill: 'none', stroke, strokeWidth: sw} : {fill};
  switch (shape) {
    case 'ring': return <Circle radius={size / 2 - sw} fill="none" stroke={stroke || fill} strokeWidth={sw * 1.5} />;
    case 'rect': return <Rect width={size} height={size} cornerRadius={size * 0.15} {...base} />;
    case 'diamond': return <div style={{transform: 'rotate(45deg)'}}><Rect width={size * 0.7} height={size * 0.7} cornerRadius={size * 0.08} {...base} /></div>;
    case 'triangle': return <Triangle length={size} direction="up" {...base} />;
    case 'star': return <Star points={5} innerRadius={size * 0.25} outerRadius={size * 0.5} {...base} />;
    case 'hexagon': return <Polygon points={6} radius={size / 2} {...base} />;
    case 'pie': return <Pie radius={size / 2} progress={0.75} closePath {...base} />;
    case 'ellipse': return <Ellipse rx={size / 2} ry={size / 3} {...base} />;
    default: return <Circle radius={size / 2} {...base} />;
  }
};
