/**
 * A tiny observable store over localStorage. Services are built on this; to move
 * to a real API, reimplement the services (not the UI components).
 */
export interface Store<T> {
  get(): T;
  getServer(): T;
  set(next: T | ((current: T) => T)): boolean;
  reset(): void;
  subscribe(listener: () => void): () => void;
}

const PREFIX = "akshara:v1:";

export function createStore<T>(key: string, seed: T, isValid: (v: unknown) => boolean): Store<T> {
  let cache: T | undefined;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((l) => l());

  const read = (): T => {
    try {
      const raw = window.localStorage.getItem(PREFIX + key);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (isValid(parsed)) return parsed as T;
      }
    } catch {
      /* storage blocked or corrupt: fall back to seed */
    }
    return seed;
  };

  return {
    get() {
      if (typeof window === "undefined") return seed;
      if (cache === undefined) cache = read();
      return cache;
    },
    getServer: () => seed,
    set(next) {
      const value = typeof next === "function" ? (next as (c: T) => T)(this.get()) : next;
      try {
        window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
      } catch {
        return false; // quota exceeded or storage disabled
      }
      cache = value;
      emit();
      return true;
    },
    reset() {
      try { window.localStorage.removeItem(PREFIX + key); } catch { /* ignore */ }
      cache = seed;
      emit();
    },
    subscribe(listener) {
      listeners.add(listener);
      const onStorage = (e: StorageEvent) => {
        if (e.key === PREFIX + key || e.key === null) { cache = undefined; listener(); }
      };
      window.addEventListener("storage", onStorage);
      return () => { listeners.delete(listener); window.removeEventListener("storage", onStorage); };
    },
  };
}

export const isArray = Array.isArray;
export const isObject = (v: unknown) => typeof v === "object" && v !== null && !Array.isArray(v);
export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
