# AURELLE — Hướng Dẫn Gắn Ảnh Tĩnh (3x Retina) & Liên Kết Giữa Các Trang

Tài liệu này mô tả đầy đủ:
1. **Cấu trúc thư mục ảnh chuẩn 3x Retina** (`images/static/` và `images/products/`) với tên tiếng Anh chuẩn `snake_case`.
2. **Bảng ánh xạ chi tiết từng ảnh vào từng trang & từng vị trí** (kèm kích thước pixel và tỷ lệ khung hình).
3. **Sơ đồ & quy tắc liên kết giữa tất cả 11 trang web + 1 Email** (bao gồm cả tham số URL `?product=<slug>` và neo `#anchor`).

---

## 1. Cấu Trúc Thư Mục Tài Nguyên Ảnh (3x Retina)

Toàn bộ ảnh đang sử dụng trên web được chia thành **2 thư mục chuẩn hóa**:

| Thư mục | Số lượng | Mục đích | Kích thước 3x Retina |
| :--- | :---: | :--- | :--- |
| `images/static/` | **43 ảnh** | Ảnh tĩnh biên tập: Hero banner, banner 16:4 theo dịp, bộ sưu tập, danh mục, lookbook người mẫu, trang đăng nhập, tạp chí. | • Banner rộng (`16:9` / `16:4`): **`3840 × 2144` px**<br>• Khung ngang (`4:3`): **`2400 × 1792` px**<br>• Khung vuông (`1:1`): **`2400 × 2400` px**<br>• Khung dọc (`3:4`): **`1800 × 2400` px** |
| `images/products/` | **49 ảnh** | Ảnh sản phẩm: 12 ảnh bìa (`*_cover.jpg`), 12 ảnh chính diện (`*_front.jpg`), 12 ảnh cận cảnh (`*_detail.jpg`), 13 ảnh biến thể màu. | • Chuẩn dọc (`3:4`): **`1800 × 2400` px** |

> **Lưu ý khi export / triển khai:**
> - Từ các trang trong `screens/<ten-trang>/*.html`, đường dẫn tương đối tới ảnh luôn là `../../images/static/<ten_file>.jpg` hoặc `../../images/products/<ten_file>.jpg`.
> - Từ email trong `html/AurelleOrderConfirmationEmail.html`, đường dẫn tương đối là `../images/static/<ten_file>.jpg` hoặc `../images/products/<ten_file>.jpg` (khi gửi email thực tế qua SMTP cần đổi sang URL tuyệt đối `https://...`).
> - Danh sách chi tiết 49 ảnh sản phẩm và thông số từng SKU xem tại tài liệu **`docs/AURELLE_PRODUCT_CATALOG.md`**.

---

## 2. Danh Sách 43 Ảnh Tĩnh Trong `images/static/` & Vị Trí Gắn

### 2.1. Trang Chủ — `AurelleHomepageDesktop.html`

| Vị trí trên trang | Tên file trong `images/static/` | Kích thước | Tỷ lệ |
| :--- | :--- | :---: | :---: |
| Hero Slide 01 (Chủ đạo) | `home_hero_slide_1.jpg` | `3840 × 2144` | `16:9` |
| Hero Slide 02 | `home_hero_slide_2.jpg` | `3840 × 2144` | `16:9` |
| Hero Slide 03 | `home_hero_slide_3.jpg` | `3840 × 2144` | `16:9` |
| Danh mục: Áo Khoác | `category_outerwear.jpg` | `1800 × 2400` | `3:4` |
| Danh mục: Công Sở | `category_workwear.jpg` | `1800 × 2400` | `3:4` |
| Danh mục: Đầm & Váy | `category_dresses.jpg` | `1800 × 2400` | `3:4` |
| Bento Trái (Chiến dịch lớn) | `editorial_bento_campaign.jpg` | `1800 × 2400` | `3:4` |
| Bento Phải Trên (Chi tiết túi) | `editorial_bento_bag_detail.jpg` | `2400 × 2400` | `1:1` |
| Bento Phải Dưới (Full Look) | `editorial_bento_full_look.jpg` | `1800 × 2400` | `3:4` |
| Banner Chiến Dịch Giữa Trang | `editorial_campaign_banner.jpg` | `3840 × 2144` | `16:9` |
| Bộ Sưu Tập 01 (Vẻ Đẹp Vượt Thời Gian) | `collection_timeless_heritage.jpg` | `2400 × 1792` | `4:3` |
| Bộ Sưu Tập 02 (Nhịp Sống Đô Thị) | `collection_city_tailoring.jpg` | `3840 × 2144` | `16:9` |
| Bộ Sưu Tập 03 (Đường Nét Mềm Mại) | `collection_soft_minimalism.jpg` | `3840 × 2144` | `16:9` |
| Capsule Flatlay | `editorial_capsule_flatlay.jpg` | `2400 × 1792` | `4:3` |
| Gợi ý phối đồ (4 thẻ) | `lookbook_office_1.jpg`, `lookbook_evening_2.jpg`, `lookbook_street_3.jpg`, `lookbook_gathering_2.jpg` | `1800 × 2400` | `3:4` |
| Tạp chí AURELLE (3 bài viết) | `journal_atelier_craft.jpg`, `journal_silk_draping.jpg`, `journal_merino_care.jpg` | `2400 × 1792` | `4:3` |

