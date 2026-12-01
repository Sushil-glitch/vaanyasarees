import { Link } from "react-router-dom";
import { Heart, MessageCircle } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { useUI } from "@/context/ui-context";
import { useStore } from "@/hooks/use-store";
import { categoryStore } from "@/services/catalog";
import { bagService, enquiryService, wishlistStore } from "@/services/enquiries";
import { settingsStore } from "@/services/settings";
import { cx, inr, visiblePrice } from "@/lib/format";
import { enquiryMessage, whatsappUrl } from "@/lib/whatsapp";
import type { Product } from "@/types";

export function WishButton({ product, className }: { product: Product; className?: string }) {
  const wished = useStore(wishlistStore).includes(product.id);
  const { toast } = useUI();
  return (
    <button type="button" aria-pressed={wished} aria-label={`${wished ? "Remove" : "Add"} ${product.name} ${wished ? "from" : "to"} wishlist`}
      className={cx("icon-btn rounded-full bg-ivory/95 text-maroon shadow", className)}
      onClick={() => { bagService.toggleWish(product.id); toast(wished ? "Removed from wishlist" : "Added to wishlist"); }}>
      <Heart className={cx("size-5", wished && "fill-maroon")} />
    </button>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const settings = useStore(settingsStore);
  const category = useStore(categoryStore).find((c) => c.id === product.categoryId);
  const price = visiblePrice(product, settings);
  const href = `/products/${product.slug}`;
  const line = { productId: product.id, name: product.name, sku: product.sku, quantity: 1, price };

  return (
    <article data-testid="product-card" className="group flex min-w-0 flex-col">
      <div className="relative">
        <Link to={href} tabIndex={-1} aria-hidden className="block">
          <Photo src={product.images[0]} sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw" className="aspect-[3/4]"
            imgClassName="transition-transform duration-700 group-hover:scale-105" />
        </Link>
        {(product.stockStatus === "out-of-stock" || product.isNew) && (
          <span className="absolute left-2 top-2 bg-burgundy px-2 py-1 text-[.6rem] font-semibold uppercase tracking-widest text-gold">
            {product.stockStatus === "out-of-stock" ? "Sold out" : "New"}
          </span>
        )}
        <WishButton product={product} className="!absolute right-2 top-2" />
      </div>
      <div className="flex flex-1 flex-col pt-3">
        <p className="text-[.65rem] font-semibold uppercase tracking-[.14em] text-gold-ink">{category?.name ?? "Saree"}</p>
        <h3 className="mt-1 text-lg sm:text-xl"><Link to={href} className="hover:text-maroon">{product.name}</Link></h3>
        <p className="mt-1 text-xs text-charcoal/60">SKU {product.sku}</p>
        <p className="mt-2 font-semibold text-maroon">{price === null ? "Enquire for Price" : inr(price)}</p>
        <div className="mt-auto flex flex-col gap-2 pt-3 xl:flex-row">
          <Link to={href} className="btn btn-outline flex-1 !px-2">View Details</Link>
          <a className="btn btn-primary flex-1 !px-2" target="_blank" rel="noopener noreferrer"
            href={whatsappUrl(settings.whatsappNumber, enquiryMessage({ business: settings.businessName, lines: [line], type: "retail" }))}
            aria-label={`WhatsApp enquiry for ${product.name}`}
            onClick={() => enquiryService.record({ source: "product", type: "retail", customerName: "Website visitor", phone: "", message: "", lines: [line] })}>
            <MessageCircle className="size-4" /> Enquire
          </a>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
