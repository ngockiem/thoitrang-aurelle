"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, User } from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useStore } from "@/components/StoreProvider";
import { EDITORIAL_IMAGES } from "@/data/editorial";
import { cn } from "@/lib/utils";

interface TrackingOrderItem {
  img: string;
  name: string;
  meta: string;
  qty: number;
  price: string;
}

interface TimelineEvent {
  time: string;
  latest: boolean;
  title: string;
  loc: string;
}

interface TrackingOrderData {
  key: "8492" | "7910";
  code: string;
  status: string;
  placed: string;
  eta: string;
  carrierCode: string;
  step: 2 | 3;
  total: string;
  items: TrackingOrderItem[];
  timeline: TimelineEvent[];
}

const SAMPLE_ORDERS: Record<"8492" | "7910", TrackingOrderData> = {
  "8492": {
    key: "8492",
    code: "#AUR-2026-8492",
    status: "Đang đóng gói tại Atelier",
    placed: "Đặt lúc 20:32 · 12/12/2026  ·  Thanh toán VNPAY QR (Đã xác nhận)",
    eta: "15/12 – 16/12/2026",
    carrierCode: "VN-AUR-9948210",
    step: 2,
    total: "9.050.000₫",
    items: [
      {
        img: EDITORIAL_IMAGES["Blazer Lanh Trắng Ngà"],
        name: "Blazer Lanh Trắng Ngà",
        meta: "Trắng Ngà · Size S",
        qty: 1,
        price: "4.850.000₫",
      },
      {
        img: EDITORIAL_IMAGES["Đầm Lụa Ngọc Bích"],
        name: "Đầm Lụa Ngọc Bích",
        meta: "Xanh Ngọc Bích · Size M",
        qty: 1,
        price: "4.200.000₫",
      },
    ],
    timeline: [
      {
        time: "12/12/2026 · 20:45",
        latest: true,
        title: "Đang kiểm tra chất lượng & đóng gói hộp lụa",
        loc: "Atelier AURELLE, 42 Đồng Khởi, Quận 1, TP. Hồ Chí Minh",
      },
      {
        time: "12/12/2026 · 20:33",
        latest: false,
        title: "Đã xác nhận thanh toán thành công qua VNPAY QR",
        loc: "Cổng thanh toán AURELLE Vietnam · 9.050.000₫",
      },
      {
        time: "12/12/2026 · 20:32",
        latest: false,
        title: "Đơn hàng #AUR-2026-8492 đã được tiếp nhận",
        loc: "Hóa đơn điện tử đã được gửi tới email khách hàng",
      },
    ],
  },
  "7910": {
    key: "7910",
    code: "#AUR-2026-7910",
    status: "Đang trên đường giao đến bạn",
    placed: "Đặt lúc 14:15 · 10/12/2026  ·  Thanh toán Thẻ Visa (Đã xác nhận)",
    eta: "Hôm nay · Trước 18:00",
    carrierCode: "VN-AUR-9941055",
    step: 3,
    total: "6.900.000₫",
    items: [
      {
        img: EDITORIAL_IMAGES["Áo Khoác Dạ Dáng Suông Signature"],
        name: "Áo Khoác Dáng Suông Merino",
        meta: "Nâu Camel · Size S",
        qty: 1,
        price: "6.900.000₫",
      },
    ],
    timeline: [
      {
        time: "13/12/2026 · 08:20",
        latest: true,
        title: "Đơn hàng đang được giao tới địa chỉ của bạn",
        loc: "Bưu cục Quận 1, TP. Hồ Chí Minh · Nhân viên giao nhận đang liên hệ",
      },
      {
        time: "11/12/2026 · 16:40",
        latest: false,
        title: "Đã rời kho Atelier & bàn giao đối tác vận chuyển",
        loc: "Trung tâm điều phối AURELLE Express TP. HCM",
      },
      {
        time: "10/12/2026 · 14:15",
        latest: false,
        title: "Đơn hàng #AUR-2026-7910 đã được tiếp nhận",
        loc: "Thanh toán xác nhận thành công · 6.900.000₫",
      },
    ],
  },
};

