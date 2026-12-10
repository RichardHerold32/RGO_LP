"use client";

import { ArrowRight, ArrowUpRight, FileText, ListChecks, Trophy } from "lucide-react";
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
import { calendar, hero, register, registrationClosesAt } from "@/content/site";
import { useDeadlineReached } from "@/hooks/useNow";
import { publicHref, registerLinkProps } from "@/lib/registerLink";
import { activeRound, resultLinkProps } from "@/results";
import { formatInr } from "@/lib/utils";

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

const TICKER = [
  ...calendar.events.map((event) => `${event.tag} · ${event.date}`),
  `${calendar.prize.tag} · ₹${formatInr(calendar.prize.amount)}`,
  `${hero.eligibility.value} · ${hero.eligibility.board}`,
];

/**
 * The hero fills exactly one screen: the text blocks keep their size and the portrait takes
 * whatever height is left (it measures its own box with container units, which need the
 * section to have a fixed height). Very short screens get a minimum height and scroll.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const registrationClosed = useDeadlineReached(registrationClosesAt);
  // Once registration has closed, the main button opens the result check (if one is live).
  const result = registrationClosed ? activeRound : null;
  const documents = result?.documents ?? [];
  const note = registrationClosed ? result?.heroNote : hero.ctaNote;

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
      className="relative isolate flex h-svh min-h-[36rem] flex-col overflow-hidden bg-bg sm:min-h-[47rem] lg:min-h-[36rem]"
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

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pb-3 pt-[5.25rem] sm:px-8 sm:pb-5 sm:pt-24 lg:px-10 lg:pt-[5.75rem]">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex shrink-0 items-center justify-center gap-3 text-center text-[0.625rem] font-bold uppercase tracking-[0.22em] whitespace-nowrap text-muted sm:gap-5 sm:text-xs sm:tracking-[0.3em]"
        >
          <span aria-hidden className="hidden h-px w-12 bg-gold-500 sm:block" />
          {hero.org}
          <span aria-hidden className="hidden h-px w-12 bg-gold-500 sm:block" />
        </motion.p>

        {/* Wordmark: sized by the narrower of the screen's width and height */}
        <motion.div style={{ y: wordmarkY }} className="relative mt-1.5 shrink-0 sm:mt-2">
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

        <div className="mt-1 flex flex-1 flex-col lg:mt-2 lg:grid lg:grid-cols-[minmax(0,1fr)_min(20rem,36svh)_minmax(0,1fr)] lg:grid-rows-[1fr] lg:items-center lg:gap-8 xl:grid-cols-[minmax(0,1fr)_min(28rem,46svh)_minmax(0,1fr)] xl:gap-12">
          {/* Portrait on a gold disc, circled by the formulas. It takes the height left over. */}
          <motion.div
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ x: portraitX, y: portraitY }}
            className="flex w-full flex-1 flex-col lg:order-2 lg:self-stretch"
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

          {/* Left rail: what it is, and how to join */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="mt-2 shrink-0 text-center sm:mt-4 lg:order-1 lg:mt-0 lg:text-left"
          >
            <motion.p
              variants={rise}
              className="mx-auto max-w-sm border-gold-500 font-serif text-[1.0625rem] italic max-sm:px-5 leading-snug text-balance text-ink sm:max-w-md sm:text-2xl lg:mx-0 lg:border-l-[3px] lg:pl-4 lg:text-xl xl:text-2xl"
            >
              {hero.tag}
            </motion.p>
            <motion.p
              variants={rise}
              className="mt-2 hidden text-sm text-muted tall:block sm:mt-3 sm:text-base"
            >
              {hero.partOfPrefix} <strong className="font-bold text-ink">{hero.partOf}</strong>
            </motion.p>

            <motion.div
              variants={rise}
              className="mt-3 flex flex-wrap items-center justify-center gap-2.5 sm:mt-5 sm:gap-3 lg:justify-start"
            >
              <a
                {...(result ? resultLinkProps : registerLinkProps)}
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-brand py-2 pl-5 pr-2 text-center text-[0.9375rem] font-bold whitespace-nowrap text-on-brand shadow-[0_16px_36px_-14px_rgb(6_53_40/0.7)] transition-transform hover:-translate-y-0.5 max-[359px]:pr-5 sm:min-h-14 sm:pl-7 sm:pr-2.5 sm:text-base lg:min-h-12 lg:pl-5 lg:pr-2 xl:min-h-14 xl:pl-7 xl:pr-2.5"
              >
                {result ? (
                  <>
                    {/* The full label on tablets, where the row has room; the short one elsewhere */}
                    <span className="sm:max-lg:hidden">{result.button.short}</span>
                    <span className="hidden sm:max-lg:inline">{result.button.label}</span>
                  </>
                ) : (
                  <span>{registrationClosed ? register.portal.detailsLabel : register.portal.label}</span>
                )}
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold-400 text-forest-950 transition-transform group-hover:translate-x-0.5 max-[359px]:hidden sm:size-9 lg:size-8 xl:size-9 dark:bg-forest-950 dark:text-gold-300">
                  <ArrowRight aria-hidden className="size-4" />
                </span>
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-brand/30 px-4 text-sm font-bold whitespace-nowrap text-brand transition-colors hover:border-brand sm:min-h-14 sm:px-6 sm:text-[0.9375rem] lg:min-h-12 lg:px-4 lg:text-sm xl:min-h-14 xl:px-6 xl:text-[0.9375rem]"
              >
                {hero.secondaryCta.label}
              </a>
            </motion.div>
            {note && (
              <motion.p
                variants={rise}
                className="mt-2 hidden text-xs text-muted tall:block sm:mt-3 sm:text-sm"
              >
                {note}
              </motion.p>
            )}
          </motion.div>

          {documents.length > 0 && (
            <>
              {/* Phones and tablets: the results PDFs side by side in one slim card */}
              <motion.ul
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.6 }}
                aria-label="Level 1 results (PDF)"
                className="mx-auto mt-3 grid w-full max-w-md shrink-0 grid-cols-2 divide-x divide-line overflow-hidden rounded-2xl border border-line bg-surface/80 shadow-card backdrop-blur-sm sm:mt-5 sm:max-w-xl lg:hidden"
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
                            View PDF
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
              </motion.ul>

              {/* Wide screens, right rail: the results PDFs */}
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
                  <p className="flex items-center justify-center gap-2 bg-brand px-4 py-2.5 text-xs font-bold uppercase tracking-[0.26em] text-on-brand">
                    <FileText aria-hidden className="size-4" />
                    Level 1 results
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
                            className="group flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-bg-alt xl:py-4"
                          >
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-bg-alt text-brand transition-colors group-hover:bg-brand group-hover:text-on-brand">
                              <Icon aria-hidden className="size-5" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-serif text-[1.0625rem] font-medium leading-tight text-ink xl:text-xl">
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
                </motion.div>
              </motion.div>
            </>
          )}
        </div>
      </div>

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
