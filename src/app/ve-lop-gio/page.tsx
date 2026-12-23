import type { Metadata } from 'next';
import { ABOUT_GALLERY, STAFF_MEMBERS, TIMELINE_ITEMS } from '@/lib/data';
import { FadeImage } from '@/components/FadeImage';
import { BrushUnderline, OchreRays, OchreWhiskers, WaveDivider } from '@/components/PotteryArt';
import { StudioMapCard } from '@/components/StudioMapCard';

export const metadata: Metadata = {
  title: 'Lớp Gió — Về studio gốm độc lập tại Đà Nẵng',
  description:
    'Câu chuyện của Lớp Gió: từ góc sân hai bàn xoay đến xưởng gốm An Thượng, đội ngũ hướng dẫn và địa chỉ ghé thăm tại Đà Nẵng.',
  openGraph: {
    title: 'Lớp Gió — Về studio gốm độc lập tại Đà Nẵng',
    description:
      'Gặp đội ngũ đứng lớp, đọc câu chuyện hình thành và tìm đường đến xưởng gốm Lớp Gió ở An Thượng, Đà Nẵng.',
    images: [{ url: '/images/og-lop-gio.jpg', width: 1200, height: 630, alt: 'Lớp Gió — Studio gốm Đà Nẵng' }],
  },
};

