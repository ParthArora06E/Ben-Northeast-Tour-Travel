'use client';

import React, { useEffect } from 'react';

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const isSmallScreen = window.innerWidth < 768;

    // Never load or run Lenis on touch/mobile phones (<768px) or reduced-motion
    if (prefersReduced || isTouchDevice || isSmallScreen) return;

    let rafId = 0;
    let cancelled = false;
    let instance: { raf: (t: number) => void; destroy: () => void } | null = null;

    const timer = window.setTimeout(() => {
      import('lenis').then(({ default: Lenis }) => {
        if (cancelled) return;
        instance = new Lenis({
          duration: 1.0,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });

        const raf = (time: number) => {
          instance?.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
      });
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cancelAnimationFrame(rafId);
      instance?.destroy();
    };
  }, []);

  return <>{children}</>;
}
