"use client";

import { HandCoins } from "lucide-react";
import { register, site } from "@/content/site";
import { useNow } from "@/hooks/useNow";
import { daysLeft, windowPhase } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { Emblem } from "./Logo";
import { Reveal } from "./ui/Reveal";
import { RichText } from "./ui/RichText";
import { Container, SectionHeading } from "./ui/Section";

const { fee, portal, steps } = register;

function useStatus() {
  const now = useNow();
  if (now === null) return null;
  const phase = windowPhase(now, fee.opens, fee.closes);
  if (phase === "before") return { phase, text: "Opens on 2 December" };
  if (phase === "closed") return { phase, text: portal.closed };
  const left = daysLeft(now, fee.closes.slice(0, 10));
  return { phase, text: left === 1 ? "Closes today" : `Open now · ${left} days left` };
}

export function Register() {
  const status = useStatus();

  return (
    <section
      id="register"
      className="relative isolate overflow-hidden bg-linear-to-br from-gold-300 via-gold-400 to-gold-500 py-16 text-forest-950 sm:py-20 lg:py-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-24 -top-24 size-96 rounded-full bg-gold-100/60 blur-3xl" />
        <span className="absolute -bottom-16 -left-6 font-serif text-[18rem] font-semibold leading-none text-forest-950/[0.06] sm:text-[24rem]">
          ₹
        </span>
      </div>

      <Container>
        <SectionHeading index="08" eyebrow={register.eyebrow} title={register.title} tone="gold" />

        {/* Three steps on one path */}
        <ol className="relative grid gap-8 md:grid-cols-3 md:gap-10">
          <span
            aria-hidden
            className="absolute left-7 top-7 bottom-7 border-l-2 border-dashed border-forest-900/40 md:bottom-auto md:left-7 md:right-[calc(33.333%-1.75rem)] md:border-l-0 md:border-t-2"
          />
          {steps.map((step, index) => (
            <li key={index}>
              <Reveal delay={index * 0.12} className="relative flex gap-5 md:block">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-forest-900 font-serif text-2xl font-medium text-gold-300 shadow-[0_12px_24px_-10px_rgb(4_38_28/0.7)]">
                  {index + 1}
                </span>
                <p className="pt-1 text-base leading-relaxed text-forest-950 sm:text-lg md:mt-5 md:max-w-xs md:pt-0">
                  <RichText parts={step} />
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Where the fee goes */}
        <Reveal className="mt-12 lg:mt-14">
          <div className="grid gap-7 rounded-[1.75rem] bg-ivory-50/45 p-6 ring-1 ring-forest-950/10 sm:p-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-12 lg:p-10">
            <p className="font-serif text-xl leading-snug text-forest-950 sm:text-2xl">
              {register.statement}
            </p>
            <div>
              <p className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-forest-900">
                <HandCoins aria-hidden className="size-4" />
                {register.payToLabel}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {register.payTo.map((person) => (
                  <li
                    key={person}
                    className="rounded-full bg-forest-900 px-5 py-2.5 text-base font-bold text-gold-200"
                  >
                    {person}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Boarding pass */}
        <Reveal className="mt-10 lg:mt-12">
          <div className="drop-shadow-[0_30px_40px_rgb(4_38_28/0.35)]">
            <div className="ticket-v md:ticket-h flex flex-col overflow-hidden rounded-[1.75rem] [--stub:13.5rem] md:flex-row md:[--stub:19rem]">
              {/* Stub */}
              <div className="flex h-[13.5rem] shrink-0 flex-col items-center justify-center border-b-2 border-dashed border-gold-400/60 bg-forest-900 px-6 text-center text-ivory-50 md:h-auto md:w-[19rem] md:border-b-0 md:border-r-2 md:py-10">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold-300">{fee.label}</p>
                <p className="text-gold-gradient font-serif text-7xl font-semibold leading-[1.15] lg:text-[5.5rem]">
                  {fee.amount}
                </p>
                <p className="text-sm text-ivory-50/80">{fee.note}</p>
              </div>

              {/* Body */}
              <div className="relative flex flex-1 flex-col justify-between gap-7 bg-ivory-50 p-6 sm:p-8 lg:p-10 xl:flex-row xl:items-center">
                <div className="min-w-0">
                  <p className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-gold-700">
                    <Emblem className="size-8" />
                    {site.title}
                  </p>
                  <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-[1.3fr_1fr_1fr]">
                    <div className="col-span-2 sm:col-span-1">
                      <dt className="text-[0.625rem] font-bold uppercase tracking-[0.2em] text-forest-900/60">
                        Registration window
                      </dt>
                      <dd className="mt-1 font-serif text-2xl font-medium leading-tight text-forest-950 sm:text-[1.7rem]">
                        {fee.window}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[0.625rem] font-bold uppercase tracking-[0.2em] text-forest-900/60">
                        E-hall ticket
                      </dt>
                      <dd className="mt-1 font-serif text-2xl font-medium leading-tight text-forest-950 sm:text-[1.7rem]">
                        8 December
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[0.625rem] font-bold uppercase tracking-[0.2em] text-forest-900/60">
                        Level 1
                      </dt>
                      <dd className="mt-1 font-serif text-2xl font-medium leading-tight text-forest-950 sm:text-[1.7rem]">
                        9 December
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-6 min-h-9" role="status">
                    {status && (
                      <span
                        className={cn(
                          "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold",
                          status.phase === "open" && "bg-forest-800 text-ivory-50",
                          status.phase === "before" && "bg-gold-200 text-forest-950",
                          status.phase === "closed" && "bg-forest-950/10 text-forest-900",
                        )}
                      >
                        {status.phase === "open" && (
                          <span aria-hidden className="relative flex size-2.5">
                            <span className="absolute inset-0 animate-ping rounded-full bg-gold-300" />
                            <span className="relative size-2.5 rounded-full bg-gold-300" />
                          </span>
                        )}
                        {status.text}
                      </span>
                    )}
                  </p>
                </div>

                {/* Decorative barcode */}
                <div aria-hidden className="flex shrink-0 flex-col items-start gap-2 xl:items-center">
                  <div className="h-12 w-44 bg-[repeating-linear-gradient(90deg,#04261c_0_2px,transparent_2px_5px,#04261c_5px_6px,transparent_6px_9px,#04261c_9px_12px,transparent_12px_14px)] xl:h-28 xl:w-36" />
                  <span className="font-mono text-[0.625rem] tracking-[0.3em] text-forest-900/70">
                    RGO · 2026 · 1729
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
