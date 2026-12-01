import { Link } from "react-router-dom";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Trash2 } from "lucide-react";
import { Quantity } from "./quantity";
import { MessagePreview } from "./message-preview";
import { Photo } from "@/components/ui/photo";
import { EmptyState } from "@/components/ui/section";
import { useUI } from "@/context/ui-context";
import { useHydrated, useStore } from "@/hooks/use-store";
import { productStore } from "@/services/catalog";
import { bagService, bagStore, enquiryService } from "@/services/enquiries";
import { settingsStore } from "@/services/settings";
import { cx, inr, visiblePrice } from "@/lib/format";
import { enquiryMessage, whatsappUrl } from "@/lib/whatsapp";
import type { EnquiryLine, EnquiryType } from "@/types";

export function BagContents() {
  const hydrated = useHydrated();
  const bag = useStore(bagStore);
  const products = useStore(productStore);
  const settings = useStore(settingsStore);
  const { setBagOpen, toast } = useUI();
  const [type, setType] = useState<EnquiryType>("retail");
  const [note, setNote] = useState("");
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);

  const items = bag.flatMap((item) => {
    const product = products.find((p) => p.id === item.productId);
    return product ? [{ ...item, product }] : [];
  });

  if (!hydrated) return <p className="py-10 text-center text-sm">Loading your bag…</p>;
  if (!items.length)
    return <EmptyState title="Your enquiry bag is empty" text="Add sarees you like and send them to us in one WhatsApp message."
      action={<Link to="/products" className="btn btn-primary" onClick={() => setBagOpen(false)}>Browse sarees</Link>} />;

  const lines: EnquiryLine[] = items.map(({ product, quantity }) => ({
    productId: product.id, name: product.name, sku: product.sku, quantity, price: visiblePrice(product, settings),
  }));
  const message = enquiryMessage({ business: settings.businessName, lines, type, note, name });

  return (
    <div className="space-y-5">
      <ul>
        <AnimatePresence initial={false}>
          {items.map(({ product, quantity }) => {
            const price = visiblePrice(product, settings);
            return (
              <motion.li key={product.id} layout exit={{ opacity: 0, x: 30 }} className="flex gap-3 border-b border-beige py-3">
                <Photo src={product.images[0]} sizes="80px" className="h-24 w-18 shrink-0" />
                <div className="min-w-0 flex-1">
                  <Link to={`/products/${product.slug}`} onClick={() => setBagOpen(false)} className="font-serif text-lg font-semibold leading-tight hover:text-maroon">{product.name}</Link>
                  <p className="text-xs text-charcoal/65">{product.sku} · {price === null ? "Enquire for price" : inr(price)}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <Quantity value={quantity} label={product.name} onChange={(n) => { bagService.setQuantity(product.id, n); setSent(false); }} />
                    <button type="button" className="icon-btn text-maroon" aria-label={`Remove ${product.name}`} onClick={() => bagService.remove(product.id)}><Trash2 className="size-4" /></button>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>

      <fieldset>
        <legend className="label">Enquiry type</legend>
        <div className="grid grid-cols-2 gap-2">
          {(["retail", "wholesale"] as const).map((t) => (
            <label key={t} className={cx("btn cursor-pointer has-focus-visible:outline-2 has-focus-visible:outline-gold", type === t ? "btn-primary" : "btn-outline")}>
              <input type="radio" name="enquiry-type" className="sr-only" checked={type === t} onChange={() => setType(t)} />{t}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block"><span className="label">Your name (optional)</span>
        <input className="field" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
      <label className="block"><span className="label">Custom message (optional)</span>
        <textarea className="field min-h-24" value={note} maxLength={500} onChange={(e) => setNote(e.target.value)} placeholder="Colours, delivery city, date needed…" /></label>
      <MessagePreview message={message} />

      <a className="btn btn-primary w-full" href={whatsappUrl(settings.whatsappNumber, message)} target="_blank" rel="noopener noreferrer"
        onClick={() => {
          enquiryService.record({ source: "bag", type, customerName: name.trim() || "Website visitor", phone: "", message: note.trim(), lines });
          setSent(true);
          toast("Opening WhatsApp…");
        }}>
        <MessageCircle className="size-4" /> Send on WhatsApp
      </a>
      {sent && <p role="status" className="text-sm">Press <strong>Send</strong> in WhatsApp to complete your enquiry. Your bag is kept until you clear it.</p>}
      <button type="button" className="w-full py-2 text-sm underline" onClick={() => { bagService.clear(); toast("Enquiry bag cleared"); }}>Clear bag</button>
    </div>
  );
}
