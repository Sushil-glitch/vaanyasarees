import { useCallback, useState } from "react";
import { altFor } from "@/data/images";
import { cx } from "@/lib/format";
import imageLoader from "@/lib/image-loader";

interface Props {
  src: string;
  alt?: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fit?: "cover" | "contain";
}

const WIDTHS = [400, 800, 1200, 1600];

function buildSrcSet(src: string): string | undefined {
  if (!/^https:\/\/images\.(pexels|unsplash)\.com\//.test(src)) return undefined;
  return WIDTHS.map((w) => `${imageLoader({ src, width: w })} ${w}w`).join(", ");
}

/** Fills a sized parent. Shows a woven brand panel while loading or if the photo fails. */
export function Photo({ src, alt, sizes, className, imgClassName, priority, fit = "cover" }: Props) {
  const [failedSrc, setFailedSrc] = useState("");
  const failed = !src || failedSrc === src;
  const label = alt ?? altFor(src, "Saree photograph");
  const isContain = fit === "contain" || Boolean(imgClassName?.includes("object-contain"));

  // Catches images that failed before React attached onError.
  const check = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth === 0 && img.getAttribute("src")) setFailedSrc(src);
  }, [src]);

  const resolvedSrc = src ? imageLoader({ src, width: priority ? 1400 : 1000 }) : "";
  const srcSet = src ? buildSrcSet(src) : undefined;

  return (
    <div className={cx(isContain ? "bg-transparent" : "weave", "relative overflow-hidden", className ?? "size-full")}>
      {failed ? (
        <div role="img" aria-label={label} className="weave absolute inset-0 flex items-center justify-center p-2">
          <span className="border border-gold/60 bg-burgundy/80 px-2 py-1 text-center font-serif text-sm text-gold">Akshara</span>
        </div>
      ) : (
        <img
          ref={check}
          src={resolvedSrc}
          srcSet={srcSet}
          sizes={sizes}
          alt={label}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : undefined}
          className={cx(
            "absolute inset-0 size-full",
            isContain ? "object-contain object-center" : "object-cover object-[50%_20%]",
            imgClassName
          )}
          onError={() => setFailedSrc(src)}
        />
      )}
    </div>
  );
}
