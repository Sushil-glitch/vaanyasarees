import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { ProductGrid } from "./product-card";
import { Dialog } from "@/components/ui/dialog";
import { EmptyState, GridSkeleton } from "@/components/ui/section";
import { useHydrated, useStore } from "@/hooks/use-store";
import { categoryStore, productStore } from "@/services/catalog";
import { settingsStore } from "@/services/settings";
import { filterProducts, type Filters } from "@/lib/catalog-filter";

const unique = (values: string[]) => [...new Set(values)].sort();

/** Filters live in the URL, so results can be shared and Back works. */
export function Catalogue() {
  const hydrated = useHydrated();
  const products = useStore(productStore);
  const categories = useStore(categoryStore);
  const settings = useStore(settingsStore);
  const [params, setSearchParams] = useSearchParams();
  const [drawer, setDrawer] = useState(false);

  const get = (k: string) => params.get(k) ?? "";
  const sort = get("sort") === "price-asc" || get("sort") === "price-desc" ? (get("sort") as Filters["sort"]) : "newest";
  const filters: Filters = { q: get("q"), category: get("category"), fabric: get("fabric"), colour: get("colour"), occasion: get("occasion"), min: get("min"), max: get("max"), sort };

  const set = (key: keyof Filters, value: string) => {
    const next = new URLSearchParams(params);
    if (value && !(key === "sort" && value === "newest")) next.set(key, value); else next.delete(key);
    setSearchParams(next, { replace: true });
  };
  const clear = () => setSearchParams(new URLSearchParams(), { replace: true });

  const results = filterProducts(products, filters, settings, (id) => categories.find((c) => c.id === id)?.name ?? "");
  const activeCount = [filters.q, filters.category, filters.fabric, filters.colour, filters.occasion, filters.min || filters.max].filter(Boolean).length;
  const rangeError = filters.min && filters.max && Number(filters.min) > Number(filters.max);

  const select = (key: "category" | "fabric" | "colour" | "occasion", label: string, options: [string, string][]) => (
    <label className="block">
      <span className="label">{label}</span>
      <select className="field" name={key} value={filters[key]} onChange={(e) => set(key, e.target.value)}>
        <option value="">All</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
  const same = (list: string[]): [string, string][] => unique(list).map((v) => [v, v]);

  const panel = (
    <div className="space-y-4">
      {select("category", "Category", categories.map((c) => [c.id, c.name]))}
      {select("fabric", "Fabric", same(products.map((p) => p.fabric)))}
      {select("colour", "Colour", same(products.map((p) => p.colour)))}
      {select("occasion", "Occasion", same(products.flatMap((p) => p.occasions)))}
      {settings.showPrices && (
        <fieldset>
          <legend className="label">Price (₹)</legend>
          <div className="flex gap-2">
            {(["min", "max"] as const).map((k) => (
              <input key={k} name={k} className="field min-w-0" inputMode="numeric" placeholder={k === "min" ? "Min" : "Max"} aria-label={`${k === "min" ? "Minimum" : "Maximum"} price`}
                value={filters[k]} onChange={(e) => set(k, e.target.value.replace(/\D/g, ""))} />
            ))}
          </div>
          {rangeError ? <p role="alert" className="mt-1 text-xs text-red-700">Minimum is higher than maximum.</p>
            : <p className="mt-1 text-xs text-charcoal/60">A price range hides “Enquire for Price” items.</p>}
        </fieldset>
      )}
      <button type="button" className="btn btn-outline w-full" onClick={clear} disabled={!activeCount && sort === "newest"}>Clear filters</button>
    </div>
  );

  return (
    <div className="wrap py-8 sm:py-12">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-charcoal/50" aria-hidden />
          <input className="field !pl-10" type="search" aria-label="Search sarees" placeholder="Search name, SKU, fabric, colour…" value={filters.q} onChange={(e) => set("q", e.target.value)} />
        </div>
        <div className="flex gap-3">
          <button type="button" className="btn btn-outline flex-1 lg:!hidden" onClick={() => setDrawer(true)}>
            <SlidersHorizontal className="size-4" /> Filters{activeCount ? ` (${activeCount})` : ""}
          </button>
          <select className="field flex-1 sm:w-52" aria-label="Sort by" value={sort} onChange={(e) => set("sort", e.target.value)}>
            <option value="newest">Newest first</option>
            {settings.showPrices && <><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></>}
          </select>
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-[15rem_1fr] lg:gap-8">
        <aside aria-label="Filters" className="hidden lg:block">{panel}</aside>
        <div>
          {!hydrated ? <GridSkeleton /> : (
            <>
              <p className="mb-4 text-sm text-charcoal/70" role="status">{results.length} {results.length === 1 ? "saree" : "sarees"}</p>
              {results.length ? (
                <div className="[&>div]:lg:grid-cols-3 [&>div]:xl:grid-cols-4"><ProductGrid products={results} /></div>
              ) : (
                <EmptyState title="No sarees match" text="Try a different search or remove a filter." action={<button type="button" className="btn btn-primary" onClick={clear}>Clear filters</button>} />
              )}
            </>
          )}
        </div>
      </div>

      <Dialog open={drawer} onClose={() => setDrawer(false)} title="Filters">
        {panel}
        <button type="button" className="btn btn-primary mt-3 w-full" onClick={() => setDrawer(false)}>Show {results.length} results</button>
      </Dialog>
    </div>
  );
}
