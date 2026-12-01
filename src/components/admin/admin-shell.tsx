import { Link, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { Camera, ExternalLink, FolderTree, Image as ImageIcon, LayoutDashboard, MessageSquare, Package, Settings, ShieldAlert } from "lucide-react";
import { useHydrated } from "@/hooks/use-store";
import { cx } from "@/lib/format";

const nav = [
  ["/admin", "Overview", LayoutDashboard], ["/admin/products", "Products", Package], ["/admin/categories", "Categories", FolderTree],
  ["/admin/enquiries", "Enquiries", MessageSquare], ["/admin/content", "Content", ImageIcon], ["/admin/photos", "Photos", Camera], ["/admin/settings", "Settings", Settings],
] as const;

export function AdminShell({ children }: { children: ReactNode }) {
  const { pathname: path } = useLocation();
  const hydrated = useHydrated();
  return (
    <div className="min-h-screen md:grid md:grid-cols-[14rem_1fr]">
      <aside className="min-w-0 bg-burgundy text-ivory md:min-h-screen">
        <p className="px-4 py-4 font-serif text-xl text-gold">Akshara Admin</p>
        <nav aria-label="Admin" className="flex overflow-x-auto md:flex-col">
          {nav.map(([href, label, Icon]) => (
            <Link key={href} to={href} aria-current={path === href ? "page" : undefined}
              className={cx("flex shrink-0 items-center gap-2 px-4 py-3 text-sm hover:bg-maroon", path === href && "bg-maroon text-gold")}>
              <Icon className="size-4" aria-hidden />{label}
            </Link>
          ))}
          <Link to="/" className="flex shrink-0 items-center gap-2 px-4 py-3 text-sm hover:bg-maroon"><ExternalLink className="size-4" aria-hidden />View site</Link>
        </nav>
      </aside>
      <div className="min-w-0">
        <p role="note" className="flex gap-2 border-b border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <ShieldAlert className="size-5 shrink-0" aria-hidden />
          <span><strong>Frontend prototype — not secure.</strong> There is no login: anyone can open this page. Changes are saved only in this browser. Do not use it for real administration until backend authentication exists.</span>
        </p>
        <main className="mx-auto max-w-5xl p-4 sm:p-8">{hydrated ? children : <p aria-busy="true">Loading…</p>}</main>
      </div>
    </div>
  );
}
