import Link from "next/link";

export default function ResultNotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
      <div className="border-2 border-border bg-background p-8">
        <h1 className="font-display text-[32px] font-semibold leading-none text-foreground">
          Classification not found
        </h1>
        <p className="mt-4 text-base text-mutedForeground">
          That result category does not exist. Complete the questionnaire to
          receive a valid classification.
        </p>
        <Link
          href="/classify"
          className="mt-8 inline-flex min-h-11 border-2 border-border bg-foreground px-6 py-3 font-mono text-[12px] font-medium uppercase tracking-widest text-background transition-interactive hover:bg-background hover:text-foreground focus-visible:outline-foreground"
        >
          Classify My Token
        </Link>
      </div>
    </section>
  );
}
