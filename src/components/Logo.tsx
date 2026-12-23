import { CHRISTMAS } from '@/lib/holiday';
import { HollySprig } from './christmas/Botanicals';
import BrandMark from './BrandMark';

interface LogoProps {
  className?: string;
  /** When false, only the crowned-kitten mark is rendered (no wordmark). */
  withText?: boolean;
  /** Use light colours for placement on dark backgrounds (e.g. the footer). */
  variant?: 'dark' | 'light';
}

/**
 * Elight Kitten Empire badge + wordmark. Inline SVG so it stays crisp at any
 * size and can recolour for light/dark backgrounds.
 */
export default function Logo({ className, withText = true, variant = 'dark' }: LogoProps) {
  const titleColor = variant === 'light' ? '#ffffff' : '#1a2b47';
  const subColor = variant === 'light' ? '#e3c77d' : '#9a7425';
  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ''}`}>
      <span className="relative shrink-0">
        {CHRISTMAS && (
          <HollySprig className="pointer-events-none absolute -right-2.5 -top-2.5 z-10 h-5 w-7 drop-shadow-sm" />
        )}
        <BrandMark className="h-10 w-10 shrink-0 drop-shadow-sm" />
      </span>
      {withText && (
        <span className="flex flex-col leading-none">
          <span
            className="font-heading text-[1.35rem] font-extrabold tracking-tight"
            style={{ color: titleColor }}
          >
            Elight
          </span>
          <span
            className="mt-1 font-heading text-[10px] font-semibold tracking-[0.28em]"
            style={{ color: subColor }}
          >
            KITTEN EMPIRE
          </span>
        </span>
      )}
    </span>
  );
}
