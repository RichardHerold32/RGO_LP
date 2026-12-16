"use client";

import { ArrowRight, ChevronDown, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { faq, prizeTerms } from "@/content/site";
import { cn } from "@/lib/utils";
import { PrizeTermsLink } from "./PrizeTerms";
import { Reveal } from "./ui/Reveal";
import { Container, SectionHeading } from "./ui/Section";

const ITEMS = faq.items.map((item, index) => ({
  ...item,
  id: `faq-${index + 1}`,
  numeral: String(index + 1).padStart(2, "0"),
}));

/** The answer text; the name of the prize terms, where it appears, opens them. */
function Answer({ text, linkClassName }: { text: string; linkClassName: string }) {
  const [before, after] = text.split(prizeTerms.faqLink);
  if (after === undefined) return text;
  return (
    <>
      {before}
      <PrizeTermsLink className={linkClassName}>{prizeTerms.faqLink}</PrizeTermsLink>
      {after}
    </>
  );
}

export function Faq() {
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(ITEMS[0].id);

  const needle = query.trim().toLowerCase();
  const visible = needle
    ? ITEMS.filter((item) => `${item.q} ${item.a}`.toLowerCase().includes(needle))
    : ITEMS;

  // While searching, fall back to the first match if the open question is filtered out.
  const current =
    openId === null ? null : (visible.find((item) => item.id === openId) ?? visible[0] ?? null);

  return (
    <section id="faq" className="bg-bg py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="grid gap-x-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          {/* Questions */}
          <div>
            <SectionHeading
              index="09"
              eyebrow={faq.eyebrow}
              title={faq.title}
              lead={faq.lead}
              className="mb-8 lg:mb-10"
            />

            <Reveal>
              <div className="relative">
                <Search
                  aria-hidden
                  className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search the questions"
                  aria-label="Search the questions"
                  className="h-14 w-full rounded-full border border-line bg-surface pl-13 pr-13 text-base font-medium text-ink transition-colors placeholder:text-muted focus:border-gold-500 [&::-webkit-search-cancel-button]:hidden"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-bg-alt hover:text-ink"
                  >
                    <X aria-hidden className="size-5" />
                  </button>
                )}
              </div>
              <p role="status" className="mt-2 min-h-5 px-5 text-sm text-muted">
                {needle &&
                  (visible.length === 0
                    ? "No questions match. Try a different word."
                    : `Showing ${visible.length} of ${ITEMS.length} questions`)}
              </p>

              <ul className="mt-3 border-t border-line">
                {ITEMS.map((item) => {
                  const open = current?.id === item.id;
                  return (
                    <li key={item.id} hidden={!visible.includes(item)} className="border-b border-line">
                      <h3>
                        <button
                          type="button"
                          id={`${item.id}-button`}
                          aria-expanded={open}
                          aria-controls={`${item.id}-panel`}
                          onClick={() => setOpenId(open ? null : item.id)}
                          className={cn(
                            "group flex min-h-14 w-full items-center gap-4 py-3.5 text-left text-base font-bold transition-colors",
                            open ? "text-brand" : "text-ink hover:text-brand",
                          )}
                        >
                          <span
                            aria-hidden
                            className={cn(
                              "w-7 shrink-0 font-serif text-lg font-normal italic transition-colors",
                              open ? "text-accent" : "text-muted",
                            )}
                          >
                            {item.numeral}
                          </span>
                          <span className="flex-1">{item.q}</span>
                          <ChevronDown
                            aria-hidden
                            className={cn(
                              "size-5 shrink-0 text-accent transition-transform duration-300 lg:hidden",
                              open && "rotate-180",
                            )}
                          />
                          <ArrowRight
                            aria-hidden
                            className={cn(
                              "hidden size-5 shrink-0 text-accent transition-[transform,opacity] duration-300 lg:block",
                              open ? "opacity-100" : "-translate-x-2 opacity-0 group-hover:opacity-60",
                            )}
                          />
                        </button>
                      </h3>
                      {/* Inline answer: phones and tablets only */}
                      <motion.div
                        id={`${item.id}-panel`}
                        role="region"
                        aria-labelledby={`${item.id}-button`}
                        inert={!open}
                        initial={false}
                        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden lg:hidden"
                      >
                        <p className="pb-5 pl-11 pr-2 leading-relaxed text-muted">
                          <Answer text={item.a} linkClassName="text-brand decoration-gold-500" />
                        </p>
                      </motion.div>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>

          {/* Answer pane: wide screens only */}
          <div aria-live="polite" className="hidden lg:block">
            <div className="sticky top-28 flex min-h-[26rem] flex-col overflow-hidden rounded-[2rem] bg-forest-900 p-10 text-ivory-50 shadow-card xl:p-12">
              <AnimatePresence mode="wait" initial={false}>
                {current ? (
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="relative flex flex-1 flex-col"
                  >
                    <span className="text-gold-gradient font-serif text-8xl font-medium italic leading-none">
                      {current.numeral}
                    </span>
                    <p className="mt-6 font-serif text-3xl font-medium leading-tight text-balance xl:text-4xl">
                      {current.q}
                    </p>
                    <span className="my-6 h-px w-16 bg-gold-400" />
                    <p className="text-lg leading-relaxed text-ivory-50/85">
                      <Answer text={current.a} linkClassName="text-gold-300 hover:text-gold-200" />
                    </p>
                  </motion.div>
                ) : (
                  <motion.p
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative m-auto max-w-xs text-center font-serif text-2xl italic text-ivory-50/70"
                  >
                    Choose a question to see its answer.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
