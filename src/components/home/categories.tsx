import { Link } from "react-router-dom";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { useStore } from "@/hooks/use-store";
import { categoryStore } from "@/services/catalog";

export function CategoryGrid() {
  const categories = useStore(categoryStore);
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-5">
      {categories.map((c, i) => (
        <li key={c.id}>
          <Reveal delay={(i % 4) * 0.07}>
            <Link to={`/products?category=${c.id}`} className="group relative block">
              <Photo src={c.image} sizes="(min-width:768px) 25vw, 50vw" className="aspect-[4/5]" imgClassName="transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-burgundy via-burgundy/80 to-transparent px-3 pb-4 pt-12 text-center">
                <span className="block font-serif text-xl font-semibold text-ivory sm:text-2xl">{c.name}</span>
                <span className="mx-auto mt-1 block h-px w-8 bg-gold transition-all duration-300 group-hover:w-20" />
              </span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
