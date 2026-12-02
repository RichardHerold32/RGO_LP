"use client";

import { Lightbulb, Minus, Plus } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { puzzles } from "@/content/site";
import { cn } from "@/lib/utils";
import {
  Feedback,
  ghostButtonClass,
  primaryButtonClass,
  PuzzleIntro,
  type PuzzleProps,
  type Result,
} from "./shared";

const copy = puzzles.sequence;
const { terms, answer } = copy;

const MIN = terms[terms.length - 1];
const MAX = 27;

/** Splits `count` dots into rows of 1, 2, 3 … so they stack as a triangle. */
function triangleRows(count: number) {
  const rows: number[] = [];
  let left = count;
  for (let size = 1; left > 0; size++) {
    const take = Math.min(size, left);
    rows.push(take);
    left -= take;
  }
  return rows;
}

function MiniTriangle({ count }: { count: number }) {
  return (
    <span aria-hidden className="flex flex-col items-center gap-[2px] sm:gap-[3px]">
      {triangleRows(count).map((size, row) => (
        <span key={row} className="flex gap-[2px] sm:gap-[3px]">
          {Array.from({ length: size }, (_, dot) => (
            <span key={dot} className="size-[5px] rounded-full bg-gold-300 sm:size-2" />
          ))}
        </span>
      ))}
    </span>
  );
}

export function SequencePuzzle({ solved, onSolved }: PuzzleProps) {
  const [value, setValue] = useState<number>(MIN);
  const [showGaps, setShowGaps] = useState(false);
  const [result, setResult] = useState<Result>(null);

  const rows = triangleRows(value);
  const complete = rows[rows.length - 1] === rows.length;

  const change = (next: number) => {
    setValue(Math.min(MAX, Math.max(MIN, next)));
    setResult(null);
  };

  const check = () => {
    if (value === answer) {
      setResult({ ok: true, message: copy.right });
      onSolved();
    } else {
      setResult({ ok: false, message: copy.wrong });
    }
  };

  return (
    <div>
      <PuzzleIntro title={copy.title} text={copy.blurb} />

      {/* The five terms given, each drawn as a triangle of dots */}
      <ol
        aria-label={`The sequence so far: ${terms.join(", ")}`}
        className="grid grid-cols-5 items-end border-b border-ivory-50/15 pb-10"
      >
        {terms.map((term, index) => (
          <li key={term} className="relative flex flex-col items-center gap-3">
            <MiniTriangle count={term} />
            <span className="font-serif text-2xl font-medium leading-none text-ivory-50 sm:text-3xl">
              {term}
            </span>
            {showGaps && index > 0 && (
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.12 }}
                className="absolute -bottom-8 left-0 -translate-x-1/2 rounded-full bg-gold-400 px-2 py-0.5 text-xs font-extrabold text-forest-950"
              >
                +{term - terms[index - 1]}
              </motion.span>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-7 grid gap-6 md:grid-cols-2 md:items-center md:gap-10">
        {/* The sixth shape, built from as many dots as the answer */}
        <div
          role="img"
          aria-label={`${value} dots${complete ? ", a complete triangle" : ", not a complete triangle"}`}
          className={cn(
            "flex h-64 flex-col items-center gap-1.5 rounded-3xl border border-dashed p-5 transition-colors duration-500 sm:h-[17.5rem]",
            solved ? "border-gold-400 bg-gold-400/10" : "border-ivory-50/25 bg-forest-950/50",
          )}
        >
          {rows.map((size, row) => (
            <span key={row} className="flex gap-1.5">
              {Array.from({ length: size }, (_, dot) => (
                <motion.span
                  key={dot}
                  initial={{ scale: 0, y: -14 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 22 }}
                  className={cn(
                    "size-5 rounded-full transition-colors duration-500 sm:size-6",
                    solved
                      ? "bg-linear-to-br from-gold-200 to-gold-500"
                      : row >= terms.length
                        ? "bg-forest-400"
                        : "bg-ivory-50/85",
                  )}
                />
              ))}
            </span>
          ))}
        </div>

        <div>
          <label
            htmlFor="sequence-answer"
            className="text-xs font-bold uppercase tracking-[0.22em] text-gold-300"
          >
            {copy.inputLabel}
          </label>
          <div className="mt-3 flex items-center gap-4">
            <button
              type="button"
              onClick={() => change(value - 1)}
              disabled={solved || value <= MIN}
              aria-label="One dot fewer"
              className="flex size-12 shrink-0 items-center justify-center rounded-full border border-ivory-50/25 text-ivory-50 transition-colors hover:border-gold-300 hover:text-gold-300 disabled:pointer-events-none disabled:opacity-40"
            >
              <Minus aria-hidden className="size-5" />
            </button>
            <output
              htmlFor="sequence-answer"
              className="min-w-20 text-center font-serif text-6xl font-medium leading-none text-ivory-50 tabular-nums sm:text-7xl"
            >
              {value}
            </output>
            <button
              type="button"
              onClick={() => change(value + 1)}
              disabled={solved || value >= MAX}
              aria-label="One more dot"
              className="flex size-12 shrink-0 items-center justify-center rounded-full border border-ivory-50/25 text-ivory-50 transition-colors hover:border-gold-300 hover:text-gold-300 disabled:pointer-events-none disabled:opacity-40"
            >
              <Plus aria-hidden className="size-5" />
            </button>
          </div>
          <input
            id="sequence-answer"
            type="range"
            min={MIN}
            max={MAX}
            step={1}
            value={value}
            disabled={solved}
            onChange={(event) => change(Number(event.target.value))}
            className="mt-5 h-2 w-full max-w-xs cursor-pointer accent-gold-400"
          />

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={check} disabled={solved} className={primaryButtonClass}>
              Check
            </button>
            <button
              type="button"
              onClick={() => setShowGaps(true)}
              disabled={showGaps}
              className={ghostButtonClass}
            >
              <Lightbulb aria-hidden className="size-4" />
              {copy.hint}
            </button>
          </div>
          <Feedback result={result} className="mt-4" />
        </div>
      </div>
    </div>
  );
}
