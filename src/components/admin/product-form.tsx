"use client";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ImageField } from "./image-field";
import { Field } from "@/components/ui/field";
import { useStore } from "@/hooks/use-store";
import { categoryStore, productService } from "@/services/catalog";
import { stockLabel } from "@/lib/format";
import type { Product, StockStatus } from "@/types";

const need = (label: string) => z.string().trim().min(1, `${label} is required`).max(120);
const schema = z.object({
  name: need("Name"), sku: need("SKU"), categoryId: need("Category"), fabric: need("Fabric"), colour: need("Colour"),
  occasions: need("At least one occasion"),
  price: z.string().trim().regex(/^\d{0,8}$/, "Whole rupees only"),
  showPrice: z.boolean(), isNew: z.boolean(),
  stockStatus: z.enum(["in-stock", "low-stock", "made-to-order", "out-of-stock"]),
  stockQty: z.coerce.number().int("Whole numbers only").min(0, "Cannot be negative").max(100000),
  images: z.array(z.string()).min(1, "Add at least one image"),
  description: z.string().trim().min(10, "Write at least 10 characters").max(1000),
});
type Values = z.infer<typeof schema>;

export function ProductForm({ product, onDone }: { product?: Product; onDone: () => void }) {
  const categories = useStore(categoryStore);
  const [failure, setFailure] = useState("");
  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: product
      ? { ...product, occasions: product.occasions.join(", "), price: product.price?.toString() ?? "" }
      : { name: "", sku: "", categoryId: "", fabric: "", colour: "", occasions: "", price: "", showPrice: true, isNew: true, stockStatus: "in-stock", stockQty: 1, images: [], description: "" },
  });

  const submit = handleSubmit(async (v) => {
    const result = await productService.save({
      ...v,
      occasions: v.occasions.split(",").map((s) => s.trim()).filter(Boolean),
      price: v.price ? Number(v.price) : null,
    }, product?.id);
    if (result.ok) onDone(); else setFailure(result.error);
  });

  return (
    <form noValidate onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <Field label="Product name" error={errors.name?.message}><input className="field" {...register("name")} /></Field>
      <Field label="SKU" error={errors.sku?.message}><input className="field" {...register("sku")} /></Field>
      <Field label="Category" error={errors.categoryId?.message}>
        <select className="field" {...register("categoryId")}><option value="">Select…</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
      </Field>
      <Field label="Fabric" error={errors.fabric?.message}><input className="field" {...register("fabric")} /></Field>
      <Field label="Colour" error={errors.colour?.message}><input className="field" {...register("colour")} /></Field>
      <Field label="Occasions" hint="Separate with commas" error={errors.occasions?.message}><input className="field" {...register("occasions")} /></Field>
      <Field label="Price (₹)" hint="Leave blank for Enquire for Price" error={errors.price?.message}><input className="field" inputMode="numeric" {...register("price")} /></Field>
      <Field label="Stock status">
        <select className="field" {...register("stockStatus")}>{(Object.keys(stockLabel) as StockStatus[]).map((k) => <option key={k} value={k}>{stockLabel[k]}</option>)}</select>
      </Field>
      <Field label="Stock quantity" error={errors.stockQty?.message}><input className="field" type="number" min={0} {...register("stockQty")} /></Field>
      <div className="flex flex-col justify-center gap-2 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" className="size-5 accent-maroon" {...register("showPrice")} /> Show price publicly</label>
        <label className="flex items-center gap-2"><input type="checkbox" className="size-5 accent-maroon" {...register("isNew")} /> Mark as new arrival</label>
      </div>
      <Field label="Description" className="sm:col-span-2" error={errors.description?.message}><textarea className="field min-h-24" {...register("description")} /></Field>
      <div className="sm:col-span-2">
        <Controller control={control} name="images" render={({ field }) => <ImageField label="Product images" multiple value={field.value} onChange={field.onChange} error={errors.images?.message} />} />
      </div>
      {failure && <p role="alert" className="text-sm text-red-700 sm:col-span-2">{failure}</p>}
      <button className="btn btn-primary sm:col-span-2" disabled={isSubmitting}>{product ? "Save changes" : "Add product"}</button>
    </form>
  );
}
