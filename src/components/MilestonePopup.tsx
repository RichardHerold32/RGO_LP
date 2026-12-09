"use client";

import { ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { hero, milestone } from "@/content/site";
import { cn, formatInr } from "@/lib/utils";
import { Emblem } from "./Logo";
import { CountUp } from "./ui/CountUp";

/** Wait for the hero's entrance to finish before the pop-up appears. */
const OPEN_DELAY_MS = 1400;

async function celebrate() {
  const { default: confetti } = await import("canvas-confetti");
  const colors = ["#d9b44a", "#f3e3b3", "#177457", "#7fd9b0", "#fbf8f1"];
  const shared = { particleCount: 90, spread: 75, colors, zIndex: 100, disableForReducedMotion: true };
  confetti({ ...shared, origin: { x: 0.15, y: 0.7 }, angle: 60 });
  confetti({ ...shared, origin: { x: 0.85, y: 0.7 }, angle: 120 });
}

/**
 * A celebration pop-up for crossing 2,000 registrations.
 * It opens every time the page loads, in the light and the dark theme alike, with a burst
 * of confetti. The card keeps its ivory look in both themes.
 * Close it with the buttons, the Escape key or a tap outside the card.
 */
export function MilestonePopup() {
  const [open, setOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const dismissRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
      void celebrate();
    }, OPEN_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  // While open, the page behind does not scroll. Focus moves to the main button without
  // scrolling, so a card taller than the screen still starts at its top.
  useEffect(() => {
    if (!open) return;
    dismissRef.current?.focus({ preventScroll: true });
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [open]);

  function close() {
    setOpen(false);
  }

  // Escape closes; Tab stays inside the card.
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      close();
      return;
    }
    if (event.key !== "Tab") return;
    const buttons = cardRef.current?.querySelectorAll<HTMLElement>("button");
    if (!buttons?.length) return;
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={close}
          onKeyDown={onKeyDown}
          className="fixed inset-0 z-[80] flex overflow-y-auto bg-forest-950/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            ref={cardRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="milestone-title"
            aria-describedby="milestone-note"
            initial={{ opacity: 0, scale: 0.86, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", stiffness: 240, damping: 24 }}
            onClick={(event) => event.stopPropagation()}
            className="relative m-auto w-full max-w-md rounded-[2rem] bg-linear-to-br from-gold-300 via-gold-500 to-gold-300 p-[3px] shadow-[0_40px_90px_-30px_rgb(0_0_0/0.8)] sm:max-w-lg"
          >
            <div className="relative isolate overflow-hidden rounded-[calc(2rem-3px)] bg-ivory-50 px-5 pb-7 pt-9 text-center text-forest-950 sm:px-10 sm:pb-9 sm:pt-12">
              {/* Backdrop: slow gold rays and a soft glow behind the number */}
              <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
                <div className="rays absolute left-1/2 top-[46%] aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full" />
                <div className="absolute inset-0 bg-[radial-gradient(60%_42%_at_50%_46%,rgb(251_248_241/0.92),transparent_75%)]" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-gold-200/70 to-transparent" />
              </div>

              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full border border-forest-950/15 text-forest-900 transition-colors hover:bg-forest-950/5 sm:right-4 sm:top-4"
              >
                <X aria-hidden className="size-5" />
              </button>

              <p className="flex flex-col items-center justify-center gap-2 text-[0.625rem] font-bold uppercase tracking-[0.22em] whitespace-nowrap text-gold-700 max-[359px]:tracking-[0.14em] sm:flex-row sm:gap-2.5 sm:text-xs sm:tracking-[0.26em]">
                <Emblem className="size-9 sm:size-8" />
                {hero.org}
              </p>

              <h2 id="milestone-title" className="mt-5">
                {/* Ribbon with notched ends */}
                <motion.span
                  initial={{ opacity: 0, y: -14, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 20 }}
                  className="mx-auto block w-fit drop-shadow-[0_10px_14px_rgb(6_53_40/0.35)]"
                >
                  <span className="block bg-linear-to-b from-gold-300 to-gold-500 p-[2px] [clip-path:polygon(0_0,100%_0,calc(100%-0.9rem)_50%,100%_100%,0_100%,0.9rem_50%)]">
                    <span className="block bg-linear-to-b from-forest-700 to-forest-900 px-8 py-2 font-serif text-[1.375rem] font-semibold leading-tight text-ivory-50 [clip-path:polygon(0_0,100%_0,calc(100%-0.9rem)_50%,100%_100%,0_100%,0.9rem_50%)] sm:px-11 sm:py-2.5 sm:text-3xl">
                      {milestone.ribbon}
                    </span>
                  </span>
                </motion.span>

                <span className="mt-5 block font-serif text-xl font-medium italic text-forest-800 sm:text-2xl">
                  {milestone.lead}
                </span>

                {/* The number between two laurels */}
                <span className="mt-1 flex items-center justify-center gap-1.5 sm:gap-3">
                  <Laurel className="h-20 w-7 shrink-0 sm:h-28 sm:w-10" />
                  <span
                    aria-label={`${formatInr(milestone.count)}+`}
                    className="font-serif text-[clamp(3.25rem,17vw,6rem)] font-semibold leading-[1.05] tracking-tight text-forest-800 [-webkit-text-stroke:3px_#c39a2e] [paint-order:stroke_fill] drop-shadow-[0_6px_10px_rgb(166_127_30/0.35)]"
                  >
                    <span aria-hidden className="flex items-start">
                      <CountUp to={milestone.count} duration={1.6} />
                      <span className="mt-[0.16em] font-sans text-[0.6em] font-extrabold [-webkit-text-stroke:2px_#c39a2e]">
                        +
                      </span>
                    </span>
                  </span>
                  <Laurel className="h-20 w-7 shrink-0 -scale-x-100 sm:h-28 sm:w-10" />
                </span>

                <span className="block font-serif text-[clamp(1.9rem,9vw,2.75rem)] font-semibold leading-tight text-forest-900">
                  {milestone.unit}
                </span>
              </h2>

              <p aria-hidden className="mt-4 flex items-center justify-center gap-3 text-gold-500">
                <span className="h-px w-12 bg-current opacity-60" />
                ✦
                <span className="h-px w-12 bg-current opacity-60" />
              </p>

              <p
                id="milestone-note"
                className="mx-auto mt-3 max-w-xs font-serif text-lg italic leading-snug text-balance text-forest-900 sm:max-w-sm sm:text-xl"
              >
                {milestone.note}
              </p>

              <button
                type="button"
                ref={dismissRef}
                onClick={close}
                className="group mt-6 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-forest-800 py-2 pl-7 pr-2.5 text-[0.9375rem] font-bold text-ivory-50 shadow-[0_16px_36px_-14px_rgb(6_53_40/0.7)] transition-transform hover:-translate-y-0.5"
              >
                {milestone.dismiss}
                <span className="flex size-8 items-center justify-center rounded-full bg-gold-400 text-forest-950 transition-transform group-hover:translate-x-0.5">
                  <ArrowRight aria-hidden className="size-4" />
                </span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Leaves climb the stem in pairs: [distance along the stem 0–1, leaf length].
const LEAVES = [
  [0.08, 13],
  [0.24, 15],
  [0.4, 16],
  [0.56, 16],
  [0.72, 15],
  [0.88, 13],
] as const;

/** One gold laurel branch, curving like an opening bracket. Mirror it for the other side. */
function Laurel({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 40 112" className={cn("text-gold-500", className)} fill="currentColor">
      <path d="M30 108C10 88 6 44 26 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      {LEAVES.map(([t, size]) => {
        // Point on the stem's curve (a quadratic through the same three anchors).
        const x = (1 - t) * (1 - t) * 30 + 2 * (1 - t) * t * 2 + t * t * 26;
        const y = (1 - t) * (1 - t) * 108 + 2 * (1 - t) * t * 58 + t * t * 6;
        const tilt = -62 + t * 84;
        return (
          <g key={t} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
            <ellipse cx={-size / 2} cy="0" rx={size / 2} ry="3.6" transform={`rotate(${(tilt + 28).toFixed(0)})`} />
            <ellipse cx={size / 2} cy="0" rx={size / 2} ry="3.6" transform={`rotate(${(tilt - 52).toFixed(0)})`} />
          </g>
        );
      })}
      <ellipse cx="27" cy="3" rx="3.2" ry="6" transform="rotate(24 27 3)" />
    </svg>
  );
}
