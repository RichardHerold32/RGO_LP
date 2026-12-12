"use client";

import {
  BookOpen,
  CalendarDays,
  ChevronDown,
  Lightbulb,
  ListChecks,
  MousePointerClick,
  type LucideIcon,
} from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { instructions } from "@/content/site";
import { cn } from "@/lib/utils";
import { RichText } from "./ui/RichText";

const { tabs } = instructions;
const { pattern, answering, syllabus, dates } = tabs;

const TABS: { key: "pattern" | "answering" | "syllabus" | "dates"; label: string; blurb: string; icon: LucideIcon }[] = [
  { key: "pattern", label: pattern.tab, blurb: pattern.blurb, icon: ListChecks },
  { key: "answering", label: answering.tab, blurb: answering.blurb, icon: MousePointerClick },
  { key: "syllabus", label: syllabus.tab, blurb: syllabus.blurb, icon: BookOpen },
  { key: "dates", label: dates.tab, blurb: dates.blurb, icon: CalendarDays },
];

const TH = "px-4 py-3 text-left text-xs font-bold uppercase tracking-[0.12em] text-accent";
const TD = "px-4 py-3 text-left align-top text-[0.9375rem] leading-relaxed text-muted";

/**
 * Level 2 reference material. From 1024px up it is a vertical tab list beside one open
 * panel; below that the same panels become a list of topics that open on tap (several can
 * be open at once). Which panel shows is decided per breakpoint with classes, so there is
 * no layout jump while the page loads. Tables are real tables from tablets up; on phones
 * each row becomes a small block.
 */
