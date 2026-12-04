import React from 'react';
import {icons as lucide} from 'lucide-react';
import * as fa from 'react-icons/fa6';
import * as md from 'react-icons/md';
import * as tb from 'react-icons/tb';

const sets: any = {fa, md, tb};

export const Icon: React.FC<{name?: string; size: number; color: string}> = ({name = 'Sparkles', size, color}) => {
  const i = name.indexOf(':');
  const pre = i < 0 ? 'lucide' : name.slice(0, i);
  const key = i < 0 ? name : name.slice(i + 1);
  if (pre === 'emoji') return <span style={{fontSize: size, lineHeight: 1}}>{key}</span>;
  if (pre === 'lucide') {
    const L = (lucide as any)[key] || lucide.Sparkles;
    return <L size={size} color={color} strokeWidth={1.8} />;
  }
  const C = sets[pre]?.[key];
  if (C) return <C size={size} color={color} />;
  return <lucide.Sparkles size={size} color={color} strokeWidth={1.8} />;
};
