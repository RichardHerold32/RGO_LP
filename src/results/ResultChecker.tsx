"use client";

import { ArrowRight, Award, CalendarDays, Loader2, RotateCcw, SearchX, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent, type RefObject } from "react";
import { Emblem } from "@/components/Logo";
import { Dialog } from "@/components/ui/Dialog";
import { cn } from "@/lib/utils";
import { RESULT_HASH, activeRound } from "./index";
import { checkResult, normaliseRegNo, type Outcome } from "./lookup";
import type { ResultRound, Student } from "./types";

// The pop-up is open while the address ends with #result.
function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}
const hashIsResult = () => window.location.hash === RESULT_HASH;

// True when a button on this page added #result to the history, so closing can step back
// instead of leaving an extra history entry behind. False when the page was opened with it.
let openedByButton = false;

function closeResult() {
  if (!hashIsResult()) return;
  if (openedByButton) {
    openedByButton = false;
    window.history.back();
    return;
  }
  const { pathname, search } = window.location;
  window.history.replaceState(window.history.state, "", pathname + search);
  window.dispatchEvent(new Event("hashchange"));
}

async function celebrate() {
  const { default: confetti } = await import("canvas-confetti");
  const colors = ["#d9b44a", "#f3e3b3", "#177457", "#7fd9b0", "#fbf8f1"];
  const shared = { particleCount: 80, spread: 75, colors, zIndex: 100, disableForReducedMotion: true };
  confetti({ ...shared, origin: { x: 0.15, y: 0.75 }, angle: 60 });
  confetti({ ...shared, origin: { x: 0.85, y: 0.75 }, angle: 120 });
}

/**
 * The result check: a pop-up form that takes a registration (hall ticket) number and says
 * whether that student qualified for the next level. Mounted once on the page; every
 * "Check result" button is a link to #result, which opens it.
 */
