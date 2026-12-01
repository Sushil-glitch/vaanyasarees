// Confirms every photo URL in src/data/images.ts responds with an image.
import { readFileSync } from "node:fs";
const source = readFileSync(new URL("../src/data/images.ts", import.meta.url), "utf8");
const urls = [
  ...[...source.matchAll(/px\((\d+),/g)].map((m) => `https://images.pexels.com/photos/${m[1]}/pexels-photo-${m[1]}.jpeg?w=200`),
  ...[...source.matchAll(/un\("([^"]+)",/g)].map((m) => `https://images.unsplash.com/${m[1]}?w=200`),
];
let failed = 0;
for (const url of urls) {
  try {
    const res = await fetch(url, { method: "GET" });
    if (!res.ok || !res.headers.get("content-type")?.startsWith("image/")) throw new Error(`HTTP ${res.status}`);
  } catch (error) {
    failed++;
    console.log(`FAIL ${url} (${error.message})`);
  }
}
console.log(`${urls.length - failed}/${urls.length} photos OK`);
process.exit(failed ? 1 : 0);
