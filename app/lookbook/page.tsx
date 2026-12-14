"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag, X } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useStore } from "@/components/StoreProvider";
import { EDITORIAL_IMAGES, LOOK_LIST, type LookEntry } from "@/data/editorial";
import { cn, formatVND } from "@/lib/utils";

const OCCASION_GROUPS = [
  {
    id: "look-office",
    eyebrow: "01 · CÔNG SỞ",
    title: "CÔNG SỞ KIẾN TRÚC",
    banner: EDITORIAL_IMAGES["Trang bị trang phục phong cách Công Sở AURELLE"],
    prefix: "look-office-",
  },
  {
    id: "look-evening",
    eyebrow: "02 · DẠ TIỆC",
    title: "DẠ TIỆC TỐI GIẢN",
    banner: EDITORIAL_IMAGES["Trang bị trang phục phong cách Dạ Tiệc AURELLE"],
    prefix: "look-evening-",
  },
  {
    id: "look-street",
    eyebrow: "03 · DẠO PHỐ",
    title: "DẠO PHỐ ĐƯƠNG ĐẠI",
    banner: EDITORIAL_IMAGES["Trang bị trang phục phong cách Dạo Phố AURELLE"],
    prefix: "look-street-",
  },
  {
    id: "look-gathering",
    eyebrow: "04 · CUỐI TUẦN",
    title: "HỌP MẶT & CUỐI TUẦN",
    banner: EDITORIAL_IMAGES["Trang bị trang phục phong cách Họp Mặt Cuối Tuần AURELLE"],
    prefix: "look-gathering-",
  },
];

