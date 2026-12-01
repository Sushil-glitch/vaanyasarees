"use client";
import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { ImageField } from "@/components/admin/image-field";
import { AdminTitle, Confirm } from "@/components/admin/ui";
import { Dialog } from "@/components/ui/dialog";
import { Photo } from "@/components/ui/photo";
import { useUI } from "@/context/ui-context";
import { useStore } from "@/hooks/use-store";
import { categoryService, categoryStore, productStore } from "@/services/catalog";
import type { Category } from "@/types";

function CategoryForm({ category, onDone }: { category?: Category; onDone: () => void }) {
  const [name, setName] = useState(category?.name ?? "");
  const [description, setDescription] = useState(category?.description ?? "");
  const [image, setImage] = useState(category?.image ? [category.image] : []);
  const [error, setError] = useState("");
  return (
    <form className="space-y-4" noValidate onSubmit={async (e) => {
      e.preventDefault();
      if (name.trim().length < 2) return setError("Enter a category name.");
      if (!image.length) return setError("Add a category image.");
      const r = await categoryService.save({ name: name.trim(), description: description.trim(), image: image[0] }, category?.id);
      if (r.ok) onDone(); else setError(r.error);
    }}>
      <label className="block"><span className="label">Name</span><input className="field" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} /></label>
      <label className="block"><span className="label">Description</span><textarea className="field" value={description} maxLength={200} onChange={(e) => setDescription(e.target.value)} /></label>
      <ImageField label="Category image" value={image} onChange={setImage} />
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button className="btn btn-primary w-full">Save category</button>
    </form>
  );
}

export default function Page() {
  const categories = useStore(categoryStore);
  const products = useStore(productStore);
  const { toast } = useUI();
  const [editing, setEditing] = useState<Category | "new" | null>(null);
  const [removing, setRemoving] = useState<Category | null>(null);
  return (
    <>
      <AdminTitle title="Categories" action={<button type="button" className="btn btn-primary" onClick={() => setEditing("new")}><Plus className="size-4" /> Add category</button>} />
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {categories.map((c) => (
          <li key={c.id} className="card flex min-w-0 items-center gap-3 p-3">
            <Photo src={c.image} sizes="64px" className="size-16 shrink-0" />
            <div className="min-w-0 flex-1"><p className="font-semibold">{c.name}</p><p className="text-xs text-charcoal/65">{products.filter((p) => p.categoryId === c.id).length} products</p></div>
            <button type="button" className="icon-btn" aria-label={`Edit ${c.name}`} onClick={() => setEditing(c)}><Pencil className="size-4" /></button>
            <button type="button" className="icon-btn text-red-700" aria-label={`Delete ${c.name}`} onClick={() => setRemoving(c)}><Trash2 className="size-4" /></button>
          </li>
        ))}
      </ul>
      <Dialog open={editing !== null} onClose={() => setEditing(null)} title={editing === "new" ? "Add category" : "Edit category"} variant="modal">
        {editing && <CategoryForm category={editing === "new" ? undefined : editing} onDone={() => { setEditing(null); toast("Category saved"); }} />}
      </Dialog>
      <Confirm open={removing !== null} title="Delete category?" text={`Delete “${removing?.name}”? Categories that still have products cannot be deleted.`} action="Delete"
        onCancel={() => setRemoving(null)}
        onConfirm={async () => { const r = await categoryService.remove(removing!.id); toast(r.ok ? "Category deleted" : r.error); setRemoving(null); }} />
    </>
  );
}
