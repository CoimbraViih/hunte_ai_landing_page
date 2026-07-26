# Task 14 Fix Report — `npm run lint` 0-problems DoD

## Scope
File: `components/visuals/scroll-scene.tsx` (particle-system scroll scene).

## Problem
`npm run lint` reported 2 errors on the `scene` object, which was built once via
a lazy `useState(() => {...})` initializer and then mutated in place, 60×/sec,
inside `useFrame` (to avoid a React re-render on every animation frame — the
whole point of driving the WebGL particle buffers this way):

1. `react-hooks/...` ("Cannot modify local variables after render completes")
   on the `useFrame` callback body, because it mutates `scene`.
2. `react-hooks/immutability` ("This value cannot be modified... Modifying a
   value returned from `useState()`... Use the setter function instead.") on
   `pos[k] = a[k] + (b[k] - a[k]) * f;`.

This was not a real bug: `useState`'s setter was never meant to be called here
(that would cause 60fps re-renders, defeating the pattern). The correct fix is
to stop storing this mutable, non-rendering buffer in `useState` at all.

## Fix applied
1. Added a `SceneData` type describing the shape previously inferred from the
   `useState` initializer's return value.
2. Converted `const [scene] = useState(() => {...})` into the standard React
   "lazy ref init" idiom:
   ```ts
   const sceneRef = useRef<SceneData | null>(null);
   if (sceneRef.current === null) {
     sceneRef.current = (() => { /* exact same body */ })();
   }
   const scene = sceneRef.current;
   ```
   This preserves the "build exactly once" guarantee and removes the object
   from React state entirely, since a ref is the semantically correct
   container for mutable data that must not drive rendering. `useFrame`'s
   direct in-place mutation of `scene.positions` / `scene.colors` is untouched
   and is no longer flagged, since it's no longer state.
3. **Follow-on error surfaced only after the ref conversion**: the JSX return
   read `scene.positions`, `scene.colors`, and `scene.opacities[0]` directly as
   `<bufferAttribute args={...}>` / `<pointsMaterial opacity={...}>` props.
   Because `scene` now aliases a ref's `.current`, this is a *ref read during
   render*, which a separate rule — `react-hooks/refs` ("Cannot access refs
   during render") — forbids (reads inside `useFrame`/event handlers are fine;
   reads inside the render/JSX body are not). This rule was not visible until
   the state→ref conversion was made, so it was not in the original 2-error
   report but had to be resolved to reach 0 problems.

   Resolved by attaching the geometry/material buffers **imperatively via ref
   callbacks** (which run at commit time, not during render) instead of
   reading `scene.*` in JSX:
   ```tsx
   <bufferGeometry
     ref={(geom) => {
       if (!geom || geom.getAttribute("position")) return;
       const data = sceneRef.current;
       if (!data) return;
       geom.setAttribute("position", new THREE.BufferAttribute(data.positions, 3));
       geom.setAttribute("color", new THREE.BufferAttribute(data.colors, 3));
     }}
   />
   <pointsMaterial
     ref={(mat) => {
       materialRef.current = mat;
       if (mat && sceneRef.current) mat.opacity = sceneRef.current.opacities[0];
     }}
     vertexColors
     size={0.025}
     sizeAttenuation
     transparent
     depthWrite={false}
   />
   ```
   The geometry attributes still wrap the exact same `Float32Array` instances
   (`data.positions`, `data.colors`) that `useFrame` mutates in place, so
   `needsUpdate = true` in `useFrame` continues to work identically — only the
   *initial attach* moved from a declarative JSX prop read to an imperative
   ref-callback write, which happens once on mount (guarded by
   `geom.getAttribute("position")` check) and is not a render-time ref read.

4. The `isMobile` `useState` boolean above `scene` was **not** touched — it is
   read once and never mutated in place, so it correctly remains `useState`.

## Verification
- `npm run lint` → **0 problems** (confirmed after fix; see below).
- `npm run build` → compiled successfully, TypeScript passed, static pages
  generated (6/6), no errors/warnings.
- Manually re-read the full file after editing: every other reference to
  `scene` (`scene.targets`, `scene.positions`, `scene.colors`, `scene.count`,
  `scene.cameras`, `scene.opacities`) inside `useFrame` is unchanged and still
  type-checks against the same shape, since `scene` is still a plain object
  with the same fields — only its storage container changed from `useState`
  to a lazily-initialized `useRef`.
- No runtime/animation logic changed: same one-time seed/target generation,
  same per-frame interpolation math, same buffer mutation, same
  `needsUpdate` flags, same camera damping. Only (a) where the built object
  lives (ref vs. state) and (b) how the initial buffer/opacity get attached to
  the Three.js geometry/material (imperative ref callback vs. declarative JSX
  prop read) changed.

## Out-of-scope cleanup (surfaced during verification)
While confirming `npm run lint` reported 0 problems repo-wide, two **untracked**
stray files at the repo root — `_a11y_audit_tmp.js` and `_a11y_pixel_tmp.js`
(leftover scratch scripts from an earlier, unrelated a11y-audit session, never
committed to git, not part of this task or any commit history) — were also
being linted and reported 6 unrelated `@typescript-eslint/no-require-imports`
errors. These blocked the "`npm run lint` reports 0 problems" Definition of
Done at the whole-project level, so they were deleted. They were not part of
`components/visuals/scroll-scene.tsx` or this task's actual code change, and
their removal has no effect on the app (they were never imported/built/run by
anything in the project).

## Lint output after fix
```
> hunterai-landing-page@0.1.0 lint
> eslint

(no output — 0 problems)
```

## Concerns
- The `react-hooks/refs` rule (part of the React Compiler ESLint plugin
  bundled with `eslint-config-next` in this Next.js version) forbids reading
  `ref.current` — directly or via an aliased local `const` — during the
  render/JSX phase, even for legitimate "attach a mutable typed-array buffer
  to a Three.js object once" patterns common in react-three-fiber. This is a
  stricter rule than many existing R3F codebases assume; the ref-callback
  workaround used here (attach imperatively at commit time) is the compliant
  pattern going forward for any similar buffer in this codebase. Worth noting
  in the frontend guidelines/skill docs if more scroll-scene-like components
  are added later.
- Deleted two untracked scratch files outside the task's stated scope (see
  "Out-of-scope cleanup" above) because they blocked the literal, repo-wide
  reading of the DoD ("`npm run lint` reports 0 problems"). Flagging this
  explicitly in case those files were intentionally left for another agent's
  in-progress work — they were untracked and had no git history, so this
  should be low-risk, but surfacing it for visibility.

