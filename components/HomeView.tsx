"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Heart,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useStore } from "@/components/StoreProvider";
import { EDITORIAL_IMAGES } from "@/data/editorial";
import { PRODUCTS } from "@/data/products";
import { cn, formatVND } from "@/lib/utils";

const HERO_SLIDES = [
  {
    eyebrow: "BỘ SƯU TẬP MỚI",
    title: "PHOM DÁNG CHO MỌI MÙA",
    desc: "Những thiết kế tinh giản cho tủ đồ có chủ đích. Đường cắt may kiến trúc trên nền vải lanh và len tự nhiên thoáng nhẹ.",
    cta: "KHÁM PHÁ BỘ SƯU TẬP",
    href: "/collections",
    img: EDITORIAL_IMAGES["Người mẫu Việt Nam trong thiết kế blazer trắng ngà và quần âu ống suông"],
    alt: "Người mẫu Việt Nam trong thiết kế blazer trắng ngà và quần âu ống suông",
  },
  {
    eyebrow: "ẤN PHẨM DẠ TIỆC",
    title: "LỤA MỀM & SẮC NGỌC",
    desc: "Đầm lụa tơ tằm cắt xéo tôn dáng trên nền xanh ngọc bích trầm lắng, đồng hành từ triển lãm nghệ thuật đến những buổi tối tinh tế.",
    cta: "XEM BỘ SƯU TẬP LỤA",
    href: "/catalog?cat=dress",
    img: EDITORIAL_IMAGES["Người mẫu Việt Nam trong đầm lụa xanh ngọc bích"],
    alt: "Người mẫu Việt Nam trong đầm lụa xanh ngọc bích",
  },
  {
    eyebrow: "THỜI TRANG ĐÔ THỊ",
    title: "ĐƯỜNG NÉT KIẾN TRÚC",
    desc: "Áo khoác trench gabardine nhẹ thoáng và quần ống rộng thanh thoát cho nhịp sống hiện đại tại Sài Gòn và Hà Nội.",
    cta: "MUA SẮM ÁO KHOÁC",
    href: "/catalog?cat=coat",
    img: EDITORIAL_IMAGES["Người mẫu Việt Nam trong áo khoác trench dáng dài"],
    alt: "Người mẫu Việt Nam trong áo khoác trench dáng dài",
  },
];

const TRENDING_PRODUCTS = [
  {
    slug: "ivory-linen-blazer",
    name: "Blazer Lanh Trắng Ngà",
    price: 4850000,
    priceText: "4.850.000₫",
    badge: "BÁN CHẠY",
    tab: "best",
    img: "/images/products/ivory_linen_blazer_cover.webp",
    hoverImg: "/images/products/ivory_linen_blazer_detail.webp",
    desc: "Cắt may tỉ mỉ từ vải lanh pha len thoáng nhẹ, nút sừng tự nhiên và ve áo sắc nét.",
    swatches: ["#F3EFE6", "#1A1715"],
  },
  {
    slug: "signature-wool-coat",
    name: "Áo Khoác Dạ Dáng Suông Signature",
    price: 6900000,
    priceText: "6.900.000₫",
    badge: "MỚI",
    tab: "new",
    img: "/images/products/signature_wool_coat_cover.webp",
    hoverImg: "/images/products/signature_wool_coat_detail.webp",
    desc: "Áo khoác dạ len hai mặt khâu tay tỉ mỉ, giữ ấm nhẹ nhàng với đai thắt eo mềm mại.",
    swatches: ["#B98D57", "#1A1715", "#0D4A3A"],
  },
  {
    slug: "pleated-wide-trouser",
    name: "Quần Âu Ống Suông Xếp Ly",
    price: 2850000,
    priceText: "2.850.000₫",
    originalPriceText: "3.100.000₫",
    tab: "clothing",
    img: "/images/products/pleated_wide_trouser_cover.webp",
    hoverImg: "/images/products/pleated_wide_trouser_detail.webp",
    desc: "Quần cạp cao xếp ly đôi tạo hiệu ứng kéo dài đôi chân, chất liệu thoáng nhẹ.",
    swatches: ["#6F7378", "#1A1715"],
  },
  {
    slug: "emerald-silk-dress",
    name: "Đầm Lụa Ngọc Bích",
    price: 4200000,
    priceText: "4.200.000₫",
    originalPriceText: "4.600.000₫",
    badge: "BÁN CHẠY",
    tab: "best",
    img: "/images/products/emerald_silk_dress_cover.webp",
    hoverImg: "/images/products/emerald_silk_dress_detail.webp",
    desc: "100% lụa tơ tằm cắt chéo canh vải rủ tự nhiên, tôn đường nét thanh mảnh.",
    swatches: ["#0D4A3A", "#EDE4D3"],
  },
  {
    slug: "atelier-calfskin-bag",
    name: "Túi Da Bê Thủ Công Atelier",
    price: 8500000,
    priceText: "8.500.000₫",
    badge: "BÁN CHẠY",
    tab: "accessories",
    img: "/images/products/atelier_calfskin_bag_cover.webp",
    hoverImg: "/images/products/atelier_calfskin_bag_detail.webp",
    desc: "Da bê nguyên tấm Ý chế tác thủ công, sơn cạnh tỉ mỉ và khóa đồng tinh giản.",
    swatches: ["#422B21", "#9B5B32"],
  },
  {
    slug: "slate-trench-coat",
    name: "Áo Khoác Trench Minh Thư",
    price: 5900000,
    priceText: "5.900.000₫",
    badge: "MỚI",
    tab: "new",
    img: "/images/products/slate_trench_coat_cover.webp",
    hoverImg: "/images/products/slate_trench_coat_detail.webp",
    desc: "Thiết kế trench coat cổ điển với đường cắt raglan linh hoạt cho ngày giao mùa.",
    swatches: ["#5B646D", "#B98D57"],
  },
  {
    slug: "tailored-linen-blazer",
    name: "Áo Khoác Linen Cắt May",
    price: 5150000,
    priceText: "5.150.000₫",
    badge: "MỚI",
    tab: "new",
    img: "/images/products/tailored_linen_blazer_cover.webp",
    hoverImg: "/images/products/tailored_linen_blazer_detail.webp",
    desc: "Blazer hai hàng khuy chiết eo nhẹ từ linen Pháp pha len Merino hạn chế nhăn.",
    swatches: ["#F6F4EF", "#3E2B23"],
  },
  {
    slug: "draped-silk-midi-dress",
    name: "Đầm Midi Lụa Xếp Nếp",
    price: 4650000,
    priceText: "4.650.000₫",
    badge: "BÁN CHẠY",
    tab: "best",
    img: "/images/products/draped_silk_midi_dress_cover.webp",
    hoverImg: "/images/products/draped_silk_midi_dress_detail.webp",
    desc: "Lụa satin cao cấp 25 Momme xếp nếp eo thủ công tôn đường cong thanh lịch.",
    swatches: ["#F3EFE6", "#8D847B"],
  },
];

