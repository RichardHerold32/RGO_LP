import {
  Backpack,
  FileText,
  IdCard,
  KeyRound,
  MapPin,
  Monitor,
  MonitorCheck,
  NotebookPen,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import { instructions } from "@/content/site";
import { InstructionTabs } from "./InstructionTabs";
import { Reveal } from "./ui/Reveal";
import { RichText } from "./ui/RichText";
import { Container, SectionHeading } from "./ui/Section";

const { pass, facts, details, bring, examDay } = instructions;

const DETAIL_ICONS: Record<(typeof details.rows)[number]["icon"], LucideIcon> = {
  users: Users,
  monitor: Monitor,
  file: FileText,
  key: KeyRound,
  trophy: Trophy,
};

/** One icon for each "What to bring" item, in order: diary, ID card, rough sheets. */
const BRING_ICONS: LucideIcon[] = [NotebookPen, IdCard, FileText];

const LABEL = "text-xs font-bold uppercase tracking-[0.14em]";

/**
 * Level 2 information for students, right below the hero. Three blocks, top to bottom:
 * an exam pass (when, where, the paper in numbers), the exam-day steps with what to bring,
 * and the reference material (side tabs on desktop, tap-to-open list on phones and tablets).
 */
export function Instructions() {
  return (
    <section
      id="instructions"
      className="relative isolate overflow-hidden bg-bg-alt py-16 sm:py-20 lg:py-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-32 -top-32 size-96 rounded-full bg-gold-300/25 blur-3xl dark:bg-gold-500/10" />
        <span className="absolute -bottom-10 -left-4 font-serif text-[14rem] italic leading-none text-gold-500/10 sm:text-[20rem]">
          π
        </span>
      </div>

      <Container>
        {/* Title and introduction side by side */}
        <div className="grid gap-x-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-end">
          <SectionHeading eyebrow={instructions.eyebrow} title={instructions.title} className="mb-6 lg:mb-0" />
          <Reveal delay={0.1}>
            <p className="text-base leading-relaxed text-pretty text-muted sm:text-lg [&_strong]:text-ink">
              <RichText parts={instructions.lead} />
            </p>
          </Reveal>
        </div>

        <div className="mt-10 space-y-5 sm:space-y-6 lg:mt-14 lg:space-y-8">
          <Reveal>
            <ExamPass />
          </Reveal>
          <Reveal>
            <ExamDay />
          </Reveal>
          <Reveal>
            <InstructionTabs />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/** A ticket-style card: the date and the three key times on top, the paper in numbers below. */
function ExamPass() {
  return (
    <article
      aria-label={pass.label}
      className="relative overflow-hidden rounded-3xl border border-line bg-surface shadow-card"
    >
      {/* Top: when and where */}
      <div className="grid gap-7 bg-brand p-5 text-on-brand sm:p-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-10 lg:p-10">
        <div className="flex items-center gap-4 sm:gap-5 lg:border-r lg:border-on-brand/20 lg:pr-10">
          <span className="font-serif text-7xl font-medium leading-[0.8] tracking-tight sm:text-8xl">{pass.day}</span>
          <span className="min-w-0">
            <span className={`${LABEL} block text-gold-300 dark:text-forest-800`}>{pass.label}</span>
            <span className="mt-1 block font-serif text-2xl leading-tight sm:text-3xl">{pass.weekday}</span>
            <span className="block text-sm text-on-brand/75 sm:text-base">{pass.month}</span>
          </span>
        </div>

        <div className="min-w-0">
          <ol
            className="relative grid gap-5 before:absolute before:inset-y-2 before:left-[0.4375rem] before:w-px before:bg-on-brand/25 sm:grid-cols-3 sm:gap-6 sm:before:inset-x-0 sm:before:top-[0.4375rem] sm:before:bottom-auto sm:before:h-px sm:before:w-auto"
          >
            {pass.timeline.map((stop) => (
              <li key={stop.time} className="relative pl-8 sm:pl-0 sm:pt-7">
                <span
                  aria-hidden
                  className="absolute left-0 top-1 size-3.5 rounded-full bg-gold-300 ring-4 ring-brand sm:top-0 dark:bg-forest-950"
                />
                <span className="block font-serif text-2xl leading-none whitespace-nowrap sm:text-[1.75rem]">{stop.time}</span>
                <span className="mt-1.5 block text-sm leading-snug text-on-brand/80">{stop.what}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-on-brand/90">
            <MapPin aria-hidden className="size-4 shrink-0 text-gold-300 dark:text-forest-800" />
            {pass.venue}
          </p>
        </div>
      </div>

      {/* Ticket notches on the seam */}
      <div aria-hidden className="relative">
        <span className="absolute -left-3 -top-3 size-6 rounded-full border border-line bg-bg-alt" />
        <span className="absolute -right-3 -top-3 size-6 rounded-full border border-line bg-bg-alt" />
      </div>

      {/* Bottom: the paper in numbers, then the other details */}
      <div className="p-5 sm:p-8 lg:p-10">
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col rounded-2xl bg-bg-alt p-4 sm:p-5">
              <dt className={`${LABEL} order-2 mt-2 text-ink`}>{fact.label}</dt>
              <dd className="order-1 font-serif text-3xl font-medium leading-none whitespace-nowrap text-brand sm:text-4xl">
                {fact.value}
              </dd>
              <dd className="order-3 mt-1 text-sm leading-snug text-muted">{fact.note}</dd>
            </div>
          ))}
        </dl>

        <h3 className={`${LABEL} mt-8 text-accent sm:mt-10`}>{details.title}</h3>
        <dl className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {details.rows.map((row, index) => {
            const Icon = DETAIL_ICONS[row.icon];
            const last = index === details.rows.length - 1;
            return (
              <div key={row.label} className={last ? "flex gap-3.5 sm:col-span-2" : "flex gap-3.5"}>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-bg-alt text-brand">
                  <Icon aria-hidden className="size-[1.125rem]" />
                </span>
                <div className="min-w-0 pt-0.5">
                  <dt className="font-semibold text-ink">{row.label}</dt>
                  <dd className="mt-0.5 text-[0.9375rem] leading-relaxed text-muted [&_strong]:text-ink">
                    <RichText parts={row.value} />
                  </dd>
                </div>
              </div>
            );
          })}
        </dl>
      </div>
    </article>
  );
}

/**
 * Exam-day steps in two columns from tablets up, with "What to bring" as a side panel on
 * desktop and a strip underneath on smaller screens.
 */
function ExamDay() {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-card lg:grid lg:grid-cols-[minmax(0,1fr)_21rem] xl:grid-cols-[minmax(0,1fr)_23rem]">
      <div className="p-5 sm:p-8 lg:p-10">
        <h3 className="flex items-center gap-3 font-serif text-xl font-medium leading-tight text-ink sm:gap-4 sm:text-2xl">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-bg-alt text-brand sm:size-12">
            <MonitorCheck aria-hidden className="size-5 sm:size-6" />
          </span>
          {examDay.title}
        </h3>
        <ol className="mt-6 gap-x-10 md:columns-2 sm:mt-8">
          {examDay.items.map((item, index) => (
            <li key={index} className="mb-5 flex break-inside-avoid gap-3.5 last:mb-0 md:last:mb-5">
              <span
                aria-hidden
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand font-serif text-base font-medium text-on-brand"
              >
                {index + 1}
              </span>
              <p className="pt-1 text-[0.9375rem] leading-relaxed text-muted sm:text-base [&_strong]:text-ink">
                <RichText parts={item} />
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div className="border-t border-line bg-gold-100/60 p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-10 dark:bg-gold-500/10">
        <h3 className="flex items-center gap-3 font-serif text-xl font-medium leading-tight text-ink sm:gap-4 sm:text-2xl">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gold-400 text-forest-950 sm:size-12">
            <Backpack aria-hidden className="size-5 sm:size-6" />
          </span>
          {bring.title}
        </h3>
        <ul className="mt-6 grid gap-3 sm:mt-8">
          {bring.items.map((item, index) => {
            const Icon = BRING_ICONS[index] ?? FileText;
            return (
              <li key={index} className="flex gap-3 rounded-2xl border border-line bg-surface p-4">
                <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
                <p className="text-[0.9375rem] leading-relaxed text-muted [&_strong]:text-ink">
                  <RichText parts={item} />
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
