import { Link } from "react-router-dom";
import { AdminTitle } from "@/components/admin/ui";
import { useStore } from "@/hooks/use-store";
import { categoryStore, productStore } from "@/services/catalog";
import { enquiryStore } from "@/services/enquiries";
import { settingsStore } from "@/services/settings";
import { PLACEHOLDER_WHATSAPP } from "@/data/settings";
import { formatDate, stockLabel } from "@/lib/format";

export default function AdminDashboardPage() {
  const products = useStore(productStore);
  const categories = useStore(categoryStore);
  const enquiries = useStore(enquiryStore);
  const { whatsappNumber } = useStore(settingsStore);
  const attention = products.filter((p) => p.stockStatus === "low-stock" || p.stockStatus === "out-of-stock");
  const cards = [
    ["Products", products.length, "/admin/products"],
    ["Categories", categories.length, "/admin/categories"],
    ["New enquiries", enquiries.filter((e) => e.status === "new").length, "/admin/enquiries"],
    ["Low / out of stock", attention.length, "/admin/products"],
  ] as const;
  return (
    <>
      <AdminTitle title="Dashboard" text="Figures reflect the data stored in this browser, including demo entries." />
      {whatsappNumber === PLACEHOLDER_WHATSAPP && (
        <p className="mb-4 border border-red-300 bg-red-50 p-3 text-sm">The WhatsApp number is still a placeholder. <Link className="underline" to="/admin/settings">Set the real number</Link>.</p>
      )}
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map(([label, value, href]) => (
          <li key={label}><Link to={href} className="card block p-5 hover:border-gold"><span className="block font-serif text-4xl text-maroon">{value}</span><span className="text-sm">{label}</span></Link></li>
        ))}
      </ul>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="card p-5">
          <h2 className="mb-3 text-2xl">Recent enquiries</h2>
          {enquiries.length ? <ul className="divide-y divide-beige text-sm">{enquiries.slice(0, 5).map((e) => (
            <li key={e.id} className="flex justify-between gap-3 py-2"><span>{e.customerName}{e.isDemo && " (demo)"} · {e.type}</span><span className="shrink-0 text-charcoal/60">{formatDate(e.createdAt)}</span></li>
          ))}</ul> : <p className="text-sm">No enquiries yet.</p>}
        </section>
        <section className="card p-5">
          <h2 className="mb-3 text-2xl">Stock attention</h2>
          {attention.length ? <ul className="divide-y divide-beige text-sm">{attention.map((p) => (
            <li key={p.id} className="flex justify-between gap-3 py-2"><span>{p.name}</span><span className="shrink-0 text-maroon">{stockLabel[p.stockStatus]}</span></li>
          ))}</ul> : <p className="text-sm">All stocked.</p>}
        </section>
      </div>
    </>
  );
}
