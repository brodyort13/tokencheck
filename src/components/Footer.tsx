import Link from "next/link";
import { DISCLAIMER_TEXT } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t-4 border-border bg-background">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <p className="text-[13px] leading-relaxed text-mutedForeground">
          {DISCLAIMER_TEXT}
        </p>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-foreground">
          <Link
            href="/about"
            className="transition-interactive hover:underline focus-visible:outline-foreground"
          >
            About TokenCheck
          </Link>
        </p>
      </div>
    </footer>
  );
}
