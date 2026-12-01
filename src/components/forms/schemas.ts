import { z } from "zod";

const phone = z.string().trim()
  .regex(/^\+?[0-9\s-]+$/, "Use digits only (spaces, + and - are fine)")
  .refine((v) => { const d = v.replace(/\D/g, "").length; return d >= 10 && d <= 13; }, "Enter a 10-digit phone number");
const text = (label: string, min = 2, max = 80) => z.string().trim().min(min, `${label} is required`).max(max, `${label} is too long`);

export const wholesaleSchema = z.object({
  businessName: text("Business name"),
  customerName: text("Your name"),
  phone,
  city: text("City"),
  category: z.string().min(1, "Choose a category"),
  quantity: z.coerce.number({ invalid_type_error: "Enter a number" }).int("Whole numbers only").min(1, "Enter an approximate quantity").max(100000, "That is too large"),
  message: z.string().trim().max(500, "Keep it under 500 characters"),
});

export const contactSchema = z.object({
  name: text("Your name"),
  phone,
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email")]),
  message: text("Message", 10, 500),
});
