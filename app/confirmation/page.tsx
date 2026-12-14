"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, Check, CheckCircle2 } from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import SiteFooter from "@/components/SiteFooter";
import { EDITORIAL_IMAGES } from "@/data/editorial";
import { formatVND } from "@/lib/utils";

interface OrderItemSummary {
  slug?: string;
  name: string;
  price: number;
  qty: number;
  img: string;
  meta: string;
}

interface StoredOrder {
  orderId: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  district: string;
  address: string;
  shippingMethod: "standard" | "express";
  paymentMethod: "vnpay" | "momo" | "card" | "cod";
  items: OrderItemSummary[];
  subtotal: number;
  shippingFee: number;
  total: number;
  createdAt: string;
}

const DEFAULT_ORDER: StoredOrder = {
  orderId: "#AUR-2026-8492",
  fullName: "Nguyễn Minh Châu",
  phone: "090 842 1956",
  email: "minhchau.nguyen@aurelle.vn",
  city: "TP. Hồ Chí Minh",
  district: "Quận 1",
  address: "42 Đồng Khởi, Tòa nhà Atelier, Phường Bến Nghé",
  shippingMethod: "standard",
  paymentMethod: "vnpay",
  items: [
    {
      slug: "ivory-linen-blazer",
      name: "Blazer Lanh Trắng Ngà",
      price: 4850000,
      qty: 1,
      img: EDITORIAL_IMAGES["Blazer Lanh Trắng Ngà"],
      meta: "Trắng Ngà · Size S",
    },
    {
      slug: "emerald-silk-dress",
      name: "Đầm Lụa Ngọc Bích",
      price: 4200000,
      qty: 1,
      img: EDITORIAL_IMAGES["Đầm Lụa Ngọc Bích"],
      meta: "Xanh Ngọc Bích · Size M",
    },
  ],
  subtotal: 9050000,
  shippingFee: 0,
  total: 9050000,
  createdAt: "20:32 · 12/12/2026",
};

const PAYMENT_LABELS: Record<StoredOrder["paymentMethod"], string> = {
  vnpay: "VNPAY / Quét Mã QR Ngân Hàng",
  momo: "Ví Điện Tử MoMo",
  card: "Thẻ Quốc Tế (Visa / Mastercard)",
  cod: "Thanh Toán Khi Nhận Hàng (COD)",
};

function subscribeNoop() {
  return () => {};
}

function getLastOrderRaw(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem("aurelle_last_order");
  } catch {
    return null;
  }
}

