'use client';

import { useEffect, useRef, useState } from 'react';
import { TESTIMONIALS } from '@/lib/data';
import { FadeImage } from './FadeImage';

const STEP_MS = 1200;
const HOLD_MS = 3200;
const EASE = 'cubic-bezier(0.33, 0, 0.15, 1)';

export function TestimonialsCarousel() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [cardWidth, setCardWidth] = useState<number | null>(null);
  const [gapPx, setGapPx] = useState(24);
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);

  const items = [...TESTIMONIALS, ...TESTIMONIALS];

  useEffect(() => {
    function measure() {
      const viewport = viewportRef.current;
      if (!viewport) return;

      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      const isTablet = window.matchMedia('(min-width: 768px)').matches;
      const count = isDesktop ? 3 : isTablet ? 2 : 1;
      const gap = isDesktop ? 28 : isTablet ? 24 : 14;

      const available = viewport.clientWidth;
      const width = (available - gap * (count - 1)) / count;

      setGapPx(gap);
      setCardWidth(width);
    }

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceMotion.matches || paused || cardWidth === null) return;

    let timer: number | null = null;

    function start() {
      if (timer) window.clearInterval(timer);
      if (document.hidden) return;
      timer = window.setInterval(() => {
        setAnimate(true);
        setIndex((prev) => prev + 1);
      }, HOLD_MS + STEP_MS);
    }

    start();
    document.addEventListener('visibilitychange', start);
    return () => {
      if (timer) window.clearInterval(timer);
      document.removeEventListener('visibilitychange', start);
    };
  }, [paused, cardWidth]);

  function handleTransitionEnd(e: React.TransitionEvent<HTMLDivElement>) {
    if (e.propertyName !== 'transform' || index < TESTIMONIALS.length) return;
    setAnimate(false);
    setIndex(0);
  }

  const step = cardWidth ? cardWidth + gapPx : 0;

  return (
    <div
      ref={viewportRef}
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        onTransitionEnd={handleTransitionEnd}
        className="flex items-stretch will-change-transform"
        style={{
          gap: `${gapPx}px`,
          transform: cardWidth ? `translate3d(${-index * step}px, 0, 0)` : undefined,
          transition: animate ? `transform ${STEP_MS}ms ${EASE}` : 'none',
        }}
      >
        {items.map((item, idx) => (
          <article
            key={`${item.id}-${idx}`}
            aria-hidden={idx >= TESTIMONIALS.length}
            style={cardWidth ? { width: `${cardWidth}px` } : undefined}
            className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-18.67px)] shrink-0 bg-surface-container-low/65 md:bg-surface-container-low/55 clay-card rounded-2xl p-3 md:p-3.5 flex items-center gap-3.5 md:gap-4 border border-outline-variant/40 md:border-0"
          >
            <div className="relative w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-xl overflow-hidden bg-surface-container">
              <FadeImage
                src={item.image}
                alt={item.alt}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <p className="font-body text-body-md md:text-[15px] leading-relaxed text-on-surface text-pretty">
              {item.quote}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
