"use client";

import { Lightbulb, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { puzzles } from "@/content/site";
import { cn } from "@/lib/utils";
import { Feedback, ghostButtonClass, PuzzleIntro, type PuzzleProps, type Result } from "./shared";

const copy = puzzles.birthday;

const TARGET = 139;
const GOAL = 5;
const CELLS = [22, 12, 18, 87, 88, 17, 9, 25, 10, 24, 89, 16, 19, 86, 23, 11];
const TOP_ROW_LABELS = ["Day", "Month", "Year", "Year"];

/** Named groups of four squares that each add up to 139. */
const PATTERNS = [
  { label: "Rows", groups: [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10, 11], [12, 13, 14, 15]] },
  { label: "Columns", groups: [[0, 4, 8, 12], [1, 5, 9, 13], [2, 6, 10, 14], [3, 7, 11, 15]] },
  { label: "Diagonals", groups: [[0, 5, 10, 15], [3, 6, 9, 12]] },
  { label: "Corners", groups: [[0, 3, 12, 15]] },
  { label: "Centre", groups: [[5, 6, 9, 10]] },
  { label: "2 × 2 blocks", groups: [[0, 1, 4, 5], [2, 3, 6, 7], [8, 9, 12, 13], [10, 11, 14, 15]] },
];

/** One tint per group, so overlapping patterns stay readable. */
const GROUP_TINT = [
  "bg-gold-400 text-forest-950 border-gold-300",
  "bg-forest-400 text-forest-950 border-forest-400",
  "bg-ivory-100 text-forest-950 border-ivory-50",
  "bg-forest-600 text-ivory-50 border-forest-400",
];

const sumOf = (cells: number[]) => cells.reduce((total, cell) => total + CELLS[cell], 0);
const groupKey = (cells: number[]) => [...cells].sort((a, b) => a - b).join("-");

export function BirthdaySquare({ solved, onSolved }: PuzzleProps) {
  const [picked, setPicked] = useState<number[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [pattern, setPattern] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [result, setResult] = useState<Result>(null);

  const total = sumOf(picked);
  const isFull = picked.length === 4;

  const toggle = (cell: number) => {
    setPattern(null);
    if (!isFull && picked.includes(cell)) {
      setPicked(picked.filter((other) => other !== cell));
      setResult(null);
      return;
    }
    // Once four are chosen, the next tap starts a new group.
    const next = isFull ? [cell] : [...picked, cell];
    setPicked(next);
    if (next.length < 4) {
      setResult(null);
      return;
    }
    const sum = sumOf(next);
    if (sum !== TARGET) {
      setResult({ ok: false, message: `That group makes ${sum}, not ${TARGET}. Try another four.` });
      return;
    }
    const key = groupKey(next);
    if (found.includes(key)) {
      setResult({ ok: false, message: copy.repeat });
      return;
    }
    const nextFound = [...found, key];
    setFound(nextFound);
    if (nextFound.length === GOAL) {
      setResult({ ok: true, message: copy.right });
      onSolved();
    } else if (nextFound.length < GOAL) {
      const left = GOAL - nextFound.length;
      setResult({
        ok: true,
        message: `Yes, that makes ${TARGET}! ${left} more ${left === 1 ? "group" : "groups"} to find.`,
      });
    } else {
      setResult({ ok: true, message: `Another one! That makes ${nextFound.length} groups.` });
    }
  };

  const showPattern = (index: number) => {
    setPicked([]);
    setResult(null);
    setPattern(pattern === index ? null : index);
  };

  /** Which group of the highlighted pattern a square belongs to, if any. */
  const tintOf = (cell: number) => {
    if (pattern === null) return null;
    const group = PATTERNS[pattern].groups.findIndex((cells) => cells.includes(cell));
    return group === -1 ? null : GROUP_TINT[group];
  };

  return (
    <div>
      <PuzzleIntro title={copy.title} text={copy.text} how={copy.how} />

      <div className="grid gap-8 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-10 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-12">
        <div>
          <div aria-hidden className="mb-1.5 grid grid-cols-4 gap-2 text-center sm:gap-2.5">
            {TOP_ROW_LABELS.map((label, index) => (
              <span
                key={index}
                className="text-[0.625rem] font-bold uppercase tracking-[0.18em] text-gold-300/80"
              >
                {label}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
            {CELLS.map((value, cell) => {
              const selected = picked.includes(cell);
              const tint = tintOf(cell);
              return (
                <motion.button
                  key={cell}
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => toggle(cell)}
                  aria-pressed={selected}
                  aria-label={`${value}, row ${Math.floor(cell / 4) + 1}, column ${(cell % 4) + 1}`}
                  className={cn(
                    "flex aspect-square items-center justify-center rounded-2xl border font-serif text-2xl font-medium transition-colors duration-300 sm:text-3xl",
                    selected
                      ? "border-gold-300 bg-linear-to-br from-gold-200 to-gold-500 text-forest-950"
                      : (tint ??
                          cn(
                            "border-ivory-50/15 bg-ivory-50/[0.06] text-ivory-50 hover:border-gold-300",
                            cell < 4 && "border-gold-400/50 text-gold-300",
                          )),
                  )}
                >
                  {value}
                </motion.button>
              );
            })}
          </div>
        </div>

        <div>
          {/* Running total of the squares in hand */}
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-300">Your four numbers</p>
          <p className="mt-2 flex min-h-12 flex-wrap items-baseline gap-x-2 font-serif text-[clamp(1.5rem,4.5vw,2rem)] font-medium leading-tight text-ivory-50 tabular-nums">
            {picked.length === 0 ? (
              <span className="text-ivory-50/40">? + ? + ? + ?</span>
            ) : (
              <>
                <span>{picked.map((cell) => CELLS[cell]).join(" + ")}</span>
                <span className={cn(isFull && total === TARGET ? "text-forest-400" : "text-gold-300")}>
                  = {total}
                </span>
              </>
            )}
          </p>

          {/* Groups discovered */}
          <div
            role="img"
            aria-label={`${Math.min(found.length, GOAL)} of ${GOAL} groups found`}
            className="mt-5 flex items-center gap-2"
          >
            {Array.from({ length: GOAL }, (_, index) => (
              <span
                key={index}
                className={cn(
                  "flex size-9 items-center justify-center rounded-full border transition-colors duration-300",
                  index < found.length
                    ? "border-gold-300 bg-gold-400 text-forest-950"
                    : "border-ivory-50/25 text-ivory-50/30",
                )}
              >
                <Star aria-hidden className={cn("size-4", index < found.length && "fill-current")} />
              </span>
            ))}
            <span aria-hidden className="ml-2 text-sm font-bold text-ivory-50/70">
              {Math.min(found.length, GOAL)} / {GOAL}
            </span>
          </div>

          <Feedback result={result} className="mt-4" />

          {solved ? (
            <div className="mt-2">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-300">{copy.explore}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PATTERNS.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    aria-pressed={pattern === index}
                    onClick={() => showPattern(index)}
                    className={cn(
                      "min-h-11 rounded-full border px-4 text-sm font-bold transition-colors",
                      pattern === index
                        ? "border-gold-300 bg-gold-400 text-forest-950"
                        : "border-ivory-50/25 text-ivory-50 hover:border-gold-300 hover:text-gold-300",
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-2">
              <button
                type="button"
                onClick={() => setShowHint(true)}
                disabled={showHint}
                className={ghostButtonClass}
              >
                <Lightbulb aria-hidden className="size-4" />
                {copy.hintLabel}
              </button>
              {showHint && <p className="mt-3 max-w-md text-sm text-ivory-50/80">{copy.hint}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
