# Feature panel

A large **roast-green** panel with very rounded corners that tells one story: a mint display headline, overlapped by a portrait photo, with a dark caption chip hanging off the photo's lower edge. It is the only green surface on the page apart from the logo badge.

## Anatomy (lg)

```
╭──────────────────────────────────────────────────────────╮  rounded-panel, data-tone="roast"
│                                                (doodle)    │
│   SIPS WORTH                                               │
│   SHARING ───────┐┌────────────────┐                        │  headline overlaps photo by one column
│                  ││                │                        │
│                  ││     photo      │                        │
│                  ││     4:5        │                        │
│                  │└──────┬─────────┴──────────┐             │
│                  │       │ caption chip       │             │  bg-raised (roast-900), rounded-card
│                  │       └────────────────────┘             │
╰──────────────────────────────────────────────────────────╯
```

## Spec

| Part | Spec |
|---|---|
| Panel | `<section data-tone="roast" aria-labelledby>`, `rounded-panel`, `px-gutter py-section-sm`, inside the sheet (not full-bleed) |
| Grid | `lg:grid lg:grid-cols-12 lg:items-start` |
| Headline | `<h2>` at `col-span-5 row-start-1`, `relative z-10`, `text-display-xl text-headline` (mint-300, 3.4 : 1, large text only), `pt-12` |
| Photo | `col-start-4 col-span-5 row-start-1`, `rounded-media`, 4:5, `mt-28`. The headline's last line runs over the photo's top-left. |
| Caption chip | `bg-raised text-fg` (roast-900 / milk), `rounded-card p-6 text-small`, `max-w-[34ch]`, placed at `col-start-7 col-span-4 row-start-2 -mt-16` so it hangs off the photo's lower-right. Body copy in sentence case. |
| Doodle | One pastry doodle top-end, `text-roast-900`, about 160px, `aria-hidden` |
| Action | Optional `on-dark` button under the chip |

The headline must stay readable where it crosses the photo, so pick photos whose top-left is dark and quiet, or move the overlap so the headline crosses only the panel. Never put a scrim on the photo to fix contrast.

## Responsive

Below `lg` the layout stacks: headline, then photo (full width, 4:5), then the chip overlapping the photo's bottom by 48px. No horizontal overlap.

## Copy

The headline is one idea in 2–4 words ("Sips worth sharing"). The chip is one or two sentences that explain it: "Great coffee is better with company. Bring a friend on Fridays and the second cup is on us."
