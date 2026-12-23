'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS, SITE_INFO } from '@/lib/data';
import { HandDrawnArrow, ShelfVessels } from './PotteryArt';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setMobileOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-30 bg-surface/95 stoneware-surface border-b border-outline-variant/50">
      <div className="w-[92%] max-w-[1440px] mx-auto px-1 sm:px-4 py-3 md:py-3.5 flex items-center justify-between gap-2 sm:gap-3 md:gap-6">
        <Link
          href="/"
          className="flex items-center gap-2 md:gap-3 shrink-0 group"
          aria-label="Lớp Gió — về trang chủ"
        >
          <span className="inline-flex items-center gap-1.5 -rotate-2 origin-left">
            <span className="font-brush text-primary tracking-tight inline-flex items-baseline gap-1">
              <span className="inline-block text-[16px] md:text-[19px] translate-y-1">lớp</span>
              <span className="inline-block text-[25px] md:text-[31px] -translate-y-0.5 rotate-2">Gió</span>
            </span>
            <svg
              className="w-4 h-4 md:w-5 md:h-5 text-primary transition-transform duration-state-change group-hover:translate-x-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 8l7-2M4 13l9 0M4 18l7 2" />
            </svg>
          </span>
          <span className="hidden sm:inline-block h-5 w-px bg-outline-variant" aria-hidden="true" />
          <span className="hidden lg:inline-block font-label text-label-md text-on-surface-variant whitespace-nowrap">
            {SITE_INFO.tagline}
          </span>
        </Link>

        <div className="flex items-center gap-3 md:gap-[70px] shrink-0">
          <nav className="hidden md:flex items-center gap-8 translate-y-1.5" aria-label="Điều hướng chính">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change',
                    isActive
                      ? 'text-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <div className="pottery-shelf-wrap header-booking-btn relative inline-block">
              <ShelfVessels className="pointer-events-none absolute -top-5 right-3 sm:right-4 md:right-6 w-12 md:w-14 h-6 z-20 text-primary" />
              <Link
                href="/lop-hoc#dat-lop"
                className="pottery-table-btn group relative inline-flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-full bg-primary text-on-primary min-w-[112px] sm:min-w-[148px] md:min-w-[160px] px-4 sm:px-6 md:px-8 py-1.5 md:py-2 font-label text-label-sm md:text-label-md transition-colors duration-state-change ease-state-change hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:scale-95"
              >
                <span>Đặt lớp</span>
                <HandDrawnArrow className="w-3.5 h-3.5 shrink-0 transition-transform duration-state-change group-hover:translate-x-1" />
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Mở menu điều hướng"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              id="mobile-menu-btn"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant/70 bg-surface-container-low/80 text-primary shrink-0"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {mobileOpen ? (
                  <path d="M5 5l10 10M15 5L5 15" />
                ) : (
                  <path d="M3.5 6h13M3.5 10h13M3.5 14h13" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen ? (
          <motion.nav
            id="mobile-menu"
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
            className="md:hidden overflow-hidden border-t border-outline-variant/40 bg-surface-container-low/95 px-4"
            aria-label="Điều hướng di động"
          >
            <div className="py-3 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'font-label text-label-lg py-2 pl-3 transition-colors',
                      isActive
                        ? 'text-primary border-l-2 border-primary'
                        : 'text-on-surface-variant hover:text-primary'
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
