export type ProductCategory = "coat" | "blazer" | "top" | "dress" | "trouser" | "bag";
export type ProductColorKey = "camel" | "black" | "emerald" | "stone" | "ivory" | "brown";
export type ProductMaterialKey = "wool" | "cotton" | "linen" | "silk" | "leather";

export interface ProductVariantImage {
  src: string;
  label: string;
}

export interface ProductVariant {
  color: string;
  short: string;
  swatch: string;
  colorKey: ProductColorKey;
  images: ProductVariantImage[];
}

export interface Product {
  slug: string;
  sku: string;
  name: string;
  englishName: string;
  category: ProductCategory;
  categoryLabel: string;
  collectionLabel: string;
  badge?: string;
  price: number;
  priceText: string;
  originalPrice?: number;
  originalPriceText: string;
  ratingScore: string;
  ratingCount: string;
  shortDesc: string;
  detailDesc: string;
  material: string;
  materialShort: string;
  materialKey: ProductMaterialKey;
  care: string;
  fit: string;
  sizes: string[];
  cover: string;
  order: number;
  newest: number;
  colors: ProductColorKey[];
  variants: ProductVariant[];
  completeLook: string[];
}

export const SLUG_ORDER = [
  "signature-wool-coat",
  "slate-trench-coat",
  "organic-poplin-shirt",
  "merino-turtleneck-knit",
  "cashmere-black-coat",
  "ivory-linen-blazer",
  "emerald-silk-dress",
  "tailored-linen-blazer",
  "atelier-calfskin-bag",
  "pleated-wide-trouser",
  "draped-silk-midi-dress",
  "high-waist-tailored-trouser",
] as const;

