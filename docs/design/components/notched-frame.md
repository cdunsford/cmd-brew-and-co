# Notched frame

**The signature device.** A rounded frame holds a photo. At one or two corners the frame "bites" into the photo to make a tab, and the joins curve inward (inverted radius), as if the photo were cut around the tab. In the hero the top-right tab holds the four category icon tiles and the bottom-left tab holds the logo badge.

Use it **once per page**, in the hero. A second use on the same page weakens it. Elsewhere, use plain `rounded-media` photos.

## Anatomy

```
╭──────────────────────────────────────────╮  ← frame: bg-raised, rounded-frame, p-frame-pad
│ ╭──────────────────────────╮╭──┬──┬──┬──┐│
│ │                          ╰╯  tab (top-end)│  ← inverted corner, then tab
│ │                           ╰──────────────┤│
│ │           media                         ││
│ ├──────╮                                  ││  ← inverted corner
│ │ tab  │  (bottom-start)                   ││
│ ╰──────┴╮─────────────────────────────────╯│
╰──────────────────────────────────────────╯
```

| Part | Spec |
|---|---|
| Frame | `bg-raised` (milk on oat), `rounded-frame` (32px), `p-frame-pad` (12px) |
| Media | `next/image`, `rounded-media` (22px), aspect 16:9 at `sm` and up, 4:5 below |
| Tab | Same fill as the frame. Inner padding 12px. The corner facing into the media has `rounded-media`. |
| Inverted corners | Two per tab, each a `radius-media`-sized square filled with the frame colour outside a quarter circle (radial-gradient) |
| Reveal | Media only: `animate-pour-in` on first load |

## Props

```ts
type NotchedFrameProps = {
  image: { src: string | StaticImageData; alt: string };
  topEnd?: React.ReactNode;     // usually <IconTile/> × 4
  bottomStart?: React.ReactNode; // usually <Logo variant="badge"/>
  priority?: boolean;            // true in the hero
  className?: string;
};
```

## Behaviour

- **`sm` and up:** tabs sit over the media corners with inverted joins.
- **Below `sm`:** the inverted corners are hidden and both tabs sit on one row *below* the media inside the frame, with the badge at the start and the tiles at the end. A 48px tile row over a 4:5 phone photo would cover the subject.
- **Reduced motion:** the pour-in collapses to an instant appearance through the base reduced-motion rule.

## Implementation

The inverted corners need pseudo-elements, which aren't practical in utility classes, so this component uses a CSS Module next to it.

```tsx
// app/components/NotchedFrame.tsx
import Image, { type StaticImageData } from "next/image";
import styles from "./NotchedFrame.module.css";

export function NotchedFrame({ image, topEnd, bottomStart, priority, className = "" }: NotchedFrameProps) {
  return (
    <figure className={`${styles.frame} bg-raised rounded-frame p-frame-pad ${className}`}>
      <div className={styles.media}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes="(min-width: 72rem) 70rem, 100vw"
          className="rounded-media object-cover animate-pour-in"
        />
      </div>
      {topEnd && <div className={`${styles.tab} ${styles.topEnd}`}>{topEnd}</div>}
      {bottomStart && <div className={`${styles.tab} ${styles.bottomStart}`}>{bottomStart}</div>}
    </figure>
  );
}
```

```css
/* app/components/NotchedFrame.module.css */
.frame {
  --r: var(--radius-media);
  --fill: var(--tone-raised);
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-frame-pad);
}

.media {
  position: relative;
  flex-basis: 100%;
  aspect-ratio: 4 / 5;
}

.tab {
  display: flex;
  gap: 0.5rem;
  background: var(--fill);
}
.bottomStart { order: 1; } /* mobile row: badge first, tiles at end */
.topEnd { order: 2; }

@media (width >= 40rem) {
  .media { aspect-ratio: 16 / 9; }

  .tab {
    position: absolute;
    padding: var(--spacing-frame-pad);
  }
  .tab::before,
  .tab::after {
    content: "";
    position: absolute;
    width: var(--r);
    height: var(--r);
  }

  /* Top-end tab: flush with the media's top and end edges. */
  .topEnd {
    top: var(--spacing-frame-pad);
    inset-inline-end: var(--spacing-frame-pad);
    padding-block-start: 0;
    padding-inline-end: 0;
    border-end-start-radius: var(--r);
  }
  .topEnd::before { /* left of the tab, on the media's top edge */
    top: 0;
    inset-inline-end: 100%;
    background: radial-gradient(circle at 0 100%, transparent var(--r), var(--fill) calc(var(--r) + 0.5px));
  }
  .topEnd::after { /* below the tab, on the media's end edge */
    top: 100%;
    inset-inline-end: 0;
    background: radial-gradient(circle at 0 100%, transparent var(--r), var(--fill) calc(var(--r) + 0.5px));
  }

  /* Bottom-start tab: flush with the media's bottom and start edges. */
  .bottomStart {
    bottom: var(--spacing-frame-pad);
    inset-inline-start: var(--spacing-frame-pad);
    padding-block-end: 0;
    padding-inline-start: 0;
    border-start-end-radius: var(--r);
  }
  .bottomStart::before { /* above the tab */
    bottom: 100%;
    inset-inline-start: 0;
    background: radial-gradient(circle at 100% 0, transparent var(--r), var(--fill) calc(var(--r) + 0.5px));
  }
  .bottomStart::after { /* right of the tab */
    bottom: 0;
    inset-inline-start: 100%;
    background: radial-gradient(circle at 100% 0, transparent var(--r), var(--fill) calc(var(--r) + 0.5px));
  }
}
```

The gradient centres assume left-to-right text. For RTL, mirror the `circle at` x-positions under `:dir(rtl)`.

## Accessibility

- `<figure>` wraps the photo. If the hero has no visible caption, the image `alt` carries the description.
- Tab contents are ordinary links (icon tiles) and keep their own focus rings. The tab gives them the frame fill as a background, so the espresso focus ring is still visible against milk.

## Don't

- Don't put text in a tab. It holds tiles or the badge only.
- Don't add more than two tabs, or place two tabs on the same edge.
- Don't put a shadow on the frame. It is separated from the oat surface by tone alone.
