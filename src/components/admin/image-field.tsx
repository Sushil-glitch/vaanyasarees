"use client";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { readImage } from "@/lib/read-image";

/** One or many images, by https URL or file upload, with previews. */
export function ImageField({ label, value, onChange, multiple, error, logo }: { label: string; value: string[]; onChange: (v: string[]) => void; multiple?: boolean; error?: string; logo?: boolean }) {
  const [url, setUrl] = useState("");
  const [problem, setProblem] = useState("");
  const add = (items: string[]) => { setProblem(""); onChange(multiple ? [...value, ...items] : items.slice(-1)); };
  const addUrl = () => {
    if (!/^https:\/\/\S+$/.test(url.trim())) return setProblem("Enter a full https:// image address.");
    add([url.trim()]);
    setUrl("");
  };
  return (
    <fieldset className="min-w-0">
      <legend className="label">{label}</legend>
      {value.length > 0 && (
        <ul className="mb-2 flex flex-wrap gap-2">
          {value.map((src, i) => (
            <li key={src.slice(-60) + i} className="w-24">
              {logo
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={src} alt="Logo preview" className="h-16 w-24 border border-beige bg-white object-contain" />
                : <Photo src={src} alt={`${label} preview ${i + 1}`} sizes="96px" className="aspect-[3/4]" />}
              <button type="button" className="flex min-h-9 w-full items-center justify-center gap-1 text-xs text-maroon" aria-label={`Remove image ${i + 1}`} onClick={() => onChange(value.filter((_, n) => n !== i))}><Trash2 className="size-3" /> Remove</button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex gap-2">
        <input className="field min-w-0" aria-label={`${label} URL`} placeholder="https://…" value={url} onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addUrl(); } }} />
        <button type="button" className="btn btn-outline" onClick={addUrl}>Add</button>
      </div>
      <input type="file" accept="image/jpeg,image/png,image/webp" multiple={multiple} aria-label={`Upload ${label}`} className="mt-2 block w-full text-sm"
        onChange={async (e) => {
          const input = e.currentTarget;
          try {
            add(await Promise.all([...(input.files ?? [])].map((f) => readImage(f, logo ? 320 : 900, logo ? "image/png" : "image/jpeg"))));
          } catch (err) {
            setProblem(err instanceof Error ? err.message : "Could not read that image.");
          }
          input.value = "";
        }} />
      {(problem || error) && <p role="alert" className="mt-1 text-xs text-red-700">{problem || error}</p>}
    </fieldset>
  );
}
