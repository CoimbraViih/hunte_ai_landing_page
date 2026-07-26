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

## Fix round 2

Two real issues found in an independent review of the `6e42739` fix commit above,
fixed here (not redoing prior work).

### Fix A (HIGH) — camera never reset when reduced motion is toggled ON mid-scroll

File: `components/visuals/scroll-scene.tsx`

Root cause: the previous round's reduced-motion resync (`computeParticleFrame(scene, 0)`
+ `invalidate()`, added inside the `useGSAP` effect's reduced-motion branch) only
reset particle positions/colors/opacity. The camera lerp/damp toward the
scroll-driven target lives entirely inside `useFrame`
(`state.camera.position.x/y/z += (target - current) * damp`, then
`state.camera.lookAt(0, 0, 0)`), and that whole block is skipped by `useFrame`'s
`if (prefersReducedMotion) return;` early-return. So a mid-scroll toggle left
the camera wherever it had drifted to (e.g. `[0.5, 0.25, 6.2]` for "problema",
`[0, 0, 7.6]` for "contato") — the particle shape reset to the hero pose, but
the camera kept looking at it from the wrong position/distance.

Change:
- Added `useThree` to the `@react-three/fiber` import.
- Called `const { camera } = useThree();` at the top of `ParticleSystem`, so the
  camera object is available outside `useFrame` (it wasn't referenced anywhere
  else in the component before).
- In the same reduced-motion branch of `useGSAP` where `computeParticleFrame`/
  `invalidate()` run, added `camera.position.set(...scene.cameras[0]); camera.lookAt(0, 0, 0);`
  before `invalidate()`, so a single re-render shows both the correct particle
  shape and the correct camera pose. `scene.cameras[0]` is the same array
  `buildCameras()` already produces for the hero state (and already respects
  the mobile fixed-z override), so this reuses existing data rather than
  hardcoding a duplicate camera literal.
- Added `camera` to the `useGSAP` effect's `dependencies` array alongside
  `prefersReducedMotion`, since the callback now closes over it.

Verification (reasoned through, no browser in this pass): this branch runs
synchronously inside `useGSAP` (a `useLayoutEffect` under the hood), so the
camera position is set before the next paint, and the existing `invalidate()`
call (unchanged) guarantees R3F actually schedules that paint under
`frameloop="demand"`. The non-reduced-motion path (`useFrame`'s lerp/damp
block) is untouched — same math, still runs every frame when reduced motion
is off.

### Fix B (IMPORTANT) — removing `key={motionKey}` reintroduced the SSR/hydration race for the common case

Files: `hooks/use-prefers-reduced-motion.ts`, and the six section files that
had `key={...motionKey...}` removed in the previous round: `problema.tsx`,
`services.tsx`, `trust.tsx`, `prova.tsx`, `faq.tsx`, `final-cta.tsx`.

Root cause: the previous round removed the remount key entirely to stop a
flicker on live OS-preference toggles. But `motionKey` (as it existed then)
was `prefersReducedMotion ? "reduced-motion" : "motion"` — a live mirror of
the OS preference, changing every single time it toggled, not just once at
first resolution. Removing the key entirely also removed the fix for the
*original*, far more common bug this whole mechanism exists to prevent: a
page load where `prefers-reduced-motion: reduce` is already set. On that first
render `prefersReducedMotion` is still the default `false` (state hasn't
resolved yet), so these six sections' `motion` elements mount with
`initial="hidden"`; the `useLayoutEffect` in the hook then flips
`prefersReducedMotion` to `true`, but Framer Motion only evaluates `initial`
at mount, so without a forced remount the section still played its full
fade/slide-up transition the first time it scrolled into view, even though
the user's OS explicitly asked for no motion.

