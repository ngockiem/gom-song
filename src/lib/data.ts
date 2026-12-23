export type ClassCategory = 'all' | 'co-ban' | 'men' | 'nung-lo';

export interface PotteryClass {
  id: string;
  title: string;
  category: Exclude<ClassCategory, 'all'>;
  badge: string;
  price: string;
  duration: string;
  capacity: string;
  image: string;
  imageAlt: string;
  description: string;
  highlights: string[];
}

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
}

export interface Testimonial {
  id: string;
  image: string;
  alt: string;
  quote: string;
}

export interface StaffMember {
  name: string;
  role: string;
  description: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  description: string;
}

export interface ScheduleSlot {
  daySession: string;
  time: string;
  classes: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
}

export const SITE_INFO = {
  name: 'Lớp Gió',
  tagline: 'studio trải nghiệm gốm độc lập',
  addressLine1: '42 An Thượng 18',
  addressLine2: 'Ngũ Hành Sơn, Đà Nẵng',
  fullAddress: '42 An Thượng 18, Ngũ Hành Sơn, Đà Nẵng',
  hours: 'Thứ 3 – Chủ Nhật · 09:00 – 18:30',
  parkingNote: 'Có chỗ gửi xe máy trước ngõ',
  directionsTitle: 'Hướng dẫn rẽ vào ngõ',
  directionsText:
    'Từ đường Võ Nguyên Giáp rẽ vào An Thượng 18 khoảng 120m, nhìn bên tay phải thấy bảng gỗ xanh Lớp Gió.',
  mapNote: 'Cách biển Mỹ Khê 3 phút đi bộ',
  siteUrl: 'https://gom-gio.nklamweb.com',
  demoCreditUrl: 'https://nklamweb.com',
};

export const NAV_LINKS = [
  { href: '/', label: 'Trang chủ' },
  { href: '/ve-lop-gio', label: 'Về Lớp Gió' },
  { href: '/lop-hoc', label: 'Lớp học' },
] as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'main1',
    src: '/images/hero/main1.webp',
    alt: 'Tường vôi kem ngập nắng bên bàn gốm mộc, bình gốm vẽ tay và lò nung gạch truyền thống tại Lớp Gió',
  },
  {
    id: 'main2',
    src: '/images/hero/main2.webp',
    alt: 'Khu vườn xưởng gốm với lò nung gạch, kệ gốm men lam và lối đá dưới nắng',
  },
  {
    id: 'main3',
    src: '/images/hero/main3.webp',
    alt: 'Không gian xưởng gốm Lớp Gió với lò nung, kệ gốm vẽ tay và cây xanh',
  },
];

