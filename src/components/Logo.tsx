import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  /** Use on forest-green backgrounds. */
  onDark?: boolean;
  /** Emblem and "RGO" only, without the small line underneath. */
  compact?: boolean;
  className?: string;
};

/** Seal: a forest roundel with a gold ring, a serif R and an infinity swash. */
export function Emblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={cn("size-10 shrink-0", className)}>
      <defs>
        <linearGradient id="rgo-emblem-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3e3b3" />
          <stop offset="0.5" stopColor="#d9b44a" />
          <stop offset="1" stopColor="#a67f1e" />
        </linearGradient>
        <radialGradient id="rgo-emblem-green" cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#177457" />
          <stop offset="1" stopColor="#063528" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="23" fill="url(#rgo-emblem-gold)" />
      <circle cx="24" cy="24" r="21" fill="url(#rgo-emblem-green)" />
      <circle
        cx="24"
        cy="24"
        r="18.4"
        fill="none"
        stroke="#e9cf8a"
        strokeOpacity="0.55"
        strokeWidth="0.7"
        strokeDasharray="0.6 2.6"
        strokeLinecap="round"
      />
      <text
        x="24"
        y="29.5"
        textAnchor="middle"
        fontFamily="var(--font-fraunces), Georgia, serif"
        fontSize="23"
        fontWeight="600"
        fill="#fbf8f1"
      >
        R
      </text>
      <path
        d="M24 37.2c1.7-2.3 5.6-2.3 5.6 0s-3.9 2.3-5.6 0c-1.7-2.3-5.6-2.3-5.6 0s3.9 2.3 5.6 0z"
        fill="none"
        stroke="url(#rgo-emblem-gold)"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export function Logo({ onDark = false, compact = false, className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Emblem />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "flex items-baseline gap-1.5 font-serif text-[1.375rem] font-semibold tracking-[0.06em]",
            onDark ? "text-ivory-50" : "text-ink",
          )}
        >
          {site.short}
          <span
            className={cn(
              "text-sm font-medium italic tracking-normal",
              onDark ? "text-gold-300" : "text-accent",
            )}
          >
            {site.year}
          </span>
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-1 text-[0.5625rem] font-bold uppercase tracking-[0.3em]",
              onDark ? "text-ivory-50/60" : "text-muted",
            )}
          >
            Ganit Olympiad
          </span>
        )}
      </span>
    </span>
  );
}
