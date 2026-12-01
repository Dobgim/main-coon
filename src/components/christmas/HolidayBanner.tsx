import { useState } from 'react';
import { Link } from 'react-router-dom';

const KEY = 'xmas-banner-dismissed';

function wasDismissed() {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

function Star() {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3 shrink-0" aria-hidden="true">
      <path d="M6 0 7.2 4.8 12 6 7.2 7.2 6 12 4.8 7.2 0 6 4.8 4.8Z" fill="currentColor" />
    </svg>
  );
}

/** Understated seasonal greeting above the header. Visitors can close it for the session. */
export default function HolidayBanner() {
  const [open, setOpen] = useState(() => !wasDismissed());
  if (!open) return null;

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* storage unavailable: just hide it for now */
    }
  };

  return (
    <div className="xmas-banner relative text-cream">
      <div className="container-page flex items-center justify-center gap-3 py-2.5 pr-10 text-center text-xs sm:text-[13px]">
        <span className="hidden text-[#c9a24a] sm:inline-flex">
          <Star />
        </span>
        <p className="tracking-wide">
          <span className="font-heading font-semibold uppercase tracking-[0.2em] text-[#e3c77d]">Season&rsquo;s Greetings</span>
          <span className="mx-2 text-cream/40" aria-hidden="true">|</span>
          <span className="text-cream/85">Christmas homecomings are now being reserved.</span>{' '}
          <Link
            to="/cats"
            className="whitespace-nowrap font-semibold text-[#e3c77d] underline decoration-[#c9a24a]/50 underline-offset-4 transition hover:decoration-[#e3c77d]"
          >
            View available kittens &rarr;
          </Link>
        </p>
        <span className="hidden text-[#c9a24a] sm:inline-flex">
          <Star />
        </span>
      </div>
      <button
        type="button"
        onClick={close}
        aria-label="Close seasonal message"
        className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-cream/60 transition hover:bg-white/10 hover:text-cream"
      >
        <svg width="12" height="12" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M15 5L5 15M5 5l10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
