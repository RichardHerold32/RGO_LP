"use client";

import { ArrowRight, ChevronDown, CircleAlert, Info, Pencil } from "lucide-react";
import { type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { register } from "@/content/site";
import { useNow } from "@/hooks/useNow";
import { windowPhase } from "@/lib/dates";
import { homeHref } from "@/lib/registerLink";
import { cn } from "@/lib/utils";

const { form, fee } = register;
const { fields } = form;

type Field = keyof typeof fields;
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const ORDER: Field[] = [
  "studentName",
  "admissionNumber",
  "branch",
  "grade",
  "parentName",
  "mobile",
  "email",
];

const EMPTY: Values = {
  studentName: "",
  parentName: "",
  admissionNumber: "",
  branch: "",
  grade: "",
  mobile: "",
  email: "",
};

const NAME = /^\p{L}[\p{L} .'-]{1,79}$/u;
const ADMISSION = /^[\p{L}\d][\p{L}\d /-]{1,29}$/u;
const MOBILE = /^[6-9]\d{9}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns the message for one field, or nothing when the value is fine. */
function check(field: Field, raw: string): string | undefined {
  const value = raw.trim();
  switch (field) {
    case "studentName":
      if (!value) return "Enter the student's full name.";
      return NAME.test(value) ? undefined : "Use letters and spaces only, at least two letters.";
    case "parentName":
      if (!value) return "Enter the parent's full name.";
      return NAME.test(value) ? undefined : "Use letters and spaces only, at least two letters.";
    case "admissionNumber":
      if (!value) return "Enter the admission number.";
      return ADMISSION.test(value) ? undefined : "Use letters, numbers, / or - only.";
    case "branch":
      return value ? undefined : "Select the school branch.";
    case "grade":
      return value ? undefined : "Select the grade.";
    case "mobile":
      if (!value) return "Enter the parent's mobile number.";
      return MOBILE.test(value) ? undefined : "Enter a 10-digit Indian mobile number.";
    case "email":
      if (!value) return "Enter the parent's email ID.";
      return EMAIL.test(value) ? undefined : "Enter a valid email ID, like name@example.com.";
  }
}

function checkAll(values: Values): Errors {
  const errors: Errors = {};
  for (const field of ORDER) {
    const message = check(field, values[field]);
    if (message) errors[field] = message;
  }
  return errors;
}

const inputClass =
  "h-13 w-full rounded-2xl border bg-bg px-4 text-base font-medium text-ink transition-colors placeholder:font-normal placeholder:text-muted/70 focus:border-gold-500";
const errorTone = "text-[#a8321f] dark:text-[#f5ab9c]";

function FieldShell({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-bold text-ink">
        {label}
      </label>
      {children}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <p id={id} className={cn("mt-1.5 flex min-h-5 items-start gap-1.5 text-sm font-semibold", errorTone)}>
      {message && (
        <>
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          {message}
        </>
      )}
    </p>
  );
}

function Notice({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-[2rem] border border-line bg-surface p-7 text-center shadow-card sm:p-10">
      <h2 className="font-serif text-3xl font-medium text-ink">{title}</h2>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">{text}</p>
      <a
        href={homeHref}
        className="mt-7 inline-flex min-h-12 items-center rounded-full border-2 border-brand/30 px-6 text-sm font-bold text-brand transition-colors hover:border-brand"
      >
        {form.back}
      </a>
    </div>
  );
}

export function RegistrationForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [stage, setStage] = useState<"form" | "review">("form");
  const [sending, setSending] = useState(false);
  const reviewRef = useRef<HTMLHeadingElement>(null);
  const now = useNow();

  // Coming back to this page with the browser's Back button must not leave the button locked.
  useEffect(() => {
    const unlock = () => setSending(false);
    window.addEventListener("pageshow", unlock);
    return () => window.removeEventListener("pageshow", unlock);
  }, []);

  useEffect(() => {
    if (stage === "review") reviewRef.current?.focus();
  }, [stage]);

  const phase = now === null ? "open" : windowPhase(now, fee.opens, fee.closes);
  if (phase === "closed") return <Notice title={register.portal.closed} text={form.closedText} />;
  if (phase === "before") return <Notice title={form.title} text={form.notOpenText} />;

  const set = (field: Field, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    // Once a field has been flagged, clear or update its message as the parent types.
    if (errors[field]) setErrors((current) => ({ ...current, [field]: check(field, value) }));
  };

  const blur = (field: Field) =>
    setErrors((current) => ({ ...current, [field]: check(field, values[field]) }));

  const describe = (field: Field) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": `reg-${field}-error`,
  });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const found = checkAll(values);
    const first = ORDER.find((field) => found[field]);
    if (first) {
      event.preventDefault();
      setErrors(found);
      document.getElementById(first === "grade" ? `reg-grade-${form.grades[0]}` : `reg-${first}`)?.focus();
      return;
    }
    if (!form.action) {
      // No server is connected yet: show what was entered and say plainly that nothing was sent.
      event.preventDefault();
      setStage("review");
      return;
    }
    // Otherwise the browser posts the fields to `form.action`, which saves them and starts the payment.
    setSending(true);
  }

  if (stage === "review") {
    const summary: [string, string][] = [
      [fields.studentName.label, values.studentName.trim()],
      [fields.admissionNumber.label, values.admissionNumber.trim()],
      [fields.branch.label, values.branch],
      [fields.grade.label, `Grade ${values.grade}`],
      [fields.parentName.label, values.parentName.trim()],
      [fields.mobile.label, `+91 ${values.mobile}`],
      [fields.email.label, values.email.trim()],
    ];
    return (
      <div className="rounded-[2rem] border border-line bg-surface p-6 shadow-card sm:p-9">
        <h2 ref={reviewRef} tabIndex={-1} className="font-serif text-3xl font-medium text-ink outline-none!">
          {form.reviewTitle}
        </h2>
        <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {summary.map(([label, value]) => (
            <div key={label} className="min-w-0 border-b border-line pb-3">
              <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-muted">{label}</dt>
              <dd className="mt-1 text-lg font-semibold break-words text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <div role="status" className="mt-7 flex gap-3.5 rounded-3xl border border-dashed border-gold-500 bg-bg-alt p-5">
          <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
          <div>
            <p className="font-extrabold text-ink">{form.notConnectedTitle}</p>
            <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{form.notConnected}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setStage("form")}
          className="mt-7 inline-flex min-h-12 items-center gap-2.5 rounded-full border-2 border-brand/30 px-6 text-sm font-bold text-brand transition-colors hover:border-brand"
        >
          <Pencil aria-hidden className="size-4" />
          {form.edit}
        </button>
      </div>
    );
  }

  return (
    <form
      method="post"
      action={form.action || undefined}
      noValidate
      onSubmit={onSubmit}
      className="rounded-[2rem] border border-line bg-surface p-6 shadow-card sm:p-9"
    >
      <p className="text-sm text-muted">{form.required}</p>

      <fieldset className="mt-5">
        <legend className="mb-4 flex w-full items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-accent">
          {form.studentGroup}
          <span aria-hidden className="h-px flex-1 bg-line" />
        </legend>
        <div className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
          <FieldShell
            id="reg-studentName"
            label={fields.studentName.label}
            error={errors.studentName}
            className="sm:col-span-2"
          >
            <input
              id="reg-studentName"
              name={fields.studentName.name}
              type="text"
              required
              maxLength={80}
              autoComplete="off"
              autoCapitalize="words"
              placeholder={fields.studentName.placeholder}
              value={values.studentName}
              onChange={(event) => set("studentName", event.target.value)}
              onBlur={() => blur("studentName")}
              {...describe("studentName")}
              className={cn(inputClass, errors.studentName ? "border-[#a8321f]" : "border-line")}
            />
          </FieldShell>

          <FieldShell id="reg-admissionNumber" label={fields.admissionNumber.label} error={errors.admissionNumber}>
            <input
              id="reg-admissionNumber"
              name={fields.admissionNumber.name}
              type="text"
              required
              maxLength={30}
              autoComplete="off"
              autoCapitalize="characters"
              placeholder={fields.admissionNumber.placeholder}
              value={values.admissionNumber}
              onChange={(event) => set("admissionNumber", event.target.value)}
              onBlur={() => blur("admissionNumber")}
              {...describe("admissionNumber")}
              className={cn(inputClass, errors.admissionNumber ? "border-[#a8321f]" : "border-line")}
            />
          </FieldShell>

          <FieldShell id="reg-branch" label={fields.branch.label} error={errors.branch}>
            <div className="relative">
              <select
                id="reg-branch"
                name={fields.branch.name}
                required
                value={values.branch}
                onChange={(event) => set("branch", event.target.value)}
                onBlur={() => blur("branch")}
                {...describe("branch")}
                className={cn(
                  inputClass,
                  "appearance-none pr-11",
                  !values.branch && "font-normal text-muted/70",
                  errors.branch ? "border-[#a8321f]" : "border-line",
                )}
              >
                <option value="" disabled>
                  {fields.branch.placeholder}
                </option>
                {form.branches.map((branch) => (
                  <option key={branch} value={branch} className="text-ink">
                    {branch}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-accent"
              />
            </div>
          </FieldShell>
        </div>

        <div role="radiogroup" aria-labelledby="reg-grade-label" {...describe("grade")}>
          <p id="reg-grade-label" className="mb-2 text-sm font-bold text-ink">
            {fields.grade.label}
          </p>
          <div className="grid grid-cols-3 gap-2.5 sm:max-w-md">
            {form.grades.map((grade) => (
              <label key={grade} className="relative">
                <input
                  id={`reg-grade-${grade}`}
                  type="radio"
                  name={fields.grade.name}
                  value={grade}
                  required
                  checked={values.grade === String(grade)}
                  onChange={() => set("grade", String(grade))}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    "flex h-13 cursor-pointer items-center justify-center gap-1.5 rounded-2xl border bg-bg text-base font-bold text-ink transition-colors peer-checked:border-brand peer-checked:bg-brand peer-checked:text-on-brand peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-gold-500 hover:border-gold-500",
                    errors.grade ? "border-[#a8321f]" : "border-line",
                  )}
                >
                  <span className="text-sm font-semibold opacity-75">Grade</span>
                  <span className="font-serif text-2xl font-medium leading-none">{grade}</span>
                </span>
              </label>
            ))}
          </div>
          <FieldError id="reg-grade-error" message={errors.grade} />
        </div>
      </fieldset>

      <fieldset className="mt-3">
        <legend className="mb-4 flex w-full items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-accent">
          {form.parentGroup}
          <span aria-hidden className="h-px flex-1 bg-line" />
        </legend>
        <div className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
          <FieldShell
            id="reg-parentName"
            label={fields.parentName.label}
            error={errors.parentName}
            className="sm:col-span-2"
          >
            <input
              id="reg-parentName"
              name={fields.parentName.name}
              type="text"
              required
              maxLength={80}
              autoComplete="name"
              autoCapitalize="words"
              placeholder={fields.parentName.placeholder}
              value={values.parentName}
              onChange={(event) => set("parentName", event.target.value)}
              onBlur={() => blur("parentName")}
              {...describe("parentName")}
              className={cn(inputClass, errors.parentName ? "border-[#a8321f]" : "border-line")}
            />
          </FieldShell>

          <FieldShell id="reg-mobile" label={fields.mobile.label} error={errors.mobile}>
            <div className="relative">
              <span
                aria-hidden
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base font-bold text-muted"
              >
                +91
              </span>
              <input
                id="reg-mobile"
                name={fields.mobile.name}
                type="tel"
                inputMode="numeric"
                required
                maxLength={10}
                autoComplete="tel-national"
                placeholder={fields.mobile.placeholder}
                value={values.mobile}
                onChange={(event) => set("mobile", event.target.value.replace(/\D/g, "").slice(0, 10))}
                onBlur={() => blur("mobile")}
                {...describe("mobile")}
                className={cn(
                  inputClass,
                  "pl-14 tabular-nums",
                  errors.mobile ? "border-[#a8321f]" : "border-line",
                )}
              />
            </div>
          </FieldShell>

          <FieldShell id="reg-email" label={fields.email.label} error={errors.email}>
            <input
              id="reg-email"
              name={fields.email.name}
              type="email"
              inputMode="email"
              required
              maxLength={120}
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder={fields.email.placeholder}
              value={values.email}
              onChange={(event) => set("email", event.target.value)}
              onBlur={() => blur("email")}
              {...describe("email")}
              className={cn(inputClass, errors.email ? "border-[#a8321f]" : "border-line")}
            />
          </FieldShell>
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={sending}
        className="group mt-4 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-brand px-4 text-center text-[0.9375rem] leading-tight font-extrabold text-balance text-on-brand sm:px-6 sm:text-base shadow-[0_16px_36px_-14px_rgb(6_53_40/0.7)] transition-transform hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60"
      >
        {sending ? "Please wait…" : `${form.submit} · ${fee.amount}`}
        {!sending && (
          <ArrowRight aria-hidden className="size-5 shrink-0 transition-transform group-hover:translate-x-1 max-sm:hidden" />
        )}
      </button>
      <p className="mt-4 text-center text-sm leading-relaxed text-muted">{form.after}</p>
    </form>
  );
}
