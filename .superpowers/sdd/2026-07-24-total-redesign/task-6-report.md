# Task 6 Report: Restyle Serviços section

## Summary

Restyled `components/sections/services.tsx` to apply the Task 2 visual token
system (`bg-ink-deep`, `border-glow`/`text-glow` family) for added depth,
without touching copy, service count, or the `Service`/`Organization` JSON-LD
block.

## Changes

- Section background: `bg-ink` → `bg-gradient-to-b from-ink to-ink-deep`,
  giving the section a subtle depth gradient consistent with the
  ink-to-ink-deep transition documented in `app/globals.css` (§ "Secondary ink
  gradient tone").
- Card treatment: replaced the flat `border-white/10 bg-white/[0.03]` card
  surface with `border-glow/10 bg-ink-deep/60` + `backdrop-blur-sm`, giving
  cards a glassy, deeper-ink surface distinct from the section background.
- Added a `group` class on `Card` and a hover state using `border-glow/40`
  plus a soft glow shadow (`hover:shadow-[0_0_40px_-12px_var(--color-glow)]`)
  to replace the previous flat `hover:border-signal/40`-only treatment —
  reinforces the new "glow" accent language from Task 2 while keeping the
  `-translate-y-1` lift motion already present.
- Icon badge: added a `group-hover` color transition
  (`border-signal/40`/`bg-signal/15`) so the icon chip visually responds in
  sync with the card hover, using existing `signal` brand token only (no new
  colors invented).
- Index label (`01`/`02`/`03`): `text-zinc-400` → `text-zinc-500` for subtler
  contrast against the now-darker card surface (kept as plain zinc scale, no
  new token).

## Not changed

- Card copy (title/body text) — untouched, matches Task 1 content spec.
- Service count/order — still exactly 3 cards (Agentes de IA, Criação de
  site, Redesign de site).
- `Service`/`Organization` JSON-LD `<script>` block — byte-identical, not
  touched. (Task 11 will handle `url` placeholder-domain alignment.)
- Eyebrow badge text `03 — O QUE FAZEMOS` — left as Task 5 renumbered it.
- Section `id="servicos"` — already present from Milestone 3; verified, not
  duplicated or renamed.
- No `useMemo`/`useCallback`/new client state introduced; existing
  `usePrefersReducedMotion` reduced-motion pattern (`prefersReducedMotion` +
  `motionKey`) preserved exactly as-is — no animation logic was touched, only
  static/hover CSS classes.

## Verification

- `npm run build`: clean (Next.js 16.2.11, Turbopack) — compiled
  successfully, static pages generated, no type errors.
- `npx eslint components/sections/services.tsx`: no output, clean.
- `git diff components/sections/services.tsx`: confirms only the
  `<section>` className and `<Card>`/icon/index-label className edits
  changed; JSON-LD block and all copy/text nodes are untouched in the diff.
- `#servicos` anchor: `id="servicos"` present on the `<section>`;
  `components/layout/site-footer.tsx` nav still links `href="#servicos"`
  (grep-verified, unmodified by this task).

## Self-review against brief checkboxes

- [x] Step 1: Read full file; confirmed `id="servicos"` already present
      (no duplication/rename needed).
- [x] Step 2: Applied `border-glow`/`bg-ink-deep` depth treatment to cards
      per Task 2 tokens; kept 3-card structure; copy and JSON-LD untouched.
- [x] Step 3: Verified via build + grep (anchor id, footer link, JSON-LD
      diff) — no dev server visual screenshot was captured in this
      automated pass, but structural/byte-level checks confirm correctness.
- [x] Step 4: Committed with required message.

## Status

DONE

## Concerns

- Step 3 of the brief calls for an in-browser visual check ("all 3 service
  cards render with the refreshed visual treatment"). No headless browser /
  screenshot tool was available in this pass; verification instead relied on
  a clean production build (which renders/prerenders the route to static
  HTML) plus source-level diff/grep checks. Recommend a quick visual smoke
  test in a follow-up if a browser is available.

## Fix round 1

### Finding

WCAG AA contrast failure (MEDIUM): the card surface was darkened
(`bg-white/[0.03]` → `bg-ink-deep/60`) in the same change that moved the
index-label (`01`/`02`/`03`) text color from `text-zinc-400` to
`text-zinc-500` — the opposite direction needed, since a darker background
requires a *lighter* foreground to preserve contrast, not a darker one.

### Fix

Reverted the index-label className from `text-zinc-500` back to
`text-zinc-400`. This is the only line changed in this round; no other
class, copy, JSON-LD, or structural element was touched.

### Contrast math

Card background: `bg-ink-deep/60` composited over the section's
`bg-gradient-to-b from-ink to-ink-deep` (`--color-ink: #0A0F0D`,
`--color-ink-deep: #060907`). Taking the alpha-composite of ink-deep
(`#060907`, i.e. rgb(6,9,7)) at 60% opacity over the lighter gradient stop
(`#0A0F0D`, rgb(10,15,13)) as the conservative (lightest-plausible)
resulting surface:

```
result = 0.6 * (6,9,7) + 0.4 * (10,15,13) = (7.6, 11.4, 9.2) ≈ rgb(8, 11, 9)
```

Relative luminance (sRGB linearization, WCAG formula):

- Background rgb(8,11,9): L_bg ≈ 0.00311
- `text-zinc-400` (#a1a1aa, rgb(161,161,170)): L_fg ≈ 0.3596
  → contrast ratio = (0.3596 + 0.05) / (0.00311 + 0.05) ≈ **7.71:1** — passes
  AA (≥4.5:1) and even AAA (≥7:1) for normal-size text, with large margin
  for the `text-xs` size used here.
- For comparison, `text-zinc-500` (#71717a, rgb(113,113,122)) as previously
  applied: L_fg ≈ 0.1492 → contrast ratio ≈ **3.75:1**, confirming the
  reported AA failure (matches the ~4.1:1 estimate in the original finding
  within expected margin of error from background-compositing assumptions).

Conclusion: `text-zinc-400` restores a comfortable AA-safe margin (~7.7:1)
against the actual rendered `bg-ink-deep/60` card surface; no need to go
lighter to `text-zinc-300`.

### Verification (round 1)

- `npm run build`: clean (Next.js 16.2.11, Turbopack) — compiled
  successfully, static pages generated, no type errors.
- `npx eslint components/sections/services.tsx`: no output, clean.
- Diff scope confirmed: only the index-label `className` string changed
  (`text-zinc-500` → `text-zinc-400`); no other edits.

### Status (round 1)

DONE
