# Lớp Gió — website tĩnh

[![CI](https://github.com/ngockiem/demo-lop-song/actions/workflows/pages.yml/badge.svg)](https://github.com/ngockiem/demo-lop-song)

Website mẫu giới thiệu studio gốm **Lớp Gió** (Đà Nẵng): 3 trang HTML tĩnh dùng chung Tailwind CSS,
một tệp JavaScript và một thư mục ảnh. Không framework, không backend — deploy trực tiếp lên
Cloudflare Pages hoặc GitHub Pages.

> **Lưu ý:** toàn bộ nội dung (tên studio, địa chỉ, giá lớp, giảng viên, cảm nhận học viên,
> form đặt lịch...) là **dữ liệu mẫu để demo**, không phải thông tin thật. Các nút đặt lớp chỉ
> cuộn tới form trong trang hoặc đóng modal xác nhận; không gửi dữ liệu đi đâu cả.

Repo: <https://github.com/ngockiem/demo-lop-song.git>

## Các trang

| Tệp | Nội dung |
| --- | --- |
| `index.html` | Trang chủ: hero slideshow, lớp học nổi bật, cảm nhận học viên, thư viện ảnh |
| `lop-hoc.html` | Chương trình học: bộ lọc lớp, 4 thẻ lớp, lịch mở lớp, FAQ, form đặt lịch (`#dat-lop`) |
| `ve-lop-gio.html` | Về Lớp Gió: câu chuyện, đội ngũ, lịch sử hình thành, chỉ đường |

Ba trang dùng chung header/footer/menu di động; bản desktop và mobile gộp trong một layout
responsive (breakpoint `md` = 768px). Nút **Đặt lớp** trên header của cả 3 trang dẫn về
`lop-hoc.html#dat-lop`.

## Cấu trúc

```text
.
├─ index.html, lop-hoc.html, ve-lop-gio.html   # nội dung trang
├─ assets/
│  ├─ css/site.css        # Tailwind đã biên dịch (sinh tự động, đừng sửa tay)
│  ├─ js/site.js          # toàn bộ hành vi dùng chung
│  ├─ images/             # ảnh đang dùng: hero WebP, staff WebP, OG, class-*, gallery, map
│  ├─ source/             # ảnh gốc (~28 MB) để tạo lại WebP bằng npm run images
│  ├─ NK.svg              # logo trong thanh thông báo đầu trang
│  └─ favicon.svg
├─ src/input.css          # CSS nguồn + lớp tiện ích riêng (font-brush, demo-notice, …)
├─ tailwind.config.js     # token màu / chữ / khoảng cách của design system
├─ scripts/
│  ├─ build-images.mjs    # chuyển ảnh gốc trong assets/source/ sang WebP
│  └─ build-site.mjs      # gom site ra dist/
├─ _headers               # header cache/bảo mật cho Cloudflare Pages
├─ lop-gio_design_system.md
└─ .gitignore             # bỏ node_modules/, dist/, .env*, secrets, file tạm
```

`dist/` là đầu ra deploy và **không** được commit — chỉ cần chạy `npm run build`.

## Bắt đầu

Yêu cầu: Node.js 18+ (khuyến nghị 20).

```bash
git clone https://github.com/ngockiem/demo-lop-song.git
cd demo-lop-song
npm install
npm run build      # biên dịch CSS + gom site vào dist/
```

Khi đang chỉnh sửa: chạy `npm run dev` ở một cửa sổ và mở trực tiếp tệp HTML ở thư mục gốc.
Sau khi sửa HTML nhớ chạy `npm run build` để `dist/` khớp bản mới nhất.

| Lệnh | Mục đích |
| --- | --- |
| `npm run build` | build CSS + đóng gói `dist/` |
| `npm run build:css` | chỉ biên dịch `src/input.css` → `assets/css/site.css` |
| `npm run dev` | theo dõi và tự build lại CSS khi sửa |
| `npm run images` | (tuỳ chọn) tạo lại WebP từ `assets/source/` |

## Deploy

### Cloudflare Pages

1. Import repo này trong Cloudflare Pages.
2. Build command: `npm run build` — Output directory: `dist` — `NODE_VERSION=20`.
3. `_headers` trong `dist/` áp dụng cache cho `assets/*`.

### GitHub Pages

1. Vào **Settings → Pages → Build and deployment**, chọn **GitHub Actions**.
2. Workflow có sẵn tại `.github/workflows/pages.yml`: build bằng `npm run build` rồi publish `dist/`.
3. Sau khi chạy xong, site public tại `https://ngockiem.github.io/demo-lop-song/`.

## Ghi chú biên tập

- **Màu / chữ / khoảng cách:** khai báo trong `tailwind.config.js` (token lấy từ
  `lop-gio_design_system.md`). Sửa token ở đó thay vì giá trị rải rác trong HTML.
- **Hiệu ứng & thành phần lặp:** `.font-brush`, `.stoneware-surface`, `.clay-card`, `.clay-edge`,
  `.brush-edge`, `.hero-slide`, `.hero-features`, `.pottery-table-btn`, `.demo-notice` nằm trong
  `src/input.css`.
- **Hành vi:** menu di động, modal đặt lớp, slideshow hero, bộ lọc lớp, form đặt lịch, FAQ,
  bảng chỉ đường nằm trong `assets/js/site.js`, gắn qua `onclick` trong HTML.
- **Ảnh:** ảnh đang dùng nằm trong `assets/images/`; ảnh gốc dung lượng lớn để regenerate nằm
  riêng trong `assets/source/` (**không** bị chép vào `dist/`).
- **Thanh thông báo đầu trang:** markup `.demo-notice` có mặt ở cả 3 trang; sửa nội dung thì sửa
  ở cả 3 file HTML.
- **Không dùng Tailwind CDN:** CSS đã được purge theo HTML/JS nên `site.css` chỉ chứa lớp dùng tới.

## Bảo mật / dữ liệu nhạy cảm

Repo này **không chứa** API key, token, mật khẩu, email/số điện thoại thật hay đường dẫn máy cục bộ.
Nếu sau này thêm form gửi dữ liệu hoặc khoá dịch vụ, đặt giá trị trong `.env` (đã bị `.gitignore`
loại trừ) hoặc GitHub Secrets — tuyệt đối không ghi thẳng vào HTML/JS.
