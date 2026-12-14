"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { PRODUCTS, type Product } from "@/data/products";

export interface CartItem {
  slug?: string;
  name: string;
  price: number;
  qty: number;
  img: string;
  meta: string;
}

export interface WishlistItem {
  slug?: string;
  name: string;
  price: number;
  img: string;
}

export interface QuickViewPayload {
  slug?: string;
  name: string;
  priceText: string;
  price: number;
  material?: string;
  img: string;
  desc: string;
  sizes?: string[];
}

export interface UserSession {
  name: string;
  email: string;
  tier: string;
  points: number;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: WishlistItem[];
  user: UserSession | null;
  toastMessage: string | null;
  quickViewItem: QuickViewPayload | null;
  cartCount: number;
  cartSubtotal: number;
  addToCart: (item: Omit<CartItem, "qty"> & { qty?: number }) => void;
  updateCartQty: (index: number, delta: number) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  toggleWishlist: (item: WishlistItem) => boolean;
  isWishlisted: (nameOrSlug: string) => boolean;
  loginUser: (email: string, name?: string) => void;
  logoutUser: () => void;
  showToast: (msg: string) => void;
  openQuickView: (payload: QuickViewPayload) => void;
  openQuickViewByProduct: (product: Product) => void;
  closeQuickView: () => void;
}

const DEFAULT_CART: CartItem[] = [
  {
    slug: "ivory-linen-blazer",
    name: "Blazer Lanh Trắng Ngà",
    price: 4850000,
    qty: 1,
    img: PRODUCTS["ivory-linen-blazer"].cover,
    meta: "Size S · Trắng Ngà",
  },
  {
    slug: "emerald-silk-dress",
    name: "Đầm Lụa Ngọc Bích",
    price: 4200000,
    qty: 1,
    img: PRODUCTS["emerald-silk-dress"].cover,
    meta: "Size M · Ngọc Bích",
  },
];

const DEFAULT_WISHLIST: WishlistItem[] = [
  {
    slug: "signature-wool-coat",
    name: "Áo Khoác Dạ Dáng Suông Signature",
    price: 6900000,
    img: PRODUCTS["signature-wool-coat"].cover,
  },
  {
    slug: "atelier-calfskin-bag",
    name: "Túi Da Bê Thủ Công Atelier",
    price: 8500000,
    img: PRODUCTS["atelier-calfskin-bag"].cover,
  },
];

const DEFAULT_USER: UserSession = {
  name: "Nguyễn Minh Châu",
  email: "minhchau.nguyen@aurelle.vn",
  tier: "ATELIER PRIVÉ",
  points: 2450,
};

const storageListeners = new Set<() => void>();

function emitStorageChange() {
  storageListeners.forEach((listener) => listener());
}

function subscribeStorage(listener: () => void) {
  storageListeners.add(listener);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", listener);
  }
  return () => {
    storageListeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", listener);
    }
  };
}

function readLocalKey(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function normalizeAssetPath(src: string, slug?: string): string {
  if (!src) return slug && PRODUCTS[slug] ? PRODUCTS[slug].cover : "/images/products/ivory_linen_blazer_cover.webp";
  if (src.startsWith("/catalog-productdetail-imgs/")) {
    const file = src.slice("/catalog-productdetail-imgs/".length);
    if (
      file.startsWith("editorial_") ||
      file.startsWith("collection_") ||
      file.startsWith("category_") ||
      file.startsWith("auth_")
    ) {
      return `/images/static/${file}`;
    }
    return `/images/products/${file}`;
  }
  if (src.startsWith("/images/editorial/") && slug && PRODUCTS[slug]) {
    return PRODUCTS[slug].cover;
  }
  return src;
}

function parseCart(raw: string | null): CartItem[] {
  if (!raw) return DEFAULT_CART;
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_CART;
    return parsed.map((item) => ({
      ...item,
      img: normalizeAssetPath(item.img, item.slug),
    }));
  } catch {
    return DEFAULT_CART;
  }
}

function parseWishlist(raw: string | null): WishlistItem[] {
  if (!raw) return DEFAULT_WISHLIST;
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_WISHLIST;
    return parsed.map((item) => ({
      ...item,
      img: normalizeAssetPath(item.img, item.slug),
    }));
  } catch {
    return DEFAULT_WISHLIST;
  }
}

