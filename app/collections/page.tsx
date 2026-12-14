"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useStore } from "@/components/StoreProvider";
import { EDITORIAL_IMAGES } from "@/data/editorial";
import { formatVND } from "@/lib/utils";

const TIMELESS_ITEMS = [
  {
    slug: "signature-wool-coat",
    name: "Áo Khoác Dạ Dáng Suông Signature",
    mat: "Len Merino Biella 580gsm",
    price: 6900000,
    img: EDITORIAL_IMAGES["Áo Khoác Dạ Dáng Suông Signature"],
  },
  {
    slug: "slate-trench-coat",
    name: "Áo Khoác Trench Minh Thư",
    mat: "Gabardine Cotton Chống Thấm",
    price: 5900000,
    img: EDITORIAL_IMAGES["Áo Khoác Trench Minh Thư"],
  },
  {
    slug: "cashmere-black-coat",
    name: "Áo Khoác Dạ Cashmere Đen",
    mat: "80% Merino · 20% Cashmere",
    price: 7400000,
    img: EDITORIAL_IMAGES["Áo Khoác Dạ Cashmere Đen"],
  },
];

const CITY_ITEMS = [
  {
    slug: "ivory-linen-blazer",
    name: "Blazer Lanh Trắng Ngà",
    mat: "Linen Pháp Hữu Cơ",
    price: 4850000,
    img: EDITORIAL_IMAGES["Blazer Lanh Trắng Ngà"],
  },
  {
    slug: "pleated-wide-trouser",
    name: "Quần Âu Ống Suông Cạp Cao",
    mat: "Len Merino Pha Tencel",
    price: 2850000,
    img: EDITORIAL_IMAGES["Quần Âu Ống Suông Cạp Cao"],
  },
  {
    slug: "atelier-calfskin-bag",
    name: "Túi Da Bê Thủ Công Atelier",
    mat: "Da Bê Nguyên Tấm Ý",
    price: 8500000,
    img: EDITORIAL_IMAGES["Túi Da Bê Thủ Công Atelier"],
  },
];

const SOFT_ITEMS = [
  {
    slug: "emerald-silk-dress",
    name: "Đầm Lụa Ngọc Bích",
    mat: "Lụa Charmeuse 22 Momme",
    price: 4200000,
    img: EDITORIAL_IMAGES["Đầm Lụa Ngọc Bích"],
  },
  {
    slug: "organic-poplin-shirt",
    name: "Áo Sơ Mi Poplin Hữu Cơ",
    mat: "Cotton Poplin GOTS",
    price: 2350000,
    img: EDITORIAL_IMAGES["Áo Sơ Mi Poplin Hữu Cơ"],
  },
  {
    slug: "merino-turtleneck-knit",
    name: "Áo Len Cổ Lọ Merino",
    mat: "Len Merino 16-Gauge",
    price: 3150000,
    img: EDITORIAL_IMAGES["Áo Len Cổ Lọ Merino"],
  },
];

