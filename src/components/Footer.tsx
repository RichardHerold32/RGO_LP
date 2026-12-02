import { ArrowUpRight, Phone } from "lucide-react";
import { footer, hero, nav } from "@/content/site";
import { Logo } from "./Logo";
import { Container } from "./ui/Section";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-forest-950 text-ivory-50/75">
      <div aria-hidden className="h-px bg-linear-to-r from-transparent via-gold-400 to-transparent" />

      <Container className="grid gap-10 pt-14 sm:pt-16 md:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
        <div>
          <Logo onDark />
          <p className="mt-6 font-serif text-2xl font-medium leading-tight text-ivory-50">{footer.name}</p>
          <p className="mt-2 max-w-md text-[0.9375rem] leading-relaxed">{footer.org}</p>
        </div>

        <nav aria-label="Footer">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold-300">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 text-[0.9375rem] font-semibold">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="group inline-flex min-h-10 items-center gap-1 transition-colors hover:text-gold-300"
                >
                  {item.label}
                  <ArrowUpRight
                    aria-hidden
                    className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Convenor card with tap-to-call */}
        <div className="rounded-3xl border border-gold-400/30 bg-ivory-50/[0.04] p-6 md:col-span-2 lg:col-span-1">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold-300">
            {footer.convenorLabel}
          </p>
          <p className="mt-2 font-serif text-2xl font-medium text-ivory-50">{footer.convenor}</p>
          <a
            href={`tel:${footer.phone}`}
            aria-label={`${footer.phoneLabel}: ${footer.phone}`}
            className="group mt-5 flex min-h-14 items-center gap-3 rounded-full bg-gold-400 py-2 pl-2 pr-6 font-bold text-forest-950 transition-colors hover:bg-gold-300"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-forest-950 text-gold-300 transition-transform group-hover:rotate-12">
              <Phone aria-hidden className="size-4" />
            </span>
            <span className="font-serif text-2xl font-medium leading-none tracking-wide tabular-nums">
              {footer.phone}
            </span>
          </a>
        </div>
      </Container>

      {/* Oversized hollow wordmark */}
      <p
        aria-hidden
        className="text-outline pointer-events-none mt-10 select-none whitespace-nowrap text-center font-serif text-[clamp(3rem,15.5vw,15rem)] font-semibold uppercase leading-[0.8] tracking-tight"
      >
        {hero.title}
      </p>
      <div className="relative -mt-2 border-t border-ivory-50/10 bg-forest-950 py-5 text-center text-xs tracking-wide text-ivory-50/60 sm:-mt-4">
        <Container>{hero.partOf}</Container>
      </div>
    </footer>
  );
}
