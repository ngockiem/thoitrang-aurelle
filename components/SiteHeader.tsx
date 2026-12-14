"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import { PRODUCT_LIST } from "@/data/products";
import { EDITORIAL_IMAGES } from "@/data/editorial";
import { formatVND, cn } from "@/lib/utils";
import { useStore } from "@/components/StoreProvider";

interface SiteHeaderProps {
  transparentOnTop?: boolean;
}

export default function SiteHeader({ transparentOnTop = false }: SiteHeaderProps) {
  const pathname = usePathname();
  const { cart, wishlist, cartCount, cartSubtotal, user } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<"clothing" | "collections" | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const megaTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wishTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cartTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeAllMenus = () => {
    setMobileOpen(false);
    setActiveMega(null);
    setSearchOpen(false);
    setWishlistOpen(false);
    setCartOpen(false);
  };

  const searchResults = useMemo(() => {
    const kw = searchQuery.trim().toLowerCase();
    return PRODUCT_LIST.filter(
      (p) =>
        !kw ||
        p.name.toLowerCase().includes(kw) ||
        p.categoryLabel.toLowerCase().includes(kw) ||
        p.sku.toLowerCase().includes(kw) ||
        p.material.toLowerCase().includes(kw)
    ).slice(0, 5);
  }, [searchQuery]);

  const isTransparent = transparentOnTop && !scrolled && !activeMega && !mobileOpen;

  const openMegaMenu = (type: "clothing" | "collections") => {
    if (megaTimer.current) clearTimeout(megaTimer.current);
    setActiveMega(type);
  };

  const closeMegaMenuDelayed = () => {
    megaTimer.current = setTimeout(() => setActiveMega(null), 180);
  };

  const clothingPromoImg =
    EDITORIAL_IMAGES["Trang phục cắt may tinh xảo AURELLE"] ||
    "/images/static/collection_timeless_heritage.webp";
  const collectionsPromoImg =
    EDITORIAL_IMAGES["Nhịp Sống Đô Thị"] ||
    "/images/static/collection_city_tailoring.webp";

  return (
    <header
      id="site-header"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-300",
        isTransparent
          ? "bg-transparent"
          : "bg-warm-ivory/95 backdrop-blur-md border-b border-outline"
      )}
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-page-margin h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-gutter-md">
        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => {
            setSearchOpen(false);
            setMobileOpen((v) => !v);
          }}
          aria-label="Mở menu điều hướng"
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 text-deep-charcoal shrink-0 rounded-full hover:bg-surface-container/70 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Brand Logo */}
        <Link
          href="/"
          onClick={closeAllMenus}
          className="font-display text-[21px] sm:text-headline-md tracking-[0.18em] sm:tracking-[0.22em] text-deep-charcoal uppercase whitespace-nowrap shrink-0"
        >
          AURELLE
        </Link>

        {/* Center Navigation */}
        <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-gutter-xl">
          <Link
            href="/#new-arrivals"
            className="nav-link-luxury font-label text-label-lg uppercase tracking-widest text-deep-charcoal hover:text-primary transition-colors duration-state-change whitespace-nowrap"
          >
            Hàng Mới Về
          </Link>

          <div
            className="relative"
            onMouseEnter={() => openMegaMenu("clothing")}
            onMouseLeave={closeMegaMenuDelayed}
          >
            <Link
              href="/catalog"
              className={cn(
                "nav-link-luxury inline-flex items-center gap-1 font-label text-label-lg uppercase tracking-widest text-deep-charcoal hover:text-primary transition-colors duration-state-change whitespace-nowrap",
                (activeMega === "clothing" || pathname.startsWith("/catalog")) && "is-active"
              )}
            >
              <span>Trang Phục</span>
              <ChevronDown
                className={cn(
                  "w-4 h-4 transition-transform duration-300",
                  activeMega === "clothing" && "rotate-180"
                )}
                aria-hidden="true"
              />
            </Link>
          </div>

          <div
            className="relative"
            onMouseEnter={() => openMegaMenu("collections")}
            onMouseLeave={closeMegaMenuDelayed}
          >
            <Link
              href="/collections"
              className={cn(
                "nav-link-luxury inline-flex items-center gap-1 font-label text-label-lg uppercase tracking-widest text-deep-charcoal hover:text-primary transition-colors duration-state-change whitespace-nowrap",
                (activeMega === "collections" || pathname.startsWith("/collections")) && "is-active"
              )}
            >
              <span>Bộ Sưu Tập</span>
              <ChevronDown
                className={cn(
                  "w-4 h-4 transition-transform duration-300",
                  activeMega === "collections" && "rotate-180"
                )}
                aria-hidden="true"
              />
            </Link>
          </div>

          <Link
            href="/lookbook"
            className={cn(
              "nav-link-luxury font-label text-label-lg uppercase tracking-widest text-deep-charcoal hover:text-primary transition-colors duration-state-change whitespace-nowrap",
              pathname.startsWith("/lookbook") && "is-active"
            )}
          >
            Gợi Ý Phối Đồ
          </Link>

          <Link
            href="/#philosophy"
            className="nav-link-luxury font-label text-label-lg uppercase tracking-widest text-deep-charcoal hover:text-primary transition-colors duration-state-change whitespace-nowrap"
          >
            Về Chúng Tôi
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Search Popover */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen((v) => !v);
              }}
              aria-label="Tìm kiếm"
              aria-expanded={searchOpen}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-deep-charcoal hover:text-primary hover:bg-surface-container transition-colors duration-state-change"
            >
              <Search className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px]" aria-hidden="true" />
            </button>

            <AnimatePresence>
              {searchOpen && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    onClick={() => setSearchOpen(false)}
                    className="sm:hidden fixed inset-0 top-16 bg-deep-charcoal/30 backdrop-blur-[2px] z-40"
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed left-4 right-4 top-[72px] sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:w-[360px] bg-surface border border-outline rounded-md shadow-xl p-4 z-50"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-outline pb-2.5">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <Search className="w-4 h-4 text-on-surface-muted shrink-0" aria-hidden="true" />
                        <input
                          type="search"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Tìm blazer, đầm lụa, len merino..."
                          autoFocus
                          className="w-full min-w-0 bg-transparent text-body-md text-deep-charcoal placeholder:text-on-surface-muted focus:outline-none border-0"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setSearchOpen(false)}
                        aria-label="Đóng tìm kiếm"
                        className="text-on-surface-muted hover:text-deep-charcoal shrink-0 p-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-3 divide-y divide-outline max-h-[52vh] sm:max-h-[280px] overflow-y-auto">
                      {searchResults.length === 0 ? (
                        <p className="py-4 text-center font-body text-body-sm text-on-surface-muted">
                          Không tìm thấy thiết kế phù hợp.
                        </p>
                      ) : (
                        searchResults.map((p) => (
                          <Link
                            key={p.slug}
                            href={`/products/${p.slug}`}
                            onClick={() => setSearchOpen(false)}
                            className="py-2.5 flex items-center gap-3 text-left hover:bg-soft-cream transition-colors rounded-xs px-1"
                          >
                            <div className="relative w-11 h-14 rounded-xs overflow-hidden border border-outline shrink-0 bg-surface-container">
                              <EditorialImage
                                src={p.cover}
                                alt={p.name}
                                fill
                                sizes="44px"
                                className="object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-body text-body-sm font-medium text-deep-charcoal truncate">
                                {p.name}
                              </p>
                              <p className="font-body text-[11px] text-on-surface-muted truncate">
                                {p.materialShort}
                              </p>
                              <p className="font-body text-body-sm font-medium text-primary tabular-nums mt-0.5">
                                {p.priceText}
                              </p>
                            </div>
                          </Link>
                        ))
                      )}
                    </div>

                    <div className="pt-3 mt-2 border-t border-outline">
                      <Link
                        href="/catalog"
                        onClick={() => setSearchOpen(false)}
                        className="block text-center font-label text-label-md uppercase tracking-widest text-primary hover:underline"
                      >
                        Xem toàn bộ 12 thiết kế →
                      </Link>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Account */}
          <Link
            href={user ? "/account" : "/login"}
            aria-label="Tài khoản"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full text-deep-charcoal hover:text-primary hover:bg-surface-container transition-colors duration-state-change"
          >
            <User className="w-[19px] h-[19px]" aria-hidden="true" />
          </Link>

          {/* Wishlist Hover Popover */}
          <div
            className="relative hidden sm:block"
            onMouseEnter={() => {
              if (wishTimer.current) clearTimeout(wishTimer.current);
              setWishlistOpen(true);
            }}
            onMouseLeave={() => {
              wishTimer.current = setTimeout(() => setWishlistOpen(false), 180);
            }}
          >
            <Link
              href="/account?tab=wishlist"
              aria-label="Yêu thích"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-deep-charcoal hover:text-primary hover:bg-surface-container transition-colors duration-state-change relative"
            >
              <Heart className="w-[19px] h-[19px]" aria-hidden="true" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-0.5 w-4 h-4 rounded-full bg-primary text-on-primary text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {wishlistOpen && (
              <div className="absolute right-0 top-full mt-2 w-[330px] bg-surface border border-outline rounded-md shadow-xl z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-outline flex items-center justify-between bg-soft-cream">
                  <span className="font-label text-label-md uppercase tracking-widest text-deep-charcoal">
                    Yêu Thích (<span className="tabular-nums">{wishlist.length}</span>)
                  </span>
                  <span className="font-body text-[11px] text-on-surface-muted">Danh sách lưu</span>
                </div>
                <div className="max-h-[250px] overflow-y-auto divide-y divide-outline px-4">
                  {wishlist.length === 0 ? (
                    <p className="py-6 text-center font-body text-body-sm text-on-surface-muted">
                      Chưa có thiết kế nào được lưu.
                    </p>
                  ) : (
                    wishlist.map((item) => (
                      <Link
                        key={item.name}
                        href={item.slug ? `/products/${item.slug}` : "/catalog"}
                        className="py-3 flex items-center gap-3 hover:opacity-80 transition-opacity"
                      >
                        <div className="relative w-11 h-14 rounded-xs overflow-hidden border border-outline shrink-0 bg-surface-container">
                          <EditorialImage
                            src={item.img}
                            alt={item.name}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-body text-body-sm font-medium text-deep-charcoal truncate">
                            {item.name}
                          </p>
                          <p className="font-body text-body-sm font-medium text-primary tabular-nums">
                            {formatVND(item.price)}
                          </p>
                        </div>
                      </Link>
                    ))
                  )}
                </div>
                <div className="p-3.5 border-t border-outline bg-soft-cream">
                  <Link
                    href="/catalog"
                    className="block w-full py-2 px-3 border border-deep-charcoal text-deep-charcoal text-center font-label text-[11px] tracking-wider uppercase rounded-sm hover:bg-deep-charcoal hover:text-surface transition-colors"
                  >
                    Khám Phá Thiết Kế
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Cart Hover Popover & Link */}
          <div
            className="relative"
            onMouseEnter={() => {
              if (cartTimer.current) clearTimeout(cartTimer.current);
              setCartOpen(true);
            }}
            onMouseLeave={() => {
              cartTimer.current = setTimeout(() => setCartOpen(false), 180);
            }}
          >
            <Link
              href="/cart"
              aria-label="Giỏ hàng"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-deep-charcoal hover:text-primary hover:bg-surface-container transition-colors duration-state-change"
            >
              <ShoppingBag className="w-[19px] h-[19px]" aria-hidden="true" />
              <span className="font-label text-label-md tabular-nums bg-primary text-on-primary rounded-full px-1.5 py-0.5 min-w-[20px] text-center">
                {cartCount}
              </span>
            </Link>

            {cartOpen && (
              <div className="hidden sm:block absolute right-0 top-full mt-2 w-[340px] bg-surface border border-outline rounded-md shadow-xl z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-outline flex items-center justify-between bg-soft-cream">
                  <span className="font-label text-label-md uppercase tracking-widest text-deep-charcoal">
                    Giỏ Hàng (<span className="tabular-nums">{cartCount}</span>)
                  </span>
                  <span className="font-body text-[11px] text-on-surface-muted">
                    Miễn phí vận chuyển
                  </span>
                </div>
                <div className="max-h-[260px] overflow-y-auto divide-y divide-outline px-4">
                  {cart.length === 0 ? (
                    <p className="py-6 text-center font-body text-body-sm text-on-surface-muted">
                      Giỏ hàng đang trống.
                    </p>
                  ) : (
                    cart.map((item, idx) => (
                      <div key={`${item.name}-${idx}`} className="py-3 flex items-center gap-3">
                        <div className="relative w-12 h-16 rounded-xs overflow-hidden border border-outline shrink-0 bg-surface-container">
                          <EditorialImage
                            src={item.img}
                            alt={item.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-body text-body-sm font-medium text-deep-charcoal truncate">
                            {item.name}
                          </p>
                          <p className="font-body text-[11px] text-on-surface-muted">
                            {item.meta} · SL: {item.qty}
                          </p>
                          <p className="font-body text-body-sm font-medium text-primary tabular-nums mt-0.5">
                            {formatVND(item.price)}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                <div className="p-4 border-t border-outline bg-soft-cream space-y-3">
                  <div className="flex items-center justify-between font-body text-body-md">
                    <span className="text-on-surface-muted">Tạm tính</span>
                    <span className="font-semibold text-deep-charcoal tabular-nums">
                      {formatVND(cartSubtotal)}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/cart"
                      className="py-2.5 px-3 border border-deep-charcoal text-deep-charcoal text-center font-label text-[11px] tracking-wider uppercase rounded-sm hover:bg-deep-charcoal hover:text-surface transition-colors"
                    >
                      Xem Giỏ Hàng
                    </Link>
                    <Link
                      href="/checkout"
                      className="py-2.5 px-3 bg-primary text-on-primary text-center font-label text-[11px] tracking-wider uppercase rounded-sm hover:bg-on-primary-container transition-colors"
                    >
                      Thanh Toán
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Mega Menu Panel */}
      {activeMega && (
        <div
          onMouseEnter={() => {
            if (megaTimer.current) clearTimeout(megaTimer.current);
          }}
          onMouseLeave={closeMegaMenuDelayed}
          onClick={closeAllMenus}
          className="hidden lg:block absolute left-0 right-0 top-16 sm:top-20 bg-warm-ivory border-b border-outline shadow-lg"
        >
          {activeMega === "clothing" && (
            <div className="max-w-[1440px] mx-auto px-page-margin py-gutter-xl grid grid-cols-12 gap-gutter-xl">
              <div className="col-span-3 space-y-3">
                <p className="font-label text-label-md uppercase tracking-widest text-on-surface-muted">
                  Danh Mục
                </p>
                <ul className="space-y-2.5 font-body text-body-md">
                  <li>
                    <Link href="/catalog" className="mega-link">
                      Tất Cả Thiết Kế
                    </Link>
                  </li>
                  <li>
                    <Link href="/catalog?cat=blazer" className="mega-link">
                      Blazer &amp; Vest Công Sở
                    </Link>
                  </li>
                  <li>
                    <Link href="/catalog?cat=coat" className="mega-link">
                      Áo Khoác &amp; Trench Coat
                    </Link>
                  </li>
                  <li>
                    <Link href="/catalog?cat=dress" className="mega-link">
                      Đầm Lụa &amp; Đầm Midi
                    </Link>
                  </li>
                  <li>
                    <Link href="/catalog?cat=trouser" className="mega-link">
                      Quần Âu Ống Suông
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="col-span-3 space-y-3">
                <p className="font-label text-label-md uppercase tracking-widest text-on-surface-muted">
                  Chất Liệu Cao Cấp
                </p>
                <ul className="space-y-2.5 font-body text-body-md">
                  <li>
                    <Link href="/catalog?mat=wool" className="mega-link">
                      Len Lông Cừu Merino
                    </Link>
                  </li>
                  <li>
                    <Link href="/catalog?mat=linen" className="mega-link">
                      Linen Pháp Thoáng Nhẹ
                    </Link>
                  </li>
                  <li>
                    <Link href="/catalog?mat=silk" className="mega-link">
                      Lụa Tơ Tằm Tự Nhiên
                    </Link>
                  </li>
                  <li>
                    <Link href="/catalog?mat=cotton" className="mega-link">
                      Cotton Poplin Hữu Cơ
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="col-span-2 space-y-3">
                <p className="font-label text-label-md uppercase tracking-widest text-on-surface-muted">
                  Nổi Bật
                </p>
                <ul className="space-y-2.5 font-body text-body-md">
                  <li>
                    <Link href="/products/signature-wool-coat" className="mega-link">
                      Áo Khoác Dạ Signature
                    </Link>
                  </li>
                  <li>
                    <Link href="/collections" className="mega-link">
                      Bộ Sưu Tập Thu Đông
                    </Link>
                  </li>
                  <li>
                    <Link href="/lookbook" className="mega-link">
                      Tủ Đồ Tinh Giản
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="col-span-4">
                <Link
                  href="/catalog"
                  className="group block relative aspect-[16/10] overflow-hidden rounded-sm bg-surface-container"
                >
                  <EditorialImage
                    src={clothingPromoImg}
                    alt="Trang phục cắt may tinh xảo AURELLE"
                    fill
                    sizes="400px"
                    className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/70 via-deep-charcoal/20 to-transparent flex flex-col justify-end p-5">
                    <span className="font-label text-label-sm uppercase tracking-widest text-surface/80">
                      BỘ SƯU TẬP MỚI
                    </span>
                    <span className="font-headline text-headline-sm text-surface">
                      Nghệ Thuật Cắt May
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          )}

          {activeMega === "collections" && (
            <div className="max-w-[1440px] mx-auto px-page-margin py-gutter-xl grid grid-cols-12 gap-gutter-xl">
              <div className="col-span-4 space-y-3">
                <p className="font-label text-label-md uppercase tracking-widest text-on-surface-muted">
                  Tuyển Tập Theo Mùa
                </p>
                <ul className="space-y-2.5 font-body text-body-md">
                  <li>
                    <Link href="/collections#collection-timeless" className="mega-link">
                      01 — Vẻ Đẹp Vượt Thời Gian
                    </Link>
                  </li>
                  <li>
                    <Link href="/collections#collection-city" className="mega-link">
                      02 — Nhịp Sống Đô Thị
                    </Link>
                  </li>
                  <li>
                    <Link href="/collections#collection-soft" className="mega-link">
                      03 — Đường Nét Mềm Mại
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="col-span-4 space-y-3">
                <p className="font-label text-label-md uppercase tracking-widest text-on-surface-muted">
                  Câu Chuyện
                </p>
                <ul className="space-y-2.5 font-body text-body-md">
                  <li>
                    <Link href="/#philosophy" className="mega-link">
                      Vẻ Đẹp Của Sự Tối Giản
                    </Link>
                  </li>
                  <li>
                    <Link href="/lookbook" className="mega-link">
                      Cẩm Nang Phối Đồ
                    </Link>
                  </li>
                  <li>
                    <Link href="/order-tracking" className="mega-link">
                      Tra Cứu Đơn Hàng
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="col-span-4">
                <Link
                  href="/collections#collection-city"
                  className="group block relative aspect-[16/10] overflow-hidden rounded-sm bg-surface-container"
                >
                  <EditorialImage
                    src={collectionsPromoImg}
                    alt="Bộ sưu tập Nhịp Sống Đô Thị"
                    fill
                    sizes="400px"
                    className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/70 via-deep-charcoal/20 to-transparent flex flex-col justify-end p-5">
                    <span className="font-label text-label-sm uppercase tracking-widest text-surface/80">
                      02 — CHIẾN DỊCH
                    </span>
                    <span className="font-headline text-headline-sm text-surface">
                      Nhịp Sống Đô Thị
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mobile Drawer with Smooth Animation */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 bg-deep-charcoal/35 backdrop-blur-[2px] z-40"
            />
            <motion.div
              initial={{ opacity: 0, y: -10, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, y: -8, clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden fixed inset-x-0 top-16 sm:top-20 z-50 bg-warm-ivory border-t border-b border-outline px-4 py-5 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto"
            >
              <nav aria-label="Điều hướng di động" className="divide-y divide-outline/70">
                <Link
                  href="/#new-arrivals"
                  onClick={() => setMobileOpen(false)}
                  className="block font-label text-label-lg uppercase tracking-widest text-deep-charcoal py-3"
                >
                  Hàng Mới Về
                </Link>
                <Link
                  href="/catalog"
                  onClick={() => setMobileOpen(false)}
                  className="block font-label text-label-lg uppercase tracking-widest text-deep-charcoal py-3"
                >
                  Trang Phục (12 Thiết Kế)
                </Link>
                <Link
                  href="/collections"
                  onClick={() => setMobileOpen(false)}
                  className="block font-label text-label-lg uppercase tracking-widest text-deep-charcoal py-3"
                >
                  Bộ Sưu Tập 2026
                </Link>
                <Link
                  href="/lookbook"
                  onClick={() => setMobileOpen(false)}
                  className="block font-label text-label-lg uppercase tracking-widest text-deep-charcoal py-3"
                >
                  Gợi Ý Phối Đồ
                </Link>
                <Link
                  href="/#philosophy"
                  onClick={() => setMobileOpen(false)}
                  className="block font-label text-label-lg uppercase tracking-widest text-deep-charcoal py-3"
                >
                  Triết Lý Thương Hiệu
                </Link>
                <Link
                  href="/account?tab=wishlist"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between font-label text-label-lg uppercase tracking-widest text-deep-charcoal py-3"
                >
                  <span>Yêu Thích</span>
                  <span className="tabular-nums text-primary">{wishlist.length}</span>
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between font-label text-label-lg uppercase tracking-widest text-deep-charcoal py-3"
                >
                  <span>Giỏ Hàng</span>
                  <span className="tabular-nums text-primary">{cartCount}</span>
                </Link>
                <Link
                  href={user ? "/account" : "/login"}
                  onClick={() => setMobileOpen(false)}
                  className="block font-label text-label-lg uppercase tracking-widest text-primary py-3"
                >
                  {user ? `Tài Khoản (${user.name})` : "Đăng Nhập / Tài Khoản"}
                </Link>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
