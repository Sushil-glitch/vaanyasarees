import { Facebook, Instagram, Youtube } from "lucide-react";
import type { BusinessSettings } from "@/types";

export function SocialLinks({ settings }: { settings: BusinessSettings }) {
  const links = [
    { href: settings.instagram, label: "Instagram", Icon: Instagram },
    { href: settings.facebook, label: "Facebook", Icon: Facebook },
    { href: settings.youtube, label: "YouTube", Icon: Youtube },
  ].filter((l) => /^https?:\/\//.test(l.href));
  return (
    <ul className="flex gap-2">
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="icon-btn border border-gold/40 hover:bg-gold hover:text-burgundy">
            <Icon className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
