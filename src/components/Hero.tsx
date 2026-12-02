"use client";

import { ArrowRight, GraduationCap } from "lucide-react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import portrait from "@/assets/ramanujan.jpg";
import { calendar, hero } from "@/content/site";
import { formatInr } from "@/lib/utils";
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

const TICKER = [
  ...calendar.events.map((event) => `${event.tag} · ${event.date}`),
  `${calendar.prize.tag} · ₹${formatInr(calendar.prize.amount)}`,
  `${hero.eligibility.value} · ${hero.eligibility.board}`,
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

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
      className="relative isolate overflow-hidden bg-bg"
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
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pb-14 pt-28 sm:px-8 sm:pt-32 lg:px-10 lg:pb-20 lg:pt-36">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center gap-3 text-center text-[0.6875rem] font-bold uppercase tracking-[0.3em] text-muted sm:gap-5 sm:text-xs"
        >
          <span aria-hidden className="hidden h-px w-12 bg-gold-500 sm:block" />
          {hero.org}
          <span aria-hidden className="hidden h-px w-12 bg-gold-500 sm:block" />
        </motion.p>

        {/* Wordmark */}
        <motion.div style={{ y: wordmarkY }} className="relative mt-3 sm:mt-4">
          <motion.h1
            initial={{ opacity: 0, y: 40, letterSpacing: "0.12em" }}
            animate={{ opacity: 1, y: 0, letterSpacing: "-0.01em" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-center font-serif text-[clamp(2.5rem,13.6vw,11.25rem)] font-semibold uppercase leading-[0.9] whitespace-nowrap text-brand"
          >
            {hero.title}
          </motion.h1>
          <motion.svg
            aria-hidden
            viewBox="0 0 600 40"
            preserveAspectRatio="none"
            className="mx-auto -mt-1 h-5 w-[62%] sm:h-8"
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

        <div className="mt-8 grid items-center gap-10 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,19rem)_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,24rem)_minmax(0,1fr)] xl:gap-12">
          {/* Portrait on a gold disc, circled by the formulas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ x: portraitX, y: portraitY }}
            className="mx-auto w-full max-w-md lg:order-2"
          >
            <div className="relative mx-auto aspect-square w-[min(70vw,19rem)] sm:w-80 lg:w-full">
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
                  sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 70vw"
                  className="size-full scale-110 object-cover object-[50%_20%] mix-blend-multiply"
                />
              </div>
            </div>
            <div className="mt-9 text-center">
              <p className="font-serif text-xl font-medium tracking-wide text-ink sm:text-2xl">
                {hero.portrait.name}
              </p>
              <p className="mx-auto mt-1.5 flex max-w-xs items-center justify-center gap-3 text-xs font-medium text-balance text-muted sm:text-sm">
                {hero.portrait.caption}
              </p>
            </div>
          </motion.div>

          {/* Left rail: what it is, and how to join */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="text-center lg:order-1 lg:text-left"
          >
            <motion.p
              variants={rise}
              className="text-sm font-bold uppercase tracking-[0.34em] text-ink sm:text-base"
            >
              {hero.subtitle[0]}
            </motion.p>
            <motion.p
              variants={rise}
              className="mt-1 font-serif text-[clamp(2.4rem,6vw,3.5rem)] font-semibold leading-none whitespace-nowrap text-accent lg:text-5xl xl:text-[3.5rem]"
            >
              {hero.subtitle[1]}
            </motion.p>
            <motion.p
              variants={rise}
              className="mx-auto mt-5 max-w-sm border-gold-500 font-serif text-xl italic leading-snug text-ink max-lg:border-t max-lg:pt-4 sm:text-2xl lg:mx-0 lg:border-l-[3px] lg:pl-4 lg:text-xl xl:text-2xl"
            >
              {hero.tag}
            </motion.p>
            <motion.p variants={rise} className="mt-4 text-sm text-muted sm:text-base">
              {hero.partOfPrefix} <strong className="font-bold text-ink">{hero.partOf}</strong>
            </motion.p>

            <motion.div
              variants={rise}
              className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:flex-col lg:items-start xl:flex-row xl:justify-start"
            >
              <a
                href={hero.primaryCta.href}
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-brand py-2.5 pl-6 pr-2.5 text-center text-sm font-bold text-on-brand shadow-[0_16px_36px_-14px_rgb(6_53_40/0.7)] transition-transform hover:-translate-y-0.5 sm:text-[0.9375rem]"
              >
                <span className="text-balance">{hero.primaryCta.label}</span>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold-400 text-forest-950 transition-transform group-hover:translate-x-0.5 dark:bg-forest-950 dark:text-gold-300">
                  <ArrowRight aria-hidden className="size-4" />
                </span>
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex min-h-14 items-center justify-center rounded-full border-2 border-brand/30 px-6 text-sm font-bold text-brand transition-colors hover:border-brand sm:text-[0.9375rem]"
              >
                {hero.secondaryCta.label}
              </a>
            </motion.div>
            <motion.p variants={rise} className="mt-3 text-xs text-muted sm:text-sm">
              {hero.ctaNote}
            </motion.p>
          </motion.div>

          {/* Right rail: who can enter, and how long is left */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex flex-col items-center gap-8 lg:order-3 lg:items-end"
          >
            <motion.div
              variants={rise}
              className="w-full max-w-xs overflow-hidden rounded-3xl border border-line bg-surface/80 text-center shadow-card backdrop-blur-sm"
            >
              <p className="flex items-center justify-center gap-2 bg-brand px-4 py-2.5 text-xs font-bold uppercase tracking-[0.26em] text-on-brand">
                <GraduationCap aria-hidden className="size-4" />
                {hero.eligibility.label}
              </p>
              <div className="flex items-center justify-center gap-2.5 px-3 py-5">
                <span className="font-serif text-[1.75rem] font-medium leading-none whitespace-nowrap text-ink sm:text-3xl lg:text-2xl xl:text-3xl">
                  {hero.eligibility.value}
                </span>
                <span className="rounded-full bg-gold-300 px-2.5 py-1 text-xs font-extrabold text-forest-950">
                  {hero.eligibility.board}
                </span>
              </div>
            </motion.div>

            <motion.div variants={rise} className="flex w-full max-w-xs justify-center">
              <Countdown />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Ticker repeating the key facts shown elsewhere on the page (decorative) */}
      <div
        aria-hidden
        className="relative overflow-hidden border-y border-gold-500/50 bg-forest-900 py-3.5 text-ivory-50"
      >
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0">
              {[...TICKER, ...TICKER, ...TICKER].map((item, index) => (
                <li
                  key={index}
                  className="flex items-center gap-6 pr-6 text-sm font-semibold uppercase tracking-[0.16em] whitespace-nowrap"
                >
                  {item}
                  <span className="text-gold-400">
                    ✦
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
