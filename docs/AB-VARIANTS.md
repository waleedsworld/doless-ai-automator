# A/B Landing Hero Variants

The landing page (`/`) ships two hero treatments that can be toggled with a URL
query parameter, so marketing can run an A/B test without a redeploy or a
feature-flag service.

## How to use

| URL | Variant | Hero shown |
| --- | ------- | ---------- |
| `/` | `a` (control, default) | `HeroSection` — centered stack, "Work Smarter, Not Harder." |
| `/?variant=b` | `b` (experimental) | `HeroSectionB` — left-aligned split, "Stop clicking. Start delegating." |
| `/?variant=anything-else` | falls back to `a` | control (fails safe) |

The matcher is case-insensitive (`?variant=B` works) and any value other than
`b` resolves to the control, so a malformed link never breaks the page.

## What differs in variant B

- **Headline** — outcome-led "Stop clicking. **Start delegating.**" instead of
  the control's "Work Smarter, Not Harder."
- **Layout** — a two-column split (copy on the left, a live "agent run"
  terminal preview on the right with floating stat chips) instead of the
  centered single column with three feature cards.
- **CTA** — a dual call to action: primary **"Automate my first task"** plus a
  secondary ghost **"Watch 60-sec demo"**, versus the control's single
  "Try DoLessWork Free" button.

## Implementation

- `src/hooks/useVariant.ts` — reads `?variant=` from the current route and
  returns `"a" | "b"`.
- `src/components/HeroSectionB.tsx` — the experimental hero (new file; the
  control `HeroSection.tsx` is untouched).
- `src/pages/Index.tsx` — chooses the hero:
  `{variant === "b" ? <HeroSectionB /> : <HeroSection />}`.

Only the hero swaps; the rest of the page (features, testimonials, CTA, footer)
is shared across both variants.

## Verified

Built with `npm run build` and served via `npm run preview`. Confirmed with a
headless Chromium pass:

- `/` → h1 "Work Smarter, Not Harder.", CTA "Try DoLessWork Free"
- `/?variant=b` → h1 "Stop clicking. Start delegating.", CTAs
  "Automate my first task" + "Watch 60-sec demo"
- `/?variant=xyz` → falls back to the control hero
