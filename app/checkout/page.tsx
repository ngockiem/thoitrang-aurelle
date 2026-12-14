"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, CheckCircle2, Copy, Lock, QrCode, ShieldCheck, X } from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import LuxurySelect, { type LuxurySelectOption } from "@/components/LuxurySelect";
import { useStore, type CartItem } from "@/components/StoreProvider";
import { cn, formatVND } from "@/lib/utils";

const CITY_OPTIONS: LuxurySelectOption[] = [
  { value: "TP. Hồ Chí Minh", label: "TP. Hồ Chí Minh", hint: "Hỗ trợ giao hỏa tốc 4h & Atelier Q.1" },
  { value: "Hà Nội", label: "Hà Nội", hint: "Hỗ trợ giao hỏa tốc 4h nội thành" },
  { value: "Đà Nẵng", label: "Đà Nẵng", hint: "Giao tiêu chuẩn 1–2 ngày làm việc" },
  { value: "Hải Phòng", label: "Hải Phòng", hint: "Giao tiêu chuẩn 2 ngày làm việc" },
  { value: "Cần Thơ", label: "Cần Thơ", hint: "Giao tiêu chuẩn 2–3 ngày làm việc" },
];

interface PendingOrderSnapshot {
  orderId: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  district: string;
  address: string;
  note: string;
  shippingMethod: "standard" | "express";
  paymentMethod: "vnpay" | "momo" | "card" | "cod";
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  createdAt: string;
}

const QR_SIZE = 21;

function isFinderCell(r: number, c: number, top: number, left: number): boolean | null {
  const dr = r - top;
  const dc = c - left;
  if (dr < 0 || dr > 6 || dc < 0 || dc > 6) return null;
  if (dr === 0 || dr === 6 || dc === 0 || dc === 6) return true;
  if (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4) return true;
  return false;
}

