# Icon tile

A 48px espresso square with a milk line icon. In the hero's notch, four tiles act as category shortcuts: **Coffee**, **Pastries**, **Beans**, **Brew gear**.

## Spec

| Property | Value |
|---|---|
| Size | `size-icon-tile` (48px) |
| Fill | `bg-espresso-800`, hover `bg-espresso-950` |
| Icon | 24px, 1.5px stroke, round caps and joins, `text-milk-50` |
| Radius | `rounded-tile` (12px) |
| Gap between tiles | 8px (`gap-2`) |

On roast and espresso tones, invert to `bg-milk-50` with an `text-espresso-950` icon.

## Accessibility

Each tile is a `<Link>` with an `aria-label` ("Shop pastries"). Show a `title` tooltip with the same text for mouse users. The icon SVG is `aria-hidden`. Focus uses the tone's ring. Inside the hero tab the surface is milk, so the ring is espresso.

## Implementation

```tsx
// app/components/IconTile.tsx
import Link from "next/link";

export function IconTile({ href, label, icon: Icon }: {
  href: string; label: string; icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      className="grid size-icon-tile place-items-center rounded-tile bg-espresso-800 text-milk-50 transition-colors duration-[120ms] hover:bg-espresso-950"
    >
      <Icon aria-hidden className="size-6" />
    </Link>
  );
}
```

```tsx
// app/components/icons/Cup.tsx (pattern for every icon)
export function Cup(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}
         strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 10h13v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
      <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H16.5" />
      <path d="M8 4c0 1.5 1 1.5 1 3M12 4c0 1.5 1 1.5 1 3" />
    </svg>
  );
}
```
