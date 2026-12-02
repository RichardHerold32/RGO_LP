"use client";

import { ArrowDownLeft, ArrowDownRight, RotateCcw } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import { type ReactNode, useState } from "react";
import { puzzles } from "@/content/site";
import { cn } from "@/lib/utils";
import { Feedback, ghostButtonClass, PuzzleIntro, type PuzzleProps, type Result } from "./shared";

const copy = puzzles.magic;

const TARGET = 15;
const GIVEN: (number | null)[] = [2, null, 6, null, 5, 1, 4, null, 8];
const TILES = [3, 7, 9];

const ROWS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
];
const COLUMNS = [
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
];
const FALLING = [0, 4, 8];
const RISING = [2, 4, 6];
const LINES = [...ROWS, ...COLUMNS, FALLING, RISING];

/** Which tile sits in which empty square. */
type Placed = Record<number, number>;

const valueAt = (placed: Placed, cell: number) => GIVEN[cell] ?? placed[cell] ?? null;

function lineState(placed: Placed, line: number[]) {
  const values = line.map((cell) => valueAt(placed, cell));
  const total = values.reduce<number>((sum, value) => sum + (value ?? 0), 0);
  const full = values.every((value) => value !== null);
  return { total, full, ok: full && total === TARGET };
}

function TileFace({ value, selected }: { value: number; selected?: boolean }) {
  return (
    <motion.span
      layoutId={`magic-tile-${value}`}
      transition={{ type: "spring", stiffness: 420, damping: 32 }}
      className={cn(
        "flex size-full items-center justify-center rounded-2xl bg-linear-to-br from-gold-200 to-gold-500 font-serif text-3xl font-semibold text-forest-950 shadow-[0_10px_24px_-10px_rgb(0_0_0/0.8)] sm:text-4xl",
        selected && "ring-4 ring-ivory-50",
      )}
    >
      {value}
    </motion.span>
  );
}

function Total({
  label,
  state,
  children,
}: {
  label: string;
  state: ReturnType<typeof lineState>;
  children?: ReactNode;
}) {
  return (
    <span
      className={cn(
        "flex aspect-square w-full flex-col items-center justify-center self-center rounded-full text-sm font-extrabold leading-none transition-colors duration-300",
        state.ok
          ? "bg-forest-400 text-forest-950"
          : state.full
            ? "bg-gold-400/25 text-gold-300 ring-1 ring-gold-400"
            : "bg-ivory-50/10 text-ivory-50/60",
      )}
    >
      {children}
      <span className="sr-only">{label}: </span>
      {state.total}
      <span className="sr-only">{state.full ? "" : " so far"}</span>
    </span>
  );
}

