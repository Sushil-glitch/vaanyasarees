"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { wholesaleSchema } from "./schemas";
import { Ready } from "./ready";
import { Field } from "@/components/ui/field";
import { useStore } from "@/hooks/use-store";
import { categoryStore } from "@/services/catalog";
import { enquiryService } from "@/services/enquiries";
import { settingsStore } from "@/services/settings";
import { formMessage } from "@/lib/whatsapp";

type Values = z.infer<typeof wholesaleSchema>;

export function WholesaleForm() {
  const settings = useStore(settingsStore);
  const categories = useStore(categoryStore);
  const [data, setData] = useState<Values | null>(null);
  const [show, setShow] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({
    resolver: zodResolver(wholesaleSchema),
    defaultValues: { businessName: "", customerName: "", phone: "", city: "", category: "", message: "" },
  });

  const message = data && formMessage(`Hello ${settings.businessName}, I have a wholesale enquiry.`, [
    ["Business", data.businessName], ["Name", data.customerName], ["Phone", data.phone], ["City", data.city],
    ["Product category", data.category], ["Approximate quantity", data.quantity], ["Message", data.message],
  ]);

  return (
    <>
      {show && message && data && (
        <Ready number={settings.whatsappNumber} message={message} onEdit={() => setShow(false)}
          onSend={() => enquiryService.record({ source: "wholesale", type: "wholesale", customerName: `${data.customerName} (${data.businessName})`, phone: data.phone, message: `${data.category}, qty ${data.quantity}, ${data.city}. ${data.message}`, lines: [] })} />
      )}
      {/* Kept mounted so "Edit details" restores everything typed. */}
      <form noValidate hidden={show} className="grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit((v) => { setData(v); setShow(true); })}>
        <Field label="Business name" error={errors.businessName?.message}>
          <input className="field" placeholder="Boutique or store name" autoComplete="organization" {...register("businessName")} />
        </Field>
        <Field label="Customer name" error={errors.customerName?.message}>
          <input className="field" placeholder="Your full name" autoComplete="name" {...register("customerName")} />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <input className="field" type="tel" placeholder="+91 98765 43210" autoComplete="tel" {...register("phone")} />
        </Field>
        <Field label="City" error={errors.city?.message}>
          <input className="field" placeholder="e.g. Bengaluru, Surat" autoComplete="address-level2" {...register("city")} />
        </Field>
        <Field label="Product category" error={errors.category?.message}>
          <select className="field" {...register("category")}>
            <option value="">Select category…</option>
            {categories.map((c) => <option key={c.id}>{c.name}</option>)}
            <option>Mixed assortment</option>
          </select>
        </Field>
        <Field label="Approximate quantity" error={errors.quantity?.message}>
          <input className="field" type="number" min={1} placeholder="e.g. 25" inputMode="numeric" {...register("quantity")} />
        </Field>
        <Field label="Message (optional)" className="sm:col-span-2" error={errors.message?.message}>
          <textarea className="field min-h-28 resize-y" placeholder="Preferred weaves, price range, or timeline..." {...register("message")} />
        </Field>
        <button className="btn btn-primary sm:col-span-2" disabled={isSubmitting}>Preview WhatsApp enquiry</button>
      </form>
    </>
  );
}
