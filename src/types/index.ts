export type StockStatus = "in-stock" | "low-stock" | "made-to-order" | "out-of-stock";

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  categoryId: string;
  fabric: string;
  colour: string;
  occasions: string[];
  /** Indian rupees. null = no price set. */
  price: number | null;
  showPrice: boolean;
  stockStatus: StockStatus;
  stockQty: number;
  images: string[];
  description: string;
  createdAt: string;
  isNew: boolean;
}

export interface Category { id: string; name: string; description: string; image: string }

export interface Collection {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
}

export type EnquiryType = "retail" | "wholesale";
export type EnquiryStatus = "new" | "contacted" | "quoted" | "closed";

export interface EnquiryLine { productId: string; name: string; sku: string; quantity: number; price: number | null }

export interface Enquiry {
  id: string;
  createdAt: string;
  source: "bag" | "product" | "wholesale" | "contact";
  type: EnquiryType;
  customerName: string;
  phone: string;
  message: string;
  lines: EnquiryLine[];
  status: EnquiryStatus;
  isDemo?: boolean;
}

export interface BagItem { productId: string; quantity: number }

export interface BusinessSettings {
  businessName: string;
  logo: string;
  whatsappNumber: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
  instagram: string;
  facebook: string;
  youtube: string;
  showPrices: boolean;
}

export interface SiteContent {
  announcement: string;
  heroTitle: string;
  heroText: string;
  heroImage: string;
  wholesaleTitle: string;
  wholesaleText: string;
  wholesaleImage: string;
  retailTitle: string;
  retailText: string;
  retailImage: string;
}
