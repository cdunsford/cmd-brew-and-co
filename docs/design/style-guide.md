# Brew & Co style guide

Brew & Co is a café and coffee retailer. People come to it for three things: a drink at the counter, food to go with it, and beans or ground coffee to brew at home. The site sells retail coffee, shows the café menu, and signs people up to the loyalty club.

This guide is built from the reference board at [`1.png`](./1.png) (the "Co-Fi" concept). It keeps that board's structure: a warm paper sheet, heavy condensed headlines, a typewriter-style mono for everything else, roastery green as the one strong colour, and rounded frames whose corners notch into the photos they hold. It replaces the board's placeholder brand and third-party products with Brew & Co's own.

Tokens live in [`tokens/tokens.json`](./tokens/tokens.json), the source of truth, and in [`tokens/theme.css`](./tokens/theme.css), the Tailwind v4 version. Component specs are in [`components/`](./components/README.md). For a visual specimen, open [`style-guide.html`](./style-guide.html) in a browser.

---

## 1. Principles

1. **The counter, not the catalogue.** The page should feel like standing at a good café counter, with warm paper, real hands and real cups. Photos show people making things. Products are shown as objects on a surface, not floating cut-outs with drop shadows.
2. **Loud headline, quiet everything else.** Display type is the only thing that shouts. Body, navigation, buttons and prices sit back in small mono. Never use two loud elements in the same section.
3. **The notch is the signature.** The one memorable device is the *notched frame*: a rounded container whose corner bites into the photo to hold a small tab (icon tiles or the logo badge). Use it once per page, in the hero, and keep it rare elsewhere. That rarity is what makes it recognisable. See [`notched-frame.md`](./components/notched-frame.md).
4. **Tone, not decoration.** Sections are separated by changing the surface tone (oat → milk → roast → sand), never by shadows, gradients or rules. Flat colour carries all of the depth.
5. **Radius means size.** The larger the container, the softer its corner. A button is never as round as a panel.

---

## 2. Colour

### Palette

| Token | Hex | Role |
|---|---|---|
| `espresso-950` | `#1E1615` | Ink. Headlines and body text on light tones. |
| `espresso-800` | `#3A2A2C` | Primary buttons, icon tiles, top bar, espresso tone. |
| `espresso-600` | `#5E4A45` | Muted text on oat, milk and white. |
| `oat-200` | `#E8E0D2` | Default page surface. |
| `oat-300` | `#D9CDB9` | Hairline dividers on oat. Decorative only. |
| `milk-50` | `#FAF7F0` | Lower page surface, raised panels on oat. |
| `white` | `#FFFFFF` | Product cards, brand strip, form fields. |
| `sand-400` | `#C4AE8C` | Loyalty and promo bands. |
| `sand-600` | `#8C7558` | Field borders on white and milk. |
| `sand-100` | `#E8D9BF` | Muted text on espresso. |
| `roast-700` | `#3D6B55` | Roastery green. Feature panels, logo badge, success. |
| `roast-900` | `#1F3B31` | Raised surfaces and caption chips inside green panels. |
| `mint-300` | `#8FD0AC` | Headlines on roast-700. Focus ring on dark tones. |
| `mint-100` | `#CFE3D6` | Body text on roast-700. |
| `cherry-600` | `#A33B2C` | Errors and sale prices. |

### Proportion

Roughly **70% oat and milk, 15% espresso ink, 10% roast green, 5% sand**. Green is the only saturated colour, so it is used for one feature panel per page and the logo badge, and nowhere else. Cherry is a signal, not a brand colour: use it for errors and sale prices only.

### Tones

Every section sets one tone with `data-tone`. Components read *roles* (`bg-surface`, `text-fg`, `text-fg-muted`, `text-headline`, `border-rule`, `bg-raised`), so the same card works in any section.

| Tone | Surface | Text | Muted text | Headline | Raised |
|---|---|---|---|---|---|
| `oat` *(default)* | oat-200 | espresso-950 | espresso-600 | espresso-950 | milk-50 |
| `milk` | milk-50 | espresso-950 | espresso-600 | espresso-950 | white |
| `sand` | sand-400 | espresso-950 | espresso-800 | espresso-950 | oat-200 |
| `roast` | roast-700 | milk-50 | mint-100 | mint-300 | roast-900 |
| `espresso` | espresso-800 | milk-50 | sand-100 | milk-50 | espresso-950 |

