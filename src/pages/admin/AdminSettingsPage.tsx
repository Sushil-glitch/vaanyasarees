"use client";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ImageField } from "@/components/admin/image-field";
import { AdminTitle, Confirm } from "@/components/admin/ui";
import { Field } from "@/components/ui/field";
import { useUI } from "@/context/ui-context";
import { useStore } from "@/hooks/use-store";
import { categoryStore, productStore } from "@/services/catalog";
import { bagStore, enquiryStore, wishlistStore } from "@/services/enquiries";
import { contentStore, settingsStore } from "@/services/settings";
import type { BusinessSettings } from "@/types";

const link = z.union([z.literal(""), z.string().trim().url("Enter a full https:// address").startsWith("https://", "Must start with https://")]);
const schema = z.object({
  businessName: z.string().trim().min(2, "Required").max(40),
  logo: z.string(),
  whatsappNumber: z.string().trim().regex(/^\d{10,15}$/, "Country code + number, digits only (e.g. 91XXXXXXXXXX)"),
  phone: z.string().trim().min(5, "Required").max(30),
  email: z.string().trim().email("Enter a valid email"),
  address: z.string().trim().min(5, "Required").max(200),
  hours: z.string().trim().max(100),
  instagram: link, facebook: link, youtube: link,
  showPrices: z.boolean(),
});

function Editor({ initial }: { initial: BusinessSettings }) {
  const { toast } = useUI();
  const [failure, setFailure] = useState("");
  const { register, handleSubmit, control, formState: { errors } } = useForm<BusinessSettings>({ resolver: zodResolver(schema), defaultValues: initial });
  const input = (name: Exclude<keyof BusinessSettings, "showPrices" | "logo">, label: string) => (
    <Field label={label} error={errors[name]?.message}><input className="field" {...register(name)} /></Field>
  );
  return (
    <form noValidate className="card grid gap-4 p-5 sm:grid-cols-2" onSubmit={handleSubmit((v) => {
      if (settingsStore.set(v)) { setFailure(""); toast("Settings saved"); } else setFailure("Could not save. Browser storage is full or blocked.");
    })}>
      {input("businessName", "Business name")}
      {input("whatsappNumber", "WhatsApp number")}
      {input("phone", "Phone")}
      {input("email", "Email")}
      {input("address", "Address")}
      {input("hours", "Opening hours")}
      {input("instagram", "Instagram link")}
      {input("facebook", "Facebook link")}
      {input("youtube", "YouTube link")}
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="size-5 accent-maroon" {...register("showPrices")} /> Show prices on the website</label>
      <div className="sm:col-span-2">
        <Controller control={control} name="logo" render={({ field }) => <ImageField logo label="Logo (blank uses the text wordmark)" value={field.value ? [field.value] : []} onChange={(v) => field.onChange(v[0] ?? "")} />} />
      </div>
      {failure && <p role="alert" className="text-sm text-red-700 sm:col-span-2">{failure}</p>}
      <button className="btn btn-primary sm:col-span-2">Save settings</button>
    </form>
  );
}

export default function Page() {
  const settings = useStore(settingsStore);
  const { toast } = useUI();
  const [version, setVersion] = useState(0);
  const [confirm, setConfirm] = useState(false);
  return (
    <>
      <AdminTitle title="Business settings" text="For permanent defaults for every visitor, edit src/data/settings.ts." />
      <Editor key={version} initial={settings} />
      <section className="mt-8 border border-red-300 p-5">
        <h2 className="text-2xl">Reset demo data</h2>
        <p className="mb-3 mt-1 text-sm">Restores products, categories, enquiries, settings and content, and empties the bag and wishlist.</p>
        <button type="button" className="btn btn-outline" onClick={() => setConfirm(true)}>Reset everything</button>
      </section>
      <Confirm open={confirm} title="Reset all demo data?" text="All changes saved in this browser will be lost." action="Reset" onCancel={() => setConfirm(false)}
        onConfirm={() => {
          [productStore, categoryStore, enquiryStore, bagStore, wishlistStore, settingsStore, contentStore].forEach((s) => s.reset());
          setVersion((v) => v + 1); setConfirm(false); toast("Demo data restored");
        }} />
    </>
  );
}
