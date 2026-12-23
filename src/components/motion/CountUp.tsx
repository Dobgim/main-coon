import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

interface Props {
  /** Display value such as "500+", "14" or "100%". The number part counts up. */
  value: string;
  duration?: number;
  className?: string;
}

/** Counts a stat up from zero the first time it scrolls into view. */
export default function CountUp({ value, duration = 1.6, className }: Props) {
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const target = match ? parseFloat(match[2]) : 0;
  const [shown, setShown] = useState(match ? 0 : target);

  useEffect(() => {
    if (!match || !inView) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setShown(target);
      return;
    }
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target, duration]);

  if (!match) return <span className={className}>{value}</span>;
  return (
    <span ref={ref} className={className}>
      {match[1]}
      {shown}
      {match[3]}
    </span>
  );
}
