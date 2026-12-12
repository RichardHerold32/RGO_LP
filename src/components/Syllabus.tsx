"use client";

import { Check, Plus, RotateCcw, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { type KeyboardEvent, useRef, useState } from "react";
import { syllabus } from "@/content/site";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { cn } from "@/lib/utils";
import { GradePapers } from "./Papers";
import { Reveal } from "./ui/Reveal";
import { Container, SectionHeading } from "./ui/Section";

const { grades } = syllabus;
const STORAGE_KEY = "rgo-revised";
const RING = 2 * Math.PI * 44;

const topicKey = (grade: number, index: number) => `${grade}:${index}`;

/** Reads the saved list of revised topics, ignoring anything malformed. */
function parseRevised(stored: string | null): string[] {
  if (!stored) return [];
  try {
    const value: unknown = JSON.parse(stored);
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function Syllabus() {
  const [active, setActive] = useState(0);
  const [stored, write] = useLocalStorage(STORAGE_KEY);
  const revised = parseRevised(stored);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const current = grades[active];
  const countFor = (grade: number, total: number) =>
    Array.from({ length: total }, (_, index) => topicKey(grade, index)).filter((key) =>
      revised.includes(key),
    ).length;
  const currentCount = countFor(current.grade, current.topics.length);

  const toggle = (key: string) =>
    write(JSON.stringify(revised.includes(key) ? revised.filter((item) => item !== key) : [...revised, key]));

  const clearGrade = () =>
    write(JSON.stringify(revised.filter((key) => !key.startsWith(`${current.grade}:`))));

  const onTabKey = (event: KeyboardEvent, index: number) => {
    const last = grades.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="syllabus" className="bg-bg-alt py-16 sm:py-20 lg:py-28">
      <Container>
        <SectionHeading index="07" eyebrow={syllabus.eyebrow} title={syllabus.title} lead={syllabus.lead} />

        <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
          {/* Grade dial: each ring fills as topics are marked revised */}
          <Reveal>
            <div
              role="tablist"
              aria-label="Grade"
              className="flex justify-center gap-3 sm:gap-6 lg:flex-col lg:items-center lg:gap-5"
            >
              {grades.map((item, index) => {
                const selected = index === active;
                const count = countFor(item.grade, item.topics.length);
                const share = count / item.topics.length;
                return (
                  <button
                    key={item.grade}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`grade-tab-${item.grade}`}
                    aria-selected={selected}
                    aria-controls="grade-panel"
                    aria-label={`Grade ${item.grade}: ${count} of ${item.topics.length} topics revised`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => onTabKey(event, index)}
                    className={cn(
                      "relative flex aspect-square w-[5.5rem] shrink-0 flex-col items-center justify-center rounded-full transition-[background-color,color,transform] duration-300 sm:w-28 lg:w-36",
                      selected
                        ? "scale-105 bg-brand text-on-brand shadow-card"
                        : "bg-surface text-ink hover:scale-105",
                    )}
                  >
                    <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90">
                      <circle
                        cx="50"
                        cy="50"
                        r="44"
                        fill="none"
                        strokeWidth="4"
                        className={selected ? "stroke-on-brand/20" : "stroke-line"}
                      />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="44"
                        fill="none"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={RING}
                        initial={false}
                        animate={{ strokeDashoffset: RING * (1 - share) }}
                        transition={{ type: "spring", stiffness: 120, damping: 20 }}
                        className={selected ? "stroke-gold-500 dark:stroke-forest-900" : "stroke-gold-500"}
                      />
                    </svg>
                    <span className="text-[0.625rem] font-bold uppercase tracking-[0.2em] opacity-75">
                      Grade
                    </span>
                    <span className="font-serif text-4xl font-medium leading-none sm:text-5xl lg:text-6xl">
                      {item.grade}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Topics of the chosen grade */}
          <Reveal delay={0.1}>
            <div
              role="tabpanel"
              id="grade-panel"
              aria-labelledby={`grade-tab-${current.grade}`}
              className="rounded-[2rem] border border-line bg-surface p-5 shadow-card sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line pb-5">
                <div>
                  <h3 className="font-serif text-3xl font-medium text-ink sm:text-4xl">
                    Grade {current.grade}
                  </h3>
                  <p className="mt-1 text-sm text-muted">Tap a topic once you have revised it.</p>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-sm font-bold text-ink" role="status">
                    <span className="font-serif text-2xl font-medium text-brand">{currentCount}</span> of{" "}
                    {current.topics.length} revised
                  </p>
                  <button
                    type="button"
                    onClick={clearGrade}
                    disabled={currentCount === 0}
                    aria-label={`Clear revised topics for Grade ${current.grade}`}
                    className="flex size-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-gold-500 hover:text-ink disabled:pointer-events-none disabled:opacity-40"
                  >
                    <RotateCcw aria-hidden className="size-4" />
                  </button>
                </div>
              </div>

              <ul key={current.grade} className="mt-6 flex flex-wrap gap-2.5">
                {current.topics.map((topic, index) => {
                  const key = topicKey(current.grade, index);
                  const done = revised.includes(key);
                  return (
                    <motion.li
                      key={key}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.035 }}
                    >
                      <button
                        type="button"
                        aria-pressed={done}
                        onClick={() => toggle(key)}
                        className={cn(
                          "flex min-h-12 items-center gap-2.5 rounded-full border py-2 pl-2.5 pr-5 text-left text-[0.9375rem] font-semibold leading-snug transition-colors duration-300",
                          done
                            ? "border-brand bg-brand text-on-brand"
                            : "border-line bg-bg text-ink hover:border-gold-500",
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-7 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                            done ? "bg-gold-400 text-forest-950 dark:bg-forest-950 dark:text-gold-300" : "bg-bg-alt text-accent",
                          )}
                        >
                          {done ? (
                            <Check aria-hidden className="size-4" strokeWidth={3} />
                          ) : (
                            <Plus aria-hidden className="size-4" />
                          )}
                        </span>
                        {topic}
                      </button>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Level 2 syllabus and mock paper of the chosen grade */}
              <GradePapers grade={current.grade} />
            </div>

            <p className="mt-5 flex items-start gap-3 rounded-3xl border border-dashed border-gold-500 px-5 py-4 text-[0.9375rem] leading-relaxed text-ink">
              <Sparkles aria-hidden className="mt-1 size-4 shrink-0 text-accent" />
              <span>
                <strong className="font-extrabold">{syllabus.allGradesLabel}</strong> {syllabus.allGrades}
              </span>
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
