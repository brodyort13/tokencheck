"use client";

import { useState } from "react";

interface ShareButtonProps {
  tweetText: string;
}

export default function ShareButton({ tweetText }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(tweetText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex min-h-11 items-center gap-2 border-2 border-border bg-background px-5 py-2.5 font-mono text-[12px] font-medium uppercase tracking-widest text-foreground transition-interactive hover:bg-foreground hover:text-background focus-visible:outline-foreground"
      >
        {copied ? "Copied" : "Share Result"}
        <span aria-hidden="true">→</span>
      </button>
      {copied && (
        <p
          className="font-mono text-[11px] uppercase tracking-widest text-mutedForeground"
          role="status"
        >
          Copied
        </p>
      )}
    </section>
  );
}
