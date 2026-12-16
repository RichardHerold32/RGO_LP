import { level2 } from "./rounds/level-2";
import type { ResultRound } from "./types";

/**
 * The level whose results students can check right now.
 * When the Grand Finale results are ready, add `rounds/finale.ts` (and its students file) and
 * point this at it. Set it to `null` to take the result check off the site.
 */
export const activeRound: ResultRound | null = level2;

/**
 * Every result button is a link to this address, so a result check can also be shared as
 * a link (e.g. https://…/#result). The pop-up opens whenever the address ends with it.
 */
export const RESULT_HASH = "#result";

export const resultLinkProps = { href: RESULT_HASH, "aria-haspopup": "dialog" } as const;
