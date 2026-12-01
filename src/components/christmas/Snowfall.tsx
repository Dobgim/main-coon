import { useMemo, type CSSProperties } from 'react';

/**
 * Snowfall of six-armed snowflake crystals in mixed sizes that drift, sway and
 * spin as they fall. Plain CSS animations, never intercepts clicks, and hidden
 * for visitors who ask for reduced motion.
 */
export default function Snowfall({ count = 60 }: { count?: number }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        // Mostly small and medium flakes with a few big feature crystals.
        const r = Math.random();
        const size = r < 0.55 ? 8 + Math.random() * 6 : r < 0.9 ? 14 + Math.random() * 8 : 22 + Math.random() * 10;
        return {
          id: i,
          left: Math.random() * 100,
          size,
          // Bigger flakes are "closer", so they fall a bit faster.
          duration: 16 - size * 0.25 + Math.random() * 8,
          delay: -Math.random() * 24,
          drift: (Math.random() - 0.5) * 120,
          spin: (Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 360),
          opacity: 0.7 + Math.random() * 0.3,
        };
      }),
    [count],
  );

  return (
    <div className="xmas-snow" aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.id}
          className={`xmas-flake ${f.id % 2 ? 'hidden sm:block' : ''}`}
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              '--drift': `${f.drift}px`,
              '--spin': `${f.spin}deg`,
            } as CSSProperties
          }
        >
          <Crystal />
        </span>
      ))}
    </div>
  );
}

/** One six-armed snowflake: a spoke with two pairs of branches, rotated six times. */
function Crystal() {
  const arm = 'M12 12V1.5 M12 5 9.5 2.8 M12 5 14.5 2.8 M12 8.2 9 6 M12 8.2 15 6';
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <path key={deg} d={arm} transform={`rotate(${deg} 12 12)`} />
      ))}
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}