export function InstructionTabs() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<boolean[]>(() => TABS.map(() => false));
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const moves: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: TABS.length - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = (moves[event.key] + TABS.length) % TABS.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  function toggle(index: number) {
    setOpen((current) => current.map((value, i) => (i === index ? !value : value)));
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-card lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] xl:grid-cols-[19rem_minmax(0,1fr)]">
      {/* Title, plus the tab list on desktop */}
      <div className="border-b border-line bg-bg-alt/60 p-5 sm:px-8 sm:py-6 lg:border-b-0 lg:border-r lg:p-4 lg:pt-8">
        <h3 className="font-serif text-xl font-medium leading-tight text-ink sm:text-2xl lg:px-4">{tabs.title}</h3>
        <p className="mt-1 text-sm text-muted lg:px-4">
          <span className="lg:hidden">Tap a topic to open it.</span>
          <span className="hidden lg:inline">{tabs.label}</span>
        </p>

        <div
          role="tablist"
          aria-label={tabs.label}
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="mt-6 hidden flex-col gap-1 lg:flex"
        >
          {TABS.map((tab, index) => {
            const selected = index === active;
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${tab.key}`}
                aria-selected={selected}
                aria-controls={`${id}-panel-${tab.key}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                className={cn(
                  "flex items-center gap-3.5 rounded-2xl px-4 py-3.5 text-left transition-colors",
                  selected ? "bg-brand text-on-brand shadow-card" : "text-ink hover:bg-surface",
                )}
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-full",
                    selected ? "bg-on-brand/15" : "bg-surface text-brand",
                  )}
                >
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-bold">{tab.label}</span>
                  <span className={cn("block text-sm", selected ? "text-on-brand/75" : "text-muted")}>
                    {tab.blurb}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="divide-y divide-line lg:divide-y-0">
        {TABS.map((tab, index) => {
          const Icon = tab.icon;
          const panelId = `${id}-panel-${tab.key}`;
          return (
            <div key={tab.key}>
              {/* Phones and tablets: a button that opens this topic */}
              <h4 className="lg:hidden">
                <button
                  type="button"
                  id={`${id}-toggle-${tab.key}`}
                  aria-expanded={open[index]}
                  aria-controls={panelId}
                  onClick={() => toggle(index)}
                  className="flex min-h-16 w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-bg-alt/60 sm:px-8"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-bg-alt text-brand">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-ink">{tab.label}</span>
                    <span className="block text-sm text-muted">{tab.blurb}</span>
                  </span>
                  <ChevronDown
                    aria-hidden
                    className={cn("size-5 shrink-0 text-muted transition-transform", open[index] && "rotate-180")}
                  />
                </button>
              </h4>

              <div
                role="tabpanel"
                id={panelId}
                aria-labelledby={`${id}-tab-${tab.key}`}
                tabIndex={0}
                className={cn(
                  "px-5 pb-6 pt-1 outline-offset-[-3px] sm:px-8 sm:pb-8 lg:p-10",
                  open[index] ? "block" : "hidden",
                  index === active ? "lg:block" : "lg:hidden",
                )}
              >
                {tab.key === "pattern" && <PatternPanel />}
                {tab.key === "answering" && <AnsweringPanel />}
                {tab.key === "syllabus" && <SyllabusPanel />}
                {tab.key === "dates" && <DatesPanel />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PatternPanel() {
  return (
    <>
      {/* Tablets and up */}
      <table className="hidden w-full md:table">
        <thead className="border-b border-line">
          <tr>
            <th scope="col" className={TH}>{pattern.columns[0]}</th>
            <th scope="col" className={cn(TH, "w-20 text-center")}>{pattern.columns[1]}</th>
            <th scope="col" className={TH}>{pattern.columns[2]}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {pattern.rows.map((row) => (
            <tr key={row.type}>
              <th scope="row" className={cn(TD, "font-semibold text-ink")}>{row.type}</th>
              <td className={cn(TD, "text-center font-serif text-xl text-brand")}>{row.count}</td>
              <td className={TD}>{row.topics}</td>
            </tr>
          ))}
        </tbody>
        <tfoot className="border-t-2 border-brand/30">
          <tr>
            <th scope="row" className={cn(TD, "font-bold text-ink")}>{pattern.total.label}</th>
            <td className={cn(TD, "text-center font-serif text-xl font-semibold text-brand")}>{pattern.total.count}</td>
            <td className={cn(TD, "font-bold text-ink")}>{pattern.total.topics}</td>
          </tr>
        </tfoot>
      </table>

      {/* Phones */}
      <ul className="divide-y divide-line md:hidden">
        {pattern.rows.map((row) => (
          <li key={row.type} className="flex gap-4 py-3 first:pt-0">
            <span className="w-8 shrink-0 text-center font-serif text-2xl leading-none text-brand">{row.count}</span>
            <span className="min-w-0">
              <span className="block font-semibold text-ink">{row.type}</span>
              <span className="mt-0.5 block text-sm text-muted">{row.topics}</span>
            </span>
          </li>
        ))}
        <li className="flex gap-4 py-3 font-bold text-ink">
          <span className="w-8 shrink-0 text-center font-serif text-2xl leading-none text-brand">{pattern.total.count}</span>
          {pattern.total.label} · {pattern.total.topics}
        </li>
      </ul>

      <p className="mt-5 rounded-2xl bg-bg-alt p-4 text-[0.9375rem] leading-relaxed text-muted sm:p-5 [&_strong]:text-ink">
        <RichText parts={pattern.note} />
      </p>
    </>
  );
}

function AnsweringPanel() {
  return (
    <>
      <p className="max-w-3xl text-[0.9375rem] leading-relaxed text-muted sm:text-base">{answering.intro}</p>

      <table className="mt-5 hidden w-full md:table">
        <thead className="border-b border-line">
          <tr>
            {answering.columns.map((column) => (
              <th key={column} scope="col" className={TH}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {answering.rows.map((row) => (
            <tr key={row.type}>
              <th scope="row" className={cn(TD, "font-semibold text-ink")}>
                {row.type}
                {row.detail && <span className="mt-0.5 block text-sm font-normal text-muted">{row.detail}</span>}
              </th>
              <td className={TD}>{row.how}</td>
              <td className={TD}>{row.correct}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="mt-5 space-y-3 md:hidden">
        {answering.rows.map((row) => (
          <li key={row.type} className="rounded-2xl border border-line p-4">
            <p className="font-semibold text-ink">{row.type}</p>
            {row.detail && <p className="text-sm text-muted">{row.detail}</p>}
            <dl className="mt-2 space-y-1.5 text-sm leading-relaxed">
              <div>
                <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-accent">
                  {answering.columns[1]}
                </dt>
                <dd className="text-muted">{row.how}</dd>
              </div>
              <div>
                <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-accent">
                  {answering.columns[2]}
                </dt>
                <dd className="text-muted">{row.correct}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>

      <p className="mt-5 flex gap-3 rounded-2xl border border-gold-500/40 bg-gold-300/15 p-4 text-[0.9375rem] leading-relaxed text-ink sm:p-5 dark:bg-gold-500/10">
        <Lightbulb aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
        <span>
          <RichText parts={answering.tip} />
        </span>
      </p>
    </>
  );
}

function SyllabusPanel() {
  return (
    <>
      <p className="max-w-3xl text-[0.9375rem] leading-relaxed text-muted sm:text-base [&_strong]:text-ink">
        <RichText parts={syllabus.intro} />
      </p>

      <table className="mt-5 hidden w-full table-fixed md:table">
        <thead className="border-b border-line">
          <tr>
            <th scope="col" className={cn(TH, "w-[22%]")}>Area</th>
            {syllabus.grades.map((grade) => (
              <th key={grade} scope="col" className={TH}>{grade}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {syllabus.rows.map((row) => (
            <tr key={row.area}>
              <th scope="row" className={cn(TD, "font-semibold text-ink")}>{row.area}</th>
              {row.topics.map((topic, index) => (
                <td key={index} className={cn(TD, "text-sm lg:text-[0.9375rem]")}>{topic}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-5 space-y-3 md:hidden">
        {syllabus.rows.map((row) => (
          <div key={row.area} className="rounded-2xl border border-line p-4">
            <p className="font-serif text-lg font-medium text-ink">{row.area}</p>
            <dl className="mt-2 space-y-2 text-sm leading-relaxed">
              {row.topics.map((topic, index) => (
                <div key={index} className="grid grid-cols-[4.25rem_minmax(0,1fr)] gap-2">
                  <dt className="font-bold text-accent">{syllabus.grades[index]}</dt>
                  <dd className="text-muted">{topic}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </>
  );
}

function DatesPanel() {
  return (
    <>
      <ol className="relative space-y-6 before:absolute before:inset-y-2 before:left-[0.5625rem] before:w-0.5 before:bg-line">
        {dates.items.map((item) => (
          <li key={item.when} className="relative grid gap-1 pl-9 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6">
            <span
              aria-hidden
              className={cn(
                "absolute left-0 top-0.5 size-5 rounded-full border-[3px] border-brand",
                item.highlight ? "bg-brand ring-4 ring-brand/20" : "bg-surface",
              )}
            />
            <p className={cn("pt-0.5 text-xs font-bold uppercase tracking-[0.12em]", item.highlight ? "text-brand" : "text-accent")}>
              {item.when}
            </p>
            <p
              className={cn(
                "text-[0.9375rem] leading-relaxed sm:text-base",
                item.highlight ? "font-semibold text-ink" : "text-muted",
              )}
            >
              {item.what}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-8 font-serif text-2xl font-medium italic text-brand sm:text-3xl">{dates.closing}</p>
    </>
  );
}