*(Các thẻ sản phẩm bán chạy / hàng mới trên Trang Chủ dùng trực tiếp ảnh từ `images/products/*_cover.jpg`.)*

---

### 2.2. Trang Gợi Ý Phối Đồ — `AurelleLookbookDesktop.html`

Trang được chia thành **4 section mục đích**, mỗi section có **1 banner dài 16:4** và **4 thẻ người mẫu mặc đồ bộ**:

| Section mục đích | Banner (3840 × 2144) | 4 Ảnh người mẫu mặc đồ bộ (1800 × 2400) |
| :--- | :--- | :--- |
| **01. Công Sở (`#look-office`)** | `lookbook_banner_office.jpg` | `lookbook_office_professional.jpg`, `lookbook_office_1.jpg`, `lookbook_office_3.jpg`, `lookbook_office_5.jpg` |
| **02. Dạ Tiệc (`#look-evening`)** | `lookbook_banner_evening.jpg` | `lookbook_evening_elegance.jpg`, `lookbook_evening_2.jpg`, `lookbook_evening_3.jpg`, `lookbook_evening_4.jpg` |
| **03. Dạo Phố (`#look-street`)** | `lookbook_banner_street.jpg` | `lookbook_weekend_relax.jpg`, `lookbook_smart_casual.jpg`, `lookbook_street_3.jpg`, `lookbook_street_5.jpg` |
| **04. Họp Mặt (`#look-gathering`)** | `lookbook_banner_gathering.jpg` | `editorial_bento_full_look.jpg`, `lookbook_gathering_2.jpg`, `lookbook_gathering_3.jpg`, `lookbook_gathering_4.jpg` |

---

### 2.3. Trang Bộ Sưu Tập — `AurelleCollectionsDesktop.html`

| Vị trí trên trang | Tên file trong `images/static/` | Kích thước |
| :--- | :--- | :---: |
| Banner đầu trang | `editorial_campaign_banner.jpg` | `3840 × 2144` |
| BST 01 (`#collection-timeless`) | `collection_timeless_heritage.jpg` (chính), `editorial_coat_camel_fabric.jpg` (cận chất liệu) | `2400 × 1792` / `1800 × 2400` |
| BST 02 (`#collection-city`) | `collection_city_tailoring.jpg` (chính), `editorial_bento_bag_detail.jpg` (túi da) | `3840 × 2144` / `2400 × 2400` |
| BST 03 (`#collection-soft`) | `collection_soft_minimalism.jpg` (chính), `lookbook_evening_elegance.jpg` (lụa) | `3840 × 2144` / `1800 × 2400` |
| Capsule Edit (`#capsule-edit`) | `editorial_capsule_flatlay.jpg` | `2400 × 1792` |

---

### 2.4. Các Trang Còn Lại

