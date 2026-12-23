import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightIcon, HeartIcon, ShieldIcon, SparklesIcon, StarIcon } from './Icons';
import { CHRISTMAS } from '@/lib/holiday';
import { EvergreenCorner } from './christmas/Botanicals';
import CountUp from './motion/CountUp';
import Marquee from './motion/Marquee';

const heroImages = [
  {
    src: 'https://images.unsplash.com/photo-1606214174585-fe31582dc6ee?auto=format&fit=crop&w=1100&q=70',
    alt: 'Fluffy white Maine Coon kitten for sale from our Evansville, IN cattery',
  },
  {
    src: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=1100&q=70',
    alt: 'Brown tabby Maine Coon cat raised at our home cattery in Evansville, Indiana',
  },
  {
    src: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?auto=format&fit=crop&w=1100&q=70',
    alt: 'Home-raised Maine Coon kitten relaxing in a family home in Evansville, IN',
  },
];

const SLIDE_INTERVAL = 5000;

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

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.55 + 0.1 * i, duration: 0.7, ease } }),
};

function Crown({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3 18 4.6 7.5l4.7 4.2L12 5l2.7 6.7 4.7-4.2L21 18Z" fill="currentColor" />
      <rect x="3" y="18.5" width="18" height="2.2" rx="1" fill="currentColor" />
    </svg>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // Warm the cache so each slide is ready before it fades in.
    heroImages.slice(1).forEach(({ src }) => {
      const img = new Image();
      img.src = src;
    });
    const id = setInterval(() => setIndex((i) => (i + 1) % heroImages.length), SLIDE_INTERVAL);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-forest-900 text-white">
      {/* Atmosphere: gold glow, burgundy warmth, faint paw texture */}
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 78% 30%, rgba(201,162,74,0.22), transparent 70%), radial-gradient(ellipse 50% 45% at 0% 100%, rgba(142,28,43,0.22), transparent 70%), linear-gradient(180deg, #13301f 0%, #1b3d27 55%, #13301f 100%)',
        }}
      />
      <div className="absolute inset-0 -z-10 bg-paw-pattern opacity-[0.35] mix-blend-screen" aria-hidden="true" />

      <div className="container-page grid items-center gap-10 pb-14 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-20 lg:pt-20">
        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease }}
          className="relative order-1 mx-auto w-full max-w-md lg:order-2 lg:max-w-none"
        >
          {/* Slowly turning gold ring */}
          <div
            className="pointer-events-none absolute -inset-5 animate-spin-slow rounded-full border border-dashed border-gold-400/35 motion-reduce:animate-none sm:-inset-8"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute -inset-1 rounded-t-[999px] rounded-b-[2.75rem] bg-gradient-to-b from-gold-300/70 via-gold-500/30 to-transparent" aria-hidden="true" />

          {/* Arch-framed slideshow */}
          <div className="relative aspect-[4/4.4] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] bg-forest-800 shadow-2xl sm:aspect-[4/4.6] lg:aspect-auto lg:h-[560px]">
            <AnimatePresence>
              <motion.img
                key={index}
                src={heroImages[index].src}
                alt={heroImages[index].alt}
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0, scale: 1.12 }}
                animate={{ opacity: 1, scale: 1.02 }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 0.9, ease: 'easeInOut' },
                  scale: { duration: SLIDE_INTERVAL / 1000 + 0.9, ease: 'easeOut' },
                }}
                fetchPriority="high"
              />
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-forest-900/80 to-transparent" aria-hidden="true" />

            <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
              {heroImages.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show cat photo ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    i === index ? 'w-8 bg-gold-300' : 'w-2 bg-white/60 hover:bg-white/90'
                  }`}
                />
              ))}
            </div>
          </div>

          {CHRISTMAS && (
            <EvergreenCorner className="pointer-events-none absolute -left-3 top-[12%] z-20 h-auto w-32 drop-shadow-lg sm:-left-6 sm:w-44" />
          )}

          {/* Floating trust cards */}
          <div className="absolute -left-2 bottom-16 z-20 animate-fade-up opacity-0 [animation-delay:1.1s] sm:-left-10">
            <div className="animate-float rounded-2xl bg-white/95 p-3.5 pr-5 text-forest-800 shadow-2xl ring-1 ring-black/5 backdrop-blur motion-reduce:animate-none">
              <p className="flex items-center gap-2 text-sm font-bold">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-forest-50 text-forest-600">
                  <ShieldIcon className="h-4 w-4" />
                </span>
                DNA-tested parents
              </p>
              <p className="mt-1 pl-10 text-xs text-muted">HCM · SMA · PKDef clear</p>
            </div>
          </div>

          <div className="absolute -right-2 top-[38%] z-20 hidden animate-fade-up opacity-0 [animation-delay:1.3s] sm:block lg:-right-8">
            <div className="animate-float rounded-2xl bg-forest-800/90 p-3.5 pr-5 shadow-2xl ring-1 ring-gold-400/40 backdrop-blur [animation-delay:-3s] motion-reduce:animate-none">
              <p className="flex items-center gap-2 text-sm font-bold text-white">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gold-400/15 text-gold-300">
                  <SparklesIcon className="h-4 w-4" />
                </span>
                Home-raised with love
              </p>
              <p className="mt-1 pl-10 text-xs text-cream/70">Vet-checked &amp; vaccinated</p>
            </div>
          </div>
        </motion.div>

        {/* Copy */}
        <div className="order-2 lg:order-1">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-white/5 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-gold-200 backdrop-blur"
          >
            <Crown className="h-3.5 w-3.5 text-gold-300" /> Evansville, IN · 219 S Grand Ave · Since 2010
          </motion.span>

          <h1 className="mt-5 text-[2.1rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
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

          <motion.p
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-5 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg"
          >
            Purebred, DNA health-tested Maine Coon kittens raised cage-free in our home at 219 S Grand Ave, Evansville, IN 47713.
            In-person cattery pickup and safe door-to-door delivery across Newburgh, Henderson KY, Owensboro KY, and nationwide.
          </motion.p>

          <motion.div
            custom={1}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <Link to="/cats" className="btn-gold w-full text-base sm:w-auto sm:px-8">
              <HeartIcon className="relative h-5 w-5" filled /> <span className="relative">Reserve a Kitten</span>
            </Link>
            <Link to="/cats" className="btn-outline-white w-full text-base sm:w-auto">
              View Available Kittens <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div
            custom={2}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-7 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {heroImages.map((img) => (
                <img
                  key={img.src}
                  src={img.src.replace('w=1100', 'w=96')}
                  alt=""
                  aria-hidden="true"
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-forest-900"
                  loading="lazy"
                />
              ))}
            </div>
            <div>
              <p className="flex gap-0.5 text-gold-300" aria-label="Rated 5 out of 5 by families">
                {Array.from({ length: 5 }, (_, i) => (
                  <StarIcon key={i} className="h-4 w-4" />
                ))}
              </p>
              <p className="text-sm text-cream/75">
                Trusted by <strong className="text-white">500+ families</strong> across the US
              </p>
            </div>
          </motion.div>

          <motion.dl
            custom={3}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-8 grid grid-cols-3 divide-x divide-gold-400/20 rounded-2xl border border-gold-400/20 bg-white/[0.04] py-4 backdrop-blur sm:max-w-md"
          >
            {stats.map((s) => (
              <div key={s.l} className="px-3 text-center sm:px-5 sm:text-left">
                <dt className="text-2xl font-extrabold text-gold-300 sm:text-3xl">
                  <CountUp value={s.n} />
                </dt>
                <dd className="mt-0.5 text-[11px] leading-tight text-cream/70 sm:text-sm">{s.l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>

      {/* Trust ribbon */}
      <div className="border-y border-gold-400/25 bg-forest-900/80 py-3.5 text-sm font-semibold text-cream/85 backdrop-blur">
        <Marquee items={ribbon} />
      </div>
    </section>
  );
}
