import React, { Suspense } from "react";
import CatalogView from "@/components/CatalogView";

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-warm-ivory" />}>
      <CatalogView />
    </Suspense>
  );
}
