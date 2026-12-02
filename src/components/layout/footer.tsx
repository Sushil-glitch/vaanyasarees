import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./logo";
import { SocialLinks } from "@/components/ui/social";
import { useStore } from "@/hooks/use-store";
import { categoryStore } from "@/services/catalog";
import { settingsStore } from "@/services/settings";

export function Footer() {
  const s = useStore(settingsStore);
  const categories = useStore(categoryStore);
  const heading = "mb-4 text-xl text-gold";
  return (
    <footer className="hero-bg relative isolate overflow-hidden border-t-4 border-gold text-ivory/85">
      <div
        aria-hidden
        className="hero-pattern pointer-events-none absolute inset-0 opacity-[0.18] [mask-image:radial-gradient(ellipse_95%_90%_at_50%_50%,black_25%,rgba(0,0,0,0.45)_75%,transparent_100%)]"
      />
      <div className="wrap relative z-10 grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo settings={s} light />
          <p className="text-sm leading-relaxed">Indian sarees for wholesale and retail customers. Enquire and order on WhatsApp.</p>
          <SocialLinks settings={s} />
        </div>
        <div>
          <h2 className={heading}>Sarees</h2>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {categories.map((c) => <li key={c.id}><Link className="hover:text-gold" to={`/products?category=${c.id}`}>{c.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className={heading}>Explore</h2>
          <ul className="space-y-2 text-sm">
            {[["/collections", "Collections"], ["/wholesale", "Wholesale"], ["/about", "About us"], ["/contact", "Contact"], ["/wishlist", "Wishlist"], ["/enquiry", "Enquiry bag"]].map(([href, label]) => (
              <li key={href}><Link className="hover:text-gold" to={href}>{label}</Link></li>
            ))}
          </ul>
        </div>
        <address className="not-italic">
          <h2 className={heading}>Contact</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="size-4 shrink-0 text-gold" aria-hidden />{s.address}</li>
            <li className="flex gap-2"><Phone className="size-4 shrink-0 text-gold" aria-hidden /><a href={`tel:${s.phone.replace(/\s/g, "")}`}>{s.phone}</a></li>
            <li className="flex gap-2 break-all"><Mail className="size-4 shrink-0 text-gold" aria-hidden /><a href={`mailto:${s.email}`}>{s.email}</a></li>
            <li className="pl-6">{s.hours}</li>
          </ul>
        </address>
      </div>
      <p className="relative z-10 border-t border-ivory/15 px-4 py-5 text-center text-xs">© {new Date().getFullYear()} {s.businessName}. All rights reserved.</p>
    </footer>
  );
}