export default function LookbookPage() {
  const { addToCart, showToast } = useStore();
  const [activeLook, setActiveLook] = useState<LookEntry | null>(null);
  const [filterPrefix, setFilterPrefix] = useState<string>("all");

  const visibleGroups =
    filterPrefix === "all"
      ? OCCASION_GROUPS
      : OCCASION_GROUPS.filter((g) => g.prefix === filterPrefix);

  return (
    <div className="min-h-screen flex flex-col bg-warm-ivory">
      <SiteHeader />

      <main className="flex-1 pt-20">
        {/* Page Header */}
        <section className="border-b border-outline bg-soft-cream/70">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-gutter-xl">
            <span className="font-label text-label-md uppercase tracking-widest text-primary block mb-2">
              AURELLE LOOKBOOK 2026
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-charcoal uppercase">
              GỢI Ý PHỐI ĐỒ
            </h1>
            <p className="font-body text-body-md text-on-surface-muted mt-2 max-w-2xl">
              Khám phá các bản phối trang phục theo từng dịp — chọn bất kỳ bộ phối nào để xem chi tiết từng thiết kế và thêm trọn bộ vào giỏ hàng.
            </p>
            <div className="flex flex-wrap gap-2 mt-6" role="tablist" aria-label="Lọc dịp phối đồ">
              {[
                { key: "all", label: "Tất Cả Dịp" },
                { key: "look-office-", label: "Công Sở" },
                { key: "look-evening-", label: "Dạ Tiệc" },
                { key: "look-street-", label: "Dạo Phố" },
                { key: "look-gathering-", label: "Cuối Tuần" },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={filterPrefix === t.key}
                  onClick={() => setFilterPrefix(t.key)}
                  className={cn(
                    "px-4 py-2 rounded-xs font-label text-label-md uppercase tracking-widest border transition-colors cursor-pointer",
                    filterPrefix === t.key
                      ? "bg-primary text-on-primary border-primary"
                      : "bg-surface text-deep-charcoal border-outline hover:border-deep-charcoal"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Occasion Groups */}
        {visibleGroups.map((group) => {
          const looks = LOOK_LIST.filter((l) => l.id.startsWith(group.prefix));
          return (
            <section
              key={group.id}
              id={group.id}
              className="py-section-sm lg:py-section-lg border-b border-outline"
            >
              <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin space-y-gutter-xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
                  <div className="lg:col-span-5">
                    <span className="font-label text-label-md uppercase tracking-widest text-primary block mb-2">
                      {group.eyebrow}
                    </span>
                    <h2 className="font-headline text-headline-lg text-deep-charcoal uppercase">
                      {group.title}
                    </h2>
                  </div>
                  <div className="lg:col-span-7 relative aspect-[21/7] rounded-xs overflow-hidden bg-surface-container">
                    <Image
                      src={group.banner}
                      alt={group.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
                  {looks.map((look) => {
                    const total = look.items.reduce((s, i) => s + i.price, 0);
                    return (
                      <article
                        key={look.id}
                        className="group bg-surface border border-outline rounded-xs overflow-hidden flex flex-col cursor-pointer"
                        onClick={() => setActiveLook(look)}
                      >
                        <div className="relative aspect-[3/4] bg-surface-container overflow-hidden">
                          <Image
                            src={look.img}
                            alt={look.title}
                            fill
                            sizes="(max-width: 640px) 100vw, 25vw"
                            referrerPolicy="no-referrer"
                            className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                          />
                          <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-state-change">
                            <span className="block w-full bg-surface/95 text-deep-charcoal text-center py-2.5 rounded-xs font-label text-label-md uppercase tracking-widest">
                              MUA BỘ PHỐI ({look.items.length} MÓN)
                            </span>
                          </div>
                        </div>
                        <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                          <div>
                            <span className="font-label text-[10px] uppercase tracking-widest text-primary block">
                              {look.occasion}
                            </span>
                            <h3 className="font-headline text-headline-sm text-deep-charcoal mt-0.5">
                              {look.title}
                            </h3>
                            <p className="font-body text-body-sm text-on-surface-muted mt-1 line-clamp-2">
                              {look.desc}
                            </p>
                          </div>
                          <div className="pt-2 border-t border-outline flex items-center justify-between">
                            <span className="font-body text-body-md font-semibold text-primary tabular-nums">
                              {formatVND(total)}
                            </span>
                            <span className="font-label text-[11px] uppercase tracking-widest text-deep-charcoal">
                              Chi tiết →
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </main>

      <SiteFooter />

      {/* Slide-over Shop The Look Drawer */}
      <AnimatePresence>
        {activeLook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-deep-charcoal/50 backdrop-blur-sm flex justify-end"
            onClick={() => setActiveLook(null)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-warm-ivory h-full flex flex-col border-l border-outline shadow-2xl"
            >
              <div className="px-6 py-5 border-b border-outline flex items-center justify-between bg-surface">
                <div>
                  <span className="font-label text-[10px] uppercase tracking-widest text-primary block">
                    {activeLook.occasion}
                  </span>
                  <h3 className="font-headline text-headline-sm text-deep-charcoal">
                    {activeLook.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveLook(null)}
                  aria-label="Đóng"
                  className="w-9 h-9 rounded-full border border-outline flex items-center justify-center text-deep-charcoal hover:bg-soft-cream"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-5">
                <div className="relative aspect-[4/3] rounded-xs overflow-hidden bg-surface-container">
                  <Image
                    src={activeLook.img}
                    alt={activeLook.title}
                    fill
                    sizes="400px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
                <p className="font-body text-body-md text-on-surface-muted">{activeLook.desc}</p>

                <div className="space-y-3">
                  <p className="font-label text-label-md uppercase tracking-widest text-deep-charcoal">
                    Các Thiết Kế Trong Bộ Phối ({activeLook.items.length})
                  </p>
                  {activeLook.items.map((item) => (
                    <div
                      key={item.name}
                      className="p-3 bg-surface border border-outline rounded-xs flex items-center gap-3"
                    >
                      <div className="relative w-16 h-20 rounded-xs overflow-hidden bg-surface-container shrink-0">
                        <Image
                          src={item.img}
                          alt={item.name}
                          fill
                          sizes="64px"
                          referrerPolicy="no-referrer"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={item.slug ? `/products/${item.slug}` : "/catalog"}
                          className="font-body text-body-sm font-medium text-deep-charcoal hover:text-primary block truncate"
                        >
                          {item.name}
                        </Link>
                        <p className="font-body text-[12px] text-on-surface-muted">{item.mat}</p>
                        <p className="font-body text-body-sm font-semibold text-primary tabular-nums mt-0.5">
                          {formatVND(item.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart({
                            slug: item.slug,
                            name: item.name,
                            price: item.price,
                            img: item.img,
                            meta: "Size S",
                          });
                          showToast(`Đã thêm ${item.name} vào giỏ hàng.`);
                        }}
                        className="px-3 py-1.5 border border-primary text-primary rounded-xs font-label text-[10px] uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors"
                      >
                        THÊM
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 border-t border-outline bg-surface space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-on-surface-muted">Tổng bộ phối</span>
                  <span className="font-body text-title-md font-semibold text-deep-charcoal tabular-nums">
                    {formatVND(activeLook.items.reduce((s, i) => s + i.price, 0))}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    activeLook.items.forEach((item) =>
                      addToCart({
                        slug: item.slug,
                        name: item.name,
                        price: item.price,
                        img: item.img,
                        meta: "Size S",
                      })
                    );
                    showToast(`Đã thêm trọn bộ ${activeLook.title} vào giỏ hàng.`);
                    setActiveLook(null);
                  }}
                  className="w-full py-3.5 bg-primary text-on-primary rounded-xs font-label text-label-lg uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-on-primary-container transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>MUA TRỌN BỘ</span>
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