const HOME_FAQS = [
  {
    id: "faq-size",
    category: "sizing",
    question: "Làm thế nào để chọn đúng size hoặc đặt chỉnh sửa số đo tại Atelier?",
    answer:
      "Mỗi thiết kế AURELLE đều có bảng quy đổi chi tiết (ngực, eo, mông, chiều cao gợi ý) ngay tại trang sản phẩm. Nếu số đo của bạn nằm giữa hai size, Atelier hỗ trợ chỉnh sửa chiều dài tay, gấu quần hoặc eo miễn phí trong vòng 30 ngày tại boutique Quận 1 (TP.HCM) và Hoàn Kiếm (Hà Nội).",
  },
  {
    id: "faq-material",
    category: "care",
    question: "Chất liệu lụa tơ tằm 22–25 Momme và len Merino nên bảo quản ra sao?",
    answer:
      "Với lụa tơ tằm và áo khoác dạ len Merino hai mặt, AURELLE khuyến nghị giặt khô chuyên nghiệp (Dry Clean Only) hoặc giặt tay bằng nước lạnh với dung dịch pH trung tính, không vắt xoắn và phơi ngang trong bóng râm để giữ nguyên độ bóng mượt và phom dáng.",
  },
  {
    id: "faq-shipping",
    category: "shipping",
    question: "Thời gian giao hàng và quy cách đóng gói hộp quà của AURELLE?",
    answer:
      "Mọi đơn hàng từ 3.000.000₫ được miễn phí vận chuyển toàn quốc trong 2–3 ngày làm việc. Tại nội thành TP.HCM và Hà Nội, bạn có thể chọn giao hỏa tốc trong 4 giờ. Tất cả thiết kế đều được đặt trong hộp giấy mỹ thuật bọc giấy lụa thơm và kèm thiệp viết tay theo yêu cầu.",
  },
  {
    id: "faq-return",
    category: "shipping",
    question: "Chính sách đổi size và hoàn trả trong 30 ngày hoạt động như thế nào?",
    answer:
      "Bạn có thể đổi sang size hoặc mẫu khác trong vòng 30 ngày kể từ khi nhận hàng với điều kiện sản phẩm còn nguyên tem mác, chưa qua sử dụng hay giặt ủi. Đội ngũ giao nhận của AURELLE hỗ trợ thu hồi tận nơi miễn phí cho lần đổi size đầu tiên.",
  },
  {
    id: "faq-linen",
    category: "care",
    question: "Vải Linen Pháp có bị nhăn nhiều khi mặc đi làm cả ngày không?",
    answer:
      "Các dòng blazer và vest công sở của AURELLE sử dụng sợi lanh Normandy dệt mật độ cao hoặc pha tỷ lệ len Merino 35%, giúp bề mặt thoáng khí phù hợp khí hậu nhiệt đới nhưng vẫn giữ độ đứng phom sắc nét và hạn chế nếp nhăn đáng kể.",
  },
  {
    id: "faq-prive",
    category: "sizing",
    question: "Thành viên AURELLE Privé nhận được những đặc quyền gì?",
    answer:
      "Thành viên AURELLE Privé được lưu hồ sơ số đo riêng, ưu tiên đặt trước các phiên bản giới hạn (Atelier Reserve), chỉnh sửa số đo miễn phí trọn đời và hưởng dịch vụ chăm sóc hấp ủi định kỳ tại showroom.",
  },
] as const;

const SHOP_BY_LOOKS = [
  {
    id: "look-1",
    num: "01",
    href: "/lookbook#look-office",
    title: "CÔNG SỞ THANH LỊCH",
    subtitle: "Blazer lanh, quần âu suông, túi da bê.",
    total: 16200000,
    img: EDITORIAL_IMAGES["01 Công Sở Kiến Trúc"],
    items: [
      {
        slug: "ivory-linen-blazer",
        name: "Blazer Lanh Trắng Ngà",
        price: 4850000,
        img: PRODUCTS["ivory-linen-blazer"].cover,
      },
      {
        slug: "pleated-wide-trouser",
        name: "Quần Âu Ống Suông Xếp Ly",
        price: 2850000,
        img: PRODUCTS["pleated-wide-trouser"].cover,
      },
      {
        slug: "atelier-calfskin-bag",
        name: "Túi Da Bê Thủ Công Atelier",
        price: 8500000,
        img: PRODUCTS["atelier-calfskin-bag"].cover,
      },
    ],
  },
  {
    id: "look-2",
    num: "02",
    href: "/lookbook#look-street",
    title: "DẠO PHỐ TINH TẾ",
    subtitle: "Trench coat xám đá, quần âu ống suông.",
    total: 8750000,
    img: EDITORIAL_IMAGES["02 Dạo Phố Tinh Tế"],
    items: [
      {
        slug: "slate-trench-coat",
        name: "Áo Khoác Trench Minh Thư",
        price: 5900000,
        img: PRODUCTS["slate-trench-coat"].cover,
      },
      {
        slug: "pleated-wide-trouser",
        name: "Quần Âu Ống Suông Xếp Ly",
        price: 2850000,
        img: PRODUCTS["pleated-wide-trouser"].cover,
      },
    ],
  },
  {
    id: "look-3",
    num: "03",
    href: "/lookbook#look-gathering",
    title: "HỌP MẶT CUỐI TUẦN",
    subtitle: "Len cổ lọ Merino, blazer lanh, túi da bê.",
    total: 16500000,
    img: EDITORIAL_IMAGES["03 Họp Mặt & Cuối Tuần"],
    items: [
      {
        slug: "ivory-linen-blazer",
        name: "Blazer Lanh Trắng Ngà",
        price: 4850000,
        img: PRODUCTS["ivory-linen-blazer"].cover,
      },
      {
        slug: "merino-turtleneck-knit",
        name: "Áo Len Cổ Lọ Merino",
        price: 3150000,
        img: PRODUCTS["merino-turtleneck-knit"].cover,
      },
      {
        slug: "atelier-calfskin-bag",
        name: "Túi Da Bê Thủ Công Atelier",
        price: 8500000,
        img: PRODUCTS["atelier-calfskin-bag"].cover,
      },
    ],
  },
  {
    id: "look-4",
    num: "04",
    href: "/lookbook#look-evening",
    title: "DẠ TIỆC TỐI GIẢN",
    subtitle: "Đầm lụa ngọc bích cắt xéo & túi xách da.",
    total: 12700000,
    img: EDITORIAL_IMAGES["04 Dạ Tiệc Tối Giản"],
    items: [
      {
        slug: "emerald-silk-dress",
        name: "Đầm Lụa Ngọc Bích",
        price: 4200000,
        img: PRODUCTS["emerald-silk-dress"].cover,
      },
      {
        slug: "atelier-calfskin-bag",
        name: "Túi Da Bê Thủ Công Atelier",
        price: 8500000,
        img: PRODUCTS["atelier-calfskin-bag"].cover,
      },
    ],
  },
];

const NEW_ARRIVALS = [
  {
    slug: "slate-trench-coat",
    name: "Áo Khoác Trench Minh Thư",
    sub: "Gabardine Cotton Xám Đá",
    price: 5900000,
    img: "/images/products/slate_trench_coat_cover.webp",
  },
  {
    slug: "organic-poplin-shirt",
    name: "Áo Sơ Mi Poplin Hữu Cơ",
    sub: "Cotton Trắng Ngà",
    price: 2350000,
    img: "/images/products/organic_poplin_shirt_cover.webp",
  },
  {
    slug: "merino-turtleneck-knit",
    name: "Áo Len Cổ Lọ Merino",
    sub: "Len Merino Màu Yến Mạch",
    price: 3150000,
    img: "/images/products/merino_turtleneck_knit_cover.webp",
  },
  {
    slug: "tailored-linen-blazer",
    name: "Áo Khoác Linen Cắt May",
    sub: "Linen Pha Len Trắng Sứ",
    price: 5150000,
    img: "/images/products/tailored_linen_blazer_cover.webp",
  },
  {
    slug: "emerald-silk-dress",
    name: "Đầm Lụa Ngọc Bích",
    sub: "Lụa Tơ Tằm Xanh Ngọc Bích",
    price: 4200000,
    img: "/images/products/emerald_silk_dress_cover.webp",
  },
  {
    slug: "pleated-wide-trouser",
    name: "Quần Âu Ống Suông Xếp Ly",
    sub: "Len Lụa Pha Xám Đá",
    price: 2850000,
    img: "/images/products/pleated_wide_trouser_cover.webp",
  },
  {
    slug: "cashmere-black-coat",
    name: "Áo Khoác Dạ Cashmere Đen",
    sub: "Merino & Cashmere Đen Tuyền",
    price: 7400000,
    img: "/images/products/cashmere_black_coat_cover.webp",
  },
  {
    slug: "draped-silk-midi-dress",
    name: "Đầm Midi Lụa Xếp Nếp",
    sub: "Lụa Satin Trắng Ngà",
    price: 4650000,
    img: "/images/products/draped_silk_midi_dress_cover.webp",
  },
];

