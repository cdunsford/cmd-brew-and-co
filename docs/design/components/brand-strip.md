# Brand strip

A white, `rounded-frame` bar of roaster logos that we stock. It straddles the boundary between the oat hero and the milk section below, so its top half sits on oat and its bottom half on milk. That straddle is what joins the two bands.

## Spec

| Part | Spec |
|---|---|
| Container | `bg-white rounded-frame px-8 py-7`, `max-w-sheet`, `relative -mt-10` at the top of the milk section, so it rises 40px into the oat band. Give the milk `<section>` `flow-root`, or the negative margin collapses through it and moves the whole band instead. The hero ends with `pb-[calc(var(--spacing-section-sm)+1.5rem)]`, which keeps at least 24px between the strip and the notched frame. |
| Layout | `grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center` |
| Logos | Monochrome espresso-950 at 80% opacity, max height 40px, max width 160px. Full colour on hover is not allowed. They are a list, not ads. |
| List | `<ul aria-label="Roasters we stock">`. Each logo is an `<li>` with `next/image` and `alt` set to the roaster name. If each roaster has a page, wrap it in a link. |

## Content rules

- **Only show roasters we have a stockist agreement with, and use the logo files they supplied.** The reference board shows other companies' marks as filler. Those must not ship.
- Show 4 to 8 roasters. If there are more than 8, link to "All roasters" in a ghost button below rather than scrolling a marquee.
- No auto-scrolling marquee. Motion here would compete with the hero.
