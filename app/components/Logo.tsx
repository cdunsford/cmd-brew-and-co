/**
 * Provisional Brew & Co mark (see docs/design/components/logo.md).
 * "Brew" in heavy display caps, with a thin ring around "&Co" like the rim
 * of a cup seen from above. Inherits currentColor.
 */
export function Logo({
  variant = "wordmark",
  className = "",
}: {
  variant?: "wordmark" | "badge";
  className?: string;
}) {
  if (variant === "badge") {
    return (
      <span className={`grid h-18 w-26 place-items-center rounded-tile bg-roast-700 text-milk-50 ${className}`}>
        <Mark ringClassName="text-mint-300" className="h-8" />
      </span>
    );
  }
  return <Mark className={className} />;
}

function Mark({ className = "", ringClassName = "" }: { className?: string; ringClassName?: string }) {
  return (
    <svg viewBox="0 0 138 48" role="img" aria-label="Brew & Co" className={className}>
      <text
        x="0"
        y="37"
        className="font-display"
        fontWeight={850}
        fontSize={38}
        letterSpacing={-0.5}
        fill="currentColor"
      >
        BREW
      </text>
      <g className={ringClassName}>
        <circle cx="112" cy="24" r="22.5" fill="none" stroke="currentColor" strokeWidth={1.5} />
      </g>
      <text
        x="112"
        y="33"
        textAnchor="middle"
        className="font-display"
        fontWeight={850}
        fontSize={25}
        fill="currentColor"
      >
        &amp;CO
      </text>
    </svg>
  );
}
