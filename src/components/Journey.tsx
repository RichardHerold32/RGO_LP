"use client";

import { ArrowRight, CalendarDays, Check, MapPin, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { journey } from "@/content/site";
import { useNow } from "@/hooks/useNow";
import { dayPhase, type Phase } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { activeRound, resultLinkProps } from "@/results";
import { Reveal } from "./ui/Reveal";
import { Container, SectionHeading } from "./ui/Section";

const { steps } = journey;

// Height of the tier that carries the result button.
const TIER_WITH_RESULT = "h-[9.5rem] sm:h-[11rem]";

const PHASE_LABEL: Record<Phase, string> = {
  upcoming: "Upcoming",
  today: "Today",
  done: "Completed",
};

// Each tier is cut narrower than the one above, so the three stack into a funnel.
const TIER_SHAPE = [
  "polygon(0 0, 100% 0, 91% 100%, 9% 100%)",
  "polygon(9% 0, 91% 0, 82% 100%, 18% 100%)",
  "polygon(18% 0, 82% 0, 75% 100%, 25% 100%)",
];

/** `finalists`: the Grand Finale qualifiers, shown under the funnel (rendered on the server). */
export function Journey({ finalists }: { finalists?: ReactNode }) {
  const now = useNow();
  const phases = steps.map((step) => (now === null ? null : dayPhase(now, step.day)));
  const [picked, setPicked] = useState<number | null>(null);

  // Until someone picks a level, show the one happening now or coming next.
  const next = phases.findIndex((phase) => phase !== null && phase !== "done");
  const active = picked ?? (next === -1 ? (now === null ? 0 : steps.length - 1) : next);
  const step = steps[active];
  const phase = phases[active];

  return (
    <section id="levels" className="bg-bg-alt py-16 sm:py-20 lg:py-28">
      <Container>
        <SectionHeading index="03" eyebrow={journey.eyebrow} title={journey.title} lead={journey.lead} />

        <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          {/* The funnel doubles as the level picker */}
          <Reveal className="grid gap-1.5">
            {/* `contents` puts the tiers on this grid, so the result button can share a row with one */}
            <div role="tablist" aria-label="Levels" className="contents">
              {steps.map((item, index) => {
                const selected = index === active;
                return (
                  <button
                    key={item.level}
                    type="button"
                    role="tab"
                    id={`level-tab-${index}`}
                    aria-selected={selected}
                    aria-controls="level-panel"
                    onClick={() => setPicked(index)}
                    style={{ clipPath: TIER_SHAPE[index], gridArea: `${index + 1} / 1` }}
                    className={cn(
                      "group flex min-h-[6.5rem] flex-col items-center justify-center px-[26%] py-4 text-center transition-colors duration-300 focus-visible:outline-none sm:min-h-32",
                      // This tier makes room for the result button laid over its lower half.
                      index === activeRound?.journeyStep && `${TIER_WITH_RESULT} pb-14 sm:pb-16`,
                      selected
                        ? "bg-brand text-on-brand"
                        : "bg-surface text-ink hover:bg-gold-200 hover:text-forest-950",
                    )}
                  >
                    <span
                      className={cn(
                        "font-serif text-2xl font-medium leading-tight group-focus-visible:underline sm:text-3xl",
                      )}
                    >
                      {item.level}
                    </span>
                    <span
                      className={cn(
                        "mt-1 block text-[0.6875rem] font-bold uppercase leading-tight tracking-wider sm:text-xs",
                        selected ? "text-on-brand/75" : "text-muted group-hover:text-forest-900",
                      )}
                    >
                      <Users aria-hidden className="mr-1.5 hidden size-3.5 align-[-0.15em] sm:inline-block" />
                      {item.stage}
                    </span>
                  </button>
                );
              })}
              <span aria-hidden className="mx-auto mt-1 h-10 w-px bg-linear-to-b from-gold-500 to-transparent" />
            </div>

            {/* The result check, laid over the tier of its level. It sits outside the tab list
                (which may hold only tabs). */}
            {activeRound && (
              <div
                style={{ gridArea: `${activeRound.journeyStep + 1} / 1` }}
                className="pointer-events-none z-10 flex items-end justify-center pb-4 sm:pb-5"
              >
                <a
                  {...resultLinkProps}
                  className={cn(
                    "group pointer-events-auto inline-flex min-h-10 items-center gap-2 rounded-full py-1.5 pl-4 pr-1.5 text-sm font-bold whitespace-nowrap shadow-[0_10px_24px_-12px_rgb(6_53_40/0.7)] transition-transform hover:-translate-y-0.5 sm:min-h-11 sm:pl-5",
                    active === activeRound.journeyStep
                      ? "bg-gold-400 text-forest-950 dark:bg-forest-950 dark:text-gold-300"
                      : "bg-brand text-on-brand",
                  )}
                >
                  <span className="sm:hidden">{activeRound.button.short}</span>
                  <span className="hidden sm:inline">{activeRound.button.label}</span>
                  <span
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-full transition-transform group-hover:translate-x-0.5 sm:size-8",
                      active === activeRound.journeyStep
                        ? "bg-forest-900 text-gold-300 dark:bg-gold-400 dark:text-forest-950"
                        : "bg-gold-400 text-forest-950 dark:bg-forest-950 dark:text-gold-300",
                    )}
                  >
                    <ArrowRight aria-hidden className="size-4" />
                  </span>
                </a>
              </div>
            )}
          </Reveal>

          {/* Details of the selected level */}
          <Reveal delay={0.12}>
            <div
              role="tabpanel"
              id="level-panel"
              aria-labelledby={`level-tab-${active}`}
              className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-6 shadow-card sm:p-10"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-6 -top-6 font-serif text-[9rem] font-medium italic leading-none text-brand/[0.07] sm:text-[13rem]"
                  >
                    {step.numeral}
                  </span>

                  <div className="relative flex min-h-7 flex-wrap items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-[0.24em] text-accent">
                      {step.level}
                    </span>
                    {phase && (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-wider",
                          phase === "today" && "bg-gold-400 text-forest-950",
                          phase === "done" && "bg-success/15 text-success",
                          phase === "upcoming" && "bg-bg-alt text-muted",
                        )}
                      >
                        {phase === "today" && (
                          <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-forest-950" />
                        )}
                        {phase === "done" && <Check aria-hidden className="size-3" />}
                        {PHASE_LABEL[phase]}
                      </span>
                    )}
                  </div>

                  <h3 className="relative mt-3 font-serif text-[clamp(2rem,4.6vw,3.25rem)] font-medium leading-[1.05] tracking-tight text-ink">
                    {step.title}
                  </h3>

                  <dl className="relative mt-6 grid gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-3 rounded-2xl bg-bg-alt px-4 py-3">
                      <CalendarDays aria-hidden className="size-5 shrink-0 text-accent" />
                      <div>
                        <dt className="text-[0.625rem] font-bold uppercase tracking-[0.2em] text-muted">
                          Date
                        </dt>
                        <dd className="font-bold text-ink">{step.date}</dd>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl bg-bg-alt px-4 py-3">
                      <MapPin aria-hidden className="size-5 shrink-0 text-accent" />
                      <div>
                        <dt className="text-[0.625rem] font-bold uppercase tracking-[0.2em] text-muted">
                          Venue
                        </dt>
                        <dd className="font-bold text-ink">{step.place}</dd>
                      </div>
                    </div>
                  </dl>

                  <ul className="relative mt-7 space-y-3.5 border-t border-line pt-7">
                    {step.points.map((point, index) => (
                      <motion.li
                        key={point}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.12 + index * 0.07 }}
                        className="flex items-start gap-3 text-base text-ink sm:text-lg"
                      >
                        <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-on-brand">
                          <Check aria-hidden className="size-3" strokeWidth={3} />
                        </span>
                        {point}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Step dots */}
            <div className="mt-5 flex items-center justify-center gap-2 lg:justify-start">
              {steps.map((item, index) => (
                <button
                  key={item.level}
                  type="button"
                  tabIndex={-1}
                  aria-hidden
                  onClick={() => setPicked(index)}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    index === active ? "w-10 bg-brand" : "w-4 bg-line hover:bg-gold-500",
                  )}
                />
              ))}
            </div>
          </Reveal>
        </div>

        {finalists}
      </Container>
    </section>
  );
}
