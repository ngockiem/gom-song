# Lớp Gió — Studio Trải Nghiệm Gốm Độc Lập

> **Lưu ý quan trọng:** Đây là **trang web mẫu (demo)** — toàn bộ nội dung chỉ mang tính minh họa và là sản phẩm của **[NK làm web](https://nklamweb.com)**.

- **Tên miền demo:** [https://gom-gio.nklamweb.com](https://gom-gio.nklamweb.com)

---

## Tổng quan dự án

**Lớp Gió** là website giới thiệu và đặt lịch trải nghiệm studio gốm thủ công độc lập tại Đà Nẵng, được xây dựng theo phong cách **Organic Artisan Editorial** (giấy kem ấm `#F4E7D6`, xanh men lam đậm `#293F78`, điểm nhấn vàng đất `#C99B45`, sóng cọ vẽ tay và họa tiết gốm mộc).

Toàn bộ giao diện tối ưu hiển thị mượt mà trên cả Desktop và Mobile, sẵn sàng xuất tĩnh (`output: "export"`) để triển khai trực tiếp lên **GitHub Pages**.

---

## Các trang & tính năng chính

- **Trang chủ (`/`):**
  - Hero slideshow toàn màn hình với hiệu ứng **zoom out nhẹ** rồi chuyển cảnh mờ (cross-fade) mượt mà.
  - 4 thẻ lớp trải nghiệm mở nhanh **modal đặt lịch** đồng bộ dữ liệu.
  - Dải **Cách tham gia** 4 bước với nét vẽ tay và sóng cọ chuyển động.
  - Carousel **Cảm nhận học viên** trượt vô hạn không cắt mép thẻ.
  - Dải ảnh không gian xưởng gốm & Footer sóng cọ.
- **Về Lớp Gió (`/ve-lop-gio`):**
  - Câu chuyện studio, thống kê nhanh (`2021`, `4 lớp`, `1–2 món`).
  - Ảnh tập thể **"Những người bạn đứng lớp"** tối ưu WebP và giới thiệu 4 người hướng dẫn.
  - Lịch sử hình thành 3 cột mốc & dải sứ mệnh **"Lớp Gió hi vọng"**.
  - Thư viện ảnh xưởng + thẻ địa chỉ & bản đồ có panel **Xem đường đi** đóng/mở mượt.
- **Lớp học (`/lop-hoc`):**
  - **Bộ lọc danh mục** tương tác (`Tất cả (4)`, `Tạo hình cơ bản`, `Trang trí & men`, `Nung lò`) với hiệu ứng chuyển bố cục.
  - Danh sách chi tiết 4 chương trình học (học phí, thời lượng, số người, nội dung nổi bật).
  - Lịch mở lớp cuối tuần & **FAQ Accordion** mở/đóng mượt.
  - Form **Đặt lịch giữ chỗ** đồng bộ trực tiếp với thẻ tóm tắt lớp đang chọn và **custom selectbox** hiện đại.
- **Thành phần dùng chung:**
  - Thanh thông báo `.demo-notice` ở trên cùng mọi trang, gắn link **[NK làm web](https://nklamweb.com)** (`target="_blank" rel="noopener noreferrer"`).
  - Header cố định `sticky top-0` với hiệu ứng hover cọ vẽ và menu di động mượt.
  - Cuộn chuột mượt bằng **Lenis** (`prefers-reduced-motion` được tôn trọng).
  - Ảnh định dạng **WebP** tối ưu tải nhanh và hiệu ứng fade-in mượt.

---

## Công nghệ sử dụng

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Motion (`motion/react`)** — chuyển trang, modal, mobile drawer, bộ lọc, accordion, custom selectbox & Hero slider
- **Lenis** — cuộn chuột mượt
- **Lucide React** — icon UI
- **Google Fonts (`next/font/google`):** `Mali`, `Nunito`, `Be Vietnam Pro` (hỗ trợ đầy đủ dấu tiếng Việt)

---

## Chạy dự án trên máy local

Yêu cầu **Node.js 20+** (khuyến nghị Node.js 22):

```bash
# 1. Cài đặt thư viện
npm install

# 2. Chạy server phát triển tại http://localhost:3000
npm run dev

# 3. Kiểm tra TypeScript
npm run lint

# 4. Build xuất tĩnh cho GitHub Pages (tạo thư mục out/)
npm run build:gh-pages
```

---

## Triển khai GitHub Pages & cấu hình Cloudflare DNS

Dự án đã tích hợp sẵn workflow `.github/workflows/deploy.yml`, tự động build và deploy lên GitHub Pages mỗi khi đẩy code lên nhánh `main` (chỉ bật `output: "export"`, `trailingSlash: true` và custom image loader khi `GITHUB_PAGES=true`, không ảnh hưởng chế độ dev/standalone thông thường).

### 1. Bật GitHub Pages trong repository

1. Vào **Settings → Pages** trên repository GitHub.
2. Ở mục **Build and deployment → Source**, chọn **GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` có sẵn `enablement: true` ở bước `configure-pages`, tự động tạo `out/CNAME` và `out/.nojekyll`.

### 2. Cấu hình DNS trên Cloudflare

Tạo bản ghi DNS cho tên miền con `gom-gio.nklamweb.com`:

| Type | Name | Target | Proxy status |
|------|------|--------|--------------|
| `CNAME` | `gom-gio` | `<ten-github-cua-ban>.github.io` | **DNS only (tắt Proxy / mây xám)** |

> **Lưu ý:**
> - File `CNAME` và `public/CNAME` chỉ chứa tên miền thuần `gom-gio.nklamweb.com` (không có tiền tố `https://` vì GitHub Pages yêu cầu tên miền thuần để xác thực SSL).
> - Khi trỏ DNS lần đầu, hãy **tắt Proxy (DNS only)** trên Cloudflare để GitHub xác thực tên miền và cấp chứng chỉ SSL thành công.
> - Sau khi xác thực xong, quay lại **Settings → Pages**, điền `gom-gio.nklamweb.com` vào ô **Custom domain** và bật **Enforce HTTPS**.

---

## Tác giả & Bản quyền mẫu

Đây là **trang web mẫu (demo)** được phát triển bởi **[NK làm web](https://nklamweb.com)**. Nội dung studio, lịch học, hình ảnh và thông tin liên hệ trên trang đều chỉ dùng cho mục đích trình diễn giao diện.
