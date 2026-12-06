# Logo

> **Provisional.** This mark is a placeholder in the spirit of the board's ringed "Co-Fi" lockup. Replace it with the final artwork when it exists, keeping the variants and clear-space rules.

## Construction

The wordmark **Brew&Co** is set in Big Shoulders 850. A thin ring (1.5px stroke) encloses **&Co**, like the rim of a cup seen from above, and the wordmark's baseline cuts through the ring's left edge, as the board's hyphen does.

## Variants

| Variant | Use | Colour |
|---|---|---|
| `wordmark` | Nav (centre), footer | `currentColor` (follows tone `text-fg`) |
| `badge` | Notched-frame bottom tab | Wordmark in milk-50, ring in mint-300, on a `bg-roast-700` tile with `rounded-tile`, 104 × 72px |
| `ring` | Favicon, social avatar | Ring plus "&Co" only |

## Size and clear space

- Nav: 40px tall (the ring's height). Footer: 56px.
- Clear space on all sides is half the ring's diameter.
- Minimum size: 28px tall. Below that, use `ring`.

## Implementation

Use an inline SVG component (`app/components/Logo.tsx`) so it inherits `currentColor` and needs no network request. Text is converted to outlines in the SVG, with `role="img"` and `aria-label="Brew & Co"`. In the nav, wrap it in `<Link href="/" aria-label="Brew & Co home">`.

## Don't

- Don't recolour the ring in any colour outside the tone roles.
- Don't put the wordmark on a photo without a tile behind it.
- Don't use third-party roaster logos as if they were ours. They belong in the [brand strip](./brand-strip.md) only.
