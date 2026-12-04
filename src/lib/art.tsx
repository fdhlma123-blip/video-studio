import React from 'react';

type P = {c: string; a: string; d: string; t: number; f: number};
const dash = (t: number): any => ({pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - t});
const axes = (c: string) => <path d="M25 20V170H185" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" />;

const art: Record<string, (p: P) => React.ReactNode> = {
  phone: ({c, a, d, t}) => (<>
    <rect x="62" y="15" width="76" height="170" rx="14" fill={c} />
    <rect x="68" y="30" width="64" height="135" rx="6" fill={d} />
    {[0, 1, 2].map((i) => { const h = (30 + i * 28) * t; return <rect key={i} x={76 + i * 18} y={155 - h} width="12" height={h} rx="3" fill={a} />; })}
    <circle cx="100" cy="175" r="4" fill={d} />
  </>),
  laptop: ({c, a, d, t}) => (<>
    <rect x="30" y="40" width="140" height="95" rx="8" fill={c} />
    <rect x="38" y="48" width="124" height="79" rx="3" fill={d} />
    <path d="M10 145h180l-12 15H22z" fill={c} />
    <circle cx="100" cy="88" r={22 * t} fill={a} />
  </>),
  bar_chart: ({c, a, t}) => (<>
    {axes(c)}
    {[60, 100, 80, 130].map((h, i) => { const hh = h * t; return <rect key={i} x={40 + i * 36} y={165 - hh} width="26" height={hh} rx="4" fill={i === 3 ? a : c} />; })}
  </>),
  line_chart: ({c, a, t}) => (<>
    {axes(c)}
    <polyline points="35,140 70,110 105,125 140,70 175,40" fill="none" stroke={a} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" {...dash(t)} />
    <circle cx="175" cy="40" r={9 * t} fill={c} />
  </>),
  building: ({c, a, d, t}) => (<>
    <rect x="50" y={170 - 140 * t} width="100" height={140 * t} fill={c} />
    {Array.from({length: 9}).map((_, i) => <rect key={i} x={62 + (i % 3) * 28} y={45 + Math.floor(i / 3) * 30} width="18" height="18" fill={a} opacity={t} />)}
    <rect x="88" y="140" width="24" height="30" fill={d} />
  </>),
  gear: ({c, d, f}) => (
    <g transform={`rotate(${f * 1.5} 100 100)`}>
      {Array.from({length: 8}).map((_, i) => <rect key={i} x="90" y="15" width="20" height="30" rx="3" fill={c} transform={`rotate(${i * 45} 100 100)`} />)}
      <circle cx="100" cy="100" r="62" fill={c} />
      <circle cx="100" cy="100" r="24" fill={d} />
    </g>
  ),
  rocket: ({c, a, t, f}) => (
    <g transform={`translate(0 ${(1 - t) * 80})`}>
      <path d="M100 15C130 45 135 90 125 130H75C65 90 70 45 100 15Z" fill={c} />
      <circle cx="100" cy="70" r="14" fill={a} />
      <path d="M75 105L48 140L75 130ZM125 105L152 140L125 130Z" fill={a} />
      <path d={`M85 135Q100 ${165 + Math.sin(f * 0.8) * 14} 115 135Z`} fill="#fbbf24" />
    </g>
  ),
  bulb: ({c, a, f}) => (<>
    <circle cx="100" cy="85" r="48" fill={c} />
    <rect x="80" y="128" width="40" height="14" rx="4" fill={a} />
    <rect x="86" y="146" width="28" height="10" rx="4" fill={a} />
    {[-120, -80, -40, 0, 40, 80, 120].map((g, i) => <line key={i} x1="100" y1="23" x2="100" y2="5" stroke={a} strokeWidth="6" strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 10 + i))} transform={`rotate(${g} 100 85)`} />)}
  </>),
  truck: ({c, a, t}) => (
    <g transform={`translate(${(1 - t) * -200} 0)`}>
      <rect x="15" y="70" width="105" height="70" rx="6" fill={c} />
      <path d="M120 90H160L185 115V140H120Z" fill={a} />
      <circle cx="55" cy="145" r="17" fill="#111" stroke={c} strokeWidth="5" />
      <circle cx="150" cy="145" r="17" fill="#111" stroke={c} strokeWidth="5" />
    </g>
  ),
  target: ({c, a, t}) => (<>
    <circle cx="100" cy="100" r="80" fill={c} />
    <circle cx="100" cy="100" r="58" fill={a} />
    <circle cx="100" cy="100" r="36" fill={c} />
    <circle cx="100" cy="100" r="14" fill={a} />
    <g transform={`translate(${(1 - t) * 60} ${-(1 - t) * 60})`} opacity={t}>
      <line x1="100" y1="100" x2="172" y2="28" stroke="#fbbf24" strokeWidth="9" strokeLinecap="round" />
    </g>
  </>),
  person: ({c, a, t}) => (
    <g transform={`translate(${100 * (1 - t)} ${100 * (1 - t)}) scale(${t})`}>
      <circle cx="100" cy="60" r="30" fill={c} />
      <path d="M40 175C40 125 70 105 100 105S160 125 160 175Z" fill={a} />
    </g>
  ),
  shield: ({c, a, t}) => (<>
    <path d="M100 12L170 40V95C170 140 138 170 100 188C62 170 30 140 30 95V40Z" fill={c} />
    <path d="M68 100l24 24 42-48" fill="none" stroke={a} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" {...dash(t)} />
  </>),
  cart: ({c, a, t}) => (<>
    <path d="M15 30H45L70 125H160L178 55H55" fill="none" stroke={c} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="80" y={80 - (1 - t) * 80} width="30" height="30" rx="4" fill={a} opacity={t} />
    <circle cx="85" cy="155" r="14" fill={a} />
    <circle cx="148" cy="155" r="14" fill={a} />
  </>),
  tools: ({c, a, t}) => (
    <g transform={`scale(${t}) translate(${100 * (1 - t) / Math.max(t, 0.01)} ${100 * (1 - t) / Math.max(t, 0.01)})`}>
      <g transform="rotate(45 100 100)"><rect x="92" y="25" width="16" height="150" rx="6" fill={c} /><rect x="60" y="25" width="80" height="34" rx="8" fill={a} /></g>
      <g transform="rotate(-45 100 100)"><rect x="92" y="55" width="16" height="125" rx="6" fill={c} /><circle cx="100" cy="42" r="24" fill="none" stroke={a} strokeWidth="18" strokeDasharray="120 31" transform="rotate(-60 100 42)" /></g>
    </g>
  ),
  check: ({c, a, t}) => (<>
    <circle cx="100" cy="100" r={80 * t} fill={a} />
    <path d="M60 102l28 28 54-58" fill="none" stroke={c} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" {...dash(Math.min(1, Math.max(0, (t - 0.3) / 0.7)))} />
  </>),
  pipe: ({c, a, t}) => (<>
    <path d="M10 70H110Q150 70 150 110V190" fill="none" stroke={c} strokeWidth="26" {...dash(t)} />
    <circle cx="60" cy="70" r="14" fill={a} />
    <rect x="54" y="28" width="12" height="30" fill={a} />
    <rect x="38" y="22" width="44" height="10" rx="5" fill={a} />
  </>),
};

export const Illustration: React.FC<{name: string; size: number; c: string; a: string; t: number; f: number}> = ({name, size, c, a, t, f}) => {
  const fn = art[name] || art.gear;
  return <svg width={size} height={size} viewBox="0 0 200 200">{fn({c, a, d: 'rgba(0,0,0,0.28)', t, f})}</svg>;
};
