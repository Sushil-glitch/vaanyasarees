"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useHydrated } from "@/hooks/use-store";
import { cx } from "@/lib/format";

interface Props {
  open: boolean; onClose: () => void; title: string; children: ReactNode;
  variant?: "right" | "left" | "modal"; className?: string;
}

/** Accessible drawer / modal: focus trap, Escape, scroll lock, focus restore. */
export function Dialog(props: Props) {
  const hydrated = useHydrated();
  if (!hydrated) return null;
  return createPortal(<AnimatePresence>{props.open && <Panel {...props} />}</AnimatePresence>, document.body);
}

function Panel({ onClose, title, children, variant = "right", className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close.current();
      if (e.key !== "Tab" || !ref.current) return;
      const items = ref.current.querySelectorAll<HTMLElement>('a[href],button:not(:disabled),input:not(:disabled),select,textarea,summary,[tabindex="0"]');
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = overflow; previous?.focus(); };
  }, []);

  const motionProps = variant === "modal"
    ? { initial: { opacity: 0, scale: 0.97 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.97 } }
    : { initial: { x: variant === "right" ? "100%" : "-100%" }, animate: { x: 0 }, exit: { x: variant === "right" ? "100%" : "-100%" } };

  return (
    <div className={cx("fixed inset-0 z-[60] flex", variant === "right" ? "justify-end" : variant === "modal" ? "items-center justify-center p-3" : "justify-start")}>
      <motion.div className="absolute inset-0 bg-burgundy/60" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <motion.div ref={ref} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} {...motionProps} transition={{ type: "tween", duration: 0.3 }}
        className={cx("relative flex flex-col bg-ivory shadow-2xl outline-none", variant === "modal" ? "max-h-[92dvh] w-full max-w-2xl" : "h-full w-[min(28rem,92vw)]", className)}>
        <div className="flex items-center justify-between border-b border-gold/30 py-2 pl-5 pr-2">
          <h2 className="text-2xl text-burgundy">{title}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close"><X className="size-5" /></button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5">{children}</div>
      </motion.div>
    </div>
  );
}
