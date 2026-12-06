# Brew & Co design system

A warm-paper café brand with heavy condensed headlines, typewriter mono, roastery green, and rounded frames that notch into their photos. It was derived from the reference board [`1.png`](./1.png).

| File | What it is |
|---|---|
| [`style-guide.md`](./style-guide.md) | Principles, colour, type, layout, imagery, motion, voice, accessibility |
| [`style-guide.html`](./style-guide.html) | Visual specimen. Open it in a browser. It needs no build. |
| [`tokens/tokens.json`](./tokens/tokens.json) | **Source of truth**, in W3C Design Tokens (DTCG) format |
| [`tokens/theme.css`](./tokens/theme.css) | The same tokens as a Tailwind CSS v4 theme, ready to drop in |
| [`components/`](./components/README.md) | 15 component specs with Next.js 16 / React 19 / Tailwind 4 reference code |

## Adopting it in the app

The app is still the create-next-app starter. To switch it over:

**1. Theme.** Replace `app/globals.css` with the contents of `tokens/theme.css`. This removes Tailwind's default colour palette, so classes like `bg-zinc-50` in the starter `page.tsx` will stop working. That is intended, because only brand colours exist.

**2. Fonts.** In `app/layout.tsx`, swap Geist for the two brand families:

```tsx
import { Big_Shoulders, Space_Mono } from "next/font/google";

const display = Big_Shoulders({
  subsets: ["latin"],
  variable: "--font-big-shoulders",
  display: "swap",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
```

Big Shoulders is variable, so no `weight` is needed. Space Mono is not, so both weights are listed.

**3. Tones.** Wrap each page section in `<section data-tone="oat|milk|sand|roast|espresso">` and style components with the role utilities (`bg-surface`, `text-fg`, `text-headline`…). See [`components/README.md`](./components/README.md).

## Keeping tokens in sync

`tokens.json` is the source. `theme.css` and the `<style>` block in `style-guide.html` are hand-maintained copies. When you change a value, change it in all three. If the system grows, generate `theme.css` from the JSON with Style Dictionary instead.

## Open decisions

- **Logo.** The *Brew&Co* ring mark is a placeholder. See [`components/logo.md`](./components/logo.md).
- **Roaster logos.** The board shows Tim Hortons, Costa, North End and Dunkin' as filler. Ship only logos from roasters we actually stock and have permission to show.
- **Photography and doodles** need sourcing. Briefs are in style-guide §5–6.
- **Dark mode** is deliberately out of scope. The brand is built on warm paper, and the espresso tone covers the dark surfaces it needs.