| Trang | Ảnh tĩnh dùng trong `images/static/` | Ảnh sản phẩm dùng trong `images/products/` |
| :--- | :--- | :--- |
| `AurelleCatalogDesktop.html` | `collection_timeless_heritage.jpg`, `collection_city_tailoring.jpg`, `collection_soft_minimalism.jpg` (Mega Menu & 3 thẻ BST cuối trang) | Toàn bộ 12 `*_cover.jpg` cho lưới sản phẩm & Quick View |
| `AurelleProductDetailDesktop.html` | `editorial_bento_full_look.jpg` (Section Phối đồ đồng bộ), `editorial_coat_*_side.jpg` (góc nghiêng áo khoác), `collection_timeless_heritage.jpg`, `collection_city_tailoring.jpg` | Toàn bộ 49 ảnh trong `images/products/` được nạp động theo `?product=<slug>` |
| `AurelleLoginDesktop.html` | `auth_login_atelier_showcase.jpg` (khung ảnh bên trái) | — |
| `AurelleCartDesktop.html` | `collection_timeless_heritage.jpg`, `collection_city_tailoring.jpg` (Mega Menu) | `ivory_linen_blazer_cover.jpg`, `emerald_silk_dress_cover.jpg` |
| `AurelleCheckoutDesktop.html` | — | `ivory_linen_blazer_cover.jpg`, `emerald_silk_dress_cover.jpg` |
| `AurelleConfirmationDesktop.html` | — | `ivory_linen_blazer_cover.jpg`, `emerald_silk_dress_cover.jpg` |
| `AurelleOrderTrackingDesktop.html` | `collection_timeless_heritage.jpg`, `collection_city_tailoring.jpg` (Mega Menu) | `ivory_linen_blazer_cover.jpg`, `emerald_silk_dress_cover.jpg`, `signature_wool_coat_cover.jpg` |
| `AurelleAccountDesktop.html` | `collection_timeless_heritage.jpg`, `collection_city_tailoring.jpg` (Mega Menu) | `ivory_linen_blazer_cover.jpg`, `emerald_silk_dress_cover.jpg`, `signature_wool_coat_cover.jpg`, `organic_poplin_shirt_cover.jpg`, `pleated_wide_trouser_cover.jpg` |
| `html/AurelleOrderConfirmationEmail.html` | `editorial_capsule_flatlay.jpg` (Banner email) | `ivory_linen_blazer_cover.jpg`, `emerald_silk_dress_cover.jpg` |

---

## 3. Bản Đồ Liên Kết Giữa Các Trang (Routing & URL Query)

Tất cả các trang nằm trong `screens/<ten-thu-muc>/<TenTrang>.html` và liên kết với nhau bằng **đường dẫn tương đối** (`../<ten-thu-muc>/<TenTrang>.html`). Khi export toàn bộ thư mục dự án, mọi đường dẫn đều chạy trực tiếp mà không cần cấu hình server phức tạp.

### 3.1. Thanh Điều Hướng Chung (Header & Mega Menu trên mọi trang chính)

| Mục điều hướng | Đích liên kết | Ghi chú |
| :--- | :--- | :--- |
| Logo **AURELLE** | `../aurelle-homepage-desktop/AurelleHomepageDesktop.html` | Về Trang Chủ |
| **HÀNG MỚI VỀ** | `../aurelle-homepage-desktop/AurelleHomepageDesktop.html#new-arrivals` | Cuộn tới khu vực Hàng Mới |
| **TRANG PHỤC** | `../aurelle-catalog-desktop/AurelleCatalogDesktop.html` | Mở Danh mục 12 sản phẩm |
| **BỘ SƯU TẬP** | `../aurelle-collections-desktop/AurelleCollectionsDesktop.html` | Mở trang Bộ Sưu Tập |
| **GỢI Ý PHỐI ĐỒ** | `../aurelle-lookbook-desktop/AurelleLookbookDesktop.html` | Mở trang Gợi Ý Phối Đồ (Lookbook) |
| **VỀ CHÚNG TÔI** | `../aurelle-homepage-desktop/AurelleHomepageDesktop.html#philosophy` | Cuộn tới Triết lý thương hiệu |
| Icon **Tài khoản** | `../aurelle-login-desktop/AurelleLoginDesktop.html` | Trang Đăng nhập / Đăng ký |
| Icon **Giỏ hàng** | `../aurelle-cart-desktop/AurelleCartDesktop.html` | Trang Giỏ hàng |
| Mega Menu: **Áo Khoác Dạ Signature** | `../aurelle-product-detail-desktop/AurelleProductDetailDesktop.html?product=signature-wool-coat` | Mở thẳng chi tiết sản phẩm 01 |
| Mega Menu: **Bộ Sưu Tập 01 / 02 / 03** | `../aurelle-collections-desktop/AurelleCollectionsDesktop.html#collection-timeless` (hoặc `#collection-city`, `#collection-soft`) | Cuộn đúng chương BST |

---

### 3.2. Quy Tắc Truyền Tham Số Sản Phẩm (`?product=<slug>`)

Trang **Chi Tiết Sản Phẩm** (`AurelleProductDetailDesktop.html`) đọc tham số `product` trên URL (ví dụ: `AurelleProductDetailDesktop.html?product=emerald-silk-dress`) để tự động nạp đúng thông tin, giá, chất liệu, kích cỡ và bộ ảnh 3x Retina từ danh sách 12 sản phẩm. Nếu không có `?product=`, trang mặc định hiển thị `signature-wool-coat`.

**Bảng 12 mã `slug` chuẩn dùng cho mọi liên kết (Danh Mục, Bộ Sưu Tập, Lookbook Drawer, Tìm Kiếm, Tài Khoản):**

