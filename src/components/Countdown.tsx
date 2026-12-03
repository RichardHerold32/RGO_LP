"use client";

import { AnimatePresence, motion } from "motion/react";
import { countdown } from "@/content/site";
import { useNow } from "@/hooks/useNow";
import { splitDuration } from "@/lib/dates";

const TARGETS = countdown.targets.map((target) => ({
  label: target.label,
  at: new Date(target.at).getTime(),
}));

const UNITS = ["days", "hours", "minutes", "seconds"] as const;
const UNIT_LABELS = { days: "Days", hours: "Hours", minutes: "Min", seconds: "Sec" } as const;

const UNIT_SHORT = { days: "d", hours: "h", minutes: "m", seconds: "s" } as const;

/**
 * Live countdown to Level 1, then to the Grand Finale, then a thank-you note.
 * `compact` is the one-line version used where space is tight (the hero on phones and tablets).
 */
export function Countdown({ compact = false }: { compact?: boolean }) {
  const now = useNow();
  const target = now === null ? TARGETS[0] : TARGETS.find((item) => item.at > now);

  if (!target) {
    return (
      <p
        className={
          compact
            ? "font-serif text-sm italic leading-snug text-brand"
            : "font-serif text-xl italic text-brand sm:text-2xl"
        }
        role="status"
      >
        {countdown.done}
      </p>
    );
  }

  const parts = now === null ? null : splitDuration(target.at - now);

  if (compact) {
    return (
      <div
        role="timer"
        aria-label={
          parts
            ? `${target.label} ${parts.days} days, ${parts.hours} hours and ${parts.minutes} minutes`
            : target.label
        }
      >
        <p className="text-[0.5625rem] font-bold uppercase tracking-[0.18em] text-accent sm:text-[0.6875rem]">
          {target.label}
        </p>
        <p
          aria-hidden
          className="mt-0.5 flex justify-center gap-1.5 font-serif text-[1.0625rem] font-medium leading-6 tabular-nums whitespace-nowrap text-brand sm:gap-2.5 sm:text-2xl sm:leading-8"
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
    <div
      role="timer"
      aria-label={
        parts
          ? `${target.label} ${parts.days} days, ${parts.hours} hours and ${parts.minutes} minutes`
          : target.label
      }
    >
      <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
        <span aria-hidden className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold-500 opacity-70" />
          <span className="relative inline-flex size-2 rounded-full bg-gold-500" />
        </span>
        {target.label}
      </p>
      <div aria-hidden className="flex divide-x divide-line">
        {UNITS.map((unit) => {
          const text = parts ? String(parts[unit]).padStart(2, "0") : "--";
          return (
            <div key={unit} className="px-3.5 text-center first:pl-0 last:pr-0 sm:px-4">
              <div className="relative h-11 w-[2.6rem] overflow-hidden sm:h-12 sm:w-12">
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
