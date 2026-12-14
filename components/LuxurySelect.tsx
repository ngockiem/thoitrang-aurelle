"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LuxurySelectOption {
  value: string;
  label: string;
  hint?: string;
}

interface LuxurySelectProps {
  id?: string;
  ariaLabel?: string;
  value: string;
  onChange: (value: string) => void;
  options: LuxurySelectOption[];
  placeholder?: string;
  className?: string;
  buttonClassName?: string;
  menuAlign?: "left" | "right";
  menuMinWidthClass?: string;
  variant?: "editorial" | "form";
}

export default function LuxurySelect({
  id,
  ariaLabel,
  value,
  onChange,
  options,
  placeholder = "Chọn một tùy chọn",
  className,
  buttonClassName,
  menuAlign = "left",
  menuMinWidthClass = "min-w-full",
  variant = "form",
}: LuxurySelectProps) {
  const [open, setOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState<number>(() =>
    Math.max(
      0,
      options.findIndex((o) => o.value === value)
    )
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const selectedOption = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const handleToggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        const idx = options.findIndex((o) => o.value === value);
        setHighlightedIdx(idx >= 0 ? idx : 0);
      }
      return next;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        const idx = options.findIndex((o) => o.value === value);
        setHighlightedIdx(idx >= 0 ? idx : 0);
        setOpen(true);
      } else {
        setHighlightedIdx((prev) => (prev + 1) % options.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        const idx = options.findIndex((o) => o.value === value);
        setHighlightedIdx(idx >= 0 ? idx : 0);
        setOpen(true);
      } else {
        setHighlightedIdx((prev) => (prev - 1 + options.length) % options.length);
      }
    } else if (e.key === "Home" && open) {
      e.preventDefault();
      setHighlightedIdx(0);
    } else if (e.key === "End" && open) {
      e.preventDefault();
      setHighlightedIdx(options.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      if (open) {
        e.preventDefault();
        const opt = options[highlightedIdx];
        if (opt) {
          onChange(opt.value);
          setOpen(false);
        }
      }
    }
  };

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={cn(
          "w-full flex items-center justify-between gap-3 text-left transition-all duration-200 border rounded-xs cursor-pointer focus:outline-none",
          variant === "editorial"
            ? "px-3.5 py-2 bg-surface border-outline font-label text-label-md uppercase tracking-wider text-deep-charcoal hover:border-deep-charcoal"
            : "px-3.5 py-2.5 bg-warm-ivory border-outline font-body text-body-md text-deep-charcoal hover:border-muted-brown",
          open && "border-primary ring-2 ring-primary/15",
          buttonClassName
        )}
      >
        <span className="truncate">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-on-surface-muted shrink-0 transition-transform duration-200",
            open && "rotate-180 text-primary"
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listboxId}
            role="listbox"
            aria-label={ariaLabel}
            initial={{ opacity: 0, y: -6, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.985 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "absolute top-full mt-1.5 z-50 bg-surface border border-outline rounded-sm shadow-[0_18px_42px_-12px_rgba(24,24,22,0.2)] p-1.5 space-y-0.5 max-h-64 overflow-y-auto",
              menuMinWidthClass,
              menuAlign === "right" ? "right-0" : "left-0"
            )}
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === highlightedIdx;
              return (
                <li
                  key={opt.value}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIdx(idx)}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "px-3 py-2.5 rounded-xs flex items-center justify-between gap-3 cursor-pointer transition-colors select-none",
                    isSelected
                      ? "bg-primary-container/70 text-primary font-medium"
                      : isHighlighted
                      ? "bg-soft-cream text-deep-charcoal"
                      : "text-deep-charcoal hover:bg-soft-cream/70"
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "block truncate",
                        variant === "editorial"
                          ? "font-label text-label-md uppercase tracking-wider"
                          : "font-body text-body-md"
                      )}
                    >
                      {opt.label}
                    </span>
                    {opt.hint && (
                      <span className="block font-body text-[11px] text-on-surface-muted mt-0.5">
                        {opt.hint}
                      </span>
                    )}
                  </div>
                  <span
                    className={cn(
                      "w-4 h-4 flex items-center justify-center shrink-0 transition-opacity",
                      isSelected ? "opacity-100 text-primary" : "opacity-0"
                    )}
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
