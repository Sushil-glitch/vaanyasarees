import { Link } from "react-router-dom";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SocialLinks } from "@/components/ui/social";
import { useStore } from "@/hooks/use-store";
import { settingsStore } from "@/services/settings";
import { whatsappUrl } from "@/lib/whatsapp";

export function ContactDetails() {
  const s = useStore(settingsStore);
  const rows = [
    { Icon: Phone, label: "Phone", value: s.phone, href: `tel:${s.phone.replace(/\s/g, "")}` },
    { Icon: MessageCircle, label: "WhatsApp", value: `+${s.whatsappNumber}`, href: whatsappUrl(s.whatsappNumber, `Hello ${s.businessName}`) },
    { Icon: Mail, label: "Email", value: s.email, href: `mailto:${s.email}` },
    { Icon: MapPin, label: "Address", value: s.address },
    { Icon: Clock, label: "Hours", value: s.hours },
  ];
  return (
    <div className="space-y-6">
      <div className="card border-gold/30 bg-white/85 p-6 shadow-xs backdrop-blur-xs sm:p-8">
        <p className="eyebrow">Reach us directly</p>
        <h2 className="mt-2 text-2xl text-burgundy sm:text-3xl">Showroom &amp; Concierge</h2>
        <ul className="mt-6 space-y-4">
          {rows.map(({ Icon, label, value, href }) => (
            <li key={label} className="flex items-start gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-gold/45 bg-ivory text-maroon">
                <Icon className="size-4" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="label !mb-0.5">{label}</p>
                {href ? <a href={href} className="break-words text-sm text-charcoal/85 hover:text-maroon">{value}</a> : <p className="text-sm text-charcoal/85">{value}</p>}
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-6 border-t border-beige pt-5">
          <SocialLinks settings={s} />
        </div>
      </div>

      <div className="weave flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-gold/35 p-4" role="img" aria-label="Map placeholder">
        <div className="rounded-xl border border-gold/30 bg-ivory/95 px-6 py-4 text-center text-sm shadow-md">
          <MapPin className="mx-auto mb-1 size-5 text-maroon" aria-hidden />
          <strong className="text-burgundy">Location map placeholder</strong>
          <p className="mt-0.5 text-xs text-charcoal/75">{s.address}</p>
        </div>
      </div>
      <p className="text-xs text-charcoal/60">Business details are editable in <Link to="/admin/settings" className="underline">admin settings</Link>.</p>
    </div>
  );
}
