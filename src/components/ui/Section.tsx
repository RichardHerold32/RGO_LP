import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10", className)}>
      {children}
    </div>
  );
}

/** `default` follows the theme; `dark` sits on forest bands; `gold` sits on the gold band. */
export type Tone = "default" | "dark" | "gold";

const LABEL_TONE: Record<Tone, string> = {
  default: "text-accent",
  dark: "text-gold-300",
  gold: "text-forest-900",
};

const TITLE_TONE: Record<Tone, string> = {
  default: "text-ink",
  dark: "text-ivory-50",
  gold: "text-forest-950",
};

const LEAD_TONE: Record<Tone, string> = {
  default: "text-muted",
  dark: "text-ivory-50/75",
  gold: "text-forest-900/85",
};

type SectionHeadingProps = {
  /** Two-digit section number shown before the label, e.g. "02". Leave out for an unnumbered notice. */
  index?: string;
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: Tone;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
  tone = "default",
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "mb-10 max-w-3xl lg:mb-14",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={cn(
          "mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.26em]",
          LABEL_TONE[tone],
          align === "center" && "justify-center",
        )}
      >
        {index && (
          <span aria-hidden className="font-serif text-lg font-normal italic tracking-normal">
            {index}
          </span>
        )}
        <span aria-hidden className="h-px w-10 bg-current opacity-50" />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-serif text-[clamp(2.2rem,5.6vw,4rem)] font-medium leading-[1.02] tracking-tight text-balance",
          TITLE_TONE[tone],
        )}
      >
        {title}
      </h2>
      {lead && (
        <p className={cn("mt-5 text-base leading-relaxed text-pretty sm:text-lg", LEAD_TONE[tone])}>
          {lead}
        </p>
      )}
    </Reveal>
  );
}
