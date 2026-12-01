import { Link } from "react-router-dom";
import { ProductGrid } from "@/components/products/product-card";
import { EmptyState, GridSkeleton } from "@/components/ui/section";
import { useHydrated, useStore } from "@/hooks/use-store";
import { productStore } from "@/services/catalog";

export function NewArrivals() {
  const hydrated = useHydrated();
  const items = useStore(productStore).filter((p) => p.isNew).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 8);
  if (!hydrated) return <GridSkeleton count={4} />;
  if (!items.length) return <EmptyState title="New arrivals coming soon" text="Browse the full catalogue meanwhile." />;
  return (
    <>
      <ProductGrid products={items} />
      <div className="mt-10 text-center"><Link to="/products" className="btn btn-outline">View all sarees</Link></div>
    </>
  );
}