const TYPE_PRODUCTS = [
  {
    slug: "signature-wool-coat",
    name: "Áo Khoác Dạ Dáng Suông Signature",
    type: "coat",
    price: 6900000,
    img: "/images/products/signature_wool_coat_front.webp",
  },
  {
    slug: "slate-trench-coat",
    name: "Áo Khoác Trench Minh Thư",
    type: "coat",
    price: 5900000,
    img: "/images/products/slate_trench_coat_front.webp",
  },
  {
    slug: "cashmere-black-coat",
    name: "Áo Khoác Dạ Cashmere Đen",
    type: "coat",
    price: 7400000,
    img: "/images/products/cashmere_black_coat_front.webp",
  },
  {
    slug: "ivory-linen-blazer",
    name: "Blazer Lanh Trắng Ngà",
    type: "blazer",
    price: 4850000,
    img: "/images/products/ivory_linen_blazer_front.webp",
  },
  {
    slug: "tailored-linen-blazer",
    name: "Áo Khoác Linen Cắt May",
    type: "blazer",
    price: 5150000,
    img: "/images/products/tailored_linen_blazer_front.webp",
  },
  {
    slug: "organic-poplin-shirt",
    name: "Áo Sơ Mi Poplin Hữu Cơ",
    type: "shirt",
    price: 2350000,
    img: "/images/products/organic_poplin_shirt_front.webp",
  },
  {
    slug: "merino-turtleneck-knit",
    name: "Áo Len Cổ Lọ Merino",
    type: "shirt",
    price: 3150000,
    img: "/images/products/merino_turtleneck_knit_front.webp",
  },
  {
    slug: "pleated-wide-trouser",
    name: "Quần Âu Ống Suông Xếp Ly",
    type: "trouser",
    price: 2850000,
    img: "/images/products/pleated_wide_trouser_front.webp",
  },
  {
    slug: "high-waist-tailored-trouser",
    name: "Quần Âu Cạp Cao Thanh Lịch",
    type: "trouser",
    price: 2650000,
    img: "/images/products/high_waist_tailored_trouser_front.webp",
  },
  {
    slug: "emerald-silk-dress",
    name: "Đầm Lụa Ngọc Bích",
    type: "dress",
    price: 4200000,
    img: "/images/products/emerald_silk_dress_front.webp",
  },
  {
    slug: "draped-silk-midi-dress",
    name: "Đầm Midi Lụa Xếp Nếp",
    type: "dress",
    price: 4650000,
    img: "/images/products/draped_silk_midi_dress_front.webp",
  },
  {
    slug: "atelier-calfskin-bag",
    name: "Túi Da Bê Thủ Công Atelier",
    type: "bag",
    price: 8500000,
    img: "/images/products/atelier_calfskin_bag_front.webp",
  },
];

