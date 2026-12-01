import type { EnquiryLine, EnquiryType } from "@/types";
import { inr } from "./format";

export function whatsappUrl(number: string, message: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

export function enquiryMessage(opts: {
  business: string; lines: EnquiryLine[]; type: EnquiryType; note?: string; name?: string; phone?: string;
}) {
  const { business, lines, type, note, name, phone } = opts;
  const out = [`Hello ${business},`, "", `I would like to make a ${type} enquiry:`, ""];
  lines.forEach((l, i) => {
    out.push(`${i + 1}. ${l.name}`, `   SKU: ${l.sku}`, `   Quantity: ${l.quantity}`);
    out.push(l.price === null ? "   Price: please quote" : `   Price: ${inr(l.price)} each`);
  });
  const priced = lines.filter((l) => l.price !== null);
  if (priced.length) {
    const total = priced.reduce((sum, l) => sum + (l.price as number) * l.quantity, 0);
    const partial = priced.length < lines.length ? " (priced items only)" : "";
    out.push("", `Indicative total${partial}: ${inr(total)}`);
    if (type === "wholesale") out.push("Please share your wholesale rates.");
  }
  if (note?.trim()) out.push("", `Message: ${note.trim()}`);
  if (name?.trim()) out.push("", `Name: ${name.trim()}`);
  if (phone?.trim()) out.push(`Phone: ${phone.trim()}`);
  return out.join("\n");
}

export function formMessage(heading: string, fields: [string, string | number | undefined][]) {
  return [heading, "", ...fields.filter(([, v]) => v !== undefined && v !== "").map(([k, v]) => `${k}: ${v}`)].join("\n");
}
