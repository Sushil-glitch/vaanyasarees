import { Link } from "react-router-dom";
import { useState } from "react";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { Gallery } from "./gallery";
import { ProductGrid, WishButton } from "./product-card";
import { Quantity } from "@/components/enquiry/quantity";
import { MessagePreview } from "@/components/enquiry/message-preview";
import { EmptyState, SectionHeading } from "@/components/ui/section";
import { Dialog } from "@/components/ui/dialog";
import { useUI } from "@/context/ui-context";
import { useHydrated, useStore } from "@/hooks/use-store";
import { categoryStore, productStore } from "@/services/catalog";
import { bagService, enquiryService } from "@/services/enquiries";
import { settingsStore } from "@/services/settings";
import { cx, inr, stockLabel, visiblePrice } from "@/lib/format";
import { enquiryMessage, whatsappUrl } from "@/lib/whatsapp";
import type { EnquiryType, Product } from "@/types";

export function ProductDetail({ slug }: { slug: string }) {
  const hydrated = useHydrated();
  const products = useStore(productStore);
  const product = products.find((p) => p.slug === slug);
  if (product) return <Detail key={product.id} product={product} all={products} />;
  if (!hydrated) return <div className="wrap animate-pulse py-10" aria-busy="true" aria-label="Loading"><div className="aspect-[3/4] max-w-lg bg-beige" /></div>;
  return <div className="wrap py-16"><EmptyState title="Saree not found" text="It may have been removed from the catalogue." action={<Link to="/products" className="btn btn-primary">View all sarees</Link>} /></div>;
}

function Detail({ product, all }: { product: Product; all: Product[] }) {
  const settings = useStore(settingsStore);
  const category = useStore(categoryStore).find((c) => c.id === product.categoryId);
  const { setBagOpen, toast } = useUI();
  const [qty, setQty] = useState(1);
  const [type, setType] = useState<EnquiryType>("retail");
  const [note, setNote] = useState("");
  const [preview, setPreview] = useState(false);
  const price = visiblePrice(product, settings);
  const soldOut = product.stockStatus === "out-of-stock";
  const line = { productId: product.id, name: product.name, sku: product.sku, quantity: qty, price };
  const message = enquiryMessage({ business: settings.businessName, lines: [line], type, note });
  const related = [...all.filter((p) => p.id !== product.id)]
    .sort((a, b) => Number(b.categoryId === product.categoryId) - Number(a.categoryId === product.categoryId))
    .slice(0, 4);

  return (
    <div className="wrap py-6 sm:py-10">
      <nav aria-label="Breadcrumb" className="mb-5 text-xs text-charcoal/70">
        <Link to="/">Home</Link> / <Link to="/products">Sarees</Link> / {category && <Link to={`/products?category=${category.id}`}>{category.name}</Link>}
      </nav>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <Gallery images={product.images.length ? product.images : [""]} name={product.name} />
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="eyebrow">{category?.name}</p>
              <h1 className="mt-2 text-3xl text-burgundy sm:text-4xl">{product.name}</h1>
              <p className="mt-2 text-sm text-charcoal/60">SKU {product.sku}</p>
            </div>
            <WishButton product={product} />
          </div>
          <p className="mt-4 text-2xl font-semibold text-maroon">{price === null ? "Enquire for Price" : inr(price)}</p>
          <p className={cx("mt-2 inline-block border px-3 py-1 text-xs font-semibold", soldOut ? "border-red-700 text-red-700" : "border-gold text-gold-ink")}>{stockLabel[product.stockStatus]}</p>
          <p className="mt-5 leading-relaxed text-charcoal/80">{product.description}</p>
          <dl className="mt-5 divide-y divide-beige border-y border-beige text-sm">
            {[["Fabric", product.fabric], ["Colour", product.colour], ["Occasion", product.occasions.join(", ")]].map(([k, v]) => (
              <div key={k} className="grid grid-cols-3 py-2.5"><dt className="font-semibold">{k}</dt><dd className="col-span-2">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap items-end gap-4">
            <div><p className="label">Quantity</p><Quantity value={qty} onChange={setQty} label={product.name} /></div>
            <label className="min-w-40 flex-1"><span className="label">Enquiry type</span>
              <select className="field" value={type} onChange={(e) => setType(e.target.value as EnquiryType)}>
                <option value="retail">Retail</option><option value="wholesale">Wholesale</option>
              </select>
            </label>
          </div>
          <label className="mt-4 block"><span className="label">Message (optional)</span>
            <textarea className="field min-h-20" maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} /></label>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button type="button" className="btn btn-outline" disabled={soldOut}
              onClick={() => { bagService.add(product.id, qty); toast("Added to enquiry bag"); setBagOpen(true); }}>
              <ShoppingBag className="size-4" /> {soldOut ? "Out of stock" : "Add to Enquiry Bag"}
            </button>
            <button type="button" className="btn btn-primary" onClick={() => setPreview(true)}><MessageCircle className="size-4" /> WhatsApp Enquiry</button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <SectionHeading eyebrow="You may also like" title="Related sarees" />
          <ProductGrid products={related} />
        </section>
      )}

      <Dialog open={preview} onClose={() => setPreview(false)} title="Your enquiry" variant="modal">
        <MessagePreview message={message} />
        <a className="btn btn-primary mt-4 w-full" href={whatsappUrl(settings.whatsappNumber, message)} target="_blank" rel="noopener noreferrer"
          onClick={() => { enquiryService.record({ source: "product", type, customerName: "Website visitor", phone: "", message: note.trim(), lines: [line] }); setPreview(false); }}>
          <MessageCircle className="size-4" /> Open WhatsApp
        </a>
      </Dialog>
    </div>
  );
}
