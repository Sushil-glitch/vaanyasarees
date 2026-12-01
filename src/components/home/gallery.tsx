"use client";
import { useState } from "react";
import { Instagram } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { Dialog } from "@/components/ui/dialog";
import { useStore } from "@/hooks/use-store";
import { settingsStore } from "@/services/settings";

export function HomeGallery({ images }: { images: string[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const { instagram } = useStore(settingsStore);
  return (
    <>
      <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-6">
        {images.map((src, i) => (
          <li key={src}>
            <button type="button" className="group block w-full" aria-label={`Open gallery image ${i + 1}`} onClick={() => setOpen(src)}>
              <Photo src={src} sizes="(min-width:1024px) 17vw, 50vw" className="aspect-square" imgClassName="transition-transform duration-700 group-hover:scale-110" />
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-8 text-center">
        <a href={instagram} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><Instagram className="size-4" /> Follow on Instagram</a>
      </div>
      <Dialog open={open !== null} onClose={() => setOpen(null)} title="Gallery" variant="modal">
        {open && <Photo src={open} sizes="100vw" className="h-[70dvh] w-full" fit="contain" />}
      </Dialog>
    </>
  );
}
