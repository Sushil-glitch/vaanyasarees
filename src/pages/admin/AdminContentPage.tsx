"use client";
import { useState } from "react";
import { ImageField } from "@/components/admin/image-field";
import { AdminTitle, Confirm } from "@/components/admin/ui";
import { useUI } from "@/context/ui-context";
import { useStore } from "@/hooks/use-store";
import { contentStore } from "@/services/settings";
import type { SiteContent } from "@/types";

type TextKey = "announcement" | "heroTitle" | "heroText" | "wholesaleTitle" | "wholesaleText" | "retailTitle" | "retailText";
type ImageKey = "heroImage" | "wholesaleImage" | "retailImage";

function Editor({ initial }: { initial: SiteContent }) {
  const { toast } = useUI();
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const text = (key: TextKey, label: string, long?: boolean) => {
    const props = { className: "field", value: form[key], maxLength: long ? 300 : 90, onChange: (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value }) };
    return <label className="block"><span className="label">{label}</span>{long ? <textarea {...props} /> : <input {...props} />}</label>;
  };
  const image = (key: ImageKey, label: string) => <ImageField label={label} value={form[key] ? [form[key]] : []} onChange={(v) => setForm((f) => ({ ...f, [key]: v[0] ?? "" }))} />;
  const group = "card space-y-4 p-5";
  return (
    <form className="space-y-5" onSubmit={(e) => {
      e.preventDefault();
      if (!form.heroTitle.trim() || !form.heroImage) return setError("The hero needs a headline and an image.");
      setError("");
      if (contentStore.set(form)) toast("Content saved"); else setError("Could not save. Browser storage is full — use a smaller image.");
    }}>
      <section className={group}><h2 className="text-2xl">Hero</h2>{text("announcement", "Announcement bar (blank hides it)")}{text("heroTitle", "Headline")}{text("heroText", "Supporting text", true)}{image("heroImage", "Hero image")}</section>
      <section className={group}><h2 className="text-2xl">Wholesale banner</h2>{text("wholesaleTitle", "Wholesale title")}{text("wholesaleText", "Wholesale text", true)}{image("wholesaleImage", "Wholesale image")}</section>
      <section className={group}><h2 className="text-2xl">Retail banner</h2>{text("retailTitle", "Retail title")}{text("retailText", "Retail text", true)}{image("retailImage", "Retail image")}</section>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button className="btn btn-primary w-full sm:w-auto">Save content</button>
    </form>
  );
}

export default function Page() {
  const content = useStore(contentStore);
  const { toast } = useUI();
  const [version, setVersion] = useState(0);
  const [confirm, setConfirm] = useState(false);
  return (
    <>
      <AdminTitle title="Homepage content" action={<button type="button" className="btn btn-outline" onClick={() => setConfirm(true)}>Restore defaults</button>} />
      <Editor key={version} initial={content} />
      <Confirm open={confirm} title="Restore default content?" text="Your hero and banner edits will be discarded." action="Restore"
        onCancel={() => setConfirm(false)} onConfirm={() => { contentStore.reset(); setVersion((v) => v + 1); setConfirm(false); toast("Defaults restored"); }} />
    </>
  );
}
