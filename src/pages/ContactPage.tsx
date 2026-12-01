import { useEffect } from "react";
import { ContactDetails } from "@/components/forms/contact-details";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHeader } from "@/components/ui/section";

export function ContactPage() {
  useEffect(() => {
    document.title = "Contact | Vanya Sarees";
  }, []);

  return (
    <>
      <PageHeader eyebrow="Contact" title="Let's Talk Sarees" text="Retail or wholesale, we are a message away." />
      <div className="wrap grid items-start gap-10 py-12 sm:py-16 lg:grid-cols-2">
        <ContactDetails />
        <div className="card h-fit rounded-2xl border-gold/35 bg-white/95 p-6 shadow-[0_20px_50px_-24px_rgb(62_17_29/0.18)] sm:p-10">
          <p className="eyebrow">Enquire directly</p>
          <h2 className="mt-2 text-3xl text-burgundy">Send a message</h2>
          <p className="mb-6 mt-2 text-sm text-charcoal/70">We prepare your details into a WhatsApp message you can review before sending.</p>
          <ContactForm />
        </div>
      </div>
    </>
  );
}
