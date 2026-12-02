import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles, Store, Users } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader, SectionHeading } from "@/components/ui/section";
import { photos } from "@/data/images";
import { useStore } from "@/hooks/use-store";
import { settingsStore } from "@/services/settings";
import { whatsappUrl } from "@/lib/whatsapp";

const trustStrip = [
  { Icon: Store, title: "Retail & wholesale", text: "One shop, two ways to buy" },
  { Icon: Sparkles, title: "Six saree families", text: "From daily cotton to bridal silk" },
  { Icon: ShieldCheck, title: "Checked before dispatch", text: "Fabric, weave and finish" },
  { Icon: CheckCircle2, title: "Fair, clear pricing", text: "Quoted before you commit" },
];

const timeline = [
  { year: "20XX", title: "Where it started", text: "We bought our first sarees directly from weavers and sold them to families we knew by name." },
  { year: "20XX", title: "The shop opens", text: "A permanent store gave customers a place to touch the fabric, compare weaves and ask for advice." },
  { year: "20XX", title: "Wholesale begins", text: "Boutiques and resellers asked for reliable stock. We opened bulk orders with clear rates and consistent quality." },
  { year: "20XX", title: "Silk & bridal range grows", text: "Kanchipuram, Banarasi and bridal collections joined our cotton and soft silk staples." },
  { year: "Today", title: "Online and in person", text: "You can browse the collections here, then message us or visit the shop to see them in person." },
];

const sareeTypes = [
  { name: "Kanchipuram", href: "/products?category=kanchipuram", text: "Heavy silk with rich zari borders. Made for weddings and milestone days." },
  { name: "Banarasi", href: "/products?category=banarasi", text: "Brocade patterns with fine woven detail and a stately fall." },
  { name: "Soft silk", href: "/products?category=soft-silk", text: "Light, easy to drape and comfortable for long functions." },
  { name: "Cotton", href: "/products?category=cotton", text: "Breathable sarees for everyday wear, office and summer." },
  { name: "Designer", href: "/products?category=designer", text: "Modern cuts and finishes for parties and receptions." },
  { name: "Bridal", href: "/products?category=wedding", text: "Complete bridal picks, planned around the ceremony and the trousseau." },
];

const promises = [
  { title: "We describe what we sell.", text: "Fabric, weave and care instructions are shared up front, so nothing surprises you on delivery." },
  { title: "We check every piece.", text: "Each saree is inspected for finish and defects before it leaves us." },
  { title: "Prices are clear.", text: "You get a quote you can understand, whether you order one saree or a full lot." },
  { title: "We answer, quickly.", text: "Questions about stock, shades or delivery get a direct reply from a real person." },
];

