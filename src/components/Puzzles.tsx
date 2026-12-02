"use client";

import { Check, Sparkles, Star } from "lucide-react";
import { type ComponentType, type KeyboardEvent, useRef, useState } from "react";
import { puzzles } from "@/content/site";
import { cn } from "@/lib/utils";
import { BirthdaySquare } from "./puzzles/BirthdaySquare";
import { MagicSquare } from "./puzzles/MagicSquare";
import { SequencePuzzle } from "./puzzles/SequencePuzzle";
import type { PuzzleProps } from "./puzzles/shared";
import { TaxiPuzzle } from "./puzzles/TaxiPuzzle";
import { Reveal } from "./ui/Reveal";
import { Container, SectionHeading } from "./ui/Section";

type Tab = {
  id: string;
  title: string;
  blurb: string;
  bonus?: boolean;
  Puzzle: ComponentType<PuzzleProps>;
};

const TABS: Tab[] = [
  { id: "sequence", title: puzzles.sequence.title, blurb: puzzles.sequence.blurb, Puzzle: SequencePuzzle },
  { id: "magic", title: puzzles.magic.title, blurb: puzzles.magic.blurb, Puzzle: MagicSquare },
  { id: "taxi", title: puzzles.taxi.title, blurb: puzzles.taxi.blurb, Puzzle: TaxiPuzzle },
  {
    id: "birthday",
    title: puzzles.birthday.title,
    blurb: puzzles.birthday.blurb,
    bonus: true,
    Puzzle: BirthdaySquare,
  },
];

const MAIN = TABS.filter((tab) => !tab.bonus);
const BONUS = TABS.find((tab) => tab.bonus);

async function celebrate() {
  const { default: confetti } = await import("canvas-confetti");
  const colors = ["#d9b44a", "#f3e3b3", "#177457", "#7fd9b0", "#fbf8f1"];
  const shared = { particleCount: 70, spread: 70, colors, disableForReducedMotion: true };
  confetti({ ...shared, origin: { x: 0.2, y: 0.75 }, angle: 60 });
  confetti({ ...shared, origin: { x: 0.8, y: 0.75 }, angle: 120 });
}

export function Puzzles() {
  const [active, setActive] = useState(TABS[0].id);
  const [solved, setSolved] = useState<string[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const solvedMain = MAIN.filter((tab) => solved.includes(tab.id)).length;

  const markSolved = (id: string) => {
    if (solved.includes(id)) return;
    setSolved([...solved, id]);
    void celebrate();
  };

  const onTabKey = (event: KeyboardEvent, index: number) => {
    const last = TABS.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    setActive(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="puzzles" className="bg-bg py-16 sm:py-20 lg:py-28">
      <Container>
        <SectionHeading index="05" eyebrow={puzzles.eyebrow} title={puzzles.title} lead={puzzles.lead} />

        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-forest-900 text-ivory-50 shadow-card ring-1 ring-gold-400/25 xl:grid xl:grid-cols-[19rem_minmax(0,1fr)]">

            {/* Puzzle switcher and progress */}
            <div className="flex flex-col border-b border-ivory-50/10 p-4 sm:p-5 xl:border-b-0 xl:border-r xl:p-6">
              <div role="tablist" aria-label="Puzzles" className="grid grid-cols-4 gap-2 xl:grid-cols-1 xl:gap-2.5">
                {TABS.map((tab, index) => {
                  const selected = tab.id === active;
                  const done = solved.includes(tab.id);
                  return (
                    <button
                      key={tab.id}
                      ref={(node) => {
                        tabRefs.current[index] = node;
                      }}
                      type="button"
                      role="tab"
                      id={`puzzle-tab-${tab.id}`}
                      aria-selected={selected}
                      aria-controls={`puzzle-panel-${tab.id}`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActive(tab.id)}
                      onKeyDown={(event) => onTabKey(event, index)}
                      className={cn(
                        "flex items-center justify-center gap-3 rounded-2xl border p-2.5 text-left transition-colors md:justify-start md:p-3 xl:p-3.5",
                        selected
                          ? "border-gold-300 bg-gold-400 text-forest-950"
                          : "border-ivory-50/10 bg-ivory-50/[0.04] text-ivory-50 hover:border-gold-300/70",
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-full font-serif text-lg font-semibold transition-colors",
                          done
                            ? "bg-forest-400 text-forest-950"
                            : selected
                              ? "bg-forest-950 text-gold-300"
                              : "bg-ivory-50/10 text-gold-300",
                        )}
                      >
                        {done ? (
                          <Check aria-hidden className="size-5" strokeWidth={3} />
                        ) : tab.bonus ? (
                          <Star aria-hidden className="size-4 fill-current" />
                        ) : (
                          <span aria-hidden>{index + 1}</span>
                        )}
                      </span>
                      <span className="min-w-0 max-md:sr-only">
                        <span className="block font-bold leading-tight">
                          {tab.title}
                          {done && <span className="sr-only"> (solved)</span>}
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 hidden text-xs leading-snug xl:block",
                            selected ? "text-forest-900" : "text-ivory-50/60",
                          )}
                        >
                          {tab.blurb}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center gap-4 xl:mt-auto xl:block xl:pt-8">
                <p
                  role="status"
                  className="flex shrink-0 items-baseline gap-2 font-serif text-ivory-50"
                >
                  <span className="text-4xl font-medium leading-none text-gold-300 xl:text-6xl">
                    {solvedMain}
                  </span>{" "}
                  <span className="text-base italic text-ivory-50/75 xl:text-lg">of {MAIN.length} solved</span>
                </p>
                <div aria-hidden className="flex flex-1 gap-1.5 xl:mt-4">
                  {MAIN.map((tab) => (
                    <span
                      key={tab.id}
                      className={cn(
                        "h-1.5 flex-1 rounded-full transition-colors duration-500",
                        solved.includes(tab.id) ? "bg-gold-400" : "bg-ivory-50/15",
                      )}
                    />
                  ))}
                </div>
              </div>
              {BONUS && active !== BONUS.id && (
                <button
                  type="button"
                  onClick={() => setActive(BONUS.id)}
                  className="mt-4 flex items-start gap-2.5 rounded-2xl border border-dashed border-gold-400/50 p-3 text-left text-sm leading-snug text-ivory-50/85 transition-colors hover:border-gold-300 hover:text-ivory-50"
                >
                  <Sparkles aria-hidden className="mt-0.5 size-4 shrink-0 text-gold-300" />
                  {puzzles.bonusNote}
                </button>
              )}
            </div>

            {/* Stage: every puzzle stays mounted so progress survives a switch */}
            <div className="p-5 sm:p-8 xl:p-10">
              {TABS.map((tab) => (
                <div
                  key={tab.id}
                  role="tabpanel"
                  id={`puzzle-panel-${tab.id}`}
                  aria-labelledby={`puzzle-tab-${tab.id}`}
                  hidden={tab.id !== active}
                >
                  <tab.Puzzle solved={solved.includes(tab.id)} onSolved={() => markSolved(tab.id)} />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
