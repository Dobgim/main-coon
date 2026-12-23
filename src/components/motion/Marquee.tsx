import type { ReactNode } from 'react';

/**
 * An endlessly scrolling ribbon. Items are rendered twice so the loop is
 * seamless; it pauses on hover and stops for reduced-motion visitors.
 */
export default function Marquee({ items, className }: { items: ReactNode[]; className?: string }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <li key={i} className="flex shrink-0 items-center gap-10 whitespace-nowrap">
          {item}
          <span className="text-gold-400" aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`group relative flex overflow-hidden ${className ?? ''}`}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
