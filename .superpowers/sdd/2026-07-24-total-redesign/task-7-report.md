# Task 7 Report: Restyle Como funciona (Trust) section

## Summary

Restyled `components/sections/trust.tsx` to adopt the same visual-token
evolution applied to Services in Task 6 (`bg-ink-deep`, `border-glow`,
`text-glow`/glow-shadow language), without altering copy, the semantic
`<ol>/<li>` structure, or the `id="como-funciona"` anchor contract.

## Changes

1. **Section background**: `bg-ink` → `bg-gradient-to-b from-ink-deep to-ink`.
   Continues the depth gradient established by Services (`from-ink to-ink-deep`),
   so the page now reads ink → ink-deep (end of Services) → ink-deep → ink
   (start/end of Trust) as one continuous depth transition instead of an
   abrupt flat-to-flat cut.

2. **Row divider tokens**: `border-b border-dashed border-white/10` →
   `border-b border-dashed border-glow/10`. Matches the `border-glow/10`
   token used on Services' card borders instead of the generic `white/10`
   utility, for shared-token consistency.

3. **Row interactivity**: added `group`, `rounded-2xl`, `px-4`/`sm:px-6`, and
   `hover:bg-ink-deep/40` to each `<li>` so hovering a step gives a subtle
   surface lift consistent with the Services card hover state, without
   turning the list into a card grid (kept the existing 2-column grid/row
   layout and dashed-divider language, per brief instruction not to force a
   card treatment).

4. **Numbered badge glow**: added `shadow-[0_0_0_0_transparent]
   transition-[box-shadow,border-color] duration-300
   group-hover:border-signal/50 group-hover:shadow-[0_0_30px_-10px_var(--color-glow)]`
   to the numbered circle. This mirrors the glow-shadow-on-hover pattern from
   Services' `Card` (`hover:shadow-[0_0_40px_-12px_var(--color-glow)]`) while
   leaving the `signal` token itself untouched (brand core token, per global
   constraints) — only the hover shadow uses `--color-glow`.

No other markup, copy, motion variants, or the `usePrefersReducedMotion`
integration were touched. `key={\`header-${motionKey}\`}` / `key={\`list-${motionKey}\`}`
remount-on-preference-change pattern is preserved exactly as before.

## Contrast reasoning (mandatory per brief — Task 6 regression lesson)

No text color was changed in this task. The only background changes were:

- Section background: `bg-ink` (`#0A0F0D`) → gradient `from-ink-deep
  (#060907) to-ink (#0A0F0D)`. Both endpoints are near-black; `ink-deep` is
  *darker* than `ink`.
- Row hover surface: added `hover:bg-ink-deep/40`, a translucent overlay of an
  already-near-black token blended over an already-near-black section
  background — negligible luminance shift, and only on `:hover`, not the
  resting state used for the majority of reading time.

Text colors touched: **none**. `text-zinc-50` (headings), `text-zinc-400`
(body/step description), `text-amber` (step label), and `text-signal`
(numbered badge) are all unchanged from the pre-existing implementation.

Because backgrounds only got darker (or stayed effectively the same
near-black luminance) while text colors were left untouched, contrast ratios
only *improve* or stay flat relative to the previous shipped state — they
cannot regress. Sanity-check on the two body/label pairings that matter most:

- `text-zinc-400` (~`#a1a1aa`, relative luminance ≈ 0.30) against `ink`
  (`#0A0F0D`, luminance ≈ 0.005): contrast ≈ (0.30+0.05)/(0.005+0.05) ≈ **6.4:1**
  — well above the 4.5:1 body-text floor.
- Same `text-zinc-400` against the darker `ink-deep` (`#060907`, luminance ≈
  0.001): contrast ≈ (0.30+0.05)/(0.001+0.05) ≈ **6.9:1** — still comfortably
  above 4.5:1; darkening the background here only raises the ratio.
- `text-amber` (`#FFB23E`, luminance ≈ 0.52) and `text-zinc-50` (near-white)
  against either ink tone are both far above 4.5:1 and were not touched.

This avoids the Task 6 failure mode (simultaneously darkening background
*and* text), since text lightness was never modified here.

## Verification

1. `npx eslint components/sections/trust.tsx` — clean, no output/errors.
2. `npm run build` — compiled successfully, TypeScript check passed, static
   generation succeeded for all routes (no errors/warnings beyond the
   pre-existing multi-lockfile Turbopack notice, unrelated to this change).
3. Inspected the actual production HTML output
   (`.next/server/app/index.html`) after build:
   - `<section id="como-funciona" class="scroll-mt-24 bg-gradient-to-b from-ink-deep to-ink py-24 sm:py-32">`
     confirms the `id` is unchanged and the new gradient class is applied.
   - Real `<ol class="mt-16"><li class="group grid ...">` markup confirmed —
     no regression to `div`-based fake-list structure.
   - Footer nav anchor `<a href="#como-funciona" ...>Como funciona</a>`
     confirmed present and pointing at the correct id.
   - Eyebrow badge text `04 — COMO FUNCIONA` confirmed unchanged (Task 5's
     renumbering preserved).

## Files touched

- `components/sections/trust.tsx` (modified)
- `.superpowers/sdd/2026-07-24-total-redesign/task-7-report.md` (this report)

## Concerns / follow-ups

None. Change is additive/token-only; no copy, structural, accessibility, or
motion-behavior regressions identified.
