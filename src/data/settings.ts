import type { BusinessSettings, SiteContent } from "@/types";
import { photos } from "./images";

/**
 * CENTRAL BUSINESS SETTINGS — edit here before launch.
 * (The /admin screens override these in the current browser only.)
 */
export const PLACEHOLDER_WHATSAPP = "910000000000";

export const defaultSettings: BusinessSettings = {
  businessName: "Vanya Sarees",
  logo: "",
  whatsappNumber: PLACEHOLDER_WHATSAPP, // country code + number, digits only
  phone: "+91 00000 00000",
  email: "hello@example.com",
  address: "Your shop address, Street, City, State – PIN",
  hours: "Monday to Saturday, 10 am – 8 pm",
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  youtube: "https://www.youtube.com/",
  showPrices: true,
};

export const defaultContent: SiteContent = {
  announcement: "Wholesale & retail orders welcome — enquire on WhatsApp",
  heroTitle: "Elegance Woven Into Every Thread",
  heroText: "Discover timeless Indian sarees that celebrate tradition, craftsmanship and extraordinary beauty.",
  heroImage: photos.redOutdoor.src,
  wholesaleTitle: "Stock your store with confidence",
  wholesaleText: "Curated assortments for boutiques, retailers and resellers. Tell us your categories and quantities and we will share options and rates.",
  wholesaleImage: photos.kanchiStack.src,
  retailTitle: "Find the saree for your moment",
  retailText: "From everyday cottons to bridal silks. Shortlist your favourites and ask us about availability on WhatsApp.",
  retailImage: photos.mirror.src,
};
