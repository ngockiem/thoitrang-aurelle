import ProductDetailView from "@/components/ProductDetailView";

export default async function ProductDetailQueryPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product } = await searchParams;
  return <ProductDetailView slug={product || "signature-wool-coat"} />;
}
