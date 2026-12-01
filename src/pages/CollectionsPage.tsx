import { useEffect } from "react";
import { CategoryGrid } from "@/components/home/categories";
import { FeaturedCollections } from "@/components/home/featured";
import { PageHeader, SectionHeading } from "@/components/ui/section";

export function CollectionsPage() {
  useEffect(() => {
    document.title = "Collections | Vanya Sarees";
  }, []);

  return (
    <>
      <PageHeader eyebrow="Explore" title="Collections" text="Edits for weddings, festivals and every day, plus every category we carry." />
      <section className="wrap py-12 sm:py-16"><FeaturedCollections /></section>
      <section className="wrap pb-16 sm:pb-24"><SectionHeading eyebrow="Categories" title="Browse by weave and occasion" /><CategoryGrid /></section>
    </>
  );
}
