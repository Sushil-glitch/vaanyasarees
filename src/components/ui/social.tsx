import { Facebook, Instagram, MessageCircle, Youtube } from "lucide-react";
import { cx } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";
import type { BusinessSettings } from "@/types";

export function SocialLinks({ settings, light }: { settings: BusinessSettings; light?: boolean }) {
  const links = [
    { href: whatsappUrl(settings.whatsappNumber, `Hello ${settings.businessName}`), label: "WhatsApp", Icon: MessageCircle },
    { href: settings.instagram, label: "Instagram", Icon: Instagram },
    { href: settings.facebook, label: "Facebook", Icon: Facebook },
    { href: settings.youtube, label: "YouTube", Icon: Youtube },
  ].filter((l) => /^https?:\/\//.test(l.href));
  return (
    <ul className="flex flex-wrap gap-2.5">
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={cx(
              "icon-btn !size-10 rounded-full border transition-all duration-200 hover:-translate-y-0.5",
              light
                ? "border-gold/45 bg-ivory/5 text-gold hover:border-gold hover:bg-gold hover:text-burgundy"
                : "border-gold/50 bg-ivory text-maroon hover:border-maroon hover:bg-maroon hover:text-ivory",
            )}
          >
            <Icon className="size-4" strokeWidth={1.7} />
          </a>
        </li>
      ))}
    </ul>
  );
}