function parseUser(raw: string | null): UserSession | null {
  if (raw === null) return DEFAULT_USER;
  if (raw === "null") return null;
  try {
    return JSON.parse(raw) as UserSession;
  } catch {
    return DEFAULT_USER;
  }
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const rawCart = useSyncExternalStore(
    subscribeStorage,
    () => readLocalKey("aurelle_cart"),
    () => null
  );
  const rawWishlist = useSyncExternalStore(
    subscribeStorage,
    () => readLocalKey("aurelle_wishlist"),
    () => null
  );
  const rawUser = useSyncExternalStore(
    subscribeStorage,
    () => readLocalKey("aurelle_user"),
    () => null
  );

  const cart = useMemo(() => parseCart(rawCart), [rawCart]);
  const wishlist = useMemo(() => parseWishlist(rawWishlist), [rawWishlist]);
  const user = useMemo(() => parseUser(rawUser), [rawUser]);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [quickViewItem, setQuickViewItem] = useState<QuickViewPayload | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const addToCart = useCallback((item: Omit<CartItem, "qty"> & { qty?: number }) => {
    const qtyToAdd = item.qty ?? 1;
    const current = parseCart(readLocalKey("aurelle_cart"));
    const idx = current.findIndex((i) => i.name === item.name && i.meta === item.meta);
    const next = [...current];
    if (idx >= 0) {
      next[idx] = { ...next[idx], qty: next[idx].qty + qtyToAdd };
    } else {
      next.push({ ...item, qty: qtyToAdd });
    }
    try {
      localStorage.setItem("aurelle_cart", JSON.stringify(next));
      emitStorageChange();
    } catch {
      // ignore
    }
  }, []);

  const updateCartQty = useCallback((index: number, delta: number) => {
    const current = parseCart(readLocalKey("aurelle_cart"));
    const next = [...current];
    const item = next[index];
    if (!item) return;
    const newQty = item.qty + delta;
    if (newQty <= 0) {
      next.splice(index, 1);
    } else {
      next[index] = { ...item, qty: newQty };
    }
    try {
      localStorage.setItem("aurelle_cart", JSON.stringify(next));
      emitStorageChange();
    } catch {
      // ignore
    }
  }, []);

  const removeFromCart = useCallback((index: number) => {
    const current = parseCart(readLocalKey("aurelle_cart"));
    const next = current.filter((_, i) => i !== index);
    try {
      localStorage.setItem("aurelle_cart", JSON.stringify(next));
      emitStorageChange();
    } catch {
      // ignore
    }
  }, []);

  const clearCart = useCallback(() => {
    try {
      localStorage.setItem("aurelle_cart", JSON.stringify([]));
      emitStorageChange();
    } catch {
      // ignore
    }
  }, []);

  const toggleWishlist = useCallback((item: WishlistItem): boolean => {
    const current = parseWishlist(readLocalKey("aurelle_wishlist"));
    const exists = current.some((w) => w.name === item.name);
    const next = exists ? current.filter((w) => w.name !== item.name) : [...current, item];
    try {
      localStorage.setItem("aurelle_wishlist", JSON.stringify(next));
      emitStorageChange();
    } catch {
      // ignore
    }
    return !exists;
  }, []);

  const isWishlisted = useCallback(
    (nameOrSlug: string) => wishlist.some((w) => w.name === nameOrSlug || w.slug === nameOrSlug),
    [wishlist]
  );

  const loginUser = useCallback((email: string, name?: string) => {
    const next: UserSession = {
      name: name || email.split("@")[0] || "Khách hàng AURELLE",
      email,
      tier: "ATELIER PRIVÉ",
      points: 2450,
    };
    try {
      localStorage.setItem("aurelle_user", JSON.stringify(next));
      emitStorageChange();
    } catch {
      // ignore
    }
  }, []);

  const logoutUser = useCallback(() => {
    try {
      localStorage.setItem("aurelle_user", "null");
      emitStorageChange();
    } catch {
      // ignore
    }
  }, []);

  const openQuickView = useCallback((payload: QuickViewPayload) => {
    setQuickViewItem(payload);
  }, []);

  const openQuickViewByProduct = useCallback((product: Product) => {
    setQuickViewItem({
      slug: product.slug,
      name: product.name,
      priceText: product.priceText,
      price: product.price,
      material: product.materialShort,
      img: product.cover,
      desc: product.shortDesc,
      sizes: product.sizes,
    });
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewItem(null);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        user,
        toastMessage,
        quickViewItem,
        cartCount,
        cartSubtotal,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        loginUser,
        logoutUser,
        showToast,
        openQuickView,
        openQuickViewByProduct,
        closeQuickView,
      }}
    >
      {children}

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-[70] bg-deep-charcoal text-surface px-5 py-3.5 rounded-sm shadow-xl flex items-center gap-3 border border-surface/10 max-w-md"
          >
            <Check className="w-4 h-4 text-primary-container shrink-0" aria-hidden="true" />
            <span className="font-body text-body-sm">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
