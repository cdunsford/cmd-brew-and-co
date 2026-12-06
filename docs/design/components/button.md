# Button

Compact mono-caps buttons with small `rounded-control` corners, like the board's "ADD TO CART" and "JOIN THE CLUB". They are deliberately small and square-ish, because the display headline carries the emphasis.

## Variants

| Variant | Fill | Label | Hover / active | Use |
|---|---|---|---|---|
| `primary` | `bg-espresso-800` | `text-milk-50` | `bg-espresso-950` | One per view: the main action (*Join the club*, *Checkout*) |
| `secondary` | `bg-raised` | `text-fg` | `bg-surface` + `border-rule` | Repeated actions in grids (*Add to cart* on non-featured cards) |
| `ghost` | transparent | `text-fg`, underline on hover | underline thickens | Tertiary links that look like actions (*See full menu*) |
| `on-dark` | `bg-milk-50` | `text-espresso-950` | `bg-oat-200` | Primary action on roast and espresso tones |

The primary button stays espresso on every light tone, including sand (6.3 : 1 against the band).

## Sizes

| Size | Height | Padding | Type |
|---|---|---|---|
| `md` *(default)* | `h-control` (44px) | `px-4` | `text-label` caps |
| `lg` | 52px | `px-6` | `text-small` caps, +0.04em |

There is no small size, because 44px is the minimum hit target.

## States

| State | Treatment |
|---|---|
| Hover | Fill steps one shade darker. Transition `colors` 120ms `ease-pour`. |
| Active | Same as hover plus `translate-y-px` |
| Focus-visible | 2px `outline-focus`, 2px offset (from base styles) |
| Disabled | `opacity-50 cursor-not-allowed`, with no hover change. Prefer explaining why over disabling. |
| Pending | The label changes to the progressive verb (*Adding…*), `aria-busy="true"`, and width stays fixed (`min-w` set from the idle label) |

## Implementation

```tsx
// app/components/Button.tsx
import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost" | "on-dark";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-control font-mono uppercase " +
  "transition-colors duration-[120ms] ease-pour active:translate-y-px " +
  "disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-y-0";

const variants: Record<Variant, string> = {
  primary: "bg-espresso-800 text-milk-50 hover:bg-espresso-950",
  secondary: "bg-raised text-fg border border-transparent hover:bg-surface hover:border-rule",
  ghost: "text-fg underline-offset-4 hover:underline decoration-2",
  "on-dark": "bg-milk-50 text-espresso-950 hover:bg-oat-200",
};

const sizes: Record<Size, string> = {
  md: "h-control px-4 text-label",
  lg: "h-13 px-6 text-small tracking-[0.04em]",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

export function Button({
  variant, size, className, ...props
}: React.ComponentProps<"button"> & { variant?: Variant; size?: Size }) {
  return <button type="button" className={buttonClasses(variant, size, className)} {...props} />;
}

export function ButtonLink({
  variant, size, className, ...props
}: React.ComponentProps<typeof Link> & { variant?: Variant; size?: Size }) {
  return <Link className={buttonClasses(variant, size, className)} {...props} />;
}
```

## Copy

Use verb + object in sentence case in the source: *Add to cart*, *Join the club*, *Save address*. CSS uppercases it. Never add a trailing arrow.
