import { ArrowLeft, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { RegistrationForm } from "@/components/registration/RegistrationForm";
import { ThemeToggle } from "@/components/ThemeToggle";
import { RichText } from "@/components/ui/RichText";
import { footer, register, site } from "@/content/site";
import { homeHref } from "@/lib/registerLink";

const { form, fee, steps } = register;

/**
 * The online registration page: student and parent details, then on to the payment.
 *
 * NOT IN USE. The fee is collected at school, so this page is not part of the site.
 * To bring it back, see "Registration" in the README.
 */
export function RegistrationPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-bg-alt">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <a href={homeHref} aria-label={`${site.title} — home`} className="rounded-full">
            <Logo />
          </a>
          <div className="flex items-center gap-2">
            <a
              href={homeHref}
              aria-label={form.back}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-3.5 text-sm font-bold text-brand transition-colors hover:bg-bg-alt sm:px-5"
            >
              <ArrowLeft aria-hidden className="size-4" />
              <span className="hidden sm:inline">{form.back}</span>
              <span className="max-[359px]:hidden sm:hidden">Home</span>
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-5 py-6 sm:px-8 sm:py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-10 lg:py-14">
          {/* What this is, what it costs, and what happens next */}
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-forest-900 p-7 text-ivory-50 shadow-card sm:p-9 lg:sticky lg:top-8">
            <div
              aria-hidden
              className="absolute -right-20 -top-20 -z-10 size-64 rounded-full bg-gold-400/15 blur-3xl"
            />
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-gold-300">{form.eyebrow}</p>
            <h1 className="mt-3 font-serif text-[clamp(2rem,6vw,2.75rem)] font-medium leading-[1.05] tracking-tight text-balance">
              {form.title}
            </h1>
            <p className="mt-4 leading-relaxed text-ivory-50/80">{form.lead}</p>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-ivory-50/15 py-5">
              <div>
                <dt className="text-[0.625rem] font-bold uppercase tracking-[0.2em] text-gold-300">
                  {fee.label}
                </dt>
                <dd className="text-gold-gradient mt-1 font-serif text-[clamp(1.6rem,8vw,2.25rem)] font-semibold leading-tight whitespace-nowrap">
                  {fee.amount}
                </dd>
                <dd className="text-xs text-ivory-50/70">{fee.note}</dd>
              </div>
              <div>
                <dt className="text-[0.625rem] font-bold uppercase tracking-[0.2em] text-gold-300">
                  Registration window
                </dt>
                <dd className="mt-1 font-serif text-[clamp(1.25rem,6vw,1.7rem)] font-medium leading-tight">
                  {fee.window}
                </dd>
              </div>
            </dl>

            <ol className="mt-6 hidden space-y-3.5 lg:block">
              {steps.map((step, index) => (
                <li key={index} className="flex gap-3.5 text-[0.9375rem] leading-relaxed text-ivory-50/85">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-gold-300 font-serif text-sm font-semibold text-forest-950">
                    {index + 1}
                  </span>
                  <span>
                    <RichText parts={step} />
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <RegistrationForm />
        </div>
      </main>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>{footer.org}</p>
          <a
            href={`tel:${footer.phone}`}
            className="inline-flex items-center gap-2 font-bold text-brand"
          >
            <Phone aria-hidden className="size-4" />
            {footer.convenorLabel}: {footer.convenor}, {footer.phone}
          </a>
        </div>
      </footer>
    </div>
  );
}
