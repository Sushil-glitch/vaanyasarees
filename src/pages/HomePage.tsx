import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Clock, Gem, Landmark, Mail, MapPin, MessageCircle, Package, Phone, Sparkles, Store } from "lucide-react";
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
import { useStore } from "@/hooks/use-store";
import { settingsStore } from "@/services/settings";
import { whatsappUrl } from "@/lib/whatsapp";

const trustBar = [
  { Icon: Store, title: "Retail & wholesale", text: "One shop, two ways to buy" },
  { Icon: Sparkles, title: "Eight weaves", text: "Daily cotton to bridal silk" },
  { Icon: MessageCircle, title: "Enquire on WhatsApp", text: "Real people reply" },
  { Icon: MapPin, title: "Visit the shop", text: "See the fabric in daylight" },
];

const reasons = [
  { Icon: Gem, title: "Quality", text: "Fabric, weave and finish are what we ask you to judge us on." },
  { Icon: Landmark, title: "Tradition", text: "Collections rooted in India's much-loved weaving styles." },
  { Icon: Package, title: "Wholesale", text: "Bulk enquiries for boutiques, retailers and resellers." },
  { Icon: Store, title: "Retail", text: "A single saree receives the same care as a bulk order." },
];
const gallery = [photos.redCloseUp, photos.lavender, photos.banglesSaree, photos.yellowForest, photos.pinkOrange, photos.loomColour];

export function HomePage() {
  const s = useStore(settingsStore);

  useEffect(() => {
    document.title = "Vanya Sarees — Elegance Woven Into Every Thread";
  }, []);

  return (
    <div>
      <Hero />

      {/* Trust bar */}
      <section className="wrap pt-10 sm:pt-12">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {trustBar.map(({ Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.05} className="card flex items-start gap-3.5 border-gold/30 bg-white/90 p-5 shadow-xs">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-gold/40 bg-ivory text-maroon">
                  <Icon className="size-4" strokeWidth={1.6} aria-hidden />
                </span>
                <div>
                  <h2 className="font-sans text-sm font-semibold text-burgundy">{title}</h2>
                  <p className="mt-0.5 text-sm text-charcoal/70">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-16 pt-16 sm:pb-24 sm:pt-20">
        <SectionHeading eyebrow="Shop by category" title="Find your weave" />
        <CategoryGrid />
      </section>

      <section className="wrap py-16 sm:py-24">
        <SectionHeading
          eyebrow="Featured collections"
          title="Curated for the occasion"
          text="Start with the moment you are dressing for. We have already done the choosing."
        />
        <FeaturedCollections />
      </section>

      <section className="wrap py-16 sm:py-24">
        <SectionHeading eyebrow="Just in" title="New Arrivals" />
        <NewArrivals />
      </section>

      {/* Peacock teal "Why choose" band */}
      <section className="bg-[#14494A] py-16 text-ivory sm:py-20">
        <div className="wrap">
          <SectionHeading light eyebrow="Why choose us" title="Why Choose Vanya Sarees" />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(({ Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.08} className="h-full rounded-xl border border-gold/40 bg-[#0f3a3b] p-7 text-center shadow-md">
                  <Icon className="mx-auto size-8 text-gold" strokeWidth={1.3} aria-hidden />
                  <h3 className="mt-4 text-2xl">{title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/85">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Promos />

      <section className="wrap grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative pb-10 pr-10">
          <div className="overflow-hidden rounded-2xl border border-gold/30 shadow-md">
            <Photo src={photos.loomSilk.src} sizes="(min-width:1024px) 45vw, 90vw" className="aspect-[4/5] w-full" />
          </div>
          <div className="absolute bottom-0 right-0 w-2/5 overflow-hidden rounded-xl border-8 border-ivory shadow-lg">
            <Photo src={photos.paisleyZari.src} sizes="30vw" className="aspect-square w-full" />
          </div>
        </Reveal>
        <Reveal>
          <p className="eyebrow">Our story</p>
          <h2 className="mt-3 text-4xl text-burgundy sm:text-5xl">Woven with respect for the craft</h2>
          <p className="mt-5 text-base leading-relaxed text-charcoal/80">
            A saree is six yards of patience: dyed thread, a steady loom and borders that carry a region&apos;s memory. Vanya Sarees brings these textiles to families and retailers alike, described honestly and checked before they leave us.
          </p>
          <Link to="/about" className="btn btn-outline mt-7">About the brand</Link>
        </Reveal>
      </section>

      <section className="py-12 sm:py-16">
        <div className="wrap"><SectionHeading eyebrow="Gallery" title="Moments in silk" /></div>
        <HomeGallery images={gallery.map((p) => p.src)} />
      </section>

      {/* Come and see the sarees */}
      <section className="wrap pb-16 pt-8 sm:pb-24">
        <Reveal>
          <div className="weave rounded-2xl border border-gold/40 px-6 py-12 text-ivory shadow-xl sm:px-12 sm:py-14">
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="eyebrow !text-gold">Visit</p>
                <h2 className="mt-2 text-3xl sm:text-4xl">Come and see the sarees</h2>
                <ul className="mt-6 space-y-3 text-sm text-ivory/85 sm:text-base">
                  <li className="flex items-start gap-3"><MapPin className="mt-1 size-4 shrink-0 text-gold" aria-hidden /><span>{s.address}</span></li>
                  <li className="flex items-center gap-3"><Clock className="size-4 shrink-0 text-gold" aria-hidden /><span>{s.hours}</span></li>
                  <li className="flex items-center gap-3"><Phone className="size-4 shrink-0 text-gold" aria-hidden /><span>{s.phone}</span></li>
                  <li className="flex items-center gap-3"><Mail className="size-4 shrink-0 text-gold" aria-hidden /><span>{s.email}</span></li>
                </ul>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a href={whatsappUrl(s.whatsappNumber, `Hello ${s.businessName}, I would like to know more about your sarees.`)} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                  <MessageCircle className="size-4" aria-hidden /> Chat on WhatsApp
                </a>
                <a href={`tel:${s.phone.replace(/\s/g, "")}`} className="btn btn-light">
                  <Phone className="size-4" aria-hidden /> Call us
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
