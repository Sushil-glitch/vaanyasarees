import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag } from "lucide-react";
import { Logo } from "./logo";
import { Dialog } from "@/components/ui/dialog";
import { useUI } from "@/context/ui-context";
import { useStore } from "@/hooks/use-store";
import { bagStore, wishlistStore } from "@/services/enquiries";
import { contentStore, settingsStore } from "@/services/settings";
import { productStore } from "@/services/catalog";
import { cx } from "@/lib/format";

const links = [
  ["/", "Home"], ["/collections", "Collections"], ["/products", "Sarees"],
  ["/wholesale", "Wholesale"], ["/about", "About"], ["/contact", "Contact"],
] as const;

function Count({ n }: { n: number }) {
  if (!n) return null;
  return <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[.65rem] font-bold text-burgundy">{n}</span>;
}

export function Header() {
  const { pathname: path } = useLocation();
  const navigate = useNavigate();
  const settings = useStore(settingsStore);
  const content = useStore(contentStore);
  const products = useStore(productStore);
  const ids = new Set(products.map((p) => p.id));
  const bagCount = useStore(bagStore).filter((i) => ids.has(i.productId)).length;
  const wishCount = useStore(wishlistStore).filter((id) => ids.has(id)).length;
  const { setBagOpen } = useUI();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [compact, setCompact] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setMenu(false); setSearch(false); }, [path]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setCompact(!entry.isIntersecting),
      { threshold: 0, rootMargin: "24px 0px 0px 0px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [path]);

  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const hasDarkHero = ["/", "/about", "/contact", "/collections", "/products", "/wholesale", "/wishlist", "/enquiry"].includes(path);
  const onDark = compact || hasDarkHero;

  return (
    <>
      <div ref={sentinelRef} aria-hidden className="pointer-events-none h-px w-full" />
      <header className={cx("sticky top-0 z-40 h-18 px-3 pt-2.5 sm:px-6", hasDarkHero && "-mb-18")}>
        <div
          className={cx(
            "mx-auto max-w-7xl rounded-2xl transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-out motion-reduce:transition-none sm:rounded-full",
            compact
              ? "border border-gold/40 bg-burgundy/65 text-ivory shadow-[0_18px_42px_-12px_rgb(62_17_29/0.35)] ring-1 ring-inset ring-white/15 backdrop-blur-xl backdrop-saturate-150"
              : cx("border border-transparent bg-transparent", hasDarkHero ? "text-ivory" : "text-charcoal"),
          )}
        >
          <div className="wrap flex h-14 items-center justify-between gap-2 !px-4 sm:!px-7">
            <button type="button" className="icon-btn lg:hidden" onClick={() => setMenu(true)} aria-label="Open menu"><Menu className="size-5" /></button>
            <Logo settings={settings} light={onDark} />
            <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
              {links.map(([href, label]) => (
                <Link key={href} to={href} aria-current={active(href) ? "page" : undefined}
                  className={cx(
                    "relative py-2 text-[.75rem] font-medium uppercase tracking-[.1em] transition-colors",
                    onDark ? "hover:text-gold" : "hover:text-maroon",
                    active(href) && (onDark ? "font-semibold text-gold" : "font-semibold text-maroon"),
                  )}>
                  {label}
                  {active(href) && <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-px bg-gold" />}
                </Link>
              ))}
            </nav>
            <div className="flex">
              <button type="button" className="icon-btn max-[359px]:!hidden" onClick={() => setSearch(true)} aria-label="Search"><Search className="size-5" /></button>
              <Link to="/wishlist" className="icon-btn" aria-label={`Wishlist, ${wishCount} items`}><Heart className="size-5" /><Count n={wishCount} /></Link>
              <button type="button" className="icon-btn" onClick={() => setBagOpen(true)} aria-label={`Enquiry bag, ${bagCount} items`}><ShoppingBag className="size-5" /><Count n={bagCount} /></button>
            </div>
          </div>
        </div>
      </header>

      <Dialog open={menu} onClose={() => setMenu(false)} title="Menu" variant="left">
        <nav aria-label="Mobile" className="flex flex-col">
          {links.map(([href, label], i) => (
            <motion.div key={href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.04 }}>
              <Link to={href} onClick={() => setMenu(false)} className={cx("block border-b border-beige py-3.5 font-serif text-2xl", active(href) && "text-maroon")}>{label}</Link>
            </motion.div>
          ))}
        </nav>
        <button type="button" className="btn btn-outline mt-6 w-full" onClick={() => { setMenu(false); setSearch(true); }}><Search className="size-4" /> Search sarees</button>
      </Dialog>

      <Dialog open={search} onClose={() => setSearch(false)} title="Search sarees" variant="modal">
        <form role="search" className="flex flex-col gap-3 sm:flex-row" onSubmit={(e) => {
          e.preventDefault();
          setSearch(false);
          navigate(`/products?q=${encodeURIComponent(query.trim())}`);
        }}>
          <input className="field" type="search" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Name, SKU, fabric or colour" aria-label="Search term" />
          <button className="btn btn-primary" type="submit">Search</button>
        </form>
      </Dialog>
    </>
  );
}
