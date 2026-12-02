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

/** Live countdown to Level 1, then to the Grand Finale, then a thank-you note. */
export function Countdown() {
  const now = useNow();
  const target = now === null ? TARGETS[0] : TARGETS.find((item) => item.at > now);

  if (!target) {
    return (
      <p className="font-serif text-xl italic text-brand sm:text-2xl" role="status">
        {countdown.done}
      </p>
    );
  }

  const parts = now === null ? null : splitDuration(target.at - now);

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