export default function ConfirmationPage() {
  const rawOrder = React.useSyncExternalStore(
    subscribeNoop,
    getLastOrderRaw,
    () => null
  );

  const order = React.useMemo<StoredOrder>(() => {
    if (!rawOrder) return DEFAULT_ORDER;
    try {
      const parsed = JSON.parse(rawOrder) as Partial<StoredOrder>;
      if (parsed && Array.isArray(parsed.items) && parsed.items.length > 0) {
        return {
          ...DEFAULT_ORDER,
          ...parsed,
          items: parsed.items.map((item) => ({
            ...item,
            img: item.img?.startsWith("/catalog-productdetail-imgs/")
              ? item.img.replace("/catalog-productdetail-imgs/", "/images/products/")
              : item.img || EDITORIAL_IMAGES["Blazer Lanh Trắng Ngà"],
          })),
        };
      }
    } catch {
      // ignore invalid JSON
    }
    return DEFAULT_ORDER;
  }, [rawOrder]);

  const totalUnits = order.items.reduce((acc, it) => acc + it.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background overflow-x-clip">
      {/* Focused Checkout Header (Zero-clip mobile 3-column grid) */}
      <header className="sticky top-0 left-0 right-0 z-50 bg-warm-ivory border-b border-outline">
        <div className="max-w-[1440px] mx-auto px-4 md:px-page-margin h-16 sm:h-20 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <Link
            href="/"
            className="justify-self-start inline-flex items-center gap-1 sm:gap-2 font-label text-[10px] sm:text-label-md uppercase tracking-[0.06em] sm:tracking-widest text-deep-charcoal hover:text-primary transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Về Trang Chủ</span>
            <span className="sm:hidden">Trang Chủ</span>
          </Link>

          <Link
            href="/"
            className="font-display text-[19px] sm:text-headline-md tracking-[0.16em] sm:tracking-widest text-deep-charcoal uppercase whitespace-nowrap leading-none"
          >
            AURELLE
          </Link>

          <div className="justify-self-end inline-flex items-center gap-1 sm:gap-2 font-label text-[10px] sm:text-label-sm uppercase tracking-[0.06em] sm:tracking-widest text-primary whitespace-nowrap">
            <BadgeCheck className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Đã Xác Nhận</span>
            <span className="sm:hidden">Hoàn Tất</span>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 py-6 sm:py-gutter-xl lg:py-section-sm">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          {/* Checkout Step Progress (Step 3 Active) */}
          <div className="mb-6 sm:mb-gutter-xl pb-5 sm:pb-gutter-lg border-b border-outline flex flex-col md:flex-row md:items-end justify-between gap-3.5 sm:gap-4">
            <div>
              <span className="font-label text-[11px] sm:text-label-md uppercase tracking-widest text-primary block mb-1.5 tabular-nums">
                ĐẶT HÀNG THÀNH CÔNG · {order.orderId}
              </span>
              <h1 className="font-display text-[22px] leading-[1.25] sm:text-headline-lg-mobile lg:text-headline-lg text-deep-charcoal uppercase">
                CẢM ƠN {order.fullName.toUpperCase()}
              </h1>
            </div>

            <nav
              aria-label="Tiến trình thanh toán"
              className="flex flex-wrap items-center gap-2 sm:gap-5 font-label text-[11px] sm:text-label-sm uppercase tracking-widest"
            >
              <Link
                href="/cart"
                className="inline-flex items-center gap-1.5 text-on-surface-muted hover:text-primary transition-colors"
              >
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border border-primary text-primary flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                </span>
                <span>Giỏ Hàng</span>
              </Link>
              <span className="text-outline">/</span>
              <Link
                href="/checkout"
                className="inline-flex items-center gap-1.5 text-on-surface-muted hover:text-primary transition-colors"
              >
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border border-primary text-primary flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                </span>
                <span>Thanh Toán</span>
              </Link>
              <span className="text-outline">/</span>
              <span className="inline-flex items-center gap-1.5 text-primary font-semibold">
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                </span>
                <span>Xác Nhận</span>
              </span>
            </nav>
          </div>

          {/* Confirmation Banner (Redesigned for crisp mobile editorial proportions) */}
          <section className="bg-soft-cream border border-outline border-l-4 border-l-primary md:border-l rounded-sm p-4 sm:p-gutter-xl mb-6 sm:mb-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-gutter-lg">
            <div className="flex items-start gap-3 sm:gap-4 min-w-0">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-surface border border-outline text-primary flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1 min-w-0">
                <h2 className="font-headline text-[17px] leading-[1.3] sm:text-headline-md text-deep-charcoal uppercase">
                  Đơn hàng của bạn đã được tiếp nhận
                </h2>
                <p className="font-body text-[13px] leading-[1.6] sm:text-body-md text-on-surface-muted max-w-2xl text-pretty break-words">
                  Hóa đơn điện tử và mã theo dõi vận đơn đã được gửi tới{" "}
                  <span className="text-deep-charcoal font-medium">{order.email}</span>. Atelier của AURELLE đang
                  chuẩn bị đóng gói hộp lụa cho đơn hàng của bạn.
                </p>
              </div>
            </div>
            <div className="bg-surface border border-outline rounded-xs px-4 py-3 sm:px-5 sm:py-3.5 shrink-0 flex items-center justify-between gap-3 md:block">
              <span className="font-label text-[10px] sm:text-label-sm uppercase tracking-widest text-on-surface-muted block">
                Dự kiến giao hàng
              </span>
              <span className="font-headline text-[15px] sm:text-headline-sm text-primary tabular-nums md:mt-0.5 block whitespace-nowrap">
                {order.shippingMethod === "express" ? "Trong 4 giờ hôm nay" : "15/12 – 16/12/2026"}
              </span>
            </div>
          </section>

          {/* Main 12-Col Confirmation Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-gutter-xl items-start">
            {/* Left Column: Fulfillment Timeline & Delivery Details (7 Cols) */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-gutter-xl min-w-0">
              {/* Order Progress Timeline */}
              <section className="bg-surface border border-outline rounded-sm p-4 sm:p-gutter-xl space-y-4 sm:space-y-gutter-lg">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 sm:pb-gutter-md border-b border-outline">
                  <h2 className="font-headline text-[18px] sm:text-headline-md text-deep-charcoal uppercase">
                    Trạng Thái Xử Lý
                  </h2>
                  <span className="font-label text-[10px] sm:text-label-sm uppercase tracking-widest text-primary tabular-nums">
                    Cập nhật lúc {order.createdAt}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
                  <div className="space-y-1.5 sm:space-y-2">
                    <div className="h-1.5 rounded-full bg-primary" />
                    <p className="font-label text-[10px] sm:text-label-sm uppercase tracking-widest text-primary">
                      01 · Tiếp Nhận
                    </p>
                    <p className="font-body text-[12px] text-on-surface-muted">Đã xác nhận thanh toán</p>
                  </div>
                  <div className="space-y-1.5 sm:space-y-2">
                    <div className="h-1.5 rounded-full bg-outline" />
                    <p className="font-label text-[10px] sm:text-label-sm uppercase tracking-widest text-deep-charcoal">
                      02 · Đóng Gói
                    </p>
                    <p className="font-body text-[12px] text-on-surface-muted">Kiểm tra chất lượng &amp; hộp lụa</p>
                  </div>
                  <div className="space-y-1.5 sm:space-y-2">
                    <div className="h-1.5 rounded-full bg-outline" />
                    <p className="font-label text-[10px] sm:text-label-sm uppercase tracking-widest text-on-surface-muted">
                      03 · Vận Chuyển
                    </p>
                    <p className="font-body text-[12px] text-on-surface-muted">Bàn giao đối tác giao nhận</p>
                  </div>
                  <div className="space-y-1.5 sm:space-y-2">
                    <div className="h-1.5 rounded-full bg-outline" />
                    <p className="font-label text-[10px] sm:text-label-sm uppercase tracking-widest text-on-surface-muted">
                      04 · Giao Hàng
                    </p>
                    <p className="font-body text-[12px] text-on-surface-muted">Dự kiến 15–16/12</p>
                  </div>
                </div>
              </section>

              {/* Customer, Address, Shipping & Payment Info */}
              <section className="bg-surface border border-outline rounded-sm p-4 sm:p-gutter-xl">
                <h2 className="font-headline text-[18px] sm:text-headline-md text-deep-charcoal uppercase pb-3 sm:pb-gutter-md border-b border-outline mb-4 sm:mb-gutter-lg">
                  Thông Tin Đơn Hàng
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-gutter-xl">
                  <div className="space-y-1.5 min-w-0">
                    <p className="font-label text-label-sm uppercase tracking-widest text-primary">
                      Thông Tin Người Nhận
                    </p>
                    <p className="font-body text-body-md font-medium text-deep-charcoal">{order.fullName}</p>
                    <p className="font-body text-body-sm text-on-surface-muted tabular-nums">{order.phone}</p>
                    <p className="font-body text-body-sm text-on-surface-muted break-all">{order.email}</p>
                  </div>

                  <div className="space-y-1.5 min-w-0">
                    <p className="font-label text-label-sm uppercase tracking-widest text-primary">
                      Địa Chỉ Giao Hàng
                    </p>
                    <p className="font-body text-body-sm text-deep-charcoal leading-relaxed">
                      {order.address}
                      <br />
                      {order.district}
                      <br />
                      {order.city}
                    </p>
                  </div>

                  <div className="space-y-1.5 min-w-0">
                    <p className="font-label text-label-sm uppercase tracking-widest text-primary">
                      Phương Thức Vận Chuyển
                    </p>
                    <p className="font-body text-body-sm font-medium text-deep-charcoal">
                      {order.shippingMethod === "express"
                        ? "Giao Hỏa Tốc Nội Thành"
                        : "Giao Hàng Tiêu Chuẩn Toàn Quốc"}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-muted">
                      {order.shippingFee === 0 ? "Miễn phí" : formatVND(order.shippingFee)} · Hộp lụa niêm phong
                    </p>
                  </div>

                  <div className="space-y-1.5 min-w-0">
                    <p className="font-label text-label-sm uppercase tracking-widest text-primary">
                      Phương Thức Thanh Toán
                    </p>
                    <p className="font-body text-body-sm font-medium text-deep-charcoal">
                      {PAYMENT_LABELS[order.paymentMethod] || PAYMENT_LABELS.vnpay}
                    </p>
                    <p className="font-body text-body-sm text-primary">
                      {order.paymentMethod === "cod"
                        ? "Thanh toán khi nhận hàng"
                        : "Đã thanh toán thành công"}
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Column: Order Summary & Next Actions (5 Cols) */}
            <aside className="lg:col-span-5 bg-surface border border-outline rounded-sm p-4 sm:p-gutter-xl space-y-5 sm:space-y-gutter-lg min-w-0">
              <div className="flex items-center justify-between pb-3 sm:pb-gutter-md border-b border-outline">
                <h2 className="font-headline text-[18px] sm:text-headline-md text-deep-charcoal uppercase">
                  CHI TIẾT SẢN PHẨM
                </h2>
                <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted tabular-nums">
                  {totalUnits} Thiết Kế
                </span>
              </div>

              <div className="divide-y divide-outline">
                {order.items.map((item, idx) => (
                  <div key={`${item.name}-${idx}`} className="py-3 flex items-center gap-3.5 sm:gap-4">
                    <div className="relative w-14 sm:w-16 aspect-[3/4] rounded-xs overflow-hidden bg-surface-container shrink-0">
                      <EditorialImage
                        src={item.img}
                        alt={item.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                      <span className="absolute top-0 right-0 bg-primary text-on-primary font-label text-[10px] w-5 h-5 flex items-center justify-center rounded-bl-xs tabular-nums">
                        {item.qty}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-body text-[14px] sm:text-body-md font-medium text-deep-charcoal truncate">
                        {item.name}
                      </h3>
                      <p className="font-body text-[12px] sm:text-body-sm text-on-surface-muted truncate">{item.meta}</p>
                    </div>
                    <span className="font-body text-[14px] sm:text-body-md text-deep-charcoal tabular-nums whitespace-nowrap shrink-0">
                      {formatVND(item.price * item.qty)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-outline space-y-2.5 font-body text-body-md">
                <div className="flex justify-between gap-3 text-on-surface-muted">
                  <span>Tạm tính</span>
                  <span className="text-deep-charcoal tabular-nums whitespace-nowrap">{formatVND(order.subtotal)}</span>
                </div>
                <div className="flex justify-between gap-3 text-on-surface-muted">
                  <span>Phí vận chuyển</span>
                  <span className="text-primary font-medium tabular-nums whitespace-nowrap">
                    {order.shippingFee === 0 ? "Miễn phí" : formatVND(order.shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between gap-3 text-on-surface-muted">
                  <span>Đóng gói hộp lụa AURELLE</span>
                  <span className="text-deep-charcoal whitespace-nowrap">Miễn phí</span>
                </div>
              </div>

              <div className="pt-4 border-t border-outline flex justify-between items-baseline gap-3">
                <span className="font-body text-title-md font-medium text-deep-charcoal">
                  Tổng đã thanh toán
                </span>
                <span className="font-headline text-[20px] sm:text-headline-md text-deep-charcoal tabular-nums whitespace-nowrap">
                  {formatVND(order.total)}
                </span>
              </div>

              <div className="space-y-3 pt-2">
                <Link
                  href="/order-tracking"
                  className="block w-full py-3.5 bg-primary text-on-primary text-center rounded-xs font-label text-label-lg uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                >
                  THEO DÕI ĐƠN HÀNG
                </Link>
                <Link
                  href="/catalog"
                  className="block w-full py-3 border border-deep-charcoal text-deep-charcoal text-center rounded-xs font-label text-label-md uppercase tracking-widest hover:bg-soft-cream transition-colors"
                >
                  TIẾP TỤC KHÁM PHÁ BỘ SƯU TẬP
                </Link>
                <Link
                  href="/order-email"
                  className="block w-full py-2.5 text-center font-label text-label-sm uppercase tracking-widest text-primary hover:underline underline-offset-4"
                >
                  Xem bản sao hóa đơn điện tử (Email) →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
