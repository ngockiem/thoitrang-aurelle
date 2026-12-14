export interface LookItem {
  slug: string;
  name: string;
  mat: string;
  price: number;
  img: string;
}

export interface LookEntry {
  id: string;
  occasion: string;
  title: string;
  img: string;
  desc: string;
  items: LookItem[];
}

export interface JournalArticle {
  id: string;
  tag: string;
  title: string;
  excerpt: string;
  readTime: string;
  img: string;
  href: string;
}

export const EDITORIAL_IMAGES: Record<string, string> = {
  // Hero Slides (3840 × 2144 · 16:9)
  "Người mẫu Việt Nam trong thiết kế blazer trắng ngà và quần âu ống suông":
    "/images/static/home_hero_slide_1.webp",
  "Người mẫu Việt Nam trong đầm lụa xanh ngọc bích":
    "/images/static/home_hero_slide_2.webp",
  "Người mẫu Việt Nam trong áo khoác trench dáng dài":
    "/images/static/home_hero_slide_3.webp",

  // Home Category Strip (1800 × 2400 · 3:4)
  "Áo Khoác": "/images/static/category_outerwear.webp",
  "Công Sở": "/images/static/category_workwear.webp",
  "Đầm Lụa": "/images/static/category_dresses.webp",

  // Editorial Bento Grid & Campaign Banners
  "Editorial campaign model in cream knitwear and wool coat":
    "/images/static/editorial_bento_campaign.webp",
  "Chi tiết túi da bê trên nền vải lanh":
    "/images/static/editorial_bento_bag_detail.webp",
  "Người mẫu Việt Nam trong bộ suit trắng ngà đơn sắc":
    "/images/static/editorial_bento_full_look.webp",
  "Chiến dịch Thu Đông 2026 AURELLE":
    "/images/static/editorial_campaign_banner.webp",
  "Những thiết kế biểu tượng của AURELLE trên nền vải lanh xanh ngọc bích":
    "/images/static/editorial_campaign_banner.webp",

  // Capsule Flatlay & Packaging (2400 × 1792 · 4:3)
  "Tủ đồ tinh giản 5 món AURELLE": "/images/static/editorial_capsule_flatlay.webp",
  "Bố cục phẳng tủ đồ capsule tối giản":
    "/images/static/editorial_capsule_flatlay.webp",
  "AURELLE Atelier Packaging": "/images/static/editorial_capsule_flatlay.webp",

  // Auth Showcase (Login Page)
  "Thiết kế áo khoác len, sơ mi lụa và hộp quà AURELLE":
    "/images/static/auth_login_atelier_showcase.webp",

  // Collections & Mega Menu
  "Trang phục cắt may tinh xảo AURELLE":
    "/images/static/collection_timeless_heritage.webp",
  "Bộ sưu tập Vẻ Đẹp Vượt Thời Gian":
    "/images/static/collection_timeless_heritage.webp",
  "01 Bộ sưu tập Vẻ Đẹp Vượt Thời Gian":
    "/images/static/collection_timeless_heritage.webp",
  "Chất liệu len Merino hai mặt":
    "/images/static/editorial_coat_camel_fabric.webp",

  "Nhịp Sống Đô Thị": "/images/static/collection_city_tailoring.webp",
  "Bộ sưu tập Nhịp Sống Đô Thị":
    "/images/static/collection_city_tailoring.webp",
  "02 Bộ sưu tập Nhịp Sống Đô Thị":
    "/images/static/collection_city_tailoring.webp",
  "Chi tiết túi da bê thủ công AURELLE":
    "/images/static/editorial_bento_bag_detail.webp",

  "Đường Nét Mềm Mại": "/images/static/collection_soft_minimalism.webp",
  "Bộ sưu tập Đường Nét Mềm Mại":
    "/images/static/collection_soft_minimalism.webp",
  "03 Bộ sưu tập Đường Nét Mềm Mại":
    "/images/static/collection_soft_minimalism.webp",
  "Đầm lụa tơ tằm trong không gian tối giản":
    "/images/static/lookbook_evening_elegance.webp",

  // Lookbook Occasion Banners (3840 × 2144 · 16:4 / 21:7)
  "Trang bị trang phục phong cách Công Sở AURELLE":
    "/images/static/lookbook_banner_office.webp",
  "Trang bị trang phục phong cách Dạ Tiệc AURELLE":
    "/images/static/lookbook_banner_evening.webp",
  "Trang bị trang phục phong cách Dạo Phố AURELLE":
    "/images/static/lookbook_banner_street.webp",
  "Trang bị trang phục phong cách Họp Mặt Cuối Tuần AURELLE":
    "/images/static/lookbook_banner_gathering.webp",

  // Home Shop-by-Look Cards (1800 × 2400 · 3:4)
  "01 Công Sở Kiến Trúc": "/images/static/lookbook_office_1.webp",
  "02 Dạo Phố Tinh Tế": "/images/static/lookbook_street_3.webp",
  "03 Họp Mặt & Cuối Tuần": "/images/static/lookbook_gathering_2.webp",
  "03 Họp Mặt &amp; Cuối Tuần": "/images/static/lookbook_gathering_2.webp",
  "04 Dạ Tiệc Tối Giản": "/images/static/lookbook_evening_2.webp",

  // Journal Articles (2400 × 1792 · 4:3)
  "Nghệ Thuật Cắt May Thủ Công Tại Atelier":
    "/images/static/journal_atelier_craft.webp",
  "Canh Vải Xéo & Độ Rủ Của Lụa 22 Momme":
    "/images/static/journal_silk_draping.webp",
  "Cẩm Nang Chăm Sóc Len Merino Biella":
    "/images/static/journal_merino_care.webp",

  // Product Photos (/images/products/*.webp)
  "Blazer Lanh Trắng Ngà": "/images/products/ivory_linen_blazer_cover.webp",
  "Chi tiết Blazer Lanh Trắng Ngà":
    "/images/products/ivory_linen_blazer_detail.webp",
  "Áo Blazer Trắng Sứ Cắt May":
    "/images/products/tailored_linen_blazer_front.webp",
  "Áo Khoác Linen Cắt May": "/images/products/tailored_linen_blazer_cover.webp",
  "Blazer Dáng Rộng Xám Đá":
    "/images/products/ivory_linen_blazer_obsidian_black.webp",
  "Áo Khoác Dạ Dáng Suông Signature":
    "/images/products/signature_wool_coat_cover.webp",
  "Áo Khoác Dạ Signature": "/images/products/signature_wool_coat_cover.webp",
  "Áo Khoác Dáng Suông": "/images/products/signature_wool_coat_front.webp",
  "Áo Khoác Dáng Suông Taupe": "/images/products/signature_wool_coat_front.webp",
  "Chi tiết Áo Khoác Dáng Suông Taupe":
    "/images/products/signature_wool_coat_detail.webp",
  "Áo Khoác Dạ Hai Mặt Màu Lạc Đà":
    "/images/products/signature_wool_coat_cover.webp",
  "Áo Khoác Dáng Suông Merino": "/images/products/signature_wool_coat_front.webp",
  "Áo Khoác Dạ Xanh Ngọc Bích":
    "/images/products/signature_wool_coat_emerald_green.webp",
  "Áo Khoác Trench Minh Thư": "/images/products/slate_trench_coat_cover.webp",
  "Áo Khoác Dạ Cashmere Đen": "/images/products/cashmere_black_coat_cover.webp",
  "Đầm Lụa Ngọc Bích": "/images/products/emerald_silk_dress_cover.webp",
  "Đầm Lụa Ngọc Bích Cắt Xéo": "/images/products/emerald_silk_dress_front.webp",
  "Đầm Lụa Satin Thảo Vân":
    "/images/products/draped_silk_midi_dress_cover.webp",
  "Đầm Lụa Dáng Dài Ngọc Bích":
    "/images/products/emerald_silk_dress_front.webp",
  "Quần Âu Ống Suông Cạp Cao":
    "/images/products/high_waist_tailored_trouser_cover.webp",
  "Quần Âu Xếp Ly": "/images/products/pleated_wide_trouser_cover.webp",
  "Quần Âu Xếp Ly Ống Rộng": "/images/products/pleated_wide_trouser_front.webp",
  "Quần Âu Xếp Ly Nâu Cà Phê":
    "/images/products/pleated_wide_trouser_obsidian_black.webp",
  "Túi Da Bê Thủ Công Atelier":
    "/images/products/atelier_calfskin_bag_cover.webp",
  "Túi Tote Da Bê Cấu Trúc": "/images/products/atelier_calfskin_bag_front.webp",
  "Túi Tote Da Bê Dáng Hộp": "/images/products/atelier_calfskin_bag_cover.webp",
  "Áo Sơ Mi Poplin Hữu Cơ": "/images/products/organic_poplin_shirt_cover.webp",
  "Áo Sơ Mi Lụa": "/images/products/organic_poplin_shirt_front.webp",
  "Áo Len Cổ Lọ Merino": "/images/products/merino_turtleneck_knit_cover.webp",
};

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "atelier-craft",
    tag: "CHẾ TÁC THỦ CÔNG",
    title: "Nghệ Thuật Khâu Tay Hai Mặt Tại Atelier",
    excerpt:
      "Khám phá quy trình 18 giờ hoàn thiện một chiếc áo khoác dạ Double-Faced Merino không lót — nơi từng đường kim giấu mối tạo nên độ rủ tự nhiên.",
    readTime: "4 PHÚT ĐỌC",
    img: "/images/static/journal_atelier_craft.webp",
    href: "/collections#collection-timeless",
  },
  {
    id: "silk-draping",
    tag: "CHẤT LIỆU LỤA",
    title: "Kỹ Thuật Cắt Xéo 45° Trên Lụa Charmeuse 22 Momme",
    excerpt:
      "Vì sao cắt xéo canh vải giúp chiếc đầm lụa ôm nhẹ theo chuyển động cơ thể mà không cần đến khóa kéo hay đường chiết ly cứng nhắc.",
    readTime: "3 PHÚT ĐỌC",
    img: "/images/static/journal_silk_draping.webp",
    href: "/collections#collection-soft",
  },
  {
    id: "merino-care",
    tag: "BẢO QUẢN BỀN VỮNG",
    title: "Cẩm Nang Chăm Sóc Len Merino & Linen Pháp",
    excerpt:
      "Những nguyên tắc đơn giản từ chuyên gia Atelier giúp trang phục tự nhiên giữ nguyên sắc độ, độ mềm mịn và phom dáng suốt nhiều năm.",
    readTime: "5 PHÚT ĐỌC",
    img: "/images/static/journal_merino_care.webp",
    href: "/#faq",
  },
];

