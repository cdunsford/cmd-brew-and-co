# Doodle

Hand-drawn line illustrations of café food: cookie, cupcake, croissant, coffee bean, cup with steam. They give the page warmth, much as a chalkboard does.

## Spec

- Inline SVG React components in `app/components/icons/` (`DoodleCookie`, `DoodleCupcake`, `DoodleCroissant` and so on). `viewBox` matches the drawing, so size them with `width` and `height` classes.
- Drawn with `stroke="currentColor"`, `strokeWidth={1.75}` at a 120px reference size, `vector-effect="non-scaling-stroke"`, round caps and joins, slightly wobbly paths (drawn, not geometric). Fill only small solid details, such as chocolate chips, with `fill="currentColor"`.
- Colour: `text-espresso-950` on sand, `text-roast-900` on roast. They don't appear on oat, milk or espresso tones.
- Always `aria-hidden="true"` and `focusable="false"`.

## Placement rules

- At most two per section, at the section's outer edges. A doodle never sits behind text and never overlaps a button.
- They can overlap a photo or panel edge by up to 25% of their size (as the board's cookie overlaps the panel's top-right), but not the subject of a photo.
- Hide them below `md` if they would crowd the headline.
- No animation.

## Sourcing

Commission or draw the set in one go so the line quality matches. A mix of styles from stock sites looks like clip art. Export as optimised SVG (SVGO, keep `viewBox`, remove fixed width and height).
