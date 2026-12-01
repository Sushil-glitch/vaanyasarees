import { Link } from "react-router-dom";
import type { BusinessSettings } from "@/types";

export function Logo({ settings, light, compact }: { settings: BusinessSettings; light?: boolean; compact?: boolean }) {
  const [first, ...rest] = settings.businessName.split(" ");
  return (
    <Link
      to="/"
      className={`flex min-w-0 shrink origin-left items-center transition-transform duration-300 ease-out motion-reduce:transition-none ${compact ? "scale-90" : "scale-100"}`}
      aria-label={`${settings.businessName} — home`}
    >
      {settings.logo ? (
        <img src={settings.logo} alt="" className="h-11 max-w-40 object-contain" />
      ) : (
        <span className="leading-none">
          <span className={`block font-serif text-2xl font-semibold uppercase tracking-[.16em] ${light ? "text-ivory" : "text-maroon"}`}>{first}</span>
          <span className={`block text-[.6rem] font-semibold uppercase tracking-[.55em] ${light ? "text-gold" : "text-gold-ink"}`}>{rest.join(" ")}</span>
        </span>
      )}
    </Link>
  );
}
