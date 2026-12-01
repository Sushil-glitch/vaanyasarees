import { useEffect } from "react";
import { Boxes, Handshake, MessagesSquare, Palette } from "lucide-react";
import { WholesaleForm } from "@/components/forms/wholesale-form";
import { FeaturedCollections } from "@/components/home/featured";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section";
import { photos } from "@/data/images";

const benefits = [
  { Icon: Boxes, title: "Bulk assortments", text: "Mix categories and colours to suit your counter." },
  { Icon: Palette, title: "Curated choice", text: "Shortlists based on your customers and season." },
  { Icon: MessagesSquare, title: "Direct on WhatsApp", text: "Photos, availability and rates in one conversation." },
  { Icon: Handshake, title: "Retailer friendly", text: "Boutiques, shops and resellers are welcome to enquire." },
];

export function WholesalePage() {
  useEffect(() => {
    document.title = "Wholesale | Vanya Sarees";
  }, []);

  return (
    <>
      <section className="relative isolate flex min-h-[28rem] items-center bg-burgundy text-ivory">
        <div className="absolute inset-0 -z-10"><Photo src={photos.kanchiStack.src} sizes="100vw" priority /></div>
        <div className="absolute inset-0 -z-10 bg-burgundy/70" />
        <div className="wrap pb-16 pt-28 text-center sm:pt-32">
          <p className="eyebrow !text-gold">For retailers and resellers</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl sm:text-6xl">Wholesale Sarees, Thoughtfully Chosen</h1>
          <a href="#enquiry" className="btn btn-gold mt-8">Send an enquiry</a>
        </div>
      </section>
      <section className="wrap py-16 sm:py-20">
        <SectionHeading eyebrow="Benefits" title="Why buy wholesale from us" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ Icon, title, text }) => (
            <li key={title} className="card p-7 text-center"><Icon className="mx-auto size-8 text-gold-ink" strokeWidth={1.2} aria-hidden /><h3 className="mt-4 text-2xl text-burgundy">{title}</h3><p className="mt-2 text-sm text-charcoal/75">{text}</p></li>
          ))}
        </ul>
      </section>
      <section className="wrap pb-16"><SectionHeading eyebrow="Featured" title="Collections to stock" /><FeaturedCollections /></section>
      <section id="enquiry" className="scroll-mt-20 bg-champagne/60 py-16 sm:py-20">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[2fr_3fr]">
          <Reveal className="hidden overflow-hidden rounded-2xl border border-gold/30 shadow-md lg:block">
            <Photo src={photos.kanchiColours.src} sizes="40vw" className="aspect-[3/4]" />
          </Reveal>
          <div className="card rounded-2xl border-gold/35 bg-white/95 p-6 shadow-[0_20px_50px_-24px_rgb(62_17_29/0.18)] sm:p-10">
            <p className="eyebrow">Trade &amp; bulk orders</p>
            <h2 className="mt-2 text-3xl text-burgundy">Wholesale enquiry</h2>
            <p className="mb-6 mt-2 text-sm text-charcoal/70">We turn your details into a WhatsApp message you can review.</p>
            <WholesaleForm />
          </div>
        </div>
      </section>
    </>
  );
}
