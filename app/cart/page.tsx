"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Gift, Minus, Plus, ShieldCheck, X } from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useStore } from "@/components/StoreProvider";
import { formatVND } from "@/lib/utils";

export default function CartPage() {
  const { cart, cartCount, cartSubtotal, updateCartQty, removeFromCart, showToast } = useStore();
  const [giftWrap, setGiftWrap] = useState(true);
  const [couponCode, setCouponCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0);

  const discountAmount = Math.round(cartSubtotal * discountRate);
  const total = Math.max(0, cartSubtotal - discountAmount);

  const applyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === "AURELLE10" || code === "ATELIER") {
      setDiscountRate(0.1);
      showToast("Áp dụng thành công mã ưu đãi giảm 10%.");
    } else {
      showToast("Mã ưu đãi chưa hợp lệ (Thử mã: AURELLE10).");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-ivory overflow-x-clip">
      <SiteHeader />

      <main className="flex-1 pt-16 sm:pt-20">
        <section className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-6 sm:py-gutter-xl lg:py-section-sm">
          <nav aria-label="Breadcrumb" className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted mb-2.5 sm:mb-3">
            <Link href="/" className="hover:text-primary">
              Trang Chủ
            </Link>{" "}
            / <span className="text-deep-charcoal">Giỏ Hàng</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 pb-5 sm:pb-6 border-b border-outline">
            <h1 className="font-display text-[24px] leading-[1.2] sm:text-display-lg-mobile lg:text-display-lg text-deep-charcoal uppercase">
              GIỎ HÀNG CỦA BẠN ({cartCount})
            </h1>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 font-label text-label-md uppercase tracking-widest text-deep-charcoal border-b border-deep-charcoal pb-0.5 self-start hover:text-primary hover:border-primary"
            >
              Tiếp tục mua sắm →
            </Link>
          </div>

          {cart.length === 0 ? (
            <div className="py-16 sm:py-20 px-4 text-center space-y-5 bg-surface border border-outline rounded-xs mt-6 sm:mt-8">
              <p className="font-headline text-[19px] sm:text-headline-md text-deep-charcoal">
                Giỏ hàng của bạn đang trống.
              </p>
              <Link
                href="/catalog"
                className="inline-block px-8 py-3.5 bg-primary text-on-primary rounded-xs font-label text-label-md uppercase tracking-widest hover:bg-on-primary-container"
              >
                KHÁM PHÁ THIẾT KẾ
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-gutter-xl mt-6 sm:mt-8 items-start">
              {/* Left 8-Col Cart Items */}
              <div className="lg:col-span-8 space-y-5 sm:space-y-6 min-w-0">
                <div className="bg-surface border border-outline rounded-xs divide-y divide-outline">
                  {cart.map((item, idx) => (
                    <div key={`${item.name}-${idx}`} className="p-4 sm:p-5 flex gap-3.5 sm:gap-6 items-start">
                      <Link
                        href={item.slug ? `/products/${item.slug}` : "/catalog"}
                        className="relative w-20 h-28 sm:w-24 sm:h-32 rounded-xs overflow-hidden bg-surface-container border border-outline shrink-0"
                      >
                        <EditorialImage
                          src={item.img}
                          alt={item.name}
                          fill
                          sizes="(max-width: 640px) 80px, 96px"
                          className="object-cover"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="min-w-0 flex-1">
                            <Link
                              href={item.slug ? `/products/${item.slug}` : "/catalog"}
                              className="font-headline text-[17px] leading-[1.3] sm:text-headline-sm text-deep-charcoal hover:text-primary block break-words"
                            >
                              {item.name}
                            </Link>
                            <p className="font-body text-[12px] sm:text-body-sm text-on-surface-muted mt-1 break-words">
                              {item.meta}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(idx)}
                            aria-label="Xóa sản phẩm"
                            className="text-on-surface-muted hover:text-error p-1 shrink-0"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 sm:pt-3">
                          <div className="inline-flex items-center border border-outline rounded-xs bg-warm-ivory shrink-0">
                            <button
                              type="button"
                              onClick={() => updateCartQty(idx, -1)}
                              aria-label="Giảm số lượng"
                              className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-deep-charcoal hover:text-primary"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 sm:w-8 text-center font-body text-body-sm font-medium tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(idx, 1)}
                              aria-label="Tăng số lượng"
                              className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-deep-charcoal hover:text-primary"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="font-body text-[15px] sm:text-title-md font-semibold text-primary sm:text-deep-charcoal tabular-nums whitespace-nowrap ml-auto">
                            {formatVND(item.price * item.qty)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Gift Packaging */}
                <label className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 bg-soft-cream border border-outline rounded-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="mt-1 accent-primary w-4 h-4 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 font-body text-[14px] sm:text-body-md font-medium text-deep-charcoal">
                      <Gift className="w-4 h-4 text-primary shrink-0" />
                      <span>Dịch vụ gói quà hộp lụa AURELLE (Miễn phí)</span>
                    </div>
                    <p className="font-body text-[12px] sm:text-body-sm text-on-surface-muted mt-1">
                      Bao gồm hộp giấy mỹ thuật, giấy lụa thơm và thiệp viết tay theo yêu cầu.
                    </p>
                  </div>
                </label>
              </div>

              {/* Right 4-Col Order Summary */}
              <div className="lg:col-span-4 bg-surface border border-outline rounded-xs p-4 sm:p-6 space-y-5 min-w-0">
                <h2 className="font-label text-label-lg uppercase tracking-widest text-deep-charcoal pb-3 border-b border-outline">
                  TÓM TẮT ĐƠN HÀNG
                </h2>

                <div className="space-y-3 font-body text-body-md">
                  <div className="flex justify-between gap-3">
                    <span className="text-on-surface-muted">Tạm tính</span>
                    <span className="text-deep-charcoal tabular-nums whitespace-nowrap">{formatVND(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-on-surface-muted">Vận chuyển toàn quốc</span>
                    <span className="text-primary font-medium whitespace-nowrap">Miễn phí</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-on-surface-muted">Đóng gói hộp quà</span>
                    <span className="text-primary font-medium whitespace-nowrap">
                      {giftWrap ? "Miễn phí" : "Không chọn"}
                    </span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between gap-3 text-primary">
                      <span>Ưu đãi thành viên (10%)</span>
                      <span className="tabular-nums whitespace-nowrap">-{formatVND(discountAmount)}</span>
                    </div>
                  )}
                </div>

                <form onSubmit={applyCoupon} className="flex gap-2 pt-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Mã ưu đãi (VD: AURELLE10)"
                    className="flex-1 min-w-0 px-3 py-2.5 border border-outline rounded-xs font-body text-body-sm bg-warm-ivory"
                  />
                  <button
                    type="submit"
                    className="px-3.5 sm:px-4 py-2.5 border border-deep-charcoal text-deep-charcoal rounded-xs font-label text-[11px] uppercase tracking-widest hover:bg-deep-charcoal hover:text-surface transition-colors shrink-0 whitespace-nowrap"
                  >
                    ÁP DỤNG
                  </button>
                </form>

                <div className="pt-4 border-t border-outline flex items-baseline justify-between gap-3">
                  <span className="font-body text-body-lg font-medium text-deep-charcoal">
                    Tổng cộng
                  </span>
                  <span className="font-headline text-[22px] sm:text-headline-md text-primary font-semibold tabular-nums whitespace-nowrap">
                    {formatVND(total)}
                  </span>
                </div>

                <Link
                  href="/checkout"
                  className="block w-full py-3.5 bg-primary text-on-primary text-center rounded-xs font-label text-label-lg uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                >
                  TIẾN HÀNH THANH TOÁN
                </Link>

                <div className="pt-2 flex items-center justify-center gap-2 font-label text-[10px] uppercase tracking-widest text-on-surface-muted text-center">
                  <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                  <span>VNPAY · MOMO · VISA · MASTERCARD</span>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
