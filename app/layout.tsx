import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/StoreProvider";
import QuickViewModal from "@/components/QuickViewModal";
import PageTransition from "@/components/PageTransition";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AURELLE — Modern Editorial Women's Fashion",
  description:
    "Modern editorial women's fashion storefront, catalog, lookbook, and checkout experience for AURELLE.",
  keywords: [
    "AURELLE",
    "thời trang nữ thiết kế",
    "linen Pháp",
    "lụa tơ tằm",
    "len Merino",
    "lookbook AURELLE",
  ],
  openGraph: {
    title: "AURELLE — Modern Editorial Women's Fashion",
    description:
      "Modern editorial women's fashion storefront, catalog, lookbook, and checkout experience for AURELLE.",
    type: "website",
    locale: "vi_VN",
    images: [
      {
        url: "/images/static/home_hero_slide_1.webp",
        width: 1920,
        height: 1072,
        alt: "AURELLE — Phom Dáng Cho Mọi Mùa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AURELLE — Modern Editorial Women's Fashion",
    description:
      "Modern editorial women's fashion storefront, catalog, lookbook, and checkout experience for AURELLE.",
    images: ["/images/static/home_hero_slide_1.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${cormorant.variable} ${manrope.variable} scroll-smooth`}>
      <body className="bg-background text-on-background font-body antialiased selection:bg-primary selection:text-on-primary">
        <StoreProvider>
          <PageTransition>{children}</PageTransition>
          <QuickViewModal />
        </StoreProvider>
      </body>
    </html>
  );
}
