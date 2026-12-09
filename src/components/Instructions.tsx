import { CalendarDays, ClipboardList, Laptop, Trophy, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { instructions, type Rich } from "@/content/site";
import { cn } from "@/lib/utils";
import { Reveal } from "./ui/Reveal";
import { RichText } from "./ui/RichText";
import { Container, SectionHeading } from "./ui/Section";

const { before, during, next, facts } = instructions;

/**
 * Test-day instructions for Level 1, right below the hero.
 * One column on phones; from tablets up, "Before" and "What next?" sit to the left of "During".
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

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6">
          {/* Before the test */}
          <Reveal className="md:col-start-1">
            <Card icon={ClipboardList} numeral="01" title={before.title}>
              <Steps items={before.items} />
            </Card>
          </Reveal>

          {/* During the test: the paper at a glance, then the rules */}
          <Reveal delay={0.1} className="md:col-start-2 md:row-span-2 md:row-start-1">
            <Card icon={Laptop} numeral="02" title={during.title}>
              <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-2 xl:grid-cols-4">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex flex-col-reverse justify-end rounded-2xl bg-bg-alt px-2 py-3 text-center">
                    <dt className="mt-1 text-[0.6875rem] font-bold uppercase leading-tight tracking-[0.12em] text-muted">
                      {fact.label}
                    </dt>
                    <dd className="font-serif text-3xl font-medium leading-none text-brand">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <Steps items={during.items} className="mt-5 sm:mt-6" />
            </Card>
          </Reveal>

          {/* What next? */}
          <Reveal delay={0.2} className="md:col-start-1">
            <div className="relative h-full overflow-hidden rounded-3xl bg-brand p-5 text-on-brand shadow-card sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-3 sm:gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gold-400 text-forest-950 sm:size-12 dark:bg-forest-950 dark:text-gold-300">
                    <Trophy aria-hidden className="size-5 sm:size-6" />
                  </span>
                  <h3 className="font-serif text-xl font-medium leading-tight sm:text-2xl">{next.title}</h3>
                </span>
                <span aria-hidden className="font-serif text-2xl italic text-on-brand/40 sm:text-3xl">
                  03
                </span>
              </div>
              <p className="mt-5 text-[0.9375rem] leading-relaxed text-on-brand/85 sm:text-base [&_strong]:text-on-brand">
                <RichText parts={next.text} />
              </p>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {next.dates.map((item) => (
                  <li
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full bg-on-brand/10 px-4 py-2 text-sm font-bold ring-1 ring-on-brand/20"
                  >
                    <CalendarDays aria-hidden className="size-4 text-gold-300 dark:text-forest-800" />
                    {item.label} · {item.date}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Card({
  icon: Icon,
  numeral,
  title,
  children,
}: {
  icon: LucideIcon;
  numeral: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="h-full rounded-3xl border border-line bg-surface p-5 shadow-card sm:p-8">
      <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
        <span className="flex items-center gap-3 sm:gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-bg-alt text-brand sm:size-12">
            <Icon aria-hidden className="size-5 sm:size-6" />
          </span>
          <h3 className="font-serif text-xl font-medium leading-tight text-ink sm:text-2xl">{title}</h3>
        </span>
        <span aria-hidden className="font-serif text-2xl italic text-line sm:text-3xl">
          {numeral}
        </span>
      </div>
      {children}
    </div>
  );
}

function Steps({ items, className }: { items: Rich[]; className?: string }) {
  return (
    <ol className={cn("space-y-4", className)}>
      {items.map((item, index) => (
        <li key={index} className="flex gap-3 sm:gap-4">
          <span
            aria-hidden
            className="flex size-7 shrink-0 items-center justify-center rounded-full bg-bg-alt font-serif text-sm font-medium text-brand sm:size-8 sm:text-base"
          >
            {index + 1}
          </span>
          <p className="pt-0.5 text-[0.9375rem] leading-relaxed text-muted sm:text-base [&_strong]:text-ink">
            <RichText parts={item} />
          </p>
        </li>
      ))}
    </ol>
  );
}
