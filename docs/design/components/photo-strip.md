# Photo strip

Four portrait photos in a tight row under a centred display title, as in the board's "Brew. Pair. Enjoy." section. It shows the café side: drinks, the kitchen and plates.

## Spec

| Part | Spec |
|---|---|
| Grid | `<ul className="grid grid-cols-2 gap-2 md:grid-cols-4">`. The gap is tight on purpose (8px), so the strip reads as one object. |
| Tile | `relative aspect-[4/5] overflow-hidden rounded-card`. The radius is a step down from `media` because the tiles are small. |
| Image | `next/image` with `fill`, `object-cover`, `sizes="(min-width: 48rem) 25vw, 50vw"` |
| Caption | Optional. Shown **below** the tile, never over it: `text-small text-fg-muted mt-2`. If any tile has a caption, all four need one. |
| Link | If a tile links to a menu item, the whole tile is the link and the caption is its accessible name. |

## Order

The strip tells a sequence in reading order: **drink → making → savoury plate → sweet or second plate**. Keep the hands-at-work photo second. It stops the row from looking like a catalogue.

## Don't

- No hover zoom, overlay gradients or text on photos.
- Don't mix landscape crops into the strip. Recrop to 4:5.
