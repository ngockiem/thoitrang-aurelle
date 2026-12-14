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

export const EDITORIAL_IMAGES: Record<string, string> = {
  // Editorial / Campaign / Lifestyle Photos (Local Editorial Assets)
  "Trang phục cắt may tinh xảo AURELLE": "/images/editorial/city_tailoring_banner.jpg",
  "Nhịp Sống Đô Thị": "/images/editorial/city_tailoring_banner.jpg",
  "Chiến dịch Thu Đông 2026 AURELLE": "/images/editorial/campaign_wool_coat.jpg",
  "Bộ sưu tập Vẻ Đẹp Vượt Thời Gian": "/images/editorial/campaign_wool_coat.jpg",
  "01 Bộ sưu tập Vẻ Đẹp Vượt Thời Gian": "/images/editorial/campaign_wool_coat.jpg",
  "Chất liệu len Merino hai mặt": "/catalog-productdetail-imgs/signature_wool_coat_detail.webp",
  "Chi tiết túi da bê thủ công AURELLE": "/catalog-productdetail-imgs/atelier_calfskin_bag_detail.webp",
  "Bộ sưu tập Nhịp Sống Đô Thị": "/images/editorial/city_tailoring_banner.jpg",
  "02 Bộ sưu tập Nhịp Sống Đô Thị": "/images/editorial/city_tailoring_banner.jpg",
  "Bộ sưu tập Đường Nét Mềm Mại": "/images/editorial/hero_emerald_silk.jpg",
  "03 Bộ sưu tập Đường Nét Mềm Mại": "/images/editorial/hero_emerald_silk.jpg",
  "Đường Nét Mềm Mại": "/images/editorial/hero_emerald_silk.jpg",
  "Đầm lụa tơ tằm trong không gian tối giản": "/images/editorial/hero_emerald_silk.jpg",
  "Tủ đồ tinh giản 5 món AURELLE": "/images/editorial/capsule_atelier_box.jpg",
  "Bố cục phẳng tủ đồ capsule tối giản": "/images/editorial/capsule_atelier_box.jpg",
  "AURELLE Atelier Packaging": "/images/editorial/capsule_atelier_box.jpg",
  "Thiết kế áo khoác len, sơ mi lụa và hộp quà AURELLE": "/images/editorial/capsule_atelier_box.jpg",
  "Những thiết kế biểu tượng của AURELLE trên nền vải lanh xanh ngọc bích": "/images/editorial/philosophy_emerald_linen.jpg",
  "Editorial campaign model in cream knitwear and wool coat": "/images/editorial/campaign_wool_coat.jpg",
  "Người mẫu Việt Nam trong thiết kế blazer trắng ngà và quần âu ống suông": "/images/editorial/hero_ivory_blazer.jpg",
  "Người mẫu Việt Nam trong đầm lụa xanh ngọc bích": "/images/editorial/hero_emerald_silk.jpg",
  "Người mẫu Việt Nam trong áo khoác trench dáng dài": "/images/editorial/hero_slate_trench.jpg",
  "Người mẫu Việt Nam trong bộ suit trắng ngà đơn sắc": "/images/editorial/hero_ivory_blazer.jpg",
  "Trang bị trang phục phong cách Công Sở AURELLE": "/images/editorial/city_tailoring_banner.jpg",
  "Trang bị trang phục phong cách Dạ Tiệc AURELLE": "/images/editorial/hero_emerald_silk.jpg",
  "Trang bị trang phục phong cách Dạo Phố AURELLE": "/images/editorial/hero_slate_trench.jpg",
  "Trang bị trang phục phong cách Họp Mặt Cuối Tuần AURELLE": "/images/editorial/weekend_knit_look.jpg",

  // Lookbook Cards & Occasion Thumbnails
  "01 Công Sở Kiến Trúc": "/images/editorial/city_tailoring_banner.jpg",
  "02 Dạo Phố Tinh Tế": "/images/editorial/hero_slate_trench.jpg",
  "03 Họp Mặt & Cuối Tuần": "/images/editorial/weekend_knit_look.jpg",
  "03 Họp Mặt &amp; Cuối Tuần": "/images/editorial/weekend_knit_look.jpg",
  "04 Dạ Tiệc Tối Giản": "/images/editorial/hero_emerald_silk.jpg",
  "Công Sở": "/images/editorial/hero_ivory_blazer.jpg",
  "Áo Khoác": "/catalog-productdetail-imgs/signature_wool_coat_cover.webp",
  "Đầm Lụa": "/catalog-productdetail-imgs/emerald_silk_dress_cover.webp",

  // Product Photos (All using Local /catalog-productdetail-imgs/*.webp)
  "Blazer Lanh Trắng Ngà": "/catalog-productdetail-imgs/ivory_linen_blazer_cover.webp",
  "Chi tiết Blazer Lanh Trắng Ngà": "/catalog-productdetail-imgs/ivory_linen_blazer_detail.webp",
  "Áo Blazer Trắng Sứ Cắt May": "/catalog-productdetail-imgs/tailored_linen_blazer_front.webp",
  "Áo Khoác Linen Cắt May": "/catalog-productdetail-imgs/tailored_linen_blazer_cover.webp",
  "Blazer Dáng Rộng Xám Đá": "/catalog-productdetail-imgs/ivory_linen_blazer_obsidian_black.webp",
  "Áo Khoác Dạ Dáng Suông Signature": "/catalog-productdetail-imgs/signature_wool_coat_cover.webp",
  "Áo Khoác Dạ Signature": "/catalog-productdetail-imgs/signature_wool_coat_cover.webp",
  "Áo Khoác Dáng Suông": "/catalog-productdetail-imgs/signature_wool_coat_front.webp",
  "Áo Khoác Dáng Suông Taupe": "/catalog-productdetail-imgs/signature_wool_coat_front.webp",
  "Chi tiết Áo Khoác Dáng Suông Taupe": "/catalog-productdetail-imgs/signature_wool_coat_detail.webp",
  "Áo Khoác Dạ Hai Mặt Màu Lạc Đà": "/catalog-productdetail-imgs/signature_wool_coat_cover.webp",
  "Áo Khoác Dáng Suông Merino": "/catalog-productdetail-imgs/signature_wool_coat_front.webp",
  "Áo Khoác Dạ Xanh Ngọc Bích": "/catalog-productdetail-imgs/signature_wool_coat_emerald_green.webp",
  "Áo Khoác Trench Minh Thư": "/catalog-productdetail-imgs/slate_trench_coat_cover.webp",
  "Áo Khoác Dạ Cashmere Đen": "/catalog-productdetail-imgs/cashmere_black_coat_cover.webp",
  "Đầm Lụa Ngọc Bích": "/catalog-productdetail-imgs/emerald_silk_dress_cover.webp",
  "Đầm Lụa Ngọc Bích Cắt Xéo": "/catalog-productdetail-imgs/emerald_silk_dress_front.webp",
  "Đầm Lụa Satin Thảo Vân": "/catalog-productdetail-imgs/draped_silk_midi_dress_cover.webp",
  "Đầm Lụa Dáng Dài Ngọc Bích": "/catalog-productdetail-imgs/emerald_silk_dress_front.webp",
  "Quần Âu Ống Suông Cạp Cao": "/catalog-productdetail-imgs/high_waist_tailored_trouser_cover.webp",
  "Quần Âu Xếp Ly": "/catalog-productdetail-imgs/pleated_wide_trouser_cover.webp",
  "Quần Âu Xếp Ly Ống Rộng": "/catalog-productdetail-imgs/pleated_wide_trouser_front.webp",
  "Quần Âu Xếp Ly Nâu Cà Phê": "/catalog-productdetail-imgs/pleated_wide_trouser_obsidian_black.webp",
  "Túi Da Bê Thủ Công Atelier": "/catalog-productdetail-imgs/atelier_calfskin_bag_cover.webp",
  "Túi Tote Da Bê Cấu Trúc": "/catalog-productdetail-imgs/atelier_calfskin_bag_front.webp",
  "Túi Tote Da Bê Dáng Hộp": "/catalog-productdetail-imgs/atelier_calfskin_bag_cover.webp",
  "Chi tiết túi da bê trên nền vải lanh": "/catalog-productdetail-imgs/atelier_calfskin_bag_detail.webp",
  "Áo Sơ Mi Poplin Hữu Cơ": "/catalog-productdetail-imgs/organic_poplin_shirt_cover.webp",
  "Áo Sơ Mi Lụa": "/catalog-productdetail-imgs/organic_poplin_shirt_front.webp",
  "Áo Len Cổ Lọ Merino": "/catalog-productdetail-imgs/merino_turtleneck_knit_cover.webp",
};