export const LOOKS_MAP: Record<string, Omit<LookEntry, "id">> = {
  // 01. CÔNG SỞ (4 Looks: lookbook_office_professional, lookbook_office_1, lookbook_office_3, lookbook_office_5)
  "look-office-1": {
    occasion: "CÔNG SỞ · WORKWEAR",
    title: "Bộ Phối 01: Công Sở Kiến Trúc",
    img: "/images/static/lookbook_office_professional.webp",
    desc: "Kết hợp blazer lanh trắng ngà cùng quần âu xếp ly cạp cao và túi da bê thủ công Atelier.",
    items: [
      {
        slug: "ivory-linen-blazer",
        name: "Blazer Lanh Trắng Ngà",
        mat: "Linen Pháp · Trắng Ngà",
        price: 4850000,
        img: "/images/products/ivory_linen_blazer_cover.webp",
      },
      {
        slug: "pleated-wide-trouser",
        name: "Quần Âu Ống Suông Xếp Ly",
        mat: "Len Pha Tencel · Xám Đá",
        price: 2850000,
        img: "/images/products/pleated_wide_trouser_cover.webp",
      },
      {
        slug: "atelier-calfskin-bag",
        name: "Túi Da Bê Thủ Công Atelier",
        mat: "Da Bê Nguyên Tấm · Nâu Espresso",
        price: 8500000,
        img: "/images/products/atelier_calfskin_bag_cover.webp",
      },
    ],
  },
  "look-office-2": {
    occasion: "CÔNG SỞ · TAILORING",
    title: "Bộ Phối 02: Thanh Lịch Mùa Lạnh",
    img: "/images/static/lookbook_office_1.webp",
    desc: "Áo khoác dạ hai mặt phủ ngoài sơ mi poplin hữu cơ và quần âu ống đứng sắc nét.",
    items: [
      {
        slug: "signature-wool-coat",
        name: "Áo Khoác Dạ Dáng Suông Signature",
        mat: "Len Merino Hai Mặt · Nâu Lạc Đà",
        price: 6900000,
        img: "/images/products/signature_wool_coat_cover.webp",
      },
      {
        slug: "organic-poplin-shirt",
        name: "Áo Sơ Mi Poplin Hữu Cơ",
        mat: "Cotton Hữu Cơ · Trắng Ngà",
        price: 2350000,
        img: "/images/products/organic_poplin_shirt_cover.webp",
      },
      {
        slug: "high-waist-tailored-trouser",
        name: "Quần Âu Cạp Cao Thanh Lịch",
        mat: "Cotton Twill · Đen Tuyền",
        price: 2650000,
        img: "/images/products/high_waist_tailored_trouser_cover.webp",
      },
    ],
  },
  "look-office-3": {
    occasion: "CÔNG SỞ · WORKWEAR",
    title: "Bộ Phối 03: Blazer Trắng Ngà",
    img: "/images/static/lookbook_office_3.webp",
    desc: "Phom blazer lanh hai hàng khuy phối cùng quần âu ống suông cạp cao và sơ mi poplin.",
    items: [
      {
        slug: "ivory-linen-blazer",
        name: "Blazer Lanh Trắng Ngà",
        mat: "Linen Pháp · Trắng Ngà",
        price: 4850000,
        img: "/images/products/ivory_linen_blazer_front.webp",
      },
      {
        slug: "high-waist-tailored-trouser",
        name: "Quần Âu Cạp Cao Thanh Lịch",
        mat: "Cotton Twill · Xám Đá",
        price: 2650000,
        img: "/images/products/high_waist_tailored_trouser_slate_stone.webp",
      },
    ],
  },
  "look-office-4": {
    occasion: "CÔNG SỞ · TAILORING",
    title: "Bộ Phối 04: Sắc Lanh Tối Giản",
    img: "/images/static/lookbook_office_5.webp",
    desc: "Áo khoác linen cắt may hai hàng khuy phối cùng sơ mi poplin cotton hữu cơ và quần âu suông.",
    items: [
      {
        slug: "tailored-linen-blazer",
        name: "Áo Khoác Linen Cắt May",
        mat: "Linen Pha Len · Trắng Sứ",
        price: 5150000,
        img: "/images/products/tailored_linen_blazer_cover.webp",
      },
      {
        slug: "organic-poplin-shirt",
        name: "Áo Sơ Mi Poplin Hữu Cơ",
        mat: "Cotton Hữu Cơ · Trắng Ngà",
        price: 2350000,
        img: "/images/products/organic_poplin_shirt_front.webp",
      },
      {
        slug: "pleated-wide-trouser",
        name: "Quần Âu Ống Suông Xếp Ly",
        mat: "Len Pha Tencel · Xám Đá",
        price: 2850000,
        img: "/images/products/pleated_wide_trouser_front.webp",
      },
    ],
  },

  // 02. DẠ TIỆC (4 Looks: lookbook_evening_elegance, lookbook_evening_2, lookbook_evening_3, lookbook_evening_4)
  "look-evening-1": {
    occasion: "DẠ TIỆC · EVENING",
    title: "Bộ Phối 01: Dạ Tiệc Đêm Tối Giản",
    img: "/images/static/lookbook_evening_elegance.webp",
    desc: "Đầm lụa tơ tằm ngọc bích khoác hờ áo dạ cashmere đen cho buổi tiệc tối tinh tế.",
    items: [
      {
        slug: "emerald-silk-dress",
        name: "Đầm Lụa Ngọc Bích",
        mat: "Lụa Tơ Tằm 100% · Xanh Ngọc Bích",
        price: 4200000,
        img: "/images/products/emerald_silk_dress_cover.webp",
      },
      {
        slug: "cashmere-black-coat",
        name: "Áo Khoác Dạ Cashmere Đen",
        mat: "Cashmere & Len · Đen Tuyền",
        price: 7400000,
        img: "/images/products/cashmere_black_coat_cover.webp",
      },
    ],
  },
  "look-evening-2": {
    occasion: "DẠ TIỆC · EVENING",
    title: "Bộ Phối 02: Sắc Lụa Ngọc Bích",
    img: "/images/static/lookbook_evening_2.webp",
    desc: "Đầm lụa cắt xéo tôn dáng kết hợp cùng túi da bê phom hộp cổ điển.",
    items: [
      {
        slug: "emerald-silk-dress",
        name: "Đầm Lụa Ngọc Bích",
        mat: "Lụa Tơ Tằm 100% · Xanh Ngọc Bích",
        price: 4200000,
        img: "/images/products/emerald_silk_dress_front.webp",
      },
      {
        slug: "atelier-calfskin-bag",
        name: "Túi Da Bê Thủ Công Atelier",
        mat: "Da Bê Nguyên Tấm · Nâu Espresso",
        price: 8500000,
        img: "/images/products/atelier_calfskin_bag_front.webp",
      },
    ],
  },
  "look-evening-3": {
    occasion: "DẠ TIỆC · EVENING",
    title: "Bộ Phối 03: Cashmere Đen Huyền Bí",
    img: "/images/static/lookbook_evening_3.webp",
    desc: "Áo khoác dạ cashmere đen tuyền phủ ngoài đầm midi lụa xếp nếp mềm mại.",
    items: [
      {
        slug: "cashmere-black-coat",
        name: "Áo Khoác Dạ Cashmere Đen",
        mat: "Cashmere & Len · Đen Tuyền",
        price: 7400000,
        img: "/images/products/cashmere_black_coat_front.webp",
      },
      {
        slug: "draped-silk-midi-dress",
        name: "Đầm Midi Lụa Xếp Nếp",
        mat: "Lụa Satin 25 Momme · Trắng Ngà",
        price: 4650000,
        img: "/images/products/draped_silk_midi_dress_cover.webp",
      },
    ],
  },
  "look-evening-4": {
    occasion: "DẠ TIỆC · EVENING",
    title: "Bộ Phối 04: Ngọc Bích Đêm Tiệc",
    img: "/images/static/lookbook_evening_4.webp",
    desc: "Áo khoác dạ xanh ngọc bích kết hợp cùng đầm lụa satin đồng điệu sang trọng.",
    items: [
      {
        slug: "signature-wool-coat",
        name: "Áo Khoác Dạ Xanh Ngọc Bích",
        mat: "Len Merino Hai Mặt · Xanh Ngọc Bích",
        price: 6900000,
        img: "/images/products/signature_wool_coat_emerald_green.webp",
      },
      {
        slug: "draped-silk-midi-dress",
        name: "Đầm Midi Lụa Xếp Nếp",
        mat: "Lụa Satin 25 Momme · Xám Nâu Taupe",
        price: 4650000,
        img: "/images/products/draped_silk_midi_dress_slate_taupe.webp",
      },
    ],
  },

  // 03. DẠO PHỐ (4 Looks: lookbook_weekend_relax, lookbook_smart_casual, lookbook_street_3, lookbook_street_5)
  "look-street-1": {
    occasion: "DẠO PHỐ · CITY STROLL",
    title: "Bộ Phối 01: Nhịp Sống Đô Thị",
    img: "/images/static/lookbook_weekend_relax.webp",
    desc: "Blazer dáng rộng sắc nâu trầm phối cùng quần âu xếp ly tạo tỷ lệ thanh thoát.",
    items: [
      {
        slug: "tailored-linen-blazer",
        name: "Áo Khoác Linen Cắt May",
        mat: "Linen Pha Len · Nâu Trầm",
        price: 5150000,
        img: "/images/products/tailored_linen_blazer_deep_espresso.webp",
      },
      {
        slug: "pleated-wide-trouser",
        name: "Quần Âu Ống Suông Xếp Ly",
        mat: "Len Pha Tencel · Xám Đá",
        price: 2850000,
        img: "/images/products/pleated_wide_trouser_cover.webp",
      },
    ],
  },
  "look-street-2": {
    occasion: "DẠO PHỐ · CITY STROLL",
    title: "Bộ Phối 02: Giao Mùa Phóng Khoáng",
    img: "/images/static/lookbook_smart_casual.webp",
    desc: "Trench coat raglan chống thấm nhẹ khoác ngoài sơ mi poplin trắng ngà.",
    items: [
      {
        slug: "slate-trench-coat",
        name: "Áo Khoác Trench Minh Thư",
        mat: "Gabardine Cotton · Xám Đá",
        price: 5900000,
        img: "/images/products/slate_trench_coat_cover.webp",
      },
      {
        slug: "organic-poplin-shirt",
        name: "Áo Sơ Mi Poplin Hữu Cơ",
        mat: "Cotton Hữu Cơ · Trắng Ngà",
        price: 2350000,
        img: "/images/products/organic_poplin_shirt_cover.webp",
      },
    ],
  },
  "look-street-3": {
    occasion: "DẠO PHỐ · CITY STROLL",
    title: "Bộ Phối 03: Trench Coat Xám Đá",
    img: "/images/static/lookbook_street_3.webp",
    desc: "Áo khoác trench gabardine xám đá phối cùng quần âu suông dài thanh lịch.",
    items: [
      {
        slug: "slate-trench-coat",
        name: "Áo Khoác Trench Minh Thư",
        mat: "Gabardine Cotton · Xám Đá",
        price: 5900000,
        img: "/images/products/slate_trench_coat_front.webp",
      },
      {
        slug: "pleated-wide-trouser",
        name: "Quần Âu Ống Suông Xếp Ly",
        mat: "Len Pha Tencel · Đen Tuyền",
        price: 2850000,
        img: "/images/products/pleated_wide_trouser_obsidian_black.webp",
      },
    ],
  },
  "look-street-4": {
    occasion: "DẠO PHỐ · CITY STROLL",
    title: "Bộ Phối 04: Blazer Đen Phố Thị",
    img: "/images/static/lookbook_street_5.webp",
    desc: "Blazer lanh đen tuyền phối cùng quần âu cạp cao năng động và túi da bê.",
    items: [
      {
        slug: "ivory-linen-blazer",
        name: "Blazer Lanh Đen Tuyền",
        mat: "Linen Pháp · Đen Tuyền",
        price: 4850000,
        img: "/images/products/ivory_linen_blazer_obsidian_black.webp",
      },
      {
        slug: "high-waist-tailored-trouser",
        name: "Quần Âu Cạp Cao Thanh Lịch",
        mat: "Cotton Twill · Xám Đá",
        price: 2650000,
        img: "/images/products/high_waist_tailored_trouser_slate_stone.webp",
      },
    ],
  },

  // 04. HỌP MẶT (4 Looks: editorial_bento_full_look, lookbook_gathering_2, lookbook_gathering_3, lookbook_gathering_4)
  "look-gathering-1": {
    occasion: "HỌP MẶT · WEEKEND",
    title: "Bộ Phối 01: Cuối Tuần Thư Thái",
    img: "/images/static/editorial_bento_full_look.webp",
    desc: "Áo len cổ lọ Merino mềm mịn kết hợp quần âu suông nhẹ nhàng.",
    items: [
      {
        slug: "merino-turtleneck-knit",
        name: "Áo Len Cổ Lọ Merino",
        mat: "Len Merino · Yến Mạch",
        price: 3150000,
        img: "/images/products/merino_turtleneck_knit_cover.webp",
      },
      {
        slug: "pleated-wide-trouser",
        name: "Quần Âu Ống Suông Xếp Ly",
        mat: "Len Pha Tencel · Xám Đá",
        price: 2850000,
        img: "/images/products/pleated_wide_trouser_cover.webp",
      },
    ],
  },
  "look-gathering-2": {
    occasion: "HỌP MẶT · WEEKEND",
    title: "Bộ Phối 02: Hẹn Cà Phê Sáng",
    img: "/images/static/lookbook_gathering_2.webp",
    desc: "Blazer lanh phối lớp cùng áo len Merino và túi da bê thủ công.",
    items: [
      {
        slug: "ivory-linen-blazer",
        name: "Blazer Lanh Trắng Ngà",
        mat: "Linen Pháp · Trắng Ngà",
        price: 4850000,
        img: "/images/products/ivory_linen_blazer_cover.webp",
      },
      {
        slug: "merino-turtleneck-knit",
        name: "Áo Len Cổ Lọ Merino",
        mat: "Len Merino · Nâu Espresso",
        price: 3150000,
        img: "/images/products/merino_turtleneck_knit_espresso_brown.webp",
      },
      {
        slug: "atelier-calfskin-bag",
        name: "Túi Da Bê Thủ Công Atelier",
        mat: "Da Bê Nguyên Tấm · Nâu Da Bò",
        price: 8500000,
        img: "/images/products/atelier_calfskin_bag_cognac_tan.webp",
      },
    ],
  },
  "look-gathering-3": {
    occasion: "HỌP MẶT · WEEKEND",
    title: "Bộ Phối 03: Len Merino Yến Mạch",
    img: "/images/static/lookbook_gathering_3.webp",
    desc: "Áo len cổ lọ Merino màu yến mạch phối cùng quần âu ống suông.",
    items: [
      {
        slug: "merino-turtleneck-knit",
        name: "Áo Len Cổ Lọ Merino",
        mat: "Len Merino · Yến Mạch",
        price: 3150000,
        img: "/images/products/merino_turtleneck_knit_front.webp",
      },
      {
        slug: "pleated-wide-trouser",
        name: "Quần Âu Ống Suông Xếp Ly",
        mat: "Len Pha Tencel · Xám Đá",
        price: 2850000,
        img: "/images/products/pleated_wide_trouser_front.webp",
      },
    ],
  },
  "look-gathering-4": {
    occasion: "HỌP MẶT · WEEKEND",
    title: "Bộ Phối 04: Sơ Mi Xanh Đá Nhẹ Nhàng",
    img: "/images/static/lookbook_gathering_4.webp",
    desc: "Sơ mi poplin cotton hữu cơ kết hợp quần âu ống suông cho buổi họp mặt.",
    items: [
      {
        slug: "organic-poplin-shirt",
        name: "Áo Sơ Mi Poplin Hữu Cơ",
        mat: "Cotton Hữu Cơ · Xanh Đá",
        price: 2350000,
        img: "/images/products/organic_poplin_shirt_stone_blue.webp",
      },
      {
        slug: "high-waist-tailored-trouser",
        name: "Quần Âu Cạp Cao Thanh Lịch",
        mat: "Cotton Twill · Đen Tuyền",
        price: 2650000,
        img: "/images/products/high_waist_tailored_trouser_front.webp",
      },
    ],
  },
};

export const LOOK_LIST: LookEntry[] = Object.entries(LOOKS_MAP).map(([id, data]) => ({
  id,
  ...data,
}));
