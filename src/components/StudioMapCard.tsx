'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_INFO } from '@/lib/data';
import { FadeImage } from './FadeImage';
import { HandDrawnArrow, HandDrawnPin, ShelfVessels } from './PotteryArt';

export function StudioMapCard() {
  const [showDirections, setShowDirections] = useState(false);

  return (
    <div className="lg:col-span-5 bg-surface-container-low/60 clay-card rounded-2xl p-5 border border-outline-variant/40 flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-start gap-2.5">
          <HandDrawnPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="flex flex-col gap-0.5">
            <span className="font-headline font-bold text-title-md text-on-surface">
              {SITE_INFO.fullAddress}
            </span>
            <span className="font-body text-body-md text-on-surface-variant">{SITE_INFO.hours}</span>
          </div>
        </div>
      </div>

      <div className="relative w-full flex-1 min-h-[260px] rounded-xl overflow-hidden border border-outline-variant/50 bg-surface-container group">
        <FadeImage
          src="/images/map.webp"
          alt="Bản đồ vị trí xưởng gốm Lớp Gió tại 42 An Thượng 18, Ngũ Hành Sơn, Đà Nẵng"
          fill
          sizes="(min-width: 1024px) 38vw, 92vw"
          className="object-cover transition-transform duration-surface-enter group-hover:scale-[1.02]"
        />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-xl bg-surface-container-lowest/95 border border-outline-variant/60 px-3.5 py-2.5 shadow-sm">
          <div className="flex flex-col min-w-0">
            <span className="font-headline font-bold text-label-lg text-primary">Xưởng gốm Lớp Gió</span>
            <span className="font-body text-label-sm text-on-surface-variant">{SITE_INFO.mapNote}</span>
          </div>
          <button
            type="button"
            aria-expanded={showDirections}
            aria-controls="directions-panel"
            onClick={() => setShowDirections((prev) => !prev)}
            className="shrink-0 inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-on-primary px-3 py-1.5 font-label text-label-sm transition-colors duration-state-change"
          >
            <span>{showDirections ? 'Ẩn chỉ đường' : 'Xem đường đi'}</span>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {showDirections ? (
          <motion.div
            id="directions-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
            className="overflow-hidden"
          >
            <div className="rounded-xl bg-surface-container-lowest/90 border border-outline-variant/50 p-3.5 flex flex-col gap-1">
              <span className="font-headline font-bold text-label-lg text-primary">
                {SITE_INFO.directionsTitle}
              </span>
              <p className="font-body text-body-md text-on-surface-variant">{SITE_INFO.directionsText}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <span className="font-label text-label-md text-on-surface-variant">{SITE_INFO.parkingNote}</span>
        <div className="pottery-shelf-wrap relative inline-block mt-2">
          <ShelfVessels className="pointer-events-none absolute -top-[21px] right-4 w-14 h-6 z-20 text-primary" />
          <Link
            href="/lop-hoc#dat-lop"
            className="pottery-table-btn group relative inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95"
          >
            <span>Đặt lớp ngay</span>
            <HandDrawnArrow />
          </Link>
        </div>
      </div>
    </div>
  );
}
