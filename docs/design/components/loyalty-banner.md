# Loyalty banner

The club offer on the **sand** tone: a two-weight display headline (light offer line over heavy reward line), one paragraph, one primary button, and a pastry doodle on each side.

## Spec

| Part | Spec |
|---|---|
| Section | `<section data-tone="sand" aria-labelledby>`, `py-section`, full-bleed band, content in the sheet |
| Headline | `<h2>` with two `<span className="block">`. Line 1: `font-display-light` (300). Line 2: `font-display-heavy` (850). Both use `text-display-lg uppercase text-center`. This is the **only** place headline weights mix. |
| Body | `text-body text-fg text-center max-w-[46ch] mx-auto mt-5` |
| Button | `primary` (espresso-800 on sand, 6.3 : 1), `mt-6` |
| Doodles | Cupcake at start, croissant at end, `text-espresso-950`, ~120px, vertically centred on the headline, `hidden md:block`, `aria-hidden` |

## Copy

```
Buy 10 drinks,
get 1 free

Every handmade drink earns you a bean. Collect 10 and your next one is on us.

[ Join the club ]
```

After sign-up, the confirmation says "You're in the club. Your first bean is waiting at the counter."
