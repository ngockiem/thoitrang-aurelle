# AURELLE — Website Thời Trang Nữ Thiết Kế (Demo by NK làm web)

> **Lưu ý:** Đây là **trang web mẫu (demo)** — toàn bộ thương hiệu, sản phẩm, giá bán, hình ảnh minh họa và thông tin thanh toán không có thật, được thiết kế và phát triển bởi **[NK làm web](https://nklamweb.com)**.

- **Trang chủ đơn vị thiết kế:** [https://nklamweb.com](https://nklamweb.com)
- **Bản demo trực tuyến:** [https://thoitrang.nklamweb.com](https://thoitrang.nklamweb.com)

---

## Giới thiệu dự án

**AURELLE** là mẫu giao diện thương mại điện tử thời trang nữ theo phong cách editorial tối giản, tập trung vào bố cục tạp chí thanh lịch, hình ảnh sắc nét và trải nghiệm mua sắm mượt mà trên cả máy tính lẫn thiết bị di động.

### Các trang & tính năng nổi bật

- **Trang chủ (`/`)**: Hero slider nhiều chủ đề, lưới sản phẩm yêu thích chuyển ảnh chi tiết khi di chuột, lưới Bento chiến dịch, công thức phối đồ theo bộ, thanh trượt hàng mới về, lọc nhanh theo dòng sản phẩm, triết lý thương hiệu và mục hỏi đáp FAQ.
- **Danh mục sản phẩm (`/catalog`)**: Bố cục 2 cột với thanh lọc bên trái (danh mục kèm số lượng, màu sắc, chất liệu, khoảng giá), sắp xếp đa tiêu chí, chọn biến thể màu ngay trên thẻ, xem nhanh (Quick View), thêm nhanh vào giỏ và phân trang 9 thiết kế mỗi trang.
- **Chi tiết sản phẩm (`/products/[slug]`)**: Thư viện ảnh nhiều góc độ kèm phóng to (lightbox), chọn màu sắc, kích cỡ, bảng quy đổi số đo, gợi ý phối đồ đồng bộ, đánh giá khách hàng và danh sách đã xem gần đây.
- **Bộ sưu tập (`/collections`) & Gợi ý phối đồ (`/lookbook`)**: Trình bày các chương sưu tập theo mùa và các bản phối theo dịp (Công sở, Dạ tiệc, Dạo phố, Cuối tuần) kèm ngăn kéo mua trọn bộ.
- **Giỏ hàng & Thanh toán (`/cart`, `/checkout`, `/confirmation`)**: Cập nhật số lượng, lưu danh sách yêu thích, thanh toán với modal mã QR chuyển khoản minh họa, màn hình xác nhận đơn hàng, tra cứu đơn (`/order-tracking`) và quản lý tài khoản (`/login`, `/account`).

---

## Công nghệ sử dụng

- **Framework:** Next.js 16 (App Router) + Static Export cho GitHub Pages
- **Ngôn ngữ:** TypeScript
- **Giao diện & Hiệu ứng:** Tailwind CSS v4, Motion (`motion/react`), Lucide Icons
- **Phông chữ:** Cormorant Garamond, Manrope, Be Vietnam Pro

---

## Chạy dự án trên máy cá nhân

```bash
# Cài đặt thư viện phụ thuộc
npm install

# Khởi chạy môi trường phát triển (http://localhost:3000)
npm run dev

# Kiểm tra lint và build xuất tĩnh cho GitHub Pages (thư mục out/)
npm run lint
npm run build:gh-pages
```

---

## Triển khai GitHub Pages & Tên miền riêng

Dự án được cấu hình tự động xuất tĩnh và triển khai qua GitHub Actions (`.github/workflows/deploy.yml`) khi đẩy mã nguồn lên nhánh `main`:

1. Trong phần cài đặt repository **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
2. File `CNAME` khai báo tên miền `thoitrang.nklamweb.com` (chỉ ghi tên miền thuần, không kèm `https://` theo quy chuẩn GitHub Pages).
3. Trên Cloudflare DNS, trỏ bản ghi `CNAME` cho `thoitrang` về `<username>.github.io` ở chế độ **DNS only (tắt Proxy)** để GitHub xác thực tên miền và cấp chứng chỉ SSL, sau đó bật **Enforce HTTPS** trong GitHub Pages.

---

Sản phẩm demo của **[NK làm web](https://nklamweb.com)** — Thiết kế website chuyên nghiệp, chuẩn SEO & trải nghiệm di động.
