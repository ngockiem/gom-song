import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro, Mali, Nunito } from 'next/font/google';
import './globals.css';
import { BookingProvider } from '@/components/BookingContext';
import { DemoNotice } from '@/components/DemoNotice';
import { PageTransition } from '@/components/PageTransition';
import { SvgFiltersAndGrain } from '@/components/PotteryArt';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { SmoothScroll } from '@/components/SmoothScroll';
import { SITE_INFO } from '@/lib/data';

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-be-vietnam-pro',
  display: 'swap',
});

const mali = Mali({
  subsets: ['latin', 'vietnamese'],
  weight: ['600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-mali',
  display: 'swap',
});

const nunito = Nunito({
  subsets: ['latin', 'vietnamese'],
  weight: ['700', '800'],
  variable: '--font-nunito',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#F4E7D6',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.siteUrl),
  title: 'Lớp Gió — Studio Trải Nghiệm Gốm Độc Lập tại Đà Nẵng',
  description:
    'Lớp Gió là studio gốm thủ công độc lập ở Đà Nẵng. Đặt lớp nặn gốm, xoay bàn, vẽ men lam và trải nghiệm lò nung thật vào cuối tuần.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: 'Lớp Gió',
    title: 'Lớp Gió — Studio Trải Nghiệm Gốm Độc Lập tại Đà Nẵng',
    description:
      'Tự tay nặn gốm, thư giãn cuối tuần và trải nghiệm lò nung thật tại xưởng Lớp Gió, Đà Nẵng.',
    images: [{ url: '/images/og-lop-gio.jpg', width: 1200, height: 630, alt: 'Lớp Gió — Studio Trải Nghiệm Gốm Độc Lập' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lớp Gió — Studio Trải Nghiệm Gốm Độc Lập tại Đà Nẵng',
    description:
      'Tự tay nặn gốm, thư giãn cuối tuần và trải nghiệm lò nung thật tại xưởng Lớp Gió, Đà Nẵng.',
    images: ['/images/og-lop-gio.jpg'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${mali.variable} ${nunito.variable}`}
    >
      <body className="bg-surface text-on-surface stoneware-surface antialiased selection:bg-primary selection:text-on-primary relative overflow-x-clip">
        <SmoothScroll />
        <SvgFiltersAndGrain />
        <BookingProvider>
          <div className="min-h-screen flex flex-col overflow-x-clip">
            <DemoNotice />
            <SiteHeader />
            <main id="top" className="flex-1 flex flex-col">
              <PageTransition>{children}</PageTransition>
            </main>
            <SiteFooter />
          </div>
        </BookingProvider>
      </body>
    </html>
  );
}
