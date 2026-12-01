import type { Enquiry } from "@/types";

export const seedEnquiries: Enquiry[] = [
  { id: "demo-1", createdAt: "2026-11-27T05:30:00.000Z", source: "wholesale", type: "wholesale", customerName: "Sample Retailer", phone: "00000 00001", message: "Looking for 40 soft silk sarees in mixed colours.", lines: [], status: "new", isDemo: true },
  { id: "demo-2", createdAt: "2026-11-24T09:10:00.000Z", source: "bag", type: "retail", customerName: "Sample Customer", phone: "00000 00002", message: "Is this available this week?", lines: [{ productId: "ak-ss-004", name: "Gulabi Soft Silk", sku: "AK-SS-004", quantity: 1, price: 5400 }], status: "contacted", isDemo: true },
];
