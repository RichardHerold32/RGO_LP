const DAY_MS = 86_400_000;

/** Midnight (start of day) in India Standard Time for a `YYYY-MM-DD` date. */
export function istDayStart(day: string) {
  return new Date(`${day}T00:00:00+05:30`).getTime();
}

export type Phase = "upcoming" | "today" | "done";

/** Where `now` falls relative to a single event day (IST). */
export function dayPhase(now: number, day: string): Phase {
  const start = istDayStart(day);
  if (now < start) return "upcoming";
  return now < start + DAY_MS ? "today" : "done";
}

export type WindowPhase = "before" | "open" | "closed";

/** Where `now` falls relative to an inclusive date range (IST). */
export function windowPhase(now: number, firstDay: string, lastDay: string): WindowPhase {
  if (now < istDayStart(firstDay)) return "before";
  return now < istDayStart(lastDay) + DAY_MS ? "open" : "closed";
}

/** Whole days left until the end of `lastDay` (IST), counting today. */
export function daysLeft(now: number, lastDay: string) {
  return Math.max(0, Math.ceil((istDayStart(lastDay) + DAY_MS - now) / DAY_MS));
}

export function splitDuration(ms: number) {
  let s = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(s / 86_400);
  s %= 86_400;
  const hours = Math.floor(s / 3600);
  s %= 3600;
  const minutes = Math.floor(s / 60);
  const seconds = s % 60;
  return { days, hours, minutes, seconds };
}
