"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { type QuickViewPayload, useStore } from "@/components/StoreProvider";
import { cn } from "@/lib/utils";

function QuickViewContent({
  item,
  onClose,
  onAdd,
}: {
  item: QuickViewPayload;
  onClose: () => void;
  onAdd: (size: string) => void;
}) {
  const [selectedSize, setSelectedSize] = useState(item.sizes?.[0] || "S");

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.25 }}
      onClick={(e) => e.stopPropagation()}
      className="bg-surface border border-outline rounded-md max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-2xl relative"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Đóng xem nhanh"
        className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-warm-ivory/90 text-deep-charcoal flex items-center justify-center hover:bg-deep-charcoal hover:text-surface transition-colors"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="relative aspect-[3/4] bg-surface-container">
        <Image
          src={item.img}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, 384px"
          referrerPolicy="no-referrer"
          className="object-cover"
        />
      </div>

      <div className="p-6 md:p-8 flex flex-col justify-between">
        <div className="space-y-4">
          <span className="font-label text-label-md uppercase tracking-widest text-primary block">
            {item.material || "AURELLE ATELIER"}
          </span>
          <h3 id="qv-title" className="font-headline text-headline-md text-deep-charcoal">
            {item.name}
          </h3>
          <p className="font-body text-title-md font-medium text-deep-charcoal tabular-nums">
            {item.priceText}
          </p>
          <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
            {item.desc}
          </p>

          <div className="pt-2">
            <span className="font-label text-label-md uppercase tracking-widest text-deep-charcoal block mb-2">
              Kích Cỡ
            </span>
            <div className="flex flex-wrap gap-2">
              {(item.sizes || ["S", "M", "L", "XL"]).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={cn(
                    "min-w-10 h-10 px-3 rounded-xs border font-label text-label-md uppercase transition-colors",
                    selectedSize === sz
                      ? "border-primary bg-primary text-on-primary"
                      : "border-outline text-deep-charcoal hover:border-deep-charcoal"
                  )}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 space-y-3">
          <button
            type="button"
            onClick={() => onAdd(selectedSize)}
            className="w-full py-3.5 bg-primary text-on-primary font-label text-label-lg uppercase tracking-widest rounded-xs hover:bg-on-primary-container transition-colors"
          >
            THÊM VÀO GIỎ HÀNG
          </button>
          {item.slug && (
            <Link
              href={`/products/${item.slug}`}
              onClick={onClose}
              className="block w-full py-3 border border-deep-charcoal text-deep-charcoal text-center font-label text-label-md uppercase tracking-widest rounded-xs hover:bg-deep-charcoal hover:text-surface transition-colors"
            >
              XEM CHI TIẾT THIẾT KẾ
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function QuickViewModal() {
  const { quickViewItem, closeQuickView, addToCart, showToast } = useStore();

  return (
    <AnimatePresence>
      {quickViewItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[65] bg-deep-charcoal/50 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qv-title"
          onClick={closeQuickView}
        >
          <QuickViewContent
            key={quickViewItem.slug || quickViewItem.name}
            item={quickViewItem}
            onClose={closeQuickView}
            onAdd={(selectedSize) => {
              addToCart({
                slug: quickViewItem.slug,
                name: quickViewItem.name,
                price: quickViewItem.price,
                img: quickViewItem.img,
                meta: `Size ${selectedSize}`,
              });
              showToast(`Đã thêm ${quickViewItem.name} (Size ${selectedSize}) vào giỏ hàng.`);
              closeQuickView();
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
