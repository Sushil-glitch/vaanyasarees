import type { BusinessSettings, Product, StockStatus } from "@/types";

export const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

/** The only way UI and messages should read a price: respects visibility controls. */
export const visiblePrice = (p: Product, s: BusinessSettings): number | null =>
  s.showPrices && p.showPrice && p.price !== null ? p.price : null;

export const stockLabel: Record<StockStatus, string> = {
  "in-stock": "In stock",
  "low-stock": "Only a few left",
  "made-to-order": "Made to order",
  "out-of-stock": "Out of stock",
};

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
