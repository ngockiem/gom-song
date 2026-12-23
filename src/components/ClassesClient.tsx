'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CLASS_FILTERS,
  FAQ_ITEMS,
  GUEST_OPTIONS,
  POTTERY_CLASSES,
  SCHEDULE_SLOTS,
  WEEKEND_SESSIONS,
  type ClassCategory,
} from '@/lib/data';
import { CustomSelect } from './CustomSelect';
import { FadeImage } from './FadeImage';
import {
  BrushUnderline,
  HandDrawnArrow,
  HandDrawnClock,
  HandDrawnUsers,
  OchreRays,
  OchreWhiskers,
  ShelfVessels,
  TabVesselIcon,
  WaveDivider,
} from './PotteryArt';
import { cn } from '@/lib/utils';

const classOptions = POTTERY_CLASSES.map((c) => ({
  value: c.title,
  label: `${c.title} · ${c.duration} · ${c.price}`,
}));

const sessionOptions = WEEKEND_SESSIONS.map((s) => ({
  value: s,
  label: s,
}));

const guestOptions = GUEST_OPTIONS.map((g) => ({
  value: g,
  label: g,
}));

export function ClassesClient() {
  const [activeFilter, setActiveFilter] = useState<ClassCategory>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inline booking state
  const [selectedClassName, setSelectedClassName] = useState(POTTERY_CLASSES[0].title);
  const [selectedSession, setSelectedSession] = useState(WEEKEND_SESSIONS[0]);
  const [selectedGuests, setSelectedGuests] = useState('2 người');
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [bookingSummary, setBookingSummary] = useState<string | null>(null);

  const visibleClasses =
    activeFilter === 'all'
      ? POTTERY_CLASSES
      : POTTERY_CLASSES.filter((c) => c.category === activeFilter);

  const currentClassObj =
    POTTERY_CLASSES.find((c) => c.title === selectedClassName) ?? POTTERY_CLASSES[0];

  function handleSelectClassForBooking(className: string) {
    setSelectedClassName(className);
    setBookingSummary(null);
    const el = document.getElementById('dat-lop');
    if (el) {
      const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, opts?: { offset?: number }) => void } }).__lenis;
      if (lenis) {
        lenis.scrollTo(el, { offset: -80 });
      } else {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function handleInlineSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBookingSummary(
      `${visitorName.trim()} (${visitorPhone.trim()}) · ${selectedClassName} · ${selectedGuests} · ${selectedSession} tại Lớp Gió Đà Nẵng.`
    );
  }

  function handleResetInline() {
    setSelectedClassName(POTTERY_CLASSES[0].title);
    setSelectedSession(WEEKEND_SESSIONS[0]);
    setSelectedGuests('2 người');
    setVisitorName('');
    setVisitorPhone('');
    setBookingSummary(null);
  }

  return (
    <>
      {/* Page Intro & Filter Bar */}
      <section id="chuong-trinh" className="relative overflow-hidden scroll-mt-20 md:scroll-mt-24">
        <div className="hidden md:block absolute -left-8 top-12 pointer-events-none select-none text-primary/[0.06]" aria-hidden="true">
          <svg className="w-28 h-32 -rotate-6" viewBox="0 0 64 72" fill="currentColor">
            <path d="M22 8c6.6-.7 13.4-.7 20 0-1 3.6 0 6.8 2.6 10 4 4.8 4.8 14.2 2.4 27-.6 3.6-1.8 11-3.2 17H20.2c-1.4-6-2.6-13.4-3.2-17-2.4-12.8-1.6-22.2 2.4-27 2.6-3.2 3.6-6.4 2.6-10z" />
          </svg>
        </div>
        <div className="hidden lg:block absolute right-14 top-4 pointer-events-none select-none text-secondary/[0.12]" aria-hidden="true">
          <svg className="w-20 h-14 rotate-6" viewBox="0 0 64 40" fill="currentColor">
            <path d="M6 10c17.3-.8 34.7-.8 52 0-1.2 13-9.8 22.8-20.8 26.8H26.8C15.8 32.8 7.2 23 6 10z" />
          </svg>
        </div>

        <div className="hidden lg:block absolute -right-4 top-10 pointer-events-none select-none" aria-hidden="true">
          <div className="animate-float-b">
            <svg className="w-24 h-28 text-primary/65 brush-edge" viewBox="0 0 110 130" fill="none">
              <path d="M88 114C76 84 62 52 36 22" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" opacity="0.82" />
              <path d="M70 76C84 68 92 54 88 40C74 44 64 58 70 76Z" fill="currentColor" opacity="0.78" />
              <path d="M56 54C40 54 26 46 20 34C34 30 48 38 56 54Z" fill="currentColor" opacity="0.74" />
              <path d="M78 96C62 98 48 92 42 80C56 76 70 82 78 96Z" fill="currentColor" opacity="0.72" />
            </svg>
          </div>
        </div>

        <div className="relative z-10 w-[92%] max-w-[1440px] mx-auto px-2 sm:px-4 pt-10 pb-8 md:pt-14 md:pb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-xl flex flex-col items-start gap-3">
              <div className="relative inline-flex flex-col items-start gap-1">
                <h1 className="font-brush font-bold text-[34px] sm:text-[40px] md:text-[56px] leading-tight tracking-tight text-primary text-balance -rotate-2 origin-left">
                  Chương trình học
                </h1>
                <OchreRays />
                <svg className="w-48 h-3.5 text-secondary -rotate-1 clay-edge" viewBox="0 0 200 14" fill="none" aria-hidden="true">
                  <path d="M3 9.5C52 3.5 124 2.5 195 7.5C166 9.5 96 10.5 3 9.5Z" fill="currentColor" />
                </svg>
              </div>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                Mỗi lớp học tại Lớp Gió được thiết kế gọn gàng trong 2–3 giờ cuối tuần để người mới bắt đầu cũng có thể tự tay tạo hình, vẽ men lam và đón sản phẩm ra lò.
              </p>
            </div>

            {/* Interactive Category Filters with ceramic vessels */}
            <div className="flex flex-wrap lg:flex-nowrap shrink-0 items-center gap-x-2.5 gap-y-7 pt-5" role="group" aria-label="Lọc chương trình học">
              {CLASS_FILTERS.map((pill) => {
                const isActive = activeFilter === pill.id;
                return (
                  <div key={pill.id} className="pottery-shelf-wrap tab-shelf-wrap relative inline-block">
                    <TabVesselIcon icon={pill.icon} />
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveFilter(pill.id)}
                      className={cn(
                        'filter-pill pottery-table-btn rounded-full px-4 py-2 font-label text-label-md transition-colors duration-state-change ease-state-change',
                        isActive
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container-low text-on-surface-variant border border-outline-variant/60 hover:border-primary hover:text-primary'
                      )}
                    >
                      <span>{pill.label}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Program Cards */}
      <section className="relative overflow-hidden pb-16 md:pb-20">
        <div className="hidden xl:block absolute -left-6 top-1/3 pointer-events-none select-none text-primary/[0.055]" aria-hidden="true">
          <svg className="w-24 h-16 -rotate-12" viewBox="0 0 64 40" fill="currentColor">
            <path d="M6 10c17.3-.8 34.7-.8 52 0-1.2 13-9.8 22.8-20.8 26.8H26.8C15.8 32.8 7.2 23 6 10z" />
          </svg>
        </div>
        <div className="hidden xl:block absolute -right-10 bottom-20 pointer-events-none select-none text-primary/[0.05]" aria-hidden="true">
          <svg className="w-36 h-40 rotate-6" viewBox="0 0 64 72" fill="currentColor">
            <path d="M22 8c6.6-.7 13.4-.7 20 0-1 3.6 0 6.8 2.6 10 4 4.8 4.8 14.2 2.4 27-.6 3.6-1.8 11-3.2 17H20.2c-1.4-6-2.6-13.4-3.2-17-2.4-12.8-1.6-22.2 2.4-27 2.6-3.2 3.6-6.4 2.6-10z" />
          </svg>
        </div>

        <div className="relative z-10 w-[92%] max-w-[1440px] mx-auto px-2 sm:px-4">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-stretch">
            <AnimatePresence mode="popLayout">
              {visibleClasses.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
                  className="program-card h-full bg-surface-container-low/55 clay-card rounded-2xl p-3.5 md:p-4 flex flex-col gap-3 md:gap-4 border border-outline-variant/40 transition-transform duration-state-change ease-state-change hover:-translate-y-1"
                >
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-surface-container">
                    <FadeImage
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(min-width: 768px) 46vw, 92vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-col gap-3 flex-1 px-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-surface-container-high/80 text-on-surface px-3 py-1 font-label text-label-sm">
                        {item.badge}
                      </span>
                      <span className="font-headline font-bold text-title-lg text-primary tabular-nums">
                        {item.price} / người
                      </span>
                    </div>

                    <h2 className="font-headline font-bold text-headline-md text-on-surface">
                      {item.title}
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {item.description}
                    </p>

                    <ul className="flex flex-col gap-1.5 font-body text-body-md text-on-surface pt-1">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-4 border-t border-outline-variant/40 flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-label text-label-sm md:text-label-md text-on-surface-variant tabular-nums">
                        <span className="inline-flex items-center gap-1.5">
                          <HandDrawnClock />
                          {item.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <HandDrawnUsers />
                          {item.capacity}
                        </span>
                      </div>

                      <div className="pottery-shelf-wrap relative inline-block">
                        <ShelfVessels className="pointer-events-none absolute -top-[21px] right-4 w-14 h-6 z-20 text-primary" />
                        <button
                          type="button"
                          onClick={() => handleSelectClassForBooking(item.title)}
                          className="pottery-table-btn group relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary text-on-primary px-4 md:px-5 py-2 md:py-2.5 font-label text-label-md md:text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95"
                        >
                          <span>Đặt lớp này</span>
                          <HandDrawnArrow />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Included in every class */}
      <section id="bao-gom" className="relative z-20 overflow-hidden scroll-mt-20 md:scroll-mt-24">
        <WaveDivider id="included-top-wave-tile" position="top" />

        <div className="bg-primary text-on-primary pt-7 pb-8 relative z-10 overflow-hidden">
          <div className="hidden lg:block absolute left-10 -bottom-4 pointer-events-none select-none text-on-primary/[0.06]" aria-hidden="true">
            <svg className="w-24 h-20 -rotate-12" viewBox="0 0 64 40" fill="currentColor">
              <path d="M6 10c17.3-.8 34.7-.8 52 0-1.2 13-9.8 22.8-20.8 26.8H26.8C15.8 32.8 7.2 23 6 10z" />
            </svg>
          </div>
          <div className="hidden lg:block absolute right-8 -top-3 pointer-events-none select-none text-on-primary/[0.06]" aria-hidden="true">
            <svg className="w-28 h-32 rotate-12" viewBox="0 0 64 72" fill="currentColor">
              <path d="M22 8c6.6-.7 13.4-.7 20 0-1 3.6 0 6.8 2.6 10 4 4.8 4.8 14.2 2.4 27-.6 3.6-1.8 11-3.2 17H20.2c-1.4-6-2.6-13.4-3.2-17-2.4-12.8-1.6-22.2 2.4-27 2.6-3.2 3.6-6.4 2.6-10z" />
            </svg>
          </div>

          <div className="relative z-10 w-[92%] max-w-[1440px] mx-auto px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
            <div className="lg:col-span-4 flex flex-col items-start">
              <h2 className="font-brush font-bold text-[30px] sm:text-[34px] md:text-[46px] text-on-primary leading-tight -rotate-2 origin-left">
                Đã bao gồm
                <br />
                <span className="inline-block ml-3 md:ml-4 translate-y-0.5 rotate-1">trong mỗi lớp</span>
              </h2>
              <svg className="w-40 h-3.5 text-secondary mt-1.5 ml-2 -rotate-1 clay-edge animate-float-b" viewBox="0 0 150 14" fill="none" aria-hidden="true">
                <path d="M2 9.5C44 3 98 2.5 147 7.5C122 9.5 64 10.5 2 9.5Z" fill="currentColor" />
              </svg>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-4 items-start">
              <div className="craft-icon-wrap flex flex-col items-center text-center gap-2.5 cursor-default">
                <svg className="w-12 h-12 text-on-primary clay-edge" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13 10.2c4.5-.5 9.1-.4 13.6.1l-1.4 4.8c3.9 3.6 5.3 8.6 3.8 15.8-5.9.7-12.3.6-18.5-.2-1.4-7.3.1-12.3 3.9-15.6l-1.4-4.9z" />
                  <path className="icon-spark" d="M14.2 21.2c3.5 1.7 8.4 1.6 11.7-.1" />
                </svg>
                <span className="font-label text-label-lg text-on-primary">Đất sét &amp; dụng cụ</span>
              </div>

              <div className="craft-icon-wrap flex flex-col items-center text-center gap-2.5 cursor-default">
                <svg className="w-12 h-12 text-on-primary clay-edge" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9.5 28.5c2.2-6.5 6.8-12.5 14.5-17.5 2.5-1.6 5-1.2 6.2.4 1.2 1.6.8 4.1-1.3 6.2-5.4 5.4-11.5 9.2-19.4 10.9z" />
                  <path className="icon-spark" d="M15 24l6-6" />
                </svg>
                <span className="font-label text-label-lg text-on-primary">Men lam &amp; màu vẽ</span>
              </div>

              <div className="craft-icon-wrap flex flex-col items-center text-center gap-2.5 cursor-default">
                <svg className="w-12 h-12 text-on-primary clay-edge" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 7c4.5 4.8 7.5 9.2 7.5 14.2 0 4.4-3.3 7.6-7.5 7.6s-7.5-3.2-7.5-7.6C12.5 16.2 15.5 11.8 20 7z" />
                  <path className="icon-spark" d="M20 19.5c1.8 1.9 2.9 3.6 2.9 5.5 0 1.6-1.3 2.9-2.9 2.9s-2.9-1.3-2.9-2.9c0-1.9 1.1-3.6 2.9-5.5z" />
                  <path d="M11 33.2c6-.5 12-.5 18 0" />
                </svg>
                <span className="font-label text-label-lg text-on-primary">Nung lò 1200°C</span>
              </div>

              <div className="craft-icon-wrap flex flex-col items-center text-center gap-2.5 cursor-default">
                <svg className="w-12 h-12 text-on-primary clay-edge" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9.2 21.1c7.2-.4 14.4-.3 21.6.1-.2 6.4-4.9 10.8-10.8 10.8-6 0-10.7-4.5-10.8-10.9z" />
                  <path className="icon-spark" d="M16 12c0-2 1.2-3 1.2-4.5M21 12c0-2 1.2-3 1.2-4.5M26 12c0-2 1.2-3 1.2-4.5" />
                </svg>
                <span className="font-label text-label-lg text-on-primary">Trà thảo mộc</span>
              </div>
            </div>
          </div>
        </div>

        <WaveDivider id="included-bottom-wave-tile" position="bottom" />
      </section>

      {/* Weekend Schedule & Animated FAQ */}
      <section id="lich-hoc" className="relative overflow-hidden scroll-mt-20 md:scroll-mt-24 pt-10 pb-12 md:pb-14">
        <div className="hidden xl:block absolute -left-8 bottom-16 pointer-events-none select-none text-primary/[0.05]" aria-hidden="true">
          <svg className="w-32 h-28 rotate-12" viewBox="0 0 64 56" fill="currentColor">
            <path d="M12 10c10-.8 20-.8 30 0 .5 12-1 24-4.5 36H16.5C13 34 11.5 22 12 10z" />
            <path d="M41.5 18c6.5-.5 10 2.5 9.5 8-.5 5-4 8-10.5 7.5" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none" />
          </svg>
        </div>
        <div className="hidden xl:block absolute right-6 top-14 pointer-events-none select-none text-secondary/[0.11]" aria-hidden="true">
          <svg className="w-16 h-16 -rotate-12" viewBox="0 0 48 48" fill="currentColor">
            <path d="M16 7c5.3-.5 10.7-.5 16 0l-.8 4c5.5 3.6 7.8 11.2 5.2 19.5-.7 2.2-1.7 4.5-2.7 6.5H14.3c-1-2-2-4.3-2.7-6.5C9 22.2 11.3 14.6 16.8 11L16 7z" />
          </svg>
        </div>

        <div className="relative z-10 w-[92%] max-w-[1440px] mx-auto px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Weekend Slots */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="inline-flex items-center gap-2.5">
              <h2 className="font-headline font-extrabold text-[26px] md:text-[32px] leading-tight tracking-tight text-primary">
                Lịch mở lớp cuối tuần
              </h2>
              <OchreWhiskers />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch">
              {SCHEDULE_SLOTS.map((slot) => (
                <div
                  key={slot.daySession}
                  className="bg-surface-container-low/65 clay-card rounded-2xl p-4 border border-outline-variant/40 flex flex-col gap-2"
                >
                  <span className="font-label text-label-sm text-primary">{slot.daySession}</span>
                  <p className="font-headline font-bold text-title-lg text-on-surface tabular-nums">
                    {slot.time}
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant">{slot.classes}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Animated FAQ Accordion */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <h2 className="font-headline font-extrabold text-[26px] md:text-[32px] leading-tight tracking-tight text-primary">
              Giải đáp nhanh
            </h2>

            <div className="flex flex-col gap-3">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className="bg-surface-container-low/65 clay-card rounded-2xl p-4 border border-outline-variant/40"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left font-headline font-bold text-title-md text-on-surface cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <svg
                        className={cn(
                          'w-4 h-4 text-primary shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
                          isOpen && 'rotate-180'
                        )}
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 8l5 5 5-5" />
                      </svg>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="font-body text-body-md text-on-surface-variant mt-2.5 text-pretty">
                            {faq.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Inline Booking Section */}
      <section id="dat-lop" className="relative overflow-hidden scroll-mt-20 md:scroll-mt-24 pt-6 pb-24 md:pb-32">
        <div className="hidden lg:block absolute left-10 top-6 pointer-events-none select-none text-secondary/[0.11]" aria-hidden="true">
          <svg className="w-16 h-12 -rotate-12" viewBox="0 0 64 40" fill="currentColor">
            <path d="M6 10c17.3-.8 34.7-.8 52 0-1.2 13-9.8 22.8-20.8 26.8H26.8C15.8 32.8 7.2 23 6 10z" />
          </svg>
        </div>
        <div className="hidden xl:block absolute -right-8 bottom-24 pointer-events-none select-none text-primary/[0.055]" aria-hidden="true">
          <svg className="w-28 h-32 rotate-6" viewBox="0 0 64 72" fill="currentColor">
            <path d="M22 8c6.6-.7 13.4-.7 20 0-1 3.6 0 6.8 2.6 10 4 4.8 4.8 14.2 2.4 27-.6 3.6-1.8 11-3.2 17H20.2c-1.4-6-2.6-13.4-3.2-17-2.4-12.8-1.6-22.2 2.4-27 2.6-3.2 3.6-6.4 2.6-10z" />
          </svg>
        </div>

        <div className="relative z-10 w-[92%] max-w-[1440px] mx-auto px-2 sm:px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex flex-col items-start gap-4">
              <div className="relative inline-flex flex-col items-start gap-1">
                <h2 className="font-brush font-bold text-[30px] sm:text-[34px] md:text-[46px] leading-tight tracking-tight text-primary -rotate-2 origin-left">
                  Đặt lịch giữ chỗ
                </h2>
                <OchreRays className="w-7 h-7 text-secondary absolute -top-1 -right-8 animate-float-a clay-edge" />
                <BrushUnderline />
              </div>

              <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                Chọn lớp học và khung giờ cuối tuần phù hợp. Xưởng sẽ giữ bàn xoay, chuẩn bị sẵn đất sét và nhắn tin xác nhận lịch hẹn của bạn tại Đà Nẵng.
              </p>

              <div className="w-full bg-surface-container-low/55 clay-card rounded-2xl p-4 border border-outline-variant/40 flex flex-col gap-2.5 mt-1">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-label text-label-sm text-on-surface-variant">Lớp đang chọn</span>
                  <span className="font-headline font-bold text-title-md text-primary tabular-nums">
                    {currentClassObj.price}
                  </span>
                </div>
                <p className="font-headline font-bold text-title-lg text-on-surface">
                  {currentClassObj.title} · {currentClassObj.duration}
                </p>
                <p className="font-body text-body-md text-on-surface-variant text-balance">
                  Đã bao gồm đất sét, men lam, nung lò 1200°C và trà thảo mộc.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-surface-container-low/55 clay-card rounded-2xl p-6 md:p-7 border border-outline-variant/40">
                {bookingSummary ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center text-center gap-3 py-6"
                  >
                    <svg className="w-12 h-12 text-primary" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="20" cy="20" r="15" />
                      <path d="M13 20.5l4.5 4.5 9.5-9.5" />
                    </svg>
                    <p className="font-headline font-bold text-headline-md text-on-surface">
                      Đã ghi nhận lịch hẹn của bạn!
                    </p>
                    <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
                      {bookingSummary}
                    </p>
                    <button
                      type="button"
                      onClick={handleResetInline}
                      className="mt-2 rounded-full border border-primary text-primary px-5 py-2 font-label text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
                    >
                      Đặt thêm lớp khác
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleInlineSubmit} className="flex flex-col gap-5">
                    <CustomSelect
                      id="inline-class-select"
                      label="Chọn lớp trải nghiệm"
                      value={selectedClassName}
                      options={classOptions}
                      onChange={setSelectedClassName}
                      surfaceClassName="bg-surface-container-lowest"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <CustomSelect
                        id="inline-session-select"
                        label="Buổi cuối tuần"
                        value={selectedSession}
                        options={sessionOptions}
                        onChange={setSelectedSession}
                        surfaceClassName="bg-surface-container-lowest"
                      />

                      <CustomSelect
                        id="inline-guests-select"
                        label="Số người tham gia"
                        value={selectedGuests}
                        options={guestOptions}
                        onChange={setSelectedGuests}
                        surfaceClassName="bg-surface-container-lowest"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="inline-visitor-name" className="font-label text-label-md text-on-surface">
                          Họ tên của bạn
                        </label>
                        <input
                          id="inline-visitor-name"
                          type="text"
                          required
                          value={visitorName}
                          onChange={(e) => setVisitorName(e.target.value)}
                          placeholder="Ví dụ: Minh Anh"
                          className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-3 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/65 focus:border-primary focus:ring-2 focus:ring-primary/25 focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="inline-visitor-phone" className="font-label text-label-md text-on-surface">
                          Số điện thoại / Zalo
                        </label>
                        <input
                          id="inline-visitor-phone"
                          type="tel"
                          required
                          value={visitorPhone}
                          onChange={(e) => setVisitorPhone(e.target.value)}
                          placeholder="Ví dụ: 0905 123 456"
                          className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-3 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/65 focus:border-primary focus:ring-2 focus:ring-primary/25 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3">
                      <span className="font-body text-body-md text-on-surface-variant">
                        Thanh toán trực tiếp tại xưởng khi đến lớp.
                      </span>

                      <div className="pottery-shelf-wrap relative inline-block mt-3 sm:mt-0 self-start sm:self-auto">
                        <ShelfVessels className="pointer-events-none absolute -top-[21px] right-4 w-14 h-6 z-20 text-primary" />
                        <button
                          type="submit"
                          className="pottery-table-btn group relative inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95"
                        >
                          <span>Xác nhận đặt lớp</span>
                          <HandDrawnArrow />
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
