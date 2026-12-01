"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { contactSchema } from "./schemas";
import { Ready } from "./ready";
import { Field } from "@/components/ui/field";
import { useStore } from "@/hooks/use-store";
import { enquiryService } from "@/services/enquiries";
import { settingsStore } from "@/services/settings";
import { formMessage } from "@/lib/whatsapp";

type Values = z.infer<typeof contactSchema>;

export function ContactForm() {
  const settings = useStore(settingsStore);
  const [data, setData] = useState<Values | null>(null);
  const [show, setShow] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({
    resolver: zodResolver(contactSchema), defaultValues: { name: "", phone: "", email: "", message: "" },
  });
  const message = data && formMessage(`Hello ${settings.businessName},`, [["Name", data.name], ["Phone", data.phone], ["Email", data.email], ["Message", data.message]]);

  return (
    <>
      {show && message && data && (
        <Ready number={settings.whatsappNumber} message={message} onEdit={() => setShow(false)}
          onSend={() => enquiryService.record({ source: "contact", type: "retail", customerName: data.name, phone: data.phone, message: data.message, lines: [] })} />
      )}
      <form noValidate hidden={show} className="grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit((v) => { setData(v); setShow(true); })}>
        <Field label="Name" error={errors.name?.message}>
          <input className="field" placeholder="Your full name" autoComplete="name" {...register("name")} />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <input className="field" type="tel" placeholder="+91 98765 43210" autoComplete="tel" {...register("phone")} />
        </Field>
        <Field label="Email (optional)" className="sm:col-span-2" error={errors.email?.message}>
          <input className="field" type="email" placeholder="you@example.com" autoComplete="email" {...register("email")} />
        </Field>
        <Field label="Message" className="sm:col-span-2" error={errors.message?.message}>
          <textarea className="field min-h-32 resize-y" placeholder="Share the saree style, colour, or occasion you have in mind..." {...register("message")} />
        </Field>
        <button className="btn btn-primary sm:col-span-2" disabled={isSubmitting}>Preview WhatsApp message</button>
      </form>
    </>
  );
}
