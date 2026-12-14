"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, Smartphone, Truck, UserCircle2 } from "lucide-react";
import EditorialImage from "@/components/EditorialImage";
import { useStore } from "@/components/StoreProvider";
import { EDITORIAL_IMAGES } from "@/data/editorial";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const { loginUser, showToast } = useStore();

  const [tab, setTab] = useState<"login" | "register">("login");
  const [showPw, setShowPw] = useState(false);

  const [loginEmail, setLoginEmail] = useState("minhchau.nguyen@aurelle.vn");
  const [loginPassword, setLoginPassword] = useState("Aurelle2026!");

  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginUser(loginEmail.trim() || "minhchau.nguyen@aurelle.vn", "Nguyễn Minh Châu");
    showToast("Đăng nhập thành công. Chào mừng trở lại AURELLE Privé.");
    router.push("/account");
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginUser(regEmail.trim() || "minhchau.nguyen@aurelle.vn", regName.trim() || "Thành viên AURELLE");
    showToast("Tạo tài khoản thành viên AURELLE Privé thành công.");
    router.push("/account");
  };

  const handleSocialLogin = (provider: string) => {
    loginUser("minhchau.nguyen@aurelle.vn", "Nguyễn Minh Châu");
    showToast(`Đã đăng nhập nhanh qua ${provider}.`);
    router.push("/account");
  };

  const editorialImg =
    EDITORIAL_IMAGES["Thiết kế áo khoác len, sơ mi lụa và hộp quà AURELLE"];

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background overflow-x-clip">
      {/* Focused Editorial Auth Header (Zero-clip mobile grid) */}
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

          <Link
            href="/order-tracking"
            className="justify-self-end inline-flex items-center gap-1 sm:gap-1.5 font-label text-[10px] sm:text-label-sm uppercase tracking-[0.06em] sm:tracking-widest text-on-surface-muted hover:text-primary transition-colors whitespace-nowrap"
          >
            <Truck className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Tra Cứu Đơn Hàng</span>
            <span className="sm:hidden">Đơn Hàng</span>
          </Link>
        </div>
      </header>

      {/* Main 12-Column Editorial Auth Split */}
      <main id="top" className="flex-1 py-6 sm:py-gutter-xl lg:py-section-sm">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-gutter-xl items-stretch">
            {/* Left 6 Columns: Editorial Brand Visual */}
            <section className="lg:col-span-6 relative rounded-sm overflow-hidden bg-soft-cream border border-outline min-h-[280px] sm:min-h-[360px] lg:min-h-[680px]">
              <EditorialImage
                src={editorialImg}
                alt="Thiết kế áo khoác len, sơ mi lụa và hộp quà AURELLE"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/90 via-deep-charcoal/25 to-transparent flex flex-col justify-end p-4 sm:p-gutter-xl">
                <div className="max-w-md space-y-1 sm:space-y-1.5">
                  <span className="font-label text-[10px] sm:text-label-md uppercase tracking-widest text-soft-cream block">
                    AURELLE PRIVÉ
                  </span>
                  <h2 className="font-display text-[20px] leading-[1.2] sm:text-headline-lg-mobile lg:text-headline-lg text-surface uppercase text-balance">
                    ĐẶC QUYỀN THÀNH VIÊN
                  </h2>
                  <p className="font-body text-[12px] sm:text-body-md text-soft-cream/95 line-clamp-2 sm:line-clamp-none">
                    Quản lý đơn hàng, số đo riêng và ưu đãi thành viên.
                  </p>
                </div>
              </div>
            </section>

            {/* Right 6 Columns: Auth Form Card */}
            <section className="lg:col-span-6 flex items-center justify-center">
              <div className="w-full max-w-lg bg-surface border border-outline rounded-sm p-5 sm:p-gutter-xl space-y-6 sm:space-y-gutter-xl">
                {/* Mode Tabs */}
                <div className="grid grid-cols-2 border-b border-outline" role="tablist" aria-label="Chế độ tài khoản">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === "login"}
                    onClick={() => setTab("login")}
                    className={cn(
                      "pb-3.5 font-label text-label-lg uppercase tracking-widest border-b-2 text-center transition-colors cursor-pointer",
                      tab === "login"
                        ? "text-primary border-primary"
                        : "text-on-surface-muted hover:text-deep-charcoal border-transparent"
                    )}
                  >
                    ĐĂNG NHẬP
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === "register"}
                    onClick={() => setTab("register")}
                    className={cn(
                      "pb-3.5 font-label text-label-lg uppercase tracking-widest border-b-2 text-center transition-colors cursor-pointer",
                      tab === "register"
                        ? "text-primary border-primary"
                        : "text-on-surface-muted hover:text-deep-charcoal border-transparent"
                    )}
                  >
                    TẠO TÀI KHOẢN
                  </button>
                </div>

                {/* Login Panel */}
                {tab === "login" ? (
                  <div className="space-y-gutter-lg">
                    <div className="space-y-1.5">
                      <h1 className="font-headline text-headline-md text-deep-charcoal uppercase">
                        Chào Mừng Trở Lại
                      </h1>
                      <p className="font-body text-body-sm text-on-surface-muted">
                        Đăng nhập bằng email thành viên để truy cập trang cá nhân và lịch sử đơn hàng của bạn.
                      </p>
                    </div>

                    <form onSubmit={handleLoginSubmit} className="space-y-gutter-md">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="login-email"
                          className="block font-label text-label-sm uppercase tracking-widest text-deep-charcoal"
                        >
                          Email Thành Viên
                        </label>
                        <input
                          id="login-email"
                          type="email"
                          required
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          placeholder="email@example.com"
                          className="w-full px-3.5 py-2.5 bg-warm-ivory border border-outline rounded-xs font-body text-body-md text-deep-charcoal"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor="login-password"
                            className="block font-label text-label-sm uppercase tracking-widest text-deep-charcoal"
                          >
                            Mật Khẩu
                          </label>
                          <button
                            type="button"
                            onClick={() =>
                              showToast(
                                `Liên kết đặt lại mật khẩu đã được gửi tới ${loginEmail || "minhchau.nguyen@aurelle.vn"}.`
                              )
                            }
                            className="font-body text-body-sm text-primary hover:underline"
                          >
                            Quên mật khẩu?
                          </button>
                        </div>
                        <div className="relative">
                          <input
                            id="login-password"
                            type={showPw ? "text" : "password"}
                            required
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            placeholder="Nhập mật khẩu"
                            className="w-full pl-3.5 pr-11 py-2.5 bg-warm-ivory border border-outline rounded-xs font-body text-body-md text-deep-charcoal"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPw((v) => !v)}
                            aria-label="Hiện hoặc ẩn mật khẩu"
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-muted hover:text-deep-charcoal"
                          >
                            {showPw ? (
                              <EyeOff className="w-[18px] h-[18px]" aria-hidden="true" />
                            ) : (
                              <Eye className="w-[18px] h-[18px]" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      </div>

                      <label className="inline-flex items-center gap-2.5 cursor-pointer font-body text-body-sm text-on-surface-muted">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="rounded-xs border-outline accent-primary"
                        />
                        <span>Ghi nhớ đăng nhập trên thiết bị này</span>
                      </label>

                      <button
                        type="submit"
                        className="w-full py-3.5 bg-primary text-on-primary rounded-xs font-label text-label-lg uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                      >
                        ĐĂNG NHẬP TÀI KHOẢN
                      </button>
                    </form>

                    <div className="relative flex items-center py-1">
                      <div className="flex-1 border-t border-outline" />
                      <span className="px-3 font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
                        Hoặc tiếp tục với
                      </span>
                      <div className="flex-1 border-t border-outline" />
                    </div>

                    <div className="grid grid-cols-2 gap-gutter-md">
                      <button
                        type="button"
                        onClick={() => handleSocialLogin("Google")}
                        className="py-2.5 px-4 border border-outline rounded-xs bg-warm-ivory hover:bg-soft-cream flex items-center justify-center gap-2 font-body text-body-sm font-medium text-deep-charcoal transition-colors"
                      >
                        <UserCircle2 className="w-[18px] h-[18px] text-primary" aria-hidden="true" />
                        <span>Google</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSocialLogin("Apple ID")}
                        className="py-2.5 px-4 border border-outline rounded-xs bg-warm-ivory hover:bg-soft-cream flex items-center justify-center gap-2 font-body text-body-sm font-medium text-deep-charcoal transition-colors"
                      >
                        <Smartphone className="w-[18px] h-[18px] text-deep-charcoal" aria-hidden="true" />
                        <span>Apple ID</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-gutter-lg">
                    <div className="space-y-1.5">
                      <h2 className="font-headline text-headline-md text-deep-charcoal uppercase">
                        Trở Thành Thành Viên
                      </h2>
                      <p className="font-body text-body-sm text-on-surface-muted">
                        Tạo tài khoản AURELLE để lưu giữ lịch sử đơn hàng và nhận ưu đãi chỉnh sửa số đo miễn
                        phí.
                      </p>
                    </div>

                    <form onSubmit={handleRegisterSubmit} className="space-y-gutter-md">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="reg-name"
                          className="block font-label text-label-sm uppercase tracking-widest text-deep-charcoal"
                        >
                          Họ Và Tên
                        </label>
                        <input
                          id="reg-name"
                          type="text"
                          required
                          value={regName}
                          onChange={(e) => setRegName(e.target.value)}
                          placeholder="Nguyễn Minh Châu"
                          className="w-full px-3.5 py-2.5 bg-warm-ivory border border-outline rounded-xs font-body text-body-md text-deep-charcoal"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="reg-email"
                            className="block font-label text-label-sm uppercase tracking-widest text-deep-charcoal"
                          >
                            Email
                          </label>
                          <input
                            id="reg-email"
                            type="email"
                            required
                            value={regEmail}
                            onChange={(e) => setRegEmail(e.target.value)}
                            placeholder="email@example.com"
                            className="w-full px-3.5 py-2.5 bg-warm-ivory border border-outline rounded-xs font-body text-body-md text-deep-charcoal"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label
                            htmlFor="reg-phone"
                            className="block font-label text-label-sm uppercase tracking-widest text-deep-charcoal"
                          >
                            Số Điện Thoại
                          </label>
                          <input
                            id="reg-phone"
                            type="tel"
                            required
                            value={regPhone}
                            onChange={(e) => setRegPhone(e.target.value)}
                            placeholder="090 842 1956"
                            className="w-full px-3.5 py-2.5 bg-warm-ivory border border-outline rounded-xs font-body text-body-md text-deep-charcoal tabular-nums"
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label
                          htmlFor="reg-password"
                          className="block font-label text-label-sm uppercase tracking-widest text-deep-charcoal"
                        >
                          Mật Khẩu
                        </label>
                        <input
                          id="reg-password"
                          type="password"
                          required
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          placeholder="Tối thiểu 8 ký tự"
                          className="w-full px-3.5 py-2.5 bg-warm-ivory border border-outline rounded-xs font-body text-body-md text-deep-charcoal"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full py-3.5 bg-primary text-on-primary rounded-xs font-label text-label-lg uppercase tracking-widest hover:bg-on-primary-container transition-colors"
                      >
                        TẠO TÀI KHOẢN THÀNH VIÊN
                      </button>
                    </form>
                  </div>
                )}

                {/* Guest Tracking Note */}
                <div className="pt-gutter-md border-t border-outline text-center font-body text-body-sm text-on-surface-muted">
                  <span>Chưa cần đăng nhập? </span>
                  <Link
                    href="/order-tracking"
                    className="font-medium text-primary underline underline-offset-4 hover:text-on-primary-container"
                  >
                    Tra cứu đơn hàng →
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Focused Auth Footer */}
      <footer className="bg-soft-cream text-deep-charcoal py-gutter-lg border-t border-outline">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-sm text-on-surface-muted">
          <p>© 2026 AURELLE VIETNAM. Bảo lưu mọi quyền.</p>
          <div className="flex items-center gap-gutter-lg">
            <Link href="/" className="hover:text-primary transition-colors">
              Trang Chủ
            </Link>
            <Link href="/catalog" className="hover:text-primary transition-colors">
              Danh Mục
            </Link>
            <Link href="/order-tracking" className="hover:text-primary transition-colors">
              Theo Dõi Đơn
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
