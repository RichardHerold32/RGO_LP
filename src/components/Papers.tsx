"use client";

import { BookOpen, Download, ExternalLink, Eye, FileText, LibraryBig, X, type LucideIcon } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { papers } from "@/content/site";
import { publicHref } from "@/lib/registerLink";
import { cn } from "@/lib/utils";
import { Dialog } from "./ui/Dialog";

type Kind = keyof typeof papers.kinds;
type Open = { grade: number; kind: Kind; href: string };

const KIND_ICONS: Record<Kind, LucideIcon> = { syllabus: BookOpen, mock: FileText };

const BUTTON =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition-colors";
const BUTTON_OUTLINE = "border-2 border-brand/30 text-brand hover:border-brand";
const BUTTON_FILLED = "bg-brand text-on-brand hover:bg-brand/90";

/**
 * A big enough screen with a mouse, in a browser that can show PDFs inside a page.
 * Phones and tablets open the PDF in a new tab instead, where their own viewer takes over.
 */
function canPreviewInPage() {
  return (
    "pdfViewerEnabled" in navigator &&
    navigator.pdfViewerEnabled &&
    window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches
  );
}

/**
 * The Level 2 syllabus and mock paper of one grade, each with a View and a Download button.
 * It sits under that grade's topics in the "What to prepare" section. On desktop, View opens
 * the paper in a pop-up; on phones and tablets it opens in a new tab.
 */
export function GradePapers({ grade }: { grade: number }) {
  // The paper last opened stays set while the pop-up closes, so it can animate out.
  const [paper, setPaper] = useState<Open | null>(null);
  const [viewing, setViewing] = useState(false);
  const docs = papers.grades.find((item) => item.grade === grade)?.docs ?? [];

  function onView(event: MouseEvent, doc: Open) {
    // Leave Ctrl/Cmd-click and middle-click to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    if (!canPreviewInPage()) return;
    event.preventDefault();
    setPaper(doc);
    setViewing(true);
  }

  const paperTitle = paper ? `Grade ${paper.grade} · ${papers.kinds[paper.kind].label}` : "";

  if (docs.length === 0) return null;

  return (
    <div id="papers" className="mt-6 scroll-mt-24 border-t border-line pt-6 sm:scroll-mt-28">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gold-400 text-forest-950">
          <LibraryBig aria-hidden className="size-5" />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{papers.eyebrow}</p>
          <h4 className="font-serif text-xl font-medium leading-tight text-ink sm:text-2xl">
            {papers.title} · Grade {grade}
          </h4>
          <p className="mt-1 text-sm leading-relaxed text-muted">{papers.lead}</p>
        </div>
      </div>

      <ul className="mt-5 grid gap-3 md:grid-cols-2">
        {docs.map((doc) => {
          const kind = papers.kinds[doc.kind];
          const Icon = KIND_ICONS[doc.kind];
          const href = publicHref(doc.file);
          const name = `${kind.label}, Grade ${grade}`;
          return (
            <li key={doc.kind} className="rounded-2xl border border-line bg-bg-alt/50 p-4 sm:p-5">
              <p className="flex items-start gap-3">
                <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
                <span className="min-w-0">
                  <span className="block font-semibold leading-snug text-ink">{kind.label}</span>
                  <span className="mt-0.5 block text-sm text-muted">{kind.note} · PDF</span>
                </span>
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${papers.view}: ${name}`}
                  onClick={(event) => onView(event, { grade, kind: doc.kind, href })}
                  className={cn(BUTTON, BUTTON_OUTLINE, "bg-surface")}
                >
                  <Eye aria-hidden className="size-4" />
                  {papers.view}
                </a>
                <a href={href} download aria-label={`${papers.download}: ${name}`} className={cn(BUTTON, BUTTON_FILLED)}>
                  <Download aria-hidden className="size-4" />
                  {papers.download}
                </a>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Desktop: the paper opens in a pop-up, with Download and "new tab" close at hand.
          It is attached to the page itself: inside this section it would sit under the navbar. */}
      {paper &&
        createPortal(
          <Dialog
            open={viewing}
            onClose={() => setViewing(false)}
            labelledBy="paper-viewer-title"
            className="flex h-[calc(100svh-3rem)] max-h-[64rem] max-w-5xl flex-col overflow-hidden rounded-3xl bg-surface shadow-[0_40px_90px_-30px_rgb(0_0_0/0.8)]"
          >
            <div className="flex items-center gap-2 border-b border-line py-3 pl-6 pr-3">
              <h2 id="paper-viewer-title" className="mr-auto truncate font-serif text-xl font-medium text-ink">
                {paperTitle}
              </h2>
              <a href={paper.href} download className={cn(BUTTON, BUTTON_FILLED)}>
                <Download aria-hidden className="size-4" />
                {papers.download}
              </a>
              <a href={paper.href} target="_blank" rel="noopener" className={cn(BUTTON, BUTTON_OUTLINE)}>
                <ExternalLink aria-hidden className="size-4" />
                {papers.openInNewTab}
              </a>
              <button
                type="button"
                onClick={() => setViewing(false)}
                aria-label="Close"
                className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-bg-alt"
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>
            <iframe src={paper.href} title={paperTitle} className="min-h-0 w-full flex-1 bg-bg-alt" />
          </Dialog>,
          document.body,
        )}
    </div>
  );
}
