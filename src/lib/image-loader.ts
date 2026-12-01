export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (!/^https:\/\/images\.(pexels|unsplash)\.com\//.test(src)) {
    // data: URLs and other hosts (admin-supplied) are used as they are.
    return src.startsWith("data:") ? src : `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
  }
  const url = new URL(src);
  url.search = "";
  url.searchParams.set("auto", url.hostname.includes("pexels") ? "compress" : "format");
  if (url.hostname.includes("pexels")) url.searchParams.set("cs", "tinysrgb");
  else url.searchParams.set("fit", "crop");
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  return url.toString();
}