A typical home page runs **oat** (hero) → **milk** (products) → **oat** (pairings) → **roast** (feature) → **sand** (loyalty) → **espresso** (footer).

### Contrast (WCAG 2.2)

All pairs below have been measured.

| Pair | Ratio | Use |
|---|---|---|
| espresso-950 on oat-200 | 13.6 : 1 | Any text |
| espresso-600 on oat-200 | 6.3 : 1 | Body, muted |
| espresso-950 on sand-400 | 8.3 : 1 | Any text |
| espresso-600 on sand-400 | **3.9 : 1** | **Not allowed.** Use espresso-800 (6.3 : 1). |
| milk-50 on espresso-800 | 12.7 : 1 | Button labels, footer |
| milk-50 on roast-700 | 5.7 : 1 | Body on green |
| mint-100 on roast-700 | 4.6 : 1 | Muted body on green |
| mint-300 on roast-700 | **3.4 : 1** | **Large text only** (display-md and up) |
| cherry-600 on milk-50 | 6.1 : 1 | Errors, sale price |
| sand-600 on white | 4.4 : 1 | Field borders (non-text needs 3 : 1) |
| oat-300 on oat-200 | 1.2 : 1 | Decorative dividers only. Never the only cue. |

---

## 3. Typography

Two families, sharply different: a condensed grotesque for headlines and a monospace for everything else.

| Family | Role | Weights | Loaded as |
|---|---|---|---|
| **Big Shoulders** (variable, 100–900, `opsz`) | Headlines, section titles, product names, the logo wordmark | 850 (heavy), 300 (light) | `next/font/google` → `--font-big-shoulders` |
| **Space Mono** | Body, nav, buttons, labels, prices, forms | 400, 700 | `next/font/google` → `--font-space-mono` |

Big Shoulders comes closest, among Google Fonts, to the board's tall, compressed headline face. Unlike single-weight Anton, it also has the light weight the board uses for "BUY 10 DRINKS," above the heavy "GET 1 FREE". Space Mono gives the typewritten, receipt-like voice of the board's small text.

### Scale

The scale follows the classic typographic scale (12 · 13 · 14 · 16 · 18 · 28 · 48 · 72), with fluid sizes for display.

| Token | Size | Line height | Tracking | Family / weight | Use |
|---|---|---|---|---|---|
| `text-display-hero` | 56 → 136px fluid | 0.86 | −0.015em | Display 850, caps | One per page: the hero headline |
| `text-display-xl` | 48 → 72px fluid | 0.9 | −0.01em | Display 850, caps | Section titles |
| `text-display-lg` | 36 → 48px fluid | 0.92 | −0.005em | Display 850 or 300, caps | Panel titles, loyalty headline |
| `text-display-md` | 28px | 1.0 | 0 | Display 850, caps | Product names, card titles |
| `text-lead` | 18px | 1.65 | 0 | Mono 400 | Intro paragraph under a section title |
| `text-body` | 16px | 1.65 | 0 | Mono 400 | Body copy |
| `text-small` | 14px | 1.6 | 0 | Mono 400 | Secondary copy, captions, help text |
| `text-label` | 13px | 1.2 | +0.04em | Mono 400, caps | Nav, buttons, product kicker |
| `text-micro` | 12px | 1.3 | +0.05em | Mono 400, caps | Legal, badges |

### Rules