export default function AboutPage() {
  return (
    <>
      {/* 1. Page Intro & Story Hero */}
      <section id="gioi-thieu" className="relative overflow-hidden scroll-mt-20 md:scroll-mt-24 pt-10 pb-10 md:pt-14 md:pb-12">
        <div className="hidden md:block absolute -left-8 top-12 pointer-events-none select-none text-primary/[0.06]" aria-hidden="true">
          <svg className="w-28 h-32 -rotate-6" viewBox="0 0 64 72" fill="currentColor">
            <path d="M22 8c6.6-.7 13.4-.7 20 0-1 3.6 0 6.8 2.6 10 4 4.8 4.8 14.2 2.4 27-.6 3.6-1.8 11-3.2 17H20.2c-1.4-6-2.6-13.4-3.2-17-2.4-12.8-1.6-22.2 2.4-27 2.6-3.2 3.6-6.4 2.6-10z" />
          </svg>
        </div>
        <div className="hidden lg:block absolute right-12 top-6 pointer-events-none select-none text-secondary/[0.12]" aria-hidden="true">
          <svg className="w-20 h-14 rotate-6" viewBox="0 0 64 40" fill="currentColor">
            <path d="M6 10c17.3-.8 34.7-.8 52 0-1.2 13-9.8 22.8-20.8 26.8H26.8C15.8 32.8 7.2 23 6 10z" />
          </svg>
        </div>

        <div className="hidden lg:block absolute -right-4 top-12 pointer-events-none select-none" aria-hidden="true">
          <div className="animate-float-b">
            <svg className="w-24 h-28 text-primary/65 brush-edge" viewBox="0 0 110 130" fill="none">
              <path d="M88 114C76 84 62 52 36 22" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" opacity="0.82" />
              <path d="M70 76C84 68 92 54 88 40C74 44 64 58 70 76Z" fill="currentColor" opacity="0.78" />
              <path d="M56 54C40 54 26 46 20 34C34 30 48 38 56 54Z" fill="currentColor" opacity="0.74" />
              <path d="M78 96C62 98 48 92 42 80C56 76 70 82 78 96Z" fill="currentColor" opacity="0.72" />
            </svg>
          </div>
        </div>

        <div className="relative z-10 w-[92%] max-w-[1440px] mx-auto px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 flex flex-col items-start gap-3">
            <div className="relative inline-flex flex-col items-start gap-1">
              <h1 className="font-brush font-bold text-[34px] sm:text-[40px] md:text-[56px] leading-tight tracking-tight text-primary text-balance -rotate-2 origin-left">
                Về Lớp Gió
              </h1>
              <OchreRays />
              <BrushUnderline />
            </div>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Lớp Gió là một studio gốm thủ công độc lập nép mình trong con hẻm nhiều nắng gió ở Đà Nẵng. Chúng mình mở ra không gian nhỏ này để bất kỳ ai cũng có thể gác lại nhịp vội thường ngày, tự tay nhào đất, vẽ men lam và mang về một món gốm mộc có hơi ấm của riêng mình.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-3 items-stretch">
            <div className="bg-surface-container-low/65 clay-card rounded-2xl p-3 md:p-4 border border-outline-variant/40 flex flex-col justify-between gap-1">
              <span className="font-headline font-bold text-title-lg md:text-headline-md text-primary tabular-nums">2021</span>
              <span className="font-label text-label-sm text-on-surface-variant">Năm mở xưởng</span>
            </div>
            <div className="bg-surface-container-low/65 clay-card rounded-2xl p-3 md:p-4 border border-outline-variant/40 flex flex-col justify-between gap-1">
              <span className="font-headline font-bold text-title-lg md:text-headline-md text-primary tabular-nums">4 lớp</span>
              <span className="font-label text-label-sm text-on-surface-variant">Lớp cuối tuần</span>
            </div>
            <div className="bg-surface-container-low/65 clay-card rounded-2xl p-3 md:p-4 border border-outline-variant/40 flex flex-col justify-between gap-1">
              <span className="font-headline font-bold text-title-lg md:text-headline-md text-primary tabular-nums">1–2 món</span>
              <span className="font-label text-label-sm text-on-surface-variant">Gốm mang về</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Team Photo & Staff Introduction */}
      <section id="doi-ngu" className="relative overflow-hidden scroll-mt-20 md:scroll-mt-24 pb-14 md:pb-16">
        <div className="relative z-10 w-[92%] max-w-[1440px] mx-auto px-2 sm:px-4 flex flex-col gap-6">
          <div className="bg-surface-container-low/60 clay-card rounded-2xl p-4 md:p-5 border border-outline-variant/45 flex flex-col gap-5">
            <div className="relative aspect-[16/10] md:aspect-[16/9] w-full rounded-xl overflow-hidden bg-surface-container">
              <FadeImage
                src="/images/staff.webp"
                alt="Những người bạn đứng lớp và khách trải nghiệm tươi cười trước xưởng gốm Lớp Gió"
                fill
                priority
                sizes="(min-width: 1440px) 1330px, 92vw"
                className="object-cover object-[center_32%]"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start px-1 pb-1">
              <div className="lg:col-span-5 flex flex-col gap-2">
                <h2 className="font-headline font-extrabold text-headline-lg text-primary">
                  Những người bạn đứng lớp
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Đội ngũ Lớp Gió phần lớn là các bạn trẻ yêu đất và vẽ tay tại Đà Nẵng. Mỗi buổi học đều có người đồng hành sát bên để bạn yên tâm thử nghiệm, kể cả khi đây là lần đầu tiên bạn chạm vào bàn xoay.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch">
                {STAFF_MEMBERS.map((member) => (
                  <div
                    key={member.name}
                    className="h-full rounded-xl bg-surface-container-lowest/85 border border-outline-variant/40 p-3.5 flex flex-col gap-1"
                  >
                    <span className="font-headline font-bold text-title-md text-on-surface">
                      {member.name} · {member.role}
                    </span>
                    <span className="font-body text-body-md text-on-surface-variant">{member.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. History / Formation Timeline */}
      <section id="lich-su" className="relative overflow-hidden scroll-mt-20 md:scroll-mt-24 pb-14 md:pb-16">
        <div className="hidden xl:block absolute -left-8 bottom-8 pointer-events-none select-none text-primary/[0.05]" aria-hidden="true">
          <svg className="w-32 h-28 rotate-12" viewBox="0 0 64 56" fill="currentColor">
            <path d="M12 10c10-.8 20-.8 30 0 .5 12-1 24-4.5 36H16.5C13 34 11.5 22 12 10z" />
            <path d="M41.5 18c6.5-.5 10 2.5 9.5 8-.5 5-4 8-10.5 7.5" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none" />
          </svg>
        </div>

        <div className="relative z-10 w-[92%] max-w-[1440px] mx-auto px-2 sm:px-4 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="inline-flex items-center gap-2.5">
              <h2 className="font-headline font-extrabold text-headline-lg text-primary">
                Lịch sử hình thành
              </h2>
              <OchreWhiskers />
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
              Từ hai chiếc bàn xoay cũ sau hiên nhà đến một xưởng gốm mở cửa đón khách mỗi cuối tuần.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {TIMELINE_ITEMS.map((item) => (
              <article
                key={item.period}
                className="h-full bg-surface-container-low/65 clay-card rounded-2xl p-5 border border-outline-variant/40 flex flex-col gap-2.5"
              >
                <span className="inline-flex self-start items-center rounded-full bg-surface-container-high/80 text-on-surface px-3 py-1 font-label text-label-sm tabular-nums">
                  {item.period}
                </span>
                <h3 className="font-headline font-bold text-headline-md text-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Aspirations / Mission (Organic Deep Navy Wave Band) */}
      <section id="mong-muon" className="relative z-20 overflow-hidden scroll-mt-20 md:scroll-mt-24">
        <WaveDivider id="about-top-wave-tile" position="top" />

        <div className="bg-primary text-on-primary pt-8 pb-9 relative z-10 overflow-hidden">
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

          <div className="relative z-10 w-[92%] max-w-[1440px] mx-auto px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            <div className="lg:col-span-4 flex flex-col items-start">
              <h2 className="font-brush font-bold text-[30px] sm:text-[34px] md:text-[46px] text-on-primary leading-tight -rotate-2 origin-left">
                Lớp Gió
                <br />
                hi vọng
              </h2>
              <svg className="w-40 h-3.5 text-secondary mt-1.5 ml-2 -rotate-1 clay-edge animate-float-b" viewBox="0 0 150 14" fill="none" aria-hidden="true">
                <path d="M2 9.5C44 3 98 2.5 147 7.5C122 9.5 64 10.5 2 9.5Z" fill="currentColor" />
              </svg>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              <div className="craft-icon-wrap flex flex-col items-start gap-2.5 cursor-default">
                <svg className="w-11 h-11 text-on-primary clay-edge" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9.2 21.1c7.2-.4 14.4-.3 21.6.1-.2 6.4-4.9 10.8-10.8 10.8-6 0-10.7-4.5-10.8-10.9z" />
                  <path className="icon-spark" d="M16 12c0-2 1.2-3 1.2-4.5M21 12c0-2 1.2-3 1.2-4.5M26 12c0-2 1.2-3 1.2-4.5" />
                </svg>
                <h3 className="font-headline font-bold text-title-lg text-on-primary">Chữa lành &amp; thư giãn</h3>
                <p className="font-body text-body-md text-on-primary/80 text-pretty">
                  Chạm tay vào đất mát để tâm trí dịu lại, tạm rời màn hình và tìm thấy sự bình yên nhẹ nhàng cuối tuần.
                </p>
              </div>

              <div className="craft-icon-wrap flex flex-col items-start gap-2.5 cursor-default">
                <svg className="w-11 h-11 text-on-primary clay-edge" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13 10.2c4.5-.5 9.1-.4 13.6.1l-1.4 4.8c3.9 3.6 5.3 8.6 3.8 15.8-5.9.7-12.3.6-18.5-.2-1.4-7.3.1-12.3 3.9-15.6l-1.4-4.9z" />
                  <path className="icon-spark" d="M14.2 21.2c3.5 1.7 8.4 1.6 11.7-.1" />
                </svg>
                <h3 className="font-headline font-bold text-title-lg text-on-primary">Làm gốm thủ công</h3>
                <p className="font-body text-body-md text-on-primary/80 text-pretty">
                  Tự tay nhào đất, xoay bàn và vẽ từng nét cọ mộc mạc để tạo ra món đồ mang dấu ấn riêng của bạn.
                </p>
              </div>

              <div className="craft-icon-wrap flex flex-col items-start gap-2.5 cursor-default">
                <svg className="w-11 h-11 text-on-primary clay-edge" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9.5 28.5c2.2-6.5 6.8-12.5 14.5-17.5 2.5-1.6 5-1.2 6.2.4 1.2 1.6.8 4.1-1.3 6.2-5.4 5.4-11.5 9.2-19.4 10.9z" />
                  <path className="icon-spark" d="M15 24l6-6" />
                </svg>
                <h3 className="font-headline font-bold text-title-lg text-on-primary">Gìn giữ nghề gốm</h3>
                <p className="font-body text-body-md text-on-primary/80 text-pretty">
                  Gìn giữ nét đẹp nặn tay, vẽ men lam và nung lò thủ công để nghề gốm mộc vẫn sống gần gũi mỗi ngày.
                </p>
              </div>
            </div>
          </div>
        </div>

        <WaveDivider id="about-bottom-wave-tile" position="bottom" />
      </section>

      {/* 5. Studio Gallery (Left) & Local Map Visual (Right) */}
      <section id="vi-tri" className="relative overflow-hidden scroll-mt-20 md:scroll-mt-24 pt-10 pb-24 md:pb-32">
        <div className="hidden lg:block absolute left-10 top-8 pointer-events-none select-none text-secondary/[0.11]" aria-hidden="true">
          <svg className="w-16 h-12 -rotate-12" viewBox="0 0 64 40" fill="currentColor">
            <path d="M6 10c17.3-.8 34.7-.8 52 0-1.2 13-9.8 22.8-20.8 26.8H26.8C15.8 32.8 7.2 23 6 10z" />
          </svg>
        </div>
        <div className="hidden xl:block absolute -right-8 bottom-20 pointer-events-none select-none text-primary/[0.055]" aria-hidden="true">
          <svg className="w-28 h-32 rotate-6" viewBox="0 0 64 72" fill="currentColor">
            <path d="M22 8c6.6-.7 13.4-.7 20 0-1 3.6 0 6.8 2.6 10 4 4.8 4.8 14.2 2.4 27-.6 3.6-1.8 11-3.2 17H20.2c-1.4-6-2.6-13.4-3.2-17-2.4-12.8-1.6-22.2 2.4-27 2.6-3.2 3.6-6.4 2.6-10z" />
          </svg>
        </div>

        <div className="relative z-10 w-[92%] max-w-[1440px] mx-auto px-2 sm:px-4 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="relative inline-flex flex-col items-start gap-1">
              <h2 className="font-brush font-bold text-[30px] sm:text-[34px] md:text-[46px] leading-tight tracking-tight text-primary -rotate-2 origin-left">
                Ghé xưởng Lớp Gió
              </h2>
              <BrushUnderline />
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
              Xưởng nằm trong con ngõ yên tĩnh khu An Thượng, cách biển Mỹ Khê vài phút đi bộ.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 grid grid-cols-2 gap-4 items-stretch">
              {ABOUT_GALLERY.map((photo) => (
                <div
                  key={photo.src}
                  className="bg-surface-container-low/55 clay-card rounded-2xl p-2.5 border border-outline-variant/40"
                >
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-surface-container">
                    <FadeImage
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1024px) 28vw, 46vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>

            <StudioMapCard />
          </div>
        </div>
      </section>
    </>
  );
}
