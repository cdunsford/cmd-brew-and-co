# Product card

A retail item: a kicker (roast or style), the product name in display caps, a product shot, then the action and price along the bottom edge. Cards sit in a 3-up grid on the milk tone.

## Anatomy

```
╭──────────────────────────╮
│        Dark roast        │  kicker: text-label caps, text-fg-muted
│      FRENCH ROAST        │  name: h3, text-display-md, display caps
│                          │
│        [ product ]       │  next/image, 4:5, object-contain
│                          │
├────────────╮    $120 $80 │  ← add-to-cart sits in a notch-like
│ADD TO CART │             │     cutout at bottom-start
╰────────────┴─────────────╯
```

## Variants

| Variant | Card fill | Add-to-cart | When |
|---|---|---|---|
| `default` | `bg-white` | `secondary` button set into the card corner | Most cards |
| `featured` | `bg-oat-200` | `primary` (espresso) button | **At most one per row**: the item to push this week (the board's middle card) |

The fill alternation is the only emphasis. Featured cards don't get badges, ribbons or larger sizes.

## Spec

| Part | Spec |
|---|---|
| Card | `<article>`, `rounded-card`, `p-5 pb-0`, `flex flex-col`, aspect about 3:4 overall |
| Kicker | `<p>`, `text-label uppercase text-fg-muted text-center` |
| Name | `<h3>`, `mt-2 font-display font-display-heavy uppercase text-display-md text-center` |
| Image | `relative aspect-[4/5] my-6`, `next/image` with `fill`, `object-contain`, `sizes="(min-width: 64rem) 22rem, (min-width: 40rem) 45vw, 90vw"` |
| Footer | `flex items-end justify-between`. The button sits flush in the bottom-start corner (`rounded-none rounded-tr-control rounded-bl-card`), and the price sits bottom-end with `pb-4 pe-1`. |
| Whole-card link | The name is a `<Link>` with `after:absolute after:inset-0` so the card is clickable. The add-to-cart button gets `relative z-10` so it stays its own target. |

## Price

`<Price amount={8000} was={12000} />`, with amounts in cents.

- Current price: `text-body font-bold`. On sale it uses `text-cherry-600`.
- Was price: `<s>` in `text-small text-fg-muted`, placed **before** the current price.
- Screen readers: the visible prices are `aria-hidden`, and a sibling `sr-only` span says "Was $120.00, now $80.00".
- Format with a shared `Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })`.

```tsx
// app/components/Price.tsx
const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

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
      <span className="sr-only">Was {before}, now {now}</span>
    </span>
  );
}
```

## Add to cart

`AddToCartButton` is the only client part of the card. It calls a Server Action, uses `useTransition` for the pending label (*Adding…*), then fires a [toast](./toast.md) that says *Added French Roast to cart* and updates the nav count. When an item is out of stock, the button is replaced by the text *Sold out, back Tuesday*, not shown disabled.

## Grid

`grid gap-6 sm:grid-cols-2 lg:grid-cols-3`, left-aligned. Don't show more than six on the home page. Link to the full shop below with a `ghost` button: *Shop all coffee*.
