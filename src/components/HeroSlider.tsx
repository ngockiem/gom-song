'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { HERO_SLIDES } from '@/lib/data';
import { HandDrawnArrow, OchreRays, ShelfVessels } from './PotteryArt';
import { useBooking } from './BookingContext';

const HERO_ZOOM_START = 1.09;
const HERO_INTERVAL_MS = 7000;
const HERO_ZOOM_DURATION_S = 6.8;
const HERO_FADE_DURATION_S = 1.5;

export function HeroSlider() {
  const { openBooking } = useBooking();
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);

    const onChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener('change', onChange);

    if (mq.matches) {
      return () => mq.removeEventListener('change', onChange);
    }

    let timer: number | null = null;

    function start() {
      if (timer) window.clearInterval(timer);
      if (document.hidden) return;
      timer = window.setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      }, HERO_INTERVAL_MS);
    }

    start();
    document.addEventListener('visibilitychange', start);
    return () => {
      if (timer) window.clearInterval(timer);
      document.removeEventListener('visibilitychange', start);
      mq.removeEventListener('change', onChange);
    };
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-surface-container" aria-label="Giới thiệu Lớp Gió">
      <div className="relative w-full min-h-[640px] sm:min-h-[600px] md:min-h-[560px] md:h-[clamp(620px,56.25vw,900px)] flex items-end md:items-center">
        {/* Slideshow wrapper: each slide gently zooms out (1.09 -> 1.0) before cross-fading to the next */}
        <div className="absolute inset-0 overflow-hidden">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.div
                key={slide.id}
                aria-hidden={!isActive}
                className="absolute inset-0 w-full h-full will-change-[transform,opacity]"
                style={{ zIndex: isActive ? 2 : 1 }}
                initial={
                  idx === 0
                    ? { opacity: 1, scale: reduceMotion ? 1 : HERO_ZOOM_START }
                    : { opacity: 0, scale: reduceMotion ? 1 : HERO_ZOOM_START }
                }
                animate={
                  isActive
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: reduceMotion ? 1 : HERO_ZOOM_START }
                }
                transition={{
                  opacity: {
                    duration: reduceMotion ? 0 : HERO_FADE_DURATION_S,
                    ease: [0.4, 0, 0.2, 1],
                  },
                  scale: isActive
                    ? {
                        duration: reduceMotion ? 0 : HERO_ZOOM_DURATION_S,
                        ease: [0.22, 1, 0.36, 1],
                      }
                    : {
                        // Reset scale silently only after the fade-out finishes
                        delay: reduceMotion ? 0 : HERO_FADE_DURATION_S,
                        duration: 0,
                      },
                }}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    priority={idx === 0}
                    loading={idx === 0 ? undefined : 'eager'}
                    decoding="async"
                    fetchPriority={idx === 0 ? 'high' : 'low'}
                    sizes="100vw"
                    className="object-cover object-[42%_center] md:object-center"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Soft bottom cream scrim keeps the mobile copy anchored cleanly in the lower area without covering the subject */}
        <div
          className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-surface/95 via-surface/72 to-transparent md:hidden pointer-events-none z-[3]"
          aria-hidden="true"
        />

        <div className="relative z-10 w-[92%] max-w-[1440px] mx-auto px-2 sm:px-4 pt-10 pb-20 sm:pb-24 md:py-10 md:pb-28">
          <div className="max-w-2xl flex flex-col items-start gap-3 md:gap-4">
            <div className="relative inline-block">
              <h1 className="font-brush text-[34px] sm:text-[40px] md:text-[52px] leading-tight tracking-tight text-primary text-balance hero-text-shadow -rotate-3 origin-left">
                <span className="inline-block">Lớp gốm</span>
                <br />
                <span className="inline-block ml-3 md:ml-5 translate-y-0.5 rotate-1">cuối tuần</span>
              </h1>

              <OchreRays className="w-8 h-8 md:w-10 md:h-10 text-secondary absolute -top-1 -right-8 md:-right-10 animate-float-a clay-edge" />

              <svg
                className="w-44 md:w-60 h-3.5 md:h-4 text-secondary mt-1.5 ml-2 -rotate-2 clay-edge animate-float-b"
                viewBox="0 0 220 16"
                fill="none"
                aria-hidden="true"
              >
                <path d="M3 10.5C58 4 134 2.5 215 7.5C184 9.5 112 11.5 3 10.5Z" fill="currentColor" />
                <path d="M14 12.5C68 8.5 132 7 196 9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
              </svg>
            </div>

            <div className="hero-features mb-2! md:mb-10!">
              <div className="craft-icon-wrap hero-feature-badge cursor-default group">
                <svg className="feature-icon" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10.4 7.2c2.4-.4 4.8-.4 7.2 0-.6 1.8-.3 3.1.9 4.5 2 2.2 2.4 5.8 1.1 9.6-3.7.7-7.5.7-11.2 0-1.3-3.8-.9-7.4 1.1-9.6 1.2-1.4 1.5-2.7.9-4.5z" />
                  <path d="M10.4 7.2c2.4.7 4.8.7 7.2 0" />
                  <path d="M10.5 15c2.3.7 4.7.7 7 0" />
                </svg>
                <span className="font-label text-label-md">Tự tay nặn gốm</span>
              </div>

              <div className="craft-icon-wrap hero-feature-badge cursor-default group">
                <svg className="feature-icon" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6.5 21.5C6.5 13.5 13 6.8 21.5 6.5c-.3 8.5-7 15-15 15z" />
                  <path d="M6.5 21.5c4.2-4.2 8.2-8.2 12-12" />
                  <path d="M12.2 15.8c1.5.1 2.9 0 4.2-.3M9.8 18.4c1.2.1 2.2 0 3.2-.2" />
                </svg>
                <span className="font-label text-label-md">Thư giãn cuối tuần</span>
              </div>

              <div className="craft-icon-wrap hero-feature-badge cursor-default group">
                <svg className="feature-icon" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 4.5c3.2 3.4 5.2 6.6 5.2 10.1 0 3-2.3 5.2-5.2 5.2s-5.2-2.2-5.2-5.2c0-3.5 2-6.7 5.2-10.1z" />
                  <path className="icon-spark" d="M14 13.5c1.3 1.4 2 2.7 2 4 0 1.2-.9 2-2 2s-2-.8-2-2c0-1.3.7-2.6 2-4z" />
                  <path d="M7.5 23.2c4.3-.4 8.7-.4 13 0" />
                </svg>
                <span className="font-label text-label-md">Trải nghiệm lò nung thật</span>
              </div>
            </div>

            <div className="pottery-shelf-wrap relative inline-block mt-3">
              <ShelfVessels />
              <button
                type="button"
                onClick={() => openBooking()}
                className="pottery-table-btn group relative inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 md:px-7 py-3 md:py-3.5 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:scale-95"
              >
                <span>Đặt lớp ngay</span>
                <HandDrawnArrow />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Organic layered transition into the classes section */}
      <div className="relative z-10 -mt-16 md:-mt-28 -mb-px pointer-events-none select-none overflow-hidden">
        <svg className="w-full h-20 md:h-36 block brush-edge" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
          <path d="M620 138C770 118 930 134 1090 96C1220 65 1330 84 1440 108V160H620V138Z" className="fill-secondary" opacity="0.68">
            <animate attributeName="d" dur="16s" repeatCount="indefinite" values="M620 138C770 118 930 134 1090 96C1220 65 1330 84 1440 108V160H620V138Z;M620 142C780 110 940 138 1100 90C1230 58 1340 90 1440 102V160H620V142Z;M620 138C770 118 930 134 1090 96C1220 65 1330 84 1440 108V160H620V138Z" />
          </path>
          <path d="M840 146C965 118 1065 36 1215 22C1315 12 1385 38 1440 72V160H840V146Z" className="fill-primary">
            <animate attributeName="d" dur="14s" repeatCount="indefinite" values="M840 146C965 118 1065 36 1215 22C1315 12 1385 38 1440 72V160H840V146Z;M840 148C975 110 1075 44 1225 18C1325 10 1390 44 1440 64V160H840V148Z;M840 146C965 118 1065 36 1215 22C1315 12 1385 38 1440 72V160H840V146Z" />
          </path>
        </svg>
      </div>
    </section>
  );
}