export function MagicSquare({ solved, onSolved }: PuzzleProps) {
  const [placed, setPlaced] = useState<Placed>({});
  const [pickedTile, setPickedTile] = useState<number | null>(null);
  const [pickedCell, setPickedCell] = useState<number | null>(null);
  const [result, setResult] = useState<Result>(null);

  const used = Object.values(placed);

  const apply = (next: Placed) => {
    setPlaced(next);
    setPickedTile(null);
    setPickedCell(null);
    if (Object.keys(next).length < TILES.length) {
      setResult(null);
    } else if (LINES.every((line) => lineState(next, line).ok)) {
      setResult({ ok: true, message: copy.right });
      onSolved();
    } else {
      setResult({ ok: false, message: copy.wrong });
    }
  };

  const clickTile = (tile: number) => {
    if (pickedCell !== null) {
      apply({ ...placed, [pickedCell]: tile });
    } else {
      setPickedTile(pickedTile === tile ? null : tile);
    }
  };

  const clickCell = (cell: number) => {
    const current = placed[cell];
    if (current !== undefined) {
      // A filled square gives its number back, or swaps it for the one in hand.
      const next = { ...placed };
      delete next[cell];
      if (pickedTile !== null) next[cell] = pickedTile;
      apply(next);
    } else if (pickedTile !== null) {
      apply({ ...placed, [cell]: pickedTile });
    } else {
      setPickedCell(pickedCell === cell ? null : cell);
    }
  };

  const reset = () => {
    setPlaced({});
    setPickedTile(null);
    setPickedCell(null);
    setResult(null);
  };

  return (
    <div>
      <PuzzleIntro title={copy.title} text={copy.text} how={copy.how} />

      <LayoutGroup>
        <div className="grid gap-8 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:items-center md:gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-12">
          {/* Board with running totals for all eight lines */}
          <div className="grid grid-cols-[2.25rem_repeat(3,minmax(0,1fr))_2.25rem] gap-1.5 sm:grid-cols-[2.75rem_repeat(3,minmax(0,1fr))_2.75rem] sm:gap-2.5">
            {ROWS.map((row, rowIndex) => (
              <div key={rowIndex} className="col-span-5 grid grid-cols-subgrid">
                <span />
                {row.map((cell) => {
                  const given = GIVEN[cell];
                  const column = cell % 3;
                  if (given !== null) {
                    return (
                      <span
                        key={cell}
                        className={cn(
                          "flex aspect-square items-center justify-center rounded-2xl border font-serif text-3xl font-medium transition-colors duration-500 sm:text-4xl",
                          solved
                            ? "border-gold-400/60 bg-gold-400/15 text-ivory-50"
                            : "border-ivory-50/15 bg-ivory-50/[0.07] text-ivory-50",
                        )}
                      >
                        {given}
                      </span>
                    );
                  }
                  const tile = placed[cell];
                  return (
                    <button
                      key={cell}
                      type="button"
                      disabled={solved}
                      onClick={() => clickCell(cell)}
                      aria-label={`Row ${rowIndex + 1}, column ${column + 1}: ${tile === undefined ? "empty" : tile}`}
                      aria-pressed={tile === undefined ? pickedCell === cell : undefined}
                      className={cn(
                        "aspect-square rounded-2xl transition-colors",
                        tile === undefined && "border-2 border-dashed",
                        tile === undefined &&
                          (pickedCell === cell
                            ? "border-gold-300 bg-gold-400/20"
                            : "border-ivory-50/35 hover:border-gold-300 hover:bg-gold-400/10"),
                      )}
                    >
                      {tile !== undefined && <TileFace value={tile} />}
                    </button>
                  );
                })}
                <Total label={`Row ${rowIndex + 1} total`} state={lineState(placed, row)} />
              </div>
            ))}

            <Total label="Rising diagonal total" state={lineState(placed, RISING)}>
              <ArrowDownLeft aria-hidden className="size-3" />
            </Total>
            {COLUMNS.map((column, index) => (
              <span key={index} className="flex justify-center">
                <span className="w-9 sm:w-11">
                  <Total label={`Column ${index + 1} total`} state={lineState(placed, column)} />
                </span>
              </span>
            ))}
            <Total label="Falling diagonal total" state={lineState(placed, FALLING)}>
              <ArrowDownRight aria-hidden className="size-3" />
            </Total>
          </div>

          {/* Tray of the three missing numbers */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-300">Missing numbers</p>
            <div className="mt-3 flex gap-3">
              {TILES.map((tile) => (
                <span
                  key={tile}
                  className="size-16 rounded-2xl border-2 border-dashed border-ivory-50/20 sm:size-20"
                >
                  {!used.includes(tile) && (
                    <button
                      type="button"
                      onClick={() => clickTile(tile)}
                      aria-pressed={pickedTile === tile}
                      aria-label={`Number ${tile}`}
                      className="-m-0.5 block size-16 rounded-2xl transition-transform hover:-translate-y-1 sm:size-20"
                    >
                      <TileFace value={tile} selected={pickedTile === tile} />
                    </button>
                  )}
                </span>
              ))}
            </div>

            <p className="mt-5 text-sm text-ivory-50/70">
              Each line shows its total. A line turns green when it reaches {TARGET}.
            </p>

            <div className="mt-5">
              <button
                type="button"
                onClick={reset}
                disabled={solved || used.length === 0}
                className={ghostButtonClass}
              >
                <RotateCcw aria-hidden className="size-4" />
                Start again
              </button>
            </div>
            <Feedback result={result} className="mt-4" />
          </div>
        </div>
      </LayoutGroup>
    </div>
  );
}
