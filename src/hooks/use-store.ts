"use client";
import { useSyncExternalStore } from "react";
import type { Store } from "@/services/storage";

export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(
    (l) => store.subscribe(l),
    () => store.get(),
    () => store.getServer(),
  );
}

const noop = () => () => {};
/** false during SSR and hydration, true once localStorage can be trusted. */
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);
