'use client';

/* Scroll-reveal helper.
   Renders the element you choose (via `as`) with the `.reveal` class and
   adds `.is-visible` the first time it enters the viewport - a direct React
   port of the original IntersectionObserver logic. It renders the real
   element (no extra wrapper), so layout stays identical. */
import { createElement, useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

interface RevealProps {
  as?: ElementType;
  className?: string;
  children?: ReactNode;
  // any extra props (id, role, etc.) pass straight through to the element
  [key: string]: unknown;
}

export default function Reveal({ as = 'div', className, children, ...rest }: RevealProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ref = useRef<any>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Reduced motion or no IntersectionObserver: just show it.
    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls = ['reveal', visible ? 'is-visible' : '', className].filter(Boolean).join(' ');
  return createElement(as, { ref, className: cls, ...rest }, children);
}
