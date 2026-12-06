# Toast

A short confirmation that something happened: *Added French Roast to cart*, *Address saved*. It uses the **espresso** tone, so it reads as a small receipt slip.

## Spec

| Part | Spec |
|---|---|
| Container | `data-tone="espresso"`, `rounded-card px-5 py-4`, `max-w-[40ch]`, fixed `bottom-6 inset-x-gutter sm:inset-x-auto sm:end-6` |
| Text | `text-small text-fg`. One sentence that repeats the action's verb. |
| Action | Optional `ghost` button in `text-mint-300`, for example *View cart* |
| Enter / exit | Rise 8px and fade in over 200ms `ease-pour`. Fade out over 120ms. Reduced motion: appear instantly. |
| Lifetime | 5s, paused on hover or focus. Toasts with an action stay until dismissed or 10s. |
| Stack | At most two. A new one replaces the oldest. |

## Accessibility

- Render into one persistent `role="status"` (`aria-live="polite"`) region in the root layout. Never use `role="alert"` for confirmations.
- Errors are not toasts. They belong next to the thing that failed (see [form field](./form-field.md)).
- Toasts never take focus.

## Implementation

Use a tiny `"use client"` context (`ToastProvider` in `app/layout.tsx`) that exposes `toast(message, action?)`. There is no third-party dependency.
