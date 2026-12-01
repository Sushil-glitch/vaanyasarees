import { useEffect } from "react";
import { BagContents } from "@/components/enquiry/bag-contents";
import { PageHeader } from "@/components/ui/section";

export function EnquiryPage() {
  useEffect(() => {
    document.title = "Enquiry Bag | Vanya Sarees";
  }, []);

  return <><PageHeader eyebrow="Review" title="Your Enquiry Bag" /><div className="wrap !max-w-2xl py-10"><BagContents /></div></>;
}