- **Display type is always uppercase** (`uppercase` on the element; keep the source text in sentence case so screen readers don't spell it out). Mono body is always sentence case.
- **Caps in mono are kept for a short list of things:** nav links, button labels, product kickers (*Dark roast*), price tags and the one hero kicker line. Do not put a caps label above every section heading. The board doesn't, and it is the most common sign of a templated page.
- **Weight contrast inside a headline** (light line over heavy line) is reserved for the loyalty offer, where the two halves are the deal and the reward. Don't use it elsewhere, and never pick out a single word in a headline with colour or italics.
- **Measure:** mono runs wide, so body copy is capped at `max-w-measure` (60ch, about 600px at 16px). Lead paragraphs are capped at 46ch.
- **Display line-height is tight (0.86–0.92).** When a headline wraps, the lines should nearly touch, as in the board. Use `text-wrap: balance` (set in base styles).
- **Numerals:** Space Mono figures are tabular by default, so prices line up in grids. Use them as they are.

---

## 4. Layout

### The sheet

All content sits on a centred **sheet**: `max-w-sheet` (1152px) with `px-gutter` (20 → 48px fluid). Tone bands run full-bleed behind it, and content never does. Photos are always inset and rounded, never edge-to-edge.

```
┌──────────────────────────── viewport ────────────────────────────┐
│ oat ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│      ┌───────────────── sheet 72rem ─────────────────┐           │
│      │ MENU FOODS STORY       (Brew&Co)   ACCOUNT CART │           │
│      │              kicker line, centred                │           │
│      │  ███ HERO HEADLINE SET TO FULL SHEET WIDTH ███  │           │
│      │ ╭───────────────────────────────╮┌──┬──┬──┬──┐ │  ← notch  │
│      │ │                                ╰┴──┴──┴──┴──┤ │           │
│      │ │        photo (radius-media)                 │ │           │
│      │ ├────╮                                        │ │           │
│      │ │logo│                                        │ │           │
│      │ ╰────┴────────────────────────────────────────╯ │           │
│      └──────────────────────────────────────────────────┘           │
│ milk ░░░░░  brand strip ░  BEST SELLERS  ░ 3-col product grid ░░░░ │
│ oat  ░░░░░  PAIRINGS title ░ 4-up photo strip ░░░░░░░░░░░░░░░░░░░░ │
│      ╭──────────────── roast panel (radius-panel) ───────────────╮ │
│      │ SIPS WORTH                ┌───────────┐   doodle           │ │
│      │ SHARING  ── overlaps ──▶  │  photo    │                    │ │
│      │                           └──┬────────┴────────┐           │ │
│      │                              │ caption chip    │           │ │
│      ╰──────────────────────────────┴─────────────────┴───────────╯ │
│ sand ░░ doodle ░░   BUY 10 DRINKS, / GET 1 FREE   ░░ doodle ░░░░░░ │
│                    body · [ JOIN THE CLUB ]                        │
│ espresso footer ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
└──────────────────────────────────────────────────────────────────┘
```

### Alignment

- **Section titles and the hero are centred.** This is a storefront, and the board centres every headline.
- **Body copy is left-aligned**, except the one or two lines under a centred title, which stay centred and short (≤ 46ch).
- **Grids are left-aligned** and fill from the left. Never centre a partial last row.
- Nothing is justified. Mono doesn't justify well.

### Grid

- 12 columns on `lg` and up, 24px gaps. Product grid: 3 across on `lg`, 2 on `sm`, 1 below. Photo strip: 4 across on `md`, 2 below.
- The feature panel uses a 5 / 7 split: the headline takes 5 columns and the photo starts at column 5, so the two overlap by one column. The overlap is deliberate and is the panel's tension.

### Spacing

- 4px base (Tailwind's default `--spacing`). Inside components, use multiples of 2 (8px) and 3 (12px).
- Vertical rhythm between sections: `py-section` (64 → 120px). Within a section, use `py-section-sm` (40 → 64px).
- Headline to content: 32–40px. Heading to its kicker: 8px.

### Radius

| Token | px | Use |
|---|---|---|
| `rounded-tag` | 6 | Badges |
| `rounded-control` | 8 | Buttons, inputs, price tags |
| `rounded-tile` | 12 | Icon tiles, logo badge |
| `rounded-card` | 16 | Product cards, brand strip items, caption chips |
| `rounded-media` | 22 | Photos |
| `rounded-frame` | 32 | Notched frame, brand strip container |
| `rounded-panel` | 44 | Full-width tone panels (feature panel) |

**Nesting rule:** inner radius = outer radius − padding. A media inside a frame with `p-frame-pad` (12px) uses 32 − 12 ≈ 20, which rounds to `rounded-media`.

### Elevation

There are **no shadows.** Depth comes from tone stepping: oat → milk → white. A raised element is one step lighter than the surface it sits on, or uses `bg-raised`. The only exception is a sticky nav after scroll, which gets a 1px `border-rule` bottom edge.

---

## 5. Imagery

- **Subject:** people working with their hands (pouring, tamping, plating), close crops of cups and food, and the counter. Warm daylight and real interiors. Faces are welcome but not required.
- **Treatment:** no filters and no duotone. Warm the white balance slightly if needed. Always `rounded-media` and always inside the sheet.
- **Ratios:** hero 16 : 9 (landscape) / 4 : 5 (mobile); photo strip 4 : 5; feature panel photo 4 : 5.
- **Product shots:** pack or tin upright, on a plain neutral background that is cut out or close to white, so it sits on a white or oat card. One product per shot.
- **Delivery:** always `next/image` with explicit `sizes`. The hero image gets `priority`. Alt text describes the action ("Barista pouring a filter coffee into a cup"), not the mood.

## 6. Icons and doodles

**Icon tiles.** The board's four category tiles (cup, pastry, beans, moka pot) are single-colour line icons, milk on espresso-800, on a 24px grid with a 1.5px stroke and round caps and joins. They are custom SVG React components in `app/components/icons/`, drawn with `stroke="currentColor"` so the tile sets the colour. There is no icon library dependency. If you add one later, choose a line set with 1.5px strokes and round joins.

**Doodles.** Hand-drawn pastry line drawings (cookie, cupcake, croissant) add warmth. Rules:
- Only on **sand** and **roast** tones, and at most two per section, placed at the edges and never behind text.
- Stroke in `currentColor` set to espresso-950 on sand and roast-900 on roast, at 1.5–2px, unfilled except for small solid details such as chocolate chips.
- Always `aria-hidden`. They are decoration.

## 7. Motion

Motion is used only for **one orchestrated moment** and for responding to the user.

- **The pour-in:** on first load, the hero photo reveals top-down inside its notched frame (`animate-pour-in`, 640ms, `ease-pour`), like coffee filling a cup. The headline is already there. Nothing else animates on load, and no section fades in on scroll.
- **Responses:** buttons darken on hover and press (120ms). Menus and drawers open with 200ms `ease-pour`. Add-to-cart updates the cart count straight away and shows a toast that says what happened.
- **Reduced motion:** base styles reduce every animation and transition to ~1ms. The pour-in becomes a plain appearance.

## 8. Voice and copy

- **Plain, warm, short.** Write the way a good barista talks: "Freshly roasted every Tuesday", not "Elevating your coffee journey".
- **Sentence case** in source text. Display and label styles uppercase it in CSS.
- **Buttons say what happens:** *Add to cart*, *Join the club*, *See the menu*. The result echoes the verb: *Added to cart*, *You're in the club*.
- **No arrows appended to links or buttons.** If a link leaves the site, say so in the text.
- **Prices:** `$12.00` format from `Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })`. A sale shows the old price struck through, then the new price. Not the board's "120$ -80$".
- **Errors** say what went wrong and how to fix it, with no apology: "That card number is too short. Check the 16 digits on the front."
- **Empty states** invite an action: "Your cart is empty. Start with a bag of house blend."

## 9. Accessibility floor

- Text contrast ≥ 4.5 : 1, large display ≥ 3 : 1, UI boundaries ≥ 3 : 1 (see the table in §2).
- Visible focus everywhere: a 2px `outline-focus` with 2px offset. It is espresso on light tones and mint on dark ones, and is set in base styles.
- Hit targets ≥ 44 × 44px (`h-control`). Icon tiles are 48px.
- Uppercase is done with CSS, never typed in caps.
- One `<h1>` per page (the hero). Section titles are `<h2>` and product names are `<h3>`.
- Sale prices include the full sentence for screen readers ("Was $120.00, now $80.00").
- Responsive down to 320px wide. The hero headline is fluid, and the notch tab moves below the photo under `sm`.