export default function OrderTrackingPage() {
  const { showToast, user } = useStore();
  const [selectedKey, setSelectedKey] = useState<"8492" | "7910">("8492");
  const [orderInput, setOrderInput] = useState("#AUR-2026-8492");
  const [contactInput, setContactInput] = useState("090 842 1956");

  const data = SAMPLE_ORDERS[selectedKey];

  const handleSelectOrder = (key: "8492" | "7910") => {
    setSelectedKey(key);
    setOrderInput(SAMPLE_ORDERS[key].code);
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const nextKey: "8492" | "7910" = orderInput.includes("7910") ? "7910" : "8492";
    handleSelectOrder(nextKey);
    showToast(`Đã cập nhật trạng thái đơn hàng ${SAMPLE_ORDERS[nextKey].code}.`);
  };

  const handleCopyTracking = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(data.carrierCode).catch(() => {});
    }
    showToast(`Đã sao chép mã vận đơn ${data.carrierCode}.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background overflow-x-clip">
      <SiteHeader />

      <main id="top" className="flex-1 pt-16 sm:pt-20">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-6 sm:py-gutter-xl lg:py-section-sm space-y-6 sm:space-y-gutter-xl">
          {/* Page Header & Lookup Bar */}
          <section className="pb-6 sm:pb-gutter-xl border-b border-outline flex flex-col gap-5 sm:gap-gutter-lg">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3.5 sm:gap-4">
              <div>
                <span className="font-label text-[11px] sm:text-label-md uppercase tracking-widest text-primary block mb-1.5">
                  TRA CỨU VẬN ĐƠN TRỰC TUYẾN
                </span>
                <h1 className="font-display text-[24px] leading-[1.2] sm:text-headline-lg-mobile lg:text-headline-lg text-deep-charcoal uppercase text-balance">
                  THEO DÕI ĐƠN HÀNG
                </h1>
                <p className="font-body text-[14px] sm:text-body-md text-on-surface-muted mt-2 max-w-2xl text-pretty">
                  Nhập mã đơn hàng và số điện thoại hoặc email đặt hàng để kiểm tra hành trình giao nhận theo thời
                  gian thực.
                </p>
              </div>

              <div className="flex items-center gap-2 font-body text-body-sm text-on-surface-muted">
                <User className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>Đã có tài khoản?</span>
                <Link
                  href={user ? "/account" : "/login"}
                  className="font-medium text-primary underline underline-offset-4 hover:text-on-primary-container transition-colors"
                >
                  {user ? "Xem lịch sử mua sắm tại Tài Khoản" : "Đăng nhập để xem lịch sử mua sắm"}
                </Link>
              </div>
            </div>

            {/* Lookup Form */}
            <form
              onSubmit={handleLookup}
              className="bg-soft-cream border border-outline rounded-sm p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-end"
            >
              <div className="md:col-span-4 space-y-1.5">
                <label
                  htmlFor="lookup-order-id"
                  className="block font-label text-label-sm uppercase tracking-widest text-deep-charcoal"
                >
                  Mã Đơn Hàng
                </label>
                <input
                  id="lookup-order-id"
                  type="text"
                  value={orderInput}
                  onChange={(e) => setOrderInput(e.target.value)}
                  placeholder="Ví dụ: #AUR-2026-8492"
                  className="w-full px-3.5 py-2.5 bg-surface border border-outline rounded-xs font-body text-body-md text-deep-charcoal tabular-nums"
                />
              </div>
              <div className="md:col-span-5 space-y-1.5">
                <label
                  htmlFor="lookup-contact"
                  className="block font-label text-label-sm uppercase tracking-widest text-deep-charcoal"
                >
                  Email hoặc Số Điện Thoại
                </label>
                <input
                  id="lookup-contact"
                  type="text"
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  placeholder="Email hoặc số điện thoại nhận hàng"
                  className="w-full px-3.5 py-2.5 bg-surface border border-outline rounded-xs font-body text-body-md text-deep-charcoal"
                />
              </div>
              <div className="md:col-span-3">
                <button
                  type="submit"
                  className="w-full py-3 bg-primary text-on-primary rounded-xs font-label text-label-lg uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                >
                  TRA CỨU ĐƠN HÀNG
                </button>
              </div>
            </form>

            {/* Sample Order Switcher */}
            <div className="flex flex-wrap items-center gap-3 font-body text-body-sm text-on-surface-muted">
              <span>Đơn hàng mẫu:</span>
              <button
                type="button"
                onClick={() => handleSelectOrder("8492")}
                className={cn(
                  "px-3 py-1 rounded-full border font-label text-label-sm uppercase tracking-widest tabular-nums transition-colors",
                  selectedKey === "8492"
                    ? "border-primary bg-primary-container text-on-primary-container"
                    : "border-outline bg-surface text-deep-charcoal hover:border-primary"
                )}
              >
                #AUR-2026-8492 · Đang đóng gói
              </button>
              <button
                type="button"
                onClick={() => handleSelectOrder("7910")}
                className={cn(
                  "px-3 py-1 rounded-full border font-label text-label-sm uppercase tracking-widest tabular-nums transition-colors",
                  selectedKey === "7910"
                    ? "border-primary bg-primary-container text-on-primary-container"
                    : "border-outline bg-surface text-deep-charcoal hover:border-primary"
                )}
              >
                #AUR-2026-7910 · Đang giao hàng
              </button>
            </div>
          </section>

          {/* Active Order Status Overview & 4-Stage Stepper */}
          <section className="bg-surface border border-outline rounded-sm p-4 sm:p-gutter-xl space-y-6 sm:space-y-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md pb-4 sm:pb-gutter-lg border-b border-outline">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-headline text-headline-md text-deep-charcoal tabular-nums">
                    {data.code}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>{data.status}</span>
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-muted tabular-nums">{data.placed}</p>
              </div>

              <div className="bg-soft-cream border border-outline rounded-xs px-5 py-3 shrink-0">
                <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted block">
                  Dự kiến giao hàng
                </span>
                <span className="font-headline text-headline-sm text-primary tabular-nums mt-0.5 block">
                  {data.eta}
                </span>
              </div>
            </div>

            {/* 4-Stage Progress Stepper */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
              {/* Stage 1 */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <div className="h-1 flex-1 rounded-full bg-primary" />
                </div>
                <p className="font-label text-label-md uppercase tracking-widest text-primary">
                  01 · Tiếp Nhận
                </p>
                <p className="font-body text-body-sm text-on-surface-muted tabular-nums">
                  {selectedKey === "8492" ? "12/12 · 20:32 · Đã xác nhận" : "10/12 · 14:15 · Đã xác nhận"}
                </p>
              </div>

              {/* Stage 2 */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-sm",
                      data.step === 2 && "ring-4 ring-primary-container"
                    )}
                  >
                    {data.step >= 3 ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : "2"}
                  </span>
                  <div className="h-1 flex-1 rounded-full bg-primary" />
                </div>
                <p
                  className={cn(
                    "font-label text-label-md uppercase tracking-widest",
                    data.step >= 3 ? "text-primary" : "text-deep-charcoal"
                  )}
                >
                  02 · Đóng Gói
                </p>
                <p className="font-body text-body-sm text-on-surface-muted">Kiểm tra &amp; niêm phong hộp lụa</p>
              </div>

              {/* Stage 3 */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center font-label text-label-sm",
                      data.step >= 3
                        ? "bg-primary text-on-primary ring-4 ring-primary-container"
                        : "border border-outline bg-surface text-on-surface-muted"
                    )}
                  >
                    3
                  </span>
                  <div
                    className={cn("h-1 flex-1 rounded-full", data.step >= 3 ? "bg-primary" : "bg-outline")}
                  />
                </div>
                <p
                  className={cn(
                    "font-label text-label-md uppercase tracking-widest",
                    data.step >= 3 ? "text-deep-charcoal" : "text-on-surface-muted"
                  )}
                >
                  03 · Vận Chuyển
                </p>
                <p className="font-body text-body-sm text-on-surface-muted">
                  {data.step >= 3 ? "Đang giao đến bạn" : "Dự kiến bàn giao 13/12"}
                </p>
              </div>

              {/* Stage 4 */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full border border-outline bg-surface text-on-surface-muted flex items-center justify-center font-label text-label-sm">
                    4
                  </span>
                  <div className="h-1 flex-1 rounded-full bg-outline" />
                </div>
                <p className="font-label text-label-md uppercase tracking-widest text-on-surface-muted">
                  04 · Giao Hàng
                </p>
                <p className="font-body text-body-sm text-on-surface-muted">
                  {data.step >= 3 ? "Dự kiến hôm nay · Trước 18:00" : "Dự kiến 15–16/12/2026"}
                </p>
              </div>
            </div>
          </section>

          {/* 12-Col Tracking Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-gutter-xl items-start">
            {/* Left 7 Columns: Carrier & Chronological Journey */}
            <section className="lg:col-span-7 bg-surface border border-outline rounded-sm p-4 sm:p-gutter-xl space-y-6 sm:space-y-gutter-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-gutter-md border-b border-outline">
                <h2 className="font-headline text-[18px] sm:text-headline-md text-deep-charcoal uppercase">
                  Hành Trình Vận Đơn
                </h2>
                <div className="flex items-center gap-2 bg-soft-cream border border-outline rounded-xs px-3 py-1.5">
                  <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
                    Mã vận đơn:
                  </span>
                  <span className="font-body text-body-sm font-semibold text-deep-charcoal tabular-nums">
                    {data.carrierCode}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyTracking}
                    aria-label="Sao chép mã vận đơn"
                    className="text-primary hover:text-on-primary-container transition-colors"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Carrier Info Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md bg-warm-ivory border border-outline rounded-xs p-gutter-md">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted block">
                    Đơn vị vận chuyển
                  </span>
                  <span className="font-body text-body-md font-medium text-deep-charcoal mt-0.5 block">
                    AURELLE Express · Tiêu Chuẩn Toàn Quốc
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted block">
                    Quy cách đóng gói
                  </span>
                  <span className="font-body text-body-md font-medium text-deep-charcoal mt-0.5 block">
                    Hộp lụa cứng niêm phong Atelier
                  </span>
                </div>
              </div>

              {/* Vertical Timeline */}
              <div className="space-y-gutter-lg">
                {data.timeline.map((event, idx) => (
                  <div key={`${event.time}-${idx}`} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span
                        className={cn(
                          "rounded-full shrink-0",
                          event.latest
                            ? "w-3.5 h-3.5 bg-primary ring-4 ring-primary-container mt-1"
                            : "w-3 h-3 bg-outline mt-1.5"
                        )}
                      />
                      {idx < data.timeline.length - 1 && <span className="w-px flex-1 bg-outline mt-2" />}
                    </div>
                    <div className={cn("space-y-1", idx < data.timeline.length - 1 && "pb-gutter-md")}>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            "font-label text-label-sm uppercase tracking-widest tabular-nums",
                            event.latest ? "text-primary" : "text-on-surface-muted"
                          )}
                        >
                          {event.time}
                        </span>
                        {event.latest && (
                          <span className="px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm uppercase tracking-widest">
                            Mới nhất
                          </span>
                        )}
                      </div>
                      <p
                        className={cn(
                          "font-body text-body-md text-deep-charcoal",
                          event.latest ? "font-semibold" : "font-medium"
                        )}
                      >
                        {event.title}
                      </p>
                      <p className="font-body text-body-sm text-on-surface-muted">{event.loc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Right 5 Columns: Package Contents & Recipient Info */}
            <aside className="lg:col-span-5 space-y-6 sm:space-y-gutter-xl">
              {/* Package Contents */}
              <section className="bg-surface border border-outline rounded-sm p-4 sm:p-gutter-xl space-y-4 sm:space-y-gutter-lg">
                <div className="flex items-center justify-between pb-3 sm:pb-gutter-md border-b border-outline">
                  <h2 className="font-headline text-[18px] sm:text-headline-md text-deep-charcoal uppercase">
                    Chi Tiết Kiện Hàng
                  </h2>
                  <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted tabular-nums">
                    {data.items.length} Thiết Kế
                  </span>
                </div>

                <div className="divide-y divide-outline">
                  {data.items.map((item, idx) => (
                    <div key={`${item.name}-${idx}`} className="py-3 flex items-center gap-3.5 sm:gap-4">
                      <div className="relative w-14 sm:w-16 aspect-[3/4] rounded-xs overflow-hidden bg-surface-container shrink-0">
                        <EditorialImage
                          src={item.img}
                          alt={item.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                        <span className="absolute top-0 right-0 bg-primary text-on-primary font-label text-label-sm w-5 h-5 flex items-center justify-center rounded-bl-xs tabular-nums">
                          {item.qty}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-body text-body-md font-medium text-deep-charcoal truncate">
                          {item.name}
                        </h3>
                        <p className="font-body text-body-sm text-on-surface-muted">{item.meta}</p>
                      </div>
                      <span className="font-body text-body-md text-deep-charcoal tabular-nums shrink-0">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-gutter-md border-t border-outline flex justify-between items-baseline">
                  <span className="font-body text-title-md font-medium text-deep-charcoal">
                    Tổng đã thanh toán
                  </span>
                  <span className="font-headline text-headline-md text-deep-charcoal tabular-nums">
                    {data.total}
                  </span>
                </div>
              </section>

              {/* Recipient & Support */}
              <section className="bg-soft-cream border border-outline rounded-sm p-4 sm:p-gutter-xl space-y-4 sm:space-y-gutter-lg">
                <div className="space-y-1.5">
                  <span className="font-label text-label-sm uppercase tracking-widest text-primary block">
                    Thông Tin Nhận Hàng
                  </span>
                  <p className="font-body text-body-md font-semibold text-deep-charcoal">
                    Nguyễn Minh Châu · 090 842 1956
                  </p>
                  <p className="font-body text-body-sm text-on-surface-muted leading-relaxed">
                    42 Đồng Khởi, Tòa nhà Atelier, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh
                  </p>
                </div>

                <div className="pt-gutter-md border-t border-outline space-y-3">
                  <button
                    type="button"
                    onClick={() =>
                      showToast("Chuyên viên Atelier sẽ liên hệ hỗ trợ qua hotline 1900 8868.")
                    }
                    className="w-full py-3 bg-primary text-on-primary rounded-xs font-label text-label-lg uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                  >
                    LIÊN HỆ HỖ TRỢ ĐƠN HÀNG
                  </button>
                  <Link
                    href="/confirmation"
                    className="block w-full py-3 border border-deep-charcoal text-deep-charcoal text-center rounded-xs font-label text-label-md uppercase tracking-widest hover:bg-surface transition-colors"
                  >
                    XEM HÓA ĐƠN XÁC NHẬN
                  </Link>
                </div>
              </section>
            </aside>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
