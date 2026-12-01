import { useId, type CSSProperties } from 'react';

/*
 * Understated seasonal botanicals: holly for the logo, a fir sprig with
 * ornaments for the hero photo. Drawn in the site's evergreen with gold and
 * deep burgundy, never cartoon red.
 */

export const GOLD = '#c9a24a';
export const GOLD_LIGHT = '#ecd391';
export const BURGUNDY = '#8e1c2b';
export const PINE = '#1f4a2d';
const PINE_LIGHT = '#3a7a4c';

/** A holly leaf pointing along +x (length 22): three spikes per side. */
const HOLLY_LEAF =
  'M0 0 Q2.5 -3.5 5 -6 Q6.2 -3.6 8.5 -4 Q10 -6.8 12 -7 Q13.2 -4.4 15.5 -4.8 Q17 -6.2 18.6 -5 Q19 -2.4 22 0 ' +
  'Q19 2.4 18.6 5 Q17 6.2 15.5 4.8 Q13.2 4.4 12 7 Q10 6.8 8.5 4 Q6.2 3.6 5 6 Q2.5 3.5 0 0 Z';

export function HollySprig({ className, style }: { className?: string; style?: CSSProperties }) {
  const leaf = HOLLY_LEAF;
  return (
    <svg viewBox="-26 -26 52 40" className={className} style={style} aria-hidden="true" focusable="false">
      <g strokeLinejoin="round">
        <g transform="rotate(-155)">
          <path d={leaf} fill={PINE} stroke="#ffffff" strokeWidth="1.2" />
          <path d="M2 0 H19" stroke={PINE_LIGHT} strokeWidth="0.9" />
        </g>
        <g transform="rotate(-25)">
          <path d={leaf} fill={PINE} stroke="#ffffff" strokeWidth="1.2" />
          <path d="M2 0 H19" stroke={PINE_LIGHT} strokeWidth="0.9" />
        </g>
      </g>
      {[
        [-3.6, 1.5],
        [3.6, 1.5],
        [0, -3],
      ].map(([cx, cy]) => (
        <g key={`${cx}${cy}`}>
          <circle cx={cx} cy={cy} r="4" fill={BURGUNDY} stroke="#ffffff" strokeWidth="1" />
          <circle cx={cx - 1.2} cy={cy - 1.3} r="1" fill="#ffffff" opacity="0.6" />
        </g>
      ))}
    </svg>
  );
}

/** One fir branch from (x0,y0) to (x1,y1) with needles on both sides. */
export function FirBranch({ x0, y0, x1, y1, needle = 12 }: { x0: number; y0: number; x1: number; y1: number; needle?: number }) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  const ux = (x1 - x0) / len;
  const uy = (y1 - y0) / len;
  const lines: string[] = [];
  const shade: string[] = [];
  let k = 0;
  for (let d = 3; d < len - 2; d += 2.2, k++) {
    // Fuller in the middle, tapering to a point at the tip.
    const taper = 0.45 + 0.55 * Math.sin((Math.PI * Math.min(d / len, 0.85)) / 0.85 / 1.2);
    const px = x0 + ux * d;
    const py = y0 + uy * d;
    for (const side of [1, -1]) {
      // Two needles per node at slightly different angles and lengths give depth.
      for (const [fwd, lat, scale] of [
        [0.6, 0.8, 1],
        [0.85, 0.5, 0.75],
      ]) {
        const wobble = ((k * 7 + (side + 1) * 3) % 5) / 25;
        const n = needle * taper * (scale + wobble);
        const ax = ux * fwd + -uy * side * lat;
        const ay = uy * fwd + ux * side * lat;
        const seg = `M${px.toFixed(1)} ${py.toFixed(1)} l${(ax * n).toFixed(1)} ${(ay * n).toFixed(1)}`;
        (scale === 1 ? shade : lines).push(seg);
      }
    }
  }
  return (
    <g strokeLinecap="round">
      <path d={`M${x0} ${y0} L${x1} ${y1}`} stroke="#5b3a22" strokeWidth="1.8" />
      <path d={shade.join(' ')} stroke={PINE} strokeWidth="1.5" />
      <path d={lines.join(' ')} stroke={PINE_LIGHT} strokeWidth="1.3" />
    </g>
  );
}

/** Shared highlight-and-shadow gradient for baubles. Each SVG gets its own id via useId. */
export function OrnamentShade({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={id} cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.15" />
        <stop offset="1" stopColor="#000000" stopOpacity="0.35" />
      </radialGradient>
    </defs>
  );
}

export function Bauble({
  cx,
  cy,
  r,
  color,
  shine,
  shadeId,
  cap = true,
}: {
  cx: number;
  cy: number;
  r: number;
  color: string;
  shine: string;
  shadeId: string;
  cap?: boolean;
}) {
  return (
    <g>
      {cap && <line x1={cx} y1={cy - r - 9} x2={cx} y2={cy - r} stroke={GOLD} strokeWidth="0.8" />}
      <rect x={cx - r * 0.28} y={cy - r - 3} width={r * 0.56} height="4" rx="1" fill={GOLD} />
      <circle cx={cx} cy={cy} r={r} fill={color} />
      <circle cx={cx} cy={cy} r={r} fill={`url(#${shadeId})`} />
      <ellipse cx={cx - r * 0.35} cy={cy - r * 0.38} rx={r * 0.22} ry={r * 0.14} fill={shine} opacity="0.75" transform={`rotate(-35 ${cx - r * 0.35} ${cy - r * 0.38})`} />
    </g>
  );
}

/** Fir sprig with gold and burgundy ornaments, made to tuck over a photo corner. */
export function EvergreenCorner({ className, style }: { className?: string; style?: CSSProperties }) {
  const shade = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 220 150" className={className} style={style} aria-hidden="true" focusable="false">
      <OrnamentShade id={shade} />
      <FirBranch x0={10} y0={20} x1={200} y1={8} needle={15} />
      <FirBranch x0={14} y0={26} x1={150} y1={70} needle={14} />
      <FirBranch x0={8} y0={16} x1={70} y1={120} needle={12} />
      <FirBranch x0={60} y0={18} x1={120} y1={-4} needle={9} />
      <Bauble cx={96} cy={64} r={15} color={GOLD} shine={GOLD_LIGHT} shadeId={shade} />
      <Bauble cx={130} cy={44} r={11} color={BURGUNDY} shine="#e58a96" shadeId={shade} />
      <Bauble cx={54} cy={84} r={10} color={PINE} shine="#9fd0ab" shadeId={shade} />
    </svg>
  );
}
