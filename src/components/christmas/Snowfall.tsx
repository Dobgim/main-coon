import { useMemo, type CSSProperties } from 'react';

/**
 * Light, gentle snowfall drawn with plain CSS animations. It sits above the
 * page but never intercepts clicks, and it is hidden for visitors who ask for
 * reduced motion.
 */
export default function Snowfall({ count = 36 }: { count?: number }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 4 + Math.random() * 7,
        duration: 9 + Math.random() * 12,
        delay: -Math.random() * 20,
        drift: (Math.random() - 0.5) * 80,
        opacity: 0.45 + Math.random() * 0.45,
      })),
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
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
