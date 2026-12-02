import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type PuzzleProps = {
  solved: boolean;
  onSolved: () => void;
};

/** The lab always sits on a dark forest console, so these use fixed colours, not theme tokens. */
export const primaryButtonClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold-400 px-6 text-sm font-extrabold text-forest-950 transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-gold-300 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60";

export const ghostButtonClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ivory-50/25 px-5 text-sm font-bold text-ivory-50 transition-colors hover:border-gold-300 hover:text-gold-300 disabled:pointer-events-none disabled:opacity-50";

export function PuzzleIntro({
  title,
  text,
  how,
  children,
}: {
  title: string;
  text: string;
  how?: string;
  children?: ReactNode;
}) {
  return (
    <header className="mb-6 sm:mb-8">
      <h3 className="font-serif text-[clamp(1.75rem,4vw,2.5rem)] font-medium leading-tight text-ivory-50">
        {title}
      </h3>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-ivory-50/80">{text}</p>
      {how && (
        <p className="mt-3 inline-flex rounded-full bg-ivory-50/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-gold-300">
          {how}
        </p>
      )}
      {children}
    </header>
  );
}

export type Result = { ok: boolean; message: string } | null;

/** Announces the result of a move to screen readers as well as visually. */
export function Feedback({ result, className }: { result: Result; className?: string }) {
  return (
    <p
      role="status"
      aria-live="polite"
      className={cn(
        "min-h-12 text-[0.9375rem] font-semibold leading-snug",
        result?.ok ? "text-forest-400" : "text-gold-300",
        className,
      )}
    >
      {result?.message}
    </p>
  );
}