export const PRODUCTS: Record<string, Product> = {
  "signature-wool-coat": {
    slug: "signature-wool-coat",
    sku: "AUR-COAT-001",
    name: "Áo Khoác Dạ Dáng Suông Signature",
    englishName: "Signature Double-Faced Merino Wool Coat",
    category: "coat",
    categoryLabel: "Áo Khoác",
    collectionLabel: "BÁN CHẠY · AUR-COAT-001 · THU ĐÔNG 2026",
    badge: "BÁN CHẠY",
    price: 6900000,
    priceText: "6.900.000₫",
    originalPriceText: "",
    ratingScore: "4.9",
    ratingCount: "(128 đánh giá)",
    shortDesc:
      "Áo khoác dạ dáng suông hai mặt khâu tay tỉ mỉ, giữ ấm nhẹ nhàng với ve áo thanh thoát và đai thắt eo mềm mại.",
    detailDesc:
      "Áo khoác dạ dáng suông hai mặt khâu tay tỉ mỉ, giữ ấm nhẹ nhàng với ve áo thanh thoát và đai thắt eo mềm mại. Không lót giúp bề mặt trong và ngoài êm mịn như nhau, tạo độ rủ tự nhiên theo từng bước di chuyển.",
    material:
      "100% Len Lông Cừu Merino Hai Mặt (Double-Faced Merino Wool, định lượng 580gsm, dệt tại Biella, Ý).",
    materialShort: "Len Lông Cừu Merino 100%",
    materialKey: "wool",
    care: "Giặt khô chuyên nghiệp (Dry Clean Only); không vắt xoắn; treo móc bản rộng bằng gỗ tuyết tùng; tránh tiếp xúc trực tiếp với hơi ẩm cao.",
    fit: "Phom suông kiến trúc, dài qua gối 116 cm. Người mẫu cao 1m68 mặc size S.",
    sizes: ["S", "M", "L", "XL"],
    cover: "/catalog-productdetail-imgs/signature_wool_coat_cover.webp",
    order: 1,
    newest: 1,
    colors: ["camel", "black", "emerald"],
    variants: [
      {
        color: "Nâu Lạc Đà (Warm Camel)",
        short: "NÂU LẠC ĐÀ",
        swatch: "#B98D57",
        colorKey: "camel",
        images: [
          { src: "/catalog-productdetail-imgs/signature_wool_coat_front.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/signature_wool_coat_cover.webp", label: "TOÀN BỘ PHOM" },
          { src: "/catalog-productdetail-imgs/signature_wool_coat_detail.webp", label: "CHI TIẾT KHÂU TAY" },
        ],
      },
      {
        color: "Đen Tuyền (Obsidian Black)",
        short: "ĐEN TUYỀN",
        swatch: "#1A1715",
        colorKey: "black",
        images: [
          { src: "/catalog-productdetail-imgs/signature_wool_coat_obsidian_black.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/signature_wool_coat_detail.webp", label: "CHI TIẾT CHẤT LIỆU" },
        ],
      },
      {
        color: "Xanh Ngọc Bích (Emerald Green)",
        short: "XANH NGỌC BÍCH",
        swatch: "#0D4A3A",
        colorKey: "emerald",
        images: [
          { src: "/catalog-productdetail-imgs/signature_wool_coat_emerald_green.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/signature_wool_coat_detail.webp", label: "CHI TIẾT CHẤT LIỆU" },
        ],
      },
    ],
    completeLook: ["merino-turtleneck-knit", "pleated-wide-trouser", "atelier-calfskin-bag"],
  },
  "slate-trench-coat": {
    slug: "slate-trench-coat",
    sku: "AUR-COAT-002",
    name: "Áo Khoác Trench Minh Thư",
    englishName: "Minh Thu Raglan Gabardine Trench Coat",
    category: "coat",
    categoryLabel: "Áo Khoác",
    collectionLabel: "MỚI · AUR-COAT-002 · GIAO MÙA 2026",
    badge: "MỚI",
    price: 5900000,
    priceText: "5.900.000₫",
    originalPriceText: "",
    ratingScore: "4.9",
    ratingCount: "(84 đánh giá)",
    shortDesc:
      "Thiết kế trench coat cổ điển với đường cắt raglan linh hoạt, phù hợp cho những ngày giao mùa.",
    detailDesc:
      "Thiết kế trench coat cổ điển với đường cắt raglan linh hoạt, phù hợp cho những ngày giao mùa. Trang bị lớp phủ trượt nước nhẹ, đai thắt eo và khuy sừng tự nhiên tinh giản.",
    material:
      "Cotton Gabardine Chống Thấm Nhẹ (100% Combed Cotton Gabardine, dệt chéo mật độ cao).",
    materialShort: "Gabardine Cotton Chống Thấm Nhẹ",
    materialKey: "cotton",
    care: "Giặt khô hoặc giặt tay nước lạnh ở chế độ nhẹ; là hơi ở nhiệt độ trung bình; tháo đai trước khi vệ sinh.",
    fit: "Phom raglan thoải mái, chiều dài 112 cm. Người mẫu cao 1m68 mặc size S.",
    sizes: ["S", "M", "L", "XL"],
    cover: "/catalog-productdetail-imgs/slate_trench_coat_cover.webp",
    order: 3,
    newest: 1,
    colors: ["stone", "camel"],
    variants: [
      {
        color: "Xám Đá (Slate Grey)",
        short: "XÁM ĐÁ",
        swatch: "#5B646D",
        colorKey: "stone",
        images: [
          { src: "/catalog-productdetail-imgs/slate_trench_coat_front.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/slate_trench_coat_cover.webp", label: "TOÀN BỘ PHOM" },
          { src: "/catalog-productdetail-imgs/slate_trench_coat_detail.webp", label: "VẠT CHẮN GIÓ & KHÓA SỪNG" },
        ],
      },
      {
        color: "Nâu Lạc Đà (Warm Camel)",
        short: "NÂU LẠC ĐÀ",
        swatch: "#B98D57",
        colorKey: "camel",
        images: [
          { src: "/catalog-productdetail-imgs/slate_trench_coat_warm_camel.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/slate_trench_coat_detail.webp", label: "VẠT CHẮN GIÓ & KHÓA SỪNG" },
        ],
      },
    ],
    completeLook: ["organic-poplin-shirt", "high-waist-tailored-trouser", "atelier-calfskin-bag"],
  },
  "organic-poplin-shirt": {
    slug: "organic-poplin-shirt",
    sku: "AUR-SHIRT-003",
    name: "Áo Sơ Mi Poplin Hữu Cơ",
    englishName: "Organic Cotton Poplin Relaxed Shirt",
    category: "top",
    categoryLabel: "Áo & Sơ Mi",
    collectionLabel: "AUR-SHIRT-003 · ESSENTIAL EDIT",
    price: 2350000,
    priceText: "2.350.000₫",
    originalPriceText: "",
    ratingScore: "4.8",
    ratingCount: "(96 đánh giá)",
    shortDesc:
      "Sơ mi phom suông tối giản với hàng khuy xà cừ tự nhiên và cổ áo sắc nét.",
    detailDesc:
      "Sơ mi phom suông tối giản với hàng khuy xà cừ tự nhiên và cổ áo sắc nét. Đường may cuốn Pháp (French seams) bên trong giúp bề mặt tiếp xúc da êm thoáng suốt cả ngày.",
    material: "100% Cotton Poplin Hữu Cơ Chứng Nhận GOTS (120s Two-Ply Yarn).",
    materialShort: "100% Cotton Poplin Hữu Cơ",
    materialKey: "cotton",
    care: "Giặt máy chế độ nhẹ dưới 30°C trong túi giặt; không dùng chất tẩy; phơi trong bóng râm và là hơi nhẹ khi còn ẩm.",
    fit: "Phom suông thanh lịch, vạt bầu nhẹ. Người mẫu cao 1m67 mặc size S.",
    sizes: ["S", "M", "L", "XL"],
    cover: "/catalog-productdetail-imgs/organic_poplin_shirt_cover.webp",
    order: 5,
    newest: 1,
    colors: ["ivory", "stone"],
    variants: [
      {
        color: "Trắng Ngà (Ivory)",
        short: "TRẮNG NGÀ",
        swatch: "#F3EFE6",
        colorKey: "ivory",
        images: [
          { src: "/catalog-productdetail-imgs/organic_poplin_shirt_front.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/organic_poplin_shirt_cover.webp", label: "TOÀN BỘ PHOM" },
          { src: "/catalog-productdetail-imgs/organic_poplin_shirt_detail.webp", label: "CỔ ÁO & KHUY XÀ CỪ" },
        ],
      },
      {
        color: "Xanh Đá (Stone Blue)",
        short: "XANH ĐÁ",
        swatch: "#8DA3B5",
        colorKey: "stone",
        images: [
          { src: "/catalog-productdetail-imgs/organic_poplin_shirt_stone_blue.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/organic_poplin_shirt_detail.webp", label: "CỔ ÁO & KHUY XÀ CỪ" },
        ],
      },
    ],
    completeLook: ["ivory-linen-blazer", "high-waist-tailored-trouser", "atelier-calfskin-bag"],
  },
  "merino-turtleneck-knit": {
    slug: "merino-turtleneck-knit",
    sku: "AUR-KNIT-004",
    name: "Áo Len Cổ Lọ Merino",
    englishName: "Fine-Gauge Merino Turtleneck Knit",
    category: "top",
    categoryLabel: "Áo & Sơ Mi",
    collectionLabel: "MỚI · AUR-KNIT-004 · THU ĐÔNG 2026",
    badge: "MỚI",
    price: 3150000,
    priceText: "3.150.000₫",
    originalPriceText: "",
    ratingScore: "4.9",
    ratingCount: "(73 đánh giá)",
    shortDesc:
      "Áo len dệt gân mịn ôm nhẹ cơ thể, hoàn hảo để phối lớp bên trong áo khoác dạ hoặc blazer.",
    detailDesc:
      "Áo len dệt gân mịn ôm nhẹ cơ thể, hoàn hảo để phối lớp bên trong áo khoác dạ hoặc blazer. Cổ lọ gập đôi êm ái không gây cộm, điều hòa thân nhiệt tốt.",
    material: "100% Len Lông Cừu Merino Siêu Mịn (16-Gauge Extra-Fine Merino, 17.5 micron).",
    materialShort: "100% Len Lông Cừu Merino",
    materialKey: "wool",
    care: "Giặt tay bằng nước lạnh với dung dịch giặt len chuyên dụng; không vắt; trải phẳng trên khăn khô để hong ráo tự nhiên.",
    fit: "Ôm nhẹ cơ thể, độ co giãn tự nhiên. Người mẫu cao 1m68 mặc size S.",
    sizes: ["S", "M", "L", "XL"],
    cover: "/catalog-productdetail-imgs/merino_turtleneck_knit_cover.webp",
    order: 7,
    newest: 1,
    colors: ["ivory", "brown"],
    variants: [
      {
        color: "Yến Mạch (Oatmeal)",
        short: "YẾN MẠCH",
        swatch: "#DDD3C2",
        colorKey: "ivory",
        images: [
          { src: "/catalog-productdetail-imgs/merino_turtleneck_knit_front.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/merino_turtleneck_knit_cover.webp", label: "TOÀN BỘ PHOM" },
          { src: "/catalog-productdetail-imgs/merino_turtleneck_knit_detail.webp", label: "CỔ GÂN & MŨI DỆT" },
        ],
      },
      {
        color: "Nâu Espresso (Espresso Brown)",
        short: "NÂU ESPRESSO",
        swatch: "#4A3327",
        colorKey: "brown",
        images: [
          { src: "/catalog-productdetail-imgs/merino_turtleneck_knit_espresso_brown.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/merino_turtleneck_knit_detail.webp", label: "CỔ GÂN & MŨI DỆT" },
        ],
      },
    ],
    completeLook: ["signature-wool-coat", "pleated-wide-trouser", "atelier-calfskin-bag"],
  },
  "cashmere-black-coat": {
    slug: "cashmere-black-coat",
    sku: "AUR-COAT-005",
    name: "Áo Khoác Dạ Cashmere Đen",
    englishName: "Obsidian Black Merino Cashmere Coat",
    category: "coat",
    categoryLabel: "Áo Khoác",
    collectionLabel: "AUR-COAT-005 · ATELIER RESERVE",
    price: 7400000,
    priceText: "7.400.000₫",
    originalPriceText: "",
    ratingScore: "5.0",
    ratingCount: "(54 đánh giá)",
    shortDesc:
      "Phiên bản áo khoác dạ dài gam đen tuyền quyền lực với bề mặt lông mượt và độ rủ chuẩn xác.",
    detailDesc:
      "Phiên bản áo khoác dạ dài gam đen tuyền quyền lực với bề mặt lông mượt và độ rủ chuẩn xác. Phù hợp cả trang phục công sở lẫn khoác ngoài đầm dạ tiệc.",
    material: "80% Len Merino Úc · 20% Cashmere Nội Mông (600gsm Brushed Finish).",
    materialShort: "80% Merino · 20% Cashmere",
    materialKey: "wool",
    care: "Giặt khô chuyên nghiệp; chải nhẹ bề mặt bằng bàn chải lông ngựa mềm theo chiều sợi vải sau mỗi mùa.",
    fit: "Phom dài kiến trúc, vai cắt sắc nét. Người mẫu cao 1m68 mặc size S.",
    sizes: ["S", "M", "L", "XL"],
    cover: "/catalog-productdetail-imgs/cashmere_black_coat_cover.webp",
    order: 10,
    newest: 1,
    colors: ["black", "emerald"],
    variants: [
      {
        color: "Đen Tuyền (Obsidian Black)",
        short: "ĐEN TUYỀN",
        swatch: "#1A1715",
        colorKey: "black",
        images: [
          { src: "/catalog-productdetail-imgs/cashmere_black_coat_front.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/cashmere_black_coat_cover.webp", label: "TOÀN BỘ PHOM" },
          { src: "/catalog-productdetail-imgs/cashmere_black_coat_detail.webp", label: "BỀ MẶT CASHMERE & KHUY SỪNG" },
        ],
      },
      {
        color: "Xanh Ngọc Bích (Emerald Green)",
        short: "XANH NGỌC BÍCH",
        swatch: "#0D4A3A",
        colorKey: "emerald",
        images: [
          { src: "/catalog-productdetail-imgs/cashmere_black_coat_emerald_green.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/cashmere_black_coat_detail.webp", label: "BỀ MẶT CASHMERE & KHUY SỪNG" },
        ],
      },
    ],
    completeLook: ["draped-silk-midi-dress", "high-waist-tailored-trouser", "atelier-calfskin-bag"],
  },
  "ivory-linen-blazer": {
    slug: "ivory-linen-blazer",
    sku: "AUR-BLAZER-006",
    name: "Blazer Lanh Trắng Ngà",
    englishName: "Ivory French Linen Double-Breasted Blazer",
    category: "blazer",
    categoryLabel: "Blazer & Vest",
    collectionLabel: "BÁN CHẠY · AUR-BLAZER-006 · RESORT & OFFICE",
    badge: "BÁN CHẠY",
    price: 4850000,
    priceText: "4.850.000₫",
    originalPriceText: "",
    ratingScore: "4.9",
    ratingCount: "(112 đánh giá)",
    shortDesc:
      "Blazer phom vai chuẩn mực với ve áo cắt sắc nét, chất liệu linen dệt thoáng mát lý tưởng cho khí hậu nhiệt đới.",
    detailDesc:
      "Blazer phom vai chuẩn mực với ve áo cắt sắc nét, chất liệu linen dệt thoáng mát lý tưởng cho khí hậu nhiệt đới mà vẫn giữ độ đứng phom trang nhã.",
    material: "100% Linen Pháp Hữu Cơ (Normandy Flax Linen, lót nửa thân bằng lụa Habotai).",
    materialShort: "100% Linen Pháp Hữu Cơ",
    materialKey: "linen",
    care: "Giặt khô hoặc giặt tay nhẹ nước mát; là hơi ở nhiệt độ dành cho vải lanh khi còn hơi ẩm.",
    fit: "Phom vai chuẩn mực, dài ngang hông 71 cm. Người mẫu cao 1m68 mặc size S.",
    sizes: ["S", "M", "L", "XL"],
    cover: "/catalog-productdetail-imgs/ivory_linen_blazer_cover.webp",
    order: 2,
    newest: 2,
    colors: ["ivory", "black"],
    variants: [
      {
        color: "Trắng Ngà (Ivory)",
        short: "TRẮNG NGÀ",
        swatch: "#F3EFE6",
        colorKey: "ivory",
        images: [
          { src: "/catalog-productdetail-imgs/ivory_linen_blazer_front.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/ivory_linen_blazer_cover.webp", label: "TOÀN BỘ PHOM" },
          { src: "/catalog-productdetail-imgs/ivory_linen_blazer_detail.webp", label: "SỢI LINEN & KHUY SỪNG" },
        ],
      },
      {
        color: "Đen Tuyền (Obsidian Black)",
        short: "ĐEN TUYỀN",
        swatch: "#1A1715",
        colorKey: "black",
        images: [
          { src: "/catalog-productdetail-imgs/ivory_linen_blazer_obsidian_black.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/ivory_linen_blazer_detail.webp", label: "SỢI LINEN & KHUY SỪNG" },
        ],
      },
    ],
    completeLook: ["organic-poplin-shirt", "pleated-wide-trouser", "atelier-calfskin-bag"],
  },
  "emerald-silk-dress": {
    slug: "emerald-silk-dress",
    sku: "AUR-DRESS-007",
    name: "Đầm Lụa Ngọc Bích",
    englishName: "Emerald Mulberry Silk Bias-Cut Midi Dress",
    category: "dress",
    categoryLabel: "Đầm & Váy",
    collectionLabel: "BÁN CHẠY · AUR-DRESS-007 · EVENING SILK",
    badge: "BÁN CHẠY",
    price: 4200000,
    priceText: "4.200.000₫",
    originalPrice: 4600000,
    originalPriceText: "4.600.000₫",
    ratingScore: "4.9",
    ratingCount: "(94 đánh giá)",
    shortDesc:
      "Đầm lụa cắt chéo canh vải rủ tự nhiên, tôn đường nét thanh mảnh với gam xanh ngọc bích trứ danh.",
    detailDesc:
      "Đầm lụa cắt chéo canh vải rủ tự nhiên, tôn đường nét thanh mảnh với gam xanh ngọc bích trứ danh. Cổ đổ nhẹ phía trước và dây vai điều chỉnh tinh tế.",
    material: "100% Lụa Tơ Tằm Tự Nhiên 22 Momme (Mulberry Silk Charmeuse).",
    materialShort: "100% Lụa Tơ Tằm 22 Momme",
    materialKey: "silk",
    care: "Giặt khô chuyên nghiệp hoặc giặt tay nước lạnh với xà phòng pH trung tính; không vắt; phơi ngang trong bóng mát.",
    fit: "Cắt xéo canh vải 45°, dài midi 118 cm. Người mẫu cao 1m68 mặc size S.",
    sizes: ["S", "M", "L", "XL"],
    cover: "/catalog-productdetail-imgs/emerald_silk_dress_cover.webp",
    order: 4,
    newest: 2,
    colors: ["emerald", "ivory"],
    variants: [
      {
        color: "Xanh Ngọc Bích (Emerald)",
        short: "XANH NGỌC BÍCH",
        swatch: "#0D4A3A",
        colorKey: "emerald",
        images: [
          { src: "/catalog-productdetail-imgs/emerald_silk_dress_front.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/emerald_silk_dress_cover.webp", label: "TOÀN BỘ PHOM" },
          { src: "/catalog-productdetail-imgs/emerald_silk_dress_detail.webp", label: "LỤA CHARMEUSE & ĐƯỜNG MAY PHÁP" },
        ],
      },
      {
        color: "Trắng Ngà Champagne (Champagne Ivory)",
        short: "TRẮNG CHAMPAGNE",
        swatch: "#EDE4D3",
        colorKey: "ivory",
        images: [
          { src: "/catalog-productdetail-imgs/emerald_silk_dress_champagne_ivory.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/emerald_silk_dress_detail.webp", label: "LỤA CHARMEUSE & ĐƯỜNG MAY PHÁP" },
        ],
      },
    ],
    completeLook: ["cashmere-black-coat", "atelier-calfskin-bag", "ivory-linen-blazer"],
  },
  "tailored-linen-blazer": {
    slug: "tailored-linen-blazer",
    sku: "AUR-BLAZER-008",
    name: "Áo Khoác Linen Cắt May",
    englishName: "Tailored Linen-Wool Double-Breasted Blazer",
    category: "blazer",
    categoryLabel: "Blazer & Vest",
    collectionLabel: "MỚI · AUR-BLAZER-008 · ATELIER TAILORING",
    badge: "MỚI",
    price: 5150000,
    priceText: "5.150.000₫",
    originalPriceText: "",
    ratingScore: "4.8",
    ratingCount: "(61 đánh giá)",
    shortDesc:
      "Phom blazer hai hàng khuy cổ điển với chi tiết chiết eo nhẹ tạo dáng thanh lịch cho môi trường công sở.",
    detailDesc:
      "Phom blazer hai hàng khuy cổ điển với chi tiết chiết eo nhẹ tạo dáng thanh lịch cho môi trường công sở, hạn chế nhăn tốt hơn nhờ tỷ lệ pha len Merino.",
    material: "65% Linen Pháp · 35% Len Merino (Lightweight Tailoring Blend).",
    materialShort: "Linen Pha Len Merino",
    materialKey: "linen",
    care: "Giặt khô chuyên nghiệp; treo trên móc có đệm vai định hình.",
    fit: "Chiết eo nhẹ, hai hàng khuy cổ điển. Người mẫu cao 1m68 mặc size S.",
    sizes: ["S", "M", "L", "XL"],
    cover: "/catalog-productdetail-imgs/tailored_linen_blazer_cover.webp",
    order: 8,
    newest: 2,
    colors: ["ivory", "brown"],
    variants: [
      {
        color: "Trắng Sứ (Porcelain White)",
        short: "TRẮNG SỨ",
        swatch: "#F6F4EF",
        colorKey: "ivory",
        images: [
          { src: "/catalog-productdetail-imgs/tailored_linen_blazer_front.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/tailored_linen_blazer_cover.webp", label: "TOÀN BỘ PHOM" },
          { src: "/catalog-productdetail-imgs/tailored_linen_blazer_detail.webp", label: "TÚI NẮP & KHUY ĐÔI" },
        ],
      },
      {
        color: "Nâu Trầm (Deep Espresso)",
        short: "NÂU TRẦM",
        swatch: "#3E2B23",
        colorKey: "brown",
        images: [
          { src: "/catalog-productdetail-imgs/tailored_linen_blazer_deep_espresso.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/tailored_linen_blazer_detail.webp", label: "TÚI NẮP & KHUY ĐÔI" },
        ],
      },
    ],
    completeLook: ["organic-poplin-shirt", "high-waist-tailored-trouser", "atelier-calfskin-bag"],
  },
  "atelier-calfskin-bag": {
    slug: "atelier-calfskin-bag",
    sku: "AUR-BAG-009",
    name: "Túi Da Bê Thủ Công Atelier",
    englishName: "Atelier Full-Grain Calfskin Top-Handle Bag",
    category: "bag",
    categoryLabel: "Túi Xách",
    collectionLabel: "BÁN CHẠY · AUR-BAG-009 · LEATHER GOODS",
    badge: "BÁN CHẠY",
    price: 8500000,
    priceText: "8.500.000₫",
    originalPriceText: "",
    ratingScore: "5.0",
    ratingCount: "(89 đánh giá)",
    shortDesc:
      "Túi xách phom kiến trúc tối giản chế tác thủ công từ da bê Ý, sơn cạnh nhiều lớp và khâu tay mũi yên ngựa.",
    detailDesc:
      "Túi xách phom kiến trúc tối giản chế tác thủ công từ da bê Ý, sơn cạnh nhiều lớp và khâu tay mũi yên ngựa. Đựng vừa iPad Pro 11 inch và vật dụng công sở hằng ngày.",
    material: "Da Bê Nguyên Tấm Ý (Full-Grain Italian Calfskin), lót da lộn tự nhiên, khóa đồng mạ vàng champagne.",
    materialShort: "Da Bê Nguyên Tấm Ý",
    materialKey: "leather",
    care: "Lau bằng khăn mềm khô; dưỡng da 6 tháng/lần; cất trong túi vải dustbag đi kèm khi không sử dụng.",
    fit: "One Size (29 cm × 21 cm × 11 cm), kèm dây đeo vai tháo rời điều chỉnh độ dài.",
    sizes: ["One Size"],
    cover: "/catalog-productdetail-imgs/atelier_calfskin_bag_cover.webp",
    order: 9,
    newest: 2,
    colors: ["brown", "camel"],
    variants: [
      {
        color: "Nâu Espresso (Espresso)",
        short: "NÂU ESPRESSO",
        swatch: "#422B21",
        colorKey: "brown",
        images: [
          { src: "/catalog-productdetail-imgs/atelier_calfskin_bag_front.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/atelier_calfskin_bag_cover.webp", label: "TOÀN BỘ DÁNG TÚI" },
          { src: "/catalog-productdetail-imgs/atelier_calfskin_bag_detail.webp", label: "KHÓA ĐỒNG & ĐƯỜNG CHỈ" },
        ],
      },
      {
        color: "Nâu Da Bò (Cognac Tan)",
        short: "NÂU DA BÒ",
        swatch: "#9B5B32",
        colorKey: "camel",
        images: [
          { src: "/catalog-productdetail-imgs/atelier_calfskin_bag_cognac_tan.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/atelier_calfskin_bag_detail.webp", label: "KHÓA ĐỒNG & ĐƯỜNG CHỈ" },
        ],
      },
    ],
    completeLook: ["signature-wool-coat", "ivory-linen-blazer", "pleated-wide-trouser"],
  },
  "pleated-wide-trouser": {
    slug: "pleated-wide-trouser",
    sku: "AUR-TROUSER-010",
    name: "Quần Âu Ống Suông Xếp Ly",
    englishName: "Double-Pleated Wide-Leg Wool-Tencel Trousers",
    category: "trouser",
    categoryLabel: "Quần Âu",
    collectionLabel: "AUR-TROUSER-010 · TAILORED BOTTOMS",
    price: 2850000,
    priceText: "2.850.000₫",
    originalPrice: 3100000,
    originalPriceText: "3.100.000₫",
    ratingScore: "4.9",
    ratingCount: "(104 đánh giá)",
    shortDesc:
      "Quần cạp cao xếp ly đôi tạo hiệu ứng kéo dài đôi chân và độ rủ mềm mại theo từng bước đi.",
    detailDesc:
      "Quần cạp cao xếp ly đôi tạo hiệu ứng kéo dài đôi chân và độ rủ mềm mại theo từng bước đi. Cạp quần giấu móc cài gọn gàng, túi xéo hai bên.",
    material: "60% Len Merino Nhẹ · 40% Tencel Lyocell Thoáng Khí.",
    materialShort: "Len Pha Tencel Thoáng Nhẹ",
    materialKey: "wool",
    care: "Giặt khô hoặc giặt tay nước lạnh; treo kẹp cạp quần theo chiều dọc để giữ nếp ly thẳng.",
    fit: "Cạp cao, ống suông dài 104 cm. Người mẫu cao 1m68 mặc size S.",
    sizes: ["S", "M", "L", "XL"],
    cover: "/catalog-productdetail-imgs/pleated_wide_trouser_cover.webp",
    order: 6,
    newest: 3,
    colors: ["stone", "black"],
    variants: [
      {
        color: "Xám Đá (Slate Stone)",
        short: "XÁM ĐÁ",
        swatch: "#6F7378",
        colorKey: "stone",
        images: [
          { src: "/catalog-productdetail-imgs/pleated_wide_trouser_front.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/pleated_wide_trouser_cover.webp", label: "TOÀN BỘ PHOM" },
          { src: "/catalog-productdetail-imgs/pleated_wide_trouser_detail.webp", label: "LY ĐÔI & BẢN CẠP CAO" },
        ],
      },
      {
        color: "Đen Tuyền (Obsidian Black)",
        short: "ĐEN TUYỀN",
        swatch: "#1A1715",
        colorKey: "black",
        images: [
          { src: "/catalog-productdetail-imgs/pleated_wide_trouser_obsidian_black.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/pleated_wide_trouser_detail.webp", label: "LY ĐÔI & BẢN CẠP CAO" },
        ],
      },
    ],
    completeLook: ["merino-turtleneck-knit", "ivory-linen-blazer", "atelier-calfskin-bag"],
  },
  "draped-silk-midi-dress": {
    slug: "draped-silk-midi-dress",
    sku: "AUR-DRESS-011",
    name: "Đầm Midi Lụa Xếp Nếp",
    englishName: "Draped-Waist Satin Silk Midi Dress",
    category: "dress",
    categoryLabel: "Đầm & Váy",
    collectionLabel: "AUR-DRESS-011 · EVENING SILK",
    price: 4650000,
    priceText: "4.650.000₫",
    originalPriceText: "",
    ratingScore: "4.9",
    ratingCount: "(68 đánh giá)",
    shortDesc:
      "Đầm midi xếp nếp eo tinh tế dành cho những buổi tiệc tối hoặc sự kiện nghệ thuật.",
    detailDesc:
      "Đầm midi xếp nếp eo tinh tế dành cho những buổi tiệc tối hoặc sự kiện nghệ thuật. Phần xếp nếp thủ công giúp tôn vòng eo tự nhiên mà vẫn thoải mái khi di chuyển.",
    material: "100% Lụa Satin Cao Cấp (Heavy Silk Satin 25 Momme).",
    materialShort: "Lụa Satin Cao Cấp 25 Momme",
    materialKey: "silk",
    care: "Giặt khô chuyên nghiệp; là hơi mặt trái ở nhiệt độ thấp nhất dành cho lụa.",
    fit: "Ôm nhẹ phần eo xếp nếp, tùng váy rủ chữ A. Người mẫu cao 1m68 mặc size S.",
    sizes: ["S", "M", "L", "XL"],
    cover: "/catalog-productdetail-imgs/draped_silk_midi_dress_cover.webp",
    order: 11,
    newest: 3,
    colors: ["ivory", "stone"],
    variants: [
      {
        color: "Trắng Ngà (Ivory)",
        short: "TRẮNG NGÀ",
        swatch: "#F3EFE6",
        colorKey: "ivory",
        images: [
          { src: "/catalog-productdetail-imgs/draped_silk_midi_dress_front.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/draped_silk_midi_dress_cover.webp", label: "TOÀN BỘ PHOM" },
          { src: "/catalog-productdetail-imgs/draped_silk_midi_dress_detail.webp", label: "XẾP NẾP EO & LỤA SATIN" },
        ],
      },
      {
        color: "Xám Nâu Taupe (Slate Taupe)",
        short: "XÁM NÂU TAUPE",
        swatch: "#8D847B",
        colorKey: "stone",
        images: [
          { src: "/catalog-productdetail-imgs/draped_silk_midi_dress_slate_taupe.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/draped_silk_midi_dress_detail.webp", label: "XẾP NẾP EO & LỤA SATIN" },
        ],
      },
    ],
    completeLook: ["cashmere-black-coat", "atelier-calfskin-bag", "tailored-linen-blazer"],
  },
  "high-waist-tailored-trouser": {
    slug: "high-waist-tailored-trouser",
    sku: "AUR-TROUSER-012",
    name: "Quần Âu Cạp Cao Thanh Lịch",
    englishName: "High-Waist Straight Cotton-Twill Tailored Trousers",
    category: "trouser",
    categoryLabel: "Quần Âu",
    collectionLabel: "AUR-TROUSER-012 · TAILORED BOTTOMS",
    price: 2650000,
    priceText: "2.650.000₫",
    originalPriceText: "",
    ratingScore: "4.8",
    ratingCount: "(79 đánh giá)",
    shortDesc:
      "Quần âu ống đứng thanh thoát với đường ly giữa sắc nét, dễ dàng kết hợp cùng sơ mi poplin hoặc blazer.",
    detailDesc:
      "Quần âu ống đứng thanh thoát với đường ly giữa sắc nét, dễ dàng kết hợp cùng sơ mi poplin hoặc blazer cho môi trường công sở hằng ngày.",
    material: "98% Cotton Twill Đứng Phom · 2% Elastane Co Giãn Nhẹ.",
    materialShort: "Cotton Twill Đứng Phom",
    materialKey: "cotton",
    care: "Giặt máy chế độ nhẹ dưới 30°C; ủi hơi theo đường ly chính giữa để giữ phom sắc nét.",
    fit: "Ống đứng thanh thoát, dài 101 cm. Người mẫu cao 1m68 mặc size S.",
    sizes: ["S", "M", "L", "XL"],
    cover: "/catalog-productdetail-imgs/high_waist_tailored_trouser_cover.webp",
    order: 12,
    newest: 3,
    colors: ["black", "stone"],
    variants: [
      {
        color: "Đen Tuyền (Obsidian Black)",
        short: "ĐEN TUYỀN",
        swatch: "#1A1715",
        colorKey: "black",
        images: [
          { src: "/catalog-productdetail-imgs/high_waist_tailored_trouser_front.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/high_waist_tailored_trouser_cover.webp", label: "TOÀN BỘ PHOM" },
          { src: "/catalog-productdetail-imgs/high_waist_tailored_trouser_detail.webp", label: "ĐƯỜNG LY GIỮA & TÚI CHÉO" },
        ],
      },
      {
        color: "Xám Đá (Slate Stone)",
        short: "XÁM ĐÁ",
        swatch: "#6F7378",
        colorKey: "stone",
        images: [
          { src: "/catalog-productdetail-imgs/high_waist_tailored_trouser_slate_stone.webp", label: "CHÍNH DIỆN" },
          { src: "/catalog-productdetail-imgs/high_waist_tailored_trouser_detail.webp", label: "ĐƯỜNG LY GIỮA & TÚI CHÉO" },
        ],
      },
    ],
    completeLook: ["organic-poplin-shirt", "tailored-linen-blazer", "atelier-calfskin-bag"],
  },
};

