import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { BagContents } from "./bag-contents";
import { Dialog } from "@/components/ui/dialog";
import { useUI } from "@/context/ui-context";

export function BagDrawer() {
  const { bagOpen, setBagOpen } = useUI();
  const { pathname: path } = useLocation();
  useEffect(() => setBagOpen(false), [path, setBagOpen]);
  return <Dialog open={bagOpen} onClose={() => setBagOpen(false)} title="Enquiry Bag"><BagContents /></Dialog>;
}
