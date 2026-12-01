"use client";
import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { Dialog } from "@/components/ui/dialog";
import { cx } from "@/lib/format";

export function Gallery({ images, name }: { images: string[]; name: string }) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 30%");
  const [large, setLarge] = useState(false);
  const i = Math.min(index, images.length - 1);
  const step = (d: number) => setIndex((i + d + images.length) % images.length);

  const move = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div className="flex min-w-0 flex-col gap-3 sm:flex-row-reverse">
      <div className="relative min-w-0 flex-1">
        <button type="button" aria-label="Enlarge image" className="block w-full cursor-zoom-in" onClick={() => setLarge(true)}
          onPointerEnter={(e) => e.pointerType === "mouse" && setZoom(true)} onPointerLeave={() => setZoom(false)} onMouseMove={move}>
          <div className="aspect-[3/4] overflow-hidden">
            <div className="size-full transition-transform duration-300" style={{ transform: zoom ? "scale(2)" : "none", transformOrigin: origin }}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={images[i]} className="size-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Photo src={images[i]} sizes="(min-width:1024px) 50vw, 100vw" priority />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </button>
        <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1 bg-ivory/95 px-2 py-1 text-xs"><ZoomIn className="size-3.5" /> Hover or tap to zoom</span>
      </div>
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto p-1 sm:w-24 sm:flex-col" role="group" aria-label="Product images">
          {images.map((src, n) => (
            <button key={src + n} type="button" aria-label={`Show image ${n + 1}`} aria-pressed={n === i} onClick={() => setIndex(n)}
              className={cx("w-18 shrink-0 border-2 sm:w-full", n === i ? "border-gold" : "border-transparent")}>
              <Photo src={src} sizes="90px" className="aspect-[3/4]" />
            </button>
          ))}
        </div>
      )}
      <Dialog open={large} onClose={() => setLarge(false)} title={name} variant="modal">
        <Photo src={images[i]} alt={`${name}, image ${i + 1}`} sizes="100vw" className="h-[68dvh] w-full" fit="contain" />
        {images.length > 1 && (
          <div className="mt-3 flex items-center justify-center gap-4">
            <button type="button" className="icon-btn border border-maroon" onClick={() => step(-1)} aria-label="Previous image"><ChevronLeft className="size-5" /></button>
            <span className="text-sm">{i + 1} / {images.length}</span>
            <button type="button" className="icon-btn border border-maroon" onClick={() => step(1)} aria-label="Next image"><ChevronRight className="size-5" /></button>
          </div>
        )}
      </Dialog>
    </div>
  );
}
