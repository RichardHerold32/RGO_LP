"use client";

import { AnimatePresence, motion } from "motion/react";
import { useNow } from "@/hooks/useNow";
import { splitDuration } from "@/lib/dates";

const UNITS = ["days", "hours", "minutes", "seconds"] as const;
const UNIT_LABELS = { days: "Days", hours: "Hours", minutes: "Min", seconds: "Sec" } as const;

const UNIT_SHORT = { days: "d", hours: "h", minutes: "m", seconds: "s" } as const;

type CountdownProps = {
  /** When the countdown ends (ms since epoch). */
  target: number;
  /** Shown above the digits, e.g. "Level 2 starts in". */
  label: string;
  /** Shown in place of the digits once `target` has passed. */
  ended: string;
  /** The one-line version used where space is tight (the hero on phones and tablets). */
  compact?: boolean;
};

/** Live countdown to `target`, ticking every second. */
export function Countdown({ target, label: title, ended, compact = false }: CountdownProps) {
  const now = useNow(target);

  if (now !== null && now >= target) {
    return (
      <p
        className={
          compact
            ? "font-serif text-sm italic leading-snug text-brand"
            : "font-serif text-xl italic text-brand sm:text-2xl"
        }
        role="status"
      >
        {ended}
      </p>
    );
  }

  const parts = now === null ? null : splitDuration(target - now);
  const label = parts
    ? `${title} ${parts.days} days, ${parts.hours} hours, ${parts.minutes} minutes and ${parts.seconds} seconds`
    : title;

  if (compact) {
    return (
      <div
        role="timer"
        aria-label={label}
        className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5"
      >
        <p className="text-[0.5625rem] font-bold uppercase tracking-[0.18em] text-accent sm:text-[0.6875rem]">
          {title}
        </p>
        <p
          aria-hidden
          className="flex justify-center gap-1.5 font-serif text-[1.0625rem] font-medium leading-6 tabular-nums whitespace-nowrap text-brand sm:gap-2.5 sm:text-2xl sm:leading-8"
        >
          {UNITS.map((unit) => (
            <span key={unit} className={unit === "seconds" ? "max-[359px]:hidden" : undefined}>
              {parts ? String(parts[unit]).padStart(2, "0") : "--"}
              <span className="ml-px font-sans text-[0.6875rem] font-bold text-muted sm:text-xs">
                {UNIT_SHORT[unit]}
              </span>
            </span>
          ))}
        </p>
      </div>
    );
  }

  return (
    <div role="timer" aria-label={label} className="w-full">
      <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
        <span aria-hidden className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold-500 opacity-70" />
          <span className="relative inline-flex size-2 rounded-full bg-gold-500" />
        </span>
        {title}
      </p>
      <div aria-hidden className="grid grid-cols-4 divide-x divide-line">
        {UNITS.map((unit) => {
          const text = parts ? String(parts[unit]).padStart(2, "0") : "--";
          return (
            <div key={unit} className="text-center">
              <div className="relative h-11 overflow-y-clip sm:h-12">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.span
                    key={text}
                    initial={{ y: "70%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-70%", opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="block font-serif text-[2.35rem] font-medium leading-[2.75rem] tabular-nums text-brand sm:text-[2.6rem] sm:leading-[3rem]"
                  >
                    {text}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="mt-0.5 text-[0.625rem] font-bold uppercase tracking-[0.2em] text-muted">
                {UNIT_LABELS[unit]}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
