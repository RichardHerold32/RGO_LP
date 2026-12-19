import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Clock,
  DraftingCompass,
  GraduationCap,
  HeartHandshake,
  Infinity as InfinityIcon,
  MapPin,
  Puzzle,
  ScanEye,
  Timer,
  Trophy,
  Tv,
  Users,
  Waypoints,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { quest } from "@/content/site";
import { cn } from "@/lib/utils";
import { PrizeTermsLink } from "./PrizeTerms";
import { Reveal } from "./ui/Reveal";
import { RichText } from "./ui/RichText";
import { Container, SectionHeading } from "./ui/Section";

const { names, pathway, inside, finale, format, prizes } = quest;

const QUALITY_ICONS: Record<(typeof inside.qualities)[number]["icon"], LucideIcon> = {
  reasoning: DraftingCompass,
  logic: Waypoints,
  agility: Zap,
  solving: Puzzle,
  speed: Timer,
  creativity: InfinityIcon,
};

const FACT_ICONS: Record<(typeof finale.facts)[number]["icon"], LucideIcon> = {
  calendar: CalendarDays,
  pin: MapPin,
  clock: Clock,
  users: Users,
};

const ROUND_ICONS: Record<(typeof format.rounds)[number]["icon"], LucideIcon> = {
  mathematicians: GraduationCap,
  clock: Timer,
  clues: ScanEye,
  champions: Trophy,
};

const LABEL = "text-xs font-bold uppercase tracking-[0.2em]";

/**
 * The Grand Finale (Level 3), Ramanujan Math Quest. First the finale itself (the day, the quiz
 * format and the prizes), then what the three names mean, the way to the finale and what the
 * quiz looks for. All of its words are in `quest` in `src/content/site.ts`.
 */
export function MathQuest() {
  return (
    <section id="finale" className="relative isolate overflow-hidden bg-bg py-16 sm:py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-24 size-[28rem] rounded-full bg-gold-300/20 blur-3xl dark:bg-gold-500/10" />
        <span className="absolute -right-6 top-6 font-serif text-[13rem] font-medium italic leading-none text-gold-500/10 sm:text-[19rem]">
          ∞
        </span>
      </div>

      <Container>
        {/* Title and introduction side by side */}
        <div className="grid gap-x-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-end">
          <SectionHeading index="04" eyebrow={quest.eyebrow} title={quest.title} className="mb-6 lg:mb-0" />
          <Reveal delay={0.1}>
            <p className="text-base leading-relaxed text-pretty text-muted sm:text-lg [&_strong]:text-ink">
              <RichText parts={quest.lead} />
            </p>
          </Reveal>
        </div>

        {/* The finale itself: the day, then how the quiz is played, then the prizes */}
        <Reveal className="mt-10 lg:mt-14">
          <Finale />
        </Reveal>
        <QuizFormat />
        <Reveal className="mt-8 lg:mt-10">
          <Prizes />
        </Reveal>

        {/* What the three names mean, and how a student gets to the finale */}
        <div className="mt-14 grid gap-5 sm:gap-6 lg:mt-20 lg:grid-cols-2 lg:gap-8">
          <Reveal className="flex">
            <Names />
          </Reveal>
          <Reveal delay={0.1} className="flex">
            <Pathway />
          </Reveal>
        </div>

        <Inside />
      </Container>
    </section>
  );
}

/** The festival holds the olympiad, and the olympiad holds the finale: boxes inside boxes. */
function Names() {
  const [festival, olympiad, last] = names;
  return (
    <div className="flex w-full flex-col rounded-[2rem] border border-line bg-surface p-4 shadow-card sm:p-6">
      <Name item={festival} className="px-2 pb-4 pt-2 sm:px-3 sm:pb-5" />
      <div className="flex flex-1 flex-col rounded-3xl border border-line bg-bg-alt p-4 sm:p-6">
        <Name item={olympiad} className="px-2 pb-4 pt-1 sm:px-3 sm:pb-5" />
        <div className="relative mt-auto overflow-hidden rounded-2xl bg-brand p-5 text-on-brand sm:p-6">
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-9 right-3 font-serif text-[7rem] font-medium italic leading-none text-on-brand/10"
          >
            {finale.watermark}
          </span>
          <Name item={last} onBrand />
        </div>
      </div>
    </div>
  );
}

