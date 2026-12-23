import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRightIcon, HeartIcon, StarIcon } from './Icons';
import { CHRISTMAS } from '@/lib/holiday';
import { HangingOrnaments } from './christmas/Ornaments';
import CountUp from './motion/CountUp';
import Marquee from './motion/Marquee';

/** Small round kitten photos for the "trusted by families" row. */
const avatars = [
  'https://images.unsplash.com/photo-1606214174585-fe31582dc6ee?auto=format&fit=crop&w=96&q=70',
  'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=96&q=70',
  'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?auto=format&fit=crop&w=96&q=70',
];

const stats = [
  { n: '500+', l: 'Kittens placed' },
  { n: '14', l: 'Years breeding' },
  { n: '100%', l: 'Health guaranteed' },
];

const ribbon = [
  'DNA tested HCM · SMA · PKDef',
  'Vet-checked & vaccinated',
  'Microchipped',
  'Written health guarantee',
  'Raised cage-free at home',
  'Pickup in Evansville, IN',
  'Nationwide pet courier & flight nanny',
  'Lifetime breeder support',
];

const HEADLINE = 'Maine Coon Kittens for Sale in Evansville, IN';
const ease = [0.16, 1, 0.3, 1] as const;


function Crown({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3 18 4.6 7.5l4.7 4.2L12 5l2.7 6.7 4.7-4.2L21 18Z" fill="currentColor" />
      <rect x="3" y="18.5" width="18" height="2.2" rx="1" fill="currentColor" />
    </svg>
  );
}

/** Centred, text-led homepage hero on a clean navy background. */
export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-900 text-white">
      {/* Soft gold light from above on deep navy */}
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 55% 60% at 50% -5%, rgba(201,162,74,0.24), transparent 70%), linear-gradient(180deg, #111d33 0%, #1a2b47 60%, #111d33 100%)',
        }}
      />
      {/* Fine grid texture, fading out towards the edges */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.07]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 75%)',
        }}
      />

      {CHRISTMAS && (
        <>
          <HangingOrnaments className="pointer-events-none absolute left-2 top-0 hidden w-32 opacity-90 md:block lg:left-12 lg:w-44" />
          <HangingOrnaments
            className="pointer-events-none absolute right-2 top-0 hidden w-32 opacity-90 md:block lg:right-12 lg:w-44"
            style={{ transform: 'scaleX(-1)' }}
          />
        </>
      )}

      <div className="container-page flex flex-col items-center pb-16 pt-14 text-center sm:pt-20 lg:pb-24 lg:pt-28">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold-200 backdrop-blur"
        >
          <Crown className="h-3.5 w-3.5 text-gold-300" /> Evansville, IN · 219 S Grand Ave · Since 2010
        </motion.span>

        <h1 className="mx-auto mt-6 max-w-4xl text-[2.2rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[4rem]">
          <span>
            {HEADLINE.split(' ').map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.8, ease }}
                >
                  {word}&nbsp;
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="text-gold-gradient inline-block"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ delay: 0.75, duration: 0.9, ease }}
              >
                Raised with Love
              </motion.span>
            </span>
          </span>
        </h1>

        <p
          className="animate-fade-up opacity-0 [animation-delay:0.55s] mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
        >
          Purebred, DNA health-tested Maine Coon kittens raised cage-free in our home at 219 S Grand Ave, Evansville, IN 47713.
          In-person cattery pickup and safe door-to-door delivery across Newburgh, Henderson KY, Owensboro KY, and nationwide.
        </p>

        <div
          className="animate-fade-up opacity-0 [animation-delay:0.65s] mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <Link to="/cats" className="btn-gold w-full text-base sm:w-auto sm:px-8">
            <HeartIcon className="relative h-5 w-5" filled /> <span className="relative">Reserve a Kitten</span>
          </Link>
          <Link to="/cats" className="btn-outline-white w-full text-base sm:w-auto">
            View Available Kittens <ArrowRightIcon className="h-5 w-5" />
          </Link>
        </div>

        <div
          className="animate-fade-up opacity-0 [animation-delay:0.75s] mt-8 flex items-center justify-center gap-4"
        >
          <div className="flex -space-x-3">
            {avatars.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                aria-hidden="true"
                className="h-10 w-10 rounded-full object-cover ring-2 ring-forest-900"
                loading="lazy"
              />
            ))}
          </div>
          <div className="text-left">
            <p className="flex gap-0.5 text-gold-300" aria-label="Rated 5 out of 5 by families">
              {Array.from({ length: 5 }, (_, i) => (
                <StarIcon key={i} className="h-4 w-4" />
              ))}
            </p>
            <p className="text-sm text-slate-300">
              Trusted by <strong className="text-white">500+ families</strong> across the US
            </p>
          </div>
        </div>

        <dl
          className="animate-fade-up opacity-0 [animation-delay:0.85s] mx-auto mt-10 grid w-full max-w-xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04] py-5 backdrop-blur"
        >
          {stats.map((s) => (
            <div key={s.l} className="px-3 text-center">
              <dt className="text-2xl font-extrabold text-gold-300 sm:text-3xl">
                <CountUp value={s.n} />
              </dt>
              <dd className="mt-1 text-[11px] leading-tight text-slate-400 sm:text-sm">{s.l}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Trust ribbon */}
      <div className="border-y border-white/10 bg-forest-900/80 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur">
        <Marquee items={ribbon} />
      </div>
    </section>
  );
}
