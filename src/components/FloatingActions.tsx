"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { register, registrationClosesAt } from "@/content/site";
import { useDeadlineReached } from "@/hooks/useNow";
import { registerLinkProps } from "@/lib/registerLink";

/**
 * Controls pinned to the edge of the screen.
 * - Register: a strip on the middle of the right edge, phones only (wider screens have it
 *   in the nav bar) and always visible.
 * - Back to top: appears in the bottom-right corner after scrolling; its gold ring shows
 *   how far down the page you are.
 */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const registrationClosed = useDeadlineReached(registrationClosesAt);
  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (value) => setShowTop(value > 700));

  return (
    <>
      <div className="pointer-events-none fixed inset-y-0 right-0 z-40 flex items-center sm:hidden">
        <motion.a
          {...registerLinkProps}
          initial={{ x: 48 }}
          animate={{ x: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 28, delay: 0.6 }}
          className="pointer-events-auto flex w-9 items-center justify-center rounded-l-2xl bg-linear-to-b from-gold-300 to-gold-500 py-4 text-forest-950 shadow-[-8px_10px_26px_-8px_rgb(0_0_0/0.55)] ring-1 ring-forest-950/25"
        >
          {/* Reads bottom to top, like the spine of a book */}
          <span className="flex rotate-180 items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] [writing-mode:vertical-rl]">
            {registrationClosed ? register.portal.detailsLabel : register.portal.label}
            <ArrowUpRight aria-hidden className="size-4 rotate-90" strokeWidth={2.5} />
          </span>
        </motion.a>
      </div>

      <AnimatePresence>
        {showTop && (
          <motion.a
            href="#top"
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            whileHover={{ y: -4 }}
            className="fixed bottom-5 right-5 z-40 flex size-13 items-center justify-center rounded-full bg-forest-900 text-gold-300 shadow-[0_12px_30px_-8px_rgb(0_0_0/0.5)] sm:bottom-7 sm:right-7"
          >
            <svg aria-hidden viewBox="0 0 52 52" className="absolute inset-0 size-full -rotate-90">
              <circle cx="26" cy="26" r="24" fill="none" strokeWidth="2.5" className="stroke-ivory-50/15" />
              <motion.circle
                cx="26"
                cy="26"
                r="24"
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="stroke-gold-400"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
            <ArrowUp aria-hidden className="size-5" strokeWidth={2.5} />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
