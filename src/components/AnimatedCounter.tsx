import { useEffect, useRef, useState } from 'react';
import { formatCounterValue } from '../utils/siteLogic';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

export function AnimatedCounter({
  target,
  suffix = '',
  durationMs = 1500,
  className = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !startedRef.current) {
          startedRef.current = true;
          observer.disconnect();
          const start = performance.now();

          const tick = (now: number) => {
            const elapsed = now - start;
            const next = Math.min(1, elapsed / durationMs);
            setProgress(next);
            if (next < 1) {
              rafId = requestAnimationFrame(tick);
            }
          };
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [durationMs]);

  const finalText = formatCounterValue(target, 1, suffix);

  return (
    <span ref={ref} aria-label={finalText} className={`tabular-nums ${className}`}>
      {formatCounterValue(target, progress, suffix)}
    </span>
  );
}
