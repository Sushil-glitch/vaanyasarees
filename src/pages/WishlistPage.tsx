import { useEffect } from "react";
import { Wishlist } from "@/components/products/wishlist";
import { PageHeader } from "@/components/ui/section";

export function WishlistPage() {
  useEffect(() => {
    document.title = "Wishlist | Vanya Sarees";
  }, []);

  return <><PageHeader eyebrow="Saved" title="Your Wishlist" /><div className="wrap py-12"><Wishlist /></div></>;
}
