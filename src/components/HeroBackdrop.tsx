import { useEffect, useMemo, useState } from 'react';
import { useCats } from '@/hooks/useCats';
import type { Cat } from '@/types';

/**
 * Which page owns which run of photos. Each page takes its own slice of the
 * pool, so no photo is ever shown on two pages.
 */
export const BACKDROP_SLOTS = {
  home: 0,
  about: 1,
  cats: 2,
  rehomed: 3,
  blog: 4,
  contact: 5,
  footer: 6,
} as const;

export type BackdropSlot = keyof typeof BACKDROP_SLOTS;

const PER_PAGE = 4;
const INTERVAL = 6000;

/**
 * Every kitten's first photo, then every kitten's second photo, and so on,
 * with duplicates removed. Pages take consecutive, non-overlapping slices.
 */
function buildPool(cats: Cat[]): string[] {
  const seen = new Set<string>();
  const pool: string[] = [];
  const rounds = Math.max(0, ...cats.map((c) => c.images?.length ?? 0));
  for (let r = 0; r < rounds; r++) {
    for (const cat of cats) {
      const src = cat.images?.[r];
      if (src && !seen.has(src)) {
        seen.add(src);
        pool.push(src);
      }
    }
  }
  return pool;
}

/**
 * Full-bleed sliding background of real kitten photos: a slow zoom with a
 * soft crossfade, under a navy overlay that keeps the text readable.
 */
export default function HeroBackdrop({
  slot,
  deep = false,
}: {
  slot: BackdropSlot;
  /** Heavier overlay and lazy loading, for small text below the fold (footer). */
  deep?: boolean;
}) {
  const { cats } = useCats();
  const images = useMemo(() => {
    const start = BACKDROP_SLOTS[slot] * PER_PAGE;
    return buildPool(cats).slice(start, start + PER_PAGE);
  }, [cats, slot]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    // Warm the cache so each photo is ready before it fades in.
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % images.length), INTERVAL);
    return () => clearInterval(id);
  }, [images]);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-forest-900" aria-hidden="true">
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          loading={i === 0 && !deep ? 'eager' : 'lazy'}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] ease-out ${
            i === index ? 'scale-110 opacity-100' : 'scale-100 opacity-0'
          }`}
          style={{ transitionDuration: `1600ms, ${INTERVAL + 1600}ms` }}
        />
      ))}
      {/* Navy overlay for legible text, a touch lighter in the middle */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${
          deep
            ? 'from-forest-900/80 via-forest-900/[0.68] to-forest-900/90'
            : 'from-forest-900/75 via-forest-900/50 to-forest-900/85'
        }`}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 60% 55% at 50% 0%, rgba(201,162,74,0.18), transparent 70%)' }}
      />
    </div>
  );
}
