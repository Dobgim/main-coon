import { useId, type CSSProperties } from 'react';
import { BURGUNDY, Bauble, FirBranch, GOLD, GOLD_LIGHT, OrnamentShade, PINE } from './Botanicals';

const SHINES: Record<string, string> = {
  [GOLD]: GOLD_LIGHT,
  [BURGUNDY]: '#e58a96',
  [PINE]: '#9fd0ab',
  '#f3ece0': '#ffffff',
};

function useShadeId() {
  return useId().replace(/:/g, '');
}

interface HangingProps {
  className?: string;
  style?: CSSProperties;
  /** Ornaments as [x position 0-100, string length, radius, colour]. */
  items?: [number, number, number, string][];
}

const DEFAULT_ITEMS: [number, number, number, string][] = [
  [12, 34, 9, BURGUNDY],
  [34, 70, 13, GOLD],
  [56, 22, 8, '#f3ece0'],
  [76, 52, 11, BURGUNDY],
  [94, 26, 7, GOLD],
];

/**
 * A cluster of ornaments hanging on fine gold threads from the top edge of a
 * section, each swaying gently on its own rhythm.
 */
export function HangingOrnaments({ className, style, items = DEFAULT_ITEMS }: HangingProps) {
  const shade = useShadeId();
  return (
    <svg viewBox="0 0 110 110" className={className} style={style} aria-hidden="true" focusable="false">
      <OrnamentShade id={shade} />
      {items.map(([x, len, r, color], i) => (
        <g
          key={i}
          className="xmas-sway"
          style={{ transformOrigin: `${x}px 0px`, animationDelay: `${-i * 0.9}s`, animationDuration: `${5 + (i % 3)}s` }}
        >
          <line x1={x} y1={0} x2={x} y2={len} stroke={GOLD} strokeWidth="0.7" />
          <rect x={x - r * 0.28} y={len} width={r * 0.56} height="3.5" rx="1" fill={GOLD} />
          <Bauble cx={x} cy={len + 3 + r} r={r} color={color} shine={SHINES[color] ?? '#ffffff'} shadeId={shade} cap={false} />
        </g>
      ))}
    </svg>
  );
}

/** A full-width evergreen garland with ornaments, for the top edge of the footer. */
export function Garland({ className }: { className?: string }) {
  const shade = useShadeId();
  const pattern = useShadeId();
  const TILE = 240;
  return (
    <svg className={className} width="100%" height="64" aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <OrnamentShade id={shade} />
      <defs>
        <pattern id={pattern} width={TILE} height="64" patternUnits="userSpaceOnUse">
          {/* Layered, overlapping fir branches so the garland reads as full and continuous. */}
          <FirBranch x0={-20} y0={14} x1={135} y1={20} needle={17} />
          <FirBranch x0={105} y0={20} x1={260} y1={14} needle={17} />
          <FirBranch x0={40} y0={12} x1={190} y1={10} needle={13} />
          <FirBranch x0={-80} y0={10} x1={70} y1={12} needle={13} />
          <FirBranch x0={170} y0={10} x1={320} y1={12} needle={13} />
          <Bauble cx={62} cy={42} r={10} color={GOLD} shine={GOLD_LIGHT} shadeId={shade} />
          <Bauble cx={182} cy={40} r={9} color={BURGUNDY} shine="#e58a96" shadeId={shade} />
          {/* Gold berries tucked in the greenery */}
          <circle cx={120} cy={17} r="3" fill={GOLD} />
          <circle cx={127} cy={21} r="2.4" fill={GOLD_LIGHT} />
          <circle cx={114} cy={22} r="2.2" fill={GOLD} />
          <circle cx={4} cy={15} r="2.6" fill={GOLD} />
          <circle cx={236} cy={15} r="2.6" fill={GOLD} />
        </pattern>
      </defs>
      <rect width="100%" height="64" fill={`url(#${pattern})`} />
    </svg>
  );
}

/** A small gold ribbon bow, for tucking on the corner of a kitten card. */
export function GiftBow({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 48 36" className={className} style={style} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bow-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={GOLD_LIGHT} />
          <stop offset="1" stopColor="#a9822f" />
        </linearGradient>
      </defs>
      {/* Tails */}
      <path d="M22 18 L12 34 L17 32 L19 36 L24 20 Z" fill="#a9822f" />
      <path d="M26 18 L36 34 L31 32 L29 36 L24 20 Z" fill="#b8913a" />
      {/* Loops */}
      <path d="M24 17 C16 4 2 4 3 13 C4 21 16 21 24 17 Z" fill="url(#bow-gold)" stroke="#8a6a22" strokeWidth="0.8" />
      <path d="M24 17 C32 4 46 4 45 13 C44 21 32 21 24 17 Z" fill="url(#bow-gold)" stroke="#8a6a22" strokeWidth="0.8" />
      <path d="M9 12 C12 10 17 12 20 15" fill="none" stroke="#fff4cf" strokeWidth="1" opacity="0.7" strokeLinecap="round" />
      {/* Knot */}
      <ellipse cx="24" cy="17" rx="4.2" ry="3.6" fill={GOLD} stroke="#8a6a22" strokeWidth="0.8" />
    </svg>
  );
}