export default function CollectionsPage() {
  const { addToCart, showToast } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-warm-ivory">
      <SiteHeader />

      <main className="flex-1 pt-16 sm:pt-20">
        {/* Campaign Hero */}
        <section className="relative bg-[#0B2920] text-on-primary overflow-hidden">
          {/* Desktop seamless emerald blend left-to-right */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none">
            <div className="absolute inset-y-0 left-[26%] right-0">
              <EditorialImage
                src={EDITORIAL_IMAGES["Chiến dịch Thu Đông 2026 AURELLE"]}
                alt="Chiến dịch Thu Đông 2026 AURELLE"
                fill
                priority
                sizes="75vw"
                className="object-cover object-right"
              />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#0B2920_0%,#0B2920_24%,rgba(11,41,32,0.94)_38%,rgba(11,41,32,0.70)_52%,rgba(11,41,32,0.30)_66%,transparent_80%)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2920]/70 via-transparent to-transparent" />
          </div>

          {/* Mobile cropped garment showcase at top (no abrupt left green margin) */}
          <div className="lg:hidden relative aspect-[4/3] w-full overflow-hidden bg-[#0B2920]">
            <EditorialImage
              src={EDITORIAL_IMAGES["Chiến dịch Thu Đông 2026 AURELLE"]}
              alt="Chiến dịch Thu Đông 2026 AURELLE"
              fill
              priority
              sizes="100vw"
              className="object-cover object-right scale-[1.58] origin-[94%_50%]"
            />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B2920] to-transparent" />
          </div>

          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-page-margin-mobile md:px-page-margin py-6 sm:py-10 lg:py-24 lg:min-h-[560px] flex items-end">
            <div className="w-full max-w-xl text-center lg:text-left mx-auto lg:mx-0">
              <span className="font-label text-[10px] sm:text-label-md uppercase tracking-widest text-primary-container block mb-1.5 sm:mb-2">
                CHIẾN DỊCH THU ĐÔNG 2026
              </span>
              <h1 className="font-display text-display-xl-mobile lg:text-display-xl uppercase">
                BỘ SƯU TẬP AURELLE
              </h1>
              <p className="font-body text-body-sm sm:text-body-lg text-surface/85 max-w-xl mx-auto lg:mx-0 mt-2 sm:mt-3">
                Ba chương sáng tạo xoay quanh phom dáng kiến trúc, chất liệu tự nhiên chọn lọc và sự thanh lịch bền vững theo thời gian.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3 mt-5 sm:mt-6">
                <a
                  href="#collection-timeless"
                  className="px-3 py-1.5 sm:px-4 sm:py-2 bg-surface/15 backdrop-blur-sm border border-surface/30 rounded-xs font-label text-[10px] sm:text-label-md uppercase tracking-widest hover:bg-surface hover:text-deep-charcoal transition-colors"
                >
                  01 · Vẻ Đẹp Vượt Thời Gian
                </a>
                <a
                  href="#collection-city"
                  className="px-3 py-1.5 sm:px-4 sm:py-2 bg-surface/15 backdrop-blur-sm border border-surface/30 rounded-xs font-label text-[10px] sm:text-label-md uppercase tracking-widest hover:bg-surface hover:text-deep-charcoal transition-colors"
                >
                  02 · Nhịp Sống Đô Thị
                </a>
                <a
                  href="#collection-soft"
                  className="px-3 py-1.5 sm:px-4 sm:py-2 bg-surface/15 backdrop-blur-sm border border-surface/30 rounded-xs font-label text-[10px] sm:text-label-md uppercase tracking-widest hover:bg-surface hover:text-deep-charcoal transition-colors"
                >
                  03 · Đường Nét Mềm Mại
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 01 — Vẻ Đẹp Vượt Thời Gian */}
        <section id="collection-timeless" className="py-section-sm lg:py-section-lg border-b border-outline">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin space-y-gutter-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-7 relative aspect-[16/10] rounded-xs overflow-hidden bg-surface-container">
                <EditorialImage
                  src={EDITORIAL_IMAGES["Bộ sưu tập Vẻ Đẹp Vượt Thời Gian"]}
                  alt="Bộ sưu tập Vẻ Đẹp Vượt Thời Gian"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-5 space-y-5 text-center lg:text-left flex flex-col items-center lg:items-start">
                <span className="font-label text-label-md uppercase tracking-widest text-primary block">
                  01 — TUYỂN TẬP NỀN TẢNG
                </span>
                <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-charcoal uppercase">
                  VẺ ĐẸP VƯỢT THỜI GIAN
                </h2>
                <p className="font-body text-body-md sm:text-body-lg text-on-surface-muted">
                  Tập trung vào áo khoác dạ khâu tay hai mặt từ len Merino Ý 580gsm và trench coat gabardine chống thấm nhẹ — những thiết kế đầu tư cho nhiều thập kỷ.
                </p>
                <div className="p-4 bg-surface border border-outline rounded-xs flex items-center gap-4 text-left w-full">
                  <div className="relative w-16 h-16 rounded-xs overflow-hidden shrink-0">
                    <EditorialImage
                      src={EDITORIAL_IMAGES["Chất liệu len Merino hai mặt"]}
                      alt="Chất liệu len Merino hai mặt"
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-label text-label-sm uppercase tracking-widest text-primary">
                      CHẤT LIỆU BIỂU TƯỢNG
                    </p>
                    <p className="font-body text-body-sm text-deep-charcoal mt-0.5">
                      100% Len Lông Cừu Merino Hai Mặt · Dệt tại Biella, Ý
                    </p>
                  </div>
                </div>
                <Link
                  href="/catalog?cat=coat"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-primary text-on-primary rounded-xs font-label text-label-md uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                >
                  <span>XEM DÒNG ÁO KHOÁC</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {TIMELESS_ITEMS.map((item) => (
                <article key={item.slug} className="group bg-surface border border-outline rounded-xs overflow-hidden flex flex-col">
                  <Link href={`/products/${item.slug}`} className="relative aspect-[3/4] overflow-hidden bg-surface-container">
                    <EditorialImage
                      src={item.img}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <Link href={`/products/${item.slug}`} className="font-body text-body-md font-medium text-deep-charcoal hover:text-primary block truncate">
                        {item.name}
                      </Link>
                      <p className="font-body text-body-sm text-on-surface-muted">{item.mat}</p>
                      <p className="font-body text-body-md font-semibold text-primary tabular-nums mt-1">
                        {formatVND(item.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart({ slug: item.slug, name: item.name, price: item.price, img: item.img, meta: "Size S" });
                        showToast(`Đã thêm ${item.name} vào giỏ hàng.`);
                      }}
                      className="px-4 py-2 bg-primary text-on-primary rounded-xs font-label text-[11px] uppercase tracking-widest shrink-0 hover:bg-on-primary-container"
                    >
                      THÊM
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 02 — Nhịp Sống Đô Thị */}
        <section id="collection-city" className="bg-soft-cream py-section-sm lg:py-section-lg border-b border-outline">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin space-y-gutter-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-5 space-y-5 order-2 lg:order-1 text-center lg:text-left flex flex-col items-center lg:items-start">
                <span className="font-label text-label-md uppercase tracking-widest text-primary block">
                  02 — CÔNG SỞ ĐƯƠNG ĐẠI
                </span>
                <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-charcoal uppercase">
                  NHỊP SỐNG ĐÔ THỊ
                </h2>
                <p className="font-body text-body-lg text-on-surface-muted">
                  Blazer lanh Pháp cắt may chuẩn mực kết hợp quần âu ống suông xếp ly đôi và túi da bê Ý thủ công cho những ngày làm việc năng động.
                </p>
                <div className="p-4 bg-surface border border-outline rounded-xs flex items-center gap-4 text-left w-full">
                  <div className="relative w-16 h-16 rounded-xs overflow-hidden shrink-0">
                    <EditorialImage
                      src={EDITORIAL_IMAGES["Chi tiết túi da bê thủ công AURELLE"]}
                      alt="Chi tiết túi da bê thủ công AURELLE"
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-label text-label-sm uppercase tracking-widest text-primary">
                      CHẾ TÁC THỦ CÔNG
                    </p>
                    <p className="font-body text-body-sm text-deep-charcoal mt-0.5">
                      Da Bê Nguyên Tấm Ý · Khâu tay mũi yên ngựa
                    </p>
                  </div>
                </div>
                <Link
                  href="/lookbook"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-primary text-on-primary rounded-xs font-label text-label-md uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                >
                  <span>XEM GỢI Ý PHỐI ĐỒ</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="lg:col-span-7 relative aspect-[16/10] rounded-xs overflow-hidden bg-surface-container order-1 lg:order-2">
                <EditorialImage
                  src={EDITORIAL_IMAGES["Bộ sưu tập Nhịp Sống Đô Thị"]}
                  alt="Bộ sưu tập Nhịp Sống Đô Thị"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {CITY_ITEMS.map((item) => (
                <article key={item.slug} className="group bg-surface border border-outline rounded-xs overflow-hidden flex flex-col">
                  <Link href={`/products/${item.slug}`} className="relative aspect-[3/4] overflow-hidden bg-surface-container">
                    <EditorialImage
                      src={item.img}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <Link href={`/products/${item.slug}`} className="font-body text-body-md font-medium text-deep-charcoal hover:text-primary block truncate">
                        {item.name}
                      </Link>
                      <p className="font-body text-body-sm text-on-surface-muted">{item.mat}</p>
                      <p className="font-body text-body-md font-semibold text-primary tabular-nums mt-1">
                        {formatVND(item.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart({ slug: item.slug, name: item.name, price: item.price, img: item.img, meta: "Size S" });
                        showToast(`Đã thêm ${item.name} vào giỏ hàng.`);
                      }}
                      className="px-4 py-2 bg-primary text-on-primary rounded-xs font-label text-[11px] uppercase tracking-widest shrink-0 hover:bg-on-primary-container"
                    >
                      THÊM
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 — Đường Nét Mềm Mại */}
        <section id="collection-soft" className="py-section-sm lg:py-section-lg border-b border-outline">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin space-y-gutter-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-7 relative aspect-[16/10] rounded-xs overflow-hidden bg-surface-container">
                <EditorialImage
                  src={EDITORIAL_IMAGES["Bộ sưu tập Đường Nét Mềm Mại"]}
                  alt="Bộ sưu tập Đường Nét Mềm Mại"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-5 space-y-5 text-center lg:text-left flex flex-col items-center lg:items-start">
                <span className="font-label text-label-md uppercase tracking-widest text-primary block">
                  03 — LỤA &amp; DỆT KIM
                </span>
                <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-charcoal uppercase">
                  ĐƯỜNG NÉT MỀM MẠI
                </h2>
                <p className="font-body text-body-md sm:text-body-lg text-on-surface-muted">
                  Lụa tơ tằm charmeuse cắt xéo 45° cùng áo len Merino siêu mịn 17.5 micron mang đến cảm giác nhẹ tênh trên làn da.
                </p>
                <div className="relative aspect-[16/9] w-full rounded-xs overflow-hidden border border-outline">
                  <EditorialImage
                    src={EDITORIAL_IMAGES["Đầm lụa tơ tằm trong không gian tối giản"]}
                    alt="Đầm lụa tơ tằm trong không gian tối giản"
                    fill
                    sizes="400px"
                    className="object-cover"
                  />
                </div>
                <Link
                  href="/catalog?mat=silk"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-primary text-on-primary rounded-xs font-label text-label-md uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                >
                  <span>XEM THIẾT KẾ LỤA</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {SOFT_ITEMS.map((item) => (
                <article key={item.slug} className="group bg-surface border border-outline rounded-xs overflow-hidden flex flex-col">
                  <Link href={`/products/${item.slug}`} className="relative aspect-[3/4] overflow-hidden bg-surface-container">
                    <EditorialImage
                      src={item.img}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <Link href={`/products/${item.slug}`} className="font-body text-body-md font-medium text-deep-charcoal hover:text-primary block truncate">
                        {item.name}
                      </Link>
                      <p className="font-body text-body-sm text-on-surface-muted">{item.mat}</p>
                      <p className="font-body text-body-md font-semibold text-primary tabular-nums mt-1">
                        {formatVND(item.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart({ slug: item.slug, name: item.name, price: item.price, img: item.img, meta: "Size S" });
                        showToast(`Đã thêm ${item.name} vào giỏ hàng.`);
                      }}
                      className="px-4 py-2 bg-primary text-on-primary rounded-xs font-label text-[11px] uppercase tracking-widest shrink-0 hover:bg-on-primary-container"
                    >
                      THÊM
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Capsule Edit */}
        <section id="capsule-edit" className="bg-surface py-section-sm lg:py-section-lg">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 relative aspect-[16/10] rounded-xs overflow-hidden bg-surface-container">
              <EditorialImage
                src={EDITORIAL_IMAGES["Tủ đồ tinh giản 5 món AURELLE"]}
                alt="Tủ đồ tinh giản 5 món AURELLE"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 space-y-5 text-center lg:text-left flex flex-col items-center lg:items-start">
              <span className="font-label text-label-md uppercase tracking-widest text-primary block">
                CAPSULE EDIT
              </span>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-charcoal uppercase">
                TỦ ĐỒ TINH GIẢN 5 MÓN
              </h2>
              <p className="font-body text-body-lg text-on-surface-muted">
                Chỉ với 5 thiết kế chủ đạo — áo khoác dạ, blazer lanh, sơ mi poplin, quần âu xếp ly và đầm lụa ngọc bích — bạn có thể biến hóa hơn 12 bản phối cho cả tuần.
              </p>
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-primary text-on-primary rounded-xs font-label text-label-md uppercase tracking-widest hover:bg-on-primary-container"
              >
                <span>KHÁM PHÁ TOÀN BỘ DANH MỤC</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
