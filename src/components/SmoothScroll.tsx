'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceMotion.matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      anchors: {
        offset: -80,
      },
    });

    // Pause Lenis whenever body is locked (e.g. booking modal open)
    const observer = new MutationObserver(() => {
      if (document.body.classList.contains('overflow-hidden')) {
        lenis.stop();
      } else {
        lenis.start();
      }
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    // Expose gently for hash navigation on route change
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    return () => {
      observer.disconnect();
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (!lenis) return;

    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target instanceof HTMLElement) {
        requestAnimationFrame(() => {
          lenis.scrollTo(target, { offset: -80, immediate: false });
        });
        return;
      }
    }

    lenis.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
