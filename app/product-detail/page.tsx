"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductDetailView from "@/components/ProductDetailView";

function ProductDetailQueryInner() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("product") || "signature-wool-coat";
  return <ProductDetailView slug={slug} />;
}

export default function ProductDetailQueryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-warm-ivory" />}>
      <ProductDetailQueryInner />
    </Suspense>
  );
}
