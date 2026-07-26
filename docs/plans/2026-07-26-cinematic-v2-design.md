# Cinematic v2 Redesign — Design Spec

Date: 2026-07-26
Status: Approved by user, proceeding to implementation plan.

## Context

The Total Redesign (`2026-07-24-total-redesign-design.md`, merged) already delivered a working cinematic page: Hero → Problema → Serviços → Como funciona → Prova/Resultados → FAQ → CTA final → Footer, with a persistent `<Canvas>` particle system (`components/visuals/scroll-scene.tsx`) morphing through 7 states via GSAP ScrollTrigger, Framer Motion entrance choreography, and the ink/signal-green/amber design language.

The user now wants this pushed further: an **extremely cinematic, futuristic** page that hooks attention in the **first 10 seconds**, using the Higgsfield MCP (image generation, 7 credits available on the free plan) alongside the full set of relevant design skills/agents, applied together rather than one at a time.

## Non-negotiable constraints (carried over, unchanged)

- No forms, login, or backend calls. Single CTA = `wa.me` link via `lib/whatsapp.ts` / `components/layout/whatsapp-cta.tsx`.
- Never mention n8n publicly. Copy always says "agentes de IA humanizados."
- Brand core stays recognizable: signal green `#2EE6A0` and the crosshair motif remain the visual anchor.
- Stack, section order, and CTA-only lead capture are unchanged from the Total Redesign.

## Credit reality check (Higgsfield)

Balance: 7 credits. `generate_image` (nano_banana_pro, 1k) costs 2 credits; `generate_video` (kling3_0_turbo) costs 7.5 credits — **video generation is not affordable** on the current balance. Scope is therefore: **up to 3 generated images**, used as texture/background layers composited into the existing Three.js/CSS scene — not as a replacement for the procedural 3D system. All "cinematic motion" comes from code (Three.js post-processing, GSAP, Framer Motion), not from generated video.

## 1. First-10-seconds hook (Hero entrance sequence)

New: a scripted opening beat that plays once on load, before/alongside the existing scroll-driven system:

- Camera dolly-in on the particle crosshair over ~1.5-2.5s (`threejs-camera`/`threejs-animation`), easing per `motion-design` (deliberate, weighty, slight anticipation — no bounce).
- Headline reveal via a controlled scan-line/mask wipe (CSS/GSAP), synchronized with the camera move — not a generic fade.
- Respects `prefers-reduced-motion`: skips straight to the current static resting frame (existing `motionKey`/reduced-motion pattern in `hero.tsx` and `scroll-scene.tsx` is extended, not replaced).
- Runs only once per page load (not re-triggered by scroll-back-to-top).

## 2. Visual depth: post-processing + generated imagery

- Add real post-processing to the Three.js scene via `@react-three/postprocessing` (`threejs-postprocessing`): bloom on the signal-green particles, subtle vignette, very light chromatic aberration at the edges. Perf-gated (disabled or reduced on mobile/low-end via existing `isMobile` check in `scroll-scene.tsx`; respects reduced-motion by rendering the static frame with bloom baked in, no animated aberration).
- Higgsfield-generated images (nano_banana_pro, 3 max):
  1. **Hero depth texture** — abstract dark futuristic HUD/circuit/nebula, used as a fixed background layer behind the Canvas (CSS `background-image`, not a 3D-mapped texture, to keep it simple and cheap to swap).
  2. **Secondary section visual** — abstract holographic panel for Serviços or Como funciona, used as a supporting image (e.g., card background or decorative element), not a hero-level asset.
  3. **Reserve** — spent during implementation on whichever section needs it most after 1-2 are placed (candidates: Prova/Resultados, or an OG image refresh), or left unused if the first two already land well.
- All generated images get real `alt` text, are served via `next/image`, and never block LCP (lazy/priority tuned per position).

## 3. Copy pass

Rewrite Hero headline/subheadline, section intros, and CTA microcopy for a more cinematic/futuristic tone, using `copywriting` + `marketing-psychology`. Constraints: keep every fact from `PRD.md` (3 services, WhatsApp-only CTA, target persona), keep Portuguese (pt-BR), never mention n8n. Existing FAQ content and legal/footer text are left as-is unless an audit pass flags an issue.

## 4. Skills/agents orchestration

Implementation (main thread, sequential — these are the build tools, not independent work):
`design-dna`, `frontend-design`, `motion-design`, `gsap-core`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-performance`, `gsap-utils`, `threejs-scenes`, `threejs-camera`, `threejs-animation`, `threejs-materials`, `threejs-postprocessing`, `threejs-renderers`, `threejs-lights`, `threejs-helpers`, `tailwind-patterns`, `copywriting`, `marketing-psychology`.

Post-build audit (dispatched as parallel subagents once the build is in a reviewable state — genuinely independent, so this is where parallel agents earn their keep):
`ui-ux-designer` (visual/interaction critique), `accessibility-tester` (WCAG 2.2, reduced-motion, focus/contrast), `web-design-reviewer` (live browser check for layout breakage/responsiveness), `code-reviewer` (implementation quality on the new Three.js/GSAP code). Findings get triaged and fixed in a follow-up pass; not every low-severity nit is required to block completion.

Final manual gate: `webapp-testing` (Playwright) to load the page locally, scroll through all sections, and confirm the hero hook actually reads as intended in the first ~10s, plus a reduced-motion pass.

## 5. What does NOT change

Next.js/Tailwind/shadcn stack, section order, WhatsApp-only CTA, no forms/backend, n8n never mentioned publicly, existing FAQ schema/SEO work from the Total Redesign.

## Open risk / judgment calls left to implementation

- Exact prompt wording and final placement for the 3 Higgsfield images is decided during build, not frozen here — the spec fixes the *budget* (≤3 images, ≤6 of 7 credits) and *role* (depth/texture layer, not replacing the 3D system), not the exact pixels.
- If post-processing bloom meaningfully hurts mobile frame rate during implementation testing, it degrades gracefully (reduced intensity or disabled on mobile) rather than being cut entirely — matches the existing `isMobile` degradation pattern already in the codebase.
