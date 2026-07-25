# Task 4 Report: Rebuild Hero section

## What I implemented

Rewrote `components/sections/hero.tsx`:
- Kept `id="hero"` (was already present, verified as exact match for Task 3's ScrollTrigger contract).
- Replaced the eyebrow/h1/subhead copy verbatim with the finalized strings from `docs/plans/2026-07-24-total-redesign-content-spec.md` §1:
  - Eyebrow: `Sempre alerta. Sempre no alvo.`
  - `h1`: `Cada minuto de silêncio é uma venda indo embora.`
  - Subhead: `Agentes de IA humanizados da Hunter.AI atendem, qualificam e agendam no WhatsApp, Instagram e site — 24 horas por dia, sem perder o tom humano.`
- Applied the new Task 2 display scale to the headline: `text-display-xl` (clamp 2.75rem–5.5rem), paired with `font-display font-semibold text-glow` (the new glow-accent color token) instead of the old fixed `text-4xl sm:text-5xl text-zinc-50`. Chose `text-display-xl` over `text-display-2xl` because this Hero still carries an eyebrow badge, subhead, and CTA all above the fold in one viewport — `text-display-2xl`'s 8.5rem max would crowd/overflow that composition; `text-display-xl` still reads dramatically larger than the previous scale while leaving room for the rest of the stack.
- Removed the `<Image src="/symbol.svg" .../>` crosshair markup and its `next/image` import — this was Hero's own background visual, now superseded by the persistent `<ScrollSceneLoader />` rendered globally behind all sections (Task 3).
- Kept `WhatsAppCta` unchanged (label, position, above the fold).
- Kept the `usePrefersReducedMotion()`/`motionKey` entrance-animation pattern untouched (same `containerVariants`/`itemVariants`, same `initial={prefersReducedMotion ? false : "hidden"}`).
- Adapted the mouse-parallax effect: previously it transformed only the (now-removed) crosshair image. Since the brief said to adapt only if it directly conflicted with removed markup, I retained the same mouse-tracking state/RAF logic unmodified and re-targeted its `translate()` output onto the text content wrapper (`motion.div` holding eyebrow/h1/subhead/CTA) instead of a background image, so the interactive depth cue survives without duplicating the 3D scene's background role. `appliedParallax` still forces `{0,0}` under reduced motion / coarse pointers, so this remains fully inert in those cases — no behavior regression on the reduced-motion contract.

`app/page.tsx` required no changes: `<ScrollSceneLoader />` was already the first child before `<Hero />` (confirmed Task 3 wired it correctly), so it was included in the commit but not textually diffed.

## Skills invoked

- `frontend-design`: informed the decision to keep the headline dramatic-but-composed (avoid a `text-display-2xl` overflow with the eyebrow/subhead/CTA stack still in view) and to lean into the new `text-glow` color token for a "spectacular first glance" feel.
- `motion-design`: confirmed the existing stagger/duration/easing (0.5s easeOut, 0.12s stagger) already matches a Premium/Corporate personality appropriate for this brand register — no changes needed, and validated that re-targeting the parallax transform to the whole content block (rather than adding new motion) keeps the "no more than what's needed" simplicity principle.
- `tailwind-patterns`: confirmed v4's CSS-first `@theme` tokens (`--text-display-xl`, `--color-glow`) auto-generate the `text-display-xl` and `text-glow` utility classes used, and flagged the redundant `text-zinc-50 text-glow` conflict I initially wrote, which I then removed in favor of `text-glow` alone.
- `shadcn` MCP: not needed — no new primitive was introduced (headline/eyebrow/CTA are unchanged component types, WhatsAppCta already exists).

## Verification performed

- `npm run build`: clean (Turbopack build, TypeScript check, static generation all pass with no errors/warnings beyond the pre-existing multi-lockfile workspace-root warning, unrelated to this change).
- `npx eslint components/sections/hero.tsx app/page.tsx`: no errors.
- `npm run dev` + `curl`: confirmed the rendered HTML contains `id="hero"`, the new headline text (`Cada minuto de silêncio`), the new eyebrow (`Sempre alerta`), and the correct `wa.me/5511999999999` CTA link.
- Playwright/browser screenshot verification was attempted via the `webapp-testing` skill but Python is not available in this environment's PATH (`python`, `python3`, `py` all failed to resolve), so I could not capture a rendered screenshot or automate the `prefers-reduced-motion: reduce` emulation check in-browser. I verified the reduced-motion contract by code inspection instead (see below) rather than a live browser assertion.
- Reduced-motion verification (code-level): `usePrefersReducedMotion()` and its `motionKey` remount pattern are untouched by this change. `appliedParallax` is still computed as `prefersReducedMotion ? {x:0,y:0} : parallax`, and the mouse-move listener still early-returns when `prefersReducedMotion` is true, so the content wrapper's `translate()` is always `translate(0px, 0px)` under reduced motion — a no-op, matching prior behavior exactly.

## Files changed

- `components/sections/hero.tsx` (rewritten copy, display scale, removed crosshair image/import, re-targeted parallax)
- `app/page.tsx` (no diff — already correct from Task 3, included per task instructions)

## Self-review findings

- `id="hero"` present, exact match: confirmed.
- Headline/subhead copy pasted verbatim from `docs/plans/2026-07-24-total-redesign-content-spec.md` §1: confirmed against source.
- Old particle-field/crosshair markup and `next/image` import fully removed, no dead imports: confirmed (`Image` import deleted along with its only usage).
- `prefers-reduced-motion` still fully suppresses Hero's own entrance animation: confirmed by code inspection (see Verification above); could not confirm via live browser toggle due to missing Python/Playwright runtime in this environment.
- `npm run build` passes cleanly: confirmed.

## Issues or concerns

- Could not run the in-browser Playwright verification requested in step 4 of the task (screenshot + live `prefers-reduced-motion` toggle) because Python is unavailable in this shell's PATH. Static/code-level verification was substituted; the underlying reduced-motion logic is unchanged from the prior, presumably-already-verified implementation, so risk is low, but flagging this as a verification gap rather than silently claiming full browser verification.

## Fix round 1

### Findings addressed

1. **[IMPORTANT] Parallax was scoped to the entire content wrapper, including `WhatsAppCta`** — the CTA button physically shifted (~±19px) toward the cursor, an unusual "moving target" UX pattern for a primary CTA.
2. **[MINOR] `transition-transform duration-300 ease-out` on the same parallax-transformed element fought the RAF-throttled `setState` driving `transform`** — the CSS transition and the per-frame state update raced each other, risking laggy/rubber-banding motion instead of smooth 1:1 cursor tracking.

Both findings were about the same parallax logic, fixed together in one coherent change.

### What changed

In `components/sections/hero.tsx`:

- The outer `motion.div` (the stagger container, `key={motionKey}`, `containerVariants`) no longer carries the parallax `style={{ transform: ... }}` or the `transition-transform duration-300 ease-out` classes. It now only handles layout (`mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center`) and the entrance-animation orchestration — untouched.
- A new plain `<div>` (not a `motion` component, no framer-motion variants of its own) now wraps only the eyebrow `motion.span`, `motion.h1`, and `motion.p` — i.e., exactly the "eyebrow/headline/subhead" content named in the finding. This div is the sole element carrying the parallax `style={{ transform: `translate(${appliedParallax.x}px, ${appliedParallax.y}px)` }}`, with no CSS transition classes attached (RAF-throttled state is now the sole source of smoothing).
- The `motion.div variants={itemVariants}` wrapping `WhatsAppCta` is now a sibling of the new parallax div (both direct children of the stagger container), not a descendant of it — so the CTA participates in the same staggered entrance animation as before (framer-motion's stagger orchestration propagates through context regardless of intermediate plain-DOM nesting) but never receives the parallax `transform`. `WhatsAppCta`'s label, className, and link behavior are unchanged.
- `appliedParallax` (still `prefersReducedMotion ? {x:0,y:0} : parallax`, still gated on `window.matchMedia("(pointer: fine)").matches` in the mousemove-listener effect) is unchanged and now simply targets the new inner div instead of the old outer wrapper — reduced-motion/coarse-pointer zeroing still applies identically, just to a narrower (correct) element.

### Commands run and output

- `npm run build` — clean: `Compiled successfully`, TypeScript check passed, all 4 static pages generated, no new warnings (only the pre-existing multi-lockfile workspace-root warning, unrelated).
- `npx eslint components/sections/hero.tsx` — no output, i.e., zero errors/warnings.

### Manual re-verification (code inspection)

- The CTA's `motion.div` (wrapping `WhatsAppCta`) has no `style` prop and no transform-related class — confirmed it is a sibling of, not nested inside, the parallax-transformed div. It no longer receives `appliedParallax`.
- The parallax-transformed inner `<div>` has only `className="flex flex-col items-center gap-6"` — no `transition-transform`/`duration-*`/`ease-*` classes remain on it or on the outer stagger container.
- `appliedParallax` computation and the `prefersReducedMotion` / `pointer: fine` gating in the mousemove effect are byte-for-byte unchanged from before this fix — reduced-motion and coarse-pointer users still always render the inner div at `translate(0px, 0px)`.

### Files changed

- `components/sections/hero.tsx` (parallax re-scoped off `WhatsAppCta`, conflicting CSS transition removed)
- `.superpowers/sdd/2026-07-24-total-redesign/task-4-report.md` (this section appended)
