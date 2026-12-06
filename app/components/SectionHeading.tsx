export function SectionHeading({
  title,
  intro,
  align = "center",
  id,
  className = "",
}: {
  title: string;
  intro?: string;
  align?: "center" | "start";
  id?: string;
  className?: string;
}) {
  const a = align === "center" ? "text-center mx-auto" : "text-start";
  return (
    <div className={`mb-10 ${a} ${className}`}>
      <h2 id={id} className={`font-display font-display-heavy uppercase text-display-xl text-headline ${a}`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 max-w-[46ch] text-lead text-fg-muted ${a}`}>{intro}</p>}
    </div>
  );
}
