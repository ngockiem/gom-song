import type { Metadata } from 'next';
import { ClassesClient } from '@/components/ClassesClient';

export const metadata: Metadata = {
  title: 'Lớp Gió — Lớp học & chương trình trải nghiệm gốm',
  description:
    'Bốn lớp gốm cuối tuần tại Lớp Gió Đà Nẵng: nặn & xoay bàn, nặn tay sáng tạo, trang trí men lam và trải nghiệm nung lò 1200°C. Đặt lịch trực tuyến.',
  openGraph: {
    title: 'Lớp Gió — Lớp học & chương trình trải nghiệm gốm',
    description:
      'Chọn lớp gốm cuối tuần phù hợp: xoay bàn, nặn tay, vẽ men lam hoặc theo dõi một mẻ nung lò thật tại Đà Nẵng.',
    images: [{ url: '/images/og-lop-gio.jpg', width: 1200, height: 630, alt: 'Lớp học tại Lớp Gió Đà Nẵng' }],
  },
};

export default function ClassesPage() {
  return <ClassesClient />;
}