const VIRTUAL_QR_GRID: boolean[][] = Array.from({ length: QR_SIZE }, (_, r) =>
  Array.from({ length: QR_SIZE }, (_, c) => {
    const tl = isFinderCell(r, c, 0, 0);
    if (tl !== null) return tl;
    const tr = isFinderCell(r, c, 0, QR_SIZE - 7);
    if (tr !== null) return tr;
    const bl = isFinderCell(r, c, QR_SIZE - 7, 0);
    if (bl !== null) return bl;

    // Quiet margins around finder patterns
    if ((r === 7 && c <= 7) || (c === 7 && r <= 7)) return false;
    if ((r === 7 && c >= QR_SIZE - 8) || (c === QR_SIZE - 8 && r <= 7)) return false;
    if ((r === QR_SIZE - 8 && c <= 7) || (c === 7 && r >= QR_SIZE - 8)) return false;

    // Timing lines
    if (r === 6 || c === 6) return (r + c) % 2 === 0;

    // Center alignment clear box for AURELLE badge
    if (r >= 8 && r <= 12 && c >= 8 && c <= 12) return false;

    // Deterministic data pattern
    const hash = ((r * 31 + c * 17 + (r ^ c) * 13) * 2654435761) >>> 0;
    return hash % 11 < 6;
  })
);

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartCount, cartSubtotal, clearCart, showToast } = useStore();

  const [fullName, setFullName] = useState("Nguyễn Minh Châu");
  const [phone, setPhone] = useState("090 842 1956");
  const [email, setEmail] = useState("minhchau.nguyen@aurelle.vn");
  const [city, setCity] = useState("TP. Hồ Chí Minh");
  const [district, setDistrict] = useState("Quận 1");
  const [address, setAddress] = useState("42 Đồng Khởi, Phường Bến Nghé");
  const [note, setNote] = useState("");
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [paymentMethod, setPaymentMethod] = useState<"vnpay" | "momo" | "card" | "cod">("vnpay");

  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [thankYouModalOpen, setThankYouModalOpen] = useState(false);
  const [pendingOrder, setPendingOrder] = useState<PendingOrderSnapshot | null>(null);
  const [copiedField, setCopiedField] = useState<"stk" | "content" | null>(null);

  const shippingFee = shippingMethod === "express" ? 45000 : 0;
  const total = cartSubtotal + shippingFee;

  const finalizeAndRedirect = () => {
    setThankYouModalOpen(false);
    router.push("/confirmation");
  };

  useEffect(() => {
    if (!thankYouModalOpen) return;
    const timer = window.setTimeout(() => {
      setThankYouModalOpen(false);
      router.push("/confirmation");
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [thankYouModalOpen, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const snapshot: PendingOrderSnapshot = {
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
    };
    setPendingOrder(snapshot);
    setQrModalOpen(true);
  };

  const handleCopyText = (field: "stk" | "content", text: string, label: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedField(field);
    showToast(`Đã sao chép ${label}: ${text}`);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 1800);
  };

  const handleConfirmTransfer = () => {
    const orderToSave: PendingOrderSnapshot = pendingOrder || {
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
    };

    try {
      localStorage.setItem("aurelle_last_order", JSON.stringify(orderToSave));
    } catch {
      // ignore storage errors
    }

    clearCart();
    setQrModalOpen(false);
    setThankYouModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-ivory overflow-x-clip">
      <SiteHeader />

      <main className="flex-1 pt-16 sm:pt-20">
        <section className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-6 sm:py-gutter-xl lg:py-section-sm">
          {/* Header & Progress */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 pb-5 sm:pb-6 border-b border-outline">
            <div>
              <span className="font-label text-label-sm sm:text-label-md uppercase tracking-widest text-primary block mb-1.5 sm:mb-2">
                HOÀN TẤT ĐƠN HÀNG
              </span>
              <h1 className="font-display text-[24px] leading-[1.2] sm:text-display-lg-mobile lg:text-display-lg text-deep-charcoal uppercase">
                THÔNG TIN &amp; THANH TOÁN
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-label text-[11px] sm:text-label-md uppercase tracking-widest">
              <Link href="/cart" className="text-primary flex items-center gap-1">
                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Giỏ Hàng
              </Link>
              <span className="text-outline">/</span>
              <span className="text-deep-charcoal font-semibold">2 Thanh Toán</span>
              <span className="text-outline">/</span>
              <span className="text-on-surface-muted">3 Xác Nhận</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-gutter-xl mt-6 sm:mt-8 items-start">
            {/* Left 7-Col Form */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 min-w-0">
              {/* 1. Shipping Address */}
              <div className="bg-surface border border-outline rounded-xs p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-headline text-[19px] sm:text-headline-sm text-deep-charcoal">
                    1. Thông Tin Giao Hàng
                  </h2>
                  <span className="font-body text-[12px] text-on-surface-muted">* Thông tin bắt buộc</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="min-w-0">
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
                  <div className="min-w-0">
                    <label className="font-label text-label-sm uppercase tracking-widest text-deep-charcoal block mb-1.5">
                      Số điện thoại *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-outline rounded-xs font-body text-body-md bg-warm-ivory tabular-nums"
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
                  <div className="min-w-0">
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
                  <div className="min-w-0">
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
              <div className="bg-surface border border-outline rounded-xs p-4 sm:p-6 md:p-8 space-y-4">
                <h2 className="font-headline text-[19px] sm:text-headline-sm text-deep-charcoal">
                  2. Phương Thức Vận Chuyển
                </h2>

                <label
                  className={cn(
                    "flex items-start justify-between gap-3 sm:gap-4 p-3.5 sm:p-4 border rounded-xs cursor-pointer transition-colors",
                    shippingMethod === "standard"
                      ? "border-primary bg-primary-container/30"
                      : "border-outline"
                  )}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === "standard"}
                      onChange={() => setShippingMethod("standard")}
                      className="mt-1 accent-primary shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-body text-[14px] sm:text-body-md font-medium text-deep-charcoal">
                        Giao Hàng Tiêu Chuẩn Toàn Quốc
                      </p>
                      <p className="font-body text-[12px] sm:text-body-sm text-on-surface-muted mt-0.5">
                        2–3 ngày làm việc · Đóng gói hộp lụa AURELLE nguyên niêm phong
                      </p>
                    </div>
                  </div>
                  <span className="font-body text-[14px] sm:text-body-md font-semibold text-primary whitespace-nowrap shrink-0">
                    Miễn phí
                  </span>
                </label>

                <label
                  className={cn(
                    "flex items-start justify-between gap-3 sm:gap-4 p-3.5 sm:p-4 border rounded-xs cursor-pointer transition-colors",
                    shippingMethod === "express"
                      ? "border-primary bg-primary-container/30"
                      : "border-outline"
                  )}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === "express"}
                      onChange={() => setShippingMethod("express")}
                      className="mt-1 accent-primary shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-body text-[14px] sm:text-body-md font-medium text-deep-charcoal">
                        Giao Hỏa Tốc Nội Thành (TP.HCM &amp; Hà Nội)
                      </p>
                      <p className="font-body text-[12px] sm:text-body-sm text-on-surface-muted mt-0.5">
                        Nhận hàng trong vòng 4 giờ kể từ khi xác nhận đơn
                      </p>
                    </div>
                  </div>
                  <span className="font-body text-[14px] sm:text-body-md font-semibold text-deep-charcoal tabular-nums whitespace-nowrap shrink-0">
                    45.000₫
                  </span>
                </label>
              </div>

              {/* 3. Payment Method */}
              <div className="bg-surface border border-outline rounded-xs p-4 sm:p-6 md:p-8 space-y-4">
                <h2 className="font-headline text-[19px] sm:text-headline-sm text-deep-charcoal">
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
                      "flex items-start gap-3 p-3.5 sm:p-4 border rounded-xs cursor-pointer transition-colors",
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
                      className="mt-1 accent-primary shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-body text-[14px] sm:text-body-md font-medium text-deep-charcoal">
                          {pm.title}
                        </span>
                        {pm.badge && (
                          <span className="font-label text-[10px] uppercase tracking-wider px-2 py-0.5 bg-primary-container text-on-primary-container rounded-xs whitespace-nowrap">
                            {pm.badge}
                          </span>
                        )}
                      </div>
                      <p className="font-body text-[12px] sm:text-body-sm text-on-surface-muted mt-0.5">{pm.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Right 5-Col Sticky Summary */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 bg-surface border border-outline rounded-xs p-4 sm:p-6 md:p-8 space-y-5 min-w-0">
              <div className="flex items-center justify-between pb-3 border-b border-outline">
                <h2 className="font-label text-label-lg uppercase tracking-widest text-deep-charcoal">
                  ĐƠN HÀNG CỦA BẠN
                </h2>
                <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
                  {cartCount} Thiết Kế
                </span>
              </div>

              {cart.length === 0 ? (
                <div className="py-6 text-center space-y-2 border-b border-outline">
                  <p className="font-body text-body-sm text-on-surface-muted">
                    Giỏ hàng hiện đang trống.
                  </p>
                  <Link href="/catalog" className="font-label text-label-sm uppercase tracking-widest text-primary underline">
                    Chọn thêm thiết kế →
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-outline max-h-[320px] overflow-y-auto">
                  {cart.map((item, idx) => (
                    <div key={`${item.name}-${idx}`} className="py-3 flex items-center gap-3">
                      <div className="relative w-14 h-18 rounded-xs overflow-hidden bg-surface-container border border-outline shrink-0">
                        <EditorialImage
                          src={item.img}
                          alt={item.name}
                          fill
                          sizes="56px"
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
                        <p className="font-body text-[12px] text-on-surface-muted truncate">{item.meta}</p>
                      </div>
                      <span className="font-body text-body-sm font-semibold text-deep-charcoal tabular-nums whitespace-nowrap shrink-0">
                        {formatVND(item.price * item.qty)}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-2.5 pt-4 border-t border-outline font-body text-body-md">
                <div className="flex justify-between gap-3">
                  <span className="text-on-surface-muted">Tạm tính</span>
                  <span className="tabular-nums whitespace-nowrap">{formatVND(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-on-surface-muted">Phí vận chuyển</span>
                  <span className="text-primary font-medium tabular-nums whitespace-nowrap">
                    {shippingFee === 0 ? "Miễn phí" : formatVND(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-on-surface-muted">Đóng gói hộp lụa AURELLE</span>
                  <span className="text-primary font-medium whitespace-nowrap">Miễn phí</span>
                </div>
              </div>

              <div className="pt-4 border-t border-outline flex items-baseline justify-between gap-3">
                <span className="font-body text-body-lg font-medium text-deep-charcoal">
                  Tổng thanh toán
                </span>
                <span className="font-headline text-[22px] sm:text-headline-md text-primary font-semibold tabular-nums whitespace-nowrap">
                  {formatVND(total)}
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-primary text-on-primary rounded-xs font-label text-label-lg uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-on-primary-container transition-colors cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>XÁC NHẬN ĐẶT HÀNG</span>
              </button>
            </div>
          </form>
        </section>
      </main>

      <SiteFooter />

      {/* Modal 1: Virtual Bank Transfer QR Code */}
      <AnimatePresence>
        {qrModalOpen && (
          <motion.div
            key="checkout-qr-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="qr-modal-title"
            className="fixed inset-0 z-[100] bg-deep-charcoal/70 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[540px] bg-surface border border-outline rounded-sm shadow-2xl overflow-hidden my-auto"
            >
              {/* Modal Top Bar */}
              <div className="bg-soft-cream px-5 py-4 border-b border-outline flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <QrCode className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                    CHUYỂN KHOẢN VIETQR · {pendingOrder?.orderId || "#AUR-2026-8492"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setQrModalOpen(false)}
                  aria-label="Đóng cửa sổ chuyển khoản"
                  className="w-8 h-8 rounded-full border border-outline bg-surface flex items-center justify-center text-deep-charcoal hover:text-primary cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-7 space-y-5">
                <div className="text-center space-y-1">
                  <h2 id="qr-modal-title" className="font-headline text-[20px] sm:text-headline-md text-deep-charcoal uppercase">
                    Quét Mã Để Thanh Toán
                  </h2>
                  <p className="font-body text-[13px] sm:text-body-sm text-on-surface-muted">
                    Mở ứng dụng ngân hàng hoặc ví điện tử để quét mã QR bên dưới
                  </p>
                </div>

                {/* Virtual VietQR Card */}
                <div className="bg-warm-ivory border border-outline rounded-sm p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5">
                  {/* Pure CSS-Grid Deterministic QR Matrix */}
                  <div className="shrink-0 flex flex-col items-center gap-2">
                    <div className="relative bg-surface p-3 border border-outline rounded-xs shadow-xs">
                      <div
                        className="grid gap-[2px] w-[156px] h-[156px] sm:w-[168px] sm:h-[168px]"
                        style={{ gridTemplateColumns: `repeat(${QR_SIZE}, minmax(0, 1fr))` }}
                        aria-label="Mã QR chuyển khoản ảo AURELLE"
                      >
                        {VIRTUAL_QR_GRID.flatMap((row, rIdx) =>
                          row.map((filled, cIdx) => (
                            <span
                              key={`${rIdx}-${cIdx}`}
                              className={cn(
                                "block w-full h-full rounded-[0.5px]",
                                filled ? "bg-deep-charcoal" : "bg-surface"
                              )}
                            />
                          ))
                        )}
                      </div>
                      {/* Center VietQR Brand Badge */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="px-2 py-1 bg-surface border border-primary/40 rounded-xs font-display text-[10px] tracking-[0.18em] text-primary font-semibold uppercase shadow-xs">
                          AURELLE
                        </span>
                      </div>
                    </div>
                    <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-muted">
                      VIETQR · NAPAS 24/7
                    </span>
                  </div>

                  {/* Transfer Info Details */}
                  <div className="flex-1 w-full min-w-0 space-y-2.5 text-[13px] font-body">
                    <div className="pb-2 border-b border-outline">
                      <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-muted block">
                        Ngân hàng thụ hưởng
                      </span>
                      <span className="font-medium text-deep-charcoal">
                        Vietcombank · CN Sài Gòn
                      </span>
                    </div>

                    <div className="pb-2 border-b border-outline">
                      <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-muted block">
                        Chủ tài khoản
                      </span>
                      <span className="font-medium text-deep-charcoal">
                        AURELLE ATELIER VIETNAM
                      </span>
                    </div>

                    <div className="pb-2 border-b border-outline flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-muted block">
                          Số tài khoản
                        </span>
                        <span className="font-semibold text-deep-charcoal tabular-nums">
                          1029 8868 8888
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyText("stk", "102988688888", "số tài khoản")}
                        className="inline-flex items-center gap-1 px-2.5 py-1 border border-outline rounded-xs bg-surface font-label text-[10px] uppercase tracking-wider text-primary hover:border-primary shrink-0 cursor-pointer"
                      >
                        {copiedField === "stk" ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedField === "stk" ? "Đã chép" : "Chép"}</span>
                      </button>
                    </div>

                    <div className="pb-2 border-b border-outline flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-muted block">
                          Nội dung chuyển khoản
                        </span>
                        <span className="font-semibold text-primary tabular-nums">
                          AUR20268492
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyText("content", "AUR20268492", "nội dung chuyển khoản")}
                        className="inline-flex items-center gap-1 px-2.5 py-1 border border-outline rounded-xs bg-surface font-label text-[10px] uppercase tracking-wider text-primary hover:border-primary shrink-0 cursor-pointer"
                      >
                        {copiedField === "content" ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedField === "content" ? "Đã chép" : "Chép"}</span>
                      </button>
                    </div>

                    <div className="flex items-baseline justify-between gap-2 pt-0.5">
                      <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-muted">
                        Số tiền cần chuyển
                      </span>
                      <span className="font-headline text-[19px] font-semibold text-primary tabular-nums whitespace-nowrap">
                        {formatVND(pendingOrder?.total ?? total)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[12px] text-on-surface-muted bg-soft-cream/70 px-3.5 py-2.5 rounded-xs border border-outline/70">
                  <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                  <span>Đây là mã QR thanh toán mô phỏng. Nhấn xác nhận bên dưới để hoàn tất đơn hàng.</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setQrModalOpen(false)}
                    className="sm:w-1/3 py-3 border border-outline text-deep-charcoal rounded-xs font-label text-label-md uppercase tracking-widest hover:bg-soft-cream transition-colors cursor-pointer"
                  >
                    Quay lại
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmTransfer}
                    className="sm:flex-1 py-3.5 bg-primary text-on-primary rounded-xs font-label text-label-lg uppercase tracking-widest hover:bg-on-primary-container transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>TÔI ĐÃ CHUYỂN KHOẢN</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal 2: Thank You Modal before navigating to /confirmation */}
      <AnimatePresence>
        {thankYouModalOpen && (
          <motion.div
            key="checkout-thankyou-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="thankyou-modal-title"
            className="fixed inset-0 z-[110] bg-deep-charcoal/75 backdrop-blur-[2px] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[460px] bg-surface border border-outline rounded-sm p-6 sm:p-8 text-center space-y-5 shadow-2xl"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-primary-container text-primary flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>

              <div className="space-y-2">
                <span className="font-label text-label-sm uppercase tracking-widest text-primary block">
                  THANH TOÁN THÀNH CÔNG
                </span>
                <h2 id="thankyou-modal-title" className="font-display text-[24px] sm:text-headline-md text-deep-charcoal uppercase">
                  CẢM ƠN {fullName.toUpperCase()}
                </h2>
                <p className="font-body text-body-sm text-on-surface-muted leading-relaxed">
                  AURELLE đã ghi nhận giao dịch cho đơn hàng{" "}
                  <strong className="text-deep-charcoal tabular-nums">
                    {pendingOrder?.orderId || "#AUR-2026-8492"}
                  </strong>
                  . Giỏ hàng của bạn đã được làm trống và hóa đơn đang được gửi tới{" "}
                  <span className="text-deep-charcoal font-medium">{email}</span>.
                </p>
              </div>

              {/* Smooth auto-redirect indicator */}
              <div className="space-y-2">
                <div className="h-1 w-full bg-soft-cream rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2.7, ease: "linear" }}
                    className="h-full bg-primary"
                  />
                </div>
                <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-muted">
                  Đang chuyển sang trang xác nhận đơn hàng...
                </p>
              </div>

              <button
                type="button"
                onClick={finalizeAndRedirect}
                className="w-full py-3.5 bg-primary text-on-primary rounded-xs font-label text-label-md uppercase tracking-widest hover:bg-on-primary-container transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>XEM XÁC NHẬN ĐƠN HÀNG</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
