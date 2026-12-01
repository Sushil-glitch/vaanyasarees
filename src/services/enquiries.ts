import { seedEnquiries } from "@/data/enquiries";
import type { BagItem, Enquiry, EnquiryStatus } from "@/types";
import { createStore, isArray, newId } from "./storage";

export const enquiryStore = createStore<Enquiry[]>("enquiries", seedEnquiries, isArray);
export const bagStore = createStore<BagItem[]>("bag", [], isArray);
export const wishlistStore = createStore<string[]>("wishlist", [], isArray);

export const MAX_QTY = 999;
const clamp = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.round(n) || 1));

export const enquiryService = {
  /** Local log only, so the admin prototype has something to manage. */
  record(data: Omit<Enquiry, "id" | "createdAt" | "status">) {
    enquiryStore.set((all) => [{ ...data, id: newId(), createdAt: new Date().toISOString(), status: "new" }, ...all]);
  },
  setStatus(id: string, status: EnquiryStatus) {
    return enquiryStore.set((all) => all.map((e) => (e.id === id ? { ...e, status } : e)));
  },
  remove(id: string) {
    return enquiryStore.set((all) => all.filter((e) => e.id !== id));
  },
};

export const bagService = {
  add(productId: string, quantity = 1) {
    bagStore.set((bag) =>
      bag.some((i) => i.productId === productId)
        ? bag.map((i) => (i.productId === productId ? { ...i, quantity: clamp(i.quantity + quantity) } : i))
        : [...bag, { productId, quantity: clamp(quantity) }],
    );
  },
  setQuantity(productId: string, quantity: number) {
    bagStore.set((bag) => bag.map((i) => (i.productId === productId ? { ...i, quantity: clamp(quantity) } : i)));
  },
  remove(productId: string) { bagStore.set((bag) => bag.filter((i) => i.productId !== productId)); },
  clear() { bagStore.set([]); },
  toggleWish(productId: string) {
    wishlistStore.set((w) => (w.includes(productId) ? w.filter((id) => id !== productId) : [...w, productId]));
  },
};
