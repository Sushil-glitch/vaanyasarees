"use client";
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Check } from "lucide-react";

interface UI {
  bagOpen: boolean;
  setBagOpen: (open: boolean) => void;
  toast: (message: string) => void;
}
const Context = createContext<UI | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [bagOpen, setBagOpen] = useState(false);
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const toast = useCallback((next: string) => {
    clearTimeout(timer.current);
    setMessage(next);
    timer.current = setTimeout(() => setMessage(""), 2800);
  }, []);
  const value = useMemo(() => ({ bagOpen, setBagOpen, toast }), [bagOpen, toast]);
  return (
    <Context.Provider value={value}>
      <MotionConfig reducedMotion="user">
        {children}
        <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-[70] flex justify-center px-4">
          <AnimatePresence>
            {message && (
              <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="flex items-center gap-2 border border-gold/50 bg-burgundy px-4 py-3 text-sm text-ivory shadow-xl">
                <Check className="size-4 shrink-0 text-gold" aria-hidden /> {message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </Context.Provider>
  );
}

export function useUI() {
  const ui = useContext(Context);
  if (!ui) throw new Error("useUI must be used inside UIProvider");
  return ui;
}
