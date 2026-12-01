import type { CSSProperties } from 'react';

const COLORS = ['#e23b3b', '#f6c344', '#3a9150', '#2f8fd6', '#ff7a3c'];

/** A twinkling string of Christmas lights hanging from the bottom of the header. */
export default function HolidayLights({ bulbs = 36 }: { bulbs?: number }) {
  return (
    <div className="xmas-lights" aria-hidden="true">
      <div className="xmas-wire" />
      <div className="xmas-bulbs">
        {Array.from({ length: bulbs }, (_, i) => (
          <span
            key={i}
            className={`xmas-bulb ${i >= 16 ? 'hidden md:block' : ''}`}
            style={
              {
                '--bulb': COLORS[i % COLORS.length],
                animationDelay: `${(i % 5) * 0.35}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
