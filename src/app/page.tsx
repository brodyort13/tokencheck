import Link from "next/link";
import CategoryBadge from "@/components/CategoryBadge";
import { CATEGORY_BADGES } from "@/lib/constants";

export default function HomePage() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-center px-4 py-14 text-center sm:px-6 sm:py-24">
      <div className="mb-10 h-1 w-28 bg-foreground" aria-hidden="true" />

      <h1 className="max-w-4xl font-display text-landing-h1 font-semibold tracking-tight text-foreground sm:text-landing-h1-lg">
        Find out where your token stands under the new SEC rules.
      </h1>

      <p className="mt-8 max-w-[560px] text-lg leading-relaxed text-mutedForeground">
        The SEC and CFTC published a landmark 68-page joint interpretation on
        March 17, 2026. TokenCheck maps your project against the new
        five-category taxonomy in under five minutes. Free. No account required.
      </p>

      <p className="mt-10">
        <Link
          href="/classify"
          className="inline-flex min-h-11 items-center gap-3 border-2 border-border bg-foreground px-10 py-4 font-mono text-[12px] font-medium uppercase tracking-widest text-background transition-interactive hover:bg-background hover:text-foreground focus-visible:outline-foreground"
        >
          Classify My Token
          <span aria-hidden="true">→</span>
        </Link>
      </p>

      <p className="mt-10 flex flex-wrap justify-center gap-2.5">
        {CATEGORY_BADGES.map((badge) => (
          <CategoryBadge
            key={badge.label}
            label={badge.label}
            treatment={badge.treatment}
            size="large"
            className="transition-interactive hover:bg-foreground hover:text-background"
          />
        ))}
      </p>

      <hr className="mt-10 w-full max-w-2xl border-borderLight" />

      <ul className="mt-10 flex max-w-3xl flex-col items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-mutedForeground sm:flex-row">
        <li>
          Free and open source
        </li>
        <li className="hidden h-4 border-l border-borderLight sm:block" aria-hidden="true" />
        <li>
          No account required
        </li>
        <li className="hidden h-4 border-l border-borderLight sm:block" aria-hidden="true" />
        <li>
          Built on SEC/CFTC guidance
        </li>
      </ul>

      <div className="mt-14 h-1 w-full bg-foreground" aria-hidden="true" />
    </section>
  );
}
