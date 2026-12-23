import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

const ease = [0.16, 1, 0.3, 1] as const;

/** Section heading with a gold eyebrow label; fades up as it scrolls into view. */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: Props) {
  const centered = align === 'center';
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      className={[centered ? 'mx-auto text-center' : 'text-left', 'max-w-2xl', className ?? ''].join(' ')}
    >
      {eyebrow && (
        <motion.span
          variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
          className={`inline-flex items-center gap-3 font-heading text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-600 ${
            centered ? 'justify-center' : ''
          }`}
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-500" aria-hidden="true" />
          {eyebrow}
          {centered && <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold-500" aria-hidden="true" />}
        </motion.span>
      )}
      <motion.h2
        variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
        className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
          className="mt-4 text-base leading-relaxed text-muted"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
