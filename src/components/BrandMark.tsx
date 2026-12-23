import { useId } from 'react';

/**
 * Elight Kitten Empire mark: a crowned Maine Coon kitten (tufted ears, ruffed
 * cheeks, gold eyes) on an evergreen badge with a fine gold keyline.
 * Mirrors public/favicon.svg and public/logo.svg. Keep them in step.
 */
export default function BrandMark({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  const bg = `bm-bg-${id}`;
  const gold = `bm-gold-${id}`;
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2d4771" />
          <stop offset="1" stopColor="#111d33" />
        </linearGradient>
        <linearGradient id={gold} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0d78f" />
          <stop offset="1" stopColor="#b8913a" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${bg})`} />
      <rect x="2.5" y="2.5" width="59" height="59" rx="13.5" fill="none" stroke="#c9a24a" strokeOpacity="0.55" />

      {/* Ears with lynx tufts */}
      <g fill="#faf7f1">
        <path d="M15 34 17.5 19.5 27.5 26Z" />
        <path d="M49 34 46.5 19.5 36.5 26Z" />
      </g>
      <g fill="#e7b7a6">
        <path d="M18 30.5 19.2 23.5 24.2 27Z" />
        <path d="M46 30.5 44.8 23.5 39.8 27Z" />
      </g>
      <g fill="#faf7f1">
        <path d="M16.6 21.5 16.2 14.2 19.6 20.8Z" />
        <path d="M47.4 21.5 47.8 14.2 44.4 20.8Z" />
      </g>

      {/* Head with ruffed cheeks */}
      <path
        d="M32 24.5c-9.4 0-16 6.1-16 14 0 3.9 1.6 7.2 4.4 9.5l-1.5 3.3 4.7-1.5c2.5 1.2 5.3 1.8 8.4 1.8s5.9-.6 8.4-1.8l4.7 1.5-1.5-3.3c2.8-2.3 4.4-5.6 4.4-9.5 0-7.9-6.6-14-16-14Z"
        fill="#faf7f1"
      />

      {/* Gold eyes */}
      <g>
        <ellipse cx="26" cy="37.5" rx="2.7" ry="3.1" fill="#c9a24a" />
        <ellipse cx="38" cy="37.5" rx="2.7" ry="3.1" fill="#c9a24a" />
        <ellipse cx="26" cy="37.6" rx="0.95" ry="2.5" fill="#111d33" />
        <ellipse cx="38" cy="37.6" rx="0.95" ry="2.5" fill="#111d33" />
      </g>

      {/* Nose, mouth, whiskers */}
      <path d="M32 43.3 29.9 41.3h4.2Z" fill="#c9705e" />
      <path
        d="M32 43.3v1.2M32 44.5c-1.3 1.3-2.9 1.1-3.7 0M32 44.5c1.3 1.3 2.9 1.1 3.7 0"
        fill="none"
        stroke="#23385b"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <g stroke="#23385b" strokeWidth="0.8" strokeLinecap="round" opacity="0.45">
        <path d="M24.8 43 19.6 42.4M24.8 44.6 20 46" />
        <path d="M39.2 43 44.4 42.4M39.2 44.6 44 46" />
      </g>

      {/* Crown */}
      <path d="M21.5 20 23.2 9.6 28.6 14.4 32 7 35.4 14.4 40.8 9.6 42.5 20Z" fill={`url(#${gold})`} stroke="#8a6a22" strokeWidth="0.7" strokeLinejoin="round" />
      <rect x="21.2" y="19" width="21.6" height="3.4" rx="1.1" fill="#b8913a" stroke="#8a6a22" strokeWidth="0.6" />
      <g fill="#fff4cf">
        <circle cx="23.2" cy="9.6" r="1.5" />
        <circle cx="32" cy="7" r="1.7" />
        <circle cx="40.8" cy="9.6" r="1.5" />
      </g>
      <circle cx="32" cy="20.7" r="1" fill="#8e1c2b" />
    </svg>
  );
}
