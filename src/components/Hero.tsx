"use client";

import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  ListChecks,
  Trophy,
  Users,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent,
  type PointerEvent,
} from "react";
import portrait from "@/assets/ramanujan.jpg";
import {
  calendar,
  finaleCountdown,
  finalists,
  gallery,
  hero,
  level2Exam,
  register,
  registrationClosesAt,
} from "@/content/site";
import { useDeadlineReached } from "@/hooks/useNow";
import { usePreloaderDone } from "@/lib/preloader";
import { publicHref, registerLinkProps } from "@/lib/registerLink";
import { activeRound, resultLinkProps } from "@/results";
import { cn, formatInr } from "@/lib/utils";
import { Countdown } from "./Countdown";

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.35 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
};

// The formulas run once around the ring that circles the portrait.
const RING_TEXT = hero.formulas.join("   ✦   ") + "   ✦   ";
const RING_LENGTH = Math.round(2 * Math.PI * 184);

const DOC_ICONS = { list: ListChecks, trophy: Trophy } as const;

const PRIMARY_BUTTON =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-brand py-2 pl-5 pr-2 text-center text-[0.9375rem] font-bold whitespace-nowrap text-on-brand shadow-[0_16px_36px_-14px_rgb(6_53_40/0.7)] transition-transform hover:-translate-y-0.5 max-[359px]:pl-4 max-[359px]:pr-4 sm:min-h-14 sm:pl-7 sm:pr-2.5 sm:text-base lg:min-h-12 lg:pl-5 lg:pr-2 xl:min-h-14 xl:pl-7 xl:pr-2.5";
const ARROW_DISC =
  "flex size-8 shrink-0 items-center justify-center rounded-full bg-gold-400 text-forest-950 transition-transform group-hover:translate-x-0.5 max-[359px]:hidden sm:size-9 lg:size-8 xl:size-9 dark:bg-forest-950 dark:text-gold-300";

const TICKER = [
  ...calendar.events.map((event) => `${event.tag} · ${event.date}`),
  `${calendar.prize.tag} · ₹${formatInr(calendar.prize.amount)}`,
  `${hero.eligibility.value} · ${hero.eligibility.board}`,
];

// Slide 0 is the Olympiad itself; the photo slides from the content follow it.
const PHOTO_SLIDES = hero.slides;
const SLIDE_COUNT = 1 + PHOTO_SLIDES.length;
const SLIDE_MS = 6000; // how long each slide stays before the next one

// Whether the tab is visible, so the slider does not move on while nobody is looking.
function subscribeVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}
const isPageVisible = () => document.visibilityState === "visible";

const LEVEL2_ENDS = Date.parse(level2Exam.endsAt);
const FINALE_STARTS = Date.parse(finaleCountdown.startsAt);
const FINALE_ENDS = Date.parse(finaleCountdown.endsAt);

