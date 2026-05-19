import type { BadgeTreatment } from "@/lib/types";

interface CategoryBadgeProps {
  label: string;
  treatment: BadgeTreatment;
  className?: string;
  size?: "default" | "large";
}

export default function CategoryBadge({
  label,
  treatment,
  className = "",
  size = "default",
}: CategoryBadgeProps) {
  const sizeClasses =
    size === "large"
      ? "px-4 py-2 text-[12px]"
      : "px-3 py-1.5 text-[11px]";
  const inverted =
    treatment === "inverted" || treatment === "critical"
      ? "bg-foreground text-background"
      : "bg-background text-foreground";
  const prefix =
    label === "Digital Commodity" ? "✓ " : treatment === "critical" ? "X " : "";

  return (
    <span
      className={`inline-block border border-border font-mono font-medium uppercase tracking-widest ${sizeClasses} ${inverted} ${className}`}
    >
      {prefix}
      {label}
    </span>
  );
}
