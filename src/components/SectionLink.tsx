"use client";

import { useEffect } from "react";
import { linkedSection } from "@/lib/sectionLink";

/** Things a visitor does that mean they are now moving around the page themselves. */
const OWN_MOVES = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
/** The longest the page keeps the section in place while the rest of it loads, in ms. */
const HOLD_MS = 8000;

/**
 * Opens the page at the section named in its address: `/#finalists`, `/#faq`, `/#prizes` and
 * so on, for any section or block with an id. The browser's own jump happens before the page
 * has finished laying out, so it lands short. This puts the section at the top of the screen
 * once React has started, and keeps it there while fonts and pictures above it load, until
 * the visitor scrolls or taps (or HOLD_MS has passed). The welcome poster and the milestone
 * pop-up stay away on such a visit, so nothing covers the section.
 */
export function SectionLink() {
  useEffect(() => {
    const target = linkedSection();
    if (!target) return;

    const show = () => target.scrollIntoView({ block: "start", behavior: "instant" });
    show();

    // Whenever the page above grows or shrinks, put the section back in place.
    const observer = new ResizeObserver(show);
    observer.observe(document.body);

    function release() {
      observer.disconnect();
      clearTimeout(timer);
      OWN_MOVES.forEach((type) => window.removeEventListener(type, release));
    }
    const timer = setTimeout(release, HOLD_MS);
    OWN_MOVES.forEach((type) => window.addEventListener(type, release, { passive: true }));
    return release;
  }, []);

  return null;
}
