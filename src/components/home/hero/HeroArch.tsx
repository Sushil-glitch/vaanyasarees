import { motion } from "framer-motion";
import { Photo } from "@/components/ui/photo";

interface HeroArchProps {
  image: string;
  reducedMotion: boolean;
}

/**
 * Clean editorial portrait frame with an offset gold hairline border.
 */
export function HeroArch({ image, reducedMotion }: HeroArchProps) {
  return (
    <div className="relative mx-auto w-full max-w-[17.5rem] sm:max-w-[20rem] lg:max-w-[min(23rem,46svh)] xl:max-w-[min(25.5rem,52svh)]">
      {/* Offset gold hairline frame */}
      <motion.div
        aria-hidden
        initial={reducedMotion ? false : { opacity: 0, x: 8, y: 8 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.45, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-2xl border border-gold/65 sm:translate-x-4 sm:translate-y-4"
      />

      {/* Portrait */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-champagne shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)] ring-1 ring-inset ring-gold/30"
      >
        <Photo
          src={image}
          sizes="(min-width: 1024px) 26rem, 80vw"
          className="size-full"
          imgClassName="object-cover object-[50%_15%]"
          priority
        />
      </motion.div>
    </div>
  );
}
