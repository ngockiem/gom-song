import Link from 'next/link';
import { HOME_GALLERY } from '@/lib/data';
import { FadeImage } from '@/components/FadeImage';
import { HeroSlider } from '@/components/HeroSlider';
import { HomeClassesGrid } from '@/components/HomeClassesGrid';
import { HandDrawnArrow, OchreWhiskers, WaveDivider } from '@/components/PotteryArt';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      {/* Các lớp trải nghiệm */}
      <section id="lop-hoc" className="relative z-10 -mt-20 md:-mt-36 pt-24 md:pt-36 overflow-hidden scroll-mt-24">
        <div
          className="absolute inset-0 -z-10 bg-surface stoneware-surface classes-wave-mask pointer-events-none"
          aria-hidden="true"
        />

        {/* Decorative hand-painted cobalt leaf sprig */}
        <div className="hidden lg:block absolute -left-4 top-36 md:top-44 pointer-events-none select-none" aria-hidden="true">
          <div className="animate-float-b">
            <svg className="w-24 h-28 text-primary/70 brush-edge" viewBox="0 0 110 130" fill="none">
              <path d="M22 114C34 84 48 52 74 22" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" opacity="0.82" />
              <path d="M40 76C26 68 18 54 22 40C36 44 46 58 40 76Z" fill="currentColor" opacity="0.78" />
              <path d="M54 54C70 54 84 46 90 34C76 30 62 38 54 54Z" fill="currentColor" opacity="0.74" />
              <path d="M32 96C48 98 62 92 68 80C54 76 40 82 32 96Z" fill="currentColor" opacity="0.72" />
              <path d="M74 22C78 14 86 10 94 10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
            </svg>
          </div>
        </div>

        <div className="relative z-10 w-[92%] max-w-[1440px] mx-auto px-2 sm:px-4 pt-2 md:pt-4 pb-14 md:pb-20">
          <div className="flex flex-wrap items-center justify-between gap-3 md:gap-4 mb-5 md:mb-7">
            <div className="inline-flex items-center gap-2.5">
              <h2 className="font-headline font-extrabold text-[22px] md:text-[34px] leading-tight tracking-tight text-primary">
                Các lớp trải nghiệm
              </h2>
              <OchreWhiskers className="w-6 h-6 md:w-7 md:h-7 text-secondary animate-float-a clay-edge" />
            </div>
            <Link
              href="/lop-hoc"
              className="group inline-flex items-center gap-1.5 font-label text-label-md md:text-label-lg text-primary hover:text-primary/80 transition-colors duration-state-change ease-state-change"
            >
              <span>Xem tất cả lớp học</span>
              <HandDrawnArrow />
            </Link>
          </div>

          <HomeClassesGrid />
        </div>
      </section>

      {/* Cách tham gia — hand-painted navy band */}
      <section id="trai-nghiem" className="relative z-20 -mt-14 md:-mt-20 overflow-hidden scroll-mt-24">
        <WaveDivider id="how-top-wave-tile" position="top" variant="heroBand" />

        <div className="bg-primary text-on-primary pt-7 pb-8 relative z-10">
          <div className="w-[92%] max-w-[1440px] mx-auto px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 md:gap-6">
            <div className="lg:col-span-3 flex flex-col items-start">
              <h2 className="font-brush text-[36px] md:text-[50px] text-on-primary leading-tight -rotate-3 origin-left">
                <span className="inline-block">Cách</span>
                <br />
                <span className="inline-block ml-3 md:ml-4 translate-y-0.5 rotate-1">tham gia</span>
              </h2>
              <svg className="w-36 h-3.5 text-secondary mt-1.5 ml-2 -rotate-2 clay-edge animate-float-b" viewBox="0 0 150 14" fill="none" aria-hidden="true">
                <path d="M2 9.5C44 3 98 2.5 147 7.5C122 9.5 64 10.5 2 9.5Z" fill="currentColor" />
              </svg>
            </div>

            <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-x-3 gap-y-5 md:gap-4 items-center">
              <div className="craft-icon-wrap flex flex-col items-center text-center gap-2.5 relative cursor-default group">
                <svg className="w-12 h-12 md:w-16 md:h-16 text-on-primary clay-edge" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7.5 11.2c.2-1.5 1.4-2.3 3-2.4 6.2-.3 12.8-.2 19.2.1 1.6.1 2.7 1.1 2.8 2.6.3 6 .2 11.8-.1 17.6-.1 1.7-1.2 2.7-2.8 2.8-6.4.3-13 .2-19.2-.1-1.7-.1-2.8-1.1-2.9-2.7-.2-5.9-.2-11.9 0-17.9z" />
                  <path d="M7.5 16.2c8.3-.4 16.7-.3 25 .1M14.2 6.2c-.1 1.7 0 3.3.1 4.9M25.8 6.3c.1 1.6 0 3.2-.1 4.8" />
                  <path className="icon-spark" d="M14.8 23.2c3.4-.3 6.9-.2 10.4.1" />
                </svg>
                <span className="font-label text-label-md md:text-label-lg text-on-primary">1. Chọn lớp</span>
                <svg className="hidden md:block w-7 h-7 text-on-primary/70 absolute -right-4 top-5 transition-transform duration-state-change group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 12.2c5-.4 10-.3 14.8 0M13.8 7.2c1.8 1.7 3.4 3.4 5 5-1.6 1.6-3.2 3.2-5 4.8" />
                </svg>
              </div>

              <div className="craft-icon-wrap flex flex-col items-center text-center gap-2.5 relative cursor-default group">
                <svg className="w-12 h-12 md:w-16 md:h-16 text-on-primary clay-edge" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9.2 10.2c5.3-.3 10.7-.2 16 .1 1.5.1 2.6 1.1 2.7 2.7.2 5.3.2 10.7 0 16-.1 1.6-1.2 2.6-2.7 2.7-5.3.3-10.7.2-16-.1-1.5-.1-2.6-1.1-2.7-2.6-.2-5.4-.2-10.8 0-16.2.1-1.5 1.2-2.5 2.7-2.6z" />
                  <path d="M12.2 17.1c3.3-.2 6.6-.1 9.8.1M12.1 22.9c2.4-.1 4.8 0 7.1.1" />
                  <path className="icon-spark" d="M23.1 26.1l8.8-8.9 2.4 2.4-8.8 8.9-3.2.8.8-3.2z" />
                </svg>
                <span className="font-label text-label-md md:text-label-lg text-on-primary">2. Đặt lịch</span>
                <svg className="hidden md:block w-7 h-7 text-on-primary/70 absolute -right-4 top-5 transition-transform duration-state-change group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 12.2c5-.4 10-.3 14.8 0M13.8 7.2c1.8 1.7 3.4 3.4 5 5-1.6 1.6-3.2 3.2-5 4.8" />
                </svg>
              </div>

              <div className="craft-icon-wrap flex flex-col items-center text-center gap-2.5 relative cursor-default group">
                <svg className="w-12 h-12 md:w-16 md:h-16 text-on-primary clay-edge" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13.2 10.2c4.5-.5 9.1-.4 13.6.1l-1.4 4.8c3.9 3.6 5.3 8.6 3.8 15.8-5.9.7-12.3.6-18.5-.2-1.4-7.3.1-12.3 3.9-15.6l-1.4-4.9z" />
                  <path className="icon-spark" d="M14.2 21.2c3.5 1.7 8.4 1.6 11.7-.1" />
                </svg>
                <span className="font-label text-label-md md:text-label-lg text-on-primary">3. Trải nghiệm tại xưởng</span>
                <svg className="hidden md:block w-7 h-7 text-on-primary/70 absolute -right-4 top-5 transition-transform duration-state-change group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 12.2c5-.4 10-.3 14.8 0M13.8 7.2c1.8 1.7 3.4 3.4 5 5-1.6 1.6-3.2 3.2-5 4.8" />
                </svg>
              </div>

              <div className="craft-icon-wrap flex flex-col items-center text-center gap-2.5 cursor-default group">
                <svg className="w-12 h-12 md:w-16 md:h-16 text-on-primary clay-edge" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9.2 21.1c7.2-.4 14.4-.3 21.6.1-.2 6.4-4.9 10.8-10.8 10.8-6 0-10.7-4.5-10.8-10.9z" />
                  <path className="icon-spark" d="M14.1 11.2l1.2 3.1 3.2 1.2-3.2 1.2-1.2 3.2-1.2-3.2-3.2-1.2 3.2-1.2 1.2-3.1z" />
                  <path className="icon-spark" d="M26 9.1l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8.8-1.9z" />
                </svg>
                <span className="font-label text-label-md md:text-label-lg text-on-primary">4. Nhận gốm của bạn</span>
              </div>
            </div>
          </div>
        </div>

        <WaveDivider id="how-bottom-wave-tile" position="bottom" variant="heroBand" />
      </section>

      {/* Cảm nhận học viên */}
      <section className="relative overflow-hidden">
        <div className="hidden lg:block absolute -left-5 bottom-6 pointer-events-none select-none" aria-hidden="true">
          <div className="animate-float-a">
            <svg className="w-28 h-24 text-primary/70 brush-edge" viewBox="0 0 130 100" fill="none">
              <path d="M8 58C26 36 46 36 62 56C78 76 96 72 116 46" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" opacity="0.82" />
              <path d="M14 76C32 56 50 56 66 74C82 90 100 84 118 62" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" opacity="0.58" />
              <circle cx="38" cy="24" r="4.5" fill="currentColor" opacity="0.68" />
              <circle cx="88" cy="28" r="3.5" fill="currentColor" opacity="0.55" />
            </svg>
          </div>
        </div>

        <div className="hidden lg:block absolute -right-6 bottom-6 w-32 h-24 pointer-events-none select-none animate-float-b" aria-hidden="true">
          <svg className="w-full h-full text-secondary/55 clay-edge" viewBox="0 0 140 100" fill="none">
            <path d="M18 68C44 42 86 24 128 32C112 52 72 74 18 68Z" fill="currentColor" />
            <path d="M34 80C66 64 98 52 126 54" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
          </svg>
        </div>

        <div className="relative z-10 w-[92%] max-w-[1440px] mx-auto px-2 sm:px-4 py-10 md:py-12">
          <div className="flex flex-wrap items-center justify-between gap-3 md:gap-4 mb-6 md:mb-8">
            <div className="inline-flex items-center gap-2.5">
              <h2 className="font-headline font-extrabold text-[22px] md:text-[34px] leading-tight tracking-tight text-primary">
                Cảm nhận học viên
              </h2>
              <OchreWhiskers className="w-6 h-6 md:w-7 md:h-7 text-secondary animate-float-a clay-edge" />
            </div>
          </div>

          <TestimonialsCarousel />
        </div>
      </section>

      {/* Studio gallery strip */}
      <section id="ve-lop-gio" className="w-full scroll-mt-24">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {HOME_GALLERY.map((photo, idx) => (
            <div
              key={photo.src}
              className={`relative w-full overflow-hidden bg-surface-container ${
                idx === 0 ? 'col-span-2 md:col-span-1 aspect-[16/9]' : 'aspect-[4/3] md:aspect-[16/9]'
              }`}
            >
              <FadeImage
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={idx === 0 ? '(min-width: 768px) 33vw, 100vw' : '(min-width: 768px) 33vw, 50vw'}
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
