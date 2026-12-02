import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle, ShoppingBag, Store } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { useStore } from "@/hooks/use-store";
import { contentStore } from "@/services/settings";

const HIGHLIGHTS = [
  { Icon: Store, label: "Wholesale orders" },
  { Icon: ShoppingBag, label: "Retail orders" },
  { Icon: MessageCircle, label: "WhatsApp enquiry" },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const c = useStore(contentStore);
  const reduced = Boolean(useReducedMotion());

  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay, duration: 0.6, ease: EASE },
        };

  return (
    <section id="hero-section" className="hero-bg relative isolate flex items-center overflow-hidden text-ivory lg:h-[100svh] lg:min-h-[580px] lg:max-h-[860px]">
      {/* Subtle saree brocade texture, visible on the left and softly faded toward the portrait */}
      <div
        aria-hidden
        className="hero-pattern pointer-events-none absolute inset-y-0 left-0 w-full opacity-[0.26] [mask-image:radial-gradient(ellipse_90%_85%_at_18%_50%,black_30%,rgba(0,0,0,0.55)_70%,transparent_100%)] lg:w-3/5"
      />

      {/* Right-aligned portrait with light, narrow edge blend so the saree & shoulder stay bright */}
      <motion.div
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.85, ease: EASE }}
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.15)_10%,rgba(0,0,0,0.65)_24%,black_40%)] lg:block"
      >
        <Photo
          src={c.heroImage}
          sizes="52vw"
          className="size-full"
          imgClassName="object-cover object-[50%_18%] brightness-[1.08]"
          priority
        />
        {/* Light, narrow burgundy edge veil so the shoulder and saree stay luminous */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_right,#521728_0%,rgba(82,23,40,0.35)_18%,transparent_38%)]"
        />
        {/* Subtle top & bottom edge softening */}
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-b from-burgundy/15 via-transparent to-burgundy/20"
        />
      </motion.div>

      <div className="wrap relative z-10 grid items-center gap-8 pb-10 pt-24 sm:pb-12 sm:pt-28 lg:grid-cols-2 lg:pb-10 lg:pt-20">
        <div className="max-w-lg lg:pr-6">
          <motion.p {...rise(0.05)} className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
            Handwoven heritage
          </motion.p>

          <h1 className="mt-3.5 overflow-hidden pb-1 text-[2.5rem] leading-[1.07] sm:text-5xl lg:text-[clamp(2.85rem,4.15vw,4.15rem)]">
            <motion.span
              className="block"
              initial={reduced ? false : { y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ delay: 0.1, duration: 0.75, ease: EASE }}
            >
              {c.heroTitle}
            </motion.span>
          </h1>

          <motion.div
            aria-hidden
            initial={reduced ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.45, duration: 0.6, ease: EASE }}
            className="mt-5 h-px w-12 origin-left bg-gold/80"
          />

          <motion.p {...rise(0.55)} className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-ivory/85 sm:text-lg">
            {c.heroText}
          </motion.p>

          <motion.div {...rise(0.68)} className="mt-7 flex flex-col gap-3.5 sm:flex-row">
            <Link to="/collections" className="btn btn-gold group">
              Explore collections
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link to="/wholesale#enquiry" className="btn btn-light">
              Wholesale enquiry
            </Link>
          </motion.div>

          <motion.ul
            {...rise(0.8)}
            className="mt-8 flex flex-wrap gap-x-7 gap-y-2.5 border-t border-gold/15 pt-5 text-[0.82rem] text-ivory/75"
          >
            {HIGHLIGHTS.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="size-4 text-gold/90" strokeWidth={1.5} aria-hidden />
                {label}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Mobile/tablet portrait */}
        <div className="overflow-hidden rounded-2xl border border-gold/25 shadow-xl lg:hidden">
          <Photo
            src={c.heroImage}
            sizes="95vw"
            className="aspect-[4/5] w-full"
            imgClassName="object-cover object-[50%_14%]"
            priority
          />
        </div>
      </div>
    </section>
  );
}
