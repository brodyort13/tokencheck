export default function InvestmentContractWarning() {
  return (
    <aside className="border border-background bg-foreground px-5 py-6 text-background sm:px-6">
      <h2 className="font-mono text-[13px] font-semibold uppercase tracking-widest">
        Investment Contract Warning
      </h2>
      <p className="mt-4 text-base leading-relaxed">
        Your answers indicate the initial offering of your token may have been
        conducted as an investment contract. This applies when a founder raises
        money from a token sale and buyers expect to profit from the team&apos;s
        efforts. Importantly, this status applies to the initial offering, not
        the token permanently. Under the March 2026 framework, a token can
        separate from its investment contract once the network decentralizes
        sufficiently or the issuer fulfills its representations. Consult a crypto
        securities attorney immediately to understand your current exposure and
        your path forward.
      </p>
    </aside>
  );
}
