"use client";

import { useState } from "react";

interface LegalCitationsProps {
  citations: string[];
}

export default function LegalCitations({ citations }: LegalCitationsProps) {
  const [open, setOpen] = useState(false);

  return (
    <section>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-11 w-full items-center justify-between border-b-2 border-border pb-3 text-left font-mono text-[13px] font-semibold uppercase tracking-widest text-foreground transition-interactive hover:bg-foreground hover:text-background focus-visible:outline-foreground"
        aria-expanded={open}
      >
        <h2>Legal citations</h2>
        <span>
          {open ? "Hide citations" : "Show citations"}
        </span>
      </button>

      {open && (
        <ul className="mt-5 space-y-2 border-l border-borderLight pl-4">
          {citations.map((citation) => (
            <li
              key={citation}
              className="font-mono text-[13px] leading-relaxed text-mutedForeground"
            >
              {citation}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
