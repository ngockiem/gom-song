'use client';

import { POTTERY_CLASSES } from '@/lib/data';
import { FadeImage } from './FadeImage';
import { HandDrawnArrow, HandDrawnClock, HandDrawnUsers } from './PotteryArt';
import { useBooking } from './BookingContext';

export function HomeClassesGrid() {
  const { openBooking } = useBooking();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-4 items-stretch">
      {POTTERY_CLASSES.map((item) => (
        <article
          key={item.id}
          className="h-full bg-surface-container-low/65 md:bg-surface-container-low/55 clay-card rounded-2xl p-2.5 md:p-2 border border-outline-variant/40 md:border-0 flex flex-col gap-2.5 md:gap-2 transition-transform duration-state-change ease-state-change hover:-translate-y-1"
        >
          <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-surface-container">
            <FadeImage
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="px-1 pb-0.5 flex items-center justify-between gap-2 flex-1">
            <div className="flex flex-col gap-1 min-w-0">
              <h3 className="font-headline font-bold text-title-lg text-on-surface">{item.title}</h3>
              <div className="flex items-center gap-3 font-label text-label-md text-on-surface-variant">
                <span className="inline-flex items-center gap-1">
                  <HandDrawnClock />
                  {item.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <HandDrawnUsers />
                  {item.capacity}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => openBooking(item.title)}
              aria-label={`Đặt lớp ${item.title}`}
              className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant/60 bg-surface-container-lowest/85 text-primary transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary hover:border-primary"
            >
              <HandDrawnArrow className="w-4 h-4" />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
