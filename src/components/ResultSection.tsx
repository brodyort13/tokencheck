interface ResultSectionProps {
  title: string;
  items: string[];
  variant?: "default" | "action" | "exemptions";
}

export default function ResultSection({
  title,
  items,
  variant = "default",
}: ResultSectionProps) {
  const isAction = variant === "action";

  return (
    <section
      className={
        isAction
          ? "border-2 border-border bg-muted p-6"
          : variant === "exemptions"
            ? "border-2 border-border bg-muted p-6"
            : ""
      }
    >
      <h2 className="border-b-2 border-border pb-3 font-mono text-[13px] font-semibold uppercase tracking-widest text-foreground">
        {title}
      </h2>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-3 text-base leading-relaxed text-foreground"
          >
            <span className="shrink-0 font-mono" aria-hidden="true">
              -
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
