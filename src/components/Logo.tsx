import Link from "next/link";

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 2L4 5.5V11.5C4 16.52 7.13 21.17 12 22C16.87 21.17 20 16.52 20 11.5V5.5L12 2Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9 12L11 14L15 10"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3 text-foreground transition-interactive hover:underline focus-visible:outline-foreground"
    >
      <ShieldIcon className="text-foreground" />
      <span className="font-display text-xl font-semibold tracking-tight">
        TokenCheck
      </span>
    </Link>
  );
}
