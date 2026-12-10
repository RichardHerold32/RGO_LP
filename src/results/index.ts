import { level1 } from "./rounds/level-1";
import type { ResultRound } from "./types";

/**
 * The level whose results students can check right now.
 * When Level 2 results are ready, add `rounds/level-2.ts` (and its students file) and point
 * this at it. Set it to `null` to take the result check off the site.
 */
export const activeRound: ResultRound | null = level1;

/**
 * Every result button is a link to this address, so a result check can also be shared as
 * a link (e.g. https://…/#result). The pop-up opens whenever the address ends with it.
 */
export const RESULT_HASH = "#result";

export const resultLinkProps = { href: RESULT_HASH, "aria-haspopup": "dialog" } as const;
