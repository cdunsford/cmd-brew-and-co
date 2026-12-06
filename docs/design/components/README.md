# Component specs

Each spec covers purpose, anatomy, variants, tokens, states, accessibility and a reference implementation for this stack.

**Stack:** Next.js 16.5 (App Router, `cacheComponents` on), React 19.3, TypeScript, Tailwind CSS 4.3 through `@tailwindcss/turbopack`, and fonts through `next/font/google`. The app has no `src/` directory.

## Conventions

- **Location:** `app/components/<Name>.tsx`, PascalCase, one component per file. Icons go in `app/components/icons/`. The file name starts with `_` only if it is a route-private folder. Shared components sit outside route segments, so they never become routes.
- **Server by default.** Add `"use client"` only to the leaf that needs state or browser APIs: the mobile nav toggle, the add-to-cart button and form fields with live validation. Keep the client boundary as small as possible.
- **Style with tone roles, not raw colours.** Use `bg-surface`, `text-fg`, `text-fg-muted`, `text-headline`, `border-rule`, `bg-raised`, `outline-focus`. Raw palette classes (`bg-espresso-800`) are for things that never change with tone, such as the primary button and icon tiles.
- **Class merging:** there is no `clsx` or `tailwind-merge` dependency. Components take an optional `className`, which is appended last. Don't pass conflicting utilities. If merging gets hard, add `tailwind-merge` deliberately rather than writing your own.
- **Links:** `next/link` for internal routes, and a plain `<a>` with visible "(opens in new tab)" text for external ones.
- **Images:** `next/image` with `sizes` and meaningful `alt`. Decorative images get `alt=""`.
- **Polymorphism:** a button-styled link is a `<Link>` with the button classes, never a `<button>` wrapped in a link.

## Index

| Component | File | Client? | Where it shows up |
|---|---|---|---|
| [Logo](./logo.md) | `Logo.tsx` | no | Nav, logo badge, footer |
| [Button](./button.md) | `Button.tsx` | no | Everywhere |
| [Nav bar](./nav-bar.md) | `NavBar.tsx` + `MobileMenu.tsx` | toggle only | Top of every page |
| [Notched frame](./notched-frame.md) | `NotchedFrame.tsx` | no | Hero (the signature) |
| [Icon tile](./icon-tile.md) | `IconTile.tsx` | no | Inside the notch, category links |
| [Section heading](./section-heading.md) | `SectionHeading.tsx` | no | Top of each section |
| [Brand strip](./brand-strip.md) | `BrandStrip.tsx` | no | Roasters we stock |
| [Product card](./product-card.md) | `ProductCard.tsx` + `Price.tsx` + `AddToCartButton.tsx` | add-to-cart only | Shop grid |
| [Photo strip](./photo-strip.md) | `PhotoStrip.tsx` | no | Food and drink pairings |
| [Feature panel](./feature-panel.md) | `FeaturePanel.tsx` | no | One per page, roast tone |
| [Loyalty banner](./loyalty-banner.md) | `LoyaltyBanner.tsx` | no | Sand tone club offer |
| [Doodle](./doodle.md) | `icons/Doodle*.tsx` | no | Sand and roast sections |
| [Form field](./form-field.md) | `Field.tsx` | when validating live | Newsletter, checkout, account |
| [Toast](./toast.md) | `Toast.tsx` | yes | Cart and form confirmations |
| [Footer](./footer.md) | `Footer.tsx` | no | Bottom of every page |

## Page assembly

```tsx
// app/page.tsx
export default function Home() {
  return (
    <>
      <section data-tone="oat">        {/* NavBar + hero: kicker, h1, NotchedFrame */}</section>
      <section data-tone="milk">       {/* BrandStrip, SectionHeading, product grid */}</section>
      <section data-tone="oat">        {/* SectionHeading, PhotoStrip */}</section>
      <section data-tone="oat">        {/* FeaturePanel (sets its own roast tone) */}</section>
      <section data-tone="sand">       {/* LoyaltyBanner */}</section>
      <Footer />                       {/* espresso tone */}
    </>
  );
}
```
