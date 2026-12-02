"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { formatInr } from "@/lib/utils";

type CountUpProps = {
  to: number;
  prefix?: string;
  suffix?: string;
  /** Seconds. */
  duration?: number;
  className?: string;
};

/**
 * Counts up to `to` the first time it scrolls into view.
 * The final value is rendered up front, so it is correct without JavaScript.
 */
export function CountUp({ to, prefix = "", suffix = "", duration = 1.8, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!inView || reduceMotion || !node) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => {
        node.textContent = `${prefix}${formatInr(Math.round(value))}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, to, prefix, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatInr(to)}
      {suffix}
    </span>
  );
}