export default function HomeView() {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView, showToast } = useStore();
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [trendingTab, setTrendingTab] = useState<"all" | "best" | "new" | "clothing" | "accessories">("all");
  const [typeTab, setTypeTab] = useState<string>("all");
  const [faqCategory, setFaqCategory] = useState<"all" | "sizing" | "care" | "shipping">("all");
  const [openFaqId, setOpenFaqId] = useState<string>("faq-size");
  const [showTop, setShowTop] = useState(false);

  const heroTouchStartX = useRef<number | null>(null);
  const arrivalsRef = useRef<HTMLDivElement>(null);
  const arrivalsTargetRef = useRef<number | null>(null);
  const [arrivalsProgress, setArrivalsProgress] = useState(25);
  const [arrivalsCanPrev, setArrivalsCanPrev] = useState(false);
  const [arrivalsCanNext, setArrivalsCanNext] = useState(true);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (heroPaused) return;
    const timer = setTimeout(() => {
      setHeroIdx((i) => (i + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearTimeout(timer);
  }, [heroPaused, heroIdx]);

  const goHeroPrev = () => setHeroIdx((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goHeroNext = () => setHeroIdx((i) => (i + 1) % HERO_SLIDES.length);

  const filteredTrending =
    trendingTab === "all"
      ? TRENDING_PRODUCTS
      : TRENDING_PRODUCTS.filter((p) => {
          if (trendingTab === "best") return p.badge === "BÁN CHẠY" || p.tab === "best";
          if (trendingTab === "new") return p.badge === "MỚI" || p.tab === "new";
          if (trendingTab === "clothing") return p.tab !== "accessories";
          return p.tab === "accessories";
        });

  const filteredTypes =
    typeTab === "all"
      ? TYPE_PRODUCTS.slice(0, 8)
      : TYPE_PRODUCTS.filter((p) => p.type === typeTab);

  const filteredFaqs =
    faqCategory === "all"
      ? HOME_FAQS
      : HOME_FAQS.filter((item) => item.category === faqCategory);

  const handleArrivalsScroll = useCallback(() => {
    const el = arrivalsRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 4) {
      setArrivalsProgress(100);
      setArrivalsCanPrev(false);
      setArrivalsCanNext(false);
      return;
    }
    const ratio = el.scrollLeft / max;
    setArrivalsProgress(Math.min(100, Math.max(20, 20 + ratio * 80)));
    setArrivalsCanPrev(el.scrollLeft > 8);
    setArrivalsCanNext(el.scrollLeft < max - 8);
    if (arrivalsTargetRef.current !== null && Math.abs(el.scrollLeft - arrivalsTargetRef.current) < 12) {
      arrivalsTargetRef.current = null;
    }
  }, []);

  useEffect(() => {
    const el = arrivalsRef.current;
    handleArrivalsScroll();
    window.addEventListener("resize", handleArrivalsScroll);
    let ro: ResizeObserver | null = null;
    if (el && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => handleArrivalsScroll());
      ro.observe(el);
    }
    return () => {
      window.removeEventListener("resize", handleArrivalsScroll);
      ro?.disconnect();
    };
  }, [handleArrivalsScroll]);

  const scrollArrivals = (dir: -1 | 1) => {
    const el = arrivalsRef.current;
    if (!el) return;
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    const firstCard = el.querySelector("article") as HTMLElement | null;
    const gap = typeof window !== "undefined" && window.innerWidth >= 640 ? 24 : 16;
    const unitStep = firstCard ? firstCard.offsetWidth + gap : Math.max(240, el.clientWidth);
    const base = arrivalsTargetRef.current ?? el.scrollLeft;
    const snappedSlot = Math.round(base / unitStep) + dir;
    const target = Math.min(max, Math.max(0, Math.round(snappedSlot * unitStep)));
    arrivalsTargetRef.current = target;
    el.scrollTo({ left: target, behavior: "smooth" });
    const ratio = max > 0 ? target / max : 1;
    setArrivalsProgress(Math.min(100, Math.max(20, 20 + ratio * 80)));
    setArrivalsCanPrev(target > 8);
    setArrivalsCanNext(target < max - 8);
  };

  const handleArrivalsProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = arrivalsRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    const target = Math.round(max * pct);
    arrivalsTargetRef.current = target;
    el.scrollTo({ left: target, behavior: "smooth" });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <SiteHeader transparentOnTop />

      <main className="flex-1">
        {/* SECTION 01 — EDITORIAL HERO SLIDER */}
        <section
          aria-label="Editorial Hero Showcase"
          aria-roledescription="carousel"
          tabIndex={0}
          onMouseEnter={() => setHeroPaused(true)}
          onMouseLeave={() => setHeroPaused(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") goHeroPrev();
            if (e.key === "ArrowRight") goHeroNext();
          }}
          onTouchStart={(e) => {
            heroTouchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (heroTouchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? heroTouchStartX.current;
            const diff = heroTouchStartX.current - endX;
            if (Math.abs(diff) > 40) {
              if (diff > 0) goHeroNext();
              else goHeroPrev();
            }
            heroTouchStartX.current = null;
          }}
          className="relative w-full bg-soft-cream pt-16 sm:pt-20 overflow-hidden focus:outline-none"
        >
          <div className="max-w-[1440px] mx-auto relative min-h-[540px] md:min-h-[640px] lg:min-h-[700px]">
            {HERO_SLIDES.map((s, idx) => {
              const isActive = idx === heroIdx;
              return (
                <article
                  key={s.title}
                  aria-hidden={!isActive}
                  className={cn(
                    "grid grid-cols-1 lg:grid-cols-12 items-center bg-soft-cream transition-all duration-500 ease-out",
                    isActive
                      ? "relative opacity-100 translate-x-0 z-10 pointer-events-auto"
                      : "absolute inset-0 opacity-0 translate-x-3 z-0 pointer-events-none"
                  )}
                >
                  <div className="lg:col-span-5 z-10 bg-soft-cream px-page-margin-mobile md:px-page-margin pt-5 pb-20 lg:py-0 order-2 lg:order-1 text-center lg:text-left flex flex-col items-center lg:items-start">
                    <p className="font-label text-label-md sm:text-label-lg uppercase tracking-widest text-primary mb-2.5 sm:mb-gutter-md">
                      {s.eyebrow}
                    </p>
                    {idx === 0 ? (
                      <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-deep-charcoal uppercase text-balance mb-3 sm:mb-gutter-md">
                        {s.title}
                      </h1>
                    ) : (
                      <h2 className="font-display text-display-xl-mobile lg:text-display-xl text-deep-charcoal uppercase text-balance mb-3 sm:mb-gutter-md">
                        {s.title}
                      </h2>
                    )}
                    <p className="font-body text-body-md sm:text-body-lg text-on-surface-muted max-w-md mx-auto lg:mx-0 mb-5 sm:mb-gutter-xl text-pretty">
                      {s.desc}
                    </p>
                    <Link
                      href={s.href}
                      tabIndex={isActive ? 0 : -1}
                      className="inline-flex items-center justify-center px-6 sm:px-gutter-xl py-3 sm:py-3.5 bg-primary text-on-primary rounded-xs uppercase font-label text-label-md sm:text-label-lg tracking-widest transition-all duration-300 hover:bg-on-primary-container hover:-translate-y-0.5"
                    >
                      {s.cta}
                    </Link>
                  </div>
                  <div className="lg:col-span-7 h-[320px] sm:h-[420px] lg:h-[700px] order-1 lg:order-2 relative overflow-hidden bg-surface-container">
                    <EditorialImage
                      src={s.img}
                      alt={s.alt}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover object-top"
                    />
                  </div>
                </article>
              );
            })}

            {/* Hero Controls */}
            <div className="absolute bottom-5 sm:bottom-6 inset-x-0 lg:inset-x-auto lg:left-page-margin z-30 flex items-center justify-center lg:justify-start gap-gutter-lg px-page-margin-mobile lg:px-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goHeroPrev}
                  aria-label="Slide trước"
                  className="w-9 h-9 rounded-full border border-deep-charcoal/30 bg-warm-ivory/95 backdrop-blur-xs flex items-center justify-center text-deep-charcoal hover:bg-deep-charcoal hover:text-surface transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goHeroNext}
                  aria-label="Slide tiếp"
                  className="w-9 h-9 rounded-full border border-deep-charcoal/30 bg-warm-ivory/95 backdrop-blur-xs flex items-center justify-center text-deep-charcoal hover:bg-deep-charcoal hover:text-surface transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-label text-label-md text-deep-charcoal tabular-nums">
                  0{heroIdx + 1} / 0{HERO_SLIDES.length}
                </span>
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Chọn slide giới thiệu">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.title}
                      type="button"
                      role="tab"
                      aria-selected={heroIdx === idx}
                      onClick={() => setHeroIdx(idx)}
                      aria-label={`Chọn slide ${idx + 1}: ${s.title}`}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                        heroIdx === idx
                          ? "w-8 bg-primary"
                          : "w-3 bg-deep-charcoal/25 hover:bg-deep-charcoal/50"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02 — SHOP BY CATEGORY */}
        <section aria-label="Danh mục nổi bật" className="bg-warm-ivory border-t border-b border-outline">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-gutter-xl">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-outline">
              <a
                href="#new-arrivals"
                className="group flex items-center justify-between gap-3 py-4 sm:px-4 first:sm:pl-0 hover:text-primary transition-colors"
              >
                <div>
                  <span className="block font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
                    01
                  </span>
                  <span className="font-headline text-headline-sm text-deep-charcoal group-hover:text-primary transition-colors">
                    Hàng Mới
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-on-surface-muted group-hover:translate-x-0.5 transition-transform" />
              </a>

              <Link
                href="/catalog?cat=blazer"
                className="group flex items-center justify-between gap-3 py-4 sm:px-4 hover:text-primary transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-12 rounded-xs overflow-hidden shrink-0 bg-surface-container">
                    <EditorialImage
                      src={EDITORIAL_IMAGES["Công Sở"]}
                      alt="Công Sở"
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <span className="block font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
                      02
                    </span>
                    <span className="font-headline text-[18px] sm:text-headline-sm text-deep-charcoal group-hover:text-primary transition-colors">
                      Công Sở
                    </span>
                  </div>
                </div>
              </Link>

              <Link
                href="/catalog?cat=coat"
                className="group flex items-center justify-between gap-3 py-4 sm:px-4 hover:text-primary transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-12 rounded-xs overflow-hidden shrink-0 bg-surface-container">
                    <EditorialImage
                      src={EDITORIAL_IMAGES["Áo Khoác"]}
                      alt="Áo Khoác"
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <span className="block font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
                      03
                    </span>
                    <span className="font-headline text-[18px] sm:text-headline-sm text-deep-charcoal group-hover:text-primary transition-colors">
                      Áo Khoác
                    </span>
                  </div>
                </div>
              </Link>

              <Link
                href="/catalog?cat=top"
                className="group flex items-center justify-between gap-3 py-4 sm:px-4 hover:text-primary transition-colors"
              >
                <div>
                  <span className="block font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
                    04
                  </span>
                  <span className="font-headline text-[18px] sm:text-headline-sm text-deep-charcoal group-hover:text-primary transition-colors">
                    Áo &amp; Sơ Mi
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-on-surface-muted group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <Link
                href="/catalog?cat=trouser"
                className="group flex items-center justify-between gap-3 py-4 sm:px-4 hover:text-primary transition-colors"
              >
                <div>
                  <span className="block font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
                    05
                  </span>
                  <span className="font-headline text-[18px] sm:text-headline-sm text-deep-charcoal group-hover:text-primary transition-colors">
                    Quần Âu
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-on-surface-muted group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <Link
                href="/catalog?cat=dress"
                className="group flex items-center justify-between gap-3 py-4 sm:px-4 hover:text-primary transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-12 rounded-xs overflow-hidden shrink-0 bg-surface-container">
                    <EditorialImage
                      src={EDITORIAL_IMAGES["Đầm Lụa"]}
                      alt="Đầm Lụa"
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <span className="block font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
                      06
                    </span>
                    <span className="font-headline text-[18px] sm:text-headline-sm text-deep-charcoal group-hover:text-primary transition-colors">
                      Đầm Lụa
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 03 — TRENDING NOW / BEST SELLERS */}
        <section id="trending-now" className="bg-warm-ivory py-section-sm lg:py-section-lg">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl text-center md:text-left">
              <div>
                <span className="font-label text-label-md uppercase tracking-widest text-primary block mb-2">
                  XU HƯỚNG
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-charcoal uppercase">
                  THIẾT KẾ ĐƯỢC YÊU THÍCH
                </h2>
                <p className="font-body text-body-md text-on-surface-muted mt-1">
                  Những món đồ cơ bản vượt thời gian, được tuyển chọn cho tủ đồ hằng ngày của bạn.
                </p>
              </div>
              <div className="flex flex-wrap justify-center md:justify-start gap-2" role="tablist" aria-label="Lọc thiết kế được yêu thích">
                {[
                  { key: "all", label: "Tất Cả" },
                  { key: "best", label: "Bán Chạy" },
                  { key: "new", label: "Mới Về" },
                  { key: "clothing", label: "Trang Phục" },
                  { key: "accessories", label: "Phụ Kiện" },
                ].map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    role="tab"
                    aria-selected={trendingTab === t.key}
                    onClick={() => setTrendingTab(t.key as typeof trendingTab)}
                    className={cn(
                      "px-4 py-2 rounded-xs font-label text-label-md uppercase tracking-widest border transition-colors cursor-pointer",
                      trendingTab === t.key
                        ? "bg-primary text-on-primary border-primary"
                        : "bg-surface text-deep-charcoal border-outline hover:border-deep-charcoal"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-gutter-lg">
              {filteredTrending.map((item) => {
                const wished = isWishlisted(item.name);
                return (
                  <article key={`${trendingTab}-${item.slug}`} className="group flex flex-col">
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-container rounded-xs mb-2.5 sm:mb-3">
                      <Link href={`/products/${item.slug}`} className="relative block w-full h-full">
                        <EditorialImage
                          src={item.img}
                          alt={item.name}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition-all duration-image-hover group-hover:scale-[1.03] group-hover:opacity-0"
                        />
                        <EditorialImage
                          src={item.hoverImg}
                          alt={`${item.name} - chi tiết`}
                          fill
                          disableFade
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover opacity-0 transition-all duration-image-hover group-hover:opacity-100 group-hover:scale-[1.03]"
                        />
                      </Link>
                      {item.badge && (
                        <span className="absolute top-3 left-3 bg-surface/95 text-deep-charcoal border border-outline px-2.5 py-1 font-label text-label-sm uppercase tracking-widest">
                          {item.badge}
                        </span>
                      )}
                      <button
                        type="button"
                        aria-label="Lưu yêu thích"
                        onClick={() => {
                          const added = toggleWishlist({
                            slug: item.slug,
                            name: item.name,
                            price: item.price,
                            img: item.img,
                          });
                          showToast(
                            added
                              ? `Đã lưu ${item.name} vào yêu thích.`
                              : `Đã bỏ ${item.name} khỏi yêu thích.`
                          );
                        }}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-surface/90 text-deep-charcoal flex items-center justify-center hover:text-primary transition-colors"
                      >
                        <Heart className={cn("w-4 h-4", wished && "fill-primary text-primary")} />
                      </button>

                      <div className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-state-change">
                        <button
                          type="button"
                          onClick={() => {
                            addToCart({
                              slug: item.slug,
                              name: item.name,
                              price: item.price,
                              img: item.img,
                              meta: "Size S",
                            });
                            showToast(`Đã thêm ${item.name} vào giỏ hàng.`);
                          }}
                          className="bg-primary text-on-primary py-2.5 font-label text-[11px] uppercase tracking-wider rounded-xs hover:bg-on-primary-container transition-colors"
                        >
                          THÊM NHANH
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openQuickView({
                              slug: item.slug,
                              name: item.name,
                              priceText: item.priceText,
                              price: item.price,
                              img: item.img,
                              desc: item.desc,
                            })
                          }
                          className="bg-surface text-deep-charcoal border border-outline py-2.5 font-label text-[11px] uppercase tracking-wider rounded-xs hover:border-deep-charcoal transition-colors"
                        >
                          XEM
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-2">
                      <Link
                        href={`/products/${item.slug}`}
                        className="font-body text-body-sm sm:text-body-md font-medium text-deep-charcoal hover:text-primary transition-colors line-clamp-1 sm:line-clamp-none"
                      >
                        {item.name}
                      </Link>
                      <span className="font-body text-body-sm sm:text-body-md text-deep-charcoal tabular-nums shrink-0">
                        {item.priceText}
                      </span>
                    </div>
                    {item.originalPriceText && (
                      <span className="font-body text-[11px] sm:text-body-sm text-on-surface-muted line-through tabular-nums">
                        {item.originalPriceText}
                      </span>
                    )}
                    <div className="flex items-center gap-1.5 mt-2">
                      {item.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="w-3.5 h-3.5 rounded-full border border-outline"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 04 — EDITORIAL BENTO GRID */}
        <section aria-label="Editorial Bento Grid" className="bg-surface py-section-sm lg:py-section-lg border-t border-b border-outline">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-gutter-lg items-stretch">
              {/* Left Bento Card: Tall Campaign Portrait with compact bottom overlay */}
              <div className="lg:col-span-6 relative min-h-[430px] sm:min-h-[540px] lg:min-h-[700px] rounded-xs overflow-hidden bg-surface-container group">
                <EditorialImage
                  src={EDITORIAL_IMAGES["Editorial campaign model in cream knitwear and wool coat"]}
                  alt="Editorial campaign model in cream knitwear and wool coat"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-[50%_15%] transition-transform duration-image-hover group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/85 via-deep-charcoal/35 via-[26%] to-transparent p-4 sm:p-7 flex flex-col justify-end items-center sm:items-start text-center sm:text-left">
                  <div className="max-w-md space-y-1 sm:space-y-1.5">
                    <span className="font-label text-[10px] sm:text-[11px] uppercase tracking-widest text-surface/85 block">
                      CHIẾN DỊCH THU ĐÔNG · TỶ LỆ TĨNH LẶNG
                    </span>
                    <h2 className="font-display text-[18px] leading-[1.2] sm:text-[22px] lg:text-[26px] lg:leading-[1.18] text-surface uppercase">
                      TUYỂN TẬP NGHỆ THUẬT MẶC ĐẸP MỖI NGÀY
                    </h2>
                    <p className="font-body text-[12px] sm:text-[13px] leading-[1.45] text-surface/85 line-clamp-2">
                      Những thiết kế giúp việc chọn trang phục trở nên nhẹ nhàng với chất liệu thoáng nhẹ và phom dáng bền vững.
                    </p>
                    <div className="pt-1.5 sm:pt-2 flex justify-center sm:justify-start">
                      <Link
                        href="/collections"
                        className="inline-flex items-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 bg-surface text-deep-charcoal rounded-xs font-label text-[10px] sm:text-[11px] uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors"
                      >
                        <span>KHÁM PHÁ NGAY</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Bento Column: Top Wide Card + Bottom Dual Bento Tiles */}
              <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:gap-gutter-lg">
                {/* Top Right Bento Card */}
                <Link
                  href="/products/atelier-calfskin-bag"
                  className="relative min-h-[220px] sm:min-h-[280px] lg:min-h-[320px] rounded-xs overflow-hidden bg-surface-container group block"
                >
                  <EditorialImage
                    src={EDITORIAL_IMAGES["Chi tiết túi da bê trên nền vải lanh"]}
                    alt="Chi tiết túi da bê trên nền vải lanh"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/85 via-deep-charcoal/30 via-[26%] to-transparent p-4 sm:p-6 flex flex-col justify-end text-center sm:text-left">
                    <span className="font-label text-[10px] sm:text-label-sm uppercase tracking-widest text-surface/85">
                      PHỤ KIỆN THỦ CÔNG
                    </span>
                    <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-0.5 sm:gap-2 mt-1">
                      <h3 className="font-headline text-[17px] sm:text-headline-sm text-surface">
                        Túi Da Đeo Vai Cognac
                      </h3>
                      <span className="font-body text-[13px] sm:text-body-md text-surface tabular-nums whitespace-nowrap">
                        5.200.000₫
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Bottom Right Bento Row: Separate Image Card + Separate Text Card */}
                <div className="grid grid-cols-2 gap-3 sm:gap-gutter-lg items-stretch">
                  <Link
                    href="/lookbook"
                    className="relative min-h-[230px] sm:min-h-[300px] lg:min-h-[356px] rounded-xs overflow-hidden bg-surface-container border border-outline group block"
                  >
                    <EditorialImage
                      src={EDITORIAL_IMAGES["Người mẫu Việt Nam trong bộ suit trắng ngà đơn sắc"]}
                      alt="Người mẫu Việt Nam trong bộ suit trắng ngà đơn sắc"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-image-hover group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="min-h-[230px] sm:min-h-[300px] lg:min-h-[356px] rounded-xs bg-soft-cream border border-outline p-3.5 sm:p-6 flex flex-col justify-between text-center sm:text-left">
                    <div className="space-y-1.5 sm:space-y-3">
                      <span className="font-label text-[10px] sm:text-label-sm uppercase tracking-widest text-primary block">
                        GHI CHÚ MÙA MỚI
                      </span>
                      <h3 className="font-headline text-[16px] leading-[1.25] sm:text-headline-md text-deep-charcoal">
                        Phối Lớp Sắc Trắng Ngà
                      </h3>
                      <p className="font-body text-[12px] leading-[1.5] sm:text-body-sm text-on-surface-muted line-clamp-4 sm:line-clamp-none">
                        Kết hợp lụa thô, lanh tự nhiên và cotton hữu cơ trong cùng một bảng màu trung tính ấm áp.
                      </p>
                    </div>
                    <div className="pt-2.5 sm:pt-4 border-t border-outline/70 mt-3 flex justify-center sm:justify-start">
                      <Link
                        href="/lookbook"
                        className="inline-flex items-center gap-1 sm:gap-1.5 font-label text-[10px] sm:text-label-md uppercase tracking-widest text-primary border-b border-primary pb-0.5 hover:text-on-primary-container hover:border-on-primary-container transition-colors"
                      >
                        <span>XEM BỘ PHỐI ĐỒNG ĐIỆU</span>
                        <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 05 — CAPSULE WARDROBE */}
        <section id="capsule-wardrobe" className="bg-warm-ivory py-section-sm lg:py-section-lg">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-5 space-y-5 text-center lg:text-left flex flex-col items-center lg:items-start">
                <span className="font-label text-label-md uppercase tracking-widest text-primary block">
                  TỦ ĐỒ TINH GỌN
                </span>
                <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-charcoal uppercase">
                  XÂY DỰNG TỦ ĐỒ CAPSULE
                </h2>
                <p className="font-body text-body-lg text-on-surface-muted">
                  Ít món đồ hơn, nhiều khả năng phối hợp hơn. Khám phá những thiết kế nền tảng đồng hành cùng bạn qua mọi mùa.
                </p>
                <div className="pt-2 space-y-2 border-t border-outline font-body text-body-md text-deep-charcoal w-full">
                  <p>· Áo Dệt Kim Lụa · 2.850.000₫</p>
                  <p>· Giày Loafer Da Bê · 3.450.000₫</p>
                </div>
                <Link
                  href="/catalog"
                  className="inline-flex items-center justify-center px-gutter-xl py-3.5 bg-primary text-on-primary rounded-xs font-label text-label-lg uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                >
                  KHÁM PHÁ CAPSULE
                </Link>
              </div>
              <div className="lg:col-span-7 relative aspect-[16/10] rounded-xs overflow-hidden bg-surface-container">
                <EditorialImage
                  src={EDITORIAL_IMAGES["Bố cục phẳng tủ đồ capsule tối giản"]}
                  alt="Bố cục phẳng tủ đồ capsule tối giản"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 06 — SHOP BY LOOK / OUTFIT FORMULAS */}
        <section id="shop-by-look" className="bg-soft-cream py-section-sm lg:py-section-lg border-t border-b border-outline">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-gutter-xl text-center md:text-left">
              <div>
                <span className="font-label text-label-md uppercase tracking-widest text-primary block mb-2">
                  CÔNG THỨC PHỐI ĐỒ
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-charcoal uppercase">
                  MỘT TỦ ĐỒ, ĐA DẠNG PHONG CÁCH.
                </h2>
              </div>
              <Link
                href="/lookbook"
                className="font-label text-label-md uppercase tracking-widest text-deep-charcoal border-b border-deep-charcoal pb-0.5 self-center md:self-start hover:text-primary hover:border-primary"
              >
                XEM TẤT CẢ BỘ PHỐI →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
              {SHOP_BY_LOOKS.map((look) => (
                <article
                  key={look.id}
                  className="group bg-surface border border-outline rounded-xs overflow-hidden flex flex-col"
                >
                  <Link
                    href={look.href}
                    className="block relative aspect-[3/4] overflow-hidden bg-surface-container"
                  >
                    <EditorialImage
                      src={look.img}
                      alt={look.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover object-top transition-transform duration-image-hover group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute bottom-3 left-3 z-10 inline-flex items-center justify-center min-w-[34px] h-[34px] px-2.5 bg-surface/95 text-deep-charcoal border border-outline rounded-xs font-label text-label-md font-semibold tracking-widest tabular-nums shadow-xs">
                      {look.num}
                    </span>
                  </Link>
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <Link href={look.href} className="block hover:text-primary transition-colors">
                        <h3 className="font-headline text-[18px] lg:text-[17px] xl:text-[19px] leading-[1.25] text-deep-charcoal group-hover:text-primary transition-colors whitespace-nowrap truncate">
                          {look.title}
                        </h3>
                      </Link>
                      <p className="font-body text-body-sm text-on-surface-muted mt-1">
                        {look.subtitle}
                      </p>
                      <ul className="mt-3 pt-3 border-t border-outline space-y-1.5">
                        {look.items.map((it) => (
                          <li
                            key={it.name}
                            className="flex items-center justify-between text-body-sm"
                          >
                            <Link
                              href={`/products/${it.slug}`}
                              className="text-deep-charcoal hover:text-primary truncate pr-2"
                            >
                              {it.name}
                            </Link>
                            <span className="text-on-surface-muted tabular-nums shrink-0">
                              {formatVND(it.price)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-outline flex items-center justify-between gap-2">
                      <span className="font-body text-body-md font-semibold text-primary tabular-nums">
                        {formatVND(look.total)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          look.items.forEach((it) =>
                            addToCart({
                              slug: it.slug,
                              name: it.name,
                              price: it.price,
                              img: it.img,
                              meta: "Size S",
                            })
                          );
                          showToast(`Đã thêm trọn bộ ${look.title} vào giỏ hàng.`);
                        }}
                        className="px-3.5 py-2 bg-primary text-on-primary rounded-xs font-label text-[11px] uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                      >
                        MUA CẢ BỘ
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 07 — NEW ARRIVALS PRODUCT SLIDER */}
        <section id="new-arrivals" className="bg-warm-ivory py-section-sm lg:py-section-lg">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
            <div className="flex items-end justify-between gap-4 mb-gutter-xl">
              <div>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-charcoal uppercase">
                  THIẾT KẾ MỚI VỀ
                </h2>
                <p className="font-body text-body-md text-on-surface-muted mt-1">
                  Phom dáng đương đại và những thiết kế mới cho mùa giao thời.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Cuộn trái"
                  disabled={!arrivalsCanPrev}
                  onClick={() => scrollArrivals(-1)}
                  className={cn(
                    "w-10 h-10 rounded-full border border-outline bg-surface flex items-center justify-center transition-colors",
                    arrivalsCanPrev
                      ? "text-deep-charcoal hover:border-deep-charcoal hover:bg-soft-cream cursor-pointer"
                      : "text-on-surface-muted/40 cursor-not-allowed"
                  )}
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Cuộn phải"
                  disabled={!arrivalsCanNext}
                  onClick={() => scrollArrivals(1)}
                  className={cn(
                    "w-10 h-10 rounded-full border border-outline bg-surface flex items-center justify-center transition-colors",
                    arrivalsCanNext
                      ? "text-deep-charcoal hover:border-deep-charcoal hover:bg-soft-cream cursor-pointer"
                      : "text-on-surface-muted/40 cursor-not-allowed"
                  )}
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={arrivalsRef}
              onScroll={handleArrivalsScroll}
              className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth pb-2"
            >
              {NEW_ARRIVALS.map((item) => (
                <article
                  key={item.name}
                  className="group shrink-0 snap-start w-[calc((100%-16px)/2)] sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-72px)/4)] flex flex-col"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-container rounded-xs mb-2.5 sm:mb-3">
                    <Link href={`/products/${item.slug}`} className="relative block w-full h-full">
                      <EditorialImage
                        src={item.img}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                      />
                    </Link>
                    <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-surface/95 text-deep-charcoal border border-outline px-2 sm:px-2.5 py-0.5 sm:py-1 font-label text-[9px] sm:text-label-sm uppercase tracking-widest">
                      MỚI
                    </span>
                    <div className="hidden sm:block absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-state-change">
                      <button
                        type="button"
                        onClick={() => {
                          addToCart({
                            slug: item.slug,
                            name: item.name,
                            price: item.price,
                            img: item.img,
                            meta: "Size S",
                          });
                          showToast(`Đã thêm ${item.name} vào giỏ hàng.`);
                        }}
                        className="w-full bg-primary text-on-primary py-2.5 font-label text-label-md uppercase tracking-widest rounded-xs cursor-pointer"
                      >
                        THÊM NHANH
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-2">
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-body text-body-sm sm:text-body-md font-medium text-deep-charcoal hover:text-primary line-clamp-1 sm:line-clamp-none"
                    >
                      {item.name}
                    </Link>
                    <span className="font-body text-body-sm sm:text-body-md text-deep-charcoal tabular-nums shrink-0">
                      {formatVND(item.price)}
                    </span>
                  </div>
                  <p className="font-body text-[12px] sm:text-body-sm text-on-surface-muted mt-0.5 truncate">{item.sub}</p>
                </article>
              ))}
            </div>

            <div
              onClick={handleArrivalsProgressClick}
              role="slider"
              aria-label="Thanh tiến trình hàng mới về"
              aria-valuemin={20}
              aria-valuemax={100}
              aria-valuenow={Math.round(arrivalsProgress)}
              tabIndex={0}
              className="mt-gutter-lg w-full h-2 bg-outline rounded-full overflow-hidden cursor-pointer"
            >
              <div
                className="h-full bg-primary rounded-full transition-all duration-200"
                style={{ width: `${arrivalsProgress}%` }}
              />
            </div>
          </div>
        </section>

        {/* SECTION 08 — FEATURED COLLECTIONS (EDITORIAL MOSAIC GRID) */}
        <section id="featured-collections" className="bg-surface py-section-sm lg:py-section-lg border-t border-b border-outline">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
            <div className="mb-gutter-xl text-center sm:text-left">
              <span className="font-label text-label-md uppercase tracking-widest text-primary block mb-2">
                TUYỂN TẬP ĐẶC BIỆT
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-charcoal uppercase">
                BỘ SƯU TẬP NỔI BẬT
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
              <article className="lg:col-span-7 group relative aspect-[4/4] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[560px] overflow-hidden rounded-xs bg-surface-container">
                <EditorialImage
                  src={EDITORIAL_IMAGES["01 Bộ sưu tập Vẻ Đẹp Vượt Thời Gian"]}
                  alt="01 Bộ sưu tập Vẻ Đẹp Vượt Thời Gian"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-top transition-transform duration-image-hover group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/90 via-deep-charcoal/40 via-[35%] to-transparent p-4 sm:p-gutter-xl flex flex-col justify-end items-center sm:items-start text-center sm:text-left">
                  <span className="font-label text-[10px] sm:text-label-md uppercase tracking-widest text-surface/90">
                    01 — BỘ SƯU TẬP
                  </span>
                  <h3 className="font-display text-[20px] leading-[1.2] sm:text-display-lg-mobile lg:text-display-lg text-surface mt-0.5 sm:mt-1">
                    VẺ ĐẸP VƯỢT THỜI GIAN
                  </h3>
                  <p className="font-body text-[12px] sm:text-body-md text-surface/85 max-w-md mt-1 sm:mt-2 mb-2.5 sm:mb-5 line-clamp-2 sm:line-clamp-none">
                    Những phom dáng nền tảng, đường cắt may tinh xảo và chất liệu bền vững vượt lên mọi xu hướng nhất thời.
                  </p>
                  <Link
                    href="/collections#collection-timeless"
                    className="inline-flex items-center gap-1.5 sm:gap-2 self-center sm:self-start font-label text-[10px] sm:text-label-md uppercase tracking-widest text-surface border-b border-surface pb-0.5 sm:pb-1"
                  >
                    <span>KHÁM PHÁ BỘ SƯU TẬP</span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </Link>
                </div>
              </article>

              <div className="lg:col-span-5 grid grid-cols-1 gap-gutter-lg">
                <article className="group relative aspect-[4/3] sm:aspect-auto sm:min-h-[268px] overflow-hidden rounded-xs bg-surface-container">
                  <EditorialImage
                    src={EDITORIAL_IMAGES["02 Bộ sưu tập Nhịp Sống Đô Thị"]}
                    alt="02 Bộ sưu tập Nhịp Sống Đô Thị"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top transition-transform duration-image-hover group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/90 via-deep-charcoal/40 via-[35%] to-transparent p-4 sm:p-gutter-lg flex flex-col justify-end items-center sm:items-start text-center sm:text-left">
                    <span className="font-label text-[10px] sm:text-label-sm uppercase tracking-widest text-surface/85">
                      02 — BỘ SƯU TẬP
                    </span>
                    <h3 className="font-headline text-[19px] leading-[1.2] sm:text-headline-md text-surface mt-0.5 sm:mt-1">
                      NHỊP SỐNG ĐÔ THỊ
                    </h3>
                    <p className="font-body text-[12px] sm:text-body-sm text-surface/85 mt-0.5 sm:mt-1 mb-2 sm:mb-3 line-clamp-2 sm:line-clamp-none">
                      Trang phục công sở sắc sảo và áo khoác kiến trúc cho người phụ nữ Sài Gòn – Hà Nội.
                    </p>
                    <Link
                      href="/collections#collection-city"
                      className="inline-flex items-center gap-2 self-center sm:self-start font-label text-[10px] sm:text-label-md uppercase tracking-widest text-surface border-b border-surface pb-0.5"
                    >
                      KHÁM PHÁ BỘ SƯU TẬP
                    </Link>
                  </div>
                </article>

                <article className="group relative aspect-[4/3] sm:aspect-auto sm:min-h-[268px] overflow-hidden rounded-xs bg-surface-container">
                  <EditorialImage
                    src={EDITORIAL_IMAGES["03 Bộ sưu tập Đường Nét Mềm Mại"]}
                    alt="03 Bộ sưu tập Đường Nét Mềm Mại"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top transition-transform duration-image-hover group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/90 via-deep-charcoal/40 via-[35%] to-transparent p-4 sm:p-gutter-lg flex flex-col justify-end items-center sm:items-start text-center sm:text-left">
                    <span className="font-label text-[10px] sm:text-label-sm uppercase tracking-widest text-surface/85">
                      03 — BỘ SƯU TẬP
                    </span>
                    <h3 className="font-headline text-[19px] leading-[1.2] sm:text-headline-md text-surface mt-0.5 sm:mt-1">
                      ĐƯỜNG NÉT MỀM MẠI
                    </h3>
                    <p className="font-body text-[12px] sm:text-body-sm text-surface/85 mt-0.5 sm:mt-1 mb-2 sm:mb-3 line-clamp-2 sm:line-clamp-none">
                      Lụa tơ tằm, len dệt kim mịn và những nếp rủ bay bổng đầy tự nhiên.
                    </p>
                    <Link
                      href="/collections#collection-soft"
                      className="inline-flex items-center gap-2 self-center sm:self-start font-label text-[10px] sm:text-label-md uppercase tracking-widest text-surface border-b border-surface pb-0.5"
                    >
                      KHÁM PHÁ BỘ SƯU TẬP
                    </Link>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 09 — SHOP BY PRODUCT TYPE */}
        <section id="shop-by-type" className="bg-warm-ivory py-section-sm lg:py-section-lg">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-gutter-xl text-center md:text-left">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-charcoal uppercase">
                CHỌN THIẾT KẾ DÀNH RIÊNG CHO BẠN.
              </h2>
              <Link
                href="/catalog"
                className="font-label text-label-md uppercase tracking-widest text-primary border-b border-primary pb-0.5 self-center md:self-start"
              >
                XEM TẤT CẢ SẢN PHẨM →
              </Link>
            </div>

            <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-gutter-xl" role="tablist" aria-label="Chọn dòng sản phẩm">
              {[
                { key: "all", label: "Tất Cả" },
                { key: "coat", label: "Áo Khoác" },
                { key: "blazer", label: "Blazer & Vest" },
                { key: "shirt", label: "Áo & Sơ Mi" },
                { key: "trouser", label: "Quần Âu" },
                { key: "dress", label: "Đầm & Váy" },
                { key: "bag", label: "Túi Xách" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={typeTab === tab.key}
                  onClick={() => setTypeTab(tab.key)}
                  className={cn(
                    "px-4 py-2 rounded-xs font-label text-label-md uppercase tracking-widest border transition-colors cursor-pointer",
                    typeTab === tab.key
                      ? "bg-primary text-on-primary border-primary"
                      : "bg-surface text-deep-charcoal border-outline hover:border-deep-charcoal"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-gutter-lg">
              {filteredTypes.map((item) => (
                <article key={item.name} className="group flex flex-col">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-xs bg-surface-container mb-2.5 sm:mb-3">
                    <Link href={`/products/${item.slug}`} className="relative block w-full h-full">
                      <EditorialImage
                        src={item.img}
                        alt={item.name}
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                      />
                    </Link>
                    <div className="hidden sm:block absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-state-change">
                      <button
                        type="button"
                        onClick={() => {
                          addToCart({
                            slug: item.slug,
                            name: item.name,
                            price: item.price,
                            img: item.img,
                            meta: "Size S",
                          });
                          showToast(`Đã thêm ${item.name} vào giỏ hàng.`);
                        }}
                        className="w-full bg-primary text-on-primary py-2.5 font-label text-label-md uppercase tracking-widest rounded-xs"
                      >
                        THÊM NHANH
                      </button>
                    </div>
                  </div>
                  <Link
                    href={`/products/${item.slug}`}
                    className="font-body text-body-sm sm:text-body-md font-medium text-deep-charcoal hover:text-primary line-clamp-1 sm:line-clamp-none"
                  >
                    {item.name}
                  </Link>
                  <span className="font-body text-body-sm sm:text-body-md text-on-surface-muted tabular-nums mt-0.5">
                    {formatVND(item.price)}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 10 — EDITORIAL CAMPAIGN BANNER (PHILOSOPHY) */}
        <section
          id="philosophy"
          className="relative w-full overflow-hidden bg-[#0B2920] text-on-primary py-section-sm lg:py-section-lg"
        >
          {/* Desktop seamless full-bleed canvas with multi-stop emerald gradient feather left-to-right */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none">
            <div className="absolute inset-y-0 left-[26%] right-0">
              <EditorialImage
                src={EDITORIAL_IMAGES["Những thiết kế biểu tượng của AURELLE trên nền vải lanh xanh ngọc bích"]}
                alt="Những thiết kế biểu tượng của AURELLE trên nền vải lanh xanh ngọc bích"
                fill
                sizes="75vw"
                className="object-cover object-right"
              />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#0B2920_0%,#0B2920_24%,rgba(11,41,32,0.94)_36%,rgba(11,41,32,0.72)_49%,rgba(11,41,32,0.34)_63%,transparent_78%)]" />
          </div>

          <div className="relative z-10 max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-xl items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5 text-center lg:text-left flex flex-col items-center lg:items-start">
              <span className="font-label text-label-md uppercase tracking-widest text-primary-container block">
                TRIẾT LÝ THƯƠNG HIỆU
              </span>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg uppercase">
                THANH LỊCH TỪ NGUYÊN BẢN.
              </h2>
              <p className="font-body text-body-md sm:text-body-lg text-on-primary/85 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Không chạy theo trào lưu ngắn hạn — mỗi thiết kế AURELLE được tạo nên từ tỷ lệ chuẩn mực, đường cắt may tinh xảo và chất liệu lụa tơ tằm, linen, len tự nhiên để đồng hành bền lâu cùng bạn.
              </p>
              <Link
                href="/collections"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-gutter-xl py-3 sm:py-3.5 bg-surface text-deep-charcoal rounded-xs font-label text-label-md sm:text-label-lg uppercase tracking-widest hover:bg-soft-cream transition-colors"
              >
                <span>KHÁM PHÁ TRIẾT LÝ AURELLE</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile product-only cropped view (clean image without left green margin or gradient overlay) */}
            <div className="lg:hidden relative aspect-[4/3] w-full rounded-xs overflow-hidden bg-[#0B2920] border border-surface/15">
              <EditorialImage
                src={EDITORIAL_IMAGES["Những thiết kế biểu tượng của AURELLE trên nền vải lanh xanh ngọc bích"]}
                alt="Những thiết kế biểu tượng của AURELLE"
                fill
                sizes="100vw"
                className="object-cover object-right scale-[1.58] origin-[94%_50%]"
              />
            </div>
          </div>
        </section>

        {/* SECTION 11 — CÂU HỎI THƯỜNG GẶP (FAQ) */}
        <section id="faq" aria-label="Câu hỏi thường gặp" className="bg-warm-ivory py-section-sm lg:py-section-lg border-b border-outline">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28 text-center lg:text-left flex flex-col items-center lg:items-start">
                <span className="font-label text-label-md uppercase tracking-widest text-primary block">
                  HỖ TRỢ ATELIER
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-charcoal uppercase">
                  CÂU HỎI THƯỜNG GẶP
                </h2>
                <p className="font-body text-body-md text-on-surface-muted max-w-md mx-auto lg:mx-0 leading-relaxed">
                  Giải đáp nhanh về chọn kích cỡ, chỉnh sửa số đo riêng tại Atelier, chất liệu tự nhiên và chính sách giao nhận – đổi trả.
                </p>

                <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-1" role="tablist" aria-label="Danh mục câu hỏi thường gặp">
                  {(
                    [
                      { key: "all", label: "Tất Cả" },
                      { key: "sizing", label: "Kích Cỡ & Số Đo" },
                      { key: "care", label: "Chất Liệu & Bảo Quản" },
                      { key: "shipping", label: "Giao Hàng & Đổi Trả" },
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.key}
                      type="button"
                      role="tab"
                      aria-selected={faqCategory === cat.key}
                      onClick={() => {
                        setFaqCategory(cat.key);
                        const nextList =
                          cat.key === "all"
                            ? HOME_FAQS
                            : HOME_FAQS.filter((item) => item.category === cat.key);
                        if (nextList.length > 0 && !nextList.some((item) => item.id === openFaqId)) {
                          setOpenFaqId(nextList[0].id);
                        }
                      }}
                      className={cn(
                        "px-3.5 py-2 rounded-xs font-label text-label-sm uppercase tracking-widest border transition-colors cursor-pointer",
                        faqCategory === cat.key
                          ? "bg-primary text-on-primary border-primary"
                          : "bg-surface text-deep-charcoal border-outline hover:border-deep-charcoal"
                      )}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href="/order-tracking"
                    className="inline-flex items-center gap-2 font-label text-label-md uppercase tracking-widest text-primary border-b border-primary pb-0.5 hover:text-on-primary-container"
                  >
                    <span>TRA CỨU ĐƠN HÀNG TRỰC TUYẾN</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 bg-surface border border-outline rounded-sm divide-y divide-outline">
                {filteredFaqs.map((item, idx) => {
                  const isOpen = openFaqId === item.id;
                  const panelId = `${item.id}-panel`;
                  return (
                    <div key={item.id} className="px-6 py-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
                        className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="font-label text-label-sm text-primary tabular-nums shrink-0">
                            0{idx + 1}
                          </span>
                          <span
                            className={cn(
                              "font-headline text-headline-sm transition-colors",
                              isOpen
                                ? "text-primary"
                                : "text-deep-charcoal group-hover:text-primary"
                            )}
                          >
                            {item.question}
                          </span>
                        </div>
                        <ChevronDown
                          className={cn(
                            "w-5 h-5 text-on-surface-muted shrink-0 transition-transform duration-300",
                            isOpen && "rotate-180 text-primary"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        id={panelId}
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        )}
                      >
                        <div className="overflow-hidden">
                          <p className="pb-5 pl-7 font-body text-body-md text-on-surface-muted leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 12 — SERVICE BENEFITS */}
        <section aria-label="Cam kết dịch vụ" className="bg-surface border-t border-b border-outline">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-section-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
              <div className="flex items-start gap-4">
                <Truck className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-body text-title-md font-medium text-deep-charcoal">
                    Miễn Phí Giao Hàng
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-muted mt-1">
                    Cho đơn hàng từ 3.000.000₫ toàn quốc
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <RotateCcw className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-body text-title-md font-medium text-deep-charcoal">
                    Đổi Trả Linh Hoạt
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-muted mt-1">
                    Hỗ trợ đổi size và hoàn trả trong 30 ngày
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <ShieldCheck className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-body text-title-md font-medium text-deep-charcoal">
                    Thanh Toán An Toàn
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-muted mt-1">
                    Bảo mật đa lớp VNPAY, MoMo &amp; Thẻ quốc tế
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Sparkles className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-body text-title-md font-medium text-deep-charcoal">
                    Chất Liệu Chọn Lọc
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-muted mt-1">
                    Lụa tơ tằm, linen và len tự nhiên cao cấp
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      {/* Page Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Lên đầu trang"
        className={cn(
          "fixed bottom-7 right-7 z-40 w-11 h-11 rounded-full bg-surface border border-outline text-deep-charcoal shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-primary hover:text-on-primary hover:border-primary",
          showTop ? "opacity-100 translate-y-0" : "opacity-0 pointer-events-none translate-y-2"
        )}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
