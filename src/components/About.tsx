"use client";

import { BookOpen, Scale, School, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { about, hero } from "@/content/site";
import { cn } from "@/lib/utils";
import { CountUp } from "./ui/CountUp";
import { Reveal } from "./ui/Reveal";
import { Container, SectionHeading } from "./ui/Section";

const ICONS = { scale: Scale, school: School, book: BookOpen, shield: ShieldCheck } as const;

export function About() {
  const [active, setActive] = useState(0);

  return (
    <section id="about" className="bg-bg py-16 sm:py-20 lg:py-28">
      <Container>
        {/* Title and introduction side by side */}
        <div className="grid gap-x-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-end">
          <SectionHeading index="02" eyebrow={about.eyebrow} title={about.title} className="mb-6 lg:mb-0" />
          <Reveal delay={0.1}>
            <p className="text-base leading-relaxed text-pretty text-muted sm:text-lg">{about.lead}</p>
          </Reveal>
        </div>

        {/* Key numbers */}
        <Reveal className="mt-12 lg:mt-16">
          <dl className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
            {about.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={cn(
                  "px-2 py-6 text-center sm:px-6 sm:py-8",
                  index % 2 === 1 && "border-l border-line",
                  index >= 2 && "max-lg:border-t max-lg:border-line",
                  index === 2 && "lg:border-l lg:border-line",
                )}
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <CountUp
                    to={stat.value}
                    className="block font-serif text-[clamp(3rem,8vw,5rem)] font-medium leading-none text-brand"
                  />
                  <span aria-hidden className="mx-auto mt-3 block max-w-[13rem] text-sm leading-snug text-muted">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Pull-quote */}
        <Reveal className="mt-12 lg:mt-16">
          <figure className="relative isolate overflow-hidden rounded-[2.5rem] bg-forest-900 px-6 py-12 text-center text-ivory-50 sm:px-12 sm:py-16 lg:py-20">
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute left-1/2 top-0 size-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/20 blur-3xl" />
              <span className="absolute bottom-4 right-6 font-serif text-sm italic text-gold-300/40 sm:text-base">
                {hero.formulas[1]}
              </span>
              <span className="absolute left-6 top-5 font-serif text-sm italic text-gold-300/40 sm:text-base">
                {hero.formulas[2]}
              </span>
            </div>
            <span aria-hidden className="text-gold-gradient block font-serif text-8xl leading-[0.6] sm:text-9xl">
              “
            </span>
            <blockquote className="mx-auto mt-2 max-w-4xl font-serif text-[clamp(1.6rem,4.4vw,3.25rem)] font-normal italic leading-[1.15] text-balance">
              {about.quote}
            </blockquote>
            <figcaption className="mt-7 flex items-center justify-center gap-3 text-sm font-semibold text-gold-300 sm:text-base">
              <span aria-hidden className="h-px w-8 bg-gold-400" />
              {about.cite}
              <span aria-hidden className="h-px w-8 bg-gold-400" />
            </figcaption>
          </figure>
        </Reveal>

        {/* Why take part: on wide screens the panel under the pointer opens up */}
        <Reveal className="mt-12 lg:mt-16">
          <ul className="flex flex-col gap-3 lg:h-[19rem] lg:flex-row">
            {about.why.map((item, index) => {
              const Icon = ICONS[item.icon];
              const isActive = index === active;
              return (
                <motion.li
                  key={item.title}
                  animate={{ flexGrow: isActive ? 2.6 : 1 }}
                  transition={{ type: "spring", stiffness: 220, damping: 28 }}
                  className="flex min-w-0 lg:basis-0"
                >
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    className={cn(
                      "relative flex w-full flex-col overflow-hidden rounded-3xl border p-6 text-left transition-colors duration-500 lg:p-7",
                      isActive
                        ? "border-brand bg-brand text-on-brand"
                        : "border-line bg-surface text-ink hover:border-gold-500",
                    )}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "flex size-12 shrink-0 items-center justify-center rounded-full transition-colors duration-500",
                          isActive ? "bg-gold-400 text-forest-950 dark:bg-forest-950 dark:text-gold-300" : "bg-bg-alt text-brand",
                        )}
                      >
                        <Icon aria-hidden className="size-6" />
                      </span>
                      <span
                        aria-hidden
                        className={cn(
                          "font-serif text-3xl italic transition-colors duration-500",
                          isActive ? "text-on-brand/40" : "text-line",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <span className="mt-5 block font-serif text-2xl font-medium leading-tight lg:mt-auto">
                      {item.title}
                    </span>
                    <span
                      className={cn(
                        "mt-2 block text-[0.9375rem] leading-relaxed lg:max-w-md",
                        isActive ? "text-on-brand/85" : "text-muted lg:hidden",
                      )}
                    >
                      {item.text}
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
