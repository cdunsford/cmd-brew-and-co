---
name: optimize-image
description: Download an image from a URL (Pexels, Unsplash or any stock site), resize it for the web and convert it to webp in public/images so the site serves it locally. Use when adding or replacing a photo, when asked to download, optimise, localise or convert stock images to webp, or when a photo in app/data/images.ts still points at an external URL.
---

# Optimize image

Downloads an image, shrinks it to a maximum width (never enlarges it), converts it to webp and saves it as `public/images/<name>.webp`. The site then serves it locally through `next/image`, which still generates the smaller responsive sizes.

## Usage

Run from the project root.

One image:

```
node .claude/skills/optimize-image/scripts/optimize-image.mjs <url> <name>
```

Many images: write a JSON file of `{ "name": "url" }` pairs to the scratchpad (not the project), then:

```
node .claude/skills/optimize-image/scripts/optimize-image.mjs --batch <file.json>
```

Options:

| Option | Default | Notes |
| --- | --- | --- |
| `--width <px>` | `1920` | Maximum width. Fine for full-width heroes; use less only for images that are always small. |
| `--quality <n>` | `80` | webp quality 1–100. |
| `--out <dir>` | `public/images` | Keep the default so paths stay `/images/<name>.webp`. |
| `--force` | off | Existing files are skipped unless this is set. |

The script prints `name  WxH  originalKB -> webpKB  path` per image and exits non-zero if any image failed (a batch carries on and lists the failures at the end).

## Rules

- **Name**: kebab-case (`a-z`, `0-9`, hyphens). For menu items use the item's slug; for other photos use a short descriptive name (`hero`, `barista-pour`).
- **Source URL**: use the original file, not a thumbnail. For Pexels that is `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg` with no query string. For Unsplash use the photo's download URL.
- Only use images whose licence allows it (Pexels and Unsplash licences do). Keep the Pexels credit in `app/components/Footer.tsx`.

## After running

1. Add or update the entry in `app/data/images.ts` with `local("<name>", "<alt text>")` and a `// Pexels #<id>` (or source) comment. Write real alt text describing the photo.
2. Do not add new `remotePatterns` to `next.config.ts`; local images under `/images/**` are already allowed by `images.localPatterns`.
3. Check the page in the browser: the image should load from `/_next/image?url=%2Fimages%2F...`.