/**
 * The hero fills exactly one screen: the text blocks keep their size and the portrait takes
 * whatever height is left (it measures its own box with container units, which need the
 * section to have a fixed height). Very short screens get a minimum height and scroll.
 *
 * It is also a slider: slide 0 is the Olympiad (wordmark and portrait), the others are photos
 * from Level 1. Only the background and the words above the buttons change; the buttons, the
 * finale countdown and any results PDFs stay where they are on every slide.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const registrationClosed = useDeadlineReached(registrationClosesAt);
  // Once registration has closed, the hero offers the Level 2 test, then the result check.
  const result = registrationClosed ? activeRound : null;
  const documents = result?.documents ?? [];
  const level2Over = useDeadlineReached(LEVEL2_ENDS);
  // Once the finale day begins, the countdown makes way for "live", then "over".
  const finaleEnded = useDeadlineReached(FINALE_ENDS) ? finaleCountdown.over : finaleCountdown.live;
  const note = registrationClosed ? (level2Over && result ? result.heroNote : level2Exam.note) : hero.ctaNote;

  // Slider state.
  const [slide, setSlide] = useState(0);
  const [furthest, setFurthest] = useState(0); // photos are fetched one slide ahead
  const [focused, setFocused] = useState(false);
  const [announce, setAnnounce] = useState(false); // read out only slides the visitor picked
  const reduceMotion = useReducedMotion();
  const pageVisible = useSyncExternalStore(subscribeVisibility, isPageVisible, () => true);
  const preloaderDone = usePreloaderDone();
  // Keyboard focus inside the hero holds the slide still; taps and clicks do not. The slider
  // also waits for the welcome poster to lift, so the first slide gets its full time.
  const running = !reduceMotion && !focused && pageVisible && preloaderDone;
  const onPhoto = slide > 0;
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  function goTo(index: number, byVisitor = true) {
    const next = (index + SLIDE_COUNT) % SLIDE_COUNT;
    setSlide(next);
    setFurthest((value) => Math.max(value, next));
    setAnnounce(byVisitor);
  }

  // Autoplay: move on after SLIDE_MS; any change of slide (or a pause) restarts the wait.
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => {
      const next = (slide + 1) % SLIDE_COUNT;
      setSlide(next);
      setFurthest((value) => Math.max(value, next));
      setAnnounce(false);
    }, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [slide, running]);

  function onSwipeStart(event: PointerEvent<HTMLElement>) {
    swipeStart.current = event.pointerType === "mouse" ? null : { x: event.clientX, y: event.clientY };
  }

  function onSwipeEnd(event: PointerEvent<HTMLElement>) {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) goTo(slide + (dx < 0 ? 1 : -1));
  }

  function onBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
  }

  // The portrait leans gently away from the pointer…
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 45, damping: 16 });
  const y = useSpring(pointerY, { stiffness: 45, damping: 16 });
  const portraitX = useTransform(x, (value) => value * -18);
  const portraitY = useTransform(y, (value) => value * -18);

  // …and the wordmark drifts up a little as the hero scrolls away.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={onPointerMove}
      onPointerDown={onSwipeStart}
      onPointerUp={onSwipeEnd}
      onPointerCancel={() => (swipeStart.current = null)}
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={onBlur}
      aria-roledescription="carousel"
      aria-label="RGO 2026 highlights"
      className="relative isolate flex h-svh min-h-[41rem] touch-pan-y flex-col overflow-hidden bg-bg sm:min-h-[47rem] lg:min-h-[42rem]"
    >
      {/* Backdrop: soft gold light and hairline arcs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_58%,rgb(233_207_138/0.5),transparent_72%)] dark:bg-[radial-gradient(55%_45%_at_50%_58%,rgb(217_180_74/0.16),transparent_72%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(40%_35%_at_0%_0%,rgb(233_207_138/0.28),transparent_70%)] dark:hidden" />
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full text-gold-500/35"
          fill="none"
          stroke="currentColor"
        >
          <path d="M-40 640C260 520 520 760 820 640s480-220 700-120" strokeWidth="1.2" />
          <path d="M-40 700C300 590 560 820 860 700s440-200 640-110" strokeWidth="0.8" />
        </svg>

        {/* Photo slides: the picture under a forest scrim that keeps the text readable */}
        {PHOTO_SLIDES.map((photo, index) => {
          const active = slide === index + 1;
          return (
            <div
              key={photo.photo}
              className={cn(
                "absolute inset-0 bg-forest-950 transition-opacity duration-1000",
                active ? "opacity-100" : "opacity-0",
              )}
            >
              {index <= furthest && (
                <Image
                  src={publicHref(`${gallery.folder}/${photo.photo}`)}
                  alt={photo.alt}
                  fill
                  sizes="100vw"
                  className={cn(
                    "object-cover transition-transform duration-[7s] ease-out",
                    active ? "scale-100" : "scale-110",
                  )}
                />
              )}
              <div className="absolute inset-0 bg-linear-to-t from-forest-950/95 via-forest-950/55 to-forest-950/30" />
              <div className="absolute inset-0 hidden bg-linear-to-r from-forest-950/80 via-forest-950/10 to-transparent lg:block" />
            </div>
          );
        })}
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pb-3 pt-[5.25rem] sm:px-8 sm:pb-5 sm:pt-24 lg:px-16 lg:pt-[5.75rem] xl:px-[4.5rem]">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className={cn(
            "flex shrink-0 items-center justify-center gap-3 text-center text-[0.625rem] font-bold uppercase tracking-[0.22em] whitespace-nowrap transition-colors duration-700 sm:gap-5 sm:text-xs sm:tracking-[0.3em]",
            onPhoto ? "text-ivory-50/85" : "text-muted",
          )}
        >
          <span aria-hidden className="hidden h-px w-12 bg-gold-500 sm:block" />
          {hero.org}
          <span aria-hidden className="hidden h-px w-12 bg-gold-500 sm:block" />
        </motion.p>

        {/* Wordmark: sized by the narrower of the screen's width and height. Faded on photo slides. */}
        <motion.div
          style={{ y: wordmarkY }}
          className={cn(
            "relative mt-1.5 shrink-0 transition-opacity duration-700 sm:mt-2",
            onPhoto && "opacity-0",
          )}
        >
          {/* One heading on two lines: the name, then the event and its year */}
          <h1 className="text-center font-serif font-semibold uppercase whitespace-nowrap">
            <motion.span
              initial={{ opacity: 0, y: 40, letterSpacing: "0.12em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "-0.01em" }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[clamp(2.25rem,min(13.6vw,16svh),11.25rem)] leading-[0.9] text-brand"
            >
              {hero.title}
            </motion.span>{" "}
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-1.5 flex items-baseline justify-center gap-[0.4em] text-[clamp(0.9rem,min(5.2vw,6.15svh),4.4rem)] leading-none tracking-[0.02em] sm:mt-2.5"
            >
              <span className="text-brand">{hero.subtitle[0]}</span>
              <span className="font-medium text-accent">{hero.subtitle[1]}</span>
            </motion.span>
          </h1>
          <motion.svg
            aria-hidden
            viewBox="0 0 600 40"
            preserveAspectRatio="none"
            className="mx-auto mt-0.5 h-3.5 w-[62%] sm:mt-1 sm:h-6"
            fill="none"
          >
            <motion.path
              d="M4 30C150 34 300 6 420 8s120 14 176 4"
              stroke="url(#hero-swash)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.3, delay: 0.5, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="hero-swash" x1="0" x2="1">
                <stop offset="0" stopColor="#a67f1e" />
                <stop offset="0.5" stopColor="#e9cf8a" />
                <stop offset="1" stopColor="#c39a2e" />
              </linearGradient>
            </defs>
          </motion.svg>
        </motion.div>

        <div className="mt-1 flex flex-1 flex-col lg:mt-2 lg:grid lg:grid-cols-[minmax(0,1fr)_min(20rem,36svh)_minmax(0,1fr)] lg:grid-rows-[1fr] lg:items-center lg:gap-6 xl:grid-cols-[minmax(0,1fr)_min(28rem,46svh)_minmax(0,1fr)] xl:gap-12">
          {/* Portrait on a gold disc, circled by the formulas. It takes the height left over. */}
          <div className="relative flex w-full flex-1 flex-col lg:order-2 lg:self-stretch">
            <motion.div
              initial={{ opacity: 0, scale: 0.86 }}
              // It steps back on the photo slides.
              animate={{ opacity: onPhoto ? 0 : 1, scale: onPhoto ? 0.94 : 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ x: portraitX, y: portraitY }}
              aria-hidden={onPhoto || undefined}
              className="flex w-full flex-1 flex-col"
            >
              <div className="flex min-h-[7.5rem] flex-1 items-center justify-center [container-type:size]">
                <div className="relative aspect-square w-[min(82cqw,82cqh)] max-w-[22rem]">
                  <svg
                    aria-hidden
                    viewBox="0 0 400 400"
                    className="absolute -inset-[11%] animate-spin-slow text-accent"
                  >
                    <defs>
                      <path id="hero-ring" d="M200 200m-184 0a184 184 0 1 1 368 0a184 184 0 1 1-368 0" />
                    </defs>
                    <text
                      fontFamily="var(--font-fraunces), Georgia, serif"
                      fontSize="15"
                      fontStyle="italic"
                      fill="currentColor"
                      opacity="0.85"
                    >
                      <textPath href="#hero-ring" textLength={RING_LENGTH} lengthAdjust="spacing">
                        {RING_TEXT}
                      </textPath>
                    </text>
                  </svg>
                  <div className="absolute inset-0 rounded-full bg-linear-to-br from-gold-100 via-gold-300 to-gold-500 shadow-[0_30px_70px_-20px_rgb(166_127_30/0.7)]" />
                  <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/60" />
                  <div className="absolute inset-[4%] overflow-hidden rounded-full">
                    <Image
                      src={portrait}
                      alt={hero.portrait.alt}
                      priority
                      placeholder="blur"
                      sizes="(min-width: 1024px) 352px, (min-width: 640px) 352px, 70vw"
                      className="size-full scale-110 object-cover object-[50%_20%] mix-blend-multiply"
                    />
                  </div>
                </div>
              </div>
              <div className="shrink-0 pt-1 text-center sm:pt-2">
                <p className="font-serif text-lg font-medium tracking-wide text-ink sm:text-2xl lg:text-xl xl:text-2xl">
                  {hero.portrait.name}
                </p>
                <p className="mt-0.5 hidden text-xs font-medium text-muted tall:block sm:text-sm">
                  {hero.portrait.caption}
                </p>
              </div>
            </motion.div>

            {/* Phones and tablets: previous / next beside the portrait (clear of the edge tab) */}
            <SlideArrow
              direction="previous"
              onPhoto={onPhoto}
              onClick={() => goTo(slide - 1)}
              className="left-4 top-[calc(50%-1.25rem)] flex sm:left-6 lg:hidden"
            />
            <SlideArrow
              direction="next"
              onPhoto={onPhoto}
              onClick={() => goTo(slide + 1)}
              className="right-4 top-[calc(50%-1.25rem)] flex sm:right-6 lg:hidden"
            />
          </div>

          {/* Left rail: what it is, and how to join */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="mt-2 shrink-0 text-center sm:mt-4 lg:order-1 lg:mt-0 lg:text-left"
          >
            {/* Each slide's words sit in the same cell, so the buttons below never move */}
            <motion.div variants={rise} aria-live={announce ? "polite" : "off"} className="grid">
              <div
                aria-hidden={onPhoto || undefined}
                className={cn(
                  "[grid-area:1/1] self-end transition-opacity duration-700",
                  onPhoto && "invisible opacity-0",
                )}
              >
                <p className="mx-auto max-w-sm border-gold-500 font-serif text-[1.0625rem] italic max-sm:px-5 leading-snug text-balance text-ink sm:max-w-md sm:text-2xl lg:mx-0 lg:border-l-[3px] lg:pl-4 lg:text-xl xl:text-2xl">
                  {hero.tag}
                </p>
                <p className="mt-2 hidden text-sm text-muted tall:block sm:mt-3 sm:text-base">
                  {hero.partOfPrefix} <strong className="font-bold text-ink">{hero.partOf}</strong>
                </p>
              </div>
              {PHOTO_SLIDES.map((photo, index) => {
                const active = slide === index + 1;
                return (
                  <div
                    key={photo.photo}
                    aria-hidden={!active || undefined}
                    className={cn(
                      "[grid-area:1/1] self-end transition-opacity duration-700",
                      active ? "opacity-100 delay-200" : "invisible opacity-0",
                    )}
                  >
                    {photo.eyebrow && (
                      <p className="text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-gold-300 sm:text-xs">
                        {photo.eyebrow}
                      </p>
                    )}
                    {photo.title && (
                      <p className="mx-auto mt-1 max-w-md font-serif text-2xl font-medium leading-tight text-balance text-ivory-50 sm:mt-1.5 sm:text-4xl lg:mx-0 lg:text-[1.875rem] xl:text-[2.5rem]">
                        {photo.title}
                      </p>
                    )}
                    {/* Without a title, the lead is all the slide says, so it shows on short screens too */}
                    <p
                      className={cn(
                        "mx-auto max-w-md text-sm leading-relaxed text-pretty text-ivory-50/80 sm:text-base lg:mx-0 lg:text-sm xl:text-base",
                        photo.title ? "mt-1.5 hidden tall:block sm:mt-2" : "block",
                      )}
                    >
                      {photo.lead}
                      {photo.link && (
                        <>
                          {" "}
                          <a
                            href={photo.link.href}
                            tabIndex={active ? undefined : -1}
                            className="font-bold whitespace-nowrap text-gold-300 underline decoration-gold-300/40 underline-offset-4 hover:decoration-gold-300"
                          >
                            {photo.link.label} →
                          </a>
                        </>
                      )}
                    </p>
                  </div>
                );
              })}
            </motion.div>

            <motion.div
              variants={rise}
              className="mt-3 flex flex-wrap items-center justify-center gap-2.5 sm:mt-5 sm:gap-3 lg:justify-start"
            >
              {level2Over && result ? (
                // The test is over, so the result check takes the place of the Start Level 2 button.
                <a {...resultLinkProps} className={cn(PRIMARY_BUTTON, onPhoto && "ring-1 ring-ivory-50/30")}>
                  <span className="sm:hidden">{result.button.short}</span>
                  <span className="hidden sm:inline">{result.button.label}</span>
                  <span className={ARROW_DISC}>
                    <ArrowRight aria-hidden className="size-4" />
                  </span>
                </a>
              ) : registrationClosed ? (
                <a
                  href={level2Exam.url}
                  aria-label={level2Exam.buttonLabel}
                  className={cn(PRIMARY_BUTTON, onPhoto && "ring-1 ring-ivory-50/30")}
                >
                  <span>{level2Exam.button}</span>
                  <span className={ARROW_DISC}>
                    <ArrowRight aria-hidden className="size-4" />
                  </span>
                </a>
              ) : (
                <a {...registerLinkProps} className={PRIMARY_BUTTON}>
                  <span>{register.portal.label}</span>
                  <span className={ARROW_DISC}>
                    <ArrowRight aria-hidden className="size-4" />
                  </span>
                </a>
              )}
              {result && !level2Over && (
                <a
                  {...resultLinkProps}
                  className={cn(
                    "inline-flex min-h-12 items-center justify-center rounded-full border-2 px-4 text-sm font-bold whitespace-nowrap transition-colors sm:min-h-14 sm:px-6 sm:text-[0.9375rem] lg:min-h-12 lg:px-4 lg:text-sm xl:min-h-14 xl:px-6 xl:text-[0.9375rem]",
                    onPhoto
                      ? "border-ivory-50/40 text-ivory-50 hover:border-ivory-50"
                      : "border-brand/30 text-brand hover:border-brand",
                  )}
                >
                  {/* The full label on tablets, where the row has room; the short one elsewhere */}
                  <span className="sm:max-lg:hidden">{result.button.short}</span>
                  <span className="hidden sm:max-lg:inline">{result.button.label}</span>
                </a>
              )}
              {level2Over && (
                // Jumps to the Grand Finale qualifiers under the Levels funnel.
                <a
                  href={finalists.button.href}
                  className={cn(
                    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 px-4 text-sm font-bold whitespace-nowrap transition-colors sm:min-h-14 sm:px-6 sm:text-[0.9375rem] lg:min-h-12 lg:px-4 lg:text-sm xl:min-h-14 xl:px-6 xl:text-[0.9375rem]",
                    onPhoto
                      ? "border-gold-300/60 bg-forest-950/35 text-gold-200 backdrop-blur-sm hover:border-gold-300"
                      : "border-gold-500/60 bg-gold-300/25 text-forest-900 hover:border-gold-500 dark:bg-gold-300/10 dark:text-gold-300",
                  )}
                >
                  <Users aria-hidden className="size-4 shrink-0" />
                  {/* Short label on small phones, where the two buttons share the row */}
                  <span className="sm:hidden">{finalists.button.short}</span>
                  <span className="hidden sm:inline">{finalists.button.label}</span>
                </a>
              )}
            </motion.div>
            {note && (
              <motion.p
                variants={rise}
                className={cn(
                  "mt-2 hidden text-xs transition-colors duration-700 tall:block sm:mt-3 sm:text-sm lg:text-xs xl:text-sm",
                  onPhoto ? "text-ivory-50/80" : "text-muted",
                )}
              >
                {note}
              </motion.p>
            )}
          </motion.div>

          {registrationClosed && (
            <>
              {/* Phones and tablets: the finale countdown, over the round's PDFs if it has any, in one slim card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.6 }}
                className="mx-auto mt-3 w-full max-w-md shrink-0 overflow-hidden rounded-2xl border border-line bg-surface/80 text-center shadow-card backdrop-blur-sm sm:mt-5 sm:max-w-xl lg:hidden"
              >
                <div className="px-3 py-2 sm:py-2.5">
                  <Countdown
                    compact
                    target={FINALE_STARTS}
                    label={finaleCountdown.label}
                    ended={finaleEnded}
                  />
                </div>
                {documents.length > 0 && (
                  <ul
                    aria-label={`${result?.documentsLabel ?? "Results"} (PDF)`}
                    className="grid grid-cols-2 divide-x divide-line border-t border-line"
                  >
                    {documents.map((doc) => {
                      const Icon = DOC_ICONS[doc.icon];
                      return (
                        <li key={doc.file}>
                          <a
                            href={publicHref(doc.file)}
                            target="_blank"
                            rel="noopener"
                            className="group flex h-full items-center justify-center gap-2 px-2 py-2 text-left transition-colors hover:bg-bg-alt sm:gap-3 sm:py-3"
                          >
                            <Icon aria-hidden className="hidden size-5 shrink-0 text-accent min-[360px]:block sm:size-6" />
                            <span className="min-w-0">
                              <span className="block text-[0.5625rem] font-bold uppercase tracking-[0.18em] text-accent sm:text-[0.6875rem]">
                                {result?.documentsLabel ?? "View PDF"}
                              </span>
                              <span className="block font-serif text-[0.9375rem] font-medium leading-tight text-ink sm:text-xl">
                                <span className="sm:hidden">{doc.short}</span>
                                <span className="hidden sm:inline">{doc.title}</span>
                              </span>
                            </span>
                            <ArrowUpRight
                              aria-hidden
                              className="size-4 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </motion.div>

              {/* Wide screens, right rail: one card with the finale countdown, and the round's PDFs if it has any */}
              <motion.div
                variants={stagger}
                initial="hidden"
                animate="show"
                className="hidden flex-col items-end lg:order-3 lg:flex"
              >
                <motion.div
                  variants={rise}
                  className="w-full max-w-sm overflow-hidden rounded-3xl border border-line bg-surface/80 shadow-card backdrop-blur-sm"
                >
                  <p className="flex items-center justify-center gap-2 bg-brand px-4 py-2.5 text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap text-on-brand xl:tracking-[0.26em]">
                    <Clock aria-hidden className="size-4 shrink-0" />
                    {finaleCountdown.when}
                  </p>
                  <div className="px-4 pb-3 pt-3.5">
                    <Countdown target={FINALE_STARTS} label={finaleCountdown.label} ended={finaleEnded} />
                  </div>
                  {documents.length > 0 && (
                    <>
                      <p className="flex items-center gap-2 border-t border-line px-4 pb-1 pt-3 text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-accent">
                        <FileText aria-hidden className="size-3.5" />
                        {result?.documentsLabel ?? "Results"}
                      </p>
                      <ul className="divide-y divide-line">
                        {documents.map((doc) => {
                          const Icon = DOC_ICONS[doc.icon];
                          return (
                            <li key={doc.file}>
                              <a
                                href={publicHref(doc.file)}
                                target="_blank"
                                rel="noopener"
                                className="group flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-bg-alt xl:py-3"
                              >
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-bg-alt text-brand transition-colors group-hover:bg-brand group-hover:text-on-brand">
                                  <Icon aria-hidden className="size-[1.125rem]" />
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block font-serif text-[1.0625rem] font-medium leading-tight text-ink xl:text-lg">
                                    {doc.title}
                                  </span>
                                  <span className="mt-0.5 block text-xs text-muted">{doc.note} · PDF</span>
                                </span>
                                <ArrowUpRight
                                  aria-hidden
                                  className="size-5 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                />
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </>
                  )}
                </motion.div>
              </motion.div>
            </>
          )}
        </div>
      </div>

      {/* Wide screens: previous / next at the edges of the hero */}
      <SlideArrow
        direction="previous"
        onPhoto={onPhoto}
        onClick={() => goTo(slide - 1)}
        className="left-3 hidden lg:flex xl:left-5"
      />
      <SlideArrow
        direction="next"
        onPhoto={onPhoto}
        onClick={() => goTo(slide + 1)}
        className="right-3 hidden lg:flex xl:right-5"
      />

      {/* Ticker repeating the key facts shown elsewhere on the page (decorative) */}
      <div
        aria-hidden
        className="relative shrink-0 overflow-hidden border-y border-gold-500/50 bg-forest-900 py-2.5 text-ivory-50 sm:py-3.5"
      >
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0">
              {[...TICKER, ...TICKER, ...TICKER].map((item, index) => (
                <li
                  key={index}
                  className="flex items-center gap-6 pr-6 text-xs font-semibold uppercase tracking-[0.16em] whitespace-nowrap sm:text-sm"
                >
                  {item}
                  <span className="text-gold-400">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A round previous / next button for the hero slider: glassy on the cream slide, dark on photos. */
function SlideArrow({
  direction,
  onPhoto,
  onClick,
  className,
}: {
  direction: "previous" | "next";
  onPhoto: boolean;
  onClick: () => void;
  className?: string;
}) {
  const Icon = direction === "previous" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "previous" ? "Previous slide" : "Next slide"}
      className={cn(
        "absolute top-1/2 z-10 size-10 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-sm transition-colors duration-500 xl:size-12",
        onPhoto
          ? "border-ivory-50/25 bg-forest-950/40 text-ivory-50 hover:bg-forest-950/70"
          : "border-line bg-surface/80 text-ink shadow-card hover:bg-surface",
        className,
      )}
    >
      <Icon aria-hidden className="size-5 xl:size-6" />
    </button>
  );
}
