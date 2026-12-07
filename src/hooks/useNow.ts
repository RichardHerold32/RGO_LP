"use client";

import { useSyncExternalStore } from "react";

// One shared 1-second clock for every component that needs the current time.
let now = 0;
let timer: ReturnType<typeof setTimeout> | null = null;
const listeners = new Set<() => void>();

function tick() {
  now = Date.now();
  timer = setTimeout(tick, 1000 - (now % 1000));
  listeners.forEach((notify) => notify());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (timer === null) {
    now = Date.now();
    timer = setTimeout(tick, 1000 - (now % 1000));
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  };
}

function getSnapshot() {
  if (now === 0) now = Date.now();
  return now;
}

function getServerSnapshot() {
  return null;
}

/** Current time in ms, ticking every second. `null` until hydrated. */
export function useNow(stopAt = Infinity): number | null {
  return useSyncExternalStore(subscribe, () => Math.min(getSnapshot(), stopAt), getServerSnapshot);
}

export function useDeadlineReached(deadline: number) {
  return useSyncExternalStore(subscribe, () => getSnapshot() >= deadline, () => false);
}