| STT | Tên sản phẩm | SKU | URL Query chuẩn |
| :---: | :--- | :--- | :--- |
| 01 | Áo Khoác Dạ Dáng Suông Signature | `AUR-COAT-001` | `?product=signature-wool-coat` |
| 02 | Áo Khoác Trench Minh Thư | `AUR-COAT-002` | `?product=slate-trench-coat` |
| 03 | Áo Sơ Mi Poplin Hữu Cơ | `AUR-SHIRT-003` | `?product=organic-poplin-shirt` |
| 04 | Áo Len Cổ Lọ Merino | `AUR-KNIT-004` | `?product=merino-turtleneck-knit` |
| 05 | Áo Khoác Dạ Cashmere Đen | `AUR-COAT-005` | `?product=cashmere-black-coat` |
| 06 | Blazer Lanh Trắng Ngà | `AUR-BLAZER-006` | `?product=ivory-linen-blazer` |
| 07 | Đầm Lụa Ngọc Bích | `AUR-DRESS-007` | `?product=emerald-silk-dress` |
| 08 | Áo Khoác Linen Cắt May | `AUR-BLAZER-008` | `?product=tailored-linen-blazer` |
| 09 | Túi Da Bê Thủ Công Atelier | `AUR-BAG-009` | `?product=atelier-calfskin-bag` |
| 10 | Quần Âu Ống Suông Xếp Ly | `AUR-TROUSER-010` | `?product=pleated-wide-trouser` |
| 11 | Đầm Midi Lụa Xếp Nếp | `AUR-DRESS-011` | `?product=draped-silk-midi-dress` |
| 12 | Quần Âu Cạp Cao Thanh Lịch | `AUR-TROUSER-012` | `?product=high-waist-tailored-trouser` |

---

### 3.3. Luồng Mua Hàng & Tài Khoản Đầu Cuối

```
Trang Chủ (AurelleHomepageDesktop)
   ├──▶ Danh Mục (AurelleCatalogDesktop) ──(?product=<slug>)──▶ Chi Tiết (AurelleProductDetailDesktop)
   ├──▶ Bộ Sưu Tập (AurelleCollectionsDesktop) ──(?product=<slug>)──▶ Chi Tiết
   └──▶ Gợi Ý Phối Đồ (AurelleLookbookDesktop) ──(Drawer ?product=<slug>)──▶ Chi Tiết
                                                                                │
                                                                                ▼
Giỏ Hàng (AurelleCartDesktop) ──▶ Thanh Toán (AurelleCheckoutDesktop) ──▶ Xác Nhận (AurelleConfirmationDesktop)
                                                                                │
                                                                                ▼
                                            Theo Dõi Đơn Hàng (AurelleOrderTrackingDesktop)
                                            ▲
Đăng Nhập (AurelleLoginDesktop) ──▶ Tài Khoản (AurelleAccountDesktop) ──────────┘
```

- **Lookbook (`AurelleLookbookDesktop`):** Khi bấm vào bất kỳ bộ đồ bộ nào → mở **Drawer trượt bên phải** liệt kê các món trong bộ; bấm vào tên/ảnh món đồ sẽ mở đúng `AurelleProductDetailDesktop.html?product=<slug>`, hoặc bấm **+ Giỏ Hàng / Mua Cả Bộ** để thêm trực tiếp.
- **Chi Tiết Sản Phẩm (`AurelleProductDetailDesktop`):** Nút **Sản phẩm trước / Sản phẩm tiếp**, mục **Hoàn thiện bộ trang phục**, **Có thể bạn sẽ thích**, **Đã xem gần đây**, và **Tìm kiếm** đều gắn sẵn `?product=<slug>` để chuyển đổi liền mạch giữa cả 12 thiết kế.
- **Giỏ Hàng → Thanh Toán → Xác Nhận → Theo Dõi:**
  - `AurelleCartDesktop.html` → nút **TIẾN HÀNH THANH TOÁN** → `AurelleCheckoutDesktop.html`
  - `AurelleCheckoutDesktop.html` → nút **HOÀN TẤT ĐẶT HÀNG** → `AurelleConfirmationDesktop.html`
  - `AurelleConfirmationDesktop.html` & `AurelleAccountDesktop.html` → nút **THEO DÕI ĐƠN HÀNG** → `AurelleOrderTrackingDesktop.html`
- **Đăng Nhập → Tài Khoản:** `AurelleLoginDesktop.html` → sau khi đăng nhập chuyển sang `AurelleAccountDesktop.html`.
