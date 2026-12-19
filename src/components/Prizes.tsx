import { Award, Gift, ScrollText, ShieldCheck, Trophy } from "lucide-react";
import { prizes, prizeTerms } from "@/content/site";
import { PrizeTermsLink } from "./PrizeTerms";
import { CountUp } from "./ui/CountUp";
import { Reveal } from "./ui/Reveal";
import { Container, SectionHeading } from "./ui/Section";
import { Tilt } from "./ui/Tilt";

const ICONS = { gift: Gift, award: Award, scroll: ScrollText, shield: ShieldCheck } as const;

export function Prizes() {
  return (
    <section
      id="prizes"
      className="relative isolate overflow-hidden bg-forest-900 py-16 text-ivory-50 sm:py-20 lg:py-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold-400/70 to-transparent" />
      </div>

      <Container>
        <SectionHeading
          index="05"
          eyebrow={prizes.eyebrow}
          title={prizes.title}
          lead={prizes.lead}
          tone="dark"
          align="center"
          className="mb-6 lg:mb-8"
        />

        {/* Spotlight on the first prize, with the second below it */}
        <Reveal>
          <div className="relative mx-auto flex max-w-4xl flex-col items-center py-10 text-center sm:py-14">
            <div
              aria-hidden
              className="rays absolute left-1/2 top-1/2 -z-10 aspect-square w-[min(150%,52rem)] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full"
            />
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 -z-10 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/25 blur-3xl sm:size-[26rem]"
            />
            <span className="flex size-16 items-center justify-center rounded-full bg-linear-to-br from-gold-200 to-gold-500 text-forest-950 shadow-[0_14px_40px_-10px_rgb(217_180_74/0.8)] sm:size-20">
              <Trophy aria-hidden className="size-8 sm:size-10" />
            </span>
            <p className="mt-6 text-sm font-bold uppercase tracking-[0.4em] text-gold-300 sm:text-base">
              {prizes.first.label}
            </p>
            <p className="text-gold-gradient relative overflow-hidden font-serif text-[clamp(4rem,19vw,11.5rem)] font-semibold leading-[1.05] tracking-tight">
              <CountUp to={prizes.first.amount} prefix="₹" duration={2.4} />
            </p>
            <p className="mt-1 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1">
              <span className="text-sm font-bold uppercase tracking-[0.4em] text-gold-300 sm:text-base">
                {prizes.second.label}
              </span>
              <span className="text-gold-gradient font-serif text-[clamp(2.75rem,10vw,5.5rem)] font-semibold leading-[1.05] tracking-tight">
                <CountUp to={prizes.second.amount} prefix="₹" duration={2} />
              </span>
            </p>
            <p className="mt-4 rounded-full border border-gold-400/40 bg-forest-950/60 px-5 py-2 text-sm font-semibold text-ivory-50/90 backdrop-blur-sm sm:text-base">
              {prizes.note}
            </p>
          </div>
        </Reveal>

        {/* Recognition medallions on one ribbon */}
        <div className="relative mt-4">
          <span
            aria-hidden
            className="absolute inset-x-[12%] top-12 hidden h-px bg-linear-to-r from-transparent via-gold-400/60 to-transparent lg:block"
          />
          <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {prizes.recognition.map((item, index) => {
              const Icon = ICONS[item.icon];
              return (
                <li key={item.title}>
                  <Reveal delay={index * 0.09}>
                    <Tilt className="group flex items-center gap-5 rounded-3xl border border-ivory-50/10 bg-ivory-50/[0.04] p-4 lg:flex-col lg:border-0 lg:bg-transparent lg:p-0 lg:text-center">
                      <span className="relative flex size-20 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-gold-200 via-gold-400 to-gold-600 p-[3px] shadow-[0_14px_30px_-12px_rgb(217_180_74/0.7)] transition-transform duration-300 group-hover:scale-105 lg:size-24">
                        <span className="flex size-full items-center justify-center rounded-full bg-forest-900 text-gold-300">
                          <Icon aria-hidden className="size-8 lg:size-9" />
                        </span>
                      </span>
                      <span className="min-w-0">
                        <span className="block font-serif text-xl font-medium text-ivory-50 lg:mt-5 lg:text-2xl">
                          {item.title}
                        </span>
                        <span className="mt-1 block text-[0.9375rem] leading-relaxed text-ivory-50/70 lg:mx-auto lg:max-w-[15rem]">
                          {item.text}
                        </span>
                      </span>
                    </Tilt>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="mt-10 text-center lg:mt-14">
          <PrizeTermsLink className="min-h-11 px-2 text-sm text-gold-300 hover:text-gold-200 sm:text-base">
            {prizeTerms.link}
          </PrizeTermsLink>
        </p>
      </Container>
    </section>
  );
}
