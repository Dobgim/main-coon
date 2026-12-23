import { motion, useScroll, useSpring } from 'framer-motion';

/** A thin gold bar along the top of the window that fills as you scroll. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-gold-600 via-gold-300 to-gold-500"
      style={{ scaleX }}
    />
  );
}