Change: rather than just re-adding the old key (which would reintroduce Fix
2's original flicker on live toggles), turned `motionKey` into a one-time
latch in `hooks/use-prefers-reduced-motion.ts`:
- Replaced the two independent `useState` calls with a single
  `ResolvedState { prefersReducedMotion, hasResolved }` state object, updated
  by one `setState` call inside `handleChange` (both the synchronous
  first-call path and the `'change'`-listener path share it — this also
  avoids an `react-hooks/set-state-in-effect` lint error from an earlier
  attempt that called two separate `setState`s directly in the effect body).
- `hasResolved` starts `false` and flips to `true` on the very first
  `handleChange()` call (which runs synchronously inside the `useLayoutEffect`,
  pre-paint) and then stays `true` forever, regardless of how many times the
  OS preference changes afterward.
- `motionKey` is now `state.hasResolved ? "resolved" : "unresolved"` — it
  changes exactly once, from `"unresolved"` to `"resolved"`, at first
  resolution, and never again.
- Re-added `key={...motionKey...}` to all six sections' `whileInView`
  elements, using the exact same key expressions the previous (`6e42739`'s
  predecessor) commit used (confirmed via `git show 6e42739^:<file>`):
  `` `badge-${motionKey}` ``/`` `heading-${motionKey}` ``/`` `lede-${motionKey}` ``
  in `problema.tsx`; `` `header-${motionKey}` ``/`` `grid-${motionKey}` `` in
  `services.tsx`; `` `header-${motionKey}` ``/`` `list-${motionKey}` `` in
  `trust.tsx`, `prova.tsx`, and `faq.tsx`; and `key={motionKey}` on
  `final-cta.tsx`'s single `whileInView` container (its stale comment
  explaining why `motionKey` was intentionally absent was replaced with one
  describing the latch).
- Re-added `motionKey` to each of the six components'
  `usePrefersReducedMotion()` destructure.

Why this covers both required scenarios:
1. **Page loads with `prefers-reduced-motion: reduce` already set.** First
   render: `hasResolved` is `false`, so `motionKey` is `"unresolved"`; the
   section mounts with `initial="hidden"` (since `prefersReducedMotion` is
   still `false` at that render). The `useLayoutEffect` runs before paint,
   calls `handleChange()`, which sets `prefersReducedMotion: true,
   hasResolved: true` in one `setState` — `motionKey` flips to `"resolved"`,
   forcing exactly one remount, and on that remount `prefersReducedMotion` is
   now `true` so `initial={false}` is evaluated correctly. The section never
   plays an entrance transition. This is the SSR/hydration race fixed, for
   the common case Fix 2 broke.
2. **User toggles reduced motion OFF mid-session, after a section is already
   visible.** By this point `hasResolved` was already latched to `true` at
   (or shortly after) initial mount — mounting happens once, at page load,
   long before a user takes the explicit OS-settings action to toggle a live
   preference. The later `'change'` event calls `handleChange()` again, which
   updates `prefersReducedMotion` but writes `hasResolved: true` again (a
   no-op, already `true`) — so `motionKey` stays `"resolved"` and the section
   is not remounted. No flicker/disappear-and-refade. This is Fix 2's
   original target, preserved.

   (A third, secondary case also holds: if the OS preference is toggled
   *before* the initial layout effect has run — practically impossible since
   that effect fires pre-paint on mount — or if a section hasn't yet scrolled
   into view when the very-first, near-mount-time `"unresolved"` →
   `"resolved"` remount happens, that single remount is invisible, since
   `initial` resolves to the same "not yet in view" state either way.)

`hero.tsx` was left completely untouched, per the task constraint — it still
uses `key={motionKey}`/`animate="visible"` exactly as before. Its behavior is
unaffected in the way that matters (the SSR/hydration race is still fixed by
the one-time flip to `"resolved"` at mount), and incidentally also stops
remounting on later live toggles, which is harmless for `animate="visible"`
above-the-fold content that has typically already finished animating by the
time a user reaches for OS settings.

Verification: `npm run lint` — 0 problems (including the
`react-hooks/set-state-in-effect` rule, which initially flagged a two-`setState`
version of the hook before it was consolidated into the single `handleChange`
path described above). `npm run build` — compiled successfully, all 7 routes
prerendered as static content, no TypeScript errors.

## Verification (Definition of Done)

- `npm run lint` — 0 problems.
- `npm run build` — compiled successfully, all 7 routes prerendered as static
  content, no TypeScript errors.