export function AboutPage() {
  const s = useStore(settingsStore);

  useEffect(() => {
    document.title = "About Us | Vanya Sarees";
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Elegance woven into every thread"
        text="Vanya Sarees supplies Kanchipuram, Banarasi, soft silk, cotton, designer and bridal sarees to families and to shops. Every saree we sell is one we have inspected ourselves."
      />

      {/* Trust strip */}
      <section className="wrap -mt-6 relative z-10">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {trustStrip.map(({ Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.05} className="card flex items-start gap-3.5 border-gold/35 bg-white/95 p-5 shadow-md backdrop-blur-xs">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-gold/40 bg-ivory text-maroon">
                  <Icon className="size-4" strokeWidth={1.6} aria-hidden />
                </span>
                <div>
                  <h2 className="font-sans text-sm font-semibold text-burgundy">{title}</h2>
                  <p className="mt-0.5 text-xs text-charcoal/70">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Who we are */}
      <section className="wrap grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <Reveal className="overflow-hidden rounded-2xl border border-gold/30 shadow-lg">
          <Photo src={photos.rustic.src} sizes="(min-width:1024px) 45vw, 95vw" className="aspect-[4/5]" />
        </Reveal>
        <Reveal>
          <p className="eyebrow">Who we are</p>
          <blockquote className="mt-3 font-serif text-3xl italic leading-snug text-burgundy sm:text-4xl">
            &ldquo;A saree is bought once and remembered for years. We treat every sale that way.&rdquo;
          </blockquote>
          <div className="mt-5 h-px w-14 bg-gold" aria-hidden />
          <div className="mt-5 space-y-4 leading-relaxed text-charcoal/80">
            <p>
              Vanya Sarees began as a small saree business built on one idea: customers should know exactly what they are buying. We pick each saree from weavers and suppliers we know, and we describe it as it is, including fabric, weave and care.
            </p>
            <p>
              Today we serve two kinds of customers. Families come to us for weddings, festivals and gifts. Shop owners and resellers come to us for dependable stock and steady quality, season after season.
            </p>
            <p>
              We would rather earn your second order than rush your first. That is why we answer questions plainly, quote prices openly and stand behind what we ship.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/collections" className="btn btn-primary">Explore collections</Link>
            <Link to="/contact" className="btn btn-outline">Visit or contact us</Link>
          </div>
        </Reveal>
      </section>

      {/* Our journey (timeline) */}
      <section className="hero-bg relative isolate overflow-hidden py-16 text-ivory sm:py-24">
        <div
          aria-hidden
          className="hero-pattern pointer-events-none absolute inset-0 opacity-[0.22] [mask-image:radial-gradient(ellipse_90%_85%_at_50%_50%,black_25%,transparent)]"
        />
        <div className="wrap relative z-10">
          <SectionHeading light eyebrow="Our journey" title="Woven over time" />
          <ol className="relative mx-auto max-w-3xl space-y-8 pl-8 before:absolute before:bottom-2 before:left-2.5 before:top-2 before:w-px before:bg-gold/45 sm:pl-12 sm:before:left-3.5">
            {timeline.map((item, i) => (
              <li key={item.title} className="relative">
                <span
                  aria-hidden
                  className="absolute -left-[1.78rem] top-1.5 size-3 rotate-45 border border-gold bg-burgundy sm:-left-[2.52rem]"
                />
                <Reveal delay={i * 0.06} className="rounded-xl border border-gold/25 bg-burgundy/60 p-5 backdrop-blur-xs sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{item.year}</p>
                  <h3 className="mt-1 text-2xl text-ivory">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/80">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Two ways to buy */}
      <section className="wrap py-16 sm:py-24">
        <SectionHeading eyebrow="Two ways to buy" title="For families and for shops" />
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="card flex flex-col justify-between border-gold/30 bg-white/90 p-7 shadow-sm sm:p-10">
            <div>
              <p className="eyebrow">Retail</p>
              <h3 className="mt-2 text-3xl text-burgundy">For your family</h3>
              <ul className="mt-5 space-y-2.5 text-sm text-charcoal/80">
                <li className="flex items-center gap-2.5"><Users className="size-4 shrink-0 text-gold-ink" aria-hidden /> Help choosing by occasion and budget</li>
                <li className="flex items-center gap-2.5"><Sparkles className="size-4 shrink-0 text-gold-ink" aria-hidden /> Clear photos and fabric details</li>
                <li className="flex items-center gap-2.5"><CheckCircle2 className="size-4 shrink-0 text-gold-ink" aria-hidden /> Bridal and festive collections</li>
              </ul>
            </div>
            <Link to="/collections" className="btn btn-primary mt-8 w-fit">Browse collections</Link>
          </Reveal>

          <Reveal delay={0.08} className="weave flex flex-col justify-between rounded-2xl border border-gold/40 p-7 text-ivory shadow-lg sm:p-10">
            <div>
              <p className="eyebrow !text-gold">Wholesale</p>
              <h3 className="mt-2 text-3xl">For shops and resellers</h3>
              <ul className="mt-5 space-y-2.5 text-sm text-ivory/85">
                <li className="flex items-center gap-2.5"><Store className="size-4 shrink-0 text-gold" aria-hidden /> Bulk rates quoted upfront</li>
                <li className="flex items-center gap-2.5"><ShieldCheck className="size-4 shrink-0 text-gold" aria-hidden /> Consistent quality across lots</li>
                <li className="flex items-center gap-2.5"><CheckCircle2 className="size-4 shrink-0 text-gold" aria-hidden /> Mixed assortments across six categories</li>
              </ul>
            </div>
            <Link to="/wholesale#enquiry" className="btn btn-gold mt-8 w-fit">Wholesale enquiry</Link>
          </Reveal>
        </div>
      </section>

      {/* What we carry */}
      <section className="wrap pb-16 sm:pb-24">
        <SectionHeading eyebrow="What we carry" title="Six saree families" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sareeTypes.map((t, i) => (
            <li key={t.name}>
              <Reveal delay={i * 0.05} className="h-full">
                <Link to={t.href} className="card group flex h-full flex-col justify-between border-gold/30 bg-white/85 p-6 transition-colors hover:border-gold">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl text-burgundy">{t.name}</h3>
                      <ArrowRight className="size-4 text-gold-ink transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{t.text}</p>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* What you can count on */}
      <section className="wrap pb-16 sm:pb-24">
        <SectionHeading eyebrow="Our promise" title="What you can count on" />
        <ul className="grid gap-4 sm:grid-cols-2">
          {promises.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.05} className="card h-full border-gold/25 bg-white/85 p-6 sm:p-7">
                <h3 className="text-2xl text-burgundy">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Come and see the sarees */}
      <section className="wrap pb-16 sm:pb-24">
        <Reveal>
          <div className="weave rounded-2xl border border-gold/40 px-6 py-12 text-ivory shadow-xl sm:px-12 sm:py-14">
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="eyebrow !text-gold">Visit</p>
                <h2 className="mt-2 text-3xl sm:text-4xl">Come and see the sarees</h2>
                <ul className="mt-6 space-y-3 text-sm text-ivory/85">
                  <li className="flex items-start gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden /><span>{s.address}</span></li>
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
                <a href={`mailto:${s.email}`} className="btn btn-light">
                  <Mail className="size-4" aria-hidden /> Email us
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
