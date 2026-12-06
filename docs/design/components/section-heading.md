# Section heading

A centred display title, with an optional short intro line in mono below it. This is how every section starts. There is **no caps kicker above it**. The hero's kicker line ("Small-batch coffee, roasted every Tuesday") is a one-off that belongs to the hero.

## Spec

| Part | Spec |
|---|---|
| Title | `<h2>`, `font-display font-display-heavy uppercase text-display-xl text-headline text-center` |
| Intro | Optional `<p>`, `text-lead text-fg-muted text-center max-w-[46ch] mx-auto mt-4` |
| Spacing | Title to content below: `mb-10` (40px) |
| Alignment | Centred. Use `align="start"` only inside the feature panel, where the headline is part of a split layout. |

## Copy

Titles are short, concrete statements of what the section holds: *Best sellers*, *Brew, pair, enjoy*, *What's roasting this week*. Keep them to 1–4 words, because display caps lines get long quickly. Use the full stop only for rhythm in a list of three, as the board does with "Brew. Pair. Enjoy."

## Implementation

```tsx
// app/components/SectionHeading.tsx
export function SectionHeading({ title, intro, align = "center", id }: {
  title: string; intro?: string; align?: "center" | "start"; id?: string;
}) {
  const a = align === "center" ? "text-center mx-auto" : "text-start";
  return (
    <div className={`mb-10 ${a}`}>
      <h2 id={id} className={`font-display font-display-heavy uppercase text-display-xl text-headline ${a}`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 max-w-[46ch] text-lead text-fg-muted ${a}`}>{intro}</p>}
    </div>
  );
}
```

Give the `<section>` an `aria-labelledby` that points to the heading `id`.