export const PRODUCT_LIST: Product[] = SLUG_ORDER.map((slug) => PRODUCTS[slug]);

export interface ProductReview {
  id: string;
  author: string;
  date: string;
  verified: boolean;
  rating: number;
  meta: string;
  content: string;
}

export const DEFAULT_REVIEWS: ProductReview[] = [
  {
    id: "rev-1",
    author: "Nguyễn Minh Châu",
    date: "12/11/2026",
    verified: true,
    rating: 5,
    meta: "Size S · Nâu Lạc Đà",
    content:
      "Chất dạ len rất mịn và nhẹ, mặc vào đứng phom ngay mà không bị nặng vai. Mình cao 1m62 mặc size S vừa vặn, phối với quần âu trắng ngà đi làm rất sang.",
  },
  {
    id: "rev-2",
    author: "Trần Thảo Vy",
    date: "04/11/2026",
    verified: true,
    rating: 5,
    meta: "Size M · Xanh Ngọc Bích",
    content:
      "Đường khâu tay ở ve áo và đai eo cực kỳ chỉn chu. Đóng gói hộp quà AURELLE thơm nhẹ mùi gỗ tuyết tùng, rất xứng đáng với giá tiền.",
  },
  {
    id: "rev-3",
    author: "Lê Hoàng Anh",
    date: "28/10/2026",
    verified: true,
    rating: 5,
    meta: "Size S · Đen Tuyền",
    content:
      "Thiết kế tối giản vượt thời gian, dễ phối từ công sở đến tiệc tối. Mình đã mua thêm một chiếc blazer lanh để mặc giao mùa.",
  },
];

export const SIZE_CHART_ROWS = [
  { size: "S", bust: "82 – 85", waist: "64 – 67", hip: "88 – 91", height: "155 – 163 cm" },
  { size: "M", bust: "86 – 89", waist: "68 – 71", hip: "92 – 95", height: "160 – 168 cm" },
  { size: "L", bust: "90 – 94", waist: "72 – 76", hip: "96 – 100", height: "165 – 172 cm" },
  { size: "XL", bust: "95 – 99", waist: "77 – 81", hip: "101 – 105", height: "168 – 176 cm" },
];
