"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertOctagon,
  Archive,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  FileText,
  Forward,
  HelpCircle,
  Inbox,
  LayoutGrid,
  Lightbulb,
  Mail,
  MailOpen,
  Menu,
  MoreVertical,
  Pencil,
  Printer,
  Reply,
  Search,
  Send,
  Settings,
  ShoppingBag,
  SlidersHorizontal,
  Star,
  Tag,
  Trash2,
  User,
  Plus,
} from "lucide-react";
import { EDITORIAL_IMAGES } from "@/data/editorial";

export default function OrderEmailPage() {
  const packagingImg = EDITORIAL_IMAGES["AURELLE Atelier Packaging"];
  const blazerImg = EDITORIAL_IMAGES["Blazer Lanh Trắng Ngà"];
  const dressImg = EDITORIAL_IMAGES["Đầm Lụa Ngọc Bích"];

  return (
    <div className="min-h-screen bg-[#F6F8FC] text-[#1F1F1F] flex flex-col font-body">
      <div className="w-full max-w-[1280px] mx-auto bg-[#F6F8FC] min-h-screen flex flex-col">
        {/* Gmail Top App Bar */}
        <div className="h-16 px-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 w-56 shrink-0">
            <Link
              href="/confirmation"
              aria-label="Quay lại Xác nhận"
              className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center text-[#444746] hover:bg-black/5"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </Link>
            <div className="flex items-center gap-2">
              <Mail className="w-6 h-6 text-[#EA4335]" aria-hidden="true" />
              <span className="text-[21px] text-[#5F6368] font-normal tracking-tight">Gmail</span>
            </div>
          </div>

          <div className="hidden sm:flex flex-1 max-w-[720px] h-[46px] bg-[#EAF1FB] rounded-full items-center px-4 gap-3 text-[#444746] text-[15px]">
            <Search className="w-5 h-5" aria-hidden="true" />
            <span className="flex-1 text-[#1F1F1F]">aurelle</span>
            <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center text-[#444746] hover:bg-black/5">
              <HelpCircle className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center text-[#444746] hover:bg-black/5">
              <Settings className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center text-[#444746] hover:bg-black/5">
              <LayoutGrid className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="w-[34px] h-[34px] rounded-full bg-primary text-surface flex items-center justify-center text-[13px] font-medium ml-1.5">
              MC
            </div>
          </div>
        </div>

        {/* Gmail Main Workspace */}
        <div className="flex flex-1 px-3 pb-6 gap-2">
          {/* Left Navigation Rail */}
          <aside className="hidden md:block w-[228px] shrink-0 py-1 px-2">
            <div className="inline-flex items-center gap-3 bg-[#C2E7FF] text-[#001D35] text-[14px] font-medium px-5 py-4 rounded-[16px] mb-4 ml-1 shadow-xs">
              <Pencil className="w-5 h-5" aria-hidden="true" />
              <span>Soạn thư</span>
            </div>

            <div className="flex items-center justify-between px-4 py-2 rounded-full bg-[#D3E3FD] text-[#001D35] font-semibold text-[14px] mb-0.5">
              <div className="flex items-center gap-3.5">
                <Inbox className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Hộp thư đến</span>
              </div>
              <span className="text-[12px]">3</span>
            </div>
            <div className="flex items-center gap-3.5 px-4 py-2 rounded-full text-[#444746] text-[14px] mb-0.5">
              <Star className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Có gắn dấu sao</span>
            </div>
            <div className="flex items-center gap-3.5 px-4 py-2 rounded-full text-[#444746] text-[14px] mb-0.5">
              <Clock className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Đã tạm ẩn</span>
            </div>
            <div className="flex items-center gap-3.5 px-4 py-2 rounded-full text-[#444746] text-[14px] mb-0.5">
              <Send className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Đã gửi</span>
            </div>
            <div className="flex items-center gap-3.5 px-4 py-2 rounded-full text-[#444746] text-[14px] mb-0.5">
              <FileText className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Thư nháp</span>
            </div>
            <div className="flex items-center justify-between px-4 py-2 rounded-full text-[#444746] text-[14px] mt-2">
              <div className="flex items-center gap-3.5">
                <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Đơn hàng</span>
              </div>
              <span className="text-[12px] text-[#5F6368]">1</span>
            </div>
          </aside>

          {/* Reading Pane */}
          <main className="flex-1 min-w-0 bg-surface rounded-[16px] shadow-xs flex flex-col overflow-hidden">
            {/* Reading Pane Toolbar */}
            <div className="h-12 px-4 flex items-center justify-between border-b border-[#F1F3F4] text-[#444746]">
              <div className="flex items-center gap-1">
                <Link
                  href="/confirmation"
                  aria-label="Quay lại trang xác nhận"
                  className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5"
                >
                  <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                </Link>
                <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5 ml-2">
                  <Archive className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5">
                  <AlertOctagon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5">
                  <Trash2 className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="w-px h-5 bg-[#E0E2E0] mx-1.5" />
                <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5">
                  <MailOpen className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5">
                  <Tag className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5">
                  <MoreVertical className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>
              <div className="flex items-center gap-3 text-[12px] text-[#5F6368]">
                <span>1 / 128</span>
                <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5">
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5">
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>
            </div>

            {/* Subject Line */}
            <div className="px-6 md:pl-[72px] md:pr-7 pt-5 pb-3.5 flex items-start justify-between gap-4">
              <div className="flex items-center flex-wrap gap-2.5">
                <h1 className="text-[20px] md:text-[22px] font-normal text-[#1F1F1F] leading-snug">
                  Xác nhận đơn hàng #AUR-2026-8492 — AURELLE Atelier
                </h1>
                <span className="inline-flex items-center gap-1 bg-[#E8EAED] text-[#444746] text-[12px] px-2 py-0.5 rounded-xs">
                  Hộp thư đến <span className="text-[13px] text-[#5F6368]">×</span>
                </span>
              </div>
              <div className="flex items-center gap-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => window.print()}
                  aria-label="In hóa đơn"
                  className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center text-[#444746] hover:bg-black/5"
                >
                  <Printer className="w-5 h-5" aria-hidden="true" />
                </button>
                <Link
                  href="/confirmation"
                  aria-label="Mở trên trình duyệt"
                  className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center text-[#444746] hover:bg-black/5"
                >
                  <ExternalLink className="w-5 h-5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Sender / Recipient Header */}
            <div className="px-5 md:pr-7 pb-5 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary text-warm-ivory flex items-center justify-center font-display text-[20px] font-semibold shrink-0">
                  A
                </div>
                <div>
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-[14px] font-bold text-[#1F1F1F]">AURELLE Atelier</span>
                    <span className="text-[12px] text-[#5E5E5E]">&lt;concierge@aurelle.vn&gt;</span>
                  </div>
                  <div className="text-[12px] text-[#5E5E5E] mt-0.5 flex items-center gap-1">
                    <span>đến tôi (minhchau.nguyen@aurelle.vn)</span>
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 text-[#5E5E5E] text-[12px] shrink-0">
                <span>20:32 (2 phút trước)</span>
                <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5">
                  <Star className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5">
                  <Reply className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5">
                  <MoreVertical className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </div>

            {/* Email Body Container */}
            <div className="px-4 md:pl-[72px] md:pr-7 pt-2 pb-7">
              <div className="w-full max-w-[640px] mx-auto bg-surface border border-outline text-deep-charcoal">
                {/* Top Preheader Bar */}
                <div className="bg-warm-ivory border-b border-outline px-8 py-2.5 flex justify-between items-center">
                  <span className="text-[10px] font-medium tracking-[1.2px] uppercase text-on-surface-muted tabular-nums">
                    HÓA ĐƠN ĐIỆN TỬ · #AUR-2026-8492
                  </span>
                  <Link
                    href="/confirmation"
                    className="text-[10px] font-semibold tracking-[1px] uppercase text-primary underline"
                  >
                    Xem trên trình duyệt
                  </Link>
                </div>

                {/* Brand Masthead */}
                <div className="px-8 pt-7 pb-6 text-center bg-surface border-b border-outline">
                  <div className="font-display text-[32px] font-medium tracking-[6px] text-deep-charcoal uppercase leading-none">
                    AURELLE
                  </div>
                  <div className="mt-2 text-[10px] font-semibold tracking-[2px] uppercase text-secondary">
                    ATELIER · TP. HỒ CHÍ MINH
                  </div>
                </div>

                {/* Editorial Visual Banner */}
                <div className="relative w-full h-[220px] overflow-hidden bg-soft-cream">
                  <Image
                    src={packagingImg}
                    alt="AURELLE Atelier Packaging"
                    fill
                    sizes="640px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/45 to-deep-charcoal/5" />
                  <div className="absolute bottom-4 left-8 right-8 flex justify-between items-end">
                    <span className="text-[10px] font-semibold tracking-[1.6px] uppercase text-warm-ivory">
                      ĐÃ TIẾP NHẬN ĐƠN HÀNG
                    </span>
                    <span className="text-[10px] font-medium tracking-[1.2px] uppercase text-soft-cream tabular-nums">
                      12/12/2026
                    </span>
                  </div>
                </div>

                {/* Main Greeting & Message */}
                <section className="px-8 pt-9 pb-7 bg-surface text-center">
                  <div className="inline-flex items-center gap-1.5 bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-[10px] font-semibold tracking-[1.4px] uppercase mb-4">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary" />
                    ĐẶT HÀNG THÀNH CÔNG
                  </div>

                  <h2 className="font-display text-[34px] font-medium leading-[1.15] tracking-tight text-deep-charcoal mb-3">
                    Cảm ơn Nguyễn Minh Châu,
                  </h2>

                  <p className="mx-auto mb-6 max-w-[480px] text-[14px] leading-relaxed text-on-surface-muted">
                    Đơn hàng <strong className="text-deep-charcoal font-semibold">#AUR-2026-8492</strong> của bạn
                    đã được xác nhận thanh toán. Đội ngũ Atelier của AURELLE đang kiểm tra chất lượng từng đường
                    may và chuẩn bị hộp lụa niêm phong riêng cho bạn.
                  </p>

                  <Link
                    href="/order-tracking"
                    className="inline-block bg-primary text-on-primary text-[12px] font-semibold tracking-[1.6px] uppercase px-8 py-3.5 rounded-xs hover:bg-on-primary-container transition-colors"
                  >
                    THEO DÕI ĐƠN HÀNG
                  </Link>
                </section>

                {/* 4-Cell Metadata Grid */}
                <section className="px-8 pb-7 bg-surface">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-outline border border-outline rounded-sm overflow-hidden">
                    <div className="bg-warm-ivory px-4 py-3.5">
                      <div className="text-[10px] font-semibold tracking-[1.2px] uppercase text-on-surface-muted mb-1">
                        Mã Đơn Hàng
                      </div>
                      <div className="tabular-nums text-[14px] font-semibold text-deep-charcoal">
                        #AUR-2026-8492
                      </div>
                    </div>
                    <div className="bg-warm-ivory px-4 py-3.5">
                      <div className="text-[10px] font-semibold tracking-[1.2px] uppercase text-on-surface-muted mb-1">
                        Dự Kiến Giao Hàng
                      </div>
                      <div className="tabular-nums text-[14px] font-semibold text-primary">
                        15/12 – 16/12/2026
                      </div>
                    </div>
                    <div className="bg-warm-ivory px-4 py-3.5">
                      <div className="text-[10px] font-semibold tracking-[1.2px] uppercase text-on-surface-muted mb-1">
                        Thanh Toán
                      </div>
                      <div className="text-[13px] font-medium text-deep-charcoal">
                        VNPAY QR · Đã thanh toán
                      </div>
                    </div>
                    <div className="bg-warm-ivory px-4 py-3.5">
                      <div className="text-[10px] font-semibold tracking-[1.2px] uppercase text-on-surface-muted mb-1">
                        Vận Chuyển
                      </div>
                      <div className="text-[13px] font-medium text-deep-charcoal">
                        Tiêu Chuẩn Toàn Quốc (Miễn phí)
                      </div>
                    </div>
                  </div>
                </section>

                {/* Order Items Section */}
                <section className="px-8 pt-2 pb-7 bg-surface">
                  <div className="flex justify-between items-baseline pb-3 border-b border-outline">
                    <h3 className="font-display text-[22px] font-medium tracking-wide uppercase text-deep-charcoal">
                      Chi Tiết Thiết Kế
                    </h3>
                    <span className="tabular-nums text-[11px] font-semibold tracking-[1.2px] uppercase text-on-surface-muted">
                      2 Sản Phẩm
                    </span>
                  </div>

                  {/* Item 1 */}
                  <div className="flex items-center gap-4 py-4 border-b border-soft-cream">
                    <div className="relative w-[68px] h-[90px] rounded-xs overflow-hidden bg-soft-cream shrink-0">
                      <Image
                        src={blazerImg}
                        alt="Blazer Lanh Trắng Ngà"
                        fill
                        sizes="68px"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[14px] font-semibold text-deep-charcoal mb-1">
                        Blazer Lanh Trắng Ngà
                      </div>
                      <div className="text-[12px] text-on-surface-muted">Màu: Trắng Ngà · Size: S · SL: 1</div>
                    </div>
                    <div className="tabular-nums text-[14px] font-medium text-deep-charcoal whitespace-nowrap">
                      4.850.000₫
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className="flex items-center gap-4 py-4 border-b border-outline">
                    <div className="relative w-[68px] h-[90px] rounded-xs overflow-hidden bg-soft-cream shrink-0">
                      <Image
                        src={dressImg}
                        alt="Đầm Lụa Ngọc Bích"
                        fill
                        sizes="68px"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[14px] font-semibold text-deep-charcoal mb-1">
                        Đầm Lụa Ngọc Bích
                      </div>
                      <div className="text-[12px] text-on-surface-muted">
                        Màu: Xanh Ngọc Bích · Size: M · SL: 1
                      </div>
                    </div>
                    <div className="tabular-nums text-[14px] font-medium text-deep-charcoal whitespace-nowrap">
                      4.200.000₫
                    </div>
                  </div>

                  {/* Price Breakdown */}
                  <div className="pt-4 flex flex-col gap-2 text-[13px]">
                    <div className="flex justify-between text-on-surface-muted">
                      <span>Tạm tính</span>
                      <span className="tabular-nums text-deep-charcoal">9.050.000₫</span>
                    </div>
                    <div className="flex justify-between text-on-surface-muted">
                      <span>Phí vận chuyển</span>
                      <span className="text-primary font-semibold">Miễn phí</span>
                    </div>
                    <div className="flex justify-between text-on-surface-muted">
                      <span>Đóng gói hộp lụa AURELLE</span>
                      <span className="text-deep-charcoal">Miễn phí</span>
                    </div>
                    <div className="mt-2 pt-3.5 border-t border-outline flex justify-between items-baseline">
                      <span className="text-[14px] font-semibold text-deep-charcoal">Tổng đã thanh toán</span>
                      <span className="font-display tabular-nums text-[26px] font-semibold text-deep-charcoal">
                        9.050.000₫
                      </span>
                    </div>
                  </div>
                </section>

                {/* Shipping Address & Atelier Promise */}
                <section className="px-8 pb-8 bg-surface">
                  <div className="bg-soft-cream border border-outline rounded-sm p-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <div className="text-[10px] font-semibold tracking-[1.4px] uppercase text-primary mb-2">
                        Địa Chỉ Giao Hàng
                      </div>
                      <div className="text-[13px] font-semibold text-deep-charcoal mb-1">Nguyễn Minh Châu</div>
                      <div className="text-[12px] text-on-surface-muted leading-relaxed">
                        090 842 1956
                        <br />
                        minhchau.nguyen@aurelle.vn
                        <br />
                        42 Đồng Khởi, Tòa nhà Atelier
                        <br />
                        Phường Bến Nghé, Quận 1, TP. HCM
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold tracking-[1.4px] uppercase text-primary mb-2">
                        Đặc Quyền Atelier
                      </div>
                      <div className="text-[12px] text-on-surface-muted leading-relaxed">
                        • Đổi trả linh hoạt trong 14 ngày.
                        <br />
                        • Hỗ trợ chỉnh sửa số đo miễn phí tại boutique.
                        <br />• Hotline hỗ trợ riêng:{" "}
                        <strong className="text-deep-charcoal">1900 8868</strong>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Editorial Email Footer */}
                <footer className="bg-deep-charcoal text-warm-ivory px-8 py-7 text-center">
                  <div className="font-display text-[20px] tracking-[4px] uppercase mb-2">AURELLE</div>
                  <div className="text-[12px] text-outline-variant leading-relaxed mb-4">
                    42 Đồng Khởi, Quận 1, TP. Hồ Chí Minh &nbsp;·&nbsp; concierge@aurelle.vn
                  </div>
                  <div className="text-[10px] tracking-[1.2px] uppercase text-secondary flex justify-center gap-4">
                    <Link href="/" className="text-outline-variant hover:text-surface">
                      Trang Chủ
                    </Link>
                    <span>·</span>
                    <Link href="/catalog" className="text-outline-variant hover:text-surface">
                      Bộ Sưu Tập
                    </Link>
                    <span>·</span>
                    <Link href="/order-tracking" className="text-outline-variant hover:text-surface">
                      Theo Dõi Đơn
                    </Link>
                  </div>
                  <div className="mt-4 pt-3.5 border-t border-white/15 text-[11px] text-secondary">
                    © 2026 AURELLE Editorial Fashion. Email được gửi tự động từ hệ thống đơn hàng.
                  </div>
                </footer>
              </div>
            </div>

            {/* Gmail Reply / Forward Action Bar */}
            <div className="px-6 md:pl-[72px] md:pr-7 pt-1 pb-7 flex items-center gap-3">
              <span className="inline-flex items-center gap-2 px-5 py-2 border border-[#747775] rounded-full text-[14px] font-medium text-[#444746]">
                <Reply className="w-[18px] h-[18px]" aria-hidden="true" />
                Trả lời
              </span>
              <span className="inline-flex items-center gap-2 px-5 py-2 border border-[#747775] rounded-full text-[14px] font-medium text-[#444746]">
                <Forward className="w-[18px] h-[18px]" aria-hidden="true" />
                Chuyển tiếp
              </span>
            </div>
          </main>

          {/* Gmail Right Quick-Access Rail */}
          <aside className="hidden lg:flex w-12 shrink-0 flex-col items-center pt-2 gap-4">
            <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5">
              <Calendar className="w-5 h-5 text-[#1A73E8]" aria-hidden="true" />
            </span>
            <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5">
              <Lightbulb className="w-5 h-5 text-[#F9AB00]" aria-hidden="true" />
            </span>
            <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5">
              <CheckCircle2 className="w-5 h-5 text-[#1A73E8]" aria-hidden="true" />
            </span>
            <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5">
              <User className="w-5 h-5 text-[#1A73E8]" aria-hidden="true" />
            </span>
            <span className="w-5 h-px bg-[#E0E2E0]" />
            <span className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center hover:bg-black/5 text-[#444746]">
              <Plus className="w-5 h-5" aria-hidden="true" />
            </span>
          </aside>
        </div>
      </div>
    </div>
  );
}