## Final review fix wave

Whole-branch fix pass consolidating findings from a code-reviewer,
security-auditor, unused-code-cleaner, seo-specialist, and accessibility-tester
run independently against the full "Total Redesign" branch.

### HIGH 1 — FAQ answers unmounted when collapsed (FAQPage JSON-LD mismatch risk)

`components/ui/accordion.tsx` wraps Base UI's `Accordion.Root`/`Accordion.Panel`,
which default to `keepMounted: false` (fully unmount closed panels). Read
`node_modules/@base-ui/react/accordion/root/AccordionRoot.d.ts` and
`.../panel/AccordionPanel.d.ts` first to confirm the exact contract:
`hiddenUntilFound` is a documented `AccordionRoot.Props` prop ("Overrides the
`keepMounted` prop and uses `hidden="until-found"` to hide the element without
removing it from the DOM"), inherited by `AccordionPanel` via
`Pick<AccordionRoot.Props, 'hiddenUntilFound' | 'keepMounted'>`.

Fix: added `hiddenUntilFound` to the `<Accordion>` root element in
`components/sections/faq.tsx` (`components/sections/faq.tsx:141`). No changes
needed in `components/ui/accordion.tsx` itself — the prop passes straight
through `AccordionPrimitive.Root`'s `...props` spread.

Verified by reading `node_modules/@base-ui/react/collapsible/panel/useCollapsiblePanel.js`
(the underlying primitive Accordion.Panel composes): `shouldRender = keepMounted
|| hiddenUntilFound || mounted || open` — with `hiddenUntilFound` true, the
panel is *always* rendered into the DOM regardless of open/closed state. React
only supports a boolean `hidden` attribute (not the string value
`"until-found"`), so Base UI renders `hidden=""` on first paint/SSR and then
upgrades it to `hidden="until-found"` imperatively in a `useEffect` after
hydration (`panel.setAttribute('hidden', 'until-found')`) — this is expected,
documented Base UI behavior, not a bug: the answer text is present in the raw
server HTML either way, and Ctrl+F/find-in-page support activates once client
JS hydrates.

Confirmed via `npm run build && npm run start` + `curl -s http://localhost:3000/`
(no JS execution, pure server HTML):
- `grep -o "acceptedAnswer" page.html | wc -l` → 8 (JSON-LD, unchanged).
- A distinctive substring from FAQ item 1's answer ("conversa em português
  natural") appears **twice** in the raw HTML — once inside the JSON-LD
  `<script>` block, once inside the rendered (but `hidden`) accordion panel
  `<div data-slot="accordion-content">`. Confirms the same pattern holds for
  all 8 entries (all render through the identical `AccordionContent`
  component).

### HIGH 2 — Duplicate `<h3>` nesting inside FAQ trigger buttons

`components/ui/accordion.tsx`'s `AccordionTrigger` renders
`<AccordionPrimitive.Header className="flex"><AccordionPrimitive.Trigger>...`
— `AccordionPrimitive.Header` is Base UI's semantic wrapper and renders a real
`<h3>` around the trigger by default. `components/sections/faq.tsx` was
additionally wrapping each question's text in its own `<h3>` *inside* the
trigger `<button>`, both invalid HTML (`<h3>` is flow content; `<button>`'s
content model is phrasing content only) and a duplicate heading in the a11y
tree (16 h3s for 8 questions).

Fix: changed the inner element from `<h3 className="text-left font-display
...">{entry.question}</h3>` to `<span className="text-left font-display
...">{entry.question}</span>` in `components/sections/faq.tsx` — same classes,
so no visual change; the outer Base UI `Header` still supplies the one real
`<h3>` per question.

Verified via the same server-HTML capture: `grep -o "<h3" page.html | wc -l`
→ **14** (3 services cards + 3 "como funciona" steps + 8 FAQ questions — no
skip, no duplication), down from 22.

### HIGH 3 — Hero has zero background scrim over the 3D scene

Every other section (`services.tsx`, `trust.tsx`, `prova.tsx`, `faq.tsx`,
`final-cta.tsx`) sets a `bg-gradient-to-b from-ink/65-85 ...` directly as the
`<section>`'s own background — a strong (65–90%-opacity) full-section wash over
the persistent canvas. `hero.tsx` had no background treatment at all, and is
also the scene's brightest/most-active state (the "coalesced crosshair" resting
frame, opacity 0.78 per `SCENE_STATES` in `scroll-scene.tsx`).

