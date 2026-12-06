# Footer

The board doesn't show a footer. This one closes the page in the **espresso** tone, which the board only hints at in its top bar.

## Anatomy (lg)

```
data-tone="espresso"
┌──────────────────────────── sheet ────────────────────────────┐
│ (Brew&Co)                Shop          Café         Help        │
│ 14 Mill Street           Coffee        Menu         Delivery    │
│ Open 7–5 daily           Brew gear     Food         Returns     │
│                          Gift cards    Our story    Contact     │
│ ───────────────────────────────────────────────────────────── │  border-rule (espresso-600)
│ Newsletter: [ email            ] [ Subscribe ]                  │
│ © 2026 Brew & Co                     Privacy    Terms           │
└────────────────────────────────────────────────────────────────┘
```

## Spec

| Part | Spec |
|---|---|
| Container | `<footer data-tone="espresso">`, `py-section-sm`, content in the sheet |
| Columns | `grid gap-10 md:grid-cols-4`. The first column holds the logo wordmark (56px) and the café address and hours in `text-small text-fg-muted`. |
| Column titles | `<h2>` styled `text-label uppercase text-fg-muted mb-4`. They are real headings for navigation but quiet in style, the one place an `h2` isn't display type. |
| Links | `text-small text-fg`, underline on hover, `py-1.5` for touch spacing |
| Divider | `border-t border-rule my-10` |
| Newsletter | [Form field](./form-field.md) inline variant. The field stays white and the button is `on-dark`. |
| Legal row | `text-micro text-fg-muted` |
