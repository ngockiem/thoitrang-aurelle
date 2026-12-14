"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Heart, RotateCcw, SlidersHorizontal } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import LuxurySelect from "@/components/LuxurySelect";
import { useStore } from "@/components/StoreProvider";
import {
  PRODUCT_LIST,
  type ProductCategory,
  type ProductColorKey,
  type ProductMaterialKey,
} from "@/data/products";
import { EDITORIAL_IMAGES } from "@/data/editorial";
import { cn } from "@/lib/utils";

const CATEGORIES: { key: "all" | ProductCategory; label: string }[] = [
  { key: "all", label: "Tất Cả" },
  { key: "coat", label: "Áo Khoác" },
  { key: "blazer", label: "Blazer & Vest" },
  { key: "top", label: "Áo & Sơ Mi" },
  { key: "dress", label: "Đầm & Váy" },
  { key: "trouser", label: "Quần Âu" },
  { key: "bag", label: "Túi Xách" },
];

const COLORS: { key: ProductColorKey; label: string; hex: string }[] = [
  { key: "camel", label: "Nâu Lạc Đà", hex: "#B98D57" },
  { key: "ivory", label: "Trắng Ngà", hex: "#F3EFE6" },
  { key: "black", label: "Đen Tuyền", hex: "#1A1715" },
  { key: "emerald", label: "Xanh Ngọc Bích", hex: "#0D4A3A" },
  { key: "stone", label: "Xám Đá", hex: "#6F7378" },
  { key: "brown", label: "Nâu Espresso", hex: "#422B21" },
];

const MATERIALS: { key: ProductMaterialKey; label: string }[] = [
  { key: "wool", label: "Len Merino / Cashmere" },
  { key: "linen", label: "Linen Pháp" },
  { key: "silk", label: "Lụa Tơ Tằm" },
  { key: "cotton", label: "Cotton Hữu Cơ" },
  { key: "leather", label: "Da Bê Ý" },
];

const SORT_OPTIONS = [
  { value: "featured", label: "Nổi Bật Nhất", hint: "Thứ tự tuyển chọn Atelier" },
  { value: "newest", label: "Mới Nhất", hint: "Bộ sưu tập Thu Đông 2026" },
  { value: "price-asc", label: "Giá: Thấp → Cao" },
  { value: "price-desc", label: "Giá: Cao → Thấp" },
];

export default function CatalogView() {
  const searchParams = useSearchParams();
  const initialCat = (searchParams.get("cat") as ProductCategory | null) || "all";
  const initialMat = (searchParams.get("mat") as ProductMaterialKey | null) || null;

  return (
    <CatalogContent
      key={`${initialCat}-${initialMat ?? ""}`}
      initialCat={initialCat}
      initialMat={initialMat}
    />
  );
}

