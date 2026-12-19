"use client";

import { CalendarDays, MapPin, Star, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { preloader } from "@/content/site";
import { announcePreloaderDone, PRELOADER_EXIT_MS, PRELOADER_MAX_MS, PRELOADER_MS } from "@/lib/preloader";
import { publicHref } from "@/lib/registerLink";
import { linkedSection } from "@/lib/sectionLink";
import { Emblem } from "./Logo";
import { RichText } from "./ui/RichText";

const FACT_ICONS: Record<(typeof preloader.facts)[number]["icon"], LucideIcon> = {
  calendar: CalendarDays,
  star: Star,
  pin: MapPin,
};

/** While the page is still loading, the percentage waits here. */
const HOLD_AT = 90;
/** A beat at 100% so "Ready" can be seen before the poster lifts, in ms. */
const READY_PAUSE_MS = 600;

/** Staggers the entrance: each step starts a little after the one before. */
const step = (index: number) => ({ "--i": index }) as CSSProperties;

/**
 * The welcome poster that covers the page while it loads, then lifts like a curtain.
 * It is part of the first HTML the browser gets, so the page never flashes before it.
 *
 * Loading: a gold arc circles the seal and a percentage counts up. Time carries the count to
 * 90%; it reaches 100% once the page and its fonts have really finished loading (and at least
 * PRELOADER_MS has passed), and then the poster lifts by itself. The Escape key skips it.
 * Things that should wait for it (the milestone pop-up, the hero slider) listen through
 * `src/lib/preloader.ts`.
 *
 * Fit: all of it shows on any screen without scrolling. Sizes inside are in poster units and
 * there are three layouts, see `.preloader` and the `wide` / `land` / `slim` variants in
 * globals.css.
 */
export function Preloader() {
  const [state, setState] = useState<"showing" | "leaving" | "gone">("showing");
  const rootRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    // Skipped for visitors checking a result (flag set before first paint by the script in
    // layout.tsx) and for a link to a section such as /#finalists (hidden by CSS, see globals.css).
    const skipped = root.dataset.preloader === "skip" || linkedSection() !== null;
    const previousOverflow = root.style.overflow;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let frame = 0;
    let left = false;

    function leave() {
      if (left) return;
      left = true;
      cancelAnimationFrame(frame);
      root.style.overflow = previousOverflow;
      announcePreloaderDone();
      setState(skipped ? "gone" : "leaving");
      if (!skipped) timers.push(setTimeout(() => setState("gone"), PRELOADER_EXIT_MS));
    }

    if (skipped) {
      timers.push(setTimeout(leave, 0));
      return () => timers.forEach(clearTimeout);
    }

    root.style.overflow = "hidden";

    let fontsReady = !document.fonts;
    void document.fonts?.ready.then(() => {
      fontsReady = true;
    });

    let shown = 0;
    function show(percent: number) {
      if (percent <= shown) return;
      shown = percent;
      rootRef.current?.style.setProperty("--p", String(percent / 100));
      if (percentRef.current) percentRef.current.textContent = `${percent}%`;
    }

    // The number on screen chases its target, so it counts up and never jumps (on a slow
    // device this script may start when most of the wait is already over).
    let value = 0;
    function tick() {
      // Counted from when the page was requested, so a slow start is not added on top.
      const elapsed = performance.now();
      const timeShare = Math.min(elapsed / PRELOADER_MS, 1);
      const pageReady = (document.readyState === "complete" && fontsReady) || elapsed >= PRELOADER_MAX_MS;
      const finishing = timeShare >= 1 && pageReady;
      // Quick at first, slower towards the hold.
      const target = finishing ? 100 : HOLD_AT * (1 - (1 - timeShare) ** 2);
      value = Math.min(target, value + Math.max((target - value) * 0.12, 0.35));
      show(Math.round(value));

      if (finishing && value >= 100) {
        if (labelRef.current) labelRef.current.textContent = preloader.ready;
        timers.push(setTimeout(leave, READY_PAUSE_MS));
        return;
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") leave();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
      root.style.overflow = previousOverflow;
    };
  }, []);

  if (state === "gone") return null;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-label={`${preloader.festival}: ${preloader.olympiad}`}
      data-state={state}
      className="preloader fixed inset-0 z-[120] overflow-hidden bg-forest-950 text-ivory-50"
    >
      <Backdrop />

      <div className="absolute inset-0 mx-auto flex w-full max-w-[calc(var(--u)*380)] flex-col items-center justify-center px-5 text-center wide:max-w-[calc(var(--u)*1100)] wide:px-8 land:max-w-[calc(var(--u)*800)] land:flex-row land:gap-10">
        {/* First half: who and what. A column of its own only on short landscape screens. */}
        <div className="contents land:flex land:min-w-0 land:flex-1 land:flex-col land:items-center">
          {/* The two school crests either side of the RGO seal, which carries the loading arc */}
          <div className="flex items-center justify-center gap-3.5 wide:gap-7">
            <Crest logo={preloader.logos.left} index={1} />
            <span className="preloader-pop relative" style={step(0)}>
              <span aria-hidden className="absolute -inset-2 rounded-full bg-gold-300/10 wide:-inset-3" />
              <span aria-hidden className="preloader-ring absolute -inset-2 wide:-inset-3" />
              <Emblem className="relative size-18 drop-shadow-[0_10px_24px_rgb(0_0_0/0.45)] wide:size-24" />
            </span>
            <Crest logo={preloader.logos.right} index={1} />
          </div>

          <p
            className="preloader-rise mt-4 font-serif text-2xl font-semibold uppercase leading-tight tracking-[0.12em] wide:mt-5 wide:text-3xl"
            style={step(2)}
          >
            {preloader.festival}
          </p>

          <Ornament className="preloader-rise mt-1.5" style={step(3)} />

          <p
            className="preloader-rise mt-1.5 text-xs font-bold uppercase leading-tight tracking-[0.15em] text-gold-300 wide:text-base wide:tracking-[0.2em]"
            style={step(3)}
          >
            {preloader.olympiad}
          </p>

          <p
            className="preloader-rise mt-3 flex items-center gap-2.5 rounded-full border border-gold-400/70 bg-gold-300/5 px-5 py-1.5 text-xs font-bold uppercase tracking-[0.24em] text-gold-300 wide:mt-4 wide:px-7 wide:py-2 wide:text-sm"
            style={step(4)}
          >
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-gold-300/70" />
              <span className="relative size-2 rounded-full bg-gold-300" />
            </span>
            {preloader.level}
          </p>

          <p
            className="preloader-rise mt-3 font-serif text-[length:calc(var(--u)*43)] font-bold uppercase leading-[0.98] tracking-tight wide:mt-4 wide:text-[length:calc(var(--u)*66)]"
            style={step(5)}
          >
            {preloader.title.map((line) => (
              <span key={line} className="block wide:inline">
                {line}{" "}
              </span>
            ))}
            <span className="mt-0.5 block text-[0.8em] text-gold-gradient">{preloader.year}</span>
          </p>

          <p
            className="preloader-rise mt-2 text-[length:calc(var(--u)*13)] font-extrabold uppercase tracking-[0.28em] wide:mt-3 wide:text-xl wide:tracking-[0.34em]"
            style={step(6)}
          >
            {preloader.strap}
          </p>
        </div>

        <span
          aria-hidden
          className="preloader-draw mt-3 h-0.5 w-56 shrink-0 bg-linear-to-r from-transparent via-gold-400 to-transparent wide:mt-4 wide:w-[calc(var(--u)*620)] land:mt-0 land:h-[calc(var(--u)*250)] land:w-px land:bg-linear-to-b"
          style={step(7)}
        />

        {/* Second half: the words, the facts and the loader */}
        <div className="contents land:flex land:min-w-0 land:flex-1 land:flex-col land:items-center">
          <p
            className="preloader-rise mt-3 font-serif text-[length:calc(var(--u)*15.5)] font-semibold italic leading-snug text-balance text-gold-300 wide:mt-4 wide:text-3xl land:mt-0"
            style={step(8)}
          >
            {preloader.tagline}
          </p>
          <p
            className="preloader-rise mt-1 text-xs leading-snug text-balance text-ivory-50/85 wide:mt-1.5 wide:text-lg"
            style={step(8)}
          >
            {preloader.caption}
          </p>

          {/* Date, occasion and venue of the level that is on now */}
          <ul className="mt-4 grid w-full gap-1.5 wide:mt-6 wide:w-auto wide:grid-cols-[auto_auto_auto] wide:gap-4">
            {preloader.facts.map((fact, index) => {
              const Icon = FACT_ICONS[fact.icon];
              return (
                <li
                  key={fact.label}
                  className="preloader-rise flex items-center gap-3 rounded-xl border border-gold-300/35 bg-ivory-50/[0.07] px-4 py-1.5 text-left wide:gap-4 wide:rounded-2xl wide:px-6 wide:py-3"
                  style={step(9 + index)}
                >
                  <Icon aria-hidden className="size-5 shrink-0 text-gold-300 wide:size-8" strokeWidth={1.75} />
                  <span className="min-w-0">
                    <span className="block text-[length:calc(var(--u)*10)] font-bold uppercase leading-tight tracking-[0.2em] text-gold-300 wide:text-xs">
                      {fact.label}
                    </span>
                    <span className="block text-sm font-bold leading-tight whitespace-nowrap wide:mt-0.5 wide:text-xl">
                      {fact.value}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>

          {/* The taxicab number; its note shows where the screen has room (tall phones, laptops) */}
          <div
            className="preloader-rise mt-3 w-full rounded-xl border border-gold-300/35 bg-forest-950/30 px-4 py-2 wide:mt-5 wide:max-w-[calc(var(--u)*860)] wide:rounded-2xl wide:px-8 wide:py-3"
            style={step(12)}
          >
            <p className="font-serif text-xl font-semibold leading-tight whitespace-nowrap wide:text-4xl">
              {preloader.identity.lead}
              <span className="text-gold-300">{preloader.identity.gold}</span>
            </p>
            <p className="mt-1 hidden text-[length:calc(var(--u)*11)] leading-snug text-pretty text-ivory-50/85 slim:block wide:mt-1.5 wide:block wide:text-base">
              <RichText parts={preloader.identityNote} />
            </p>
          </div>

          {/* Loading: spinner, percentage and a progress line */}
          <div
            className="preloader-rise mt-4 flex w-full max-w-[calc(var(--u)*280)] flex-col items-center gap-2 wide:mt-5 wide:max-w-[calc(var(--u)*380)] wide:gap-2.5"
            style={step(13)}
          >
            <p
              role="status"
              className="flex items-center gap-2.5 text-xs font-bold uppercase leading-none tracking-[0.24em] text-ivory-50/90 wide:text-sm"
            >
              <span aria-hidden className="preloader-spinner size-4 wide:size-5" />
              <span ref={labelRef}>{preloader.loading}</span>
              <span ref={percentRef} aria-hidden className="min-w-[3ch] text-left tabular-nums tracking-normal text-gold-300">
                0%
              </span>
            </p>
            <span aria-hidden className="block h-[calc(var(--u)*3)] w-full overflow-hidden rounded-full bg-ivory-50/15">
              <span className="preloader-bar block h-full rounded-full bg-linear-to-r from-gold-500 via-gold-300 to-gold-400" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** A school crest on a white disc with a gold rim. */
function Crest({ logo, index }: { logo: { file: string; alt: string }; index: number }) {
  return (
    <span
      className="preloader-pop rounded-full bg-linear-to-br from-gold-200 via-gold-400 to-gold-600 p-[calc(var(--u)*2.5)] shadow-[0_10px_24px_rgb(0_0_0/0.35)]"
      style={step(index)}
    >
      <Image
        src={publicHref(logo.file)}
        alt={logo.alt}
        width={240}
        height={240}
        priority
        className="size-14 rounded-full bg-white wide:size-18"
      />
    </span>
  );
}

/** Thin gold rules either side of a diamond. */
function Ornament({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <span aria-hidden style={style} className={`flex items-center gap-2 text-gold-400 ${className ?? ""}`}>
      <span className="h-px w-10 bg-linear-to-r from-transparent to-current wide:w-14" />
      <span className="size-1.5 rotate-45 bg-current" />
      <span className="h-px w-10 bg-linear-to-l from-transparent to-current wide:w-14" />
    </span>
  );
}

/** Forest backdrop with the poster's faint geometry and the ghosted 1729. */
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(120%_75%_at_50%_0%,#12664c_0%,#0a4a37_32%,#063528_62%,#04261c_100%)]" />
      <div className="rays absolute left-1/2 top-0 aspect-square w-[max(150vw,150vh)] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full opacity-25" />
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full text-gold-300"
        fill="none"
        stroke="currentColor"
      >
        <g strokeOpacity="0.13" strokeWidth="1.2">
          <circle cx="600" cy="820" r="700" />
          <circle cx="600" cy="820" r="560" strokeDasharray="2 10" strokeLinecap="round" />
          <path d="M600 60 L-80 900 M600 60 L1280 900" />
          <path d="M0 470 H1200" />
          <path d="M180 0 L600 760 L1020 0" />
        </g>
        <g strokeOpacity="0.1" strokeWidth="1" strokeDasharray="1.5 12" strokeLinecap="round">
          <circle cx="600" cy="-120" r="520" />
          <circle cx="600" cy="-120" r="760" />
        </g>
      </svg>
      <span className="absolute -bottom-[0.22em] -right-[0.04em] font-serif text-[length:min(46vw,58vh)] font-bold leading-none tracking-tight text-ivory-50/[0.045]">
        {preloader.watermark}
      </span>
      <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_45%,transparent_55%,rgb(4_38_28/0.55)_100%)]" />
      {/* Gold hem: the edge of the curtain as it lifts */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-linear-to-r from-gold-600 via-gold-300 to-gold-500" />
    </div>
  );
}
