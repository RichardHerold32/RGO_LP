"use client";

import { useCallback, useSyncExternalStore } from "react";

// Values written this visit. Also the fallback when storage is blocked (private mode).
const memory = new Map<string, string>();
const listeners = new Set<() => void>();

function read(key: string) {
  const cached = memory.get(key);
  if (cached !== undefined) return cached;
  try {
    return window.localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/**
 * A string kept in localStorage.
 * Returns `null` on the server and during hydration, then the stored value ("" if none).
 */
export function useLocalStorage(key: string) {
  const value = useSyncExternalStore<string | null>(
    subscribe,
    () => read(key),
    () => null,
  );

  const write = useCallback(
    (next: string) => {
      memory.set(key, next);
      try {
        window.localStorage.setItem(key, next);
      } catch {
        // Storage unavailable: the value still lasts for this visit.
      }
      listeners.forEach((notify) => notify());
    },
    [key],
  );

  return [value, write] as const;
}
