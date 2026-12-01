import { useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { Header } from "./header";
import { Footer } from "./footer";
import { BagDrawer } from "@/components/enquiry/bag-drawer";
import { useStore } from "@/hooks/use-store";
import { settingsStore } from "@/services/settings";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Keeps streamed page content from being a direct child of <main>. Without this,
 * React intermittently reports hydration error #418 when the page payload
 * arrives while hydration is already running.
 */
function Slot({ children }: { children: ReactNode }) {
  return children;
}

/** Storefront chrome. /admin has its own layout. */
export function Shell({ children }: { children: ReactNode }) {
  const { pathname: path } = useLocation();
  const s = useStore(settingsStore);
  if (path.startsWith("/admin")) return <>{children}</>;
  const onProduct = path.startsWith("/products/");
  return (
    <div className="site-bg">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[80] focus:bg-gold focus:p-3">Skip to content</a>
      <Header />
      <main id="main" className="min-h-[60vh]"><Slot>{children}</Slot></main>
      <Footer />
      {!onProduct && (
        <a href={whatsappUrl(s.whatsappNumber, `Hello ${s.businessName}, I would like to know more about your sarees.`)} target="_blank" rel="noopener noreferrer"
          aria-label="Chat on WhatsApp" className="fixed bottom-4 right-4 z-30 flex size-14 items-center justify-center rounded-full border border-gold bg-[#1f6f4a] text-white shadow-lg">
          <MessageCircle className="size-6" />
        </a>
      )}
      <BagDrawer />
    </div>
  );
}