function Name({
  item,
  onBrand = false,
  className,
}: {
  item: (typeof names)[number];
  onBrand?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <p className={cn(LABEL, onBrand ? "text-gold-300 dark:text-forest-800" : "text-accent")}>{item.label}</p>
      <h3 className="mt-1.5 font-serif text-2xl font-medium leading-tight tracking-tight sm:text-[1.75rem]">
        {item.title}
      </h3>
      <p className={cn("mt-2 text-[0.9375rem] leading-relaxed", onBrand ? "text-on-brand/85" : "text-muted")}>
        {item.text}
      </p>
    </div>
  );
}

/** Level 1, Level 2, then the finale, one under the other. */
function Pathway() {
  return (
    <div className="flex w-full flex-col rounded-[2rem] border border-line bg-surface p-5 shadow-card sm:p-8">
      <p className={cn(LABEL, "text-accent")}>{pathway.eyebrow}</p>
      <h3 className="mt-1.5 font-serif text-2xl font-medium leading-tight tracking-tight sm:text-[1.75rem]">
        {pathway.title}
      </h3>

      <ol className="mt-6 flex flex-1 flex-col justify-center">
        {pathway.steps.map((step, index) => {
          const isLast = index === pathway.steps.length - 1;
          return (
            <li key={step.numeral}>
              <div
                className={cn(
                  "relative flex items-center gap-4 rounded-2xl border px-4 py-3.5 sm:gap-5 sm:px-5 sm:py-4",
                  isLast
                    ? "border-gold-400 bg-brand text-on-brand shadow-[0_16px_36px_-20px_rgb(6_53_40/0.8)]"
                    : "border-line bg-bg-alt",
                )}
              >
                <span className="shrink-0 text-center">
                  <span
                    className={cn(
                      "block text-[0.625rem] font-bold uppercase tracking-[0.24em]",
                      isLast ? "text-gold-300 dark:text-forest-800" : "text-accent",
                    )}
                  >
                    {pathway.levelLabel}
                  </span>
                  <span
                    className={cn(
                      "block font-serif text-[2.75rem] font-medium leading-none tracking-tight sm:text-5xl",
                      isLast ? "text-gold-300 dark:text-forest-950" : "text-brand",
                    )}
                  >
                    {step.numeral}
                  </span>
                </span>
                <span className={cn("h-10 w-px shrink-0", isLast ? "bg-on-brand/25" : "bg-line")} aria-hidden />
                <span className="min-w-0">
                  {step.badge && (
                    <span className="mb-1.5 inline-block rounded-full bg-gold-400 px-2.5 py-0.5 text-[0.625rem] font-extrabold uppercase tracking-[0.2em] text-forest-950 dark:bg-forest-950 dark:text-gold-300">
                      {step.badge}
                    </span>
                  )}
                  <span className="block text-base font-extrabold leading-tight sm:text-lg">{step.title}</span>
                  <span className={cn("mt-0.5 block text-sm leading-snug", isLast ? "text-on-brand/85" : "text-muted")}>
                    {step.text}
                  </span>
                </span>
              </div>
              {!isLast && <ArrowDown aria-hidden className="mx-auto my-1.5 size-5 text-gold-500" />}
            </li>
          );
        })}
      </ol>

      <p className="mt-5 text-sm leading-relaxed text-muted">{pathway.note}</p>
    </div>
  );
}

