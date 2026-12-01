"use client";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { AdminTitle, Confirm } from "@/components/admin/ui";
import { useUI } from "@/context/ui-context";
import { useStore } from "@/hooks/use-store";
import { enquiryService, enquiryStore } from "@/services/enquiries";
import { formatDate } from "@/lib/format";
import type { EnquiryStatus } from "@/types";

const statuses: EnquiryStatus[] = ["new", "contacted", "quoted", "closed"];

export default function Page() {
  const enquiries = useStore(enquiryStore);
  const { toast } = useUI();
  const [filter, setFilter] = useState<"all" | EnquiryStatus>("all");
  const [removing, setRemoving] = useState<string | null>(null);
  const shown = enquiries.filter((e) => filter === "all" || e.status === filter);
  return (
    <>
      <AdminTitle title="Enquiries" text="Logged when a visitor opens WhatsApp in this browser. It does not confirm that a message was sent."
        action={<select className="field !w-auto" aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value as typeof filter)}>
          <option value="all">All statuses</option>{statuses.map((s) => <option key={s}>{s}</option>)}
        </select>} />
      {!shown.length && <p className="card p-6 text-sm">No enquiries here.</p>}
      <ul className="space-y-3">
        {shown.map((e) => (
          <li key={e.id} data-testid="enquiry" className="card p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold">{e.customerName} {e.isDemo && <span className="bg-beige px-2 py-0.5 text-xs">Demo</span>}</p>
                <p className="text-xs text-charcoal/65">{formatDate(e.createdAt)} · {e.source} · {e.type}{e.phone && ` · ${e.phone}`}</p>
              </div>
              <div className="flex gap-2">
                <select className="field !w-auto capitalize" aria-label={`Status of enquiry from ${e.customerName}`} value={e.status}
                  onChange={(ev) => { toast(enquiryService.setStatus(e.id, ev.target.value as EnquiryStatus) ? "Status updated" : "Could not save"); }}>
                  {statuses.map((s) => <option key={s}>{s}</option>)}
                </select>
                <button type="button" className="icon-btn text-red-700" aria-label={`Delete enquiry from ${e.customerName}`} onClick={() => setRemoving(e.id)}><Trash2 className="size-4" /></button>
              </div>
            </div>
            {e.lines.length > 0 && <ul className="mt-2 text-sm">{e.lines.map((l) => <li key={l.productId}>{l.quantity} × {l.name} ({l.sku})</li>)}</ul>}
            {e.message && <p className="mt-2 text-sm text-charcoal/80">{e.message}</p>}
          </li>
        ))}
      </ul>
      <Confirm open={removing !== null} title="Delete enquiry?" text="This cannot be undone." action="Delete" onCancel={() => setRemoving(null)}
        onConfirm={() => { enquiryService.remove(removing!); setRemoving(null); toast("Enquiry deleted"); }} />
    </>
  );
}
