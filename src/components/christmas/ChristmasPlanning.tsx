import { Link } from 'react-router-dom';
import { HangingOrnaments } from './Ornaments';
import { HollySprig } from './Botanicals';

const tips = [
  {
    title: 'Reserve early',
    text: 'The weeks around Christmas are our busiest. Reserving early gives us time to plan a pickup or delivery date that fits your family’s holiday schedule.',
    icon: (
      <path d="M7 3v3M17 3v3M4 9h16M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm4 8 2 2 4-4" />
    ),
  },
  {
    title: 'Plan a calm homecoming',
    text: 'Holidays are loud. Set up a quiet room with litter, food, water and a bed so your kitten can settle in gently, away from guests and gift-wrapping.',
    icon: <path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-5h4v5" />,
  },
  {
    title: 'Make the house kitten-safe',
    text: 'Skip tinsel and loose ribbon, secure the tree, keep glass ornaments up high, and keep lilies and poinsettias out of reach — curious paws find everything.',
    icon: <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Zm-3 9 2 2 4-4" />,
  },
];

/** Homepage section for families planning a Christmas kitten. */
export default function ChristmasPlanning() {
  return (
    <section className="relative overflow-hidden bg-forest-900 py-16 text-white md:py-24" aria-labelledby="xmas-planning">
      <div
        className="absolute inset-0 opacity-60"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(201,162,74,0.22), transparent 55%), radial-gradient(ellipse at 100% 100%, rgba(142,28,43,0.25), transparent 50%)',
        }}
      />
      <HangingOrnaments className="pointer-events-none absolute left-2 top-0 hidden w-36 md:block lg:left-10 lg:w-44" />
      <HangingOrnaments
        className="pointer-events-none absolute right-2 top-0 w-24 md:w-36 lg:right-10 lg:w-44"
        style={{ transform: 'scaleX(-1)' }}
      />

      <div className="container-page relative">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.25em] text-[#e3c77d]">
            <HollySprig className="h-4 w-6" /> A Christmas Kitten
          </span>
          <h2 id="xmas-planning" className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Bringing a Maine Coon home for the holidays
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cream/75">
            A kitten is a gift that lasts for many Christmases. A little planning makes the first one
            calm, safe and memorable for the whole family.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {tips.map((t) => (
            <div
              key={t.title}
              className="relative rounded-3xl border border-[#c9a24a]/30 bg-white/[0.04] p-7 backdrop-blur-sm"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#c9a24a]/40 text-[#e3c77d]">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {t.icon}
                </svg>
              </span>
              <h3 className="mt-5 text-lg font-extrabold text-white">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/70">{t.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/cats" className="btn-accent w-full text-base shadow-glow sm:w-auto sm:px-8">
            View available kittens
          </Link>
          <Link to="/contact" className="btn-outline-white w-full text-base sm:w-auto">
            Ask about holiday delivery dates
          </Link>
        </div>
      </div>
    </section>
  );
}
