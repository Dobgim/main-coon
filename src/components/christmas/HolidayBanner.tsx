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

/** Slim festive greeting above the header. Visitors can close it for the session. */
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
    <div className="xmas-banner relative text-white">
      <div className="container-page flex items-center justify-center gap-2 py-2 pr-10 text-center text-xs font-semibold sm:text-sm">
        <span aria-hidden="true">🎄</span>
        <span>
          Merry Christmas from our family to yours! A Maine Coon kitten makes the perfect holiday gift.{' '}
          <Link to="/cats" className="underline decoration-white/60 underline-offset-2 hover:decoration-white">
            Reserve yours today
          </Link>
        </span>
        <span aria-hidden="true">🎁</span>
      </div>
      <button
        type="button"
        onClick={close}
        aria-label="Close holiday message"
        className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white"
      >
        <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M15 5L5 15M5 5l10 10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
