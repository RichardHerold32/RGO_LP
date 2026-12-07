"use client";

import { ArrowUpRight, ChevronDown, Star, Trophy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { calendar, registrationClosesAt } from "@/content/site";
import { useNow } from "@/hooks/useNow";
import { cn, formatInr } from "@/lib/utils";
import { Reveal } from "./ui/Reveal";
import { Container, SectionHeading } from "./ui/Section";

const { events } = calendar;
type EventId = (typeof events)[number]["id"];

const IST_OFFSET_MS = 5.5 * 3_600_000;

/**
 * Today's day of the month in India during December 2026.
 * 0 before the month starts, 99 once it is over.
 */
function todayInDecember(now: number) {
  const ist = new Date(now + IST_OFFSET_MS);
  const year = ist.getUTCFullYear();
  const month = ist.getUTCMonth();
  if (year < 2026 || (year === 2026 && month < 11)) return 0;
  if (year > 2026) return 99;
  return ist.getUTCDate();
}

const CELLS: (number | null)[] = [
  ...Array.from({ length: calendar.leadingBlanks }, () => null),
  ...Array.from({ length: calendar.days }, (_, index) => index + 1),
];

export function DatesCalendar() {
  const now = useNow();
  const today = now === null ? null : todayInDecember(now);
  const [picked, setPicked] = useState<EventId | null>(null);

  // Until someone picks a date, show whatever is happening now or coming next.
  const registrationClosed = now !== null && now >= registrationClosesAt;
  const upcoming = events.find((event) =>
    (today === null || event.to >= today) && !(event.id === "registration" && registrationClosed)
  ) ?? events[events.length - 1];
  const selected = picked ?? upcoming.id;

  return (
    <section
      id="dates"
      className="relative isolate overflow-hidden bg-forest-900 py-16 text-ivory-50 sm:py-20 lg:py-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-1/3 size-[32rem] rounded-full bg-forest-600/30 blur-3xl" />
        <div className="absolute -right-32 -top-32 size-96 rounded-full bg-gold-500/15 blur-3xl" />
      </div>

      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:gap-16">
        {/* Agenda */}
        <div>
          <SectionHeading
            index="01"
            eyebrow={calendar.eyebrow}
            title={calendar.title}
            tone="dark"
            className="mb-8 lg:mb-10"
          />
          <Reveal>
            <ul className="border-t border-ivory-50/15">
              {events.map((event) => {
                const open = selected === event.id;
                const past = (today !== null && today > event.to) || (event.id === "registration" && registrationClosed);
                const live = !past && today !== null && today >= event.from && today <= event.to;
                return (
                  <li key={event.id} className="border-b border-ivory-50/15">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`agenda-${event.id}`}
                      onClick={() => setPicked(event.id)}
                      className={cn(
                        "group flex w-full items-center gap-4 py-4 text-left transition-colors sm:gap-6",
                        open ? "text-ivory-50" : "text-ivory-50/70 hover:text-ivory-50",
                      )}
                    >
                      <span
                        className={cn(
                          "w-28 shrink-0 font-serif text-2xl font-medium tracking-tight whitespace-nowrap transition-colors sm:w-36 sm:text-[2rem]",
                          open ? "text-gold-300" : "text-ivory-50/60 group-hover:text-gold-300",
                          past && "line-through decoration-1",
                        )}
                      >
                        {event.date}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2 text-base font-bold sm:text-lg">
                          {event.tag}
                          {live && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-2 py-0.5 text-[0.625rem] font-extrabold uppercase tracking-wider text-forest-950">
                              <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-forest-900" />
                              Now
                            </span>
                          )}
                        </span>
                        <span className="block text-sm text-ivory-50/65">{event.note}</span>
                      </span>
                      <ChevronDown
                        aria-hidden
                        className={cn(
                          "size-5 shrink-0 text-gold-300 transition-transform duration-300",
                          open && "rotate-180",
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          id={`agenda-${event.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-xl pb-5 pl-0 text-[0.9375rem] leading-relaxed text-ivory-50/80 sm:pl-[10.5rem]">
                            {event.detail}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            <a
              href="#prizes"
              className="group mt-6 flex items-center gap-4 rounded-3xl border border-gold-400/50 bg-linear-to-r from-gold-400/20 to-transparent p-4 transition-colors hover:from-gold-400/30 sm:p-5"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gold-400 text-forest-950">
                <Trophy aria-hidden className="size-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-bold uppercase tracking-[0.22em] text-gold-300">
                  {calendar.prize.tag}
                </span>
                <span className="block font-serif text-3xl font-medium leading-tight sm:text-4xl">
                  ₹{formatInr(calendar.prize.amount)}
                </span>
                <span className="block text-sm text-ivory-50/70">{calendar.prize.note}</span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-6 shrink-0 text-gold-300 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </Reveal>
        </div>

        {/* Month view */}
        <Reveal delay={0.15} className="lg:pt-6">
          <div className="rounded-[2rem] bg-ivory-50 p-5 text-forest-950 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] sm:p-7">
            <div className="flex items-baseline justify-between border-b border-forest-950/10 pb-4">
              <h3 className="font-serif text-2xl font-medium sm:text-3xl">{calendar.monthLabel}</h3>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-700">IST</span>
            </div>

            <div className="mt-4 grid grid-cols-7 text-center">
              {calendar.weekdays.map((weekday) => (
                <span
                  key={weekday}
                  className="pb-2 text-[0.625rem] font-bold uppercase tracking-wider text-forest-950/50 sm:text-xs"
                >
                  {weekday}
                </span>
              ))}

              {CELLS.map((day, index) => {
                if (day === null) return <span key={`blank-${index}`} />;
                const range = events.find((item) => item.from !== item.to && day >= item.from && day <= item.to);
                const event = events.find((item) => item.from === day && item.to === day) ?? range;
                const column = index % 7;
                const isToday = today === day;

                if (!event) {
                  return (
                    <span
                      key={day}
                      className="relative flex aspect-square items-center justify-center text-sm font-medium text-forest-950/45"
                    >
                      {day}
                      {isToday && <TodayDot />}
                    </span>
                  );
                }

                const isRange = event.from !== event.to;
                const isSelected = selected === event.id;
                return (
                  <span
                    key={day}
                    className={cn(
                      "relative my-0.5 flex aspect-square items-center justify-center",
                      // A multi-day event reads as one continuous band across the week.
                      range && "transition-colors duration-300",
                      range && (selected === range.id ? "bg-gold-300" : "bg-gold-200"),
                      range && (day === range.from || column === 0) && "rounded-l-full",
                      range && (day === range.to || column === 6) && "rounded-r-full",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setPicked(event.id)}
                      aria-pressed={isSelected}
                      aria-label={`${day} December: ${event.tag}`}
                      className={cn(
                        "relative flex size-[86%] items-center justify-center rounded-full text-sm font-extrabold transition-transform hover:scale-110",
                        isRange && "text-forest-950",
                        !isRange && event.id === "hall-ticket" && "border-2 border-dashed border-gold-600 text-forest-950",
                        !isRange && event.id !== "hall-ticket" && !("featured" in event) && "bg-forest-800 text-ivory-50",
                        "featured" in event && "bg-linear-to-br from-gold-300 to-gold-500 text-forest-950 shadow-[0_6px_16px_-4px_rgb(166_127_30/0.8)]",
                        !isRange && isSelected && "ring-2 ring-forest-950 ring-offset-2 ring-offset-ivory-50",
                      )}
                    >
                      {"featured" in event ? (
                        <span className="flex flex-col items-center leading-none">
                          <Star aria-hidden className="size-2.5 fill-current" />
                          {day}
                        </span>
                      ) : (
                        day
                      )}
                      {isToday && <TodayDot />}
                    </button>
                  </span>
                );
              })}
            </div>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-forest-950/10 pt-4 text-xs font-semibold text-forest-950/75">
              <li className="flex items-center gap-2">
                <span aria-hidden className="h-3 w-6 rounded-full bg-gold-200" />
                Registration
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden className="size-3 rounded-full border-2 border-dashed border-gold-600" />
                E-hall ticket
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden className="size-3 rounded-full bg-forest-800" />
                Test day
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden className="size-3 rounded-full bg-linear-to-br from-gold-300 to-gold-500" />
                Grand Finale
              </li>
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function TodayDot() {
  return (
    <span className="absolute bottom-0.5 left-1/2 flex -translate-x-1/2 flex-col items-center">
      <span aria-hidden className="size-1 rounded-full bg-current" />
      <span className="sr-only">Today</span>
    </span>
  );
}
