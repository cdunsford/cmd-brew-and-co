# Nav bar

Three zones, as on the board: shop links on the left, the logo centred, and account and cart on the right. All links are mono `text-label` caps. There is no background of its own, because it sits on the hero's oat tone.

## Anatomy

```
MENU   FOOD   OUR STORY          (Brew&Co)          ACCOUNT   JOURNAL   CART (2)
└──────── start ─────────┘      centre logo       └────────────── end ──────────┘
```

| Part | Spec |
|---|---|
| Container | `<header>`, `max-w-sheet mx-auto px-gutter`, height 88px, 3-column grid `grid-cols-[1fr_auto_1fr]` |
| Links | `text-label uppercase text-fg`, gap `gap-7`, hit area padded to 44px tall (`py-3.5`) |
| Current page | `aria-current="page"` plus a 2px underline at `underline-offset-[6px]`. Never colour alone. |
| Hover | Underline 1px. No colour change. |
| Cart | `Cart (n)`. The count is part of the link text: "Cart (2)". `aria-live="polite"` on a visually hidden sibling announces changes. |

## Responsive

- **`lg` and up:** full three zones.
- **Below `lg`:** logo on the left, cart and a *Menu* button on the right. The *Menu* button (`"use client"` `MobileMenu`) opens a full-height sheet in `data-tone="espresso"` with links stacked as `text-display-lg` display caps. This is the one place nav links use display type. The sheet traps focus, closes on Escape, and returns focus to the button.
- The word for the food-and-drink page is **Menu**, so the mobile toggle is labelled **Open navigation** (visible text: "Navigation") to avoid two different things both called "Menu".

## Sticky

The bar isn't sticky by default. On product and checkout pages it can be: `sticky top-0 bg-surface` with a `border-b border-rule` that appears after 8px of scroll (IntersectionObserver on a sentinel, client leaf only).

## Implementation sketch

```tsx
// app/components/NavBar.tsx (server)
import Link from "next/link";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu"; // "use client"

const start = [
  { href: "/menu", label: "Menu" },
  { href: "/food", label: "Food" },
  { href: "/story", label: "Our story" },
];
const end = [
  { href: "/account", label: "Account" },
  { href: "/journal", label: "Journal" },
];

export function NavBar({ cartCount }: { cartCount: number }) {
  const link = "py-3.5 text-label uppercase hover:underline underline-offset-[6px]";
  return (
    <header className="mx-auto grid h-22 max-w-sheet grid-cols-[1fr_auto_1fr] items-center px-gutter">
      <nav aria-label="Shop" className="hidden gap-7 lg:flex">
        {start.map((l) => <Link key={l.href} href={l.href} className={link}>{l.label}</Link>)}
      </nav>
      <Link href="/" aria-label="Brew & Co home" className="justify-self-start lg:justify-self-center">
        <Logo className="h-10" />
      </Link>
      <div className="flex items-center justify-end gap-7">
        <nav aria-label="Account" className="hidden gap-7 lg:flex">
          {end.map((l) => <Link key={l.href} href={l.href} className={link}>{l.label}</Link>)}
        </nav>
        <Link href="/cart" className={link}>Cart ({cartCount})</Link>
        <MobileMenu links={[...start, ...end]} className="lg:hidden" />
      </div>
    </header>
  );
}
```

With `cacheComponents` on, read the cart count from a cookie inside a `<Suspense>` boundary, with a fallback of "Cart", so the rest of the shell can stay static.
