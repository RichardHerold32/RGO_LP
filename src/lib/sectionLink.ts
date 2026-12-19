/** Ids that mean "the top of the page": a link to them is an ordinary visit. */
const PAGE_START = new Set(["", "top", "main"]);

/**
 * The section the page address points at, e.g. the finalists list for `/#finalists`, or null.
 * Works for any element with an id. `#result` is not a section (it opens the result pop-up),
 * so it gives null, as do the top of the page and a `#name` that is not on the page.
 */
export function linkedSection(): HTMLElement | null {
  let id: string;
  try {
    id = decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return null;
  }
  return PAGE_START.has(id) ? null : document.getElementById(id);
}
