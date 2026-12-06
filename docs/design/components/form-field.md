# Form field

The board has no forms. These rules extend its vocabulary (mono, small radius, flat) to inputs for the newsletter, checkout and account.

## Anatomy

```
Email address                       ← label: text-small, text-fg, sentence case, above
┌────────────────────────────────┐
│ you@example.com                │  ← input: h-control, bg-white, 1.5px sand-600 border, rounded-control
└────────────────────────────────┘
We'll send one email a month.       ← help: text-small text-fg-muted
```

## Spec

| Part | Spec |
|---|---|
| Label | `<label htmlFor>`, `text-small text-fg mb-2 block`, sentence case. Not caps, because labels are read, not scanned. |
| Input | `h-control w-full rounded-control bg-white px-3 text-body text-espresso-950 border-[1.5px] border-sand-600` |
| Placeholder | `placeholder:text-espresso-600`. Only for an example format, never instead of a label. |
| Hover | `border-espresso-600` |
| Focus | `outline-focus` from base styles plus `border-espresso-800` |
| Error | `border-cherry-600`, `aria-invalid="true"`, message in `text-small text-cherry-600 mt-2` linked through `aria-describedby`. The message starts with what is wrong, then how to fix it. |
| Disabled | `bg-oat-200 text-espresso-600 cursor-not-allowed` |
| Select / textarea | Same box. Textareas have `min-h-32 py-2.5`. Selects use a custom 1.5px chevron in `currentColor`. |
| Checkbox / radio | 20px box, `rounded-tag` (checkbox) or round, `accent-espresso-800`, with the label to the right in `text-body` |

On roast or espresso tones, keep fields white. They are separate objects, not part of the tone.

## Inline form (newsletter)

Field and `primary` button sit side by side on `sm` and up (`flex gap-2`), and stack below. The button keeps its own label: *Subscribe* becomes *Subscribed* after submit, with a polite live region saying "Subscribed. Look out for the first email on Tuesday."

## Implementation notes

- Use React 19 `<form action={serverAction}>` with `useActionState` for errors. Only the field component that reads the state needs `"use client"`.
- Validate on submit and on blur, never on every keystroke.
- `autocomplete` attributes are required on checkout and account fields.