export function ResultChecker() {
  const open = useSyncExternalStore(subscribeHash, hashIsResult, () => false);
  const fieldRef = useRef<HTMLInputElement>(null);

  // Remember whether #result came from a click on this page (see `openedByButton`).
  useEffect(() => {
    const onHashChange = () => {
      if (hashIsResult()) openedByButton = true;
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  if (!activeRound) return null;

  return (
    <Dialog
      open={open}
      onClose={closeResult}
      labelledBy="result-title"
      describedBy="result-lead"
      initialFocus={fieldRef}
      className="max-w-md rounded-[2rem] bg-linear-to-br from-gold-300 via-gold-500 to-gold-300 p-[3px] shadow-[0_40px_90px_-30px_rgb(0_0_0/0.8)] sm:max-w-lg"
    >
      {/* Rendered only while open, so every visit to the form starts empty. */}
      <ResultPanel round={activeRound} fieldRef={fieldRef} />
    </Dialog>
  );
}

type Status = { kind: "idle" } | { kind: "checking" } | { kind: "error"; message: string } | Outcome;

function ResultPanel({ round, fieldRef }: { round: ResultRound; fieldRef: RefObject<HTMLInputElement | null> }) {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const resultRef = useRef<HTMLDivElement>(null);
  const ids = { hint: useId(), error: useId() };

  const showingResult =
    status.kind === "qualified" || status.kind === "not-qualified" || status.kind === "not-found";

  // When a result appears, move focus to it so screen readers announce it.
  useEffect(() => {
    if (showingResult) resultRef.current?.focus({ preventScroll: true });
  }, [showingResult]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const regNo = normaliseRegNo(value);
    if (!regNo) {
      setStatus({ kind: "error", message: "Please enter a valid registration number, for example RGO-0123." });
      fieldRef.current?.focus();
      return;
    }
    setStatus({ kind: "checking" });
    try {
      const outcome = await checkResult(round, regNo);
      setStatus(outcome);
      if (outcome.kind === "qualified") void celebrate();
    } catch {
      setStatus({
        kind: "error",
        message: "The results could not be loaded. Please check your internet connection and try again.",
      });
    }
  }

  function checkAnother() {
    setValue("");
    setStatus({ kind: "idle" });
    // Wait for the form to be back on screen before focusing the field.
    requestAnimationFrame(() => fieldRef.current?.focus());
  }

  return (
    <div className="relative isolate overflow-hidden rounded-[calc(2rem-3px)] bg-surface px-5 pb-7 pt-8 text-ink sm:px-9 sm:pb-9 sm:pt-10">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-24 -top-24 size-64 rounded-full bg-gold-300/30 blur-3xl dark:bg-gold-500/15" />
        <span className="absolute -bottom-10 -left-3 font-serif text-[11rem] italic leading-none text-gold-500/10">
          ∑
        </span>
      </div>

      <button
        type="button"
        onClick={closeResult}
        aria-label="Close"
        className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-bg-alt sm:right-4 sm:top-4"
      >
        <X aria-hidden className="size-5" />
      </button>

      <p className="flex items-center gap-2.5 pr-12 text-[0.625rem] font-bold uppercase tracking-[0.22em] text-accent sm:text-xs">
        <Emblem className="size-8" />
        RGO 2026 · Results
      </p>
      <h2 id="result-title" className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
        {round.title}
      </h2>

      {!showingResult ? (
        <>
          <p id="result-lead" className="mt-3 text-[0.9375rem] leading-relaxed text-muted sm:text-base">
            {round.lead}
          </p>

          <form onSubmit={onSubmit} noValidate className="mt-6">
            <label htmlFor="result-reg-no" className="text-xs font-bold uppercase tracking-[0.18em] text-ink">
              {round.fieldLabel}
            </label>
            <input
              ref={fieldRef}
              id="result-reg-no"
              name="reg_no"
              type="text"
              value={value}
              onChange={(event) => {
                setValue(event.target.value);
                if (status.kind === "error") setStatus({ kind: "idle" });
              }}
              placeholder={round.placeholder}
              autoComplete="off"
              autoCapitalize="characters"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="search"
              maxLength={16}
              aria-invalid={status.kind === "error"}
              aria-describedby={status.kind === "error" ? ids.error : ids.hint}
              className={cn(
                "mt-2 block h-14 w-full rounded-2xl border-2 bg-bg px-4 font-serif text-2xl font-medium uppercase tracking-[0.08em] text-ink outline-none transition-colors placeholder:font-sans placeholder:text-base placeholder:normal-case placeholder:tracking-normal placeholder:text-muted/70 focus:border-brand",
                status.kind === "error" ? "border-red-600 dark:border-red-400" : "border-line",
              )}
            />
            <p
              id={status.kind === "error" ? ids.error : ids.hint}
              role={status.kind === "error" ? "alert" : undefined}
              className={cn(
                "mt-2 min-h-5 text-sm",
                status.kind === "error" ? "font-semibold text-red-700 dark:text-red-300" : "text-muted",
              )}
            >
              {status.kind === "error" ? status.message : round.hint}
            </p>

            <button
              type="submit"
              disabled={status.kind === "checking"}
              className="group mt-5 inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full bg-brand py-2 pl-6 pr-2 text-base font-bold text-on-brand shadow-[0_16px_36px_-14px_rgb(6_53_40/0.7)] transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-80"
            >
              <span className="flex-1 text-center">{status.kind === "checking" ? "Checking…" : round.submit}</span>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold-400 text-forest-950 transition-transform group-hover:translate-x-0.5 dark:bg-forest-950 dark:text-gold-300">
                {status.kind === "checking" ? (
                  <Loader2 aria-hidden className="size-4 animate-spin" />
                ) : (
                  <ArrowRight aria-hidden className="size-4" />
                )}
              </span>
            </button>
          </form>
        </>
      ) : (
        <motion.div
          ref={resultRef}
          tabIndex={-1}
          role="status"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          // Focused only so screen readers read it out; no visible ring around the whole result.
          style={{ outline: "none" }}
          className="mt-5"
        >
          {status.kind === "qualified" ? (
            <QualifiedResult round={round} outcome={status} />
          ) : (
            <OtherResult round={round} outcome={status} />
          )}

          <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={checkAnother}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border-2 border-brand/30 px-5 text-sm font-bold text-brand transition-colors hover:border-brand"
            >
              <RotateCcw aria-hidden className="size-4" />
              Check another
            </button>
            <button
              type="button"
              onClick={closeResult}
              className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-brand px-5 text-sm font-bold text-on-brand transition-transform hover:-translate-y-0.5"
            >
              Done
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function QualifiedResult({ round, outcome }: { round: ResultRound; outcome: Extract<Outcome, { kind: "qualified" }> }) {
  const { student } = outcome;
  return (
    <>
      <p className="inline-flex items-center gap-2 rounded-full bg-success/15 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-success">
        <Award aria-hidden className="size-4" />
        Qualified for {round.qualifiesFor}
      </p>
      <p className="mt-4 font-serif text-xl italic text-accent">{round.qualified.title}</p>
      <p className="font-serif text-[clamp(1.75rem,7vw,2.25rem)] font-semibold leading-tight text-brand">
        {student.name}
      </p>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted sm:text-base">{round.qualified.text}</p>

      <StudentDetails round={round} student={student} />

      <div className="mt-5 rounded-2xl border border-line p-4">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-accent">
          <CalendarDays aria-hidden className="size-4" />
          What happens next
        </p>
        <dl className="mt-3 space-y-2 text-sm">
          {round.qualified.next.map((item) => (
            <div key={item.label} className="flex gap-3">
              <dt className="w-16 shrink-0 font-bold text-ink">{item.label}</dt>
              <dd className="text-muted">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted">{round.qualified.note}</p>
    </>
  );
}

/** Hall ticket number, grade, school branch and (where the round has one) the score. */
function StudentDetails({ round, student }: { round: ResultRound; student: Student }) {
  const items = [
    { label: "Hall ticket no.", value: student.regNo },
    { label: "Grade", value: student.grade },
    { label: "School branch", value: student.branch },
    ...(round.showScore ? [{ label: "Score", value: student.score || "Not available" }] : []),
  ];
  return (
    <dl className={cn("mt-5 grid gap-2 text-center", round.showScore ? "grid-cols-2" : "grid-cols-3")}>
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse justify-end rounded-2xl bg-bg-alt px-2 py-3">
          <dt className="mt-1 text-[0.625rem] font-bold uppercase tracking-[0.16em] text-muted">{item.label}</dt>
          <dd className="text-sm font-extrabold leading-tight text-ink sm:text-base">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Not qualified (with the student's details when the table has them), or not on the list. */
function OtherResult({
  round,
  outcome,
}: {
  round: ResultRound;
  outcome: Extract<Outcome, { kind: "not-qualified" | "not-found" }>;
}) {
  const student = outcome.kind === "not-qualified" ? outcome.student : undefined;
  const words = outcome.kind === "not-found" && round.notFound ? round.notFound : round.notQualified;
  const signoff = outcome.kind === "not-qualified" ? round.notQualified.signoff : undefined;
  return (
    <>
      {student ? (
        <>
          <p className="inline-flex items-center rounded-full bg-bg-alt px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-muted">
            {words.title}
          </p>
          <p className="mt-4 font-serif text-[clamp(1.75rem,7vw,2.25rem)] font-semibold leading-tight text-brand">
            {student.name}
          </p>
          <StudentDetails round={round} student={student} />
        </>
      ) : (
        <>
          <span className="flex size-12 items-center justify-center rounded-full bg-bg-alt text-brand">
            <SearchX aria-hidden className="size-6" />
          </span>
          <p className="mt-4 font-serif text-2xl font-medium leading-tight text-ink">{words.title}</p>
          <p className="mt-3 inline-block rounded-xl bg-bg-alt px-3 py-1.5 font-serif text-xl font-medium tracking-[0.06em] text-brand">
            {outcome.regNo}
          </p>
        </>
      )}
      <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted sm:text-base">{words.text}</p>
      {words.note && <p className="mt-3 text-sm leading-relaxed text-muted">{words.note}</p>}
      {signoff && (
        <p className="mt-5 border-t border-line pt-4 font-serif text-xl font-medium italic text-brand sm:text-2xl">
          {signoff}
        </p>
      )}
    </>
  );
}