export const POTTERY_CLASSES: PotteryClass[] = [
  {
    id: 'nan-xoay-ban',
    title: 'Nặn & xoay bàn',
    category: 'co-ban',
    badge: 'Người mới · Bàn xoay',
    price: '450.000đ',
    duration: '2 giờ',
    capacity: '1–4 người',
    image: '/images/class01.webp',
    imageAlt: 'Đôi tay nghệ nhân nặn đất sét trên bàn xoay gốm',
    description:
      'Làm quen nhịp chuyển động của bàn xoay điện, kỹ thuật định tâm đất sét và kéo dáng cốc hoặc chén trà tròn đều.',
    highlights: [
      'Nhào đất, canh tâm và mở lòng trên bàn xoay',
      'Hoàn thiện 1–2 sản phẩm cốc hoặc bát nhỏ',
      'Xưởng hỗ trợ tráng men trong và nung lò hoàn chỉnh',
    ],
  },
  {
    id: 'nan-tay-sang-tao',
    title: 'Nặn tay sáng tạo',
    category: 'co-ban',
    badge: 'Mọi trình độ · Tạo hình tự do',
    price: '420.000đ',
    duration: '2 giờ',
    capacity: '1–6 người',
    image: '/images/class02.webp',
    imageAlt: 'Tạo hình bát gốm thủ công bằng tay',
    description:
      'Thực hành kỹ thuật bóp đất, cuộn dây và ghép tấm để tạo nên đĩa gốm mép lượn, khay trang sức hoặc bình hoa mộc.',
    highlights: [
      'Ba kỹ thuật nền tảng: pinch, coil và slab',
      'Tạo vân bề mặt và khắc chữ ký cá nhân',
      'Mang về 1–2 món đồ gốm hoàn thiện sau 10 ngày',
    ],
  },
  {
    id: 'trang-tri-men',
    title: 'Trang trí men',
    category: 'men',
    badge: 'Vẽ họa tiết · Phôi nung sơ',
    price: '380.000đ',
    duration: '2 giờ',
    capacity: '1–6 người',
    image: '/images/class03.webp',
    imageAlt: 'Vẽ họa tiết men lam xanh lên cốc gốm',
    description:
      'Thư giãn với cọ lông mềm và màu vẽ gốm cobalt đặc trưng của Lớp Gió trên những chiếc cốc hoặc bát phôi nung sơ.',
    highlights: [
      'Chọn sẵn 1 phôi cốc hoặc bát nung sơ tại xưởng',
      'Pha màu oxit xanh lam, màu đất vàng và vẽ nét cọ',
      'Nhúng men bóng an toàn thực phẩm và nung 1200°C',
    ],
  },
  {
    id: 'trai-nghiem-nung-lo',
    title: 'Trải nghiệm nung lò',
    category: 'nung-lo',
    badge: 'Chuyên sâu · Lò gạch',
    price: '550.000đ',
    duration: '3 giờ',
    capacity: '1–8 người',
    image: '/images/class04.webp',
    imageAlt: 'Lò nung gạch truyền thống đỏ lửa nung gốm',
    description:
      'Cùng nghệ nhân xếp bao nung, theo dõi nhiệt độ lò gạch truyền thống và tự tay khui mẻ gốm vừa ra lò ấm nóng.',
    highlights: [
      'Tìm hiểu quy trình xếp lò và biến đổi men theo nhiệt',
      'Thực hành nhúng men tro và niêm phong cửa lò',
      'Tặng kèm 1 cốc gốm nung lò chọn trực tiếp từ mẻ gốm',
    ],
  },
];

export const CLASS_FILTERS: { id: ClassCategory; label: string; icon: 'vase' | 'bowl' | 'mug' | 'jar' }[] = [
  { id: 'all', label: 'Tất cả (4)', icon: 'vase' },
  { id: 'co-ban', label: 'Tạo hình cơ bản', icon: 'bowl' },
  { id: 'men', label: 'Trang trí & men', icon: 'mug' },
  { id: 'nung-lo', label: 'Nung lò', icon: 'jar' },
];

export const WEEKEND_SESSIONS = [
  'Thứ Bảy · 09:00 – 11:00',
  'Thứ Bảy · 14:30 – 16:30',
  'Chủ Nhật · 09:00 – 11:00',
  'Chủ Nhật · 15:00 – 18:00',
];

export const GUEST_OPTIONS = [
  '1 người',
  '2 người',
  '3 người',
  '4 người',
  '5–8 người (Nhóm riêng)',
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'voice-2',
    image: '/images/client-voice02.webp',
    alt: 'Bát gốm vẽ sóng xanh của học viên',
    quote: '“Cuối tuần thật thư giãn, được tự tay làm chiếc cốc của riêng mình.”',
  },
  {
    id: 'voice-1',
    image: '/images/client-voice01.webp',
    alt: 'Cốc gốm vẽ lá xanh của học viên',
    quote: '“Không ngờ nặn gốm lại cuốn đến vậy, mình sẽ còn quay lại!”',
  },
  {
    id: 'voice-3',
    image: '/images/client-voice03.webp',
    alt: 'Cốc gốm chấm bi xanh của học viên',
    quote: '“Không gian xưởng rất thoải mái, gần gũi và nhiều cảm hứng.”',
  },
  {
    id: 'voice-4',
    image: '/images/client-voice04.webp',
    alt: 'Học viên vẽ men lam trên cốc gốm',
    quote: '“Các bạn hướng dẫn tận tình, lần đầu cầm cọ vẽ gốm mà vẫn ưng ý.”',
  },
];

export const HOME_GALLERY: GalleryItem[] = [
  {
    src: '/images/ft-gallery01.webp',
    alt: 'Kệ gỗ trưng bày gốm men lam và cây xanh tại xưởng',
  },
  {
    src: '/images/ft-gallery02.webp',
    alt: 'Bảng hiệu Lớp Gió trước hiên xưởng gốm giữa vườn cây',
  },
  {
    src: '/images/ft-gallery03.webp',
    alt: 'Những chiếc cốc gốm thủ công phơi nắng trên băng gỗ',
  },
];

