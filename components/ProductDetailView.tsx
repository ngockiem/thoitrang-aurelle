"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  Star,
  Truck,
  X,
  ZoomIn,
} from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useStore } from "@/components/StoreProvider";
import { EDITORIAL_IMAGES } from "@/data/editorial";
import {
  DEFAULT_REVIEWS,
  PRODUCT_LIST,
  PRODUCTS,
  SIZE_CHART_ROWS,
  SLUG_ORDER,
  type Product,
  type ProductReview,
} from "@/data/products";
import { cn, formatVND } from "@/lib/utils";

interface ProductDetailViewProps {
  slug: string;
}

export default function ProductDetailView({ slug }: ProductDetailViewProps) {
  const product: Product = PRODUCTS[slug] || PRODUCTS["signature-wool-coat"];
  return <ProductDetailContent key={product.slug} product={product} />;
}

function ProductDetailContent({ product }: { product: Product }) {
  const currentIdx = SLUG_ORDER.indexOf(product.slug as (typeof SLUG_ORDER)[number]);
  const prevSlug = SLUG_ORDER[(currentIdx - 1 + SLUG_ORDER.length) % SLUG_ORDER.length];
  const nextSlug = SLUG_ORDER[(currentIdx + 1) % SLUG_ORDER.length];

  const { addToCart, toggleWishlist, isWishlisted, showToast } = useStore();

  const [variantIdx, setVariantIdx] = useState(0);
  const [imageIdx, setImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "S");
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string>("detail");
  const [sizeModalOpen, setSizeModalOpen] = useState(false);
  const [zoomModalOpen, setZoomModalOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviews, setReviews] = useState<ProductReview[]>(DEFAULT_REVIEWS);
  const [reviewAuthor, setReviewAuthor] = useState("");
  const [reviewMeta, setReviewMeta] = useState("");
  const [reviewContent, setReviewContent] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [showTop, setShowTop] = useState(false);

  const recTrackRef = useRef<HTMLDivElement>(null);
  const recTargetRef = useRef<number | null>(null);
  const [recCanPrev, setRecCanPrev] = useState(false);
  const [recCanNext, setRecCanNext] = useState(true);

  const handleRecScroll = useCallback(() => {
    const el = recTrackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setRecCanPrev(el.scrollLeft > 8);
    setRecCanNext(max > 8 && el.scrollLeft < max - 8);
    if (recTargetRef.current !== null && Math.abs(el.scrollLeft - recTargetRef.current) < 12) {
      recTargetRef.current = null;
    }
  }, []);

  useEffect(() => {
    const el = recTrackRef.current;
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    handleRecScroll();
    window.addEventListener("resize", handleRecScroll);
    let ro: ResizeObserver | null = null;
    if (el && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => handleRecScroll());
      ro.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleRecScroll);
      ro?.disconnect();
    };
  }, [handleRecScroll]);

  const activeVariant = product.variants[variantIdx] || product.variants[0];
  const galleryImages = activeVariant.images;
  const activeImage = galleryImages[imageIdx] || galleryImages[0];

  const prevImage = useCallback(
    () => setImageIdx((i) => (i - 1 + galleryImages.length) % galleryImages.length),
    [galleryImages.length]
  );
  const nextImage = useCallback(
    () => setImageIdx((i) => (i + 1) % galleryImages.length),
    [galleryImages.length]
  );

  useEffect(() => {
    if (!zoomModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomModalOpen(false);
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomModalOpen, prevImage, nextImage]);

  const scrollRec = (dir: -1 | 1) => {
    const el = recTrackRef.current;
    if (!el) return;
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    const firstCard = el.querySelector("article") as HTMLElement | null;
    const gap = typeof window !== "undefined" && window.innerWidth >= 640 ? 24 : 16;
    const unitStep = firstCard ? firstCard.offsetWidth + gap : Math.max(240, el.clientWidth);
    const base = recTargetRef.current ?? el.scrollLeft;
    const snappedSlot = Math.round(base / unitStep) + dir;
    const target = Math.min(max, Math.max(0, Math.round(snappedSlot * unitStep)));
    recTargetRef.current = target;
    el.scrollTo({ left: target, behavior: "smooth" });
    setRecCanPrev(target > 8);
    setRecCanNext(target < max - 8);
  };

  const lookProducts = useMemo(
    () => product.completeLook.map((s) => PRODUCTS[s]).filter(Boolean),
    [product.completeLook]
  );

  const bundleTotal = useMemo(
    () => product.price + lookProducts.reduce((sum, item) => sum + item.price, 0),
    [product.price, lookProducts]
  );

  const relatedProducts = useMemo(
    () => PRODUCT_LIST.filter((p) => p.slug !== product.slug).slice(0, 8),
    [product.slug]
  );

  const recentProducts = useMemo(() => {
    const picks = ["emerald-silk-dress", "organic-poplin-shirt", "pleated-wide-trouser", "atelier-calfskin-bag"];
    return picks.filter((s) => s !== product.slug).map((s) => PRODUCTS[s]).slice(0, 4);
  }, [product.slug]);

  const wished = isWishlisted(product.name);

  const handleAddToBag = () => {
    addToCart({
      slug: product.slug,
      name: product.name,
      price: product.price,
      img: product.cover,
      meta: `Size ${selectedSize} · ${activeVariant.color}`,
      qty,
    });
    showToast(`Đã thêm ${qty} × ${product.name} (${selectedSize}) vào giỏ hàng.`);
  };

  const handleAddCompleteLook = () => {
    addToCart({
      slug: product.slug,
      name: `Trọn bộ ${product.name} (${lookProducts.length + 1} món)`,
      price: bundleTotal,
      img: product.cover,
      meta: `Size ${selectedSize}`,
      qty: 1,
    });
    showToast(`Đã thêm trọn bộ ${lookProducts.length + 1} món vào giỏ hàng.`);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewContent.trim()) return;
    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        author: reviewAuthor.trim(),
        date: "Hôm nay",
        verified: true,
        rating: 5,
        meta: reviewMeta.trim() || `Size ${selectedSize} · ${activeVariant.short}`,
        content: reviewContent.trim(),
      },
      ...prev,
    ]);
    setReviewAuthor("");
    setReviewMeta("");
    setReviewContent("");
    setReviewModalOpen(false);
    showToast("Cảm ơn bạn đã gửi đánh giá cho AURELLE.");
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-ivory">
      <SiteHeader />

      <main className="flex-1 pt-16 sm:pt-20 pb-20 lg:pb-0">
        {/* Breadcrumb & Prev/Next */}
        <section className="border-b border-outline bg-warm-ivory">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <nav aria-label="Breadcrumb" className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted flex flex-wrap items-center gap-1.5">
              <Link href="/" className="hover:text-primary">
                Trang Chủ
              </Link>
              <span>/</span>
              <Link href="/catalog" className="hover:text-primary">
                Trang Phục
              </Link>
              <span>/</span>
              <Link href={`/catalog?cat=${product.category}`} className="hover:text-primary">
                {product.categoryLabel}
              </Link>
              <span>/</span>
              <span className="text-deep-charcoal">{product.name}</span>
            </nav>

            <div className="flex items-center gap-3 font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
              <Link
                href={`/products/${prevSlug}`}
                className="inline-flex items-center gap-1 hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Sản Phẩm Trước</span>
              </Link>
              <span>|</span>
              <Link
                href={`/products/${nextSlug}`}
                className="inline-flex items-center gap-1 hover:text-primary transition-colors"
              >
                <span>Sản Phẩm Tiếp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Main 12-Col Product Showcase */}
        <section className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-gutter-xl lg:py-section-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left 7-Col Editorial Gallery */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4">
              {/* Thumbnails */}
              <div className="order-2 sm:order-1 sm:col-span-2 flex sm:flex-col gap-3 overflow-x-auto no-scrollbar">
                {galleryImages.map((img, idx) => (
                  <button
                    key={`${img.src}-${idx}`}
                    type="button"
                    onClick={() => setImageIdx(idx)}
                    aria-label={img.label}
                    className={cn(
                      "relative aspect-[3/4] w-16 sm:w-full shrink-0 rounded-xs overflow-hidden border transition-all bg-surface-container",
                      imageIdx === idx
                        ? "border-primary ring-1 ring-primary"
                        : "border-outline opacity-75 hover:opacity-100"
                    )}
                  >
                    <EditorialImage
                      src={img.src}
                      alt={`${product.name} - ${img.label}`}
                      fill
                      sizes="100px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Primary 3:4 Image Slider */}
              <div className="order-1 sm:order-2 sm:col-span-10 relative aspect-[3/4] rounded-xs overflow-hidden bg-surface-container border border-outline group">
                {galleryImages.map((img, idx) => {
                  const isActive = idx === imageIdx;
                  return (
                    <div
                      key={`${activeVariant.colorKey}-${img.src}-${idx}`}
                      aria-hidden={!isActive}
                      className={cn(
                        "absolute inset-0 transition-opacity duration-300 ease-out",
                        isActive ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 z-0 pointer-events-none"
                      )}
                    >
                      <EditorialImage
                        src={img.src}
                        alt={`${product.name} - ${img.label}`}
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  );
                })}

                {galleryImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevImage}
                      aria-label="Ảnh trước"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-warm-ivory/95 text-deep-charcoal border border-outline shadow-sm flex items-center justify-center opacity-95 hover:bg-deep-charcoal hover:text-surface transition-all cursor-pointer z-20"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextImage}
                      aria-label="Ảnh tiếp"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-warm-ivory/95 text-deep-charcoal border border-outline shadow-sm flex items-center justify-center opacity-95 hover:bg-deep-charcoal hover:text-surface transition-all cursor-pointer z-20"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <span className="absolute bottom-4 left-4 bg-warm-ivory/95 backdrop-blur-sm text-deep-charcoal px-3 py-1 rounded-xs font-label text-label-sm uppercase tracking-widest border border-outline z-20">
                  {activeImage.label} · 0{imageIdx + 1}/0{galleryImages.length}
                </span>
                <button
                  type="button"
                  onClick={() => setZoomModalOpen(true)}
                  aria-label="Xem phóng to sản phẩm"
                  className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-surface/95 text-deep-charcoal border border-outline shadow-sm flex items-center justify-center hover:bg-deep-charcoal hover:text-surface transition-colors cursor-pointer z-20"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right 5-Col Sticky Product Details */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-3 pb-5 border-b border-outline">
                <span className="font-label text-label-md uppercase tracking-widest text-primary block">
                  {product.collectionLabel}
                </span>
                <h1 className="font-display text-headline-lg-mobile sm:text-headline-lg text-deep-charcoal">
                  {product.name}
                </h1>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-body text-[22px] font-semibold text-deep-charcoal tabular-nums">
                      {product.priceText}
                    </span>
                    {product.originalPriceText && (
                      <span className="font-body text-body-md text-on-surface-muted line-through tabular-nums">
                        {product.originalPriceText}
                      </span>
                    )}
                  </div>
                  <a
                    href="#customer-reviews"
                    className="inline-flex items-center gap-1.5 font-body text-body-sm text-deep-charcoal hover:text-primary"
                  >
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    <span className="font-medium tabular-nums">{product.ratingScore}</span>
                    <span className="text-on-surface-muted">{product.ratingCount}</span>
                  </a>
                </div>
                <p className="font-body text-body-md text-on-surface-muted leading-relaxed pt-1">
                  {product.shortDesc}
                </p>
              </div>

              {/* Color Swatches */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md uppercase tracking-widest text-deep-charcoal">
                    Màu Sắc: <strong className="font-semibold text-primary">{activeVariant.color}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.color}
                      type="button"
                      aria-label={v.color}
                      onClick={() => {
                        setVariantIdx(idx);
                        setImageIdx(0);
                      }}
                      className={cn(
                        "w-8 h-8 rounded-full border border-outline ring-offset-2 ring-offset-warm-ivory transition-all",
                        variantIdx === idx
                          ? "ring-2 ring-deep-charcoal scale-105"
                          : "hover:ring-1 hover:ring-deep-charcoal"
                      )}
                      style={{ backgroundColor: v.swatch }}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md uppercase tracking-widest text-deep-charcoal">
                    Kích Cỡ: <strong className="font-semibold text-primary">{selectedSize}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSizeModalOpen(true)}
                    className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase tracking-widest text-primary hover:underline"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>Bảng Quy Đổi Kích Cỡ</span>
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={cn(
                        "py-2.5 rounded-xs border font-label text-label-md uppercase tracking-widest transition-colors",
                        selectedSize === sz
                          ? "bg-primary text-on-primary border-primary"
                          : "bg-surface text-deep-charcoal border-outline hover:border-deep-charcoal"
                      )}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity + Add to Cart + Wishlist */}
              <div className="flex items-stretch gap-3 pt-1">
                <div className="inline-flex items-center border border-outline bg-surface rounded-xs">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Giảm số lượng"
                    className="w-10 h-12 flex items-center justify-center text-deep-charcoal hover:text-primary"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-body text-body-md font-medium tabular-nums">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Tăng số lượng"
                    className="w-10 h-12 flex items-center justify-center text-deep-charcoal hover:text-primary"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="flex-1 bg-primary text-on-primary py-3.5 px-6 rounded-xs font-label text-label-lg uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                >
                  THÊM VÀO GIỎ HÀNG
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const added = toggleWishlist({
                      slug: product.slug,
                      name: product.name,
                      price: product.price,
                      img: product.cover,
                    });
                    showToast(
                      added
                        ? "Đã lưu vào danh sách yêu thích."
                        : "Đã bỏ khỏi danh sách yêu thích."
                    );
                  }}
                  aria-label="Lưu vào yêu thích"
                  className={cn(
                    "w-12 h-12 rounded-xs border flex items-center justify-center transition-colors",
                    wished
                      ? "border-primary bg-primary-container text-primary"
                      : "border-outline bg-surface text-deep-charcoal hover:border-primary"
                  )}
                >
                  <Heart className={cn("w-5 h-5", wished && "fill-primary")} />
                </button>
              </div>

              {/* Service Highlights */}
              <div className="grid grid-cols-2 gap-3 p-4 bg-soft-cream rounded-xs border border-outline font-body text-body-sm">
                <div className="flex items-center gap-2 text-deep-charcoal">
                  <Truck className="w-4 h-4 text-primary shrink-0" />
                  <span>Miễn phí giao hàng từ 3 triệu</span>
                </div>
                <div className="flex items-center gap-2 text-deep-charcoal">
                  <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                  <span>Đổi size linh hoạt 30 ngày</span>
                </div>
              </div>

              {/* Accordion */}
              <div className="divide-y divide-outline border-t border-b border-outline">
                {[
                  { id: "detail", title: "Chi Tiết Thiết Kế", content: product.detailDesc },
                  { id: "material", title: "Chất Liệu & Xuất Xứ", content: product.material },
                  { id: "care", title: "Hướng Dẫn Bảo Quản", content: product.care },
                  { id: "fit", title: "Phom Dáng & Kích Cỡ", content: product.fit },
                ].map((acc) => {
                  const isOpen = openAccordion === acc.id;
                  const panelId = `product-acc-${acc.id}`;
                  return (
                    <div key={acc.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenAccordion(isOpen ? "" : acc.id)}
                        className="w-full py-4 flex items-center justify-between text-left font-label text-label-md uppercase tracking-widest text-deep-charcoal hover:text-primary cursor-pointer transition-colors"
                      >
                        <span>{acc.title}</span>
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 transition-transform duration-300",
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
                          <div className="pb-4 font-body text-body-md text-on-surface-muted leading-relaxed">
                            {acc.content}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Complete The Look */}
        <section id="complete-the-look" className="bg-soft-cream border-t border-outline py-section-sm">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-gutter-xl">
              <div>
                <span className="font-label text-label-md uppercase tracking-widest text-primary block mb-2">
                  GỢI Ý PHỐI ĐỒ
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-charcoal uppercase">
                  HOÀN THIỆN BỘ TRANG PHỤC
                </h2>
              </div>
              <button
                type="button"
                onClick={handleAddCompleteLook}
                className="px-6 py-3.5 bg-primary text-on-primary rounded-xs font-label text-label-md uppercase tracking-widest hover:bg-on-primary-container transition-colors self-start"
              >
                MUA TRỌN BỘ ({lookProducts.length + 1} MÓN) · {formatVND(bundleTotal)}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
              <Link
                href="/lookbook"
                className="lg:col-span-4 relative aspect-[3/4] lg:aspect-auto lg:min-h-[260px] rounded-xs overflow-hidden bg-surface-container border border-outline group block"
              >
                <EditorialImage
                  src={EDITORIAL_IMAGES["Người mẫu Việt Nam trong bộ suit trắng ngà đơn sắc"]}
                  alt="Gợi ý phối đồ đồng bộ AURELLE"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-image-hover group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/85 via-deep-charcoal/25 via-[35%] to-transparent p-4 sm:p-5 flex flex-col justify-end">
                  <span className="font-label text-[10px] uppercase tracking-widest text-surface/85">
                    LOOKBOOK ATELIER
                  </span>
                  <span className="font-headline text-[18px] sm:text-headline-sm text-surface mt-0.5">
                    Khám Phá Các Bản Phối Đồng Điệu →
                  </span>
                </div>
              </Link>

              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg content-start">
                {lookProducts.map((lp) => (
                  <article
                    key={lp.slug}
                    className="bg-surface border border-outline rounded-xs p-4 flex items-center gap-4 group"
                  >
                    <Link
                      href={`/products/${lp.slug}`}
                      className="relative w-24 h-32 rounded-xs overflow-hidden bg-surface-container shrink-0"
                    >
                      <EditorialImage
                        src={lp.cover}
                        alt={lp.name}
                        fill
                        sizes="96px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </Link>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted block">
                        {lp.categoryLabel}
                      </span>
                      <Link
                        href={`/products/${lp.slug}`}
                        className="font-body text-body-md font-medium text-deep-charcoal hover:text-primary block truncate"
                      >
                        {lp.name}
                      </Link>
                      <p className="font-body text-body-md text-primary font-semibold tabular-nums">
                        {lp.priceText}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart({
                            slug: lp.slug,
                            name: lp.name,
                            price: lp.price,
                            img: lp.cover,
                            meta: `Size ${lp.sizes[0]}`,
                          });
                          showToast(`Đã thêm ${lp.name} vào giỏ hàng.`);
                        }}
                        className="mt-1 inline-block font-label text-[11px] uppercase tracking-widest text-deep-charcoal border-b border-deep-charcoal hover:text-primary hover:border-primary"
                      >
                        + THÊM VÀO GIỎ
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* You May Also Like */}
        <section id="you-may-also-like" className="bg-warm-ivory border-t border-outline py-section-sm">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
            <div className="flex items-end justify-between gap-4 mb-gutter-xl">
              <div>
                <span className="font-label text-label-md uppercase tracking-widest text-primary block mb-2">
                  GỢI Ý DÀNH RIÊNG
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-charcoal uppercase">
                  CÓ THỂ BẠN SẼ THÍCH
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Trước"
                  disabled={!recCanPrev}
                  onClick={() => scrollRec(-1)}
                  className={cn(
                    "w-10 h-10 rounded-full border border-outline bg-surface flex items-center justify-center transition-colors",
                    recCanPrev
                      ? "text-deep-charcoal hover:border-deep-charcoal cursor-pointer"
                      : "text-on-surface-muted/40 cursor-not-allowed"
                  )}
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Tiếp"
                  disabled={!recCanNext}
                  onClick={() => scrollRec(1)}
                  className={cn(
                    "w-10 h-10 rounded-full border border-outline bg-surface flex items-center justify-center transition-colors",
                    recCanNext
                      ? "text-deep-charcoal hover:border-deep-charcoal cursor-pointer"
                      : "text-on-surface-muted/40 cursor-not-allowed"
                  )}
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={recTrackRef}
              onScroll={handleRecScroll}
              className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth pb-2"
            >
              {relatedProducts.map((rp) => (
                <article
                  key={rp.slug}
                  className="group shrink-0 snap-start w-[calc((100%-16px)/2)] sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-72px)/4)] flex flex-col"
                >
                  <div className="relative aspect-[3/4] rounded-xs overflow-hidden bg-surface-container mb-2.5 sm:mb-3">
                    <Link href={`/products/${rp.slug}`} className="relative block w-full h-full">
                      <EditorialImage
                        src={rp.cover}
                        alt={rp.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                      />
                    </Link>
                    <div className="hidden sm:block absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-state-change">
                      <button
                        type="button"
                        onClick={() => {
                          addToCart({
                            slug: rp.slug,
                            name: rp.name,
                            price: rp.price,
                            img: rp.cover,
                            meta: `Size ${rp.sizes[0]}`,
                          });
                          showToast(`Đã thêm ${rp.name} vào giỏ hàng.`);
                        }}
                        className="w-full bg-primary text-on-primary py-2.5 font-label text-label-md uppercase tracking-widest rounded-xs"
                      >
                        THÊM NHANH
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-2">
                    <Link
                      href={`/products/${rp.slug}`}
                      className="font-body text-body-sm sm:text-body-md font-medium text-deep-charcoal hover:text-primary line-clamp-1 sm:line-clamp-none"
                    >
                      {rp.name}
                    </Link>
                    <span className="font-body text-body-sm sm:text-body-md text-deep-charcoal tabular-nums shrink-0">
                      {rp.priceText}
                    </span>
                  </div>
                  <p className="font-body text-[12px] sm:text-body-sm text-on-surface-muted truncate mt-0.5">
                    {rp.materialShort}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Customer Reviews */}
        <section id="customer-reviews" className="bg-surface py-gutter-xl lg:py-section-sm border-t border-b border-outline">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
              <div className="lg:col-span-4 space-y-4">
                <span className="font-label text-label-md uppercase tracking-widest text-primary block">
                  TRẢI NGHIỆM THỰC TẾ
                </span>
                <h2 className="font-headline text-[22px] leading-[1.25] sm:text-headline-lg text-deep-charcoal uppercase">
                  ĐÁNH GIÁ TỪ KHÁCH HÀNG.
                </h2>
                <div className="p-6 bg-warm-ivory border border-outline rounded-xs space-y-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-display-lg text-deep-charcoal tabular-nums">
                      {product.ratingScore}
                    </span>
                    <div>
                      <div className="flex items-center gap-0.5 text-primary">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star key={n} className="w-4 h-4 fill-primary" />
                        ))}
                      </div>
                      <p className="font-body text-body-sm text-on-surface-muted mt-1">
                        {product.ratingCount} đã xác thực
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReviewModalOpen(true)}
                    className="w-full py-3 bg-primary text-on-primary rounded-xs font-label text-label-md uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                  >
                    VIẾT ĐÁNH GIÁ
                  </button>
                </div>
              </div>

              <div className="lg:col-span-8 divide-y divide-outline">
                {reviews.map((rev) => (
                  <article key={rev.id} className="py-5 first:pt-0 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-body text-body-md font-semibold text-deep-charcoal">
                          {rev.author}
                        </span>
                        {rev.verified && (
                          <span className="font-label text-[10px] uppercase tracking-wider px-2 py-0.5 bg-primary-container text-on-primary-container rounded-xs">
                            Đã mua hàng
                          </span>
                        )}
                      </div>
                      <span className="font-body text-body-sm text-on-surface-muted">{rev.date}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-0.5 text-primary">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-primary" />
                        ))}
                      </div>
                      <span className="font-body text-body-sm text-on-surface-muted">{rev.meta}</span>
                    </div>
                    <p className="font-body text-body-md text-deep-charcoal leading-relaxed">
                      {rev.content}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recently Viewed */}
        <section className="bg-warm-ivory py-section-sm border-b border-outline">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
            <div className="flex items-center justify-between mb-gutter-lg">
              <h2 className="font-label text-label-lg uppercase tracking-widest text-deep-charcoal">
                ĐÃ XEM GẦN ĐÂY
              </h2>
              <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
                {recentProducts.length} THIẾT KẾ
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-gutter-lg">
              {recentProducts.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/products/${rp.slug}`}
                  className="group flex items-center gap-3 bg-surface border border-outline rounded-xs p-2.5 hover:border-primary transition-colors min-w-0"
                >
                  <div className="relative w-14 h-18 sm:w-16 sm:h-20 rounded-xs overflow-hidden bg-surface-container shrink-0">
                    <EditorialImage
                      src={rp.cover}
                      alt={rp.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-body text-body-sm font-medium text-deep-charcoal truncate group-hover:text-primary">
                      {rp.name}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-muted tabular-nums mt-0.5">
                      {rp.priceText}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="bg-soft-cream py-section-sm">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-headline text-headline-md text-deep-charcoal">
                Đăng Ký Nhận Tin Từ AURELLE Atelier
              </h2>
              <p className="font-body text-body-md text-on-surface-muted mt-1">
                Nhận thông báo sớm về các bộ sưu tập giới hạn và đặc quyền thành viên.
              </p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newsletterEmail.trim()) return;
                showToast("Đăng ký thành công. Kiểm tra email để nhận ưu đãi từ AURELLE.");
                setNewsletterEmail("");
              }}
              className="flex w-full md:w-auto gap-2"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Email của bạn..."
                className="flex-1 min-w-0 md:w-72 px-4 py-3 bg-surface border border-outline rounded-xs font-body text-body-md"
              />
              <button
                type="submit"
                className="px-5 sm:px-6 py-3 bg-primary text-on-primary rounded-xs font-label text-label-md uppercase tracking-widest hover:bg-on-primary-container shrink-0 whitespace-nowrap"
              >
                ĐĂNG KÝ
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Mobile Sticky Bottom Add Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-warm-ivory/95 backdrop-blur-md border-t border-outline px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-body text-[13px] font-medium text-deep-charcoal truncate">
            {product.name}
          </p>
          <p className="font-body text-[14px] font-semibold text-primary tabular-nums">
            {product.priceText}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToBag}
          className="px-4 sm:px-6 py-2.5 sm:py-3 bg-primary text-on-primary rounded-xs font-label text-[11px] sm:text-label-md uppercase tracking-widest shrink-0 whitespace-nowrap"
        >
          THÊM VÀO GIỎ
        </button>
      </div>

      <SiteFooter />

      {/* Size Guide Modal */}
      {sizeModalOpen && (
        <div
          className="fixed inset-0 z-[70] bg-deep-charcoal/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSizeModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface border border-outline rounded-md max-w-xl w-full p-6 md:p-8 space-y-5 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-headline-md text-deep-charcoal">
                Bảng Quy Đổi Kích Cỡ AURELLE
              </h3>
              <button
                type="button"
                onClick={() => setSizeModalOpen(false)}
                aria-label="Đóng"
                className="text-on-surface-muted hover:text-deep-charcoal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse font-body text-body-sm">
                <thead>
                  <tr className="border-b border-outline text-on-surface-muted font-label text-label-sm uppercase tracking-wider">
                    <th className="py-2.5 pr-3">Size</th>
                    <th className="py-2.5 px-3">Ngực (cm)</th>
                    <th className="py-2.5 px-3">Eo (cm)</th>
                    <th className="py-2.5 px-3">Mông (cm)</th>
                    <th className="py-2.5 pl-3">Chiều cao gợi ý</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline">
                  {SIZE_CHART_ROWS.map((row) => (
                    <tr key={row.size}>
                      <td className="py-3 pr-3 font-semibold text-deep-charcoal">{row.size}</td>
                      <td className="py-3 px-3 tabular-nums">{row.bust}</td>
                      <td className="py-3 px-3 tabular-nums">{row.waist}</td>
                      <td className="py-3 px-3 tabular-nums">{row.hip}</td>
                      <td className="py-3 pl-3 tabular-nums">{row.height}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Zoom Modal */}
      {zoomModalOpen && (
        <div
          className="fixed inset-0 z-[70] bg-deep-charcoal/85 flex items-center justify-center p-4"
          onClick={() => setZoomModalOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomModalOpen(false)}
            aria-label="Đóng phóng to"
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-surface text-deep-charcoal flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl aspect-[3/4] rounded-xs overflow-hidden bg-surface-container"
          >
            <EditorialImage
              src={activeImage.src}
              alt={product.name}
              fill
              sizes="700px"
              className="object-contain"
            />
            {galleryImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevImage}
                  aria-label="Ảnh trước"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-surface/90 text-deep-charcoal flex items-center justify-center shadow-lg hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextImage}
                  aria-label="Ảnh tiếp"
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-surface/90 text-deep-charcoal flex items-center justify-center shadow-lg hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Write Review Modal */}
      {reviewModalOpen && (
        <div
          className="fixed inset-0 z-[70] bg-deep-charcoal/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setReviewModalOpen(false)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleReviewSubmit}
            className="bg-surface border border-outline rounded-md max-w-lg w-full p-6 md:p-8 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-headline-md text-deep-charcoal">
                Viết Đánh Giá Sản Phẩm
              </h3>
              <button
                type="button"
                onClick={() => setReviewModalOpen(false)}
                aria-label="Đóng"
                className="text-on-surface-muted hover:text-deep-charcoal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div>
              <label className="font-label text-label-sm uppercase tracking-widest text-deep-charcoal block mb-1.5">
                Họ Tên
              </label>
              <input
                type="text"
                required
                value={reviewAuthor}
                onChange={(e) => setReviewAuthor(e.target.value)}
                placeholder="VD: Trần Minh Hạnh"
                className="w-full px-3.5 py-2.5 border border-outline rounded-xs font-body text-body-md"
              />
            </div>
            <div>
              <label className="font-label text-label-sm uppercase tracking-widest text-deep-charcoal block mb-1.5">
                Size &amp; Màu Đã Chọn
              </label>
              <input
                type="text"
                value={reviewMeta}
                onChange={(e) => setReviewMeta(e.target.value)}
                placeholder={`Size ${selectedSize} · ${activeVariant.short}`}
                className="w-full px-3.5 py-2.5 border border-outline rounded-xs font-body text-body-md"
              />
            </div>
            <div>
              <label className="font-label text-label-sm uppercase tracking-widest text-deep-charcoal block mb-1.5">
                Cảm Nhận Của Bạn
              </label>
              <textarea
                required
                rows={4}
                value={reviewContent}
                onChange={(e) => setReviewContent(e.target.value)}
                placeholder="Chia sẻ trải nghiệm chất liệu và phom dáng..."
                className="w-full px-3.5 py-2.5 border border-outline rounded-xs font-body text-body-md"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-primary text-on-primary rounded-xs font-label text-label-md uppercase tracking-widest hover:bg-on-primary-container"
            >
              GỬI ĐÁNH GIÁ
            </button>
          </form>
        </div>
      )}

      {/* Page Top */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Lên đầu trang"
        className={cn(
          "fixed bottom-20 lg:bottom-7 right-7 z-40 w-11 h-11 rounded-full bg-surface border border-outline text-deep-charcoal shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-primary hover:text-on-primary hover:border-primary",
          showTop ? "opacity-100 translate-y-0" : "opacity-0 pointer-events-none translate-y-2"
        )}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
