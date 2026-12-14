import ProductDetailView from "@/components/ProductDetailView";
import { SLUG_ORDER } from "@/data/products";

export function generateStaticParams() {
  return SLUG_ORDER.map((slug) => ({ slug }));
}

export default async function ProductSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProductDetailView slug={slug} />;
}
