"use client";
import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { ProductForm } from "@/components/admin/product-form";
import { AdminTitle, Confirm } from "@/components/admin/ui";
import { Dialog } from "@/components/ui/dialog";
import { Photo } from "@/components/ui/photo";
import { useUI } from "@/context/ui-context";
import { useStore } from "@/hooks/use-store";
import { productService, productStore } from "@/services/catalog";
import { inr, stockLabel } from "@/lib/format";
import type { Product } from "@/types";

export default function Page() {
  const products = useStore(productStore);
  const { toast } = useUI();
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Product | "new" | null>(null);
  const [removing, setRemoving] = useState<Product | null>(null);
  const shown = products.filter((p) => `${p.name} ${p.sku}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <AdminTitle title="Products & inventory" text={`${products.length} products`}
        action={<button type="button" className="btn btn-primary" onClick={() => setEditing("new")}><Plus className="size-4" /> Add product</button>} />
      <input className="field mb-4" type="search" placeholder="Search by name or SKU" aria-label="Search products" value={query} onChange={(e) => setQuery(e.target.value)} />
      {!shown.length && <p className="card p-6 text-sm">No products found.</p>}
      <ul className="space-y-2">
        {shown.map((p) => (
          <li key={p.id} data-testid="admin-product" className="card flex flex-wrap items-center gap-3 p-3">
            <Photo src={p.images[0]} sizes="56px" className="h-18 w-14 shrink-0" />
            <div className="min-w-0 flex-1 basis-40">
              <p className="font-semibold">{p.name}</p>
              <p className="text-xs text-charcoal/65">{p.sku} · {p.price === null ? "No price" : inr(p.price)}{!p.showPrice && p.price !== null && " (hidden)"} · qty {p.stockQty}</p>
            </div>
            <select className="field !w-auto" aria-label={`Stock status of ${p.name}`} value={p.stockStatus}
              onChange={async (e) => {
                const { id, slug, createdAt, ...rest } = p;
                void slug; void createdAt;
                const r = await productService.save({ ...rest, stockStatus: e.target.value as Product["stockStatus"] }, id);
                toast(r.ok ? "Stock updated" : r.error);
              }}>
              {Object.entries(stockLabel).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
            <button type="button" className="icon-btn" aria-label={`Edit ${p.name}`} onClick={() => setEditing(p)}><Pencil className="size-4" /></button>
            <button type="button" className="icon-btn text-red-700" aria-label={`Delete ${p.name}`} onClick={() => setRemoving(p)}><Trash2 className="size-4" /></button>
          </li>
        ))}
      </ul>
      <Dialog open={editing !== null} onClose={() => setEditing(null)} title={editing === "new" ? "Add product" : "Edit product"} variant="modal">
        {editing && <ProductForm product={editing === "new" ? undefined : editing} onDone={() => { setEditing(null); toast("Product saved"); }} />}
      </Dialog>
      <Confirm open={removing !== null} title="Delete product?" text={`“${removing?.name}” will be removed from this browser's catalogue.`} action="Delete"
        onCancel={() => setRemoving(null)}
        onConfirm={async () => { const r = await productService.remove(removing!.id); toast(r.ok ? "Product deleted" : r.error); setRemoving(null); }} />
    </>
  );
}
