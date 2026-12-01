import type { CSSProperties } from 'react';

interface SantaHatProps {
  className?: string;
  style?: CSSProperties;
}

/** Original, hand-drawn Santa hat that can sit on any badge or photo corner. */
export default function SantaHat({ className, style }: SantaHatProps) {
  return (
    <svg viewBox="0 0 64 52" className={className} style={style} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="santa-hat-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e23b3b" />
          <stop offset="1" stopColor="#a8141c" />
        </linearGradient>
      </defs>
      {/* Hat body, flopping over to the right */}
      <path
        d="M8 40 C10 22 22 6 38 5 C48 4 56 10 58 22 C54 16 48 14 44 17 C40 22 46 32 48 40 Z"
        fill="url(#santa-hat-red)"
      />
      {/* Highlight */}
      <path
        d="M16 34 C19 22 27 13 36 10"
        fill="none"
        stroke="#ff8a8a"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Fur brim */}
      <rect x="3" y="37" width="50" height="12" rx="6" fill="#ffffff" stroke="#e6e1d8" strokeWidth="1" />
      {/* Pom-pom */}
      <circle cx="57" cy="24" r="6" fill="#ffffff" stroke="#e6e1d8" strokeWidth="1" />
    </svg>
  );
}