/** The six qualities the quiz looks for. */
function Inside() {
  return (
    <div className="mt-14 lg:mt-20">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className={cn(LABEL, "flex items-center justify-center gap-3 text-accent")}>
          <span aria-hidden className="h-px w-8 bg-current opacity-50" />
          {inside.eyebrow}
          <span aria-hidden className="h-px w-8 bg-current opacity-50" />
        </p>
        <h3 className="mt-3 font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-medium leading-[1.05] tracking-tight text-balance text-ink">
          {inside.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-pretty text-muted sm:text-lg">{inside.lead}</p>
      </Reveal>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-10 lg:grid-cols-3">
        {inside.qualities.map((quality, index) => {
          const Icon = QUALITY_ICONS[quality.icon];
          return (
            <li key={quality.title} className="flex">
              <Reveal delay={(index % 3) * 0.08} className="flex w-full">
                <div className="group relative flex w-full items-start gap-4 overflow-hidden rounded-3xl border border-line bg-surface p-5 transition-colors hover:border-gold-500 sm:p-6">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -bottom-4 right-2 font-serif text-7xl font-medium italic leading-none text-brand/[0.06]"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-gold-300 ring-1 ring-gold-400/60 transition-transform group-hover:-translate-y-0.5 dark:text-forest-950">
                    <Icon aria-hidden className="size-6" strokeWidth={1.75} />
                  </span>
                  <span className="relative min-w-0">
                    <span className="block font-serif text-xl font-medium leading-tight tracking-tight text-ink sm:text-[1.375rem]">
                      {quality.title}
                    </span>
                    <span className="mt-1.5 block text-[0.9375rem] leading-relaxed text-muted">{quality.text}</span>
                  </span>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** The finale day, drawn like the welcome poster: forest green, gold rules, faint geometry. */
function Finale() {
  return (
    <article className="relative isolate overflow-hidden rounded-[2rem] border border-gold-400/40 bg-forest-950 text-ivory-50 shadow-card sm:rounded-[2.5rem]">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_30%_0%,#12664c_0%,#0a4a37_34%,#063528_66%,#04261c_100%)]" />
        <svg
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 size-full text-gold-300"
          fill="none"
          stroke="currentColor"
        >
          <g strokeOpacity="0.12" strokeWidth="1.2">
            <circle cx="300" cy="640" r="560" />
            <circle cx="300" cy="640" r="430" strokeDasharray="2 10" strokeLinecap="round" />
            <path d="M300 20 L-200 700 M300 20 L800 700" />
            <path d="M0 380 H1200" />
          </g>
        </svg>
        <span className="absolute -bottom-[0.2em] right-[0.02em] font-serif text-[11rem] font-bold leading-none tracking-tight text-ivory-50/[0.045] sm:text-[17rem] lg:text-[21rem]">
          {finale.watermark}
        </span>
      </div>

      <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12 lg:p-14">
        <div className="text-center lg:text-left">
          <p className={cn(LABEL, "tracking-[0.26em] text-gold-300")}>{finale.eyebrow}</p>
          <h3 className="mt-3 font-serif text-[clamp(2.1rem,6vw,3.75rem)] font-bold uppercase leading-[0.98] tracking-tight text-balance">
            {finale.title}
          </h3>
          <span
            aria-hidden
            className="mx-auto mt-5 block h-0.5 w-48 bg-linear-to-r from-transparent via-gold-400 to-transparent lg:mx-0 lg:from-gold-400 lg:via-gold-400/60"
          />
          <p className="mt-5 font-serif text-2xl font-semibold italic leading-snug text-gold-300 sm:text-3xl">
            {finale.sub}
          </p>
        </div>

        <dl className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {finale.facts.map((fact) => {
            const Icon = FACT_ICONS[fact.icon];
            return (
              <div key={fact.label} className="rounded-2xl border border-gold-300/40 bg-ivory-50/[0.08] px-5 py-4">
                <dt className={cn(LABEL, "flex items-center gap-2 text-gold-300")}>
                  <Icon aria-hidden className="size-4 shrink-0" strokeWidth={1.75} />
                  {fact.label}
                </dt>
                <dd className="mt-2">
                  <span className="block text-lg font-bold leading-tight sm:text-xl">{fact.value}</span>
                  <span className="mt-1 block text-sm leading-snug text-ivory-50/75">{fact.note}</span>
                  {fact.link && (
                    <a
                      href={fact.link.href}
                      className="group mt-2 inline-flex min-h-8 items-center gap-1.5 text-sm font-bold text-gold-300 underline decoration-gold-300/40 underline-offset-4 hover:decoration-gold-300"
                    >
                      {fact.link.label}
                      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>

      {/* Live telecast and the invitation to parents */}
      <div className="grid gap-4 border-t border-gold-300/20 bg-forest-950/40 px-6 py-6 sm:px-10 md:grid-cols-2 md:gap-8 lg:px-14">
        <p className="flex items-center gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gold-400 text-forest-950">
            <Tv aria-hidden className="size-6" />
          </span>
          <span>
            <span className={cn(LABEL, "block text-gold-300")}>{finale.live.label}</span>
            <span className="mt-0.5 block text-base font-bold leading-snug sm:text-lg">{finale.live.text}</span>
          </span>
        </p>
        <p className="flex items-center gap-4 md:justify-end">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold-300/50 text-gold-300">
            <HeartHandshake aria-hidden className="size-6" />
          </span>
          <span className="font-serif text-xl font-semibold italic leading-snug text-gold-300 sm:text-2xl">
            {finale.parents}
          </span>
        </p>
      </div>
    </article>
  );
}

/** Teams by lucky draw, then the four rounds. */
function QuizFormat() {
  return (
    <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
      <Reveal className="flex">
        <div className="flex w-full flex-col rounded-[2rem] border border-line bg-surface p-6 shadow-card sm:p-8">
          <p className={cn(LABEL, "text-accent")}>{format.eyebrow}</p>
          <h3 className="mt-1.5 font-serif text-[clamp(1.75rem,4vw,2.5rem)] font-medium leading-tight tracking-tight text-ink">
            {format.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-pretty text-muted sm:text-lg">{format.text}</p>
          <dl className="mt-auto grid grid-cols-3 gap-2 pt-6 text-center sm:gap-3">
            {format.rules.map((rule) => (
              <div key={rule.label} className="flex flex-col-reverse justify-end rounded-2xl bg-bg-alt px-2 py-3 sm:py-4">
                <dt className="mt-1 text-xs leading-snug text-muted sm:text-sm">{rule.label}</dt>
                <dd className="font-serif text-4xl font-medium leading-none text-brand sm:text-5xl">{rule.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>

      <ol className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        {format.rounds.map((round, index) => {
          const Icon = ROUND_ICONS[round.icon];
          return (
            <li key={round.title} className="flex">
              <Reveal delay={(index % 2) * 0.08} className="flex w-full">
                <div className="group relative flex w-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-5 transition-colors hover:border-gold-500 sm:p-6">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -bottom-5 right-3 font-serif text-8xl font-medium italic leading-none text-brand/[0.06]"
                  >
                    {index + 1}
                  </span>
                  <span className="flex items-center justify-between gap-3">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-gold-300 ring-1 ring-gold-400/60 transition-transform group-hover:-translate-y-0.5 dark:text-forest-950">
                      <Icon aria-hidden className="size-6" strokeWidth={1.75} />
                    </span>
                    <span className={cn(LABEL, "text-accent")}>
                      {format.roundLabel} {index + 1}
                    </span>
                  </span>
                  <span className="relative mt-4 block font-serif text-2xl font-medium leading-tight tracking-tight text-ink">
                    {round.title}
                  </span>
                  <span className="relative mt-1.5 block text-[0.9375rem] leading-relaxed text-muted">{round.text}</span>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** The published prizes on a gold band, with the terms link. */
function Prizes() {
  return (
    <div className="rounded-[2rem] bg-linear-to-br from-gold-300 via-gold-400 to-gold-500 p-6 text-forest-950 shadow-card sm:p-8">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-8">
        <p className="flex items-center gap-3 md:w-40 md:shrink-0 md:flex-col md:items-start md:gap-2">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-forest-950 text-gold-300">
            <Trophy aria-hidden className="size-6" />
          </span>
          <span className="font-serif text-3xl font-medium leading-none">{prizes.label}</span>
        </p>
        <dl className="grid flex-1 gap-3 sm:grid-cols-3">
          {prizes.items.map((item) => (
            <div key={item.label} className="rounded-2xl bg-ivory-50/45 px-5 py-4">
              <dt className={cn(LABEL, "text-forest-900")}>{item.label}</dt>
              <dd className="mt-1 font-serif text-2xl font-semibold leading-tight sm:text-[1.75rem]">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-4 text-center md:text-right">
        <PrizeTermsLink className="min-h-11 px-1 text-sm text-forest-950 decoration-forest-950/50 hover:decoration-forest-950">
          {prizes.terms}
        </PrizeTermsLink>
      </p>
    </div>
  );
}
