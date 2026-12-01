import { Minus, Plus } from "lucide-react";
import { MAX_QTY } from "@/services/enquiries";

export function Quantity({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="inline-flex items-center border border-[#d8c9b4] bg-white">
      <button type="button" className="icon-btn" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label={`Decrease quantity of ${label}`}><Minus className="size-4" /></button>
      <input aria-label={`Quantity of ${label}`} inputMode="numeric" className="h-11 w-12 text-center" value={value}
        onChange={(e) => onChange(Math.min(MAX_QTY, Math.max(1, Number(e.target.value.replace(/\D/g, "")) || 1)))} />
      <button type="button" className="icon-btn" onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label={`Increase quantity of ${label}`}><Plus className="size-4" /></button>
    </div>
  );
}
