import { Link } from "react-router-dom";
import { ProductGrid } from "./product-card";
import { EmptyState, GridSkeleton } from "@/components/ui/section";
import { useHydrated, useStore } from "@/hooks/use-store";
import { productStore } from "@/services/catalog";
import { wishlistStore } from "@/services/enquiries";

export function Wishlist() {
  const hydrated = useHydrated();
  const ids = useStore(wishlistStore);
  const items = useStore(productStore).filter((p) => ids.includes(p.id));
  if (!hydrated) return <GridSkeleton count={4} />;
  return items.length ? <ProductGrid products={items} /> :
    <EmptyState title="Your wishlist is empty" text="Tap the heart on any saree to save it here." action={<Link to="/products" className="btn btn-primary">Browse sarees</Link>} />;
}
