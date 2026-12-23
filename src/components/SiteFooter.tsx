'use client';

import Link from 'next/link';
import { SITE_INFO } from '@/lib/data';
import { HandDrawnArrow, HandDrawnPin, ShelfVessels, WaveDivider } from './PotteryArt';
import { useBooking } from './BookingContext';

export function SiteFooter({ useModalForCta = true }: { useModalForCta?: boolean }) {
  const { openBooking } = useBooking();

  return (
    <footer className="relative -mt-16 md:-mt-24 z-10 overflow-hidden">
      <WaveDivider id="footer-wave-tile" position="top" variant="footer" />

      <div className="bg-primary text-on-primary pt-8 md:pt-10 pb-10 md:pb-12 relative z-10">
        <div className="w-[92%] max-w-[1440px] mx-auto px-2 sm:px-4 grid grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          <div className="col-span-2 lg:col-span-4 flex flex-col gap-2">
            <div className="inline-flex items-center gap-1.5 -rotate-2 origin-left">
              <span className="font-brush font-bold text-on-primary inline-flex items-baseline gap-1.5">
                <span className="inline-block text-[20px] md:text-[22px] translate-y-1">lớp</span>
                <span className="inline-block text-[32px] md:text-[36px] -translate-y-0.5 rotate-2">Gió</span>
              </span>
              <svg
                className="w-5 h-5 text-on-primary"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 8.2c2.4-.7 4.8-1.4 7.1-2M4 13.1c3-.1 6 0 9 .1M4 18c2.4.6 4.7 1.3 7 2" />
              </svg>
            </div>
            <p className="font-body text-body-md text-on-primary/80">{SITE_INFO.tagline}</p>
          </div>

          <div className="col-span-1 lg:col-span-3 flex flex-col gap-2.5 lg:border-l lg:border-on-primary/20 lg:pl-6">
            <h3 className="font-label text-label-lg text-on-primary">Khám phá</h3>
            <Link href="/" className="font-body text-body-md text-on-primary/80 hover:text-on-primary transition-colors">
              Trang chủ
            </Link>
            <Link href="/lop-hoc" className="font-body text-body-md text-on-primary/80 hover:text-on-primary transition-colors">
              Lớp học
            </Link>
            <Link href="/ve-lop-gio" className="font-body text-body-md text-on-primary/80 hover:text-on-primary transition-colors">
              Về Lớp Gió
            </Link>
          </div>

          <div className="col-span-1 lg:col-span-2 flex flex-col gap-2.5">
            <h3 className="font-label text-label-lg text-on-primary">Liên hệ</h3>
            <div className="inline-flex items-start gap-1.5 font-body text-body-md text-on-primary/85">
              <HandDrawnPin />
              <span>
                {SITE_INFO.addressLine1}
                <br />
                {SITE_INFO.addressLine2}
              </span>
            </div>
          </div>

          <div className="col-span-2 lg:col-span-3 flex flex-col items-start lg:items-end gap-5">
            <div className="pottery-shelf-wrap relative inline-block mt-3">
              <ShelfVessels
                className="pointer-events-none absolute -top-[21px] right-5 w-14 h-6 z-20 text-surface"
                stripeColor="#293F78"
                stripeOpacity={0.55}
              />

              {useModalForCta ? (
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="pottery-table-btn group relative inline-flex items-center justify-center gap-2 rounded-full bg-surface text-primary px-6 md:px-7 py-2.5 md:py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary active:scale-95"
                >
                  <span>Đặt lớp ngay</span>
                  <HandDrawnArrow />
                </button>
              ) : (
                <Link
                  href="/lop-hoc#dat-lop"
                  className="pottery-table-btn group relative inline-flex items-center justify-center gap-2 rounded-full bg-surface text-primary px-7 py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary active:scale-95"
                >
                  <span>Đặt lớp ngay</span>
                  <HandDrawnArrow />
                </Link>
              )}
            </div>

            <svg
              className="w-36 h-11 text-on-primary/75"
              viewBox="0 0 150 48"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.05"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19.5 11.5c4.5-.5 9-.5 13.5 0-.8 2.8-.2 4.8 1.8 7.2 2.8 3.4 3.4 9.5 1.8 17.8-6.8 1-13.8 1-20.6 0-1.6-8.3-1-14.4 1.8-17.8 2-2.4 2.6-4.4 1.7-7.2z" />
              <path d="M57 26.8c10.2-.4 20.4-.4 30.6 0-.4 8.2-6.8 14.5-15.3 14.5-8.5 0-14.9-6.3-15.3-14.5z" />
              <path d="M111 9.5c3.2-.3 6.4-.3 9.6 0-.2 3.2.2 5.8 1.8 8.2 2.4 3.4 3.4 7.8 2.8 18.8-6.4.8-12.8.8-19.2 0-.6-11 .4-15.4 2.8-18.8 1.6-2.4 2-5 2.2-8.2z" />
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
}
