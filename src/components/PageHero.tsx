import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CHRISTMAS } from '@/lib/holiday';
import { HangingOrnaments } from './christmas/Ornaments';

interface Props {
  title: string;
  subtitle?: string;
  image?: string;
  children?: ReactNode;
  breadcrumb?: string;
}

/** Reusable inner-page banner with a soft overlay and animated heading. */
export default function PageHero({ title, subtitle, image, children, breadcrumb }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-900 text-white">
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-900/75 via-forest-800/80 to-forest-900/95" />
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 55% 70% at 85% 0%, rgba(201,162,74,0.22), transparent 70%)' }}
      />
      {CHRISTMAS && (
        <HangingOrnaments
          className="pointer-events-none absolute right-3 top-0 w-24 opacity-90 sm:right-8 sm:w-36 lg:right-16 lg:w-48"
          style={{ transform: 'scaleX(-1)' }}
        />
      )}
      <div className="container-page relative py-16 sm:py-20 md:py-24">
        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300/90"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="transition hover:text-white">
            Home
          </Link>{' '}
          <span className="mx-1.5 text-gold-400/60">/</span> <span className="text-cream/90">{breadcrumb ?? title}</span>
        </motion.nav>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
        >
          {title}
        </motion.h1>
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.25, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 block h-[3px] w-24 origin-left rounded-full bg-gradient-to-r from-gold-300 to-gold-600"
          aria-hidden="true"
        />
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-4 max-w-2xl text-lg text-cream/80"
          >
            {subtitle}
          </motion.p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
