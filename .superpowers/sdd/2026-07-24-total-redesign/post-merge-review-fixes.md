# Post-review fixes — Total Redesign branch

Three findings from an independent post-Task-14 review pass, fixed before final merge.

## Fix 1 (IMPORTANT) — reduced-motion toggle mid-scroll froze the scene mid-morph

File: `components/visuals/scroll-scene.tsx`

Root cause: `useFrame` unconditionally early-returns the instant `prefersReducedMotion`
is true, so nothing ever recomputed `scene.positions`/`scene.colors` after the
`useGSAP` reduced-motion branch pinned `progress.current.value = 0`. Combined with
`<Canvas frameloop="demand">` kicking in at the same instant, the particle field
stayed frozen at whatever mid-morph pose it was showing when the OS preference
flipped.

Change:
- Extracted the blend/color-recompute logic that used to live inline inside
  `useFrame` (the `scene.targets[i0]`/`scene.targets[i1]` interpolation +
  `writeColors` call) into a shared `computeParticleFrame(scene, m)` helper that
  writes into the same in-place `Float32Array` buffers and returns `{ i0, i1, f }`.
  `useFrame` now calls this helper instead of duplicating the loop.
- In the `useGSAP` effect's reduced-motion branch, right after
  `progress.current.value = 0`, added a synchronous call
  `computeParticleFrame(scene, 0)` (blend factor resolves to `f = 0`, so this
  writes the exact state-0 "hero resting" positions, no partial blend), then
  flagged `geometry.attributes.position`/`.color`'s `needsUpdate = true` and set
  `materialRef.current.opacity = scene.opacities[0]`.
- Imported `invalidate` from `@react-three/fiber` (a root-agnostic global
  invalidate, confirmed via `node_modules/@react-three/fiber/dist/declarations/src/core/loop.d.ts`)
  and called it after the resync so a frame is guaranteed to draw even though
  `frameloop` flips to `"demand"` on the very same render.

Verification (code-level, reasoned through — no browser available in this pass):
- `computeParticleFrame(scene, 0)`: `clamped = 0`, `i0 = 0`, `i1 = min(1, LAST) = 1`,
  `f = smoothstep(0 - 0) = 0`. The blend loop `pos[k] = a[k] + (b[k]-a[k])*f`
  reduces to `pos[k] = a[k] = scene.targets[0][k]` regardless of scroll position
  at the moment of toggling — i.e. always resolves to the exact hero resting
  frame, never a partial blend of whatever state was mid-morph.
- This runs synchronously inside the `useGSAP` effect (which fires via
  `useLayoutEffect` under the hood), so it executes before the next paint,
  and `invalidate()` guarantees R3F schedules that paint under
  `frameloop="demand"`.
- The non-reduced-motion path (`useFrame`'s call to `computeParticleFrame(scene, m)`
  with the live scroll-driven `m`) is behaviorally unchanged — same math, just
  no longer duplicated inline.

## Fix 2 (MINOR) — toggling reduced-motion OFF mid-session flickered already-visible sections

Files: `components/sections/problema.tsx`, `services.tsx`, `trust.tsx`, `prova.tsx`,
`faq.tsx`, `final-cta.tsx`.

Root cause: every `whileInView`/`viewport={{ once: true }}` element was keyed
`key={`...-${motionKey}`}`, forcing a full remount (and thus a fresh
`initial="hidden"` opacity-0 flash) on *every* reduced-motion toggle, not just
the first-render SSR/hydration race the `motionKey` trick exists to solve (see
`hooks/use-prefers-reduced-motion.ts`'s doc comment).

Change: removed the `key={...motionKey...}` prop from all `whileInView` elements
in the six files above (and removed the now-unused `motionKey` from each
component's `usePrefersReducedMotion()` destructure to keep lint clean). The
`initial={prefersReducedMotion ? false : "hidden"}` conditional is untouched, so
reduced motion still fully suppresses the fade-in on first mount — Framer Motion
just no longer force-remounts on later toggles, and since `initial` is only
evaluated at mount, a later change to `prefersReducedMotion` while the section
is already visible (opacity 1) is a no-op rather than a visible reset.

Hero.tsx (`animate="visible"`, above-the-fold) was left untouched — it still
uses `key={motionKey}` since it genuinely needs the remount to catch the
SSR/hydration race that `animate` (unlike `whileInView`) can't re-trigger on
its own.

Verification: `Grep` confirms `hero.tsx` is the only section still keying on
`motionKey` (`key={motionKey}` at line 76, paired with `animate="visible"` at
line 78); `final-cta.tsx`'s equivalent `key={motionKey}` on its
`whileInView`/`viewport={{ once: true }}` container was removed along with its
stale comment.

## Fix 3 (MINOR) — FAQ Q4 grammar

File: `components/sections/faq.tsx`

Changed `"...então a experiência não parece com um robô decorado."` to
`"...então a experiência não parece um robô decorado."` (removed "com" —
`parecer` as a linking verb takes a bare predicate; `parecer-se com` is the
reflexive comparison construction, not applicable here). No other text in the
file was touched.

Verification: `faqEntries` is the single source of truth for both the visible
accordion (`entry.answer`) and the `faqSchema` `FAQPage` JSON-LD
(`mainEntity: faqEntries.map(...)`), so the JSON-LD text updates automatically.
Confirmed via `Grep` that the string "robô decorado" now appears exactly once
in the file (inside the `faqEntries` array), proving there's no separate
hard-coded copy of this answer that could drift out of sync.

## Verification (Definition of Done)

- `npm run lint` — 0 problems.
- `npm run build` — compiled successfully, all 7 routes prerendered as static
  content, no TypeScript errors.