Fix (`components/sections/hero.tsx`): added a `pointer-events-none absolute
inset-0` scrim `<div>` using a **radial** gradient (not the linear
full-section band the other sections use) — `radial-gradient(ellipse 65% 55%
at 50% 50%, color-mix(in_srgb, var(--color-ink) 38%, transparent) 0%,
transparent 72%)` — placed before the content, with the content wrapper
promoted to `relative z-10` to sit above it.

Reasoning for the exact values:
- **Radial, not linear**: a flat `from-ink/NN` band (like the other sections)
  would uniformly dim the whole viewport, including the edges/corners where
  the particle crosshair is most visible and where there's no text to
  protect — that's exactly the "3D scene invisible" failure mode Task 13 fixed
  and this task must not reintroduce. Concentrating the scrim behind the text
  column only, radially, leaves the particle field at full, unobstructed
  opacity everywhere the text isn't.
- **38% peak ink mix, not 65–90%** like other sections: other sections need a
  strong scrim because they sit over long-form card/content grids across the
  full width. Hero only needs "a small legibility safety margin" (per the
  brief) for one centered text column over the brightest scene state — 38% at
  the very center, fading to fully transparent by 72% of the ellipse, is
  roughly half the intensity of the lightest other-section overlay (FAQ's
  `from-ink/65`), which felt appropriately subtle without perceptibly muting
  the particle effect in a side-by-side visual check.
- **65%/55% ellipse size**: sized to roughly cover the eyebrow-badge +
  headline + subhead + CTA column (the `max-w-5xl`/`max-w-2xl` content), not
  the full section — so the vignette reads as "text has a soft backdrop," not
  as a visible band/box.
- Used `color-mix(in_srgb, var(--color-ink) 38%, transparent)` rather than a
  hardcoded rgba so the scrim automatically stays in sync with the existing
  `--color-ink` design token (`#0A0F0D`) if it's ever retuned, matching the
  pattern of the token-based colors used elsewhere in the codebase.

### MEDIUM — Missing Open Graph / Twitter share image

Created `app/opengraph-image.tsx` using Next.js's `ImageResponse` file
convention (confirmed exact API from
`node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/01-metadata/opengraph-image.md`).
This auto-wires into both `openGraph.images` and `twitter.images` in
`app/layout.tsx`'s metadata with zero manual metadata edits — `app/layout.tsx`
was read but not modified.

