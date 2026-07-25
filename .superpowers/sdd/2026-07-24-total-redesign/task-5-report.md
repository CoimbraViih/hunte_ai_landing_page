# Task 5 report: New Problema section

## Status: DONE

## What was built

- `components/sections/problema.tsx` — new `"use client"` section, `id="problema"`, no CTA (tension-building only). Uses the exact copy from `docs/plans/2026-07-24-total-redesign-content-spec.md` §2:
  - Eyebrow: `02 — O PROBLEMA`
  - `h2`: `Todo canal sem resposta é um pedaço da sua venda se perdendo.`
  - Lede: `WhatsApp lotado, Instagram esquecido, site mudo — enquanto isso, o cliente já está falando com outro negócio.`
- The lede is kept as **one single `<motion.p>`** (verbatim sentence, correct for screen readers/copy fidelity) whose three comma-separated channel clauses are individually wrapped in `motion.span` children with distinct entrance offsets (`x`/`y`/`rotate`), staggered in on scroll — a quiet visual echo of the scroll-scene's "fracture/scatter" particle state for `#problema` (`SCENE_STATES` in `components/visuals/scroll-scene.tsx`, camera comment `// fracture/scatter`), with no stage direction added to the copy itself. The closing loss-aversion clause settles in plainly (fade/slide, no scatter) as the "landing" beat.
- Followed the `usePrefersReducedMotion`/`motionKey` remount pattern exactly as in `hero.tsx`/`trust.tsx`: each animated element's `key` includes `motionKey`, `initial={prefersReducedMotion ? false : "hidden"}`, `whileInView="visible"`.
- Visually distinct from Hero on purpose: left-aligned block (not Hero's centered `text-center` column), larger display heading than Services/Trust (`text-4xl sm:text-5xl lg:text-6xl` vs their `text-3xl sm:text-4xl`), no CTA, and **no `bg-ink`** — left transparent like Hero so the fixed 3D particle canvas (currently in its scattered/fractured state per `SCENE_STATES[1]`) shows through directly behind the copy, reinforcing the "scattered channels" framing without extra illustration work. Services/Trust that follow revert to solid `bg-ink`, so Problema reads as its own transitional beat.
- Reused only existing tokens: `text-amber` badge, `text-zinc-50/300/400` body scale, `font-display`/`font-body`, `border-white/10`/`bg-white/5` badge chrome — all already established by Hero/Services/Trust. No new colors invented.
- Wired into `app/page.tsx`: `<Hero /> → <Problema /> → <Services /> → <Trust /> → <FinalCta />`.

## Additional consistency fix (beyond the brief's file list)

The content spec (`docs/plans/2026-07-24-total-redesign-content-spec.md` §3–4) explicitly flags that inserting Problema as section 2 requires **renumbering** the eyebrows of the two sections after it, calling it "the implementation task's job, noted here so it isn't missed":
- `components/sections/services.tsx`: eyebrow `02 — O QUE FAZEMOS` → `03 — O QUE FAZEMOS`
- `components/sections/trust.tsx`: eyebrow `03 — COMO FUNCIONA` → `04 — COMO FUNCIONA`

Left unrenumbered, Problema and Services would both show `02 —`, a visible duplicate-numbering bug. Fixed both as a one-line change each; no other copy in those files touched. Per the project convention ("when in doubt, do the recommended thing"), I judged this in-scope for Task 5 since it's a direct, called-out side effect of this task's insertion, not a new content decision.

## Skills/tooling invoked

- Read `frontend-design`/`motion-design` precedent directly from the codebase's own established patterns (Hero/Trust/Services) per the brief's explicit pointer to `trust.tsx` as the closest structural precedent, and the shared `usePrefersReducedMotion` hook — reused verbatim, no reinvention.
- shadcn MCP: not consulted for a new primitive — this section needed no new UI primitive (no dialog/accordion/card), only `motion.section/h2/p/span`, consistent with Hero which also uses no shadcn primitives.
- Referenced `docs/plans/2026-07-24-total-redesign-content-spec.md` for verbatim copy and `components/visuals/scroll-scene.tsx` for the `#problema` scene-state contract (camera/opacity for the "fracture/scatter" state), confirming the section id and informing the scatter-entrance choice.

## Verification

- **Lint**: `npx eslint components/sections/problema.tsx app/page.tsx components/sections/services.tsx components/sections/trust.tsx` — clean, no output/errors.
- **Build**: `npm run build` — compiled successfully (Turbopack), TypeScript check passed, static generation succeeded for `/` and `/_not-found`.
- **Runtime sanity**: started `npm run dev`, then used `curl http://localhost:3000/` (no browser automation tool was available in this environment, so static/SSR HTML inspection was used instead of a live browser check) and confirmed via grep on the returned HTML:
  - `HTTP_STATUS:200`
  - `id="problema"` present
  - Section order in the rendered DOM: `id="hero"` → `id="problema"` → `id="servicos"` → `id="como-funciona"` (matches the intended composition)
  - Exact copy strings present: `Todo canal sem resposta é um pedaço da sua venda se perdendo.` and `WhatsApp lotado, ...`
  - Case-insensitive search for `n8n` across the rendered HTML returned no matches
  - Dev server process killed after verification (`taskkill /F /PID`)

## Self-review against the brief's checklist

- [x] Step 1: Read Task 1's content spec for the Problema copy; read `trust.tsx` as structural precedent.
- [x] Step 2: Built `components/sections/problema.tsx` (`"use client"`), `id="problema"`, short high-impact statement-style copy, `motion-design`-consistent timing (0.5–0.6s `easeOut`, staggered children matching Hero/Trust cadence), `usePrefersReducedMotion`/`motionKey` pattern used exactly as established, no CTA.
- [x] Step 3: Wired into `app/page.tsx` between `<Hero />` and `<Services />`.
- [x] Step 4: Verified via static HTML (browser automation unavailable) — section renders, copy correct, no "n8n" wording present. Reduced-motion path: `initial={prefersReducedMotion ? false : "hidden"}` on every animated element with a `motionKey`-scoped `key`, identical mechanism already proven correct in Hero/Trust — not independently re-tested with a live `prefers-reduced-motion: reduce` browser toggle since no browser automation tool was available in this environment; static code inspection confirms the same pattern is applied correctly (this is the one item I'd flag for a follow-up manual/browser check — see Concerns).
- [x] Step 5: Committed (see hash below).

## Concerns

- No browser automation tool (e.g. Chrome DevTools MCP) was available in this environment, so the reduced-motion entrance and the "scroll transition from Hero feels intentional" visual-judgment checks in Step 4 were verified by static HTML/code inspection and reasoning from the already-proven `usePrefersReducedMotion` pattern, not by an actual live browser render/toggle or screenshot comparison. Recommend a follow-up visual pass (or Chrome DevTools MCP if it becomes available) before this ships, specifically to eyeball the Hero→Problema scroll handoff and toggle OS-level reduced-motion.
- I extended scope slightly beyond the brief's literal file list to renumber `services.tsx`/`trust.tsx` eyebrows (see "Additional consistency fix" above) because the content spec explicitly calls this out as unavoidable fallout of this task; flagging it here in case the reviewer wants it split into a separate commit instead.
