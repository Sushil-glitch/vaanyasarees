import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Award, Handshake, MessageCircle, Sparkles } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/ui/section";
import { photos } from "@/data/images";
import { cx } from "@/lib/format";

const pillars = [
  { Icon: Sparkles, title: "Pure Craft", text: "Handpicked silk and cotton weaves with honest finishing." },
  { Icon: Award, title: "Regional Heritage", text: "Kanchipuram, Banaras, Mysore and timeless everyday looms." },
  { Icon: Handshake, title: "Retail & Wholesale", text: "Personal care for single drapes and boutique assortments alike." },
  { Icon: MessageCircle, title: "Direct Concierge", text: "Real-time photos, colour checks and guidance on WhatsApp." },
];

const stories = [
  { num: "01", eyebrow: "Our story", title: "A love for the six-yard drape", photo: photos.rustic, text: "Vanya means grace and timeless beauty. It is the feeling we want a good saree to leave: worn at one celebration, remembered at many, and passed on with a story attached." },
  { num: "02", eyebrow: "The business", title: "Wholesale and retail, side by side", photo: photos.kanchiStack, text: "Vanya Sarees is an Indian saree dealership serving individual customers as well as retailers. Enquiries happen on WhatsApp, where you can ask about colours, availability and quantities directly." },
  { num: "03", eyebrow: "Textile inspiration", title: "Looms that shape our collections", photo: photos.loomHands, text: "Kanchipuram's temple borders, the brocades of Banaras, the quiet sheen of Mysore silk and the ease of cotton guide how our collections are arranged." },
  { num: "04", eyebrow: "Quality philosophy", title: "Look closely, then choose", photo: photos.paisleyZari, text: "Ask us about fabric, zari, finishing and care for any saree. We would rather you know exactly what you are choosing than be surprised later." },
];

export function AboutPage() {
  useEffect(() => {
    document.title = "About Us | Vanya Sarees";
  }, []);

  return (
    <>
      <PageHeader eyebrow="About us" title="The Vanya Story" text="Tradition, craftsmanship and the joy of choosing well." />

      {/* Editorial manifesto */}
      <section className="wrap pt-14 text-center sm:pt-20">
        <Reveal className="mx-auto max-w-2xl">
          <p className="font-serif text-2xl italic leading-relaxed text-burgundy sm:text-3xl">
            &ldquo;A saree is six yards of patience — dyed thread, a steady loom, and borders that carry a region&apos;s memory.&rdquo;
          </p>
          <div className="mx-auto mt-6 h-px w-16 bg-gold" aria-hidden />
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.06} className="card h-full border-gold/30 bg-white/85 p-6 text-left shadow-xs backdrop-blur-xs">
                <span className="inline-flex size-10 items-center justify-center rounded-lg border border-gold/40 bg-ivory text-maroon">
                  <Icon className="size-5" strokeWidth={1.5} aria-hidden />
                </span>
                <h2 className="mt-4 text-xl text-burgundy">{title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal/75">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Story chapters */}
      <div className="wrap space-y-16 py-16 sm:space-y-24 sm:py-24">
        {stories.map((s, i) => (
          <Reveal key={s.title}>
            <section className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <div className={cx("overflow-hidden rounded-2xl border border-gold/30 shadow-md", i % 2 === 1 && "md:order-2")}>
                <Photo src={s.photo.src} sizes="(min-width:768px) 50vw, 100vw" className="aspect-[4/5]" />
              </div>
              <div className="max-w-lg">
                <p className="eyebrow">{s.num} · {s.eyebrow}</p>
                <h2 className="mt-3 text-3xl text-burgundy sm:text-4xl">{s.title}</h2>
                <div className="mt-4 h-px w-12 bg-gold/70" aria-hidden />
                <p className="mt-5 leading-relaxed text-charcoal/80">{s.text}</p>
              </div>
            </section>
          </Reveal>
        ))}

        {/* Closing invitation */}
        <Reveal>
          <section className="weave rounded-2xl border border-gold/40 px-6 py-12 text-center text-ivory shadow-xl sm:px-12 sm:py-16">
            <p className="eyebrow !text-gold">Visit or enquire</p>
            <h2 className="mx-auto mt-3 max-w-xl text-3xl sm:text-4xl">Let us help you find the right weave</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ivory/80 sm:text-base">
              Whether you are choosing a single bridal drape or curating stock for your store, we are happy to share photos and details on WhatsApp.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/collections" className="btn btn-gold">Explore collections</Link>
              <Link to="/contact" className="btn btn-light">Talk to us</Link>
            </div>
          </section>
        </Reveal>
      </div>
    </>
  );
}
