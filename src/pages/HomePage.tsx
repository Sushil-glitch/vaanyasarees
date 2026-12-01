import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Gem, Landmark, Package, Store } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { CategoryGrid } from "@/components/home/categories";
import { FeaturedCollections } from "@/components/home/featured";
import { NewArrivals } from "@/components/home/new-arrivals";
import { Promos } from "@/components/home/promos";
import { HomeGallery } from "@/components/home/gallery";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section";
import { photos } from "@/data/images";
import { sampleTestimonials } from "@/data/testimonials";

const reasons = [
  { Icon: Gem, title: "Quality", text: "Fabric, weave and finish are what we ask you to judge us on." },
  { Icon: Landmark, title: "Tradition", text: "Collections rooted in India's much-loved weaving styles." },
  { Icon: Package, title: "Wholesale", text: "Bulk enquiries for boutiques, retailers and resellers." },
  { Icon: Store, title: "Retail", text: "A single saree receives the same care as a bulk order." },
];
const gallery = [photos.redCloseUp, photos.lavender, photos.banglesSaree, photos.yellowForest, photos.pinkOrange, photos.loomColour];

export function HomePage() {
  useEffect(() => {
    document.title = "Vanya Sarees — Elegance Woven Into Every Thread";
  }, []);

  return (
    <div>
      <Hero />

      <section className="wrap pb-16 pt-20 sm:pb-24 sm:pt-28">
        <SectionHeading eyebrow="Shop by category" title="Find your weave" />
        <CategoryGrid />
      </section>

      <section className="wrap py-16 sm:py-24">
        <SectionHeading eyebrow="Featured collections" title="Curated for the occasion" />
        <FeaturedCollections />
      </section>

      <section className="wrap py-16 sm:py-24">
        <SectionHeading eyebrow="Just in" title="New Arrivals" />
        <NewArrivals />
      </section>

      <section className="wrap py-8 sm:py-12">
        <div className="weave border border-gold/40 px-6 py-14 text-ivory shadow-xl sm:px-10 sm:py-16">
          <SectionHeading light eyebrow="Why choose us" title="Why Choose Vanya Sarees" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(({ Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.08} className="h-full border border-gold/50 bg-burgundy/95 p-7 text-center">
                  <Icon className="mx-auto size-8 text-gold" strokeWidth={1.2} aria-hidden />
                  <h3 className="mt-4 text-2xl">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/80">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Promos />

      <section className="wrap grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative pb-10 pr-10">
          <Photo src={photos.loomSilk.src} sizes="(min-width:1024px) 45vw, 90vw" className="aspect-[4/5] w-full" />
          <div className="absolute bottom-0 right-0 w-2/5 border-8 border-ivory shadow-lg">
            <Photo src={photos.paisleyZari.src} sizes="30vw" className="aspect-square w-full" />
          </div>
        </Reveal>
        <Reveal>
          <p className="eyebrow">Our story</p>
          <h2 className="mt-3 text-4xl text-burgundy sm:text-5xl">Woven with respect for the craft</h2>
          <p className="mt-5 leading-relaxed text-charcoal/80">A saree is six yards of patience: dyed thread, a steady loom and borders that carry a region&apos;s memory. Vanya Sarees brings these textiles to families and retailers alike.</p>
          <Link to="/about" className="btn btn-outline mt-7">About the brand</Link>
        </Reveal>
      </section>

      <section className="wrap py-16 sm:py-20">
        <SectionHeading eyebrow="Demonstration data" title="Testimonials" text="These are sample entries showing the layout. They are not real customer reviews." />
        <ul className="grid gap-4 md:grid-cols-3">
          {sampleTestimonials.map((t) => (
            <li key={t.who} className="card bg-white/85 p-7 backdrop-blur-xs">
              <p className="eyebrow">Sample</p>
              <blockquote className="mt-3 font-serif text-xl leading-snug">{t.quote}</blockquote>
              <p className="mt-4 text-sm text-charcoal/65">— {t.who}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-16 sm:py-20">
        <div className="wrap"><SectionHeading eyebrow="Gallery" title="Moments in silk" /></div>
        <HomeGallery images={gallery.map((p) => p.src)} />
      </section>
    </div>
  );
}
