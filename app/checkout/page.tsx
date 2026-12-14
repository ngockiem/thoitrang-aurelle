"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Lock } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import LuxurySelect, { type LuxurySelectOption } from "@/components/LuxurySelect";
import { useStore } from "@/components/StoreProvider";
import { cn, formatVND } from "@/lib/utils";

const CITY_OPTIONS: LuxurySelectOption[] = [
  { value: "TP. Hồ Chí Minh", label: "TP. Hồ Chí Minh", hint: "Hỗ trợ giao hỏa tốc 4h & Atelier Q.1" },
  { value: "Hà Nội", label: "Hà Nội", hint: "Hỗ trợ giao hỏa tốc 4h nội thành" },
  { value: "Đà Nẵng", label: "Đà Nẵng", hint: "Giao tiêu chuẩn 1–2 ngày làm việc" },
  { value: "Hải Phòng", label: "Hải Phòng", hint: "Giao tiêu chuẩn 2 ngày làm việc" },
  { value: "Cần Thơ", label: "Cần Thơ", hint: "Giao tiêu chuẩn 2–3 ngày làm việc" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartCount, cartSubtotal, showToast } = useStore();

  const [fullName, setFullName] = useState("Nguyễn Minh Châu");
  const [phone, setPhone] = useState("090 842 1956");
  const [email, setEmail] = useState("minhchau.nguyen@aurelle.vn");
  const [city, setCity] = useState("TP. Hồ Chí Minh");
  const [district, setDistrict] = useState("Quận 1");
  const [address, setAddress] = useState("42 Đồng Khởi, Phường Bến Nghé");
  const [note, setNote] = useState("");
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [paymentMethod, setPaymentMethod] = useState<"vnpay" | "momo" | "card" | "cod">("vnpay");

  const shippingFee = shippingMethod === "express" ? 45000 : 0;
  const total = cartSubtotal + shippingFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem(
        "aurelle_last_order",
        JSON.stringify({
          orderId: "#AUR-2026-8492",
          fullName,
          phone,
          email,
          city,
          district,
          address,
          note,
          shippingMethod,
          paymentMethod,
          items: cart,
          subtotal: cartSubtotal,
          shippingFee,
          total,
          createdAt: "12/12/2026 · 20:32",
        })
      );
    } catch {
      // ignore
    }
    showToast("Đơn hàng đã được xác nhận!");
    router.push("/confirmation");
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-ivory">
      <SiteHeader />

      <main className="flex-1 pt-20">
        <section className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-gutter-xl lg:py-section-sm">
          {/* Header & Progress */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-outline">
            <div>
              <span className="font-label text-label-md uppercase tracking-widest text-primary block mb-2">
                HOÀN TẤT ĐƠN HÀNG
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-charcoal uppercase">
                THÔNG TIN &amp; THANH TOÁN
              </h1>
            </div>
            <div className="flex items-center gap-3 font-label text-label-md uppercase tracking-widest">
              <Link href="/cart" className="text-primary flex items-center gap-1">
                <Check className="w-4 h-4" /> Giỏ Hàng
              </Link>
              <span className="text-outline">/</span>
              <span className="text-deep-charcoal font-semibold">2 Thanh Toán</span>
              <span className="text-outline">/</span>
              <span className="text-on-surface-muted">3 Xác Nhận</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl mt-8 items-start">
            {/* Left 7-Col Form */}
            <div className="lg:col-span-7 space-y-8">
              {/* 1. Shipping Address */}
              <div className="bg-surface border border-outline rounded-xs p-6 md:p-8 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline text-headline-sm text-deep-charcoal">
                    1. Thông Tin Giao Hàng
                  </h2>
                  <span className="font-body text-[12px] text-on-surface-muted">* Thông tin bắt buộc</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-label text-label-sm uppercase tracking-widest text-deep-charcoal block mb-1.5">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-outline rounded-xs font-body text-body-md bg-warm-ivory"
                    />
                  </div>
                  <div>
                    <label className="font-label text-label-sm uppercase tracking-widest text-deep-charcoal block mb-1.5">
                      Số điện thoại *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-outline rounded-xs font-body text-body-md bg-warm-ivory"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-label text-label-sm uppercase tracking-widest text-deep-charcoal block mb-1.5">
                    Email nhận hóa đơn điện tử *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-outline rounded-xs font-body text-body-md bg-warm-ivory"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="checkout-city"
                      className="font-label text-label-sm uppercase tracking-widest text-deep-charcoal block mb-1.5"
                    >
                      Tỉnh / Thành phố *
                    </label>
                    <LuxurySelect
                      id="checkout-city"
                      ariaLabel="Chọn Tỉnh hoặc Thành phố"
                      value={city}
                      onChange={setCity}
                      options={CITY_OPTIONS}
                      variant="form"
                    />
                  </div>
                  <div>
                    <label className="font-label text-label-sm uppercase tracking-widest text-deep-charcoal block mb-1.5">
                      Quận / Huyện *
                    </label>
                    <input
                      type="text"
                      required
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-outline rounded-xs font-body text-body-md bg-warm-ivory"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-label text-label-sm uppercase tracking-widest text-deep-charcoal block mb-1.5">
                    Địa chỉ chi tiết *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-outline rounded-xs font-body text-body-md bg-warm-ivory"
                  />
                </div>

                <div>
                  <label className="font-label text-label-sm uppercase tracking-widest text-deep-charcoal block mb-1.5">
                    Ghi chú đơn hàng &amp; Thiệp viết tay
                  </label>
                  <textarea
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Nội dung thiệp chúc mừng hoặc lưu ý giao hàng..."
                    className="w-full px-3.5 py-2.5 border border-outline rounded-xs font-body text-body-md bg-warm-ivory"
                  />
                </div>
              </div>

              {/* 2. Shipping Method */}
              <div className="bg-surface border border-outline rounded-xs p-6 md:p-8 space-y-4">
                <h2 className="font-headline text-headline-sm text-deep-charcoal">
                  2. Phương Thức Vận Chuyển
                </h2>

                <label
                  className={cn(
                    "flex items-start justify-between gap-4 p-4 border rounded-xs cursor-pointer transition-colors",
                    shippingMethod === "standard"
                      ? "border-primary bg-primary-container/30"
                      : "border-outline"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === "standard"}
                      onChange={() => setShippingMethod("standard")}
                      className="mt-1 accent-primary"
                    />
                    <div>
                      <p className="font-body text-body-md font-medium text-deep-charcoal">
                        Giao Hàng Tiêu Chuẩn Toàn Quốc
                      </p>
                      <p className="font-body text-body-sm text-on-surface-muted">
                        2–3 ngày làm việc · Đóng gói hộp lụa AURELLE nguyên niêm phong
                      </p>
                    </div>
                  </div>
                  <span className="font-body text-body-md font-semibold text-primary">Miễn phí</span>
                </label>

                <label
                  className={cn(
                    "flex items-start justify-between gap-4 p-4 border rounded-xs cursor-pointer transition-colors",
                    shippingMethod === "express"
                      ? "border-primary bg-primary-container/30"
                      : "border-outline"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === "express"}
                      onChange={() => setShippingMethod("express")}
                      className="mt-1 accent-primary"
                    />
                    <div>
                      <p className="font-body text-body-md font-medium text-deep-charcoal">
                        Giao Hỏa Tốc Nội Thành (TP.HCM &amp; Hà Nội)
                      </p>
                      <p className="font-body text-body-sm text-on-surface-muted">
                        Nhận hàng trong vòng 4 giờ kể từ khi xác nhận đơn
                      </p>
                    </div>
                  </div>
                  <span className="font-body text-body-md font-semibold text-deep-charcoal tabular-nums">
                    45.000₫
                  </span>
                </label>
              </div>

              {/* 3. Payment Method */}
              <div className="bg-surface border border-outline rounded-xs p-6 md:p-8 space-y-4">
                <h2 className="font-headline text-headline-sm text-deep-charcoal">
                  3. Phương Thức Thanh Toán
                </h2>

                {[
                  {
                    id: "vnpay",
                    title: "VNPAY / Quét Mã QR Ngân Hàng",
                    badge: "Khuyên dùng",
                    desc: "Hỗ trợ hơn 40 ngân hàng nội địa (Vietcombank, Techcombank, BIDV, MB...).",
                  },
                  {
                    id: "momo",
                    title: "Ví Điện Tử MoMo",
                    desc: "Xác thực tức thì qua ứng dụng MoMo trên điện thoại.",
                  },
                  {
                    id: "card",
                    title: "Thẻ Quốc Tế (Visa / Mastercard)",
                    badge: "VISA · MC",
                    desc: "Mã hóa bảo mật chuẩn PCI-DSS.",
                  },
                  {
                    id: "cod",
                    title: "Thanh Toán Khi Nhận Hàng (COD)",
                    desc: "Kiểm tra hộp lụa nguyên vẹn trước khi thanh toán cho nhân viên giao nhận.",
                  },
                ].map((pm) => (
                  <label
                    key={pm.id}
                    className={cn(
                      "flex items-start gap-3 p-4 border rounded-xs cursor-pointer transition-colors",
                      paymentMethod === pm.id
                        ? "border-primary bg-primary-container/30"
                        : "border-outline"
                    )}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === pm.id}
                      onChange={() => setPaymentMethod(pm.id as typeof paymentMethod)}
                      className="mt-1 accent-primary"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-body text-body-md font-medium text-deep-charcoal">
                          {pm.title}
                        </span>
                        {pm.badge && (
                          <span className="font-label text-[10px] uppercase tracking-wider px-2 py-0.5 bg-primary-container text-on-primary-container rounded-xs">
                            {pm.badge}
                          </span>
                        )}
                      </div>
                      <p className="font-body text-body-sm text-on-surface-muted mt-0.5">{pm.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Right 5-Col Sticky Summary */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 bg-surface border border-outline rounded-xs p-6 md:p-8 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-outline">
                <h2 className="font-label text-label-lg uppercase tracking-widest text-deep-charcoal">
                  ĐƠN HÀNG CỦA BẠN
                </h2>
                <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
                  {cartCount} Thiết Kế
                </span>
              </div>

              <div className="divide-y divide-outline max-h-[320px] overflow-y-auto">
                {cart.map((item, idx) => (
                  <div key={`${item.name}-${idx}`} className="py-3 flex items-center gap-3">
                    <div className="relative w-14 h-18 rounded-xs overflow-hidden bg-surface-container border border-outline shrink-0">
                      <Image
                        src={item.img}
                        alt={item.name}
                        fill
                        sizes="56px"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                      <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-on-primary text-[10px] font-semibold flex items-center justify-center">
                        {item.qty}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-body-sm font-medium text-deep-charcoal truncate">
                        {item.name}
                      </p>
                      <p className="font-body text-[12px] text-on-surface-muted">{item.meta}</p>
                    </div>
                    <span className="font-body text-body-sm font-semibold text-deep-charcoal tabular-nums">
                      {formatVND(item.price * item.qty)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 pt-4 border-t border-outline font-body text-body-md">
                <div className="flex justify-between">
                  <span className="text-on-surface-muted">Tạm tính</span>
                  <span className="tabular-nums">{formatVND(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-muted">Phí vận chuyển</span>
                  <span className="text-primary font-medium tabular-nums">
                    {shippingFee === 0 ? "Miễn phí" : formatVND(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-muted">Đóng gói hộp lụa AURELLE</span>
                  <span className="text-primary font-medium">Miễn phí</span>
                </div>
              </div>

              <div className="pt-4 border-t border-outline flex items-baseline justify-between">
                <span className="font-body text-body-lg font-medium text-deep-charcoal">
                  Tổng thanh toán
                </span>
                <span className="font-headline text-headline-md text-primary font-semibold tabular-nums">
                  {formatVND(total)}
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-primary text-on-primary rounded-xs font-label text-label-lg uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-on-primary-container transition-colors"
              >
                <Lock className="w-4 h-4" />
                <span>XÁC NHẬN ĐẶT HÀNG</span>
              </button>
            </div>
          </form>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
