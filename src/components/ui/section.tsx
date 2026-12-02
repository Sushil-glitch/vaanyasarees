import type { ReactNode } from "react";
import { cx } from "@/lib/format";

export function SectionHeading({ eyebrow, title, text, center = true, light }: { eyebrow: string; title: string; text?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={cx("mb-10 max-w-2xl", center && "mx-auto text-center")}>
      <p className={cx("eyebrow", light && "!text-gold")}>{eyebrow}</p>
      <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl">{title}</h2>
      <div className={cx("mt-4 h-px w-16 bg-gold", center && "mx-auto")} />
      {text && <p className={cx("mt-4 leading-relaxed", light ? "text-ivory/80" : "text-charcoal/75")}>{text}</p>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <header className="hero-bg relative isolate overflow-hidden border-b border-gold/30 pb-14 pt-28 text-center text-ivory sm:pb-16 sm:pt-32">
      <div
        aria-hidden
        className="hero-pattern pointer-events-none absolute inset-0 opacity-[0.22] [mask-image:radial-gradient(ellipse_85%_85%_at_50%_50%,black_25%,transparent)]"
      />
      <div className="wrap relative z-10">
        <p className="eyebrow !text-gold">{eyebrow}</p>
        <h1 className="mt-3 text-4xl text-ivory sm:text-5xl">{title}</h1>
        {text && <p className="mx-auto mt-4 max-w-xl text-ivory/80">{text}</p>}
      </div>
    </header>
  );
}

export function EmptyState({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return (
    <div className="card mx-auto max-w-lg px-6 py-14 text-center">
      <h2 className="text-2xl text-burgundy">{title}</h2>
      <p className="mt-2 text-sm text-charcoal/70">{text}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function GridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div aria-busy="true" aria-label="Loading" className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="animate-pulse"><div className="aspect-[3/4] bg-beige" /><div className="mt-3 h-4 w-3/4 bg-beige" /></div>
      ))}
    </div>
  );
}
