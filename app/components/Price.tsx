const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** Amounts in cents. */
export function Price({ amount, was }: { amount: number; was?: number }) {
  const now = fmt.format(amount / 100);
  if (!was) return <span className="text-body font-bold">{now}</span>;
  const before = fmt.format(was / 100);
  return (
    <span className="inline-flex items-baseline gap-2">
      <span aria-hidden className="inline-flex items-baseline gap-2">
        <s className="text-small text-fg-muted">{before}</s>
        <span className="text-body font-bold text-cherry-600">{now}</span>
      </span>
      <span className="sr-only">
        Was {before}, now {now}
      </span>
    </span>
  );
}
