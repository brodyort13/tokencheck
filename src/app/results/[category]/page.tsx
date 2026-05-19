import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryBadge from "@/components/CategoryBadge";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import EmailCapture from "@/components/EmailCapture";
import InvestmentContractWarning from "@/components/InvestmentContractWarning";
import LegalCitations from "@/components/LegalCitations";
import ResultSection from "@/components/ResultSection";
import ShareButton from "@/components/ShareButton";
import { getResult, isValidCategory, VALID_CATEGORIES } from "@/lib/results";

export function generateStaticParams() {
  return VALID_CATEGORIES.map((category) => ({ category }));
}

export default async function ResultPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ warning?: string }>;
}) {
  const { category } = await params;
  const { warning } = await searchParams;

  if (!isValidCategory(category)) {
    notFound();
  }

  const result = getResult(category);
  const showWarning =
    warning === "investment-contract" && category !== "digital-security";

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <DisclaimerBanner />

      <div className="mt-6 border-t-4 border-border bg-background pt-8">
        <div className="space-y-6">
          <div className="min-w-0 flex-1">
            <CategoryBadge
              label={result.name}
              treatment={result.badgeTreatment}
            />
            <h1 className="mt-6 font-display text-[32px] font-semibold leading-none tracking-tight text-foreground sm:text-[48px]">
              {result.name}
            </h1>
            <p className="mt-5 text-xl italic leading-relaxed text-mutedForeground">
              {result.oneLine}
            </p>
          </div>

          {showWarning && (
            <>
              <div className="h-1 bg-foreground" aria-hidden="true" />
              <InvestmentContractWarning />
            </>
          )}

          <div className="h-1 bg-foreground" aria-hidden="true" />
          <ResultSection title="Why this classification" items={result.why} />

          <div className="h-1 bg-foreground" aria-hidden="true" />
          <ResultSection
            title="What this means for you"
            items={result.whatItMeans}
          />

          {result.exemptions && (
            <>
              <div className="h-1 bg-foreground" aria-hidden="true" />
              <ResultSection
                title="Available exemptions to explore immediately"
                items={result.exemptions}
                variant="exemptions"
              />
            </>
          )}

          <div className="h-1 bg-foreground" aria-hidden="true" />
          <ResultSection
            title="What to do next"
            items={result.whatToDoNext}
            variant="action"
          />

          <div className="h-1 bg-foreground" aria-hidden="true" />
          <LegalCitations citations={result.citations} />

          <div className="h-1 bg-foreground" aria-hidden="true" />
          <EmailCapture />

          <ShareButton tweetText={result.shareTweet} />

          <div className="h-1 bg-foreground" aria-hidden="true" />
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/classify"
            className="inline-flex min-h-11 justify-center border-2 border-border bg-foreground px-6 py-3 font-mono text-[12px] font-medium uppercase tracking-widest text-background transition-interactive hover:bg-background hover:text-foreground focus-visible:outline-foreground"
          >
            Classify another token
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 justify-center border-2 border-border bg-background px-6 py-3 font-mono text-[12px] font-medium uppercase tracking-widest text-foreground transition-interactive hover:bg-foreground hover:text-background focus-visible:outline-foreground"
          >
            Back to home
          </Link>
        </div>
      </div>
    </article>
  );
}
