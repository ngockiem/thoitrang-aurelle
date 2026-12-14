"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  RotateCcw,
  SlidersHorizontal,
  X,
} from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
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

const PAGE_SIZE = 9;

type PriceRangeKey = "all" | "under-35" | "35-60" | "over-60";

const CATEGORIES: { key: "all" | ProductCategory; label: string }[] = [
  { key: "all", label: "Tất Cả Thiết Kế" },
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

const PRICE_RANGES: { key: PriceRangeKey; label: string }[] = [
  { key: "all", label: "Tất cả mức giá" },
  { key: "under-35", label: "Dưới 3.500.000₫" },
  { key: "35-60", label: "3.500.000₫ – 6.000.000₫" },
  { key: "over-60", label: "Trên 6.000.000₫" },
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
  const [priceRange, setPriceRange] = useState<PriceRangeKey>("all");
  const [sortBy, setSortBy] = useState<"featured" | "newest" | "price-asc" | "price-desc">("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Per-card active variant index (defaults to 0 = cover/first variant)
  const [cardVariantIdx, setCardVariantIdx] = useState<Record<string, number>>({});

  const filteredProducts = useMemo(() => {
    let list = PRODUCT_LIST.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (selectedColor && !p.colors.includes(selectedColor)) return false;
      if (selectedMaterial && p.materialKey !== selectedMaterial) return false;
      if (priceRange === "under-35" && p.price >= 3500000) return false;
      if (priceRange === "35-60" && (p.price < 3500000 || p.price > 6000000)) return false;
      if (priceRange === "over-60" && p.price <= 6000000) return false;
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sortBy === "newest") return a.newest - b.newest;
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return a.order - b.order;
    });

    return list;
  }, [category, selectedColor, selectedMaterial, priceRange, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, safePage]);

  const startItem = filteredProducts.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const endItem = Math.min(safePage * PAGE_SIZE, filteredProducts.length);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: PRODUCT_LIST.length };
    for (const p of PRODUCT_LIST) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  const activeFilterCount =
    (category !== "all" ? 1 : 0) +
    (selectedColor ? 1 : 0) +
    (selectedMaterial ? 1 : 0) +
    (priceRange !== "all" ? 1 : 0);

  const handleCategoryChange = (next: "all" | ProductCategory) => {
    setCategory(next);
    setCurrentPage(1);
  };

  const handleColorToggle = (next: ProductColorKey) => {
    setSelectedColor((prev) => (prev === next ? null : next));
    setCurrentPage(1);
  };

  const handleMaterialToggle = (next: ProductMaterialKey) => {
    setSelectedMaterial((prev) => (prev === next ? null : next));
    setCurrentPage(1);
  };

  const handlePriceChange = (next: PriceRangeKey) => {
    setPriceRange(next);
    setCurrentPage(1);
  };

  const handleSortChange = (next: typeof sortBy) => {
    setSortBy(next);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setCategory("all");
    setSelectedColor(null);
    setSelectedMaterial(null);
    setPriceRange("all");
    setSortBy("featured");
    setCurrentPage(1);
  };

  const goToPage = (page: number) => {
    const bounded = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(bounded);
    const el = document.getElementById("catalog-main");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-ivory overflow-x-clip">
      <SiteHeader />

      <main className="flex-1 pt-16 sm:pt-20">
        {/* Breadcrumb & Page Title */}
        <section className="border-b border-outline bg-soft-cream/60">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-6 sm:py-gutter-xl text-center md:text-left">
            <nav
              aria-label="Breadcrumb"
              className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted mb-2.5"
            >
              <Link href="/" className="hover:text-primary transition-colors">
                Trang Chủ
              </Link>{" "}
              / <span className="text-deep-charcoal">Danh Mục Sản Phẩm</span>
            </nav>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div>
                <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-charcoal uppercase">
                  TẤT CẢ THIẾT KẾ
                </h1>
                <p className="font-body text-body-sm sm:text-body-md text-on-surface-muted mt-1 max-w-2xl mx-auto md:mx-0">
                  12 thiết kế biểu tượng trong bộ sưu tập Thu Đông &amp; Giao Mùa của AURELLE — chế tác từ len Merino Biella, lụa tơ tằm 22–25 Momme, linen Pháp và da bê Ý.
                </p>
              </div>
              <span className="font-label text-label-sm sm:text-label-md uppercase tracking-widest text-deep-charcoal tabular-nums shrink-0">
                Hiển thị {startItem}–{endItem} trên {filteredProducts.length} thiết kế
              </span>
            </div>
          </div>
        </section>

        {/* Main 12-Col Catalog: Left Editorial Sidebar + Right 3x3 Product Grid */}
        <section id="catalog-main" className="py-6 sm:py-section-sm">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
            {/* Mobile Filter Trigger & Sort Bar */}
            <div className="lg:hidden flex flex-col gap-3 mb-5 pb-4 border-b border-outline">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen((v) => !v)}
                  aria-expanded={mobileFiltersOpen}
                  className={cn(
                    "inline-flex items-center gap-2 px-3.5 py-2 rounded-xs border font-label text-[11px] uppercase tracking-widest transition-colors cursor-pointer",
                    mobileFiltersOpen || activeFilterCount > 0
                      ? "border-primary bg-primary-container text-on-primary-container"
                      : "border-outline bg-surface text-deep-charcoal"
                  )}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Bộ Lọc{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}</span>
                  <ChevronDown
                    className={cn("w-3.5 h-3.5 transition-transform", mobileFiltersOpen && "rotate-180")}
                  />
                </button>

                <LuxurySelect
                  ariaLabel="Sắp xếp thiết kế"
                  variant="editorial"
                  value={sortBy}
                  onChange={(v) => handleSortChange(v as typeof sortBy)}
                  options={SORT_OPTIONS}
                  menuAlign="right"
                  menuMinWidthClass="min-w-[220px]"
                  className="min-w-[160px]"
                />
              </div>

              {/* Mobile Quick Category Tabs */}
              <div
                className="flex items-center justify-center sm:justify-start flex-wrap gap-1.5"
                role="tablist"
                aria-label="Danh mục sản phẩm di động"
              >
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.key}
                    type="button"
                    role="tab"
                    aria-selected={category === cat.key}
                    onClick={() => handleCategoryChange(cat.key)}
                    className={cn(
                      "px-2.5 py-1.5 rounded-xs font-label text-[10px] uppercase tracking-widest border transition-colors cursor-pointer",
                      category === cat.key
                        ? "bg-primary text-on-primary border-primary"
                        : "bg-surface text-deep-charcoal border-outline"
                    )}
                  >
                    {cat.key === "all" ? "Tất Cả" : cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* LEFT SIDEBAR FILTER (Clean Editorial Style matching HTML Spec) */}
              <aside
                aria-label="Bộ lọc sản phẩm"
                className={cn(
                  "lg:col-span-3 lg:sticky lg:top-24",
                  mobileFiltersOpen ? "block" : "hidden lg:block"
                )}
              >
                <div className="border-t border-outline pt-4 lg:border-t-0 lg:pt-0 space-y-6">
                  {/* Sidebar Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-outline">
                    <div className="flex items-center gap-2">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                      <h2 className="font-label text-label-md uppercase tracking-widest text-deep-charcoal">
                        BỘ LỌC
                      </h2>
                    </div>
                    {activeFilterCount > 0 && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="inline-flex items-center gap-1 font-label text-[10px] uppercase tracking-widest text-primary hover:underline cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Đặt lại</span>
                      </button>
                    )}
                  </div>

                  {/* Filter 1: Danh Mục */}
                  <div className="space-y-2.5 pb-5 border-b border-outline">
                    <h3 className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
                      Danh Mục
                    </h3>
                    <div className="space-y-0.5" role="tablist" aria-label="Lọc theo danh mục">
                      {CATEGORIES.map((cat) => {
                        const active = category === cat.key;
                        return (
                          <button
                            key={cat.key}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => handleCategoryChange(cat.key)}
                            className={cn(
                              "w-full flex items-center justify-between py-2 px-2.5 rounded-xs font-body text-body-sm transition-colors cursor-pointer text-left",
                              active
                                ? "bg-soft-cream text-primary font-semibold"
                                : "text-deep-charcoal hover:bg-soft-cream/60"
                            )}
                          >
                            <span>{cat.label}</span>
                            <span
                              className={cn(
                                "font-label text-[11px] tabular-nums",
                                active ? "text-primary" : "text-on-surface-muted"
                              )}
                            >
                              {categoryCounts[cat.key] ?? 0}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Filter 2: Màu Sắc */}
                  <div className="space-y-3 pb-5 border-b border-outline">
                    <h3 className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
                      Màu Sắc
                    </h3>
                    <div className="space-y-1">
                      {COLORS.map((c) => {
                        const active = selectedColor === c.key;
                        return (
                          <button
                            key={c.key}
                            type="button"
                            onClick={() => handleColorToggle(c.key)}
                            className={cn(
                              "w-full flex items-center justify-between py-1.5 px-2 rounded-xs font-body text-body-sm transition-colors cursor-pointer text-left",
                              active
                                ? "bg-soft-cream text-primary font-medium"
                                : "text-deep-charcoal hover:bg-soft-cream/60"
                            )}
                          >
                            <span className="inline-flex items-center gap-2.5">
                              <span
                                className={cn(
                                  "w-4 h-4 rounded-full border border-outline shrink-0 transition-all",
                                  active && "ring-1 ring-primary ring-offset-2 ring-offset-warm-ivory"
                                )}
                                style={{ backgroundColor: c.hex }}
                              />
                              <span>{c.label}</span>
                            </span>
                            {active && <Check className="w-3.5 h-3.5 text-primary shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Filter 3: Chất Liệu */}
                  <div className="space-y-3 pb-5 border-b border-outline">
                    <h3 className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
                      Chất Liệu
                    </h3>
                    <div className="space-y-1">
                      {MATERIALS.map((m) => {
                        const active = selectedMaterial === m.key;
                        return (
                          <button
                            key={m.key}
                            type="button"
                            onClick={() => handleMaterialToggle(m.key)}
                            className={cn(
                              "w-full flex items-center gap-2.5 py-1.5 px-2 rounded-xs font-body text-body-sm transition-colors cursor-pointer text-left",
                              active
                                ? "bg-soft-cream text-primary font-medium"
                                : "text-deep-charcoal hover:bg-soft-cream/60"
                            )}
                          >
                            <span
                              className={cn(
                                "w-4 h-4 rounded-[3px] border flex items-center justify-center shrink-0 transition-colors",
                                active
                                  ? "bg-primary border-primary text-on-primary"
                                  : "border-outline-variant bg-surface"
                              )}
                            >
                              {active && <Check className="w-3 h-3" />}
                            </span>
                            <span>{m.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Filter 4: Mức Giá */}
                  <div className="space-y-3">
                    <h3 className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
                      Mức Giá
                    </h3>
                    <div className="space-y-1">
                      {PRICE_RANGES.map((pr) => {
                        const active = priceRange === pr.key;
                        return (
                          <button
                            key={pr.key}
                            type="button"
                            onClick={() => handlePriceChange(pr.key)}
                            className={cn(
                              "w-full flex items-center gap-2.5 py-1.5 px-2 rounded-xs font-body text-body-sm transition-colors cursor-pointer text-left",
                              active
                                ? "bg-soft-cream text-primary font-medium"
                                : "text-deep-charcoal hover:bg-soft-cream/60"
                            )}
                          >
                            <span
                              className={cn(
                                "w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0",
                                active ? "border-primary" : "border-outline-variant bg-surface"
                              )}
                            >
                              {active && <span className="w-2 h-2 rounded-full bg-primary" />}
                            </span>
                            <span className="tabular-nums">{pr.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </aside>

              {/* RIGHT PRODUCT CONTENT (9 Cols on Desktop — 3x3 Grid / 9 results per page) */}
              <div className="lg:col-span-9 space-y-6 min-w-0">
                {/* Desktop Top Utility Bar */}
                <div className="hidden lg:flex items-center justify-between gap-4 pb-4 border-b border-outline">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-body text-body-sm text-on-surface-muted tabular-nums mr-1">
                      Trang {safePage}/{totalPages} · {filteredProducts.length} thiết kế phù hợp
                    </span>
                    {category !== "all" && (
                      <button
                        type="button"
                        onClick={() => handleCategoryChange("all")}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs bg-soft-cream border border-outline font-label text-[10px] uppercase tracking-widest text-deep-charcoal hover:border-primary cursor-pointer"
                      >
                        <span>{CATEGORIES.find((c) => c.key === category)?.label}</span>
                        <X className="w-3 h-3" />
                      </button>
                    )}
                    {selectedColor && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedColor(null);
                          setCurrentPage(1);
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs bg-soft-cream border border-outline font-label text-[10px] uppercase tracking-widest text-deep-charcoal hover:border-primary cursor-pointer"
                      >
                        <span>{COLORS.find((c) => c.key === selectedColor)?.label}</span>
                        <X className="w-3 h-3" />
                      </button>
                    )}
                    {selectedMaterial && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedMaterial(null);
                          setCurrentPage(1);
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs bg-soft-cream border border-outline font-label text-[10px] uppercase tracking-widest text-deep-charcoal hover:border-primary cursor-pointer"
                      >
                        <span>{MATERIALS.find((m) => m.key === selectedMaterial)?.label}</span>
                        <X className="w-3 h-3" />
                      </button>
                    )}
                    {priceRange !== "all" && (
                      <button
                        type="button"
                        onClick={() => handlePriceChange("all")}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs bg-soft-cream border border-outline font-label text-[10px] uppercase tracking-widest text-deep-charcoal hover:border-primary cursor-pointer"
                      >
                        <span>{PRICE_RANGES.find((pr) => pr.key === priceRange)?.label}</span>
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  <LuxurySelect
                    ariaLabel="Sắp xếp thiết kế"
                    variant="editorial"
                    value={sortBy}
                    onChange={(v) => handleSortChange(v as typeof sortBy)}
                    options={SORT_OPTIONS}
                    menuAlign="right"
                    menuMinWidthClass="min-w-[230px]"
                    className="min-w-[190px]"
                  />
                </div>

                {/* Product Grid (max 9 items per page) */}
                {paginatedProducts.length === 0 ? (
                  <div className="py-16 sm:py-20 px-4 text-center space-y-4 bg-surface border border-outline rounded-xs">
                    <p className="font-headline text-[19px] sm:text-headline-md text-deep-charcoal">
                      Không tìm thấy thiết kế phù hợp với bộ lọc.
                    </p>
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="px-6 py-3 bg-primary text-on-primary rounded-xs font-label text-label-md uppercase tracking-widest cursor-pointer"
                    >
                      XEM TẤT CẢ 12 THIẾT KẾ
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-7 sm:gap-x-gutter-lg sm:gap-y-gutter-xl">
                      {paginatedProducts.map((p, idx) => {
                        const activeIdx = cardVariantIdx[p.slug] ?? 0;
                        const activeVariant = p.variants[activeIdx] || p.variants[0];
                        const displayImg =
                          activeIdx === 0 ? p.cover : activeVariant.images[0]?.src || p.cover;
                        const hoverImg =
                          activeVariant.images.find((img) => img.src.includes("_detail"))?.src ||
                          activeVariant.images[activeVariant.images.length - 1]?.src ||
                          displayImg;
                        const wished = isWishlisted(p.name);

                        return (
                          <article key={p.slug} className="group flex flex-col">
                            <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-container rounded-xs mb-2.5 sm:mb-3">
                              <Link
                                href={`/products/${p.slug}`}
                                className="block w-full h-full relative"
                              >
                                <EditorialImage
                                  key={`primary-${p.slug}-${displayImg}`}
                                  src={displayImg}
                                  alt={p.name}
                                  fill
                                  priority={safePage === 1 && idx < 3}
                                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                  className="object-cover transition-all duration-image-hover group-hover:scale-[1.03] group-hover:opacity-0"
                                />
                                {hoverImg !== displayImg && (
                                  <EditorialImage
                                    key={`hover-${p.slug}-${hoverImg}`}
                                    src={hoverImg}
                                    alt={`${p.name} - chi tiết`}
                                    fill
                                    disableFade
                                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                    className="object-cover opacity-0 transition-all duration-image-hover group-hover:opacity-100 group-hover:scale-[1.03]"
                                  />
                                )}
                              </Link>

                              {p.badge && (
                                <span className="z-10 pointer-events-none absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-surface/95 text-deep-charcoal border border-outline px-2 sm:px-2.5 py-0.5 sm:py-1 font-label text-[9px] sm:text-label-sm uppercase tracking-widest">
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
                                className="z-10 absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-8 h-8 rounded-full bg-surface/90 text-deep-charcoal flex items-center justify-center hover:text-primary transition-colors cursor-pointer"
                              >
                                <Heart className={cn("w-4 h-4", wished && "fill-primary text-primary")} />
                              </button>

                              <div className="z-10 hidden sm:grid absolute inset-x-3 bottom-3 grid-cols-2 gap-1.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-state-change">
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
                                  className="bg-primary text-on-primary py-2 px-1.5 font-label text-[10px] sm:text-[11px] uppercase tracking-wider rounded-xs truncate hover:bg-on-primary-container transition-colors cursor-pointer"
                                >
                                  THÊM NHANH
                                </button>
                                <button
                                  type="button"
                                  onClick={() => openQuickViewByProduct(p)}
                                  className="bg-surface text-deep-charcoal border border-outline py-2 px-1.5 font-label text-[10px] sm:text-[11px] uppercase tracking-wider rounded-xs hover:border-primary truncate transition-colors cursor-pointer"
                                >
                                  XEM NHANH
                                </button>
                              </div>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-2">
                              <Link
                                href={`/products/${p.slug}`}
                                className="font-body text-body-sm sm:text-body-md font-medium text-deep-charcoal hover:text-primary transition-colors line-clamp-1 sm:line-clamp-none"
                              >
                                {p.name}
                              </Link>
                              <div className="sm:text-right shrink-0">
                                <span className="font-body text-body-sm sm:text-body-md text-deep-charcoal tabular-nums block">
                                  {p.priceText}
                                </span>
                                {p.originalPriceText && (
                                  <span className="font-body text-[11px] sm:text-body-sm text-on-surface-muted line-through tabular-nums">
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
                                    "w-4 h-4 rounded-full border border-outline ring-offset-2 ring-offset-warm-ivory transition-all cursor-pointer",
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

                    {/* Pagination Bar (9 products per page) */}
                    <div className="pt-8 mt-6 border-t border-outline flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                      <p className="font-body text-body-sm text-on-surface-muted tabular-nums">
                        Hiển thị <strong className="text-deep-charcoal font-medium">{startItem}–{endItem}</strong> trong{" "}
                        <strong className="text-deep-charcoal font-medium">{filteredProducts.length}</strong> thiết kế
                        {totalPages > 1 ? ` · Trang ${safePage} / ${totalPages}` : ""}
                      </p>

                      {totalPages > 1 && (
                        <nav aria-label="Phân trang danh mục" className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={safePage === 1}
                            onClick={() => goToPage(safePage - 1)}
                            aria-label="Trang trước"
                            className={cn(
                              "inline-flex items-center gap-1 px-3 h-10 rounded-xs border font-label text-[11px] uppercase tracking-widest transition-colors",
                              safePage === 1
                                ? "border-outline/60 text-on-surface-muted/50 bg-surface/50 cursor-not-allowed"
                                : "border-outline bg-surface text-deep-charcoal hover:border-deep-charcoal cursor-pointer"
                            )}
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                            <span>Trước</span>
                          </button>

                          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                            <button
                              key={pageNum}
                              type="button"
                              aria-current={safePage === pageNum ? "page" : undefined}
                              onClick={() => goToPage(pageNum)}
                              className={cn(
                                "w-10 h-10 rounded-xs border font-label text-label-md tabular-nums transition-colors cursor-pointer",
                                safePage === pageNum
                                  ? "bg-primary text-on-primary border-primary"
                                  : "bg-surface text-deep-charcoal border-outline hover:border-deep-charcoal"
                              )}
                            >
                              {pageNum}
                            </button>
                          ))}

                          <button
                            type="button"
                            disabled={safePage === totalPages}
                            onClick={() => goToPage(safePage + 1)}
                            aria-label="Trang tiếp"
                            className={cn(
                              "inline-flex items-center gap-1 px-3 h-10 rounded-xs border font-label text-[11px] uppercase tracking-widest transition-colors",
                              safePage === totalPages
                                ? "border-outline/60 text-on-surface-muted/50 bg-surface/50 cursor-not-allowed"
                                : "border-outline bg-surface text-deep-charcoal hover:border-deep-charcoal cursor-pointer"
                            )}
                          >
                            <span>Sau</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </nav>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Curated Capsules Strip */}
        <section id="curated-capsules" className="bg-surface border-t border-outline py-section-sm">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
            <div className="mb-gutter-xl text-center md:text-left">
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
                  img:
                    EDITORIAL_IMAGES["Bộ sưu tập Vẻ Đẹp Vượt Thời Gian"] ||
                    "/images/static/collection_timeless_heritage.webp",
                  href: "/collections#collection-timeless",
                },
                {
                  title: "Nhịp Sống Đô Thị",
                  desc: "Blazer lanh thoáng nhẹ, quần âu xếp ly cạp cao và túi da bê thủ công.",
                  img:
                    EDITORIAL_IMAGES["Nhịp Sống Đô Thị"] ||
                    "/images/static/collection_city_tailoring.webp",
                  href: "/collections#collection-city",
                },
                {
                  title: "Đường Nét Mềm Mại",
                  desc: "Lụa charmeuse 22 Momme và lụa satin rủ tự nhiên cho buổi tối tinh tế.",
                  img:
                    EDITORIAL_IMAGES["Đường Nét Mềm Mại"] ||
                    "/images/static/collection_soft_minimalism.webp",
                  href: "/collections#collection-soft",
                },
              ].map((cap) => (
                <Link
                  key={cap.title}
                  href={cap.href}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xs bg-surface-container block"
                >
                  <EditorialImage
                    src={cap.img}
                    alt={cap.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/85 via-deep-charcoal/30 via-[35%] to-transparent p-4 sm:p-6 flex flex-col justify-end items-center sm:items-start text-center sm:text-left">
                    <h3 className="font-headline text-[19px] sm:text-headline-sm text-surface">
                      {cap.title}
                    </h3>
                    <p className="font-body text-[12px] sm:text-body-sm text-surface/85 mt-1 line-clamp-2 sm:line-clamp-none">
                      {cap.desc}
                    </p>
                    <span className="inline-flex items-center gap-1.5 font-label text-[10px] sm:text-label-sm uppercase tracking-widest text-surface mt-2.5 sm:mt-3">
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
