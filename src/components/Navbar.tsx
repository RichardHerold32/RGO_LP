"use client";

import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { footer, nav, register, registrationClosesAt } from "@/content/site";
import { useDeadlineReached } from "@/hooks/useNow";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { registerLinkProps } from "@/lib/registerLink";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

// Sections without a nav link are watched too, so no link stays lit while they are on screen.
const SPY_IDS = ["top", "instructions", "dates", ...nav.map((item) => item.id)] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(SPY_IDS);
  const registrationClosed = useDeadlineReached(registrationClosesAt);
  const registerLabel = registrationClosed ? register.portal.detailsLabel : register.portal.label;

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  // While the full-screen menu is open: Escape closes it and the page behind does not scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-linear-to-r from-gold-600 via-gold-300 to-gold-500"
      />

      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-16 focus:z-10 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:font-bold focus:text-on-brand"
        >
          Skip to content
        </a>

        <div className="mx-auto flex h-14 max-w-6xl items-center gap-1.5 rounded-full border border-line bg-surface/85 pl-2 pr-1.5 shadow-[0_14px_40px_-18px_rgb(6_53_40/0.45)] backdrop-blur-xl sm:h-16 sm:gap-2 sm:pl-3 sm:pr-2.5">
          <a href="#top" aria-label="RGO 2026 — back to top" className="mr-auto rounded-full pr-2">
            <Logo />
          </a>

          <nav aria-label="Primary" className="hidden items-center lg:flex">
            {nav.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-full px-2 py-2.5 text-[0.8125rem] font-semibold transition-colors xl:px-3.5 xl:text-sm",
                    isActive ? "text-brand" : "text-muted hover:text-ink",
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gold-500 xl:inset-x-3.5"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <ThemeToggle className="lg:ml-2" />

          <a
            {...registerLinkProps}
            className="group hidden h-11 items-center gap-1.5 rounded-full bg-brand pl-5 pr-4 text-sm font-bold whitespace-nowrap text-on-brand transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            {registerLabel}
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className="flex size-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-bg-alt lg:hidden"
          >
            <Menu aria-hidden className="size-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 92% 6%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-forest-950 text-ivory-50 lg:hidden"
          >
            <div className="relative flex items-center justify-between px-5 pt-5 sm:px-8">
              <Logo onDark />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                autoFocus
                className="flex size-11 items-center justify-center rounded-full border border-ivory-50/25 transition-colors hover:bg-ivory-50/10"
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="relative flex-1 px-5 py-8 sm:px-8">
              <ul>
                {nav.map((item, index) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + 0.05 * index, duration: 0.4 }}
                    className="border-b border-ivory-50/10"
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === item.id ? "true" : undefined}
                      className={cn(
                        "flex min-h-14 items-baseline gap-4 py-3 font-serif text-3xl font-medium tracking-tight transition-colors sm:text-4xl",
                        active === item.id ? "text-gold-300" : "text-ivory-50 hover:text-gold-300",
                      )}
                    >
                      <span aria-hidden className="w-7 font-sans text-xs font-bold tracking-widest text-gold-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="relative flex flex-wrap items-center gap-3 px-5 pb-8 sm:px-8">
              <a
                {...registerLinkProps}
                onClick={() => setOpen(false)}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-linear-to-b from-gold-300 to-gold-500 px-6 font-bold text-forest-950"
              >
                {registerLabel}
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
              <a
                href={`tel:${footer.phone}`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ivory-50/25 px-5 font-semibold"
              >
                <Phone aria-hidden className="size-4 text-gold-300" />
                {footer.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
