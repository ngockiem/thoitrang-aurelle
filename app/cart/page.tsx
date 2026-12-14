"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Gift, Minus, Plus, ShieldCheck, X } from "lucide-react";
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
    <div className="min-h-screen flex flex-col bg-warm-ivory">
      <SiteHeader />

      <main className="flex-1 pt-20">
        <section className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-gutter-xl lg:py-section-sm">
          <nav aria-label="Breadcrumb" className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted mb-3">
            <Link href="/" className="hover:text-primary">
              Trang Chủ
            </Link>{" "}
            / <span className="text-deep-charcoal">Giỏ Hàng</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-outline">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-charcoal uppercase">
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
            <div className="py-20 text-center space-y-5 bg-surface border border-outline rounded-xs mt-8">
              <p className="font-headline text-headline-md text-deep-charcoal">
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
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl mt-8 items-start">
              {/* Left 8-Col Cart Items */}
              <div className="lg:col-span-8 space-y-6">
                <div className="bg-surface border border-outline rounded-xs divide-y divide-outline">
                  {cart.map((item, idx) => (
                    <div key={`${item.name}-${idx}`} className="p-5 flex gap-4 sm:gap-6 items-start">
                      <Link
                        href={item.slug ? `/products/${item.slug}` : "/catalog"}
                        className="relative w-24 h-32 rounded-xs overflow-hidden bg-surface-container border border-outline shrink-0"
                      >
                        <Image
                          src={item.img}
                          alt={item.name}
                          fill
                          sizes="96px"
                          referrerPolicy="no-referrer"
                          className="object-cover"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <Link
                              href={item.slug ? `/products/${item.slug}` : "/catalog"}
                              className="font-headline text-headline-sm text-deep-charcoal hover:text-primary"
                            >
                              {item.name}
                            </Link>
                            <p className="font-body text-body-sm text-on-surface-muted mt-0.5">
                              {item.meta}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(idx)}
                            aria-label="Xóa sản phẩm"
                            className="text-on-surface-muted hover:text-error p-1"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between pt-3">
                          <div className="inline-flex items-center border border-outline rounded-xs bg-warm-ivory">
                            <button
                              type="button"
                              onClick={() => updateCartQty(idx, -1)}
                              aria-label="Giảm số lượng"
                              className="w-8 h-8 flex items-center justify-center text-deep-charcoal hover:text-primary"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center font-body text-body-sm font-medium tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(idx, 1)}
                              aria-label="Tăng số lượng"
                              className="w-8 h-8 flex items-center justify-center text-deep-charcoal hover:text-primary"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="font-body text-title-md font-semibold text-deep-charcoal tabular-nums">
                            {formatVND(item.price * item.qty)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Gift Packaging */}
                <label className="flex items-start gap-4 p-5 bg-soft-cream border border-outline rounded-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="mt-1 accent-primary w-4 h-4"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 font-body text-body-md font-medium text-deep-charcoal">
                      <Gift className="w-4 h-4 text-primary" />
                      <span>Dịch vụ gói quà hộp lụa AURELLE (Miễn phí)</span>
                    </div>
                    <p className="font-body text-body-sm text-on-surface-muted mt-1">
                      Bao gồm hộp giấy mỹ thuật, giấy lụa thơm và thiệp viết tay theo yêu cầu.
                    </p>
                  </div>
                </label>
              </div>

              {/* Right 4-Col Order Summary */}
              <div className="lg:col-span-4 bg-surface border border-outline rounded-xs p-6 space-y-5">
                <h2 className="font-label text-label-lg uppercase tracking-widest text-deep-charcoal pb-3 border-b border-outline">
                  TÓM TẮT ĐƠN HÀNG
                </h2>

                <div className="space-y-3 font-body text-body-md">
                  <div className="flex justify-between">
                    <span className="text-on-surface-muted">Tạm tính</span>
                    <span className="text-deep-charcoal tabular-nums">{formatVND(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-muted">Vận chuyển toàn quốc</span>
                    <span className="text-primary font-medium">Miễn phí</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-muted">Đóng gói hộp quà</span>
                    <span className="text-primary font-medium">
                      {giftWrap ? "Miễn phí" : "Không chọn"}
                    </span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-primary">
                      <span>Ưu đãi thành viên (10%)</span>
                      <span className="tabular-nums">-{formatVND(discountAmount)}</span>
                    </div>
                  )}
                </div>

                <form onSubmit={applyCoupon} className="flex gap-2 pt-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Mã ưu đãi (VD: AURELLE10)"
                    className="flex-1 px-3 py-2.5 border border-outline rounded-xs font-body text-body-sm bg-warm-ivory"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 border border-deep-charcoal text-deep-charcoal rounded-xs font-label text-[11px] uppercase tracking-widest hover:bg-deep-charcoal hover:text-surface transition-colors"
                  >
                    ÁP DỤNG
                  </button>
                </form>

                <div className="pt-4 border-t border-outline flex items-baseline justify-between">
                  <span className="font-body text-body-lg font-medium text-deep-charcoal">
                    Tổng cộng
                  </span>
                  <span className="font-headline text-headline-md text-primary font-semibold tabular-nums">
                    {formatVND(total)}
                  </span>
                </div>

                <Link
                  href="/checkout"
                  className="block w-full py-3.5 bg-primary text-on-primary text-center rounded-xs font-label text-label-lg uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                >
                  TIẾN HÀNH THANH TOÁN
                </Link>

                <div className="pt-2 flex items-center justify-center gap-3 font-label text-[10px] uppercase tracking-widest text-on-surface-muted">
                  <ShieldCheck className="w-4 h-4 text-primary" />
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