export const LOOKS_MAP: Record<string, Omit<LookEntry, "id">> = {
  "look-office-1": {
    occasion: "CÔNG SỞ · WORKWEAR",
    title: "Bộ Phối 01: Công Sở Kiến Trúc",
    img: "/images/editorial/city_tailoring_banner.jpg",
    desc: "Kết hợp blazer lanh phom suông cùng quần âu cạp cao và túi da bê thủ công.",
    items: [
      {
        slug: "ivory-linen-blazer",
        name: "Blazer Lanh Trắng Ngà",
        mat: "Linen Pháp · Trắng Ngà",
        price: 4850000,
        img: "/catalog-productdetail-imgs/ivory_linen_blazer_cover.webp",
      },
      {
        slug: "pleated-wide-trouser",
        name: "Quần Âu Ống Suông Xếp Ly",
        mat: "Len Pha Tencel · Xám Đá",
        price: 2850000,
        img: "/catalog-productdetail-imgs/pleated_wide_trouser_cover.webp",
      },
      {
        slug: "atelier-calfskin-bag",
        name: "Túi Da Bê Thủ Công Atelier",
        mat: "Da Bê Nguyên Tấm · Nâu Espresso",
        price: 8500000,
        img: "/catalog-productdetail-imgs/atelier_calfskin_bag_cover.webp",
      },
    ],
  },
  "look-office-2": {
    occasion: "CÔNG SỞ · TAILORING",
    title: "Bộ Phối 02: Thanh Lịch Mùa Lạnh",
    img: "/images/editorial/campaign_wool_coat.jpg",
    desc: "Áo khoác dạ hai mặt phủ ngoài sơ mi poplin hữu cơ và quần âu ống suông.",
    items: [
      {
        slug: "signature-wool-coat",
        name: "Áo Khoác Dạ Dáng Suông Signature",
        mat: "Len Merino Hai Mặt · Nâu Lạc Đà",
        price: 6900000,
        img: "/catalog-productdetail-imgs/signature_wool_coat_cover.webp",
      },
      {
        slug: "organic-poplin-shirt",
        name: "Áo Sơ Mi Poplin Hữu Cơ",
        mat: "Cotton Hữu Cơ · Trắng Ngà",
        price: 2350000,
        img: "/catalog-productdetail-imgs/organic_poplin_shirt_cover.webp",
      },
      {
        slug: "high-waist-tailored-trouser",
        name: "Quần Âu Cạp Cao Thanh Lịch",
        mat: "Cotton Twill · Đen Tuyền",
        price: 2650000,
        img: "/catalog-productdetail-imgs/high_waist_tailored_trouser_cover.webp",
      },
    ],
  },
  "look-office-3": {
    occasion: "CÔNG SỞ · WORKWEAR",
    title: "Bộ Phối 03: Blazer Trắng Ngà",
    img: "/images/editorial/hero_ivory_blazer.jpg",
    desc: "Phom blazer lanh hai hàng khuy phối cùng quần âu ống suông cạp cao.",
    items: [
      {
        slug: "ivory-linen-blazer",
        name: "Blazer Lanh Trắng Ngà",
        mat: "Linen Pháp · Trắng Ngà",
        price: 4850000,
        img: "/catalog-productdetail-imgs/ivory_linen_blazer_front.webp",
      },
      {
        slug: "high-waist-tailored-trouser",
        name: "Quần Âu Cạp Cao Thanh Lịch",
        mat: "Cotton Twill · Xám Đá",
        price: 2650000,
        img: "/catalog-productdetail-imgs/high_waist_tailored_trouser_slate_stone.webp",
      },
    ],
  },
  "look-office-4": {
    occasion: "CÔNG SỞ · TAILORING",
    title: "Bộ Phối 04: Sắc Lanh Tối Giản",
    img: "/catalog-productdetail-imgs/tailored_linen_blazer_front.webp",
    desc: "Sơ mi poplin cotton hữu cơ kết hợp áo khoác linen cắt may tối giản tinh khiết.",
    items: [
      {
        slug: "tailored-linen-blazer",
        name: "Áo Khoác Linen Cắt May",
        mat: "Linen Pha Len · Trắng Sứ",
        price: 5150000,
        img: "/catalog-productdetail-imgs/tailored_linen_blazer_cover.webp",
      },
      {
        slug: "organic-poplin-shirt",
        name: "Áo Sơ Mi Poplin Hữu Cơ",
        mat: "Cotton Hữu Cơ · Trắng Ngà",
        price: 2350000,
        img: "/catalog-productdetail-imgs/organic_poplin_shirt_front.webp",
      },
    ],
  },
  "look-office-5": {
    occasion: "CÔNG SỞ · TAILORING",
    title: "Bộ Phối 05: Áo Khoác Dạ Công Sở",
    img: "/catalog-productdetail-imgs/signature_wool_coat_front.webp",
    desc: "Áo khoác dạ lạc đà dáng dài chuẩn mực khoác ngoài bộ đôi sơ mi và quần âu.",
    items: [
      {
        slug: "signature-wool-coat",
        name: "Áo Khoác Dạ Dáng Suông Signature",
        mat: "Len Merino Hai Mặt · Nâu Lạc Đà",
        price: 6900000,
        img: "/catalog-productdetail-imgs/signature_wool_coat_front.webp",
      },
      {
        slug: "organic-poplin-shirt",
        name: "Áo Sơ Mi Poplin Hữu Cơ",
        mat: "Cotton Hữu Cơ · Trắng Ngà",
        price: 2350000,
        img: "/catalog-productdetail-imgs/organic_poplin_shirt_cover.webp",
      },
      {
        slug: "pleated-wide-trouser",
        name: "Quần Âu Ống Suông Xếp Ly",
        mat: "Len Pha Tencel · Xám Đá",
        price: 2850000,
        img: "/catalog-productdetail-imgs/pleated_wide_trouser_front.webp",
      },
    ],
  },
  "look-evening-1": {
    occasion: "DẠ TIỆC · EVENING",
    title: "Bộ Phối 01: Dạ Tiệc Đêm Tối Giản",
    img: "/images/editorial/hero_emerald_silk.jpg",
    desc: "Đầm lụa tơ tằm khoác hờ áo dạ cashmere đen cho buổi tiệc tối tinh tế.",
    items: [
      {
        slug: "emerald-silk-dress",
        name: "Đầm Lụa Ngọc Bích",
        mat: "Lụa Tơ Tằm 100% · Xanh Ngọc Bích",
        price: 4200000,
        img: "/catalog-productdetail-imgs/emerald_silk_dress_cover.webp",
      },
      {
        slug: "cashmere-black-coat",
        name: "Áo Khoác Dạ Cashmere Đen",
        mat: "Cashmere & Len · Đen Tuyền",
        price: 7400000,
        img: "/catalog-productdetail-imgs/cashmere_black_coat_cover.webp",
      },
    ],
  },
  "look-evening-2": {
    occasion: "DẠ TIỆC · EVENING",
    title: "Bộ Phối 02: Sắc Lụa Ngọc Bích",
    img: "/catalog-productdetail-imgs/emerald_silk_dress_front.webp",
    desc: "Đầm lụa cắt xéo tôn dáng kết hợp cùng túi da bê phom hộp cổ điển.",
    items: [
      {
        slug: "emerald-silk-dress",
        name: "Đầm Lụa Ngọc Bích",
        mat: "Lụa Tơ Tằm 100% · Xanh Ngọc Bích",
        price: 4200000,
        img: "/catalog-productdetail-imgs/emerald_silk_dress_front.webp",
      },
      {
        slug: "atelier-calfskin-bag",
        name: "Túi Da Bê Thủ Công Atelier",
        mat: "Da Bê Nguyên Tấm · Nâu Espresso",
        price: 8500000,
        img: "/catalog-productdetail-imgs/atelier_calfskin_bag_front.webp",
      },
    ],
  },
  "look-evening-3": {
    occasion: "DẠ TIỆC · EVENING",
    title: "Bộ Phối 03: Cashmere Đen Huyền Bí",
    img: "/catalog-productdetail-imgs/cashmere_black_coat_front.webp",
    desc: "Áo khoác dạ cashmere đen tuyền phủ ngoài đầm midi lụa xếp nếp mềm mại.",
    items: [
      {
        slug: "cashmere-black-coat",
        name: "Áo Khoác Dạ Cashmere Đen",
        mat: "Cashmere & Len · Đen Tuyền",
        price: 7400000,
        img: "/catalog-productdetail-imgs/cashmere_black_coat_front.webp",
      },
      {
        slug: "draped-silk-midi-dress",
        name: "Đầm Midi Lụa Xếp Nếp",
        mat: "Lụa Satin 25 Momme · Trắng Ngà",
        price: 4650000,
        img: "/catalog-productdetail-imgs/draped_silk_midi_dress_cover.webp",
      },
    ],
  },
  "look-evening-4": {
    occasion: "DẠ TIỆC · EVENING",
    title: "Bộ Phối 04: Ngọc Bích Đêm Tiệc",
    img: "/catalog-productdetail-imgs/signature_wool_coat_emerald_green.webp",
    desc: "Áo khoác dạ xanh ngọc bích kết hợp cùng đầm lụa đồng điệu sang trọng.",
    items: [
      {
        slug: "signature-wool-coat",
        name: "Áo Khoác Dạ Xanh Ngọc Bích",
        mat: "Len Merino Hai Mặt · Xanh Ngọc Bích",
        price: 6900000,
        img: "/catalog-productdetail-imgs/signature_wool_coat_emerald_green.webp",
      },
      {
        slug: "draped-silk-midi-dress",
        name: "Đầm Midi Lụa Xếp Nếp",
        mat: "Lụa Satin 25 Momme · Xám Nâu Taupe",
        price: 4650000,
        img: "/catalog-productdetail-imgs/draped_silk_midi_dress_slate_taupe.webp",
      },
    ],
  },
  "look-street-1": {
    occasion: "DẠO PHỐ · CITY STROLL",
    title: "Bộ Phối 01: Nhịp Sống Đô Thị",
    img: "/catalog-productdetail-imgs/tailored_linen_blazer_deep_espresso.webp",
    desc: "Blazer dáng rộng phối cùng quần âu cạp cao tạo tỷ lệ thanh thoát.",
    items: [
      {
        slug: "tailored-linen-blazer",
        name: "Áo Khoác Linen Cắt May",
        mat: "Linen Pha Len · Nâu Trầm",
        price: 5150000,
        img: "/catalog-productdetail-imgs/tailored_linen_blazer_deep_espresso.webp",
      },
      {
        slug: "pleated-wide-trouser",
        name: "Quần Âu Ống Suông Xếp Ly",
        mat: "Len Pha Tencel · Xám Đá",
        price: 2850000,
        img: "/catalog-productdetail-imgs/pleated_wide_trouser_cover.webp",
      },
    ],
  },
  "look-street-2": {
    occasion: "DẠO PHỐ · CITY STROLL",
    title: "Bộ Phối 02: Giao Mùa Phóng Khoáng",
    img: "/images/editorial/hero_slate_trench.jpg",
    desc: "Trench coat raglan chống thấm nhẹ khoác ngoài sơ mi poplin trắng ngà.",
    items: [
      {
        slug: "slate-trench-coat",
        name: "Áo Khoác Trench Minh Thư",
        mat: "Gabardine Cotton · Xám Đá",
        price: 5900000,
        img: "/catalog-productdetail-imgs/slate_trench_coat_cover.webp",
      },
      {
        slug: "organic-poplin-shirt",
        name: "Áo Sơ Mi Poplin Hữu Cơ",
        mat: "Cotton Hữu Cơ · Trắng Ngà",
        price: 2350000,
        img: "/catalog-productdetail-imgs/organic_poplin_shirt_cover.webp",
      },
    ],
  },
  "look-street-3": {
    occasion: "DẠO PHỐ · CITY STROLL",
    title: "Bộ Phối 03: Trench Coat Xám Đá",
    img: "/catalog-productdetail-imgs/slate_trench_coat_front.webp",
    desc: "Áo khoác trench gabardine xám đá phối cùng quần âu suông dài thanh lịch.",
    items: [
      {
        slug: "slate-trench-coat",
        name: "Áo Khoác Trench Minh Thư",
        mat: "Gabardine Cotton · Xám Đá",
        price: 5900000,
        img: "/catalog-productdetail-imgs/slate_trench_coat_front.webp",
      },
      {
        slug: "pleated-wide-trouser",
        name: "Quần Âu Ống Suông Xếp Ly",
        mat: "Len Pha Tencel · Đen Tuyền",
        price: 2850000,
        img: "/catalog-productdetail-imgs/pleated_wide_trouser_obsidian_black.webp",
      },
    ],
  },
  "look-street-4": {
    occasion: "DẠO PHỐ · CITY STROLL",
    title: "Bộ Phối 04: Dạo Phố Thu Đông",
    img: "/catalog-productdetail-imgs/slate_trench_coat_warm_camel.webp",
    desc: "Trench coat gam nâu lạc đà khoác ngoài sơ mi poplin và quần âu cạp cao.",
    items: [
      {
        slug: "slate-trench-coat",
        name: "Áo Khoác Trench Minh Thư",
        mat: "Gabardine Cotton · Nâu Lạc Đà",
        price: 5900000,
        img: "/catalog-productdetail-imgs/slate_trench_coat_warm_camel.webp",
      },
      {
        slug: "organic-poplin-shirt",
        name: "Áo Sơ Mi Poplin Hữu Cơ",
        mat: "Cotton Hữu Cơ · Trắng Ngà",
        price: 2350000,
        img: "/catalog-productdetail-imgs/organic_poplin_shirt_cover.webp",
      },
      {
        slug: "high-waist-tailored-trouser",
        name: "Quần Âu Cạp Cao Thanh Lịch",
        mat: "Cotton Twill · Đen Tuyền",
        price: 2650000,
        img: "/catalog-productdetail-imgs/high_waist_tailored_trouser_cover.webp",
      },
    ],
  },
  "look-street-5": {
    occasion: "DẠO PHỐ · CITY STROLL",
    title: "Bộ Phối 05: Blazer Đen Phố Thị",
    img: "/catalog-productdetail-imgs/ivory_linen_blazer_obsidian_black.webp",
    desc: "Blazer lanh đen tuyền phối cùng quần âu ống suông năng động.",
    items: [
      {
        slug: "ivory-linen-blazer",
        name: "Blazer Lanh Đen Tuyền",
        mat: "Linen Pháp · Đen Tuyền",
        price: 4850000,
        img: "/catalog-productdetail-imgs/ivory_linen_blazer_obsidian_black.webp",
      },
      {
        slug: "high-waist-tailored-trouser",
        name: "Quần Âu Cạp Cao Thanh Lịch",
        mat: "Cotton Twill · Xám Đá",
        price: 2650000,
        img: "/catalog-productdetail-imgs/high_waist_tailored_trouser_slate_stone.webp",
      },
    ],
  },
  "look-gathering-1": {
    occasion: "HỌP MẶT · WEEKEND",
    title: "Bộ Phối 01: Cuối Tuần Thư Thái",
    img: "/images/editorial/weekend_knit_look.jpg",
    desc: "Áo len cổ lọ Merino mềm mịn kết hợp quần âu suông nhẹ nhàng.",
    items: [
      {
        slug: "merino-turtleneck-knit",
        name: "Áo Len Cổ Lọ Merino",
        mat: "Len Merino · Yến Mạch",
        price: 3150000,
        img: "/catalog-productdetail-imgs/merino_turtleneck_knit_cover.webp",
      },
      {
        slug: "pleated-wide-trouser",
        name: "Quần Âu Ống Suông Xếp Ly",
        mat: "Len Pha Tencel · Xám Đá",
        price: 2850000,
        img: "/catalog-productdetail-imgs/pleated_wide_trouser_cover.webp",
      },
    ],
  },
  "look-gathering-2": {
    occasion: "HỌP MẶT · WEEKEND",
    title: "Bộ Phối 02: Hẹn Cà Phê Sáng",
    img: "/catalog-productdetail-imgs/merino_turtleneck_knit_espresso_brown.webp",
    desc: "Blazer lanh phối lớp cùng áo len Merino và túi da bê thủ công.",
    items: [
      {
        slug: "ivory-linen-blazer",
        name: "Blazer Lanh Trắng Ngà",
        mat: "Linen Pháp · Trắng Ngà",
        price: 4850000,
        img: "/catalog-productdetail-imgs/ivory_linen_blazer_cover.webp",
      },
      {
        slug: "merino-turtleneck-knit",
        name: "Áo Len Cổ Lọ Merino",
        mat: "Len Merino · Nâu Espresso",
        price: 3150000,
        img: "/catalog-productdetail-imgs/merino_turtleneck_knit_espresso_brown.webp",
      },
      {
        slug: "atelier-calfskin-bag",
        name: "Túi Da Bê Thủ Công Atelier",
        mat: "Da Bê Nguyên Tấm · Nâu Da Bò",
        price: 8500000,
        img: "/catalog-productdetail-imgs/atelier_calfskin_bag_cognac_tan.webp",
      },
    ],
  },
  "look-gathering-3": {
    occasion: "HỌP MẶT · WEEKEND",
    title: "Bộ Phối 03: Len Merino Yến Mạch",
    img: "/catalog-productdetail-imgs/merino_turtleneck_knit_front.webp",
    desc: "Áo len cổ lọ Merino màu yến mạch phối cùng quần âu ống suông.",
    items: [
      {
        slug: "merino-turtleneck-knit",
        name: "Áo Len Cổ Lọ Merino",
        mat: "Len Merino · Yến Mạch",
        price: 3150000,
        img: "/catalog-productdetail-imgs/merino_turtleneck_knit_front.webp",
      },
      {
        slug: "pleated-wide-trouser",
        name: "Quần Âu Ống Suông Xếp Ly",
        mat: "Len Pha Tencel · Xám Đá",
        price: 2850000,
        img: "/catalog-productdetail-imgs/pleated_wide_trouser_front.webp",
      },
    ],
  },
  "look-gathering-4": {
    occasion: "HỌP MẶT · WEEKEND",
    title: "Bộ Phối 04: Sơ Mi Xanh Đá Nhẹ Nhàng",
    img: "/catalog-productdetail-imgs/organic_poplin_shirt_stone_blue.webp",
    desc: "Sơ mi poplin cotton hữu cơ kết hợp quần âu ống suông cho buổi họp mặt.",
    items: [
      {
        slug: "organic-poplin-shirt",
        name: "Áo Sơ Mi Poplin Hữu Cơ",
        mat: "Cotton Hữu Cơ · Xanh Đá",
        price: 2350000,
        img: "/catalog-productdetail-imgs/organic_poplin_shirt_stone_blue.webp",
      },
      {
        slug: "high-waist-tailored-trouser",
        name: "Quần Âu Cạp Cao Thanh Lịch",
        mat: "Cotton Twill · Đen Tuyền",
        price: 2650000,
        img: "/catalog-productdetail-imgs/high_waist_tailored_trouser_front.webp",
      },
    ],
  },
};

export const LOOK_LIST: LookEntry[] = Object.entries(LOOKS_MAP).map(([id, data]) => ({
  id,
  ...data,
}));
