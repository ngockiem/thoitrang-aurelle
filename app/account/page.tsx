"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Heart, MapPin, ReceiptText, Trash2, User } from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import LuxurySelect, { type LuxurySelectOption } from "@/components/LuxurySelect";
import { useStore } from "@/components/StoreProvider";
import { EDITORIAL_IMAGES } from "@/data/editorial";
import { cn, formatVND } from "@/lib/utils";

const ATELIER_SIZE_OPTIONS: LuxurySelectOption[] = [
  {
    value: "Size S (84 - 64 - 90 cm)",
    label: "Size S (84 - 64 - 90 cm)",
    hint: "Phù hợp 46 – 52 kg · Cao 1m55 – 1m64",
  },
  {
    value: "Size M (88 - 68 - 94 cm)",
    label: "Size M (88 - 68 - 94 cm)",
    hint: "Phù hợp 53 – 58 kg · Cao 1m60 – 1m68",
  },
  {
    value: "Size L (92 - 72 - 98 cm)",
    label: "Size L (92 - 72 - 98 cm)",
    hint: "Phù hợp 59 – 65 kg · Cao 1m65 – 1m74",
  },
];

type AccountTab = "orders" | "profile" | "addresses" | "wishlist";
type OrderFilter = "all" | "active" | "completed";

interface AddressEntry {
  id: string;
  label: string;
  badge?: string;
  isDefault: boolean;
  recipient: string;
  detail: string;
}

const DEFAULT_ADDRESSES: AddressEntry[] = [
  {
    id: "addr-1",
    label: "Địa chỉ mặc định",
    badge: "Atelier Q.1",
    isDefault: true,
    recipient: "Nguyễn Minh Châu · 090 842 1956",
    detail: "42 Đồng Khởi, Tòa nhà Atelier, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh",
  },
  {
    id: "addr-2",
    label: "Địa chỉ phụ",
    isDefault: false,
    recipient: "Nguyễn Minh Châu · 090 842 1956",
    detail: "18 Lý Thái Tổ, Phường Tràng Tiền, Quận Hoàn Kiếm, Hà Nội",
  },
];

