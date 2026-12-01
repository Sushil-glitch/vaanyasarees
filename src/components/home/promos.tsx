import { Link } from "react-router-dom";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { useStore } from "@/hooks/use-store";
import { contentStore } from "@/services/settings";
import { cx } from "@/lib/format";

export function Promos() {
  const c = useStore(contentStore);
  const items = [
    { eyebrow: "Wholesale", title: c.wholesaleTitle, text: c.wholesaleText, image: c.wholesaleImage, href: "/wholesale", cta: "Wholesale enquiry", dark: true },
    { eyebrow: "Retail", title: c.retailTitle, text: c.retailText, image: c.retailImage, href: "/products", cta: "Shop the catalogue", dark: false },
  ];
  return (
    <section aria-label="Wholesale and retail" className="wrap py-12 sm:py-16">
      <div className="overflow-hidden border border-gold/30 shadow-lg">
        {items.map((p, i) => (
          <div key={p.eyebrow} className={cx("grid md:grid-cols-2", p.dark ? "bg-maroon text-ivory" : "bg-white/80 backdrop-blur-xs")}>
            <Photo src={p.image} sizes="(min-width:768px) 50vw, 100vw" className={cx("h-72 md:h-[26rem]", i % 2 === 1 && "md:order-2")} />
            <Reveal className="flex flex-col items-start justify-center px-6 py-12 lg:px-16">
              <p className={cx("eyebrow", p.dark && "!text-gold")}>{p.eyebrow}</p>
              <h2 className="mt-3 text-3xl sm:text-4xl">{p.title}</h2>
              <p className="mt-4 max-w-md leading-relaxed opacity-85">{p.text}</p>
              <Link to={p.href} className={cx("btn mt-7", p.dark ? "btn-gold" : "btn-primary")}>{p.cta}</Link>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
