"use client";

import { X } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { prizeTerms } from "@/content/site";
import { cn } from "@/lib/utils";
import { Dialog } from "./ui/Dialog";

/** Underlined text that opens the prize money terms and conditions in a pop-up. */
export function PrizeTermsLink({ children, className }: { children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  // The pop-up is added to the page on the first click, then stays so that it can animate out.
  const [mounted, setMounted] = useState(false);
  const titleId = useId();
  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          setMounted(true);
          setOpen(true);
        }}
        className={cn("cursor-pointer text-left font-bold underline underline-offset-4 transition-colors", className)}
      >
        {children}
      </button>

      {/* On the body, because sections make their own layer below the navbar */}
      {mounted &&
        createPortal(
          <Dialog
            open={open}
            onClose={close}
            labelledBy={titleId}
            className="max-w-2xl rounded-[2rem] bg-linear-to-br from-gold-300 via-gold-500 to-gold-300 p-[3px] shadow-[0_40px_90px_-30px_rgb(0_0_0/0.8)]"
          >
            <div className="relative rounded-[calc(2rem-3px)] bg-surface px-5 pb-7 pt-8 text-left text-ink sm:px-9 sm:pb-9 sm:pt-10">
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-bg-alt sm:right-4 sm:top-4"
              >
                <X aria-hidden className="size-5" />
              </button>
              <p className="pr-12 text-xs font-bold uppercase tracking-[0.22em] text-accent">{prizeTerms.eyebrow}</p>
              <h2 id={titleId} className="mt-2 pr-8 font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                {prizeTerms.title}
              </h2>
              <ol className="mt-5 space-y-3 border-t border-line pt-5">
                {prizeTerms.items.map((item, index) => (
                  <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed sm:text-base">
                    <span aria-hidden className="w-5 shrink-0 font-serif italic text-accent">
                      {index + 1}.
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
              <button
                type="button"
                onClick={close}
                className="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand px-8 text-sm font-bold text-on-brand transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                {prizeTerms.close}
              </button>
            </div>
          </Dialog>,
          document.body,
        )}
    </>
  );
}