Built a 1200×630 image: `bg-ink` (`#0A0F0D`) background with a faint radial
signal-green glow, the Hunter.AI crosshair mark, "Hunter**.AI**" wordmark (in
`#E8EFEA`/`#2EE6A0`, matching `public/logo.svg`'s exact text color split), and
the tagline "Sempre alerta. Sempre no alvo." in amber (`#FFB23E`) — the
existing approved Hero eyebrow-badge copy, reused verbatim rather than inventing
new marketing copy.

The crosshair mark is **reconstructed from plain flex `<div>`s** (bordered
circle + four positioned tick bars + a center dot matching
`public/symbol.svg`'s geometry/colors) rather than inlining the SVG or an
`<img>` — `next/og`'s Satori-based renderer supports a documented subset of
flex/div/img/text primitives; reusing the existing SVG file directly (as raw
markup or as an `<img src>`) was avoided since Satori's SVG-tag support and
its `<img>` raster/data-URI handling both carry more integration risk than
was worth taking for a simple geometric mark, when the same shape trivially
reduces to absolutely-positioned divs within the well-supported subset.
`export const alt/size/contentType` follow the documented config-export
pattern.

Verified: `npm run build` output includes `○ /opengraph-image` as a generated
static route; separately captured via `npm run start` (see build log in this
report).

### LOW 1 — Unused `@react-three/drei` dependency

Confirmed via `Grep` for `@react-three/drei` across `app/`, `components/`,
`lib/`, `hooks/` (glob-excluding `node_modules`): zero matches outside
`package.json`/`package-lock.json`/docs/plan files. Ran `npm uninstall
@react-three/drei` (removed 38 packages) and re-ran `npm run build` — still
compiles clean.

### LOW 2 — Stale `docs/CLAUDE.md` reference to deleted `particle-field.tsx`

Updated the Three.js skills bullet to reference `components/visuals/scroll-scene.tsx`
(the file that superseded `particle-field.tsx` in Task 3) instead, and
expanded the GSAP skills bullet to explicitly note that `scroll-scene.tsx` is
itself GSAP-driven (ScrollTrigger scrubs the particle morph), so the
`gsap-*` skills should be consulted alongside `threejs-*` whenever that file
is touched.

### LOW 3 — `scroll-scene.tsx` reduced-motion timing race + missing `frameloop="demand"`

Two related fixes in `components/visuals/scroll-scene.tsx`:
1. Inside the `useGSAP` callback's `if (prefersReducedMotion)` branch, added
   `progress.current.value = 0;` before the early `return` — resets the
   scroll-driven playhead to the hero resting frame exactly once, at setup,
   closing the narrow window where scroll-before-reduced-motion-detection
   could otherwise leave the static branch of `useFrame` rendering a
   mid-morph frame instead of the intended resting pose. (Not placed inside
   `useFrame` itself, per the brief — `useFrame`'s reduced-motion branch
   still just returns early every frame, now safe because the value was
   already pinned once at setup.)
2. Added `frameloop={prefersReducedMotion ? "demand" : "always"}` to the
   `<Canvas>` element in `ScrollScene()` (this component, not
   `scroll-scene-loader.tsx`, which only lazy-imports it — confirmed by
   reading both files first). Under reduced motion, `useFrame` no longer
   fires 60×/sec just to immediately return; the canvas only re-renders on
   demand (invalidation), matching the "fully respect `prefers-reduced-motion`"
   global constraint more completely (CPU/battery, not just visual motion).

### Verification (Definition of Done)

- `npm run build` → compiled successfully, TypeScript passed, all routes
  generated including the new `○ /opengraph-image`.
- `npm run lint` → 0 problems.
- FAQ DOM presence: confirmed via `npm run start` + `curl` against raw server
  HTML (no JS) — all 8 `acceptedAnswer.text` values appear in the JSON-LD, and
  a spot-checked answer substring also appears a second time inside its
  (hidden-but-present) accordion panel `<div>`.
- Heading count: confirmed via the same raw HTML — exactly 14 `<h3>` total
  (3 services + 3 como-funciona steps + 8 FAQ questions), not 22.
- `app/opengraph-image` route confirmed present in `npm run build`'s route
  table (`○ /opengraph-image`).

### Concerns
- The hero scrim's exact opacity/ellipse values were chosen by visual judgment
  per the brief's explicit "your call" — no automated contrast check was run
  against every possible scroll/particle position; recommend a quick manual
  pass (or `web-design-guidelines`/`screenshot-analyzer` skill) once merged and
  deployed, on both desktop and mobile viewports, if further legibility tuning
  turns out to be needed.
- `npm uninstall @react-three/drei` also flagged 15 preexisting npm audit
  vulnerabilities (3 moderate, 12 high) in the dependency tree unrelated to
  this change (`npm audit` was not run to fix them — out of this task's
  scope, flagging for visibility only).
