import { useEffect } from "react";
import { Catalogue } from "@/components/products/catalogue";
import { PageHeader } from "@/components/ui/section";

export function ProductsPage() {
  useEffect(() => {
    document.title = "Sarees | Vanya Sarees";
  }, []);

  return (
    <>
      <PageHeader eyebrow="The catalogue" title="Our Sarees" text="Search and filter, then shortlist your favourites for a WhatsApp enquiry." />
      <Catalogue />
    </>
  );
}
