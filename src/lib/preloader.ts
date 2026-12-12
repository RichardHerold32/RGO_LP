import { useSyncExternalStore } from "react";

/**
 * The shortest time the welcome poster stays up, in ms, counted from when the page was
 * requested. It lifts as soon as this has passed and the page has finished loading.
 */
export const PRELOADER_MS = 4500;
/** On a very slow connection the poster stops waiting for the page after this long, in ms. */
export const PRELOADER_MAX_MS = 9000;
/** How long the lift itself takes, in ms. Keep in step with the transition in Preloader.tsx. */
export const PRELOADER_EXIT_MS = 900;

const EVENT = "rgo:preloader-done";
const isDone = () => document.documentElement.dataset.preloader === "done";

/** Called by the preloader the moment it starts to lift. */
export function announcePreloaderDone() {
  document.documentElement.dataset.preloader = "done";
  window.dispatchEvent(new Event(EVENT));
}

/** Runs `callback` once the preloader is out of the way (at once, if it already is). */
export function onPreloaderDone(callback: () => void): () => void {
  if (isDone()) {
    callback();
    return () => {};
  }
  window.addEventListener(EVENT, callback, { once: true });
  return () => window.removeEventListener(EVENT, callback);
}

function subscribe(listener: () => void) {
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}

/** `true` once the preloader has started to lift; things behind it can wait for this. */
export function usePreloaderDone() {
  return useSyncExternalStore(subscribe, isDone, () => false);
}
