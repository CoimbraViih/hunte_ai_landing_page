# Cinematic v2 — Task 7 Audit Findings

Four agents/skills were dispatched per the plan: `ui-ux-designer`, `accessibility-tester`, and `code-reviewer` ran as parallel Agent-tool dispatches against the Tasks 1-6 diff/tree. `web-design-reviewer` (live-browser check) could **not** run — this sandbox has no Python/Playwright available (confirmed independently across Tasks 3-6 as well), so a live browser session isn't possible here. Its scope (layout breakage, responsiveness, CLS) is deferred to a human/CI pass with real browser tooling before merge — noted as an open item, not silently dropped.

## ui-ux-designer

| Finding | Severity | Disposition |
|---|---|---|
| Camera dolly double-damped (GSAP ease + per-frame exponential damp stacked) reads as underpowered, not punchy | Critical (as labeled by the agent) | **Fixed** — see Task 7 fix below. Downgraded from "invisible" to "measurably muddier than intended" on inspection, but real and worth fixing. |
| Hero entrance choreography not synced: DOM stagger (badge/subhead/CTA) finishes in ~1s, camera dolly + headline wipe run 2.2s | Important | **Fixed** — see Task 7 fix below. |
| `hero-depth.png` off-brand (purple/blue nebula clashing with green/amber palette) | Important | **Fixed** — regenerated (see content-spec.md's Imagery section update). |
| Bloom/chromatic-aberration too conservative to register as "extremely cinematic" in 10s | Important | **Fixed** — intensities bumped, see Task 7 fix below. |
| Cinematic treatment (imagery/post-processing) only covers Hero + Services; Problema/Como-funciona/Resultados/FAQ/Contato get no comparable reinforcement | Important | **Parked** — real observation, but out of scope: the approved design spec (`2026-07-26-cinematic-v2-design.md`) scoped imagery/post-processing to Hero + one supporting section by design (credit budget, plan boundaries). Extending it to all 7 scroll states is a new scope decision, not a defect in what was built. Candidate for a future iteration. |
| No HUD/readout typography (live-feeling data/counters) reinforcing futurism | Minor | **Parked** — legitimate creative suggestion, net-new feature beyond this plan's scope. |
| `services-panel.png` is on-brand and could be reused elsewhere | Minor (positive) | No action — informational, not a defect. |
| Image z-ordering relies on DOM/paint order rather than explicit `z-index` | Minor | **Parked** — verified correct today (both the Task 6 reviewer and this audit's code-reviewer independently traced the paint-order mechanics); explicit `z-index` would be defensive-only. Left as-is. |

## accessibility-tester

| Finding | Severity | Disposition |
|---|---|---|
| Contrast risk: `mix-blend-screen` hero depth image (opacity-30) sits behind headline text, scrim may not cover full text bounds at all viewports/wraps | Important (WCAG 1.4.3/1.4.11) | **Fixed** — see Task 7 fix below (opacity reduced, scrim widened). |
| One-time dolly + always-on post-processing plays for motion-sensitive users who haven't set OS-level `prefers-reduced-motion` (WCAG 2.3.3 adjacent; 2.2.2 not violated — duration is 2.2s, under the 5s exemption threshold) | Important (UX risk, not a compliance violation) | **Parked** — an in-page motion toggle independent of OS preference is a legitimate future enhancement, but is new scope (a persistent UI control) beyond this plan. Compliance-wise this task is not in violation. |
| Decorative images should use `alt=""` rather than a descriptive alt text relying solely on an `aria-hidden` ancestor | Minor | **Fixed** — see Task 7 fix below. |
| `aria-hidden` markup style inconsistent between the two decorative images | Minor | **Fixed** — same fix, both images now follow one convention. |
| Reduced-motion completeness, heading semantics, scanline `aria-hidden`/`pointer-events-none` | Passed | No action — verified correct by the auditor. |

## code-reviewer

| Finding | Severity | Disposition |
|---|---|---|
| `{!isMobile && <ChromaticAberration/>}` was already fixed in Task 3 to a ternary with `<></>` — this audit flagged the **empty-fragment-as-EffectComposer-child** pattern itself as an unverified runtime assumption (fragment may not be treated as a no-op `Effect` by the library's child-walker) | Important | **Fixed** — see Task 7 fix below (switched to an array+`filter(Boolean)` children pattern, unambiguously supported). |
| Magic number `0.7` (headline-reveal-to-camera-dolly ratio) duplicated in `hero.tsx` with no shared name/comment | Minor | **Fixed** — extracted to a named, commented constant in `lib/motion-constants.ts`. |
| Intro GSAP tween isn't captured/explicitly killed (relies on `useGSAP`'s automatic context revert) | Minor | **Parked** — verified harmless (the implicit revert is a real, documented GSAP/`useGSAP` guarantee); inconsistent only in commenting style with the file's other explicit-cleanup code, not a functional gap. |
| `isMobile` captured once at mount, stale across resize/orientation change — now also gates Bloom intensity and ChromaticAberration, raising the cost of the existing staleness | Minor | **Parked** — pre-existing pattern from before this plan (particle count already depended on it); expanding a pre-existing limitation's blast radius slightly is acknowledged, not a new defect this plan introduced. Candidate for a future responsive-remeasure pass. |

## Task 7 fix batch (dispatched as one implementer task)

Six fixes bundled into a single dispatch (per "one fix subagent with the complete findings list", not per-finding fixers):

1. Remove double-damping on the intro camera z-offset (separate scroll-driven z from the intro's already-eased contribution).
2. Sync the Hero's DOM entrance stagger timing to `HERO_INTRO_DURATION_S` so badge/headline/subhead/CTA read as one continuous ~2.2s beat.
3. Reduce hero-depth image opacity / widen the legibility scrim for safer contrast margins.
4. Bump `Bloom` intensity and `ChromaticAberration` offset modestly for a more noticeable (still tasteful) effect.
5. Standardize decorative-image accessibility markup: `alt=""` + explicit `aria-hidden` on both `hero-depth.png` and `services-panel.png`.
6. Replace the `<></>`-in-`EffectComposer` pattern with an array+`filter(Boolean)` children pattern; extract the `0.7` headline-reveal ratio into a named constant in `lib/motion-constants.ts`.

Plus: `hero-depth.png` was regenerated inline (controller, Higgsfield MCP) before this fix batch — see updated `docs/plans/2026-07-26-cinematic-v2-content-spec.md` Imagery section.
