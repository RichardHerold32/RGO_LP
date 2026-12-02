"use client";

import { Check, Eye } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { puzzles } from "@/content/site";
import { cn, formatInr } from "@/lib/utils";
import { Feedback, ghostButtonClass, PuzzleIntro, type PuzzleProps, type Result } from "./shared";

const copy = puzzles.taxi;

const TARGET = 1729;
const BASES = Array.from({ length: 12 }, (_, index) => index + 1);
const cube = (n: number) => n ** 3;
const pairKey = (pair: number[]) => [...pair].sort((a, b) => a - b).join("+");

/** The two ways of writing 1729 as a sum of two cubes. */
const WAYS = BASES.flatMap((a) =>
  BASES.filter((b) => b > a && cube(a) + cube(b) === TARGET).map((b) => [a, b]),
);

export function TaxiPuzzle({ solved, onSolved }: PuzzleProps) {
  const [picked, setPicked] = useState<number[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [result, setResult] = useState<Result>(null);

  const sum = picked.reduce((total, base) => total + cube(base), 0);
  const isPair = picked.length === 2;
  const hit = isPair && sum === TARGET;
  const inFoundPair = (base: number) => found.some((key) => key.split("+").map(Number).includes(base));

  const toggle = (base: number) => {
    if (!isPair && picked.includes(base)) {
      setPicked(picked.filter((other) => other !== base));
      setResult(null);
      return;
    }
    // Once two are chosen, the next tap starts a new pair.
    const next = isPair ? [base] : [...picked, base];
    setPicked(next);
    if (next.length < 2) {
      setResult(null);
      return;
    }
    if (cube(next[0]) + cube(next[1]) !== TARGET) {
      setResult({ ok: false, message: copy.wrong });
      return;
    }
    const key = pairKey(next);
    const nextFound = found.includes(key) ? found : [...found, key];
    setFound(nextFound);
    if (nextFound.length === WAYS.length) {
      setResult({ ok: true, message: copy.answer });
      onSolved();
    } else {
      setResult({ ok: true, message: copy.samePair });
    }
  };

  const gap = TARGET - sum;

  return (
    <div>
      <PuzzleIntro title={copy.title} text={copy.text} how={copy.how} />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-10">
        {/* Twelve cubes to choose from */}
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
          {BASES.map((base) => {
            const selected = picked.includes(base);
            const done = inFoundPair(base);
            return (
              <li key={base}>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => toggle(base)}
                  aria-pressed={selected}
                  aria-label={`${base} cubed is ${cube(base)}`}
                  className={cn(
                    "relative flex w-full flex-col items-center rounded-2xl border px-2 py-3 transition-colors sm:py-4",
                    selected
                      ? "border-gold-300 bg-linear-to-br from-gold-200 to-gold-500 text-forest-950"
                      : done
                        ? "border-forest-400/70 bg-forest-400/15 text-ivory-50"
                        : "border-ivory-50/15 bg-ivory-50/[0.06] text-ivory-50 hover:border-gold-300",
                  )}
                >
                  <span className="font-serif text-2xl font-medium leading-none sm:text-3xl">
                    {base}
                    <sup className="ml-0.5 text-[0.55em]">3</sup>
                  </span>
                  <span
                    className={cn(
                      "mt-1.5 text-xs font-bold tabular-nums sm:text-sm",
                      selected ? "text-forest-900" : "text-ivory-50/60",
                    )}
                  >
                    {cube(base)}
                  </span>
                  {done && !selected && (
                    <Check aria-hidden className="absolute right-2 top-2 size-3.5 text-forest-400" />
                  )}
                </motion.button>
              </li>
            );
          })}
        </ul>

        {/* Readout */}
        <div className="flex flex-col">
          <p className="font-serif text-xl italic text-gold-300">{copy.show}</p>

          <p className="mt-3 font-serif text-[clamp(1.6rem,5vw,2.1rem)] font-medium leading-tight text-ivory-50 tabular-nums">
            {picked.length === 0 ? (
              <span className="text-ivory-50/40">? + ? = ?</span>
            ) : (
              <>
                {cube(picked[0])} + {isPair ? cube(picked[1]) : <span className="text-ivory-50/40">?</span>}
                {isPair && (
                  <>
                    {" = "}
                    <span className={hit ? "text-forest-400" : "text-gold-300"}>{sum}</span>
                  </>
                )}
              </>
            )}
          </p>

          {/* How close the chosen cubes are to 1729 */}
          <div
            role="img"
            aria-label={
              picked.length === 0
                ? "Nothing chosen yet"
                : gap === 0
                  ? "Exactly 1729"
                  : gap > 0
                    ? `${gap} short of 1729`
                    : `${-gap} more than 1729`
            }
            className="mt-4"
          >
            <div className="h-3 overflow-hidden rounded-full bg-ivory-50/10">
              <motion.div
                animate={{ width: `${Math.min(100, (sum / TARGET) * 100)}%` }}
                transition={{ type: "spring", stiffness: 160, damping: 24 }}
                className={cn(
                  "h-full rounded-full transition-colors duration-300",
                  gap === 0 ? "bg-forest-400" : gap < 0 ? "bg-gold-600" : "bg-gold-400",
                )}
              />
            </div>
            <div className="mt-1.5 flex justify-between text-xs font-bold text-ivory-50/60">
              <span>
                {picked.length === 0
                  ? "0"
                  : gap === 0
                    ? "Exactly 1729!"
                    : gap > 0
                      ? `${formatInr(gap)} short`
                      : `${formatInr(-gap)} too many`}
              </span>
              <span>{TARGET}</span>
            </div>
          </div>

          {/* Pairs found so far */}
          <ul className="mt-5 space-y-2">
            {WAYS.map((way, index) => {
              const shown = revealed || found.includes(pairKey(way));
              return (
                <li
                  key={index}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border px-4 py-2.5 text-sm font-bold transition-colors",
                    shown
                      ? "border-forest-400/60 bg-forest-400/10 text-ivory-50"
                      : "border-dashed border-ivory-50/20 text-ivory-50/50",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-6 shrink-0 items-center justify-center rounded-full text-xs",
                      shown ? "bg-forest-400 text-forest-950" : "bg-ivory-50/10",
                    )}
                  >
                    {found.includes(pairKey(way)) ? <Check aria-hidden className="size-3.5" /> : index + 1}
                  </span>
                  {shown ? (
                    <span className="font-serif text-lg font-medium">
                      {way[0]}³ + {way[1]}³ = {TARGET}
                    </span>
                  ) : (
                    <span>Pair {index + 1}: not found yet</span>
                  )}
                </li>
              );
            })}
          </ul>

          <Feedback result={result} className="mt-4" />

          {!solved && !revealed && (
            <div>
              <button type="button" onClick={() => setRevealed(true)} className={ghostButtonClass}>
                <Eye aria-hidden className="size-4" />
                {copy.reveal}
              </button>
            </div>
          )}
          {revealed && !solved && (
            <p className="text-sm font-semibold text-ivory-50/80">{copy.answer}</p>
          )}
        </div>
      </div>
    </div>
  );
}
