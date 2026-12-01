import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { ProductDetail } from "@/components/products/product-detail";
import { useStore } from "@/hooks/use-store";
import { productStore } from "@/services/catalog";

export function ProductDetailPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const product = useStore(productStore).find((p) => p.slug === slug);

  useEffect(() => {
    document.title = `${product?.name ?? "Saree"} | Vanya Sarees`;
  }, [product?.name]);

  return <ProductDetail slug={slug} />;
}
