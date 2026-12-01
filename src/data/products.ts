import type { Product, StockStatus } from "@/types";
import { photos, type PhotoKey } from "./images";

type Row = [string, string, string, string, string, string[], number | null, StockStatus, PhotoKey[], string];

// name, sku, category, fabric, colour, occasions, price, stock, photos, description
const rows: Row[] = [
  ["Rajwadi Crimson Bridal Silk", "AK-WD-001", "wedding", "Pure Silk", "Red", ["Wedding"], 18500, "in-stock", ["bridalRedGold", "bridalRedGoldTwo", "paisleyZari"], "A ceremonial crimson silk with dense gold-toned zari, made to be the centre of a wedding morning."],
  ["Meenakshi Temple Border Kanchipuram", "AK-KP-002", "kanchipuram", "Mulberry Silk", "Multicolour", ["Wedding", "Festive"], 14200, "in-stock", ["kanchiCloseUp", "kanchiStack", "kanchiColours"], "Contrast temple borders and a substantial drape in the Kanchipuram tradition."],
  ["Neelambari Banarasi Brocade", "AK-BN-003", "banarasi", "Banarasi Silk", "Blue", ["Wedding", "Reception"], 11800, "low-stock", ["blueBanarasi", "bluePortrait", "paisleyZari"], "Deep blue brocade with floral motifs picked out in warm gold."],
  ["Gulabi Soft Silk", "AK-SS-004", "soft-silk", "Soft Silk", "Pink", ["Festive", "Party"], 5400, "in-stock", ["pinkSilk", "pinkSilkIndoor", "pinkSilkDetail"], "A rose-pink soft silk that is light on the shoulder and rich in the light."],
  ["Jamuni Mysore Silk", "AK-MS-005", "mysore-silk", "Mysore Silk", "Purple", ["Festive", "Office"], 7600, "in-stock", ["purpleGold", "tealPurple"], "Fluid purple silk finished with a restrained gold edge."],
  ["Haldi Handloom Cotton", "AK-CT-006", "cotton", "Cotton", "Yellow", ["Casual", "Festive"], 1850, "in-stock", ["yellowGarden", "yellowForest"], "A sunny, breathable cotton for daytime functions and easy wear."],
  ["Lavanya Lavender Designer Drape", "AK-DS-007", "designer", "Silk Blend", "Lavender", ["Reception", "Party"], 6900, "in-stock", ["lavender", "pinkSilkDetail"], "A pastel lavender drape with a contemporary, quiet elegance."],
  ["Kesari Festive Silk", "AK-FS-008", "festive", "Art Silk", "Orange", ["Festive"], 3200, "in-stock", ["orangeSeated", "orangePortrait", "orangeMarket"], "Saffron warmth for festival evenings and family celebrations."],
  ["Sindoor Heritage Bridal", "AK-WD-009", "wedding", "Pure Silk", "Red", ["Wedding"], null, "made-to-order", ["brideRed", "bridalLookingDown", "redCloseUp"], "A made-to-order bridal saree. Share your wedding date and preferences for a quote."],
  ["Panna Green Kanchipuram", "AK-KP-010", "kanchipuram", "Mulberry Silk", "Green", ["Wedding", "Festive"], 12900, "in-stock", ["greenSilver", "greenJewels", "kanchiCloseUp"], "An emerald silk with a classic South Indian character."],
  ["Mayura Teal Banarasi", "AK-BN-011", "banarasi", "Banarasi Silk", "Teal", ["Reception", "Festive"], 9800, "in-stock", ["tealPurple", "tealFabric"], "Peacock tones of teal and purple in a lustrous weave."],
  ["Kamalini Pink and Blue Soft Silk", "AK-SS-012", "soft-silk", "Soft Silk", "Pink", ["Party", "Festive"], 4800, "low-stock", ["pinkBlue", "pinkPorch"], "Pink softened with blue accents, an easy choice for evening gatherings."],
  ["Swarna Yellow Mysore Silk", "AK-MS-013", "mysore-silk", "Mysore Silk", "Yellow", ["Festive", "Wedding"], 8200, "in-stock", ["yellowGold", "yellowPink"], "Golden-yellow silk with a smooth hand and a fine border."],
  ["Shweta Red Border Cotton", "AK-CT-014", "cotton", "Cotton", "White", ["Casual", "Office", "Festive"], 2100, "in-stock", ["whiteRed"], "The timeless pairing of white cotton and a red border."],
  ["Sandhya Rose and Amber Designer", "AK-DS-015", "designer", "Georgette", "Pink", ["Party", "Reception"], 4500, "in-stock", ["pinkOrange", "pinkPorch"], "Sunset shades of pink and orange in a graceful modern drape."],
  ["Utsav Ruby Festive Saree", "AK-FS-016", "festive", "Art Silk", "Red", ["Festive", "Party"], 2900, "out-of-stock", ["redOutdoor", "redRustic", "redIndoor"], "A ruby festive saree with gold accents. Ask us about the next batch."],
];

export const slugify = (value: string) =>
  value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export const seedProducts: Product[] = rows.map(
  ([name, sku, categoryId, fabric, colour, occasions, price, stockStatus, imgs, description], i) => ({
    id: sku.toLowerCase(),
    slug: slugify(name),
    sku, name, categoryId, fabric, colour, occasions, price,
    showPrice: price !== null && categoryId !== "kanchipuram",
    stockStatus,
    stockQty: stockStatus === "out-of-stock" || stockStatus === "made-to-order" ? 0 : stockStatus === "low-stock" ? 3 : 12 + i,
    images: imgs.map((k) => photos[k].src),
    description,
    createdAt: new Date(Date.UTC(2026, 10, 28 - i)).toISOString(),
    isNew: i < 8,
  }),
);