function CatalogContent({
  initialCat,
  initialMat,
}: {
  initialCat: "all" | ProductCategory;
  initialMat: ProductMaterialKey | null;
}) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickViewByProduct, showToast } = useStore();

  const [category, setCategory] = useState<"all" | ProductCategory>(initialCat);
  const [selectedColor, setSelectedColor] = useState<ProductColorKey | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<ProductMaterialKey | null>(initialMat);
  const [sortBy, setSortBy] = useState<"featured" | "newest" | "price-asc" | "price-desc">("featured");
  const [showFilters, setShowFilters] = useState(false);

  // Per-card active variant index (defaults to 0 = cover/first variant)
  const [cardVariantIdx, setCardVariantIdx] = useState<Record<string, number>>({});

  const filteredProducts = useMemo(() => {
    let list = PRODUCT_LIST.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (selectedColor && !p.colors.includes(selectedColor)) return false;
      if (selectedMaterial && p.materialKey !== selectedMaterial) return false;
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sortBy === "newest") return a.newest - b.newest;
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return a.order - b.order;
    });

    return list;
  }, [category, selectedColor, selectedMaterial, sortBy]);

  const resetFilters = () => {
    setCategory("all");
    setSelectedColor(null);
    setSelectedMaterial(null);
    setSortBy("featured");
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-ivory">
      <SiteHeader />

      <main className="flex-1 pt-20">
        {/* Breadcrumb & Page Title */}
        <section className="border-b border-outline bg-soft-cream/60">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-gutter-xl">
            <nav aria-label="Breadcrumb" className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted mb-3">
              <Link href="/" className="hover:text-primary">
                Trang Chủ
              </Link>{" "}
              / <span className="text-deep-charcoal">Danh Mục Sản Phẩm</span>
            </nav>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-charcoal uppercase">
                  TẤT CẢ THIẾT KẾ
                </h1>
                <p className="font-body text-body-md text-on-surface-muted mt-1 max-w-2xl">
                  12 thiết kế biểu tượng trong bộ sưu tập Thu Đông &amp; Giao Mùa của AURELLE — chế tác từ len Merino Biella, lụa tơ tằm 22–25 Momme, linen Pháp và da bê Ý.
                </p>
              </div>
              <span className="font-label text-label-md uppercase tracking-widest text-deep-charcoal tabular-nums">
                Hiển thị {filteredProducts.length} / {PRODUCT_LIST.length} thiết kế
              </span>
            </div>
          </div>
        </section>

        {/* Filter Bar */}
        <section id="catalog-main" className="border-b border-outline bg-warm-ivory sticky top-20 z-30">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Danh mục sản phẩm">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={category === cat.key}
                  onClick={() => setCategory(cat.key)}
                  className={cn(
                    "px-3.5 py-2 rounded-xs font-label text-label-md uppercase tracking-widest border transition-colors cursor-pointer",
                    category === cat.key
                      ? "bg-primary text-on-primary border-primary"
                      : "bg-surface text-deep-charcoal border-outline hover:border-deep-charcoal"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowFilters((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-2 px-3.5 py-2 rounded-xs border font-label text-label-md uppercase tracking-widest transition-colors",
                  showFilters || selectedColor || selectedMaterial
                    ? "border-primary bg-primary-container text-on-primary-container"
                    : "border-outline bg-surface text-deep-charcoal hover:border-deep-charcoal"
                )}
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Bộ Lọc</span>
              </button>

              <LuxurySelect
                ariaLabel="Sắp xếp thiết kế"
                variant="editorial"
                value={sortBy}
                onChange={(v) => setSortBy(v as typeof sortBy)}
                options={SORT_OPTIONS}
                menuAlign="right"
                menuMinWidthClass="min-w-[230px]"
                className="min-w-[180px]"
              />
            </div>
          </div>

          {/* Expandable Color & Material Filter Drawer */}
          {showFilters && (
            <div className="border-t border-outline bg-soft-cream/70">
              <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                  <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted block">
                    Màu Sắc
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    {COLORS.map((c) => (
                      <button
                        key={c.key}
                        type="button"
                        onClick={() => setSelectedColor(selectedColor === c.key ? null : c.key)}
                        className={cn(
                          "inline-flex items-center gap-2 px-3 py-1.5 rounded-xs border font-body text-body-sm transition-colors",
                          selectedColor === c.key
                            ? "border-primary bg-surface text-primary font-medium"
                            : "border-outline bg-surface text-deep-charcoal hover:border-deep-charcoal"
                        )}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-outline"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted block">
                    Chất Liệu
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {MATERIALS.map((m) => (
                      <button
                        key={m.key}
                        type="button"
                        onClick={() => setSelectedMaterial(selectedMaterial === m.key ? null : m.key)}
                        className={cn(
                          "px-3 py-1.5 rounded-xs border font-body text-body-sm transition-colors",
                          selectedMaterial === m.key
                            ? "border-primary bg-primary text-on-primary"
                            : "border-outline bg-surface text-deep-charcoal hover:border-deep-charcoal"
                        )}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                {(category !== "all" || selectedColor || selectedMaterial) && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 font-label text-label-md uppercase tracking-widest text-primary hover:underline self-start md:self-end"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Đặt Lại</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Product Grid */}
        <section className="py-section-sm">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center space-y-4 bg-surface border border-outline rounded-xs">
                <p className="font-headline text-headline-md text-deep-charcoal">
                  Không tìm thấy thiết kế phù hợp với bộ lọc.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-6 py-3 bg-primary text-on-primary rounded-xs font-label text-label-md uppercase tracking-widest"
                >
                  XEM TẤT CẢ 12 THIẾT KẾ
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-gutter-lg gap-y-gutter-xl">
                {filteredProducts.map((p) => {
                  const activeIdx = cardVariantIdx[p.slug] ?? 0;
                  const activeVariant = p.variants[activeIdx] || p.variants[0];
                  // Use cover image by default when variant 0 is active, or the variant's primary image when user switches swatch
                  const displayImg =
                    activeIdx === 0 ? p.cover : activeVariant.images[0]?.src || p.cover;
                  const wished = isWishlisted(p.name);

                  return (
                    <article key={p.slug} className="group flex flex-col">
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-container rounded-xs mb-3">
                        <Link href={`/products/${p.slug}`} className="block w-full h-full">
                          <Image
                            src={displayImg}
                            alt={p.name}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            referrerPolicy="no-referrer"
                            className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                          />
                        </Link>

                        {p.badge && (
                          <span className="absolute top-3 left-3 bg-surface/95 text-deep-charcoal border border-outline px-2.5 py-1 font-label text-label-sm uppercase tracking-widest">
                            {p.badge}
                          </span>
                        )}

                        <button
                          type="button"
                          aria-label="Lưu yêu thích"
                          onClick={() => {
                            const added = toggleWishlist({
                              slug: p.slug,
                              name: p.name,
                              price: p.price,
                              img: p.cover,
                            });
                            showToast(
                              added
                                ? `Đã lưu ${p.name} vào yêu thích.`
                                : `Đã bỏ ${p.name} khỏi yêu thích.`
                            );
                          }}
                          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-surface/90 text-deep-charcoal flex items-center justify-center hover:text-primary transition-colors"
                        >
                          <Heart className={cn("w-4 h-4", wished && "fill-primary text-primary")} />
                        </button>

                        <div className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-1.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-state-change">
                          <button
                            type="button"
                            onClick={() => {
                              addToCart({
                                slug: p.slug,
                                name: p.name,
                                price: p.price,
                                img: displayImg,
                                meta: `Size ${p.sizes[0]} · ${activeVariant.short}`,
                              });
                              showToast(`Đã thêm ${p.name} vào giỏ hàng.`);
                            }}
                            className="bg-primary text-on-primary py-2 px-1.5 font-label text-[10px] sm:text-[11px] uppercase tracking-wider rounded-xs truncate hover:bg-on-primary-container transition-colors"
                          >
                            THÊM NHANH
                          </button>
                          <button
                            type="button"
                            onClick={() => openQuickViewByProduct(p)}
                            className="bg-surface text-deep-charcoal border border-outline py-2 px-1.5 font-label text-[10px] sm:text-[11px] uppercase tracking-wider rounded-xs hover:border-primary truncate transition-colors"
                          >
                            XEM NHANH
                          </button>
                        </div>
                      </div>

                      <div className="flex justify-between gap-2">
                        <Link
                          href={`/products/${p.slug}`}
                          className="font-body text-body-md font-medium text-deep-charcoal hover:text-primary transition-colors"
                        >
                          {p.name}
                        </Link>
                        <div className="text-right shrink-0">
                          <span className="font-body text-body-md text-deep-charcoal tabular-nums block">
                            {p.priceText}
                          </span>
                          {p.originalPriceText && (
                            <span className="font-body text-body-sm text-on-surface-muted line-through tabular-nums">
                              {p.originalPriceText}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="font-body text-body-sm text-on-surface-muted mt-0.5 truncate">
                        {p.materialShort}
                      </p>

                      {/* Color Swatches */}
                      <div className="flex items-center gap-2 mt-2.5">
                        {p.variants.map((v, vIdx) => (
                          <button
                            key={v.color}
                            type="button"
                            aria-label={v.color}
                            title={v.color}
                            onClick={() =>
                              setCardVariantIdx((prev) => ({ ...prev, [p.slug]: vIdx }))
                            }
                            className={cn(
                              "w-4 h-4 rounded-full border border-outline ring-offset-2 ring-offset-warm-ivory transition-all",
                              activeIdx === vIdx
                                ? "ring-1 ring-deep-charcoal"
                                : "hover:ring-1 hover:ring-deep-charcoal"
                            )}
                            style={{ backgroundColor: v.swatch }}
                          />
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Curated Capsules Strip */}
        <section id="curated-capsules" className="bg-surface border-t border-outline py-section-sm">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
            <div className="mb-gutter-xl">
              <span className="font-label text-label-md uppercase tracking-widest text-primary block mb-2">
                BỘ SƯU TẬP CHỌN LỌC
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-charcoal uppercase">
                KHÁM PHÁ THEO CÂU CHUYỆN
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {[
                {
                  title: "Vẻ Đẹp Vượt Thời Gian",
                  desc: "Len Merino hai mặt, trench coat gabardine và sơ mi cotton hữu cơ.",
                  img: EDITORIAL_IMAGES["Bộ sưu tập Vẻ Đẹp Vượt Thời Gian"] || "/catalog-productdetail-imgs/signature_wool_coat_front.webp",
                  href: "/collections#collection-timeless",
                },
                {
                  title: "Nhịp Sống Đô Thị",
                  desc: "Blazer lanh thoáng nhẹ, quần âu xếp ly cạp cao và túi da bê thủ công.",
                  img: EDITORIAL_IMAGES["Nhịp Sống Đô Thị"] || "/catalog-productdetail-imgs/tailored_linen_blazer_front.webp",
                  href: "/collections#collection-city",
                },
                {
                  title: "Đường Nét Mềm Mại",
                  desc: "Lụa charmeuse 22 Momme và lụa satin rủ tự nhiên cho buổi tối tinh tế.",
                  img: EDITORIAL_IMAGES["Đường Nét Mềm Mại"] || "/catalog-productdetail-imgs/draped_silk_midi_dress_front.webp",
                  href: "/collections#collection-soft",
                },
              ].map((cap) => (
                <Link
                  key={cap.title}
                  href={cap.href}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xs bg-surface-container block"
                >
                  <Image
                    src={cap.img}
                    alt={cap.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/85 via-deep-charcoal/30 to-transparent p-6 flex flex-col justify-end">
                    <h3 className="font-headline text-headline-sm text-surface">{cap.title}</h3>
                    <p className="font-body text-body-sm text-surface/80 mt-1">{cap.desc}</p>
                    <span className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase tracking-widest text-surface mt-3">
                      <span>XEM BỘ SƯU TẬP</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
