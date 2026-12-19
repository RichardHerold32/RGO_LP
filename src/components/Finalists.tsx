import { Sparkles } from "lucide-react";
import { finalists } from "@/content/site";
import { defaultIsQualified, parseTable } from "@/results/lookup";
import { level2 } from "@/results/rounds/level-2";
import table from "@/results/rounds/level-2.students";
import { Reveal } from "./ui/Reveal";

/**
 * The Grand Finale qualifiers by grade, read from the Level 2 results when the site is built.
 * This is a server component: the page gets the 24 names, not the whole results table.
 */
export function Finalists() {
  const isQualified = level2.isQualified ?? defaultIsQualified;
  const qualified = [...parseTable(table).values()].filter((student) => isQualified(student.status));
  const grades = [...new Set(qualified.map((student) => student.grade))].sort();
  const byGrade = grades.map((grade) => ({
    grade,
    students: qualified
      .filter((student) => student.grade === grade)
      .sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" })),
  }));

  return (
    <div id="finalists" className="mt-14 lg:mt-20">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-accent">
          <span aria-hidden className="h-px w-8 bg-current opacity-50" />
          {finalists.eyebrow}
          <span aria-hidden className="h-px w-8 bg-current opacity-50" />
        </p>
        <h3 className="mt-3 font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-medium leading-[1.05] tracking-tight text-balance text-ink">
          {finalists.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-pretty text-muted sm:text-lg">{finalists.lead}</p>
      </Reveal>

      <div className="mt-8 grid gap-5 md:grid-cols-3 lg:mt-10 lg:gap-6">
        {byGrade.map(({ grade, students }, index) => (
          <Reveal key={grade} delay={index * 0.08} className="flex">
            <section
              aria-labelledby={`finalists-grade-${grade}`}
              className="flex w-full flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-card"
            >
              <header className="flex items-center justify-between gap-3 bg-brand px-5 py-4 text-on-brand">
                <h4 id={`finalists-grade-${grade}`} className="font-serif text-2xl font-medium leading-none">
                  {finalists.gradeLabel} {grade}
                </h4>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-2.5 py-1 text-[0.6875rem] font-extrabold uppercase tracking-wider text-forest-950 dark:bg-forest-950 dark:text-gold-300">
                  <Sparkles aria-hidden className="size-3.5" />
                  {students.length} {finalists.countLabel}
                </span>
              </header>
              <ul className="divide-y divide-line">
                {students.map((student) => (
                  <li key={student.regNo} className="flex items-baseline gap-3 px-5 py-3">
                    <span aria-hidden className="size-1.5 shrink-0 translate-y-[-0.15em] rounded-full bg-gold-500" />
                    <span className="min-w-0">
                      <span className="block font-bold leading-snug text-ink">{student.name}</span>
                      <span className="block text-sm text-muted">{student.branch}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
