import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { BURGUNDY, GOLD, GOLD_LIGHT, PINE } from './Botanicals';

const KEY = 'xmas-welcome-seen';
// Don't interrupt someone who is mid-purchase or opening an invoice link.
const SKIP_PATHS = ['/checkout', '/cart', '/invoice'];

function alreadySeen() {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(KEY, '1');
  } catch {
    /* storage unavailable: it will simply show again next visit */
  }
}

const journey = [
  {
    title: 'Reserved',
    text: 'Your kitten is held for your family.',
  },
  {
    title: 'Vet-checked & prepared',
    text: 'Health check, vaccinations and travel prep.',
  },
  {
    title: 'Home for Christmas',
    text: 'Pickup, or climate-controlled delivery to your door or airport.',
  },
];

/**
 * Christmas welcome pop-up shown once per visit. It replaces the usual
 * "are you 21?" style entry prompt with a festive invitation to plan a safe
 * holiday homecoming for a kitten.
 */
export default function ChristmasWelcome() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const primaryRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (alreadySeen() || SKIP_PATHS.some((p) => pathname.startsWith(p))) return;
    const t = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(t);
    // Only decide on first load; navigating later should not re-trigger it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    const t = setTimeout(() => primaryRef.current?.focus(), 60);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      clearTimeout(t);
    };
  }, [open]);

  const close = () => {
    markSeen();
    setOpen(false);
  };

  if (!open) return null;

  return createPortal(
    <div className="xmas-welcome fixed inset-0 z-[9995] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div className="xmas-welcome-backdrop absolute inset-0 bg-[#0c1f14]/70 backdrop-blur-[3px]" onClick={close} aria-hidden="true" />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="xmas-welcome-title"
        className="xmas-welcome-card relative max-h-[94vh] w-full max-w-[50rem] overflow-y-auto rounded-t-[2rem] bg-cream shadow-2xl sm:rounded-[2rem]"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-cream transition hover:bg-white/20 sm:bg-black/5 sm:text-forest-800 sm:hover:bg-black/10"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M15 5L5 15M5 5l10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <div className="grid sm:grid-cols-[42%_1fr]">
          {/* Tree panel */}
          <div className="relative flex items-end justify-center overflow-hidden bg-gradient-to-b from-[#13301f] to-[#0e2518] px-6 pb-0 pt-8 sm:pt-12">
            <div
              className="absolute inset-0"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(circle at 50% 35%, rgba(236,211,145,0.28), transparent 55%)',
              }}
            />
            <TwinkleField />
            <ChristmasTree className="relative h-44 w-auto sm:h-[22rem]" />
          </div>

          {/* Message */}
          <div className="p-6 sm:p-9">
            <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.28em] text-[#a9822f]">
              Season&rsquo;s Greetings
            </p>
            <h2 id="xmas-welcome-title" className="mt-2 text-2xl font-extrabold leading-tight tracking-tight sm:text-[2rem]">
              Bring a kitten home for Christmas
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
              Reserve now and we&rsquo;ll plan a safe, stress-free homecoming in time for the holidays,
              with in-person pickup in Evansville or climate-controlled delivery nationwide.
            </p>

            {/* Journey tracker */}
            <p className="mt-6 text-xs font-bold uppercase tracking-wider text-forest-700">
              Your kitten&rsquo;s journey home
            </p>
            <ol className="relative mt-3 space-y-4">
              <span className="absolute bottom-3 left-[13px] top-3 w-px bg-gradient-to-b from-[#c9a24a] to-forest-300" aria-hidden="true" />
              {journey.map((step, i) => (
                <li key={step.title} className="relative flex gap-3">
                  <span
                    className={`relative z-[1] flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ring-4 ring-cream ${
                      i === journey.length - 1 ? 'bg-[#8e1c2b] text-white' : 'bg-forest-700 text-white'
                    }`}
                  >
                    {i === journey.length - 1 ? (
                      <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                        <path d="M6 0 7.2 4.8 12 6 7.2 7.2 6 12 4.8 7.2 0 6 4.8 4.8Z" fill="currentColor" />
                      </svg>
                    ) : (
                      i + 1
                    )}
                  </span>
                  <div className="pt-0.5">
                    <p className="text-sm font-bold text-forest-800">{step.title}</p>
                    <p className="text-[13px] leading-snug text-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <Link
                ref={primaryRef}
                to="/cats"
                onClick={close}
                className="btn-accent w-full justify-center whitespace-nowrap text-[15px] shadow-glow sm:w-auto sm:px-6"
              >
                Find my Christmas kitten
              </Link>
              <button type="button" onClick={close} className="btn-ghost w-full justify-center whitespace-nowrap text-[15px] sm:w-auto sm:px-5">
                Continue to site
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/** Tiny gold sparkles twinkling behind the tree. */
function TwinkleField() {
  const dots = [
    [12, 18], [82, 12], [24, 46], [88, 40], [8, 70], [70, 26], [40, 10], [92, 66],
  ];
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {dots.map(([x, y], i) => (
        <span
          key={i}
          className="xmas-twinkle absolute h-1.5 w-1.5 rounded-full"
          style={{ left: `${x}%`, top: `${y}%`, background: GOLD_LIGHT, animationDelay: `${i * 0.4}s` }}
        />
      ))}
    </div>
  );
}

/** An elegant decorated tree: layered evergreen tiers, gold garland, ornaments, star and gifts. */
function ChristmasTree({ className }: { className?: string }) {
  const tiers = [
    { y: 40, w: 46, h: 46 },
    { y: 72, w: 70, h: 54 },
    { y: 108, w: 96, h: 62 },
    { y: 148, w: 122, h: 70 },
  ];
  const ornaments: [number, number, string][] = [
    [92, 70, BURGUNDY], [116, 82, GOLD], [80, 104, GOLD], [124, 118, BURGUNDY],
    [100, 132, '#f3ece0'], [68, 146, BURGUNDY], [140, 156, GOLD], [92, 176, GOLD],
    [122, 190, BURGUNDY], [60, 196, '#f3ece0'], [150, 204, '#f3ece0'],
  ];
  const lights: [number, number][] = [
    [104, 58], [86, 88], [112, 100], [72, 124], [134, 138], [108, 160], [76, 172], [146, 182], [96, 202], [130, 214], [66, 212],
  ];
  return (
    <svg viewBox="0 0 208 280" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="tree-fill" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2f6b43" />
          <stop offset="0.55" stopColor={PINE} />
          <stop offset="1" stopColor="#163823" />
        </linearGradient>
        <radialGradient id="tree-orn" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#000" stopOpacity="0.3" />
        </radialGradient>
      </defs>

      {/* Trunk */}
      <rect x="94" y="214" width="20" height="26" rx="3" fill="#5b3a22" />

      {/* Tiers, back to front, with softly scalloped hems */}
      {[...tiers].reverse().map(({ y, w, h }) => {
        const l = 104 - w;
        const r = 104 + w;
        const b = y + h;
        const sc = 5;
        const step = (r - l) / sc;
        let hem = '';
        for (let i = 0; i < sc; i++) {
          const x0 = r - i * step;
          hem += ` Q ${x0 - step / 2} ${b + 8} ${x0 - step} ${b}`;
        }
        return <path key={y} d={`M104 ${y - 26} L${r} ${b}${hem} Z`} fill="url(#tree-fill)" stroke="#0f2a1a" strokeWidth="1" />;
      })}

      {/* Gold garland swags */}
      <g fill="none" stroke={GOLD} strokeWidth="2" strokeLinecap="round" opacity="0.9">
        <path d="M76 76 Q104 96 130 80" />
        <path d="M62 116 Q104 140 146 118" />
        <path d="M46 160 Q104 188 160 158" />
        <path d="M34 204 Q104 232 176 202" />
      </g>

      {/* Twinkling lights */}
      {lights.map(([x, y], i) => (
        <circle key={`l${i}`} cx={x} cy={y} r="2.2" fill="#fff4cf" className="xmas-twinkle" style={{ animationDelay: `${(i % 4) * 0.5}s` }} />
      ))}

      {/* Ornaments */}
      {ornaments.map(([x, y, c], i) => (
        <g key={`o${i}`}>
          <circle cx={x} cy={y} r="6" fill={c} />
          <circle cx={x} cy={y} r="6" fill="url(#tree-orn)" />
          <rect x={x - 1.6} y={y - 8} width="3.2" height="2.6" rx="0.6" fill={GOLD} />
        </g>
      ))}

      {/* Star */}
      <g className="xmas-star" style={{ transformOrigin: '104px 16px' }}>
        <circle cx="104" cy="16" r="16" fill={GOLD_LIGHT} opacity="0.25" />
        <path
          d="M104 2 l3.9 8.4 9.1 1 -6.8 6.2 1.9 9 -8.1-4.6 -8.1 4.6 1.9-9 -6.8-6.2 9.1-1Z"
          fill={GOLD}
          stroke={GOLD_LIGHT}
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </g>

      {/* Gifts */}
      <Gift x={34} y={228} w={42} h={36} box={BURGUNDY} ribbon={GOLD} />
      <Gift x={128} y={234} w={34} h={30} box="#f3ece0" ribbon={BURGUNDY} />
      <Gift x={158} y={246} w={26} h={20} box={GOLD} ribbon={PINE} />
      <rect x="20" y="264" width="170" height="3" rx="1.5" fill="#000" opacity="0.18" />
    </svg>
  );
}

function Gift({ x, y, w, h, box, ribbon }: { x: number; y: number; w: number; h: number; box: string; ribbon: string }) {
  const cx = x + w / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="2" fill={box} />
      <rect x={x - 2} y={y} width={w + 4} height={h * 0.24} rx="2" fill={box} stroke="#000" strokeOpacity="0.12" />
      <rect x={cx - 3} y={y} width="6" height={h} fill={ribbon} />
      <path d={`M${cx} ${y} c-8 -10 -16 -4 -10 1 Z M${cx} ${y} c8 -10 16 -4 10 1 Z`} fill={ribbon} />
    </g>
  );
}
