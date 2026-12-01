import { AdminTitle } from "@/components/admin/ui";
import { Photo } from "@/components/ui/photo";
import { photos } from "@/data/images";

export default function Page() {
  return (
    <>
      <AdminTitle title="Photo review" text="Every stock photo used by the demo. Check each against its name, then swap any in src/data/images.ts." />
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {Object.entries(photos).map(([key, p]) => (
          <li key={key} className="card p-2">
            <Photo src={p.src} alt={p.alt} sizes="25vw" className="aspect-[3/4]" />
            <p className="mt-2 text-sm font-semibold">{key}</p>
            <p className="text-xs text-charcoal/70">{p.alt}</p>
            <a className="text-xs underline" href={p.page} target="_blank" rel="noopener noreferrer">Source</a>
          </li>
        ))}
      </ul>
    </>
  );
}
