import { seedCategories } from "@/data/categories";
import { seedProducts, slugify } from "@/data/products";
import type { Category, Product } from "@/types";
import { createStore, isArray, newId } from "./storage";

export const productStore = createStore<Product[]>("products", seedProducts, isArray);
export const categoryStore = createStore<Category[]>("categories", seedCategories, isArray);

export type ProductInput = Omit<Product, "id" | "slug" | "createdAt">;
type Result = { ok: true } | { ok: false; error: string };
const FULL = "Could not save. Browser storage is full or blocked — try smaller images.";
const done = (ok: boolean): Result => (ok ? { ok: true } : { ok: false, error: FULL });

export const productService = {
  async save(input: ProductInput, id?: string): Promise<Result> {
    const all = productStore.get();
    if (all.some((p) => p.id !== id && p.sku.toLowerCase() === input.sku.toLowerCase()))
      return { ok: false, error: `SKU ${input.sku} is already used by another product.` };
    if (id) return done(productStore.set(all.map((p) => (p.id === id ? { ...p, ...input } : p))));
    const base = slugify(input.name) || "saree";
    let slug = base;
    for (let n = 2; all.some((p) => p.slug === slug); n++) slug = `${base}-${n}`;
    return done(productStore.set([{ ...input, id: newId(), slug, createdAt: new Date().toISOString() }, ...all]));
  },
  async remove(id: string): Promise<Result> {
    return done(productStore.set((all) => all.filter((p) => p.id !== id)));
  },
};

export const categoryService = {
  async save(input: Omit<Category, "id">, id?: string): Promise<Result> {
    const all = categoryStore.get();
    if (all.some((c) => c.id !== id && c.name.toLowerCase() === input.name.toLowerCase()))
      return { ok: false, error: "A category with this name already exists." };
    if (id) return done(categoryStore.set(all.map((c) => (c.id === id ? { ...input, id } : c))));
    const base = slugify(input.name) || "category";
    const newKey = all.some((c) => c.id === base) ? `${base}-${newId()}` : base;
    return done(categoryStore.set([...all, { ...input, id: newKey }]));
  },
  async remove(id: string): Promise<Result> {
    const used = productStore.get().filter((p) => p.categoryId === id).length;
    if (used) return { ok: false, error: `${used} product(s) use this category. Move or delete them first.` };
    return done(categoryStore.set((all) => all.filter((c) => c.id !== id)));
  },
};
