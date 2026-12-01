import { Link } from "react-router-dom";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { seedCollections } from "@/data/categories";
import { cx } from "@/lib/format";

const layout = [
  "md:col-span-6 md:row-span-2",
  "md:col-span-6",
  "md:col-span-3",
  "md:col-span-3",
];

export function FeaturedCollections() {
  return (
    <div className="grid gap-4 md:auto-rows-[18rem] md:grid-cols-12">
      {seedCollections.map((c, i) => (
        <Reveal key={c.id} className={cx("h-80 md:h-auto", layout[i % layout.length])}>
          <Link to={c.href} className="group relative block size-full overflow-hidden">
            <Photo src={c.image} sizes="(min-width:768px) 50vw, 100vw" imgClassName="transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-linear-to-t from-burgundy/95 via-burgundy/25 to-transparent" />
            <span className="absolute inset-3 border border-gold/50" />
            <span className="absolute bottom-0 left-0 p-6 text-ivory">
              <span className="eyebrow block !text-gold">{c.subtitle}</span>
              <span className="mt-2 block font-serif text-2xl font-semibold lg:text-3xl">{c.title}</span>
              <span className="mt-2 block text-xs font-semibold uppercase tracking-widest underline decoration-gold underline-offset-4">Discover</span>
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
