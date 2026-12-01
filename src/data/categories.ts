import type { Category, Collection } from "@/types";
import { photos } from "./images";

export const seedCategories: Category[] = [
  { id: "kanchipuram", name: "Kanchipuram", description: "Rich mulberry silk with bold zari borders from the South.", image: photos.kanchiCloseUp.src },
  { id: "banarasi", name: "Banarasi", description: "Brocade silks inspired by the looms of Varanasi.", image: photos.blueBanarasi.src },
  { id: "soft-silk", name: "Soft Silk", description: "Light, fluid silk that drapes with ease.", image: photos.pinkSilk.src },
  { id: "mysore-silk", name: "Mysore Silk", description: "Smooth, understated silk with a fine gold edge.", image: photos.purpleGold.src },
  { id: "cotton", name: "Cotton", description: "Breathable weaves for warm days and long hours.", image: photos.yellowGarden.src },
  { id: "designer", name: "Designer", description: "Contemporary colour and embellishment.", image: photos.lavender.src },
  { id: "wedding", name: "Wedding", description: "Bridal reds and golds for the grandest day.", image: photos.bridalRedGold.src },
  { id: "festive", name: "Festive", description: "Joyful colour for celebrations and pujas.", image: photos.orangeSeated.src },
];

export const seedCollections: Collection[] = [
  { id: "bridal", title: "The Bridal Edit", subtitle: "Red, gold and heirloom zari", image: photos.bridalRedGoldTwo.src, href: "/products?category=wedding" },
  { id: "south", title: "Southern Silks", subtitle: "Kanchipuram weaves", image: photos.kanchiColours.src, href: "/products?category=kanchipuram" },
  { id: "pastel", title: "Pastel Reverie", subtitle: "Soft shades, modern drapes", image: photos.pinkSilkIndoor.src, href: "/products?category=designer" },
  { id: "festive", title: "Festival of Colour", subtitle: "Dressed for celebration", image: photos.yellowGold.src, href: "/products?category=festive" },
];