export const ABOUT_GALLERY: GalleryItem[] = [
  {
    src: '/images/ft-gallery02.webp',
    alt: 'Bảng hiệu Lớp Gió trước hiên xưởng gốm',
  },
  {
    src: '/images/ft-gallery04.webp',
    alt: 'Không gian bàn xoay và cửa sổ gỗ đón nắng sáng',
  },
  {
    src: '/images/ft-gallery01.webp',
    alt: 'Kệ gỗ trưng bày cốc bát gốm mộc chờ nung',
  },
  {
    src: '/images/ft-gallery03.webp',
    alt: 'Những chiếc cốc men lam vẽ tay tại Lớp Gió',
  },
];

export const STAFF_MEMBERS: StaffMember[] = [
  {
    name: 'Lan Anh',
    role: 'Bàn xoay điện',
    description: 'Hướng dẫn định tâm, kéo dáng cốc trà và giữ nhịp tay êm cho người mới.',
  },
  {
    name: 'Minh Thư',
    role: 'Vẽ men lam',
    description: 'Pha màu oxit xanh cobalt, gợi ý họa tiết hoa cỏ nhẹ nhàng trên phôi gốm.',
  },
  {
    name: 'Khánh Linh',
    role: 'Nặn tay tự do',
    description: 'Đồng hành với các lớp tạo hình đĩa mép lượn, khay nhỏ và bình hoa mộc.',
  },
  {
    name: 'Quốc Bảo',
    role: 'Lò nung & men',
    description: 'Chăm chút từng mẻ phơi, tráng men trong và canh nhiệt lò 1200°C mỗi tuần.',
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    period: '2021 · Khởi đầu',
    title: 'Góc sân hai bàn xoay',
    description:
      'Lớp Gió bắt đầu từ niềm vui tụ tập bạn bè nặn cốc trà vào chiều Chủ Nhật, vừa làm vừa tự pha thử những mẻ men lam đầu tiên.',
  },
  {
    period: '2023 · Dựng xưởng',
    title: 'Dựng xưởng An Thượng',
    description:
      'Chúng mình dọn về khu An Thượng gần biển, dựng thêm kệ phơi gỗ mộc và lò nung 1200°C để học viên tự theo dõi trọn vẹn một mẻ gốm ra lò.',
  },
  {
    period: 'Hiện tại · Kết nối',
    title: 'Điểm hẹn gốm cuối tuần',
    description:
      'Mỗi tuần Lớp Gió đón các nhóm nhỏ 4–8 bạn đến thư giãn, tặng nhau buổi học làm gốm và giữ lại những chiếc cốc có dấu tay riêng.',
  },
];

export const SCHEDULE_SLOTS: ScheduleSlot[] = [
  {
    daySession: 'Thứ Bảy · Sáng',
    time: '09:00 – 11:00',
    classes: 'Nặn & xoay bàn · Trang trí men',
  },
  {
    daySession: 'Thứ Bảy · Chiều',
    time: '14:30 – 16:30',
    classes: 'Nặn tay sáng tạo · Nặn & xoay bàn',
  },
  {
    daySession: 'Chủ Nhật · Sáng',
    time: '09:00 – 11:00',
    classes: 'Nặn tay sáng tạo · Trang trí men',
  },
  {
    daySession: 'Chủ Nhật · Chiều',
    time: '15:00 – 18:00',
    classes: 'Trải nghiệm nung lò · Khui mẻ gốm',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Chưa từng làm gốm bao giờ có tham gia được không?',
    answer:
      'Hoàn toàn được. Nhóm học tối đa 4–8 người nên luôn có người hướng dẫn theo sát từng bước từ lúc làm quen đất đến khi hoàn thiện dáng gốm.',
  },
  {
    question: 'Bao lâu thì nhận được sản phẩm sau buổi học?',
    answer:
      'Gốm mộc cần phơi khô tự nhiên, nung sơ, tráng men và nung hoàn thiện trong khoảng 10–14 ngày. Xưởng sẽ nhắn tin khi mẻ gốm của bạn ra lò.',
  },
  {
    question: 'Có nhận đặt lớp riêng cho nhóm bạn hoặc gia đình?',
    answer:
      'Có. Bạn có thể đặt trọn khung giờ cuối tuần hoặc ngày thường cho nhóm từ 4 đến 8 người tại xưởng Đà Nẵng.',
  },
];