function AccountWorkspace({ initialTab }: { initialTab: AccountTab }) {
  const router = useRouter();
  const { user, wishlist, toggleWishlist, logoutUser, showToast } = useStore();

  const [activeTab, setActiveTab] = useState<AccountTab>(initialTab);
  const [orderFilter, setOrderFilter] = useState<OrderFilter>("all");

  const [profileName, setProfileName] = useState(user?.name || "Nguyễn Minh Châu");
  const [profilePhone, setProfilePhone] = useState("090 842 1956");
  const [profileEmail, setProfileEmail] = useState(user?.email || "minhchau.nguyen@aurelle.vn");
  const [profileSize, setProfileSize] = useState("Size S (84 - 64 - 90 cm)");

  const [addresses, setAddresses] = useState<AddressEntry[]>(DEFAULT_ADDRESSES);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddrRecipient, setNewAddrRecipient] = useState("Nguyễn Minh Châu · 090 842 1956");
  const [newAddrDetail, setNewAddrDetail] = useState("");

  const handleLogout = () => {
    logoutUser();
    showToast("Đã đăng xuất tài khoản thành viên.");
    router.push("/login");
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Đã cập nhật thông tin cá nhân & số đo Atelier.");
  };

  const handleAddAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrDetail.trim()) return;
    setAddresses((prev) => [
      ...prev,
      {
        id: `addr-${Date.now()}`,
        label: "Địa chỉ mới",
        isDefault: false,
        recipient: newAddrRecipient,
        detail: newAddrDetail.trim(),
      },
    ]);
    setNewAddrDetail("");
    setShowAddAddress(false);
    showToast("Đã lưu địa chỉ giao nhận mới vào Sổ Địa Chỉ.");
  };

  const orders = [
    {
      id: "#AUR-2026-8492",
      state: "active" as const,
      badge: "Đang đóng gói tại Atelier",
      badgeStyle: "bg-primary-container text-on-primary-container",
      date: "12/12/2026 · 20:32",
      total: "9.050.000₫",
      items: [
        {
          img: EDITORIAL_IMAGES["Blazer Lanh Trắng Ngà"],
          name: "Blazer Lanh Trắng Ngà",
          meta: "Trắng Ngà · Size S · SL: 1",
        },
        {
          img: EDITORIAL_IMAGES["Đầm Lụa Ngọc Bích"],
          name: "Đầm Lụa Ngọc Bích",
          meta: "Xanh Ngọc Bích · Size M · SL: 1",
        },
      ],
      primaryLink: { href: "/order-tracking", label: "THEO DÕI ĐƠN HÀNG" },
      secondaryLink: { href: "/confirmation", label: "HÓA ĐƠN" },
    },
    {
      id: "#AUR-2026-7910",
      state: "active" as const,
      badge: "Đang giao hàng",
      badgeStyle: "bg-soft-cream text-deep-charcoal border border-outline",
      date: "10/12/2026 · 14:15",
      total: "6.900.000₫",
      items: [
        {
          img: EDITORIAL_IMAGES["Áo Khoác Dạ Dáng Suông Signature"],
          name: "Áo Khoác Dáng Suông Merino",
          meta: "Nâu Camel · Size S · SL: 1",
        },
      ],
      primaryLink: { href: "/order-tracking", label: "THEO DÕI VẬN ĐƠN" },
    },
    {
      id: "#AUR-2026-6204",
      state: "completed" as const,
      badge: "Đã giao thành công",
      badgeStyle: "bg-surface-container text-on-surface-muted",
      date: "18/11/2026 · 09:40",
      total: "4.750.000₫",
      items: [
        {
          img: EDITORIAL_IMAGES["Quần Âu Xếp Ly"],
          name: "Quần Âu Xếp Ly Ống Rộng",
          meta: "Đen Tuyền · Size S · SL: 1",
        },
        {
          img: EDITORIAL_IMAGES["Áo Sơ Mi Poplin Hữu Cơ"],
          name: "Áo Sơ Mi Lụa Tơ Tằm",
          meta: "Trắng Ngà · Size S · SL: 1",
        },
      ],
      rebuyLink: { href: "/products/pleated-wide-trouser", label: "MUA LẠI THIẾT KẾ" },
    },
  ];

  const filteredOrders = orders.filter((o) => orderFilter === "all" || o.state === orderFilter);

  const initials = profileName
    .split(" ")
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background overflow-x-clip">
      <SiteHeader />

      <main id="top" className="flex-1 pt-16 sm:pt-20">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-6 sm:py-gutter-xl lg:py-section-sm space-y-6 sm:space-y-gutter-xl">
          {/* Member Identity Header Card */}
          <section className="bg-soft-cream border border-outline rounded-sm p-4 sm:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-gutter-lg">
            <div className="flex items-center gap-3.5 sm:gap-gutter-lg">
              <div className="w-13 h-13 sm:w-16 sm:h-16 rounded-full bg-primary text-on-primary flex items-center justify-center font-display text-[20px] sm:text-headline-md shrink-0">
                {initials || "MC"}
              </div>
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                  <h1 className="font-display text-[20px] sm:text-headline-md text-deep-charcoal uppercase">
                    {profileName.toUpperCase()}
                  </h1>
                  <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-primary-container text-on-primary-container font-label text-[10px] sm:text-label-sm uppercase tracking-widest">
                    {user?.tier || "AURELLE PRIVÉ"} · HẠNG VÀNG
                  </span>
                </div>
                <p className="font-body text-[12px] sm:text-body-sm text-on-surface-muted tabular-nums break-all">
                  {profileEmail} &nbsp;·&nbsp; {profilePhone}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-surface border border-outline rounded-xs px-4 py-2.5 text-right">
                <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted block">
                  Chi tiêu tích lũy
                </span>
                <span className="font-headline text-headline-sm text-deep-charcoal tabular-nums">
                  20.700.000₫
                </span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-3 border border-deep-charcoal text-deep-charcoal rounded-xs font-label text-label-md uppercase tracking-widest hover:bg-surface transition-colors whitespace-nowrap"
              >
                ĐĂNG XUẤT
              </button>
            </div>
          </section>

          {/* 12-Col Account Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left 3 Columns: Account Navigation */}
            <aside
              role="tablist"
              aria-label="Điều hướng tài khoản"
              className="lg:col-span-3 bg-surface border border-outline rounded-sm p-gutter-md space-y-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "orders"}
                onClick={() => setActiveTab("orders")}
                className={cn(
                  "w-full flex items-center justify-between px-4 py-3 rounded-xs font-label text-label-md uppercase tracking-widest transition-colors cursor-pointer",
                  activeTab === "orders"
                    ? "bg-primary text-on-primary"
                    : "text-deep-charcoal hover:bg-soft-cream"
                )}
              >
                <span className="inline-flex items-center gap-2.5">
                  <ReceiptText className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Lịch Sử Mua Sắm</span>
                </span>
                <span className="tabular-nums">{orders.length}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "profile"}
                onClick={() => setActiveTab("profile")}
                className={cn(
                  "w-full flex items-center justify-between px-4 py-3 rounded-xs font-label text-label-md uppercase tracking-widest transition-colors cursor-pointer",
                  activeTab === "profile"
                    ? "bg-primary text-on-primary"
                    : "text-deep-charcoal hover:bg-soft-cream"
                )}
              >
                <span className="inline-flex items-center gap-2.5">
                  <User className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Thông Tin Cá Nhân</span>
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "addresses"}
                onClick={() => setActiveTab("addresses")}
                className={cn(
                  "w-full flex items-center justify-between px-4 py-3 rounded-xs font-label text-label-md uppercase tracking-widest transition-colors cursor-pointer",
                  activeTab === "addresses"
                    ? "bg-primary text-on-primary"
                    : "text-deep-charcoal hover:bg-soft-cream"
                )}
              >
                <span className="inline-flex items-center gap-2.5">
                  <MapPin className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Sổ Địa Chỉ</span>
                </span>
                <span
                  className={cn(
                    "tabular-nums",
                    activeTab === "addresses" ? "text-on-primary" : "text-on-surface-muted"
                  )}
                >
                  {addresses.length}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "wishlist"}
                onClick={() => setActiveTab("wishlist")}
                className={cn(
                  "w-full flex items-center justify-between px-4 py-3 rounded-xs font-label text-label-md uppercase tracking-widest transition-colors cursor-pointer",
                  activeTab === "wishlist"
                    ? "bg-primary text-on-primary"
                    : "text-deep-charcoal hover:bg-soft-cream"
                )}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Heart className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Thiết Kế Yêu Thích</span>
                </span>
                <span
                  className={cn(
                    "tabular-nums",
                    activeTab === "wishlist" ? "text-on-primary" : "text-on-surface-muted"
                  )}
                >
                  {wishlist.length}
                </span>
              </button>
            </aside>

            {/* Right 9 Columns: Tab Panels */}
            <div className="lg:col-span-9 space-y-gutter-xl">
              {/* PANEL 1: LỊCH SỬ MUA SẮM */}
              {activeTab === "orders" && (
                <section className="space-y-gutter-lg">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-gutter-md border-b border-outline">
                    <div>
                      <h2 className="font-headline text-headline-md text-deep-charcoal uppercase">
                        Lịch Sử Mua Sắm
                      </h2>
                      <p className="font-body text-body-sm text-on-surface-muted">
                        Theo dõi trạng thái xử lý và xem lại các thiết kế bạn đã đặt tại AURELLE.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Lọc đơn hàng">
                      {(
                        [
                          { id: "all", label: "Tất cả (3)" },
                          { id: "active", label: "Đang xử lý (2)" },
                          { id: "completed", label: "Đã giao (1)" },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={orderFilter === tab.id}
                          onClick={() => setOrderFilter(tab.id)}
                          className={cn(
                            "px-3.5 py-1.5 rounded-full font-label text-label-sm uppercase tracking-widest transition-colors cursor-pointer",
                            orderFilter === tab.id
                              ? "bg-primary text-on-primary"
                              : "border border-outline bg-surface text-deep-charcoal hover:border-primary"
                          )}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {filteredOrders.map((order) => (
                    <article
                      key={order.id}
                      className="bg-surface border border-outline rounded-sm p-4 sm:p-gutter-xl space-y-4 sm:space-y-gutter-lg"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 pb-3 sm:pb-gutter-md border-b border-outline">
                        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                          <span className="font-headline text-headline-sm text-deep-charcoal tabular-nums">
                            {order.id}
                          </span>
                          <span
                            className={cn(
                              "px-2.5 sm:px-3 py-1 rounded-full font-label text-[10px] sm:text-label-sm uppercase tracking-widest",
                              order.badgeStyle
                            )}
                          >
                            {order.badge}
                          </span>
                        </div>
                        <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
                          {order.date}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-gutter-lg items-center">
                        <div className="md:col-span-8 space-y-3">
                          {order.items.map((item) => (
                            <div key={item.name} className="flex items-center gap-3.5 sm:gap-4">
                              <div className="relative w-14 aspect-[3/4] rounded-xs overflow-hidden bg-surface-container shrink-0">
                                <EditorialImage
                                  src={item.img}
                                  alt={item.name}
                                  fill
                                  sizes="56px"
                                  className="object-cover"
                                />
                              </div>
                              <div>
                                <p className="font-body text-body-md font-medium text-deep-charcoal">
                                  {item.name}
                                </p>
                                <p className="font-body text-body-sm text-on-surface-muted">{item.meta}</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="md:col-span-4 flex flex-col sm:items-end justify-between gap-3">
                          <div className="sm:text-right">
                            <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-muted block">
                              Tổng thanh toán
                            </span>
                            <span className="font-headline text-headline-md text-deep-charcoal tabular-nums">
                              {order.total}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {order.primaryLink && (
                              <Link
                                href={order.primaryLink.href}
                                className="px-4 py-2.5 bg-primary text-on-primary rounded-xs font-label text-label-sm uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                              >
                                {order.primaryLink.label}
                              </Link>
                            )}
                            {order.secondaryLink && (
                              <Link
                                href={order.secondaryLink.href}
                                className="px-4 py-2.5 border border-deep-charcoal text-deep-charcoal rounded-xs font-label text-label-sm uppercase tracking-widest hover:bg-soft-cream transition-colors"
                              >
                                {order.secondaryLink.label}
                              </Link>
                            )}
                            {order.rebuyLink && (
                              <Link
                                href={order.rebuyLink.href}
                                className="px-4 py-2.5 border border-deep-charcoal text-deep-charcoal rounded-xs font-label text-label-sm uppercase tracking-widest hover:bg-soft-cream transition-colors"
                              >
                                {order.rebuyLink.label}
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </section>
              )}

              {/* PANEL 2: THÔNG TIN CÁ NHÂN */}
              {activeTab === "profile" && (
                <section className="bg-surface border border-outline rounded-sm p-gutter-xl space-y-gutter-lg">
                  <div className="pb-gutter-md border-b border-outline">
                    <h2 className="font-headline text-headline-md text-deep-charcoal uppercase">
                      Thông Tin Cá Nhân &amp; Số Đo
                    </h2>
                    <p className="font-body text-body-sm text-on-surface-muted mt-1">
                      Cập nhật thông tin liên hệ và kích cỡ ưu tiên để Atelier tư vấn chính xác hơn.
                    </p>
                  </div>

                  <form onSubmit={handleProfileSave} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="prof-name"
                        className="block font-label text-label-sm uppercase tracking-widest text-deep-charcoal"
                      >
                        Họ Và Tên
                      </label>
                      <input
                        id="prof-name"
                        type="text"
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-warm-ivory border border-outline rounded-xs font-body text-body-md text-deep-charcoal"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="prof-phone"
                        className="block font-label text-label-sm uppercase tracking-widest text-deep-charcoal"
                      >
                        Số Điện Thoại
                      </label>
                      <input
                        id="prof-phone"
                        type="tel"
                        value={profilePhone}
                        onChange={(e) => setProfilePhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-warm-ivory border border-outline rounded-xs font-body text-body-md text-deep-charcoal tabular-nums"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="prof-email"
                        className="block font-label text-label-sm uppercase tracking-widest text-deep-charcoal"
                      >
                        Email
                      </label>
                      <input
                        id="prof-email"
                        type="email"
                        value={profileEmail}
                        onChange={(e) => setProfileEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-warm-ivory border border-outline rounded-xs font-body text-body-md text-deep-charcoal"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="prof-size"
                        className="block font-label text-label-sm uppercase tracking-widest text-deep-charcoal"
                      >
                        Size Ưu Tiên Tại Atelier
                      </label>
                      <LuxurySelect
                        id="prof-size"
                        ariaLabel="Size Ưu Tiên Tại Atelier"
                        value={profileSize}
                        onChange={setProfileSize}
                        options={ATELIER_SIZE_OPTIONS}
                        variant="form"
                      />
                    </div>
                    <div className="sm:col-span-2 pt-2">
                      <button
                        type="submit"
                        className="px-6 py-3 bg-primary text-on-primary rounded-xs font-label text-label-lg uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                      >
                        LƯU THAY ĐỔI
                      </button>
                    </div>
                  </form>
                </section>
              )}

              {/* PANEL 3: SỔ ĐỊA CHỈ */}
              {activeTab === "addresses" && (
                <section className="space-y-gutter-lg">
                  <div className="flex items-center justify-between pb-gutter-md border-b border-outline">
                    <h2 className="font-headline text-headline-md text-deep-charcoal uppercase">Sổ Địa Chỉ</h2>
                    <button
                      type="button"
                      onClick={() => setShowAddAddress((v) => !v)}
                      className="px-4 py-2.5 bg-primary text-on-primary rounded-xs font-label text-label-sm uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                    >
                      {showAddAddress ? "ĐÓNG BIỂU MẪU" : "+ THÊM ĐỊA CHỈ MỚI"}
                    </button>
                  </div>

                  {showAddAddress && (
                    <form
                      onSubmit={handleAddAddressSubmit}
                      className="bg-soft-cream border border-outline rounded-sm p-gutter-lg space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block font-label text-label-sm uppercase tracking-widest text-deep-charcoal">
                            Người nhận &amp; SĐT
                          </label>
                          <input
                            type="text"
                            required
                            value={newAddrRecipient}
                            onChange={(e) => setNewAddrRecipient(e.target.value)}
                            className="w-full px-3.5 py-2.5 bg-surface border border-outline rounded-xs font-body text-body-md text-deep-charcoal"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="block font-label text-label-sm uppercase tracking-widest text-deep-charcoal">
                            Địa chỉ chi tiết
                          </label>
                          <input
                            type="text"
                            required
                            value={newAddrDetail}
                            onChange={(e) => setNewAddrDetail(e.target.value)}
                            placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/TP"
                            className="w-full px-3.5 py-2.5 bg-surface border border-outline rounded-xs font-body text-body-md text-deep-charcoal"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-primary text-on-primary rounded-xs font-label text-label-sm uppercase tracking-widest"
                      >
                        LƯU ĐỊA CHỈ
                      </button>
                    </form>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                    {addresses.map((addr) => (
                      <div
                        key={addr.id}
                        className={cn(
                          "bg-surface border rounded-sm p-gutter-xl space-y-2",
                          addr.isDefault ? "border-primary" : "border-outline"
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={cn(
                              "font-label text-label-sm uppercase tracking-widest",
                              addr.isDefault ? "text-primary" : "text-on-surface-muted"
                            )}
                          >
                            {addr.label}
                          </span>
                          {addr.badge && (
                            <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm uppercase tracking-widest">
                              {addr.badge}
                            </span>
                          )}
                        </div>
                        <p className="font-body text-body-md font-semibold text-deep-charcoal">
                          {addr.recipient}
                        </p>
                        <p className="font-body text-body-sm text-on-surface-muted leading-relaxed">
                          {addr.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* PANEL 4: THIẾT KẾ YÊU THÍCH */}
              {activeTab === "wishlist" && (
                <section className="space-y-gutter-lg">
                  <div className="pb-gutter-md border-b border-outline flex items-center justify-between">
                    <h2 className="font-headline text-headline-md text-deep-charcoal uppercase">
                      Thiết Kế Yêu Thích
                    </h2>
                    <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {wishlist.length} Thiết Kế
                    </span>
                  </div>

                  {wishlist.length === 0 ? (
                    <div className="bg-surface border border-outline rounded-sm p-gutter-xl text-center space-y-4">
                      <p className="font-body text-body-md text-on-surface-muted">
                        Danh sách yêu thích của bạn hiện đang trống.
                      </p>
                      <Link
                        href="/catalog"
                        className="inline-block px-6 py-3 bg-primary text-on-primary rounded-xs font-label text-label-md uppercase tracking-widest"
                      >
                        KHÁM PHÁ BỘ SƯU TẬP
                      </Link>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                      {wishlist.map((item) => (
                        <div
                          key={item.name}
                          className="bg-surface border border-outline rounded-sm p-4 sm:p-gutter-lg flex items-center gap-4"
                        >
                          <div className="relative w-20 aspect-[3/4] rounded-xs overflow-hidden bg-surface-container shrink-0">
                            <EditorialImage
                              src={item.img}
                              alt={item.name}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0 space-y-1.5">
                            <h3 className="font-body text-body-md font-medium text-deep-charcoal truncate">
                              {item.name}
                            </h3>
                            <p className="font-body text-body-sm text-on-surface-muted tabular-nums">
                              {formatVND(item.price)}
                            </p>
                            <div className="flex items-center justify-between pt-1">
                              <Link
                                href={item.slug ? `/products/${item.slug}` : "/catalog"}
                                className="inline-block font-label text-label-sm uppercase tracking-widest text-primary underline underline-offset-4"
                              >
                                XEM CHI TIẾT →
                              </Link>
                              <button
                                type="button"
                                onClick={() => {
                                  toggleWishlist(item);
                                  showToast(`Đã xóa "${item.name}" khỏi danh sách yêu thích.`);
                                }}
                                aria-label={`Xóa ${item.name}`}
                                className="text-on-surface-muted hover:text-error transition-colors"
                              >
                                <Trash2 className="w-4 h-4" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

function AccountPageInner() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const initialTab: AccountTab =
    tabParam === "profile" || tabParam === "addresses" || tabParam === "wishlist"
      ? tabParam
      : "orders";
  return <AccountWorkspace key={initialTab} initialTab={initialTab} />;
}

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-warm-ivory flex items-center justify-center font-body text-body-md text-on-surface-muted">
          Đang tải tài khoản...
        </div>
      }
    >
      <AccountPageInner />
    </Suspense>
  );
}
