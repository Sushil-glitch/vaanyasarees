import type { BusinessSettings, Product } from "@/types";
import { visiblePrice } from "./format";

export interface Filters {
  q: string; category: string; fabric: string; colour: string; occasion: string;
  min: string; max: string; sort: "newest" | "price-asc" | "price-desc";
}

export function filterProducts(products: Product[], f: Filters, settings: BusinessSettings, categoryName: (id: string) => string) {
  const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
  const min = f.min ? Number(f.min) : null;
  const max = f.max ? Number(f.max) : null;
  const result = products.filter((p) => {
    const text = `${p.name} ${p.sku} ${p.fabric} ${p.colour} ${p.occasions.join(" ")} ${categoryName(p.categoryId)}`.toLowerCase();
    if (!words.every((w) => text.includes(w))) return false;
    if (f.category && p.categoryId !== f.category) return false;
    if (f.fabric && p.fabric !== f.fabric) return false;
    if (f.colour && p.colour !== f.colour) return false;
    if (f.occasion && !p.occasions.includes(f.occasion)) return false;
    if (min !== null || max !== null) {
      const price = visiblePrice(p, settings); // hidden prices must not leak through filtering
      if (price === null || (min !== null && price < min) || (max !== null && price > max)) return false;
    }
    return true;
  });
  return result.sort((a, b) => {
    if (f.sort === "newest") return b.createdAt.localeCompare(a.createdAt);
    const x = visiblePrice(a, settings), y = visiblePrice(b, settings);
    if (x === null || y === null) return x === y ? 0 : x === null ? 1 : -1; // unpriced last
    return f.sort === "price-asc" ? x - y : y - x;
  });
}
